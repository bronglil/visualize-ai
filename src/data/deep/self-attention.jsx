import { AskAround, Cost, Mask, Scale } from '../../components/WordFigures.jsx';
import { Check, Find, Program, Table } from '../../components/DeepParts.jsx';
import program from './self-attention.py?raw';
import output from './self-attention.out.txt?raw';

export const selfAttention = {
  minutes: 25,
  lead: 'The idea at the heart of ChatGPT, Claude and nearly every other language model. You work it out with three words, then see why it costs so much.',
  goals: ['Explain query, key and value', 'Calculate attention for three words', 'Say why the scores are divided', 'Explain why a chatbot may not look ahead', 'Judge what attention costs'],
  sections: [
    ['Why words need context', <>
      <p>“The cat left the milk because <b>it</b> was sour.” You know that “it” is the milk. Change one word: “The cat left the milk because <b>it</b> was full.” Now “it” is the cat.</p>
      <p>The word “it” is the same in both. Its meaning lies somewhere else in the sentence. So every word must be able to look at the other words and take from them what it needs. Exactly this is self-attention.</p>
      <p>Older networks, called RNNs, read word by word and carried a memory along. What came early faded. Attention lets each word reach any other <b>directly</b>, and all at the same time.</p>
    </>],
    ['Query, key and value', <>
      <p>Think of a library. You come with a <b>question</b>. Each book has a <b>label</b> on its back. You compare your question with the labels and then read the <b>content</b> of the books that fit.</p>
      <p>In attention, every word has all three roles at once, each as a short list of numbers:</p>
      <Table head={['Name', 'In the library', 'For the word “it”']} rows={[['Query', 'Your question', 'I am looking for something that can be tired'], ['Key', 'The label on the book', '“Cat” offers: I am an animal'], ['Value', 'What is in the book', 'What “cat” hands over when it is chosen']]} />
      <p>Where do they come from? The model has three learned tables. It multiplies the word’s embedding by each of them, and out come query, key and value. These tables are what training changes. The rule itself is fixed.</p>
    </>],
    ['Worked example: attention scores', <>
      <p>We take “cat”, “milk” and “it”, and lists of only two numbers. Think of the first as “animal” and the second as “food”. In a real model they have no such names.</p>
      <p>The query of “it” is (2, 0.5): it is mostly looking for an animal. The keys are cat (2, 0), milk (0, 2) and it (1, 1).</p>
      <ol className="calc">
        <li><b>Compare</b> the query with each key. Cat: 2 × 2 + 0.5 × 0 = 4. Milk: 2 × 0 + 0.5 × 2 = 1. It: 2 × 1 + 0.5 × 1 = 2.5</li>
        <li><b>Divide</b> by the root of the length, √2 = 1.41. We get 2.83, 0.71 and 1.77</li>
        <li><b>Turn into shares</b> with softmax: 68%, 8% and 24%</li>
        <li><b>Mix</b> the values (10, 0), (0, 10) and (2, 2) by these shares: 0.68 × 10 + 0.08 × 0 + 0.24 × 2 = about 7.3, and in the same way about 1.3 for the second number</li>
      </ol>
      <p>“It” is now (7.3, 1.3): clearly an animal. The word has changed its meaning by looking around.</p>
      <p>Here are the same sums, live. Turn the query and see: <b>if “it” looks for something else, then its meaning changes</b>.</p>
      <AskAround />
      <Check q="set both sliders to 0. Why does each word get 33%?">A query of (0, 0) asks for nothing, so every score is 0. Three equal scores give three equal shares, whatever the words are.</Check>
      <p>As a formula, this is the best-known line in modern AI:</p>
      <pre className="code">{`Attention(Q, K, V) = softmax( Q × Kᵀ ÷ √d ) × V`}</pre>
      <p>Read it from the inside out: compare all queries with all keys, divide, turn into shares, mix the values. You have just done every part of it.</p>
    </>],
    ['Scaled dot-product attention', <>
      <p>A score is a sum of many products. The longer the lists, the larger the scores tend to become. Softmax reacts strongly to large gaps: scores of 8 and 0 give 99.97% and 0.03%. Divided by 8 they become 1 and 0, and the shares 73% and 27%.</p>
      <Scale />
      <p>If one word already has nearly 100%, a small turn of the weights changes nothing any more, so the model stops learning. Dividing by √d keeps the scores in a healthy range, whatever the length d.</p>
    </>],
    ['Causal masking', <>
      <p>A chatbot writes from left to right. While it chooses a word, the later words do not exist. In training, however, the whole sentence lies on the table. So the later words are covered with a <b>mask</b>: their scores are set to minus infinity, and softmax turns that into exactly 0%.</p>
      <Mask />
      <Check q="with the mask, why does “The” always have 100% on itself?">It is the first word. Nothing stands before it, so it is the only word it may look at, and the shares must add up to 100%.</Check>
      <p>Models that only understand a finished text, for example to sort or to search, may look in both directions. BERT is the best-known of these.</p>
    </>],
    ['Multi-head attention', <>
      <p>One round of attention can follow one kind of link. But in a sentence several matter: who does it, to what, when, and what “it” stands for. So the model runs several smaller attentions side by side, called heads, and joins their results.</p>
      <p>An example: each word has 512 numbers and there are 8 heads. Each head works with 512 ÷ 8 = 64 numbers. So eight heads cost about as much as one large one.</p>
      <ol className="calc"><li>Tables for query, key and value: 3 × 512 × 512 = 786,432</li><li>Table that mixes the heads at the end: 512 × 512 = 262,144</li><li>Together: <b>1,048,576</b> weights in one attention layer, without biases</li></ol>
    </>],
    ['Positional information', <>
      <p>Look back at the sum. Nowhere did we use the place of a word. If you shuffle the sentence, each word gets the same shares as before. For plain attention, “dog bites man” and “man bites dog” are the same bag of words.</p>
      <p>So the place has to be added, for example by turning queries and keys by an angle that depends on the position. This is called RoPE. See <a href="#positional-encoding">Positional encoding</a>.</p>
    </>],
    ['Feed-forward layer, residuals and normalization', <>
      <p>Attention moves information between words. Then a small network works on each word by itself. One could say: first the words talk, then each one thinks. Two helpers keep it stable:</p>
      <ul><li><b>A shortcut</b> adds the old numbers to the new ones. Nothing gets lost, and the blame finds its way back in training.</li><li><b>Normalising</b> keeps the numbers at a similar size.</li></ul>
      <p>This block is repeated, often dozens of times. Early layers tend to link near and simple things, later ones more complex relations.</p>
    </>],
    ['Computational cost', <>
      <p>Every word is compared with every word. That is why long texts are expensive.</p>
      <Cost />
      <p>With the mask only about half of these are needed, but the growth stays the same. This is why so much research goes into cheaper ways:</p>
      <ul><li><b>KV cache:</b> while writing, keys and values of earlier words are kept instead of being worked out again.</li><li><b>Sliding window:</b> each word looks only at the last few thousand.</li><li><b>Shared keys and values:</b> several heads use the same ones, which saves memory.</li><li><b>FlashAttention:</b> exactly the same result, only in an order that suits the chip better.</li></ul>
    </>],
    ['Implementation in Python', <>
      <p>The same three words in Python. Compare the line for “it” with your own sum.</p>
      <Program code={program} output={output} />
      <p><b>Try this:</b> change the query of “it” to [0.5, 2.0]. Now it looks for food, and “milk” gets the largest share. That is the sour milk from the beginning.</p>
    </>],
    ['Limits of interpreting attention', <>
      <Find film="self-attention" words={['The conclusion', 'What is really true']} ask="Is this conclusion allowed?" hint="Ask: does the picture show what was looked at, or why the answer came out?" options={['Yes', 'No']} cases={[
        ['Claim 1', [['You see', '“It” gives 68% to “cat” in one head'], ['Claim', 'So the answer was chosen because of the cat']], 1, 'It is a hint, not a proof. There are many heads, many layers and the small networks in between. To prove it you must change something and see if the answer changes.'],
        ['Claim 2', [['You see', 'The text is twice as long'], ['Claim', 'There are about four times as many scores to work out']], 0, 'Twice as many words, each comparing itself with twice as many others: 2 × 2 = 4.'],
        ['Claim 3', [['You see', 'The window takes a million tokens'], ['Claim', 'So the model uses each of them equally well']], 1, 'A large window only says what fits. Tests have shown that information in the middle of long texts is used less well.']]} />
    </>],
  ],
  takeaways: ['Each word asks (query), compares with labels (key) and collects contents (value).', 'Scores become shares of 100%, and the shares mix the values.', 'Dividing by √d keeps learning alive.', 'A mask stops a chatbot from looking ahead.', 'Twice the text means four times the comparisons.'],
  questions: [
    ['Explain query, key and value in one sentence each.', 'The query is what a word is looking for. The key is what a word offers to be found by. The value is what it hands over when it is found.'],
    ['Why does each word have a key and a value? Would one list not do?', 'What makes something easy to find is not the same as what it contains. A book’s label is short and made for finding. Its content is what you take away.'],
    ['What would happen in training without the mask?', 'The model could look at the very word it is supposed to guess. It would get nearly perfect marks and be useless when writing, because there the next word does not exist.'],
    ['Scores are 3, 3 and 3. What are the shares?', 'One third each. Softmax looks only at the differences, and here there are none.'],
  ],
  sources: [['Attention Is All You Need (Vaswani and others, 2017)', 'https://arxiv.org/abs/1706.03762'], ['3Blue1Brown: attention, step by step', 'https://www.3blue1brown.com/lessons/attention/'], ['Lost in the Middle (2023)', 'https://arxiv.org/abs/2307.03172']],
  next: ['multi-head-attention', 'positional-encoding', 'kv-cache', 'transformer-overview'],
};
