import { Exam, LoraSize, LoraStep } from '../../components/CraftFigures.jsx';
import { Check, Find, Program, Table } from '../../components/DeepParts.jsx';
import program from './fine-tuning.py?raw';
import output from './fine-tuning.out.txt?raw';

export const fineTuningDeep = {
  minutes: 22,
  lead: 'A finished model learns a new habit. You train one weight step by step, watch a model learn by heart, and learn when to leave it alone.',
  goals: ['Decide between prompt, RAG and fine-tuning', 'Collect examples that help', 'Follow one training step with LoRA by hand', 'See when more training does harm', 'Prove that the new model is better'],
  sections: [
    ['What fine-tuning changes', <>
      <p>A finished model is made of weights, a great many numbers. Fine-tuning goes on training with your own examples and changes these numbers a little. After that the model behaves differently, even without a long prompt.</p>
      <p>It is good for <b>habits</b>: a tone, a fixed form, sorting into your own groups. It is bad for <b>facts that change</b>, such as prices. They would be baked in, and nobody could look up where they came from.</p>
    </>],
    ['Prompting, RAG or fine-tuning?', <>
      <p>Try the cheap things first. A prompt is changed in a minute, a training takes days.</p>
      <Find film="fine-tuning" words={['The problem', 'What helps']} ask="What would you take?" hint="Is an instruction missing, is knowledge missing, or is a habit missing?" options={['A better prompt', 'RAG', 'Fine-tuning']} cases={[
        ['Case 1', [['Problem', 'The bot should know today’s prices']], 1, 'This is knowledge that changes. Look it up each time and put it into the question.'],
        ['Case 2', [['Problem', 'The bot answers in long paragraphs. Nobody has told it to be brief.']], 0, 'One sentence in the prompt may already solve it. Training would be far too much.'],
        ['Case 3', [['Problem', 'A 3-page prompt with 20 examples works, but it is sent along 50,000 times a day']], 2, 'The habit is clear and always the same, and you have examples. Now it pays to build it in and make the prompt short.']]} />
    </>],
    ['Preparing training data', <>
      <p>An example is a pair: a question, and the answer you wish for.</p>
      <pre className="code">{`{"messages": [
  {"role": "user", "content": "Where is my parcel? Order 5121"},
  {"role": "assistant", "content": "Thanks for asking! Order 5121
      left us on Monday and should arrive by Thursday."}
]}`}</pre>
      <p>The exact form differs between providers. What matters is always the same:</p>
      <ul><li><b>Every answer is one you would be proud of.</b> The model also learns your mistakes.</li><li><b>Variety.</b> Short and long, friendly and angry, easy and difficult questions.</li><li><b>Also the cases where it should say no.</b></li><li><b>No private data.</b> What is in the examples can come out again later.</li></ul>
      <p>How many? Start with a few dozen to a few hundred, and measure. Add more only if the score still rises.</p>
    </>],
    ['Low-rank adaptation (LoRA)', <>
      <p>To change all the numbers of a large model takes a lot of memory. <b>LoRA</b> leaves the old table alone and lays two narrow strips of numbers beside it. Multiplied with each other they make a small addition. Only the strips learn.</p>
      <p><b>By hand:</b> the table is 4,096 × 4,096 = 16,777,216 numbers. The two strips with rank 8 are 2 × 4,096 × 8 = <b>65,536</b>. That is 0.39%.</p>
      <LoraSize />
    </>],
    ['Worked example: one training step', <>
      <p>The smallest LoRA in the world: one old weight, and two new numbers a and b. Press the button once and follow the sum with a pencil.</p>
      <LoraStep />
      <Check q="why does b start at 0?">So that the addition is 0 at the beginning. The model then starts exactly where it was, and not with a random disturbance.</Check>
    </>],
    ['Overfitting and the validation set', <>
      <p>Train long enough on few examples, and the model knows them by heart. On its own examples it looks wonderful. On new questions it gets worse. So you hide some examples before the training and use them as an exam.</p>
      <Exam />
      <Check q="you have 8 examples and 300 rounds look best on the training line. When do you stop?">Where the hidden exam is best, here after about 35 rounds. And then you collect more examples. With 80 the exam becomes far better than with 8, however long you train.</Check>
    </>],
    ['Hyperparameters', <>
      <Table head={['Knob', 'Too little', 'Too much']} rows={[['Rounds (epochs)', 'the habit does not stick', 'it learns by heart'], ['Learning rate', 'hardly anything happens', 'it forgets old skills or falls apart'], ['Rank in LoRA', 'not enough room for the habit', 'more memory and more danger of learning by heart']]} />
      <p>Take the default values of your tool first. Turn one knob at a time and look at the hidden exam after each.</p>
    </>],
    ['Evaluating the fine-tuned model', <>
      <p>Put the old model <b>with its best prompt</b> against the new one. Same hidden questions, same rules.</p>
      <p><b>By hand:</b> with 50 hidden questions the old one passes 40, the new one 47. That is 80% against 94%. Then also ask some questions that have nothing to do with your habit. If the new model has got worse there, it has <b>forgotten</b> something.</p>
      <p>And calculate: if the long prompt had 2,000 tokens and the short one has 200, you save 1,800 per question. At 50,000 questions a day that is 90 million tokens. Against this stand the training, the operation, and the next training when a better basic model appears.</p>
    </>],
    ['Implementation in Python', <>
      <p>The program first does the small LoRA sum from above. Then it trains a model with 12 weights on 10, 30 and 300 examples.</p>
      <Program code={program} output={output} />
      <p>Look at the line with 10 examples: 0.01 on its own, 3.40 on the hidden ones. It knows everything by heart and has understood little.</p>
      <p><b>Try this:</b> change 300 rounds to 30. Which line gets better?</p>
    </>],
    ['The complete fine-tuning workflow', <>
      <ol className="calc"><li>Write the best prompt you can, and measure it</li><li>Collect examples and hide some of them</li><li>Train with LoRA and default values</li><li>Compare on the hidden questions, and on other subjects</li><li>Let a few people use it first, and keep the old model ready</li></ol>
      <p>If step 1 is already good enough, you have saved yourself the other four.</p>
    </>],
  ],
  takeaways: ['First the prompt, then RAG, only then fine-tuning.', 'Fine-tuning teaches habits. Changing facts belong in RAG.', 'The model copies your examples, including their mistakes.', 'LoRA trains a small addition and leaves the old model untouched.', 'Only hidden examples show whether it has really learned.'],
  questions: [
    ['A company wants a bot that knows its 500 manuals. Fine-tuning?', 'No, RAG. The manuals change, and people want to see the source. Fine-tuning could be added later for the tone.'],
    ['What is the advantage of LoRA over training everything?', 'Far fewer numbers to learn, so less memory and a small file. And the basic model stays as it is: you can add, remove or exchange the addition.'],
    ['The training loss falls and falls. Is that good news?', 'Only if the loss on hidden examples falls as well. If that one rises, the model is learning by heart.'],
    ['After training the bot is polite, but suddenly bad at arithmetic. What happened?', 'It has forgotten something while learning something new. Use a smaller learning rate or fewer rounds, mix in other kinds of examples, and test such skills from now on.'],
  ],
  sources: [['LoRA (the original paper)', 'https://arxiv.org/abs/2106.09685'], ['Hugging Face: LoRA in practice', 'https://huggingface.co/docs/peft/main/en/conceptual_guides/lora'], ['Hugging Face course: fine-tuning with LoRA', 'https://huggingface.co/learn/llm-course/en/chapter11/4'], ['LoRA learns less and forgets less', 'https://arxiv.org/abs/2405.09673']],
  next: ['lora', 'preference-tuning', 'golden-sets', 'rag', 'prompt-anatomy'],
};
