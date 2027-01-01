# A very small MCP server, without any library, to see what happens inside.
# Save as mini_mcp.py and run: python3 mini_mcp.py
# For real use take the official SDK: pip install "mcp[cli]"
import json

VERSION = "2026-07-28"
META = "io.modelcontextprotocol/"
HOURS = {"Monday": "closed", "Saturday": "7 to 13", "Sunday": "8 to 11"}


def opening_hours(day):
    if day not in HOURS:
        raise LookupError(f"I do not know {day}. Known: {', '.join(HOURS)}")
    return f"{day}: {HOURS[day]}"


TOOLS = {"opening_hours": opening_hours}
MENU = [{"name": "opening_hours",
         "description": "When the bakery opens on a given day.",
         "inputSchema": {"type": "object",
                         "properties": {"day": {"type": "string"}},
                         "required": ["day"]}}]


def serve(text):
    """One request in, one answer out. Nothing is remembered in between."""
    q = json.loads(text)
    params = q.get("params", {})
    meta = params.get("_meta", {})

    def error(code, message):
        return {"jsonrpc": "2.0", "id": q["id"], "error": {"code": code, "message": message}}

    def result(**fields):
        return {"jsonrpc": "2.0", "id": q["id"], "result": {"resultType": "complete", **fields}}

    if META + "protocolVersion" not in meta or META + "clientCapabilities" not in meta:
        return error(-32602, "Invalid params: _meta is incomplete")
    if meta[META + "protocolVersion"] != VERSION:
        return error(-32022, "Unsupported protocol version")
    if q["method"] == "tools/list":
        return result(tools=MENU, ttlMs=300000, cacheScope="public")
    if q["method"] != "tools/call":
        return error(-32601, "Method not found")
    if params["name"] not in TOOLS:
        return error(-32602, f"Unknown tool: {params['name']}")
    try:
        answer, failed = TOOLS[params["name"]](**params.get("arguments", {})), False
    except Exception as problem:  # the model should read this and try again
        answer, failed = str(problem), True
    return result(content=[{"type": "text", "text": answer}], isError=failed)


def ask(number, method, **params):  # the client: packs everything into each request
    params["_meta"] = {META + "protocolVersion": VERSION, META + "clientCapabilities": {}}
    request = {"jsonrpc": "2.0", "id": number, "method": method, "params": params}
    answer = serve(json.dumps(request))
    print(f"{number}. {method} {params.get('name', '')} {params.get('arguments', '')}")
    if "error" in answer:
        print("   error:", answer["error"])
    elif "tools" in answer["result"]:
        print("   tools:", [t["name"] for t in answer["result"]["tools"]])
    else:
        r = answer["result"]
        print(f"   isError={r['isError']}: {r['content'][0]['text']}")


ask(1, "tools/list")
ask(2, "tools/call", name="opening_hours", arguments={"day": "Sunday"})
ask(3, "tools/call", name="opening_hours", arguments={"day": "Sonday"})
ask(4, "tools/call", name="bake_bread", arguments={})
