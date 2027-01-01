import { CountModel, MiniModel, Stages } from '../../components/ModelFigures.jsx';
import { Check, Find, Program, Table } from '../../components/DeepParts.jsx';
import program from './transformer-overview.py?raw';
import output from './transformer-overview.out.txt?raw';

export const transformer = {
  minutes: 30,
  lead: 'All the parts together. You calculate a complete tiny transformer on paper, switch its parts off one by one, and count the weights of a real one.',
  goals: ['Follow a text through all stages', 'Calculate a tiny transformer by hand', 'Say what each part is for', 'Estimate the size of a model', 'Explain how a whole answer is written'],
  sections: [
    ['Input and output of a language model', <>
      <p>A language model does one single thing: it reads a text and gives every token it knows a chance of coming next. Everything else, from poems to program code, is this one step repeated.</p>
      <p>The transformer is the machine in between. It was introduced in 2017 for translation, and today nearly all large language models are built on it. Go through its stages once:</p>
      <Stages />
      <Check q="the text has 5 tokens. Why does the table still have 5 rows after 12 blocks?">Because each block only changes the numbers in the rows. It never adds or removes a word. That is why the same kind of block can be stacked as often as you like.</Check>
    </>],
    ['Worked example: a tiny transformer', <>
      <p>Our model knows five words and two facts: a cat drinks milk, and a dog drinks water. It reads “cat drinks” and must continue.</p>
      <p>The trouble: the last word is “drinks”, and that is the same in both sentences. Only if it finds out <b>who</b> is drinking can it choose correctly.</p>
      <p>Each word is described by three numbers: how much cat, how much dog, how much action. So “cat” = (1, 0, 0) and “drinks” = (0, 0, 1).</p>
      <ol className="calc">
        <li><b>Attention, scores:</b> “drinks” looks for an animal. “Cat” is one and gets 4 points, “drinks” itself gets 0</li>
        <li><b>Attention, shares:</b> softmax turns 4 and 0 into 98% and 2%</li>
        <li><b>Attention, mix:</b> 0.98 × (1, 0, 0) + 0.02 × (0, 0, 1) = (0.98, 0, 0.02)</li>
        <li><b>Shortcut:</b> old + new: (0, 0, 1) + (0.98, 0, 0.02) = <b>(0.98, 0, 1.02)</b>. The word now means “drinking, done by a cat”</li>
        <li><b>Small network, circle 1</b> (cat and action): 0.98 + 1.02 − 1 = <b>1.00</b></li>
        <li><b>Small network, circle 2</b> (dog and action): 0 + 1.02 − 1 = <b>0.02</b></li>
        <li><b>Scores,</b> times 4: milk 4.00, water 0.07, all others 0</li>
        <li><b>Chances:</b> softmax gives <b>milk 93%</b> and about 2% for each other word</li>
      </ol>
      <p>To keep the sum short we left out the position. With two words it is not needed here.</p>
      <p>Here is the same model, live. Change the sentence, then switch off its parts: <b>if this is missing, then that happens</b>.</p>
      <MiniModel />
      <Check q="switch off only attention. Why do cat and dog suddenly give the same result?">The last word is “drinks” in both cases. Without attention nothing from the first word ever reaches it, so the model cannot know who is drinking.</Check>
    </>],
    ['Components of a transformer block', <>
      <Table head={['Part', 'Job', 'If it were missing']} rows={[
        ['Word table', 'Turns IDs into meanings', 'The model would see only shelf numbers'],
        ['Position', 'Says which word comes where', '“Dog bites man” would equal “man bites dog”'],
        ['Attention', 'Brings information from other words', 'Each word would stay alone'],
        ['Small network', 'Draws conclusions and holds much of the knowledge', 'The information would arrive, and nothing would follow from it'],
        ['Shortcut', 'Keeps the old meaning and adds the new one', 'Words would forget what they were, and deep models could hardly be trained'],
        ['Normalising', 'Keeps the numbers at a healthy size', 'They would grow or shrink out of control']]} />
      <p>A good picture for the shortcut is a shared notebook. Each block reads it, writes something into it and passes it on. Nobody tears out a page.</p>
    </>],
    ['Stacking transformer blocks', <>
      <p>One block can follow one step: “who is drinking?”. Many tasks need several steps in a row. Take “The capital of the country where Goethe was born is …”. First Goethe must lead to Germany, and only then Germany to Berlin. Later blocks can use what earlier blocks have found.</p>
      <p>Roughly, early blocks tend to deal with spelling and neighbours, middle ones with facts and relations, and the last ones with the choice of the next word. This is a tendency seen in research, not a strict plan. Nobody assigned these jobs.</p>
    </>],
    ['Counting model parameters', <>
      <p>How do people get from this design to “124 million weights”? For the classic design there is a handy rule: one block has about <b>12 × width × width</b> weights. Four of these twelve parts are attention, eight are the small network.</p>
      <p><b>GPT-2 small, by hand:</b> 12 blocks, width 768, and 50,257 known tokens.</p>
      <ol className="calc"><li>One block: 12 × 768 × 768 = 7.1 million</li><li>All 12 blocks: 84.9 million</li><li>Word table: 50,257 × 768 = 38.6 million</li><li>Table for 1,024 positions: 1,024 × 768 = 0.8 million</li><li>Together: <b>124.3 million</b>, and that is what the real model has</li></ol>
      <CountModel />
      <Check q="a model gets twice as many blocks. Another gets twice the width. Which one grows more?">The one with twice the width. Its blocks become four times as large, because the width is multiplied by itself. Twice the blocks only doubles them.</Check>
    </>],
    ['Text generation and the KV cache', <>
      <p>The model gives a chance to every token, one is chosen and added to the text. Then <b>everything starts again</b> with the longer text. An answer of 300 tokens means 300 runs through all blocks.</p>
      <p>So that it does not repeat all the earlier work, it keeps notes for each word it has already read. That is the <a href="#kv-cache">KV cache</a>. This also explains what you see on the screen: a short wait at first, while your whole text is read, and then word after word at an even pace.</p>
      <p>The model cannot take a token back. If it begins with “The answer is 42, because …”, it will look for reasons for 42. So it helps to ask for the reasoning first and the result afterwards.</p>
    </>],
    ['Parallel training', <>
      <p>When writing, the model works word by word. In training it can learn from all places of a text at the same time: for each word it guesses the next, and the mask prevents it from looking ahead. A text of 1,000 tokens gives 999 exercises in one go.</p>
      <p>Earlier networks (RNNs) had to read one word after the other. That transformers can work in parallel, and so keep thousands of GPU workers busy, is a major reason for their success.</p>
    </>],
    ['Encoder, decoder and encoder-decoder models', <>
      <Table head={['Family', 'May look', 'Good for', 'Example']} rows={[['Decoder', 'only back', 'Writing', 'GPT, Claude, Llama'], ['Encoder', 'both ways', 'Sorting, searching, comparing', 'BERT'], ['Both', 'encoder reads, decoder writes', 'Translating, speech to text', 'the original of 2017, T5, Whisper']]} />
      <p>Much has been improved since 2017: turning angles for the position (RoPE), shared keys and values, other bends such as SwiGLU, and networks made of experts. The plan you have just calculated has stayed the same.</p>
    </>],
    ['Implementation in Python', <>
      <p>This is the model from above in plain Python: word table, attention, shortcut, small network, chances.</p>
      <Program code={program} output={output} />
      <p><b>Try this:</b> in next_word, replace “4 * circles[0]” by “1 * circles[0]”. The model becomes much less sure, because softmax reacts to the size of the scores. Then give “dog” a little cat: [0.5, 1, 0].</p>
      <p>In a real model nobody sets these weights by hand. They come from training, and the three numbers become thousands that have no names.</p>
    </>],
    ['Common misconceptions', <>
      <Find film="transformer-overview" words={['The claim', 'What is really true']} ask="True or false?" hint="Go back to what the machine does in one run: text in, chances for one token out." options={['True', 'False']} cases={[
        ['Claim 1', [['Claim', 'The model stores sentences from the internet in a database and looks them up']], 1, 'There are only weights. It can repeat some texts it saw very often, but it has no list of sentences.'],
        ['Claim 2', [['Claim', 'While it writes, every new token can influence all later ones']], 0, 'Each chosen token becomes part of the text and is read in every later run.'],
        ['Claim 3', [['Claim', 'After your chat the weights have changed, so it has learned from you']], 1, 'In normal use the weights stay still. Your words are in the context, not in the weights. A company may use chats for a later training, if its rules allow it.']]} />
    </>],
  ],
  takeaways: ['Text in, a chance for every possible next token out.', 'Attention fetches information, the small network draws the conclusion.', 'The shortcut keeps the old and adds the new.', 'A block has about 12 × width × width weights.', 'An answer is this one step, repeated for every token.'],
  questions: [
    ['Explain the difference between attention and the small network.', 'Attention moves information between words. The small network then works on each word alone and turns what was collected into something new.'],
    ['Why does the first word of an answer take longer than the following ones?', 'First the whole question has to be read. After that the notes for it are kept, and each new word only needs one more step.'],
    ['How many weights does a model with 24 blocks and width 1,024 have in its blocks?', '24 × 12 × 1,024 × 1,024, about 302 million. The word table comes on top.'],
    ['Why did transformers replace RNNs?', 'They reach distant words directly instead of through a fading memory, and they can be trained in parallel, which suits GPUs.'],
  ],
  sources: [['Attention Is All You Need (Vaswani and others, 2017)', 'https://arxiv.org/abs/1706.03762'], ['3Blue1Brown: transformers', 'https://www.3blue1brown.com/lessons/gpt/'], ['Hugging Face: text generation', 'https://huggingface.co/docs/transformers/en/llm_tutorial']],
  next: ['multi-head-attention', 'kv-cache', 'how-llms-are-trained', 'mixture-of-experts'],
};
