# A tiny RAG in plain Python. Nothing to install. Save it as rag.py and run: python3 rag.py
import math
import re
from collections import Counter

PAGES = {
    "Refunds": "You get your money back within 30 days of buying. The item must be unused.",
    "Returns": "To return an item, bring the box and the receipt to the shop.",
    "Delivery": "Orders arrive in 3 to 5 working days. We email you a tracking number.",
    "Opening hours": "The shop is open 9 to 6 from Monday to Saturday.",
}
SMALL_WORDS = set("a an and are can do for from i in is it my of on the to we you your".split())


def words(text):
    return [w for w in re.findall(r"[a-z0-9]+", text.lower()) if w not in SMALL_WORDS]


# 1. PREPARE, once: turn every page into numbers
counts = {title: Counter(words(title + " " + text)) for title, text in PAGES.items()}


def rarity(word):
    """Rare words tell us more than words that stand on every page."""
    found_on = sum(word in c for c in counts.values())
    return math.log((1 + len(counts)) / (1 + found_on)) + 1


def vector(count):
    return {w: n * rarity(w) for w, n in count.items()}


index = {title: vector(c) for title, c in counts.items()}


# 2. SEARCH, for every question: how close are two lists of numbers?
def similarity(a, b):
    dot = sum(a[w] * b[w] for w in a if w in b)
    length = lambda v: math.sqrt(sum(x * x for x in v.values()))
    return dot / (length(a) * length(b)) if dot else 0.0


def search(question, k=2):
    q = vector(Counter(words(question)))
    scores = [(similarity(q, page), title) for title, page in index.items()]
    return sorted(scores, reverse=True)[:k]


# 3. BUILD THE MESSAGE for the AI
def build_prompt(question, found):
    sources = "\n".join(f"[{i}] {t}: {PAGES[t]}" for i, (_, t) in enumerate(found, 1))
    return (
        "Answer only from the sources below and name the one you used, like [1].\n"
        "If the answer is not there, say: I could not find that.\n\n"
        f"{sources}\n\nQuestion: {question}"
    )


question = "Can I return an item and get my money back?"
found = search(question)
for score, title in found:
    print(f"{score:.2f}  {title}")
print()
print(build_prompt(question, found))
