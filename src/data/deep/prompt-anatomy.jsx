import { Builder, Checker, Luck } from '../../components/ModelFigures.jsx';
import { Check, Find, Program, Table } from '../../components/DeepParts.jsx';
import program from './prompt-anatomy.py?raw';
import output from './prompt-anatomy.out.txt?raw';

export const prompting = {
  minutes: 25,
  lead: 'Not a list of magic words, but a method: say what is missing, write down what “good” means, and measure whether a change helped.',
  goals: ['Find the gaps in a prompt', 'Write a prompt with five parts', 'Turn “good” into rules you can check', 'Tell a real improvement from luck', 'Choose the right remedy for a bad answer'],
  sections: [
    ['Why wording matters', <>
      <p>A language model continues your text in the most likely way. If you write “Write about my bakery”, thousands of texts fit. It takes the most ordinary one. Each thing you add makes the group of fitting texts smaller, until only the kind you want is left.</p>
      <p>So a prompt is not a spell. It is a <b>briefing</b>, as you would give it to a clever new colleague who knows nothing about your shop.</p>
    </>],
    ['The five parts', <>
      <Table head={['Part', 'Question it answers', 'Bakery']} rows={[['Task', 'What should be done?', 'Write one line of advertising'], ['Facts', 'What must it know?', 'Asha’s, in Pune, opens at 7 am'], ['Reader', 'Who is it for?', 'Students who walk past at 8'], ['Example', 'What does good look like?', '“Cold hands? Hot chai. You know where.”'], ['Limits', 'How long, and what not?', 'At most 10 words, no “best”']]} />
      <p>Switch the parts on and off. Each one that is missing leaves a gap, and the AI fills gaps with guesses.</p>
      <Builder />
      <p>Not every prompt needs all five. For “What is the capital of Peru?” the task alone will do. The more the result depends on you and your situation, the more parts you need.</p>
      <Check q="only the facts are missing. What will the AI probably invent?">A name, an opening time or an address. It was asked for an advert, adverts contain such things, and nobody told it the real ones. Missing facts are the most dangerous gap, because the result still looks fine.</Check>
    </>],
    ['Examples teach more than adjectives', <>
      <p>“Write in a fresh, short, slightly cheeky way” means something different to everyone. One good example shows length, rhythm and tone at the same time. Three to five different examples are often a good number.</p>
      <ul><li><b>Show the hard cases too.</b> If some mails contain no order number, show what should happen then.</li><li><b>Make them differ.</b> If all examples are about bread, it may write about bread when you ask for cake.</li><li><b>Mark them clearly,</b> so that it does not take an example for the task.</li></ul>
      <pre className="code">{`<example>
Mail: "Where is my parcel? Number 4711"
Result: {"topic": "delivery", "order": "4711"}
</example>
<example>
Mail: "Do you also sell gift cards?"
Result: {"topic": "question", "order": null}
</example>`}</pre>
    </>],
    ['Write down what “good” means', <>
      <p>“I like it” cannot be measured. So split good into small rules that can be answered with yes or no. This answer fails all four of our rules. Repair it.</p>
      <Checker />
      <p>Rules that a program can check cost nothing and never get tired. For the rest, such as “sounds friendly”, you need a person, or a second model with an exact question. See <a href="#llm-as-judge">LLM as a judge</a>.</p>
      <Check q="can a line pass all four rules and still be bad?">Yes. “7 Asha’s 7” would pass. Rules catch faults, but they do not prove quality. So read a few answers yourself every time.</Check>
    </>],
    ['Better, or just lucky?', <>
      <p>You change the prompt, try it twice, and both answers are nice. Does that prove anything? Ask each prompt ten times. A passes 6 times, B passes 9 times. That sounds clear, but it is not:</p>
      <Table head={['Result', 'True share probably lies between', 'Verdict']} rows={[['A: 6 of 10', '31% and 83%', ''], ['B: 9 of 10', '60% and 98%', 'The ranges overlap. It could be luck'], ['A: 60 of 100', '50% and 69%', ''], ['B: 90 of 100', '83% and 94%', 'No overlap. B is really better']]} />
      <p>Same percentages, different certainty. Move the sliders and see how many tests you need.</p>
      <Luck />
      <p className="note"><b>In practice:</b> collect 20 to 50 real inputs, including the nasty ones. Run old and new on all of them. Change only <b>one</b> thing at a time, or you will not know what helped.</p>
    </>],
    ['Structure for long prompts', <>
      <p>When a prompt gets long, keep instructions and material apart. Headings or tags help the model to see what is what.</p>
      <pre className="code">{`You answer mails for a bicycle shop.

<rules>
- At most 80 words.
- If the order number is missing, ask for it.
- Never promise a delivery date.
</rules>

<mail>
... the customer's text ...
</mail>

Write the reply.`}</pre>
      <ul><li><b>Long documents first, the question last.</b> Many providers recommend this order for long texts.</li><li><b>Say what to do, not only what not to do.</b> “Write in plain sentences” works better than “no lists, no bold, no headings”.</li><li><b>Give the reason.</b> “At most 80 words, because people read it on a phone” helps in cases your rule did not foresee.</li><li><b>Allow a way out.</b> “If it is not in the text, say so” prevents inventions.</li></ul>
    </>],
    ['Big tasks in small steps', <>
      <p>“Read these 50 complaints and write me a report” is four tasks in one. Split them: sort the complaints, count each group (with a normal program), choose two quotes for each, write the report. Each step can be checked, and a mistake does not spoil everything.</p>
      <p>For thinking tasks it helps to let the model work first and give the result afterwards. Many newer models do this by themselves, and then a long “think step by step” is no longer needed.</p>
    </>],
    ['Compare two prompts with a program', <>
      <p>This program checks answers by the four rules and shows how certain the result is. The sample answers were written by hand. Replace them with real ones from any chatbot.</p>
      <Program code={program} output={output} />
      <p>Look at the ranges: 4% to 62% and 38% to 96%. They overlap. With only five answers each, even “1 of 5 against 4 of 5” is not proof yet.</p>
    </>],
    ['Which remedy for which illness?', <>
      <Find film="prompt-anatomy" ask="What helps best?" hint="Is the AI missing knowledge, an example, or is it the wrong tool altogether?" options={['Give the facts', 'Show an example', 'Use a program instead']} cases={[
        ['Case 1', [['You ask for', 'A reply about our guarantee'], ['You get', '“Our guarantee is 5 years.” (It is 2)']], 0, 'It cannot know your guarantee. Put the rule into the prompt, or let RAG fetch it.'],
        ['Case 2', [['You ask for', 'Product texts “in our style”'], ['You get', 'Correct, but it sounds like a catalogue']], 1, 'Style is hard to describe and easy to show. Give it three of your best texts.'],
        ['Case 3', [['You ask for', 'The sum of 340 invoices'], ['You get', 'A number that is slightly wrong']], 2, 'Exact sums are not a matter of wording. Let a spreadsheet or a tool do it.']]} />
      <Table head={['Illness', 'Remedy']} rows={[['Too general', 'Add reader and facts'], ['Wrong format', 'Show the exact format, or use structured output'], ['Forgets a rule', 'Put rules in one list, remove contradictions, shorten'], ['Different every time', 'Lower temperature, clearer limits'], ['Obeys text in a document', 'Mark it as material, and limit what the AI may do']]} />
    </>],
    ['What a prompt cannot do', <>
      <ul><li><b>Give knowledge that is not there.</b> “You are a top lawyer” does not add a single law.</li><li><b>Guarantee safety.</b> “Never reveal the code” is a wish, not a lock. What must stay secret does not belong in the prompt.</li><li><b>Last for ever.</b> After a change of model, test your prompts again. What was needed for an old model can disturb a new one.</li></ul>
    </>],
  ],
  takeaways: ['A prompt is a briefing, not a spell.', 'Each gap is filled with the most ordinary guess.', 'One example beats five adjectives.', 'Write rules you can check, then measure.', 'A few good answers prove nothing. Test more often.'],
  questions: [
    ['Your prompt works for 8 of 10 mails. What do you do first?', 'Look at the two that fail and find out what they have in common. Then change one thing and run all ten again, and better still more than ten.'],
    ['Why can an example do harm?', 'The model copies things you did not mean, such as the length, the topic or a name. So use several that differ from each other.'],
    ['Prompt B passes 9 of 10, prompt A 7 of 10. Do you switch?', 'Not on this evidence. The ranges overlap widely. Test both with about 100 inputs, or look at what the failures have in common.'],
    ['A colleague wants to put “do not hallucinate” into the prompt. Your opinion?', 'It helps little, because the model does not know when it is inventing. Better give it the source text, ask for the passage it used, and allow “I do not know”.'],
  ],
  sources: [['Claude docs: prompting best practices', 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices'], ['OpenAI docs: prompt engineering', 'https://developers.openai.com/api/docs/guides/prompt-engineering']],
  next: ['structured-output', 'chain-of-thought', 'eval-driven', 'golden-sets'],
};
