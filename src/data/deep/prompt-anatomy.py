# Compare two prompts fairly. Save as compare.py and run: python3 compare.py
import math

# Ask an AI with each prompt, several times, and paste the real answers here.
# These ten were written by hand, so that the program runs without an account.
ANSWERS = {
    "short prompt": [
        "Discover our bakery, the best place in town for delicious bread!",
        "Fresh bread daily. Visit us today!",
        "Welcome to our bakery, where tradition meets taste in every single bite.",
        "Warm buns at Asha's, from 7 am.",
        "Here is an advert for your bakery: Come and enjoy our amazing cakes!",
    ],
    "full prompt": [
        "Cold morning? Warm buns. Asha's, from 7 am.",
        "Lecture at 8? Asha's opens at 7.",
        "Asha's at 7 am. Your first lecture can wait.",
        "Hungry before class? Warm buns at Asha's.",
        "7 am, Asha's: buns still warm, you still sleepy.",
    ],
}

RULES = {  # what must be true, so that a program can check it
    "at most 10 words": lambda a: len(a.split()) <= 10,
    "names the shop": lambda a: "Asha's" in a,
    "says when it opens": lambda a: "7" in a,
    "no empty praise": lambda a: not any(w in a.lower() for w in ("best", "amazing", "delicious")),
}


def likely_range(good, n):
    """If we asked very often, where would the true share probably lie? (Wilson, 95%)"""
    p, z = good / n, 1.96
    middle = (p + z * z / (2 * n)) / (1 + z * z / n)
    spread = z * math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / (1 + z * z / n)
    return middle - spread, middle + spread


for prompt, answers in ANSWERS.items():
    passed = [all(rule(a) for rule in RULES.values()) for a in answers]
    low, high = likely_range(sum(passed), len(answers))
    print(f"{prompt}: {sum(passed)} of {len(answers)} pass everything (true share probably {low:.0%} to {high:.0%})")
    for name, rule in RULES.items():
        print(f"    {name:20} {sum(rule(a) for a in answers)} of {len(answers)}")
