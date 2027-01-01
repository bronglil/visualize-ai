import { Bytes, Joining } from '../../components/WordFigures.jsx';
import { Check, Find, Program, Table } from '../../components/DeepParts.jsx';
import program from './tokenization.py?raw';
import output from './tokenization.out.txt?raw';

export const tokenization = {
  minutes: 20,
  lead: 'The very first step in every language model, and the hidden reason for many of its odd mistakes. You build a tokenizer yourself.',
  goals: ['Explain why models read pieces, not letters or words', 'Learn a token list by hand', 'Say why some languages cost more', 'Predict where tokens cause mistakes', 'Estimate the cost of a text'],
  sections: [
    ['Letters, words or pieces?', <>
      <p>A model can only calculate with numbers. So the text must be cut up, and each part gets a number. But how large should the parts be?</p>
      <Table head={['Parts', 'Good', 'Bad']} rows={[['Single letters', 'A tiny list, nothing is ever unknown', 'Texts become very long, and one letter says almost nothing'], ['Whole words', 'Short texts, each part has a meaning', 'The list would need every name, every typing error, every form'], ['Pieces', 'Common words stay whole, rare ones are built from parts', 'The cuts sometimes look strange']]} />
      <p>Nearly all language models use pieces. They are called <b>tokens</b>. The usual way to choose them comes from a method for compressing files, and it is surprisingly simple.</p>
    </>],
    ['Learn a token list by counting', <>
      <p>The method is called byte-pair encoding, or BPE. Start with single letters. Count which two neighbours occur together most often. Join them into a new piece. Repeat.</p>
      <p>Our tiny text holds the words play (8 times), played (6), player (5), stay (7), stayed (3) and payer (2).</p>
      <ol className="calc"><li>“a” and “y” are neighbours in every single word: 8 + 6 + 5 + 7 + 3 + 2 = <b>31</b> times. Join them: <b>ay</b></li><li>Next come “p” and “l”: 8 + 6 + 5 = <b>19</b> times. Join them: <b>pl</b></li><li>Now “pl” and “ay” stand side by side 19 times. Join them: <b>play</b></li></ol>
      <p>Move the slider to round 1, 2 and 3 and compare. You see the four most frequent pairs each time.</p>
      <Joining />
      <Check q="after round 1, why does nobody count “a” + “y” any more?">Because they are no longer two pieces. “ay” is now one piece and can itself become a neighbour, for example in “pl” + “ay”.</Check>
      <p>Nobody told the computer that “play” is a word. It appeared because it is frequent. Real tokenizers do the same with billions of words and tens of thousands of rounds.</p>
      <p className="note"><b>Look closely:</b> after round 4 you also get the piece “playe”. It is frequent, but it means nothing. Tokens follow counting, not grammar.</p>
    </>],
    ['Cutting a new text', <>
      <p>After training, the list of rules is fixed. To cut a new text, the same rules are applied in the same order. So “replay” becomes r | e | play, although it was never in the text.</p>
      <p>Then each piece is replaced by its number in the list, its ID. To the model, “play” is perhaps 4,711 and nothing else. The ID is only a shelf number. That 4,712 comes next does not mean it is similar.</p>
      <p>The meaning is added in the next step: for each ID the model looks up a long list of learned numbers, the embedding. More in the lesson <a href="#embeddings/deep">Embeddings, in depth</a>.</p>
    </>],
    ['Why nothing is ever unknown', <>
      <p>What about Chinese, a rare Hindi word or an emoji? Many modern tokenizers do not start with letters but with <b>bytes</b>, the smallest parts in which a computer stores text. There are only 256 different bytes, and every text on a computer is made of them.</p>
      <Bytes />
      <p>So in the worst case a sign falls apart into its bytes, but it never gets lost.</p>
    </>],
    ['Why your language can cost more', <>
      <p>The list is learned from a text collection. If that collection is mostly English, English words get their own pieces. Other languages are left with small scraps. In English, 100 tokens are roughly 75 words. A Hindi or Burmese sentence with the same meaning can need noticeably more.</p>
      <p>This has three real effects, because you pay per token, the memory is measured in tokens, and the answer appears token by token: it is <b>dearer</b>, <b>less fits in</b>, and it is <b>slower</b>. Newer tokenizers with larger lists have narrowed the gap.</p>
    </>],
    ['Special tokens: the traffic signs', <>
      <p>A few tokens are not text at all. They mark where a message begins, who is speaking, and where the answer ends. Simplified, a chat looks like this to the model:</p>
      <pre className="code">{`<start> system\nYou are a friendly helper.<end>\n<start> user\nWhen do you open?<end>\n<start> assistant\n`}</pre>
      <p>The model goes on writing from there until it produces the end token. That is how it knows when to stop.</p>
      <p>Each model family uses other signs. And a good program makes sure that a user who types “&lt;end&gt;” creates ordinary text and not a real sign. Otherwise anyone could pretend to be the system.</p>
    </>],
    ['Odd mistakes that come from tokens', <>
      <Table head={['You ask', 'What the model sees', 'So it happens that']} rows={[['How many r are in strawberry?', 'Two or three pieces, no letters', 'It miscounts. It knows spelling only from texts about spelling'], ['Is 9.11 larger than 9.9?', '“9”, “.” and “11” or “9”', 'It compares 11 with 9 and answers wrongly'], ['Write the word backwards', 'Pieces that it would have to take apart', 'Letters go missing'], ['“hello” or “ hello”', 'Two different tokens, because of the space', 'A stray space at the end of a prompt changes the answer']]} />
      <p>Newer models handle many of these, because they practised them or write the letters out one by one first. The safe way for exact counting is a small program or a tool.</p>
    </>],
    ['Write it yourself', <>
      <p>This is a complete tokenizer: first it learns the rules, then it cuts new words.</p>
      <Program code={program} output={output} />
      <p><b>Try this:</b> raise the number of rounds from 6 to 12, or add “spray” to the text with a count of 20. Then look at “sprayed” again.</p>
    </>],
    ['How long should the list be?', <>
      <p>A longer list makes texts shorter, because more words stay whole. But each entry needs its own numbers in the model, and very rare entries are hardly ever practised.</p>
      <Table head={['Size of the list', 'Result']} rows={[['256 (only bytes)', 'Very long texts, tiny table'], ['About 30,000 to 50,000', 'Common in earlier models'], ['About 100,000 to 250,000', 'Common today, kinder to many languages and to program code']]} />
      <p>An example: with 100,000 entries and 4,096 numbers each, the table alone holds 409.6 million numbers.</p>
      <p>You cannot swap the tokenizer of a finished model. All its knowledge hangs on these IDs. It would be like renumbering every shelf in a library and keeping the old catalogue.</p>
    </>],
    ['Counting and saving', <>
      <p>Never guess the number of tokens from the number of words when money is involved. Each provider offers a way to count them exactly, and each model counts differently.</p>
      <p><b>An estimate:</b> a page of 500 English words is about 670 tokens. At 3 dollars for a million tokens, 1,000 such pages cost 670 × 1,000 ÷ 1,000,000 × 3 = about <b>2 dollars</b>.</p>
      <Find film="tokenization" ask="What is the best first step?" hint="Ask yourself what is really being sent, and how often." options={['Send less text', 'Count in a program', 'Use the right tokenizer']} cases={[
        ['Case 1', [['Problem', 'The bill doubled'], ['You find', 'Each question carries the whole 40-page manual']], 0, 'Send only the matching parts, as RAG does, or store the fixed part in a prompt cache.'],
        ['Case 2', [['Problem', 'A bot must check that texts have at most 160 letters'], ['You find', 'It is wrong in one of ten cases']], 1, 'The model does not see letters. Let a normal program count, it is exact and free.'],
        ['Case 3', [['Problem', 'Your count says 7,900 tokens, the limit is 8,000, yet it is refused'], ['You find', 'You counted with the tool of another company']], 2, 'Every model family cuts differently. Always count with the tool that belongs to the model.']]} />
    </>],
  ],
  takeaways: ['A token is a frequent piece of text with a number.', 'The pieces come from counting, not from grammar.', 'You pay, store and wait per token.', 'Trouble with letters and digits often has its cause here.', 'The tokenizer and the model belong together for ever.'],
  questions: [
    ['Why not simply use whole words?', 'The list would never be complete: names, typing errors, new words and all word forms would be missing. Pieces can build any of them.'],
    ['Two tokens have the IDs 500 and 501. Are they similar?', 'No. The ID is only a place in a list. Similarity appears later, in the embedding that belongs to each ID.'],
    ['Why can a model write a poem but miscount letters?', 'It learned from pieces. It has seen very many poems but never the single letters inside its tokens.'],
    ['Your app for Hindi speakers costs more than the English one. Name one cause and one remedy.', 'Hindi text is often cut into more pieces. Compare models by tokens for your own texts, since their lists differ, and keep fixed instructions short.'],
  ],
  sources: [['The BPE paper for translation (Sennrich and others)', 'https://arxiv.org/abs/1508.07909'], ['Hugging Face course: tokenizers', 'https://huggingface.co/learn/llm-course/en/chapter2/4']],
  next: ['bpe', 'embeddings', 'context-window', 'llm-api-call'],
};
