# Make your own tokenizer (byte-pair encoding, here with letters).
# Save as tokens.py and run: python3 tokens.py
from collections import Counter

text = {"play": 8, "played": 6, "player": 5, "stay": 7, "stayed": 3, "payer": 2}  # word: how often
words = {w: list(w) for w in text}  # start with single letters


def join(parts, pair):
    out, i = [], 0
    while i < len(parts):
        if tuple(parts[i:i + 2]) == pair:
            out.append(parts[i] + parts[i + 1])
            i += 2
        else:
            out.append(parts[i])
            i += 1
    return out


rules = []
for round_ in range(6):
    pairs = Counter()
    for w, parts in words.items():
        for pair in zip(parts, parts[1:]):
            pairs[pair] += text[w]
    best, count = pairs.most_common(1)[0]
    rules.append(best)
    words = {w: join(parts, best) for w, parts in words.items()}
    print(f"{round_ + 1}. join {best[0]} + {best[1]}   (seen {count} times)")


def tokenize(word):
    parts = list(word)
    for rule in rules:  # use the rules in the order they were learned
        parts = join(parts, rule)
    return parts


print()
for word in ["played", "stay", "replay", "sprayed"]:
    print(f"{word:8} -> {' | '.join(tokenize(word))}")
