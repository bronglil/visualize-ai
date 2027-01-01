# Self-attention in plain Python. Save as attention.py and run: python3 attention.py
import math

words = ["cat", "milk", "it"]
# In a real model these numbers are learned. Here we choose them by hand.
query = {"cat": [1.0, 0.0], "milk": [0.0, 1.0], "it": [2.0, 0.5]}   # what am I looking for?
key = {"cat": [2.0, 0.0], "milk": [0.0, 2.0], "it": [1.0, 1.0]}     # what do I offer?
value = {"cat": [10.0, 0.0], "milk": [0.0, 10.0], "it": [2.0, 2.0]}  # what do I pass on?


def softmax(scores):
    """Turn any scores into shares that add up to 1."""
    grown = [math.exp(s) for s in scores]
    return [g / sum(grown) for g in grown]


def attend(word, may_see):
    size = len(query[word])
    scores = [sum(q * k for q, k in zip(query[word], key[w])) / math.sqrt(size) for w in may_see]
    shares = softmax(scores)
    mixed = [sum(s * value[w][i] for s, w in zip(shares, may_see)) for i in range(size)]
    return shares, mixed


print("Every word sees all words:")
for word in words:
    shares, new = attend(word, words)
    print(f"  {word:5}", "  ".join(f"{w} {s:4.0%}" for w, s in zip(words, shares)),
          "  new meaning", [round(n, 2) for n in new])

print("A chatbot: each word sees only itself and what came before:")
for i, word in enumerate(words):
    shares, _ = attend(word, words[:i + 1])
    print(f"  {word:5}", "  ".join(f"{w} {s:4.0%}" for w, s in zip(words, shares)))
