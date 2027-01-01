# Train a tiny language model twice: first on plain text, then on good answers.
# Save as train.py and run: python3 train.py
import math

READING = "how do i boil an egg ? how do i fry an egg ? how do i peel an egg ? how do i store an egg ?".split()
ANSWERS = "how do i boil an egg ? put it in hot water .".split()
WORDS = sorted(set(READING + ANSWERS))

# one score for every pair of neighbours: how well does "next" fit after "word"? At first all 0.
score = {w: {n: 0.0 for n in WORDS} for w in WORDS}


def chances(word):
    grown = {n: math.exp(s) for n, s in score[word].items()}
    return {n: g / sum(grown.values()) for n, g in grown.items()}


def loss(text):
    return sum(-math.log(chances(a)[b]) for a, b in zip(text, text[1:])) / (len(text) - 1)


def train(text, rounds, rate):
    for _ in range(rounds):
        for word, right in zip(text, text[1:]):
            p = chances(word)
            for n in WORDS:  # the right word goes up, all others go down a little
                score[word][n] += rate * ((n == right) - p[n])


def write(start, length=8):
    text = start.split()
    for _ in range(length):
        text.append(max(chances(text[-1]).items(), key=lambda c: c[1])[0])
        if text[-1] == ".":
            break
    return " ".join(text)


question = "how do i boil an egg ?"
print(f"new model       loss {loss(READING):.2f}")
train(READING, rounds=50, rate=0.5)
print(f"after reading   loss {loss(READING):.2f}")
print("   ", write(question))
train(ANSWERS, rounds=20, rate=0.5)
print("after practising answers")
print("   ", write(question))
