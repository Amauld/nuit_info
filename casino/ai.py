"""L'IA de Lueur : un adversaire qui apprend, entièrement explicable et hors ligne.

Trois décisions sont prises à partir du comportement du joueur :

1. Quelle salle proposer ?  Un modèle bayésien (loi bêta) estime la maîtrise de
   chaque salle ; la roue donne plus de place aux salles les moins maîtrisées.
2. Quel intrus glisser ?    Plus la salle est maîtrisée, plus l'intrus vient
   d'une année proche, donc plus il est difficile à repérer.
3. Faut-il bluffer ?        Lueur mesure à quel point le joueur suit ses conseils
   et ment d'autant plus souvent qu'il lui fait confiance.
"""
import random
from dataclasses import dataclass


@dataclass
class Mastery:
    """Loi bêta(réussites + 1, échecs + 1) sur la probabilité de bien répondre."""

    wins: int = 0
    losses: int = 0

    @property
    def score(self) -> float:
        return (self.wins + 1) / (self.wins + self.losses + 2)


def wheel_probabilities(mastery: dict[int, Mastery]) -> dict[int, float]:
    """Taille des secteurs : ce sont les vraies probabilités du tirage."""
    # le terme 0.05 évite qu'une salle maîtrisée disparaisse de la roue
    weights = {year: (1 - m.score) ** 2 + 0.05 for year, m in mastery.items()}
    total = sum(weights.values())
    return {year: weight / total for year, weight in weights.items()}


def pick_intruder_year(year: int, years: list[int], score: float, rng: random.Random) -> int:
    """Choisit l'année d'où vient le faux souvenir, selon la maîtrise."""
    others = sorted((y for y in years if y != year), key=lambda y: abs(y - year))
    third = max(1, len(others) // 3)
    if score > 0.65:        # joueur à l'aise : années voisines
        pool = others[:third]
    elif score < 0.45:      # joueur en difficulté : années éloignées
        pool = others[-third:]
    else:
        pool = others
    return rng.choice(pool)


@dataclass
class Bluffer:
    """Moyenne glissante de la confiance que le joueur accorde à Lueur."""

    trust: float = 0.5
    observed: int = 0

    @property
    def bluff_probability(self) -> float:
        return 0.15 + 0.6 * self.trust   # entre 15 % et 75 %

    def observe(self, followed: bool) -> None:
        # les parties récentes comptent davantage : Lueur suit vos changements
        self.trust = 0.7 * self.trust + 0.3 * (1.0 if followed else 0.0)
        self.observed += 1

    def hint(self, intruder: int, cards: int, rng: random.Random) -> tuple[int, bool]:
        """Renvoie (carte désignée, est-ce un bluff ?)."""
        if rng.random() < self.bluff_probability:
            return rng.choice([i for i in range(cards) if i != intruder]), True
        return intruder, False
