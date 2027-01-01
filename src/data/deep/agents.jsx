import { AgentLoop, StepCost } from '../../components/ModelFigures.jsx';
import { Check, Find, Program, Table } from '../../components/DeepParts.jsx';
import program from './agents.py?raw';
import output from './agents.out.txt?raw';

export const agentsDeep = {
  minutes: 25,
  lead: 'An agent is a loop around a language model. You run one step by step, change its world, and see why it needs limits.',
  goals: ['Explain the loop: think, act, see', 'Predict what an agent does when something changes', 'Work out cost and reliability', 'Decide whether you need an agent at all', 'Build a small one with limits'],
  sections: [
    ['Chatbot, chain or agent?', <>
      <p>The three are often mixed up. The difference is a simple question: <b>who decides what happens next?</b></p>
      <Table head={['', 'Who decides', 'Example']} rows={[['Chatbot', 'Nothing to decide, one answer', 'Explains how to book an appointment'], ['Chain', 'You, in advance, in your program', 'Always: read mail, find number, write reply'], ['Agent', 'The model, after each step', 'Looks at calendars until it has found a day']]} />
      <p>An agent consists of four things: a language model, tools, a memory of what has happened, and a loop with an end.</p>
    </>],
    ['Follow a task by hand', <>
      <p>“Book the dentist for a day when I am free.” You are busy on Monday, Tuesday and Thursday. The dentist is closed on Wednesday. The agent does not know any of this yet.</p>
      <Table head={['Round', 'Think', 'Act', 'See']} rows={[['1', 'Which days are free?', 'read_calendar()', 'Wed, Fri'], ['2', 'Wednesday is free. Is the dentist open?', 'dentist_open(Wed)', 'no, closed'], ['3', 'Then Friday', 'dentist_open(Fri)', 'yes, open'], ['4', 'Friday works for both', 'ask the person', '“Shall I book Fri?”']]} />
      <p>Look at round 3. Nobody wrote “if Wednesday is closed, try Friday” into a plan. It follows from what the agent <b>saw</b> in round 2. This pattern of thinking, acting and observing is known as ReAct.</p>
      <p>Now run it yourself. Then change the week: <b>if this day is taken, then it looks there</b>.</p>
      <AgentLoop />
      <Check q="make the dentist open on Wednesday. How many rounds does it need now, and why?">Three. Wednesday already works, so the question about Friday is never asked. The agent does only what the situation requires.</Check>
      <Check q="set the limit to 2. What is better about stopping than about guessing?">You get an honest “not finished” and can help. A guess might book an appointment on a day when the dentist is closed.</Check>
    </>],
    ['What the model really sees', <>
      <p>Between two rounds the model remembers nothing. Your program keeps a list and sends <b>all of it</b> each time. In round 3 the model reads this:</p>
      <pre className="code">{`Task: Book the dentist for a day when I am free.
Tools: read_calendar(), dentist_open(day), ask_person(text)

You called read_calendar()      -> free: Wed, Fri
You called dentist_open(Wed)    -> no, closed

What is your next step?`}</pre>
      <p>So the “memory” of an agent is simply this growing text. What is not in it does not exist for the agent.</p>
    </>],
    ['Why long tasks are expensive and shaky', <>
      <p><b>The cost by hand.</b> The task and the tools take 500 tokens, and each round adds 300. Because everything is read again each time, five rounds cost 500 + 800 + 1,100 + 1,400 + 1,700 = <b>5,500</b> tokens. Ten rounds cost <b>18,500</b>, more than three times as much.</p>
      <p><b>The reliability by hand.</b> Each step goes well in 95 of 100 cases. Ten steps in a row: 0.95 × 0.95 × … ten times = <b>60%</b>.</p>
      <StepCost />
      <p>That is why good agents have checks on the way. If a mistake is noticed at once and repaired, it does not multiply. Saved start texts, called prompt caching, reduce the cost.</p>
      <Check q="your agent needs 10 steps at 95%. What helps more: 5 steps at 95%, or 10 steps at 97%?">Five steps give 0.95⁵ = 77%. Ten steps at 97% give 0.97¹⁰ = 74%. Both help about equally. Often it is easier to save steps, for example with one better tool.</Check>
    </>],
    ['Good tools make good agents', <>
      <ul><li><b>A clear name and description.</b> The model chooses by reading them. “data2” helps nobody.</li><li><b>One tool for a whole job.</b> “find_free_days(week)” saves rounds compared with seven questions, one for each day.</li><li><b>Short results.</b> Give back the three fitting mails, not the whole mailbox. Everything lands in the memory.</li><li><b>Errors with advice.</b> “Date must look like 2027-03-05” lets the agent correct itself. “Error 400” does not.</li></ul>
      <p>How a single call works in detail is the topic of <a href="#tool-calling/deep">Tool calling, in depth</a>.</p>
    </>],
    ['Limits are not optional', <>
      <Table head={['Limit', 'Protects against']} rows={[['At most N rounds', 'Running in circles and endless cost'], ['Only the tools it needs', 'Great damage from a small mistake'], ['Ask before paying, sending, deleting', 'Things that cannot be undone'], ['Treat pages and mails as material, not as orders', 'Hidden instructions from strangers'], ['Write down every step', 'Not knowing afterwards what happened']]} />
      <p>A rule in the prompt is not enough for this. The limits belong in your <b>program</b>, where the model cannot talk its way around them.</p>
    </>],
    ['Write the loop yourself', <>
      <p>This is the whole idea in plain Python. The function decide() stands in for the language model and follows a few rules, so that you need no account.</p>
      <Program code={program} output={output} />
      <p><b>Try this:</b> add “Fri” to BUSY and run it again. Then set DENTIST_CLOSED to an empty set().</p>
      <p>To make it a real agent, replace decide() with a call to a language model: send the history and the list of tools, and read which tool it wants. The loop, the limit and the question to the person stay in your hands.</p>
    </>],
    ['Do you need an agent?', <>
      <Find film="agents" words={['The task', 'This is how it runs']} ask="What fits best?" hint="Can you write down all the steps before you start?" options={['One call', 'A fixed chain', 'An agent']} cases={[
        ['Case 1', [['Task', 'Translate this mail into French']], 0, 'No tool, no decision. One call is enough, and it is the cheapest.'],
        ['Case 2', [['Task', 'For every invoice: read the amount, compare it with the order, enter it']], 1, 'The steps are always the same. A fixed chain is quicker, cheaper and can be tested part by part.'],
        ['Case 3', [['Task', 'Find out why the website has been slow since yesterday']], 2, 'Each finding decides where to look next. Nobody can write down the way in advance.']]} />
      <p>Start with the simplest thing that works. Many things called “agent” are, and should be, fixed chains with a language model in one or two places.</p>
    </>],
    ['When it goes wrong', <>
      <Table head={['What you see', 'Usual cause', 'Try this']} rows={[['The same call again and again', 'The result does not say what was wrong', 'Clearer error messages, and a stop after repeats'], ['It says “done”, but nothing happened', 'It believes its own text', 'Let your program check the real state'], ['It forgets the goal', 'The memory is full of old results', 'Repeat the goal, shorten old results'], ['It uses the wrong tool', 'Two tools sound alike', 'Better names, or one tool less'], ['It does more than asked', 'The task had no border', 'Say what it must not touch']]} />
      <p>To test an agent, do not look only at the end. Look at the path as well: did it check before it acted? See <a href="#trajectory-testing">Testing an agent’s path</a>.</p>
    </>],
  ],
  takeaways: ['An agent is a model, tools, a memory and a loop with an end.', 'The next step depends on what the last one showed.', 'The memory is a growing text that is read again each time.', 'Many steps multiply cost and mistakes.', 'If you can write the steps down in advance, you need no agent.'],
  questions: [
    ['What is the difference between a chain and an agent?', 'In a chain, the programmer fixed the order of steps in advance. In an agent, the model chooses the next step after seeing the result of the last one.'],
    ['Each of 20 steps works in 98% of cases. How often does the whole task work?', '0.98 multiplied 20 times is about 67%. So one task in three would fail without checks on the way.'],
    ['Why should the rule “ask before deleting” stand in the program and not only in the prompt?', 'A model can overlook a prompt or be tricked. The program decides whether the tool really runs, so only there is it a true barrier.'],
    ['Your agent runs in circles. Name two measures.', 'Limit the rounds, and give back clear error messages that say what to change. You can also stop it when the same call comes twice with the same result.'],
  ],
  sources: [['ReAct: reasoning and acting (Yao and others, 2022)', 'https://arxiv.org/abs/2210.03629'], ['Hugging Face Agents Course: think, act, observe', 'https://huggingface.co/learn/agents-course/en/unit1/agent-steps-and-structure'], ['Claude docs: tool use', 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview']],
  next: ['tool-calling', 'agent-patterns', 'agent-permissions', 'agent-memory', 'trajectory-testing'],
};
