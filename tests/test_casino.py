"""python3 -m unittest -v"""
import json
import random
import threading
import unittest
import urllib.error
import urllib.request

from casino import ai
from casino.game import BASE_POT, START_CHIPS, Casino, GameError
from casino.rooms import load_rooms
from server import create_server

PLAYER = "joueur-de-test"


class RulesTest(unittest.TestCase):
    def setUp(self):
        self.casino = Casino(load_rooms(), random.Random(1))

    def play(self, correct: bool, stake=5):
        year = self.casino.spin(PLAYER)["year"]
        deal = self.casino.deal(PLAYER, year)
        intruder = self.casino.players[PLAYER].round.intruder
        choice = intruder if correct else (intruder + 1) % 3
        return self.casino.answer(PLAYER, deal["round"], choice, stake)

    def test_intruder_is_the_only_foreign_card(self):
        rooms = load_rooms()
        for year in rooms:
            player = f"joueur-{year}"
            deal = self.casino.deal(player, year)
            foreign = [i for i, c in enumerate(deal["cards"]) if c not in rooms[year]["items"]]
            self.assertEqual(foreign, [self.casino.players[player].round.intruder])
            self.assertNotIn("intruder", deal)

    def test_win_and_loss_move_chips(self):
        won = self.play(True)
        self.assertIn(won["gain"], (10, 15))
        self.assertEqual(won["state"]["chips"], START_CHIPS + won["gain"])
        lost = self.play(False)
        self.assertEqual(lost["gain"], -5)
        self.assertEqual(lost["state"]["pot"], BASE_POT + 5)

    def test_three_wins_pay_the_jackpot(self):
        results = [self.play(True) for _ in range(3)]
        self.assertEqual([r["jackpot"] for r in results], [0, 0, BASE_POT])

    def test_round_cannot_be_paid_twice_or_redealt(self):
        first = self.casino.deal(PLAYER, 2030)
        self.assertEqual(self.casino.deal(PLAYER, 2046)["round"], first["round"])
        self.casino.answer(PLAYER, first["round"], 0, 5)
        with self.assertRaises(GameError):
            self.casino.answer(PLAYER, first["round"], 0, 5)

    def test_invalid_input_is_refused(self):
        deal = self.casino.deal(PLAYER, 2030)
        for choice, stake in ((3, 5), (0, -5), (0, 1000), ("0", 5), (True, 5)):
            with self.assertRaises(GameError):
                self.casino.answer(PLAYER, deal["round"], choice, stake)
        with self.assertRaises(GameError):
            self.casino.visit(PLAYER, 1999)

    def test_ruined_player_gets_a_loan_and_can_play(self):
        self.casino.state(PLAYER)
        self.casino.players[PLAYER].chips = 0
        deal = self.casino.deal(PLAYER, 2030)
        self.assertEqual(deal["state"]["chips"], 10)
        self.casino.players[PLAYER].chips = 3           # tapis : le reste
        self.casino.answer(PLAYER, deal["round"], 0, 3)

    def test_visit_rewards_once(self):
        self.assertEqual(self.casino.visit(PLAYER, 2030)["reward"], 10)
        self.assertEqual(self.casino.visit(PLAYER, 2030)["reward"], 0)


class AITest(unittest.TestCase):
    def test_wheel_favours_weak_rooms(self):
        odds = ai.wheel_probabilities({2026: ai.Mastery(wins=5), 2028: ai.Mastery(losses=5)})
        self.assertAlmostEqual(sum(odds.values()), 1)
        self.assertGreater(odds[2028], odds[2026])

    def test_trusting_players_are_bluffed_more(self):
        trusting, wary = ai.Bluffer(), ai.Bluffer()
        for _ in range(10):
            trusting.observe(True)
            wary.observe(False)
        self.assertGreater(trusting.bluff_probability, 0.7)
        self.assertLess(wary.bluff_probability, 0.2)

    def test_hint_matches_bluff_flag(self):
        rng = random.Random(0)
        for _ in range(200):
            hint, bluff = ai.Bluffer().hint(1, 3, rng)
            self.assertEqual(bluff, hint != 1)


class HttpTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.server = create_server(0, "127.0.0.1")
        threading.Thread(target=cls.server.serve_forever, daemon=True).start()
        cls.url = f"http://127.0.0.1:{cls.server.server_port}"

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()

    def status(self, path, body=None):
        data = None if body is None else json.dumps(body).encode()
        try:
            with urllib.request.urlopen(self.url + path, data) as response:
                return response.status
        except urllib.error.HTTPError as error:
            return error.code

    def test_public_files_only(self):
        for path in ("/", "/js/main.js", "/data/years/2030.json"):
            self.assertEqual(self.status(path), 200, path)
        for path in ("/server.py", "/casino/game.py", "/js/../server.py",
                     "/js/%2e%2e/server.py", "/js/", "/nimporte", "/.env", "/.env.js", "/js/.env.js"):
            self.assertEqual(self.status(path), 404, path)

    def test_api(self):
        self.assertEqual(self.status("/api/state", {"player": PLAYER}), 200)
        self.assertEqual(self.status("/api/state", {}), 400)
        self.assertEqual(self.status("/api/state", [1]), 400)
        self.assertEqual(self.status("/api/deal", {"player": PLAYER, "year": [1]}), 400)


if __name__ == "__main__":
    unittest.main()
