# Testing something that changes its mind. Save as check.py and run: python3 check.py
import math
import random
import re

RULES = {
    "says 30 days": lambda t: re.search(r"\b(30|thirty) days\b", t, re.I),
    "names the source": lambda t: "[1]" in t,
    "at most 40 words": lambda t: len(t.split()) <= 40,
    "promises nothing extra": lambda t: not re.search(r"guarantee|always|no matter what", t, re.I),
}
GOOD = ["You have 30 days to send it back. [1]",
        "Within thirty days, unused and in its box. [1]"]
BAD = ["We always take everything back, no matter what!",
       "You have 14 days to send it back. [1]"]


def bot(quality, luck):
    """Stands in for a language model: a good answer most of the time."""
    return luck.choice(GOOD if luck.random() < quality else BAD)


def passes(text):
    return all(rule(text) for rule in RULES.values())


def between(good, n, z=1.96):
    """Where the true rate probably lies (Wilson, 95%)."""
    p = good / n
    middle = (p + z * z / (2 * n)) / (1 + z * z / n)
    half = z * math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / (1 + z * z / n)
    return f"{middle - half:.0%} to {middle + half:.0%}"


for text in (GOOD[1], BAD[0]):
    print(text)
    print("   fails:", [name for name, rule in RULES.items() if not rule(text)] or "nothing")

luck = random.Random(7)
print("\nThe same bot, tested with more and more questions (it is truly right in 88%)")
for n in (10, 100, 1000):
    good = sum(passes(bot(0.88, luck)) for _ in range(n))
    print(f"  {good:3} of {n:4} passed, so the truth is probably {between(good, n)}")
