import { HowMuchText, NextWord, OwnModel, Prefer } from '../../components/ModelFigures.jsx';
import { Check, Find, Program, Table } from '../../components/DeepParts.jsx';
import program from './how-llms-are-trained.py?raw';
import output from './how-llms-are-trained.out.txt?raw';

export const llmTraining = {
  minutes: 30,
  lead: 'From random numbers to a helpful assistant. You train a small language model yourself, in your browser, and see exactly when it starts to answer.',
  goals: ['Calculate one learning step for the next word', 'Explain the three stages of training', 'Train a tiny model and change its behaviour', 'Say what each stage can and cannot do', 'Estimate how much text a model needs'],
  sections: [
    ['Three stages, three different teachers', <>
      <Table head={['Stage', 'Learns from', 'Afterwards it can']} rows={[['1. Reading (pre-training)', 'Huge amounts of text', 'Continue any text. It knows language and many facts'], ['2. Practising answers (fine-tuning)', 'Thousands of good question and answer pairs', 'Reply instead of merely continuing'], ['3. Preferences (RLHF, DPO)', 'People’s or rules’ judgement: this answer is better than that one', 'Be more helpful, more honest and more careful']]} />
      <p>In all three, the same thing happens inside: a guess, an error, a small correction of the weights. Only the examples are different. Almost all of the computing time goes into stage 1.</p>
    </>],
    ['Stage 1 by hand: guess the next word', <>
      <p>The text so far is “the”. Our small model knows four words that could follow: cat, dog, milk, sleeps. At first it knows nothing, so all scores are 0, and each word gets 25%.</p>
      <p>Now it reads “the <b>cat</b>”. The rule for each word is: <b>new score = old score + (right answer − chance)</b>. The right answer is 1 for the word that really came and 0 for all others.</p>
      <Table head={['Word', 'Right answer', 'Chance', 'New score', 'New chance']} rows={[['cat', '1', '0.25', '0 + (1 − 0.25) = 0.75', '48%'], ['dog', '0', '0.25', '0 + (0 − 0.25) = −0.25', '17%'], ['milk', '0', '0.25', '−0.25', '17%'], ['sleeps', '0', '0.25', '−0.25', '17%']]} />
      <p>The new chances come from softmax: e^0.75 = 2.12 and e^−0.25 = 0.78, so 2.12 ÷ (2.12 + 3 × 0.78) = 48%.</p>
      <p>How wrong it was is measured by the loss, the minus logarithm of the chance it gave to the right word. Before: −ln(0.25) = <b>1.39</b>. After: −ln(0.48) = <b>0.74</b>. Smaller is better, and 0 would be perfect.</p>
      <p>Press <b>the cat</b> once and compare. Then let it read “the dog” a few times and see what happens to the cat.</p>
      <NextWord />
      <Check q="it reads “the cat” and “the dog” equally often. Can the loss ever reach 0?">No. After “the”, both are really possible, so the best it can do is about 50% for each. Then the loss stays near −ln(0.5) = 0.69. A good model is not certain, it is rightly uncertain.</Check>
    </>],
    ['Nobody has to write the answers', <>
      <p>Notice something important: no person had to mark anything. The text itself contains the right answer, namely the next word. This is called self-supervised learning, and it is the reason why so much text can be used.</p>
      <p>To guess well, the model has to pick up a lot by the way. To finish “The capital of Norway is …” it needs a fact. For “12 + 7 = …” it needs a sum. For “She dropped the glass and it …” it needs some idea of the world.</p>
    </>],
    ['Watch the change from reading to answering', <>
      <p>A model that has only read is not a helper. Ask it “How do I boil an egg?” and it may go on with “How do I fry an egg?”, because on the internet questions often stand in lists.</p>
      <p><b>Do it yourself:</b> press “Read the text” and look at how it continues. Then press “Practise the answer”.</p>
      <OwnModel />
      <p>Now change the texts. If you let it read a cooking book, then it talks like one. If you practise a rude answer, then it becomes rude. <b>A model is what it was trained on.</b></p>
      <Check q="practise the answer first and read the text afterwards. What changes?">The reading partly covers up the practice, because both change the same scores. Real models have this problem too. It is called catastrophic forgetting, and it is one reason why the answers are practised last.</Check>
    </>],
    ['Stage 2 in real models', <>
      <p>People write thousands of examples: a request and the kind of answer they would wish for. The model practises on them in the same way as before. It now guesses the words of the good answer.</p>
      <p>Some things are learned only here: that there is a user and an assistant, when an answer is finished, how to keep to a format, and when to say “I do not know”. Quality counts more than quantity. A few thousand careful examples can change the behaviour a lot.</p>
      <p>What this stage does badly is teach new facts. If the examples claim things the model has never read, it can learn a dangerous habit: to sound sure without knowing.</p>
    </>],
    ['Stage 3: which answer is better?', <>
      <p>It is hard to write the perfect answer, but easy to say which of two is better. So the model writes two, and a judge chooses. The sum is one you know already:</p>
      <ol className="calc"><li>Both answers are equally likely: the chance of A is 0.50</li><li>The judge prefers A. Error: 1 − 0.50 = 0.50</li><li>The difference between the two rises from 0 to 0.50</li><li>Squeezed by the sigmoid curve, A now has <b>0.62</b></li></ol>
      <Prefer />
      <p>In <b>RLHF</b> a second model first learns to imitate the judges and then rates very many answers. <b>DPO</b> skips this second model and uses the pairs directly. For tasks with a checkable result, such as maths or code, a program can be the judge.</p>
      <Check q="the judges always prefer long answers. What will happen?">The model becomes long-winded, even when two words would do. It learns what was rewarded, not what was meant. That is why the instructions for the judges matter so much.</Check>
    </>],
    ['How much text does it take?', <>
      <p>A study from 2022, known as Chinchilla, found that a model and its text should grow together: about 20 tokens for each weight. Move the slider and compare it with a human life.</p>
      <HowMuchText />
      <p>A person learns to speak with far less. We also see, touch and try things out, and we ask questions. Why models need so much more is still being studied.</p>
    </>],
    ['Where does the text come from?', <>
      <p>From web pages, books, program code, scientific papers, licensed collections and, more and more, texts written by other models. Before training, much of it is thrown away:</p>
      <ul><li><b>Doubles:</b> the same text a thousand times teaches nothing new and is learned by heart.</li><li><b>Rubbish:</b> menus, spam, broken pages.</li><li><b>Private data:</b> addresses and phone numbers, as far as they are recognised.</li><li><b>Test questions:</b> if they are in the training text, later exam results are worthless.</li></ul>
      <p>Whether and how protected works may be used is the subject of court cases and new laws in several countries. This is not settled everywhere.</p>
    </>],
    ['Train one on your own computer', <>
      <p>The same two stages in plain Python. It trains in a moment.</p>
      <Program code={program} output={output} />
      <p>Look at the two answers. The weights, the program and the question are the same. Only 20 rounds of practice lie between them.</p>
      <p><b>Try this:</b> leave out the reading stage. It then answers the one question it practised but knows nothing else. With the reading stage it has both.</p>
    </>],
    ['What training does not do', <>
      <Find film="how-llms-are-trained" words={['The claim', 'What is really true']} ask="Is this right?" hint="Think about what the model practised in each stage, and when the weights change." options={['Right', 'Wrong']} cases={[
        ['Claim 1', [['Claim', 'The model knows everything that happened until this morning']], 1, 'Training ends on a certain day, the cut-off date. It learns about later events only through search or documents.'],
        ['Claim 2', [['Claim', 'After stage 3 it can no longer invent things']], 1, 'It happens less often, but it is still a model that writes what is likely. Check important facts.'],
        ['Claim 3', [['Claim', 'If a fact stood in very many texts, the model is more likely to know it']], 0, 'Frequent facts get many corrections in the same direction. Rare ones get only a few, so that is where most inventions happen.']]} />
    </>],
  ],
  takeaways: ['Stage 1 learns from the next word, without any human marking.', 'Only stage 2 turns a text-continuer into an assistant.', 'Stage 3 teaches taste and care, by comparing answers.', 'Each time: guess, error, small correction.', 'A model is what it was trained on, with all its gaps.'],
  questions: [
    ['Why does a model that has only read answer a question with more questions?', 'It continues the text in the most usual way. In many texts a question is followed by further questions. Nobody has shown it yet that it should reply.'],
    ['The model gives the right word a chance of 50%. How large is the loss? And at 10%?', '−ln(0.5) = 0.69 and −ln(0.1) = 2.30. The smaller the chance for the right word, the steeper the loss rises.'],
    ['Should you use fine-tuning to teach a model your price list?', 'Better not. Facts stick unreliably, and every new price would need new training. Give it the list with the question, as RAG does.'],
    ['What is the difference between RLHF and DPO?', 'Both learn from comparisons. RLHF first trains a judge model and uses its marks. DPO changes the model directly with the pairs, which is simpler.'],
  ],
  sources: [['InstructGPT: learning from human feedback (Ouyang and others, 2022)', 'https://arxiv.org/abs/2203.02155'], ['Chinchilla: how much data for which size (Hoffmann and others, 2022)', 'https://arxiv.org/abs/2203.15556'], ['DPO (Rafailov and others, 2023)', 'https://arxiv.org/abs/2305.18290'], ['3Blue1Brown: transformers', 'https://www.3blue1brown.com/lessons/gpt/']],
  next: ['preference-tuning', 'fine-tuning', 'scaling-laws', 'hallucination'],
};
