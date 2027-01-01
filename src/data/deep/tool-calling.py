# Tool calling, the part your own program does. Save as tools.py and run: python3 tools.py
import json

WEATHER = {"Oslo": -4, "Paris": 9, "Delhi": 18}  # stands in for a real weather service


def get_weather(city):
    if city not in WEATHER:
        raise LookupError(f"I do not know {city}. Known: {', '.join(WEATHER)}")
    return f"{WEATHER[city]} degrees"


def delete_mail(number):
    return f"mail {number} deleted"


TOOLS = {  # name: (function, what each field must be, must a person agree?)
    "get_weather": (get_weather, {"city": str}, False),
    "delete_mail": (delete_mail, {"number": int}, True),
}


def handle(request, person_agrees):
    """Check first, then run. Always give an answer back, also when something is wrong."""
    try:
        call = json.loads(request)
    except json.JSONDecodeError:
        return "error: this is not valid JSON"
    if call.get("tool") not in TOOLS:
        return f"error: there is no tool called {call.get('tool')}"
    function, fields, risky = TOOLS[call["tool"]]
    given = call.get("input", {})
    for name, kind in fields.items():
        if name not in given:
            return f"error: the field {name} is missing"
        if type(given[name]) is not kind:
            return f"error: {name} must be {kind.__name__}, not {type(given[name]).__name__}"
    if extra := set(given) - set(fields):
        return f"error: unknown field {', '.join(sorted(extra))}"
    if risky and not person_agrees(call):
        return "error: the person said no"
    try:
        return f"ok: {function(**given)}"
    except Exception as problem:
        return f"error: {problem}"


requests = [  # the kind of thing a language model sends
    '{"tool": "get_weather", "input": {"city": "Oslo"}}',
    '{"tool": "get_weather", "input": {"town": "Oslo"}}',
    '{"tool": "get_weather", "input": {"city": "Atlantis"}}',
    '{"tool": "delete_mail", "input": {"number": "7"}}',
    '{"tool": "delete_mail", "input": {"number": 7}}',
]
for r in requests:
    print(r)
    print("   ->", handle(r, person_agrees=lambda call: False))
