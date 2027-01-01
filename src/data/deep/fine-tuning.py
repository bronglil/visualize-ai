# Fine-tuning in small: first LoRA on a single weight, then why you need enough examples.
# Save as tune.py and run: python3 tune.py
import random

print("LoRA: the old weight 1 stays as it is, only a and b learn (1 x 2 should become 4)")
w, a, b, x, wanted = 1.0, 1.0, 0.0, 2.0, 4.0
for step in range(1, 7):
    answer = (w + b * a) * x
    mistake = answer - wanted
    print(f"  step {step}: b = {b:.2f}  a = {a:.2f}  answer {answer:.2f}")
    slope_b, slope_a = mistake * a * x, mistake * b * x
    b -= 0.1 * slope_b
    a -= 0.1 * slope_a

SIZE = 12  # a small model with 12 weights
TRUE = [1, 1, 1] + [0] * (SIZE - 3)  # the habit it should learn


def examples(count, luck):
    out = []
    for _ in range(count):
        x = [luck.gauss(0, 1) for _ in range(SIZE)]
        y = sum(a * b for a, b in zip(x, TRUE)) + luck.gauss(0, 0.8)  # never quite clean
        out.append((x, y))
    return out


def loss(w, data):
    return sum((sum(a * b for a, b in zip(w, x)) - y) ** 2 for x, y in data) / len(data)


luck = random.Random(4)
hidden = examples(200, luck)
for count in (10, 30, 300):
    train, w = examples(count, luck), [0.0] * SIZE
    best, best_round = loss(w, hidden), 0
    for round_ in range(1, 301):
        slope = [0.0] * SIZE
        for x, y in train:
            mistake = sum(a * b for a, b in zip(w, x)) - y
            for i in range(SIZE):
                slope[i] += 2 * mistake * x[i] / count
        w = [a - 0.03 * s for a, s in zip(w, slope)]
        if (now := loss(w, hidden)) < best:
            best, best_round = now, round_
    print(f"{count:3} examples: on its own examples {loss(w, train):.2f}, "
          f"on hidden ones {loss(w, hidden):.2f} (best was {best:.2f} in round {best_round})")
