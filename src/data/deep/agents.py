# The loop inside every agent. Save as agent.py and run: python3 agent.py
# decide() stands in for the language model: here a few rules, so that you need no account.

BUSY = {"Mon", "Tue", "Thu"}             # my calendar
DENTIST_CLOSED = {"Wed"}                 # the dentist's page
DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"]


# --- the tools: ordinary functions ---
def read_calendar():
    return [d for d in DAYS if d not in BUSY]


def dentist_open(day):
    return day not in DENTIST_CLOSED


TOOLS = {"read_calendar": read_calendar, "dentist_open": dentist_open}


# --- the "brain": looks at everything so far and chooses ONE next action ---
def decide(history):
    seen = {(name, str(args)): result for name, args, result in history}
    free = seen.get(("read_calendar", "{}"))
    if free is None:
        return "I do not know which days are free.", "read_calendar", {}
    for day in free:
        answer = seen.get(("dentist_open", str({"day": day})))
        if answer is None:
            return f"{day} is free. Is the dentist open?", "dentist_open", {"day": day}
        if answer:
            return f"{day} works for both.", "ask_person", {"text": f"Shall I book {day}?"}
    return "No day works for both.", "ask_person", {"text": "No day fits. Look at the week after?"}


# --- the loop: think, act, look, again ---
def run(limit=6):
    history = []
    for step in range(1, limit + 1):
        thought, tool, args = decide(history)
        print(f"{step}. think: {thought}")
        if tool == "ask_person":  # anything that cannot be undone goes to a person first
            print(f"   stop and ask: {args['text']}")
            return
        result = TOOLS[tool](**args)
        print(f"   act:   {tool} {args or ''}\n   see:   {result}")
        history.append((tool, args, result))
    print("Limit reached. I stop here and say what is missing.")


run()
