import unittest
from unittest import mock

from casino import gemini

GOOD = {"verdict": "intox", "criteres": {"sources": 2, "ton": 99, "logique": -3, "verifiabilite": 4},
        "indices": ["a"], "explication": "b", "incertain": "c"}


class IntoxTest(unittest.TestCase):
    def test_model_answer_is_bounded(self):
        result = gemini.clean(GOOD)
        self.assertEqual(result["criteres"]["ton"], 25)
        self.assertEqual(result["criteres"]["logique"], 0)
        self.assertEqual(result["score"], 31)

    def test_without_key_or_text(self):
        with mock.patch.object(gemini, "find_key", return_value=None):
            with self.assertRaisesRegex(gemini.IntoxError, "no_key"):
                gemini.analyse("Un texte", "fr")
        for bad in ("", "x" * 5000, 3):
            with self.assertRaisesRegex(gemini.IntoxError, "bad_text"):
                gemini.analyse(bad, "fr")
