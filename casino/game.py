"""Règles de la table : jetons, mises, jackpot. Aucun argent réel.

Tout l'état d'une manche reste côté serveur : le navigateur ne reçoit la
solution qu'après avoir joué, et une manche ne peut être payée qu'une fois.
"""
import random
import secrets
import threading
from dataclasses import dataclass, field

from . import ai

START_CHIPS = 50
LOAN = 10               # prêt de Lueur quand on n'a plus rien
VISIT_REWARD = 10       # première visite d'une salle
BASE_POT = 50
STAKES = (5, 10, 25)
JACKPOT_STREAK = 3
MAX_PLAYERS = 2000


class GameError(ValueError):
    """Requête refusée ; le message est un code traduit par l'interface."""


@dataclass
class Round:
    id: str
    year: int
    cards: list[dict]
    intruder: int
    intruder_year: int
    hint: int
    bluff: bool


@dataclass
class Player:
    mastery: dict[int, ai.Mastery]
    bluffer: ai.Bluffer = field(default_factory=ai.Bluffer)
    chips: int = START_CHIPS
    pot: int = BASE_POT
    streak: int = 0
    visited: set[int] = field(default_factory=set)
    restored: set[int] = field(default_factory=set)
    round: Round | None = None


class Casino:
    def __init__(self, rooms: dict[int, dict], rng: random.Random | None = None):
        self.rooms = rooms
        self.rng = rng or random.Random()
        self.players: dict[str, Player] = {}
        self.lock = threading.Lock()   # le serveur traite les requêtes en parallèle

    # ---------------------------------------------------------------- joueurs
    def _player(self, player_id: str) -> Player:
        if not isinstance(player_id, str) or not 8 <= len(player_id) <= 64:
            raise GameError("bad_player")
        if player_id not in self.players:
            if len(self.players) >= MAX_PLAYERS:      # borne la mémoire utilisée
                self.players.pop(next(iter(self.players)))
            self.players[player_id] = Player({year: ai.Mastery() for year in self.rooms})
        return self.players[player_id]

    def _room(self, year) -> int:
        if type(year) is not int or year not in self.rooms:
            raise GameError("bad_year")
        return year

    def _snapshot(self, player: Player) -> dict:
        odds = ai.wheel_probabilities(player.mastery)
        return {
            "chips": player.chips,
            "pot": player.pot,
            "streak": player.streak,
            "restored": sorted(player.restored),
            "wheel": [
                {"year": year, "probability": odds[year], "mastery": player.mastery[year].score}
                for year in self.rooms
            ],
            "ai": {
                "trust": player.bluffer.trust,
                "bluffProbability": player.bluffer.bluff_probability,
                "observed": player.bluffer.observed,
            },
        }

    # ---------------------------------------------------------------- actions
    def state(self, player_id: str) -> dict:
        with self.lock:
            return self._snapshot(self._player(player_id))

    def visit(self, player_id: str, year: int) -> dict:
        """Explorer le musée rapporte des jetons, une seule fois par salle."""
        with self.lock:
            player = self._player(player_id)
            year = self._room(year)
            reward = 0 if year in player.visited else VISIT_REWARD
            player.visited.add(year)
            player.chips += reward
            return {"reward": reward, "state": self._snapshot(player)}

    def spin(self, player_id: str) -> dict:
        """La roue du temps : tirage pondéré par les lacunes du joueur."""
        with self.lock:
            player = self._player(player_id)
            odds = ai.wheel_probabilities(player.mastery)
            year = self.rng.choices(list(odds), weights=list(odds.values()))[0]
            return {"year": year, "state": self._snapshot(player)}

    def deal(self, player_id: str, year: int) -> dict:
        """Distribue deux vrais souvenirs de la salle et un intrus."""
        with self.lock:
            player = self._player(player_id)
            year = self._room(year)
            # une manche en cours est rejouée telle quelle : impossible de
            # redistribuer jusqu'à obtenir des cartes faciles
            if player.round is None:
                player.round = self._new_round(player, year)
            if player.chips <= 0:
                player.chips = LOAN
            current = player.round
            return {
                "round": current.id,
                "year": current.year,
                "cards": current.cards,
                "hint": current.hint,
                "state": self._snapshot(player),
            }

    def _new_round(self, player: Player, year: int) -> Round:
        other = ai.pick_intruder_year(year, list(self.rooms), player.mastery[year].score, self.rng)
        truths = self.rng.sample(self.rooms[year]["items"], 2)
        lie = self.rng.choice(self.rooms[other]["items"])
        cards = [*truths, lie]
        self.rng.shuffle(cards)
        intruder = next(i for i, card in enumerate(cards) if card is lie)
        hint, bluff = player.bluffer.hint(intruder, len(cards), self.rng)
        return Round(secrets.token_hex(8), year, cards, intruder, other, hint, bluff)

    def answer(self, player_id: str, round_id: str, choice: int, stake: int) -> dict:
        with self.lock:
            player = self._player(player_id)
            current = player.round
            if current is None or current.id != round_id:
                raise GameError("no_round")
            if type(choice) is not int or not 0 <= choice < len(current.cards):
                raise GameError("bad_choice")
            allowed = [s for s in STAKES if s <= player.chips] or [player.chips]
            if type(stake) is not int or stake not in allowed:
                raise GameError("bad_stake")

            correct = choice == current.intruder
            followed = choice == current.hint
            jackpot = 0
            if correct:
                # payé 2 contre 1 pour 1 chance sur 3 : équitable au hasard
                gain = 2 * stake
                if current.bluff:           # bluff démasqué : prime
                    gain += stake
                player.streak += 1
                player.restored.add(current.year)
                if player.streak >= JACKPOT_STREAK:
                    jackpot, player.pot, player.streak = player.pot, BASE_POT, 0
            else:
                gain = -stake
                player.pot += stake         # les mises perdues nourrissent le jackpot
                player.streak = 0
            player.chips += gain + jackpot

            mastery = player.mastery[current.year]
            if correct:
                mastery.wins += 1
            else:
                mastery.losses += 1
            player.bluffer.observe(followed)
            player.round = None

            return {
                "correct": correct,
                "intruder": current.intruder,
                "intruderYear": current.intruder_year,
                "bluffed": current.bluff,
                "followed": followed,
                "gain": gain,
                "jackpot": jackpot,
                "state": self._snapshot(player),
            }
