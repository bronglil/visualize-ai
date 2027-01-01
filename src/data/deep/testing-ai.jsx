import { LazyJudge, Luck, RuleCheck } from '../../components/CraftFigures.jsx';
import { Check, Find, Program, Table } from '../../components/DeepParts.jsx';
import program from './testing-ai.py?raw';
import output from './testing-ai.out.txt?raw';

export const testingDeep = {
  minutes: 20,
  lead: 'An AI answers differently each time. You write rules, find out how much was luck, and catch a judge who is no good.',
  goals: ['Write rules instead of comparing word by word', 'Say how sure a result is', 'Compare two versions fairly', 'Check whether an AI judge can be trusted', 'Build a test set that stays useful'],
  sections: [
    ['Why LLM testing is different', <>
      <p>A calculator always says 4. So one test is enough, and you compare exactly. An AI says “30 days” today and “within a month” tomorrow. Both are right, and no test that compares letter by letter would notice.</p>
      <p>So you ask differently: not “Is it this text?”, but <b>“Is everything in it that must be in it?”</b> And not once, but many times.</p>
    </>],
    ['Rule-based checks', <>
      <p>Write down what every good answer must contain, and what must never be in it. Many such rules are one line of code.</p>
      <RuleCheck />
      <Check q="a bot writes: “Within a month. [1]” That is right, but our rule says no. What now?">The rule is too strict. Allow “a month” as well, or let a judge decide this point. A test that punishes right answers leads you astray.</Check>
    </>],
    ['Evaluation methods: code, model, human', <>
      <Table head={['Examiner', 'Good for', 'Weak point']} rows={[['Rule in code', 'numbers, form, length, forbidden words', 'does not understand meaning'], ['AI as judge', '“Is it polite?” “Does it agree with the source?”', 'has preferences of its own, must be checked'], ['Person', 'difficult and important cases', 'slow and expensive']]} />
      <p>Use them in this order: rules for everything, the judge for what is left, a person for samples and for the most important cases.</p>
    </>],
    ['Sample size and uncertainty', <>
      <p>9 of 10 right. Is the bot 90% good? Perhaps. Perhaps also 60% and lucky. The more questions, the narrower the range.</p>
      <p><b>A rule of thumb by hand</b> for 90 of 100:</p>
      <ol className="calc"><li>Rate right × rate wrong: 0.9 × 0.1 = 0.09</li><li>Divided by the number: 0.09 ÷ 100 = 0.0009</li><li>The root: 0.03</li><li>Twice that: 0.06, so the truth is roughly <b>90% ± 6</b></li></ol>
      <p>The figure uses a more exact method, which also works for few questions. There it is 83% to 94%.</p>
      <Luck />
      <Check q="how many questions do you need to halve the range?">Four times as many, because of the root. From 100 to 400 questions ± 6 becomes ± 3.</Check>
    </>],
    ['Comparing two versions', <>
      <p>Ask both versions <b>the same</b> questions. Then only the questions where they differ count.</p>
      <p><b>By hand:</b> 200 questions. Both right: 170. Both wrong: 10. Only A right: 6. Only B right: 14. So they differ in 20 cases, and B wins 14 to 6. If you toss a coin 20 times, a result at least this uneven turns up in about 12 of 100 tries. <b>That is not yet proof.</b> With 18 to 2 it would be: a coin does that less than once in a thousand tries.</p>
      <p>And read these 20 cases. They show you not only whether B is better, but also where.</p>
    </>],
    ['LLM as a judge', <>
      <p>A judge gets the question, the answer and a clear rule, and says yes or no. It works well if the rule is exact. “Is the answer good?” is a bad rule. “Does it name a time limit that is in the source?” is a good one.</p>
      <p>Judges have weak points that have been measured: some prefer the answer that stands <b>first</b>, others the longer or the more nicely formatted one. So let it compare each pair twice, once in each order. If the verdict changes, it does not count.</p>
    </>],
    ['Validating the judge', <>
      <p>You do. Have a person check 100 answers and compare. But take care: if most answers are good, even a judge that never looks agrees most of the time.</p>
      <LazyJudge />
      <Check q="a judge agrees with the person 95 times out of 100. Ten answers were bad. What is the least it can have found?">Five. If it is wrong 5 times and all of these are missed bad answers, it has found only 5 of 10. So always ask separately: how many of the bad ones does it find?</Check>
    </>],
    ['Troubleshooting evaluations', <>
      <Find film="testing-ai" ask="What is wrong with this test?" hint="Would you bet money on the result? What would you want to know first?" options={['Too few questions', 'The rule is too strict', 'The judge does not look']} cases={[
        ['Case 1', [['Test', '5 questions, 5 right. “Our bot is perfect!”']], 0, 'With 5 of 5 the true rate can still be below 60%. Ask at least a hundred.'],
        ['Case 2', [['Test', 'The answer must be exactly “30 days”. The bot says “thirty days” and fails.']], 1, 'The answer is right. Check the meaning, not the letters.'],
        ['Case 3', [['Test', 'The AI judge calls all 100 answers good. A person finds 12 bad ones.']], 2, 'It agrees 88 times out of 100 and has not found a single bad one. Give it an exact rule and show it examples of bad answers.']]} />
    </>],
    ['Implementation in Python', <>
      <p>The program checks answers by rules and then tests the same bot with more and more questions.</p>
      <Program code={program} output={output} />
      <p>The bot never changed. With 10 questions it looks like 80%, with 1,000 you get close to the truth of 88%.</p>
      <p><b>Try this:</b> change Random(7) to another number. Watch which line jumps the most.</p>
    </>],
    ['Building and maintaining a test set', <>
      <ol className="calc"><li><b>Collect real questions,</b> not only those you thought up</li><li><b>Also the nasty ones:</b> typing errors, angry customers, tricks, questions without an answer</li><li><b>Every mistake from real life becomes a new test.</b> So it never comes back unnoticed</li><li><b>Keep some questions secret,</b> so that you do not tune the bot to the test</li><li><b>Test before every change:</b> new prompt, new model, new documents</li></ol>
      <p>And decide <b>before</b> the test what is good enough. 90% is fine for jokes. For the dose of a medicine it is not.</p>
    </>],
  ],
  takeaways: ['Check what is in the answer, not the exact words.', 'One good answer proves nothing. Count many.', 'Compare versions on the same questions.', 'An AI judge must be checked, above all on the bad answers.', 'Every mistake from real life becomes a new test.'],
  questions: [
    ['Version A has 90 of 100, version B 92 of 100. Do you switch?', 'Not because of this. The ranges overlap almost completely. I would ask more questions, or look at those where the two differ.'],
    ['Why is “agrees in 90% of cases” not enough for a judge?', 'If 90% of the answers are good, a judge that always says “good” reaches 90% too. What matters is how many bad answers it finds and how many of its alarms are right.'],
    ['How do you stop a judge from preferring the first answer?', 'Let it compare each pair in both orders and count only the verdicts that stay the same. Or let it mark each answer by itself against a fixed rule.'],
    ['All tests pass, but customers complain. What now?', 'The test set does not look like real life. Take the complaints, turn them into test questions, and run everything again.'],
  ],
  sources: [['Claude docs: define success and build tests', 'https://platform.claude.com/docs/en/test-and-evaluate/develop-tests'], ['Judging with a language model (the study behind MT-Bench)', 'https://arxiv.org/abs/2306.05685'], ['A study of the preference for a position', 'https://arxiv.org/abs/2406.07791'], ['A survey of AI judges', 'https://arxiv.org/abs/2412.05579']],
  next: ['golden-sets', 'llm-as-judge', 'trajectory-testing', 'eval-driven', 'ab-testing'],
};
