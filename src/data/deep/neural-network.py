# A neural network in plain Python. Save as network.py and run: python3 network.py
# It learns the stairway light: the lamp is on if exactly ONE of two switches is pressed.
import math
import random

data = [((0, 0), 0), ((0, 1), 1), ((1, 0), 1), ((1, 1), 0)]
random.seed(1)
HIDDEN = 3

# the knobs: two weights and a bias for each hidden circle, then the same for the output
w = [[random.uniform(-1, 1) for _ in range(2)] for _ in range(HIDDEN)]
b = [random.uniform(-1, 1) for _ in range(HIDDEN)]
v = [random.uniform(-1, 1) for _ in range(HIDDEN)]
c = random.uniform(-1, 1)


def forward(x):
    """From the switches to a chance between 0 and 1."""
    h = [math.tanh(w[i][0] * x[0] + w[i][1] * x[1] + b[i]) for i in range(HIDDEN)]
    total = sum(v[i] * h[i] for i in range(HIDDEN)) + c
    return h, 1 / (1 + math.exp(-total))


rate = 0.5
for step in range(2001):
    if step % 500 == 0:
        loss = -sum(math.log(forward(x)[1] if y else 1 - forward(x)[1]) for x, y in data) / 4
        print(f"round {step:4}   loss {loss:.3f}")
    for x, y in data:
        h, guess = forward(x)
        blame = guess - y  # backwards: first the output ...
        for i in range(HIDDEN):
            blame_i = blame * v[i] * (1 - h[i] ** 2)  # ... then each hidden circle
            v[i] -= rate * blame * h[i]
            w[i][0] -= rate * blame_i * x[0]
            w[i][1] -= rate * blame_i * x[1]
            b[i] -= rate * blame_i
        c -= rate * blame

for x, y in data:
    print(f"switches {x}   should be {y}   network says {forward(x)[1]:.2f}")
