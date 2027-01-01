# Word meanings from counting neighbours. Save as meaning.py and run: python3 meaning.py
import math
from collections import Counter

text = """
the cat drinks milk . the dog drinks water . the cat chases the mouse .
the dog chases the cat . my cat sleeps on the sofa . my dog sleeps on the floor .
she drinks hot tea . he drinks hot coffee . a cup of tea . a cup of coffee .
she makes tea in the morning . he makes coffee in the morning .
i feed the cat . i feed the dog . pour the tea . pour the coffee .
"""
SMALL = {"the", "a", "of", "on", "in", "i", "my", "he", "she", "."}

# 1. for every word, count the words that stand close to it
around = {}
for sentence in text.split("."):
    words = [w for w in sentence.split() if w not in SMALL]
    for i, word in enumerate(words):
        near = words[max(0, i - 2):i] + words[i + 1:i + 3]
        around.setdefault(word, Counter()).update(near)


# 2. compare two words by the angle between their lists of counts
def closeness(a, b):
    x, y = around[a], around[b]
    dot = sum(x[w] * y[w] for w in x)
    length = lambda v: math.sqrt(sum(n * n for n in v.values()))
    return dot / (length(x) * length(y))


print("cat:", dict(around["cat"]))
print("dog:", dict(around["dog"]))
print()
for word in ["cat", "tea"]:
    others = sorted((w for w in around if w != word), key=lambda w: -closeness(word, w))
    print(f"closest to {word}: " + ", ".join(f"{w} {closeness(word, w):.2f}" for w in others[:3]))
print(f"cat and tea: {closeness('cat', 'tea'):.2f}")
