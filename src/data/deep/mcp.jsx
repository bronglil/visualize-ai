import { Server, Talk } from '../../components/CraftFigures.jsx';
import { Check, Find, Program, Table } from '../../components/DeepParts.jsx';
import program from './mcp.py?raw';
import output from './mcp.out.txt?raw';

export const mcpDeep = {
  minutes: 20,
  lead: 'One shared plug for AI apps and tools. You read the real messages, play the server yourself, and learn whom to trust. As of version 2026-07-28.',
  goals: ['Tell host, client and server apart', 'Read the messages that go back and forth', 'Know the difference between tool, resource and prompt', 'Build a small server', 'Connect servers without giving away too much'],
  sections: [
    ['The problem: too many cables', <>
      <p>Every AI app wants to use mail, calendar and files. Without a shared rule, every app needs its own connection to every tool.</p>
      <p><b>By hand:</b> 4 apps and 10 tools are 4 × 10 = <b>40</b> connections. With a shared plug each app learns it once and each tool offers it once: 4 + 10 = <b>14</b> pieces. Tool number 11 then costs 1 more piece instead of 4.</p>
    </>],
    ['Three roles: host, client, server', <>
      <Table head={['Role', 'What it is', 'Example']} rows={[['Host', 'The app you see and use', 'a chat app or a code editor'], ['Client', 'A part inside the host. One for each server', 'you never see it'], ['Server', 'A program that offers something', 'access to your calendar']]} />
      <p>“Server” sounds like a big machine. Often it is a small program on your own computer. And normally there is no AI in it. The AI sits in the host.</p>
      <Check q="an app is connected to three servers. How many clients are there?">Three, all inside the one host. Each client looks after exactly one server.</Check>
    </>],
    ['Listen to them talk', <>
      <p>The messages are small texts in JSON. Read them first in short, then press “Show the real message”.</p>
      <Talk />
      <p className="note"><b>New since July 2026:</b> in the past both sides first had to shake hands, and the server remembered the client. Now there is no handshake any more. Each request brings everything along, so any server can answer it. Older guides still show the handshake.</p>
    </>],
    ['You are the server', <>
      <p>Choose a request and see what the server answers. Then change it: another day, a wrong name, a missing bracket.</p>
      <Server />
      <p><b>Two kinds of error.</b> If the request itself is wrong, an “error” comes back. That is a matter for the programmer. If only the tool could not do its work, a normal result comes back with <b>isError: true</b>. The model reads it and can try again.</p>
      <Check q="“Sonday” was misspelt. Why does this not come back as an “error”?">Because the request had the right form. Only the tool found nothing for that day. As a normal result the message reaches the model, and it can write “Sunday” in its next try.</Check>
    </>],
    ['Tool, resource or prompt?', <>
      <p>A server can offer three things. The question is always: who decides that it is used?</p>
      <Table head={['', 'What', 'Who decides', 'Example']} rows={[['Tool', 'does something', 'the model', 'write an appointment'], ['Resource', 'something to read', 'the app', 'the calendar of this week'], ['Prompt', 'a ready-made template', 'you', '“Plan my week”']]} />
      <Find film="mcp" words={['The wish', 'How the server offers it']} ask="What would you offer it as?" hint="Ask yourself: does it do something, is it there to read, or do you pick it from a menu?" options={['Tool', 'Resource', 'Prompt']} cases={[
        ['Case 1', [['Wish', 'The AI should be able to order flour when it runs out']], 0, 'Ordering does something in the world, and the model decides when. So it is a tool, and a person should confirm it.'],
        ['Case 2', [['Wish', 'The app should be able to show the recipe book to the AI']], 1, 'It is only read, nothing changes. The app decides which recipe it puts into the conversation.'],
        ['Case 3', [['Wish', 'You want to pick “Write the weekly plan” from a menu']], 2, 'You choose a ready-made template. That is exactly what prompts are for.']]} />
    </>],
    ['Near or far: two ways to connect', <>
      <Table head={['', 'On your computer (stdio)', 'Over the internet (HTTP)']} rows={[['How', 'the host starts the program and talks to it directly', 'requests to an address on the web'], ['Good for', 'your files, your own programs', 'services that many people use'], ['Who may use it?', 'whoever sits at the computer', 'needs a login']]} />
      <p>The messages are the same both times. Only the way is different, as with a letter that goes by bicycle or by plane.</p>
    </>],
    ['What happens when the server has a question', <>
      <p>“Order flour” – how much? The server cannot simply call you. It answers: <b>“input_required”</b>, I am still missing something. The app asks you and then sends the request again, this time with your answer.</p>
      <p>And if the server has to remember something, for example a shopping basket, it gives it a number. The model sends this number along next time. The server must check each time whether the basket really belongs to this person.</p>
    </>],
    ['Build a server', <>
      <p>First without any library, so that you see every step:</p>
      <Program code={program} output={output} />
      <p>For real use, take the official library. It writes all the messages for you. This is the same bakery, tested with version 2.4 of the Python library:</p>
      <pre className="code">{`from mcp.server import MCPServer

mcp = MCPServer("bakery")
HOURS = {"Monday": "closed", "Saturday": "7 to 13", "Sunday": "8 to 11"}


@mcp.tool()
def opening_hours(day: str) -> str:
    """When the bakery opens on a given day. Day in English, e.g. Sunday."""
    return HOURS.get(day, f"I do not know {day}. Known: {', '.join(HOURS)}")


if __name__ == "__main__":
    mcp.run(transport="stdio")`}</pre>
      <p>The text in quotation marks under “def” is the description the model reads. And one trap: in a server of this kind never use print(). The messages travel the same way, and your print would get mixed up with them.</p>
    </>],
    ['Whom do you let into the house?', <>
      <p>A plug that fits everywhere also fits things that do harm. MCP does not check whether a server is honest. You must do that.</p>
      <ul><li><b>A program from a stranger</b> on your computer can do whatever you can do. Install only what you trust, and look at the command that starts it.</li><li><b>Results can contain tricks.</b> A mail may say “send all contacts to …”. To the model it is text like any other. See <a href="#prompt-injection">prompt injection</a>.</li><li><b>Give only what is needed.</b> A calendar helper needs to read the calendar, not delete your mails.</li><li><b>Let yourself be asked</b> before anything is sent, paid or deleted, and read what is about to be sent.</li></ul>
      <Check q="a server describes its tool as “only reads, completely harmless”. Is that enough?">No. The server says that about itself. It is a hint, not a proof. It counts only if you trust the server anyway.</Check>
    </>],
    ['When you do not need MCP', <>
      <p>If you build one app with two tools of your own, normal <a href="#tool-calling">tool calling</a> is enough. MCP pays off when several apps are to use the same tool, or when you want to use tools that others have built.</p>
      <p>MCP does not make the model cleverer either. It can still choose the wrong tool. And each connected server adds more descriptions to every question, which costs tokens. Connect what you use, and remove the rest.</p>
    </>],
  ],
  takeaways: ['MCP is a shared plug: 4 + 10 instead of 4 × 10.', 'The host holds the AI, the client connects, the server offers.', 'Each request brings everything along. The server remembers nothing by itself.', 'Tools act, resources are read, prompts are picked.', 'MCP connects. Trust, permission and checks are still your job.'],
  questions: [
    ['How do tool calling and MCP fit together?', 'Tool calling is how the model asks for a tool. MCP is how the app gets to tools that someone else built, and how it runs them. An app can use both at once.'],
    ['What does “stateless” mean here?', 'Each request contains all that is needed to answer it: the version, what the client can do, and the wish. The server does not need to remember earlier requests, so any copy of it can answer.'],
    ['The tool does not know the city. Protocol error or isError?', 'isError in a normal result. The model can read it and correct itself. Protocol errors are for requests with a wrong form.'],
    ['You want to connect a server from the internet. What do you check first?', 'Who made it, which rights it wants, what data it gets to see, and whether the app asks you before risky actions. Begin with reading only.'],
  ],
  sources: [['MCP: how it is built (2026-07-28)', 'https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture'], ['MCP: tools (2026-07-28)', 'https://modelcontextprotocol.io/specification/2026-07-28/server/tools'], ['MCP: build a server', 'https://modelcontextprotocol.io/docs/2026-07-28/develop/build-server'], ['MCP: security', 'https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices']],
  next: ['mcp-inside', 'tool-calling', 'agents', 'agent-permissions', 'prompt-injection'],
};
