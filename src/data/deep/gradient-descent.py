# Gradient descent in plain Python. Save as descent.py and run: python3 descent.py
# A taxi ride: a fixed start price plus a price for each km. Can we find both?
rides = [(1, 5.1), (2, 6.9), (3, 9.2), (4, 10.8), (5, 13.0)]  # (km, price)

per_km, start = 0.0, 0.0  # the two knobs, both wrong at first
rate = 0.05               # learning rate: how big a step we take


def loss():
    """Average of the squared mistakes. Smaller is better."""
    return sum((per_km * km + start - price) ** 2 for km, price in rides) / len(rides)


for step in range(2001):
    if step in (0, 1, 10, 100, 500, 2000):
        print(f"step {step:4}   per km {per_km:5.2f}   start {start:5.2f}   loss {loss():8.4f}")

    # the slope for each knob: which way, and how strongly, does the loss change?
    slope_km = slope_start = 0.0
    for km, price in rides:
        mistake = per_km * km + start - price
        slope_km += 2 * mistake * km / len(rides)
        slope_start += 2 * mistake / len(rides)

    # move both knobs a little downhill, at the same time
    per_km -= rate * slope_km
    start -= rate * slope_start
