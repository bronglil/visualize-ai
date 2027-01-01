# A complete, tiny transformer with weights set by hand. Save as mini.py and run: python3 mini.py
# It knows two facts: a cat drinks milk, a dog drinks water.
import math

WORDS = ["cat", "dog", "drinks", "milk", "water"]
# three numbers for each word: how much cat, how much dog, how much action
MEANING = {"cat": [1, 0, 0], "dog": [0, 1, 0], "drinks": [0, 0, 1]}


def softmax(scores):
    grown = [math.exp(s) for s in scores]
    return [g / sum(grown) for g in grown]


def attention(rows):
    """Each word may take meaning from itself and from the words before it."""
    out = []
    for i, x in enumerate(rows):
        looks_for_animal = 4 * x[2]  # query: only an action word asks "who does it?"
        scores = [looks_for_animal * (y[0] + y[1]) for y in rows[:i + 1]]  # key: am I an animal?
        shares = softmax(scores)
        out.append([sum(s * y[k] for s, y in zip(shares, rows)) for k in range(3)])
    return out


def small_network(x):
    """Two circles: one for 'cat AND action', one for 'dog AND action'."""
    return [max(0, x[0] + x[2] - 1), max(0, x[1] + x[2] - 1)]


def next_word(sentence):
    rows = [MEANING[w] for w in sentence.split()]                          # 1. look up meanings
    taken = attention(rows)                                                # 2. words share information
    rows = [[a + b for a, b in zip(x, y)] for x, y in zip(rows, taken)]    #    shortcut: old + new
    circles = small_network(rows[-1])                                      # 3. the last word thinks
    scores = [0, 0, 0, 4 * circles[0], 4 * circles[1]]                     # 4. a score for every word
    return rows[-1], softmax(scores)


for sentence in ["cat drinks", "dog drinks"]:
    meaning, chances = next_word(sentence)
    print(sentence, "-> 'drinks' now means", [round(m, 2) for m in meaning])
    print("   ", "  ".join(f"{w} {c:.0%}" for w, c in zip(WORDS, chances)))
