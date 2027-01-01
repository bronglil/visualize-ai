# Chunking: cut a page in three ways and see which way keeps the answers whole.
# Save as chunking.py and run: python3 chunking.py
import math
import re

PAGE = {
    "Sending back": "You can send back any item within 30 days. It must be unused "
                    "and in its box. We pay the postage.",
    "Refunds": "We pay the money back within 5 days after the item arrives. It goes "
               "to the card you paid with. Gift cards are not refunded.",
    "Repairs": "A broken lamp is repaired free for 2 years. After that it costs "
               "15 euros. Send it with the receipt.",
}
QUESTIONS = [  # question, and what one single piece must contain to answer it
    ("Until when can I send an item back?", ["send back", "30 days"]),
    ("When do I get my money back?", ["money back", "5 days"]),
    ("What does a repair cost after 2 years?", ["2 years", "15 euros"]),
]
SKIP = set("a an and any are be can do does get how i in is it me my of the to until we "
           "what when with you your after".split())
TEXT = " ".join(PAGE.values())


def by_words(size, overlap=0):
    words, pieces, start = TEXT.split(), [], 0
    while True:
        pieces.append(" ".join(words[start:start + size]))
        if start + size >= len(words):
            return pieces
        start += size - overlap  # go back a little, so neighbours share some words


def by_sentences(size):
    pieces, now = [], []
    for sentence in re.findall(r"[^.]+\.", TEXT):
        new = sentence.split()
        if now and len(now) + len(new) > size:
            pieces.append(" ".join(now))
            now = []
        now += new
    return pieces + [" ".join(now)]


def by_headings():
    return [f"Returns policy, {head}: {text}" for head, text in PAGE.items()]


def start_of(word):  # so that "repair" and "repaired" count as the same
    return re.sub(r"[^a-z0-9]", "", word.lower())[:5]


def points(question, piece):
    asked = {start_of(w) for w in question.split() if re.sub(r"\W", "", w.lower()) not in SKIP}
    words = piece.split()
    return len(asked & {start_of(w) for w in words}) / math.sqrt(len(words))


ways = {
    "every 8 words": by_words(8),
    "every 12 words": by_words(12),
    "every 20 words": by_words(20),
    "every 20, overlap 5": by_words(20, 5),
    "whole sentences": by_sentences(20),
    "headings + title": by_headings(),
}
for name, pieces in ways.items():
    good = 0
    for question, needed in QUESTIONS:
        best = max(pieces, key=lambda p: points(question, p))
        good += all(part in best for part in needed)
    print(f"{name:20} {len(pieces)} pieces   {good} of 3 questions answered")
