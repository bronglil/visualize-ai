import { CutLab } from '../../components/CraftFigures.jsx';
import { Check, Find, Program, Table } from '../../components/DeepParts.jsx';
import program from './chunking.py?raw';
import output from './chunking.out.txt?raw';

export const chunkingDeep = {
  minutes: 20,
  lead: 'A search can only return the pieces you made. Here you cut a page yourself, see an answer being torn apart, and repair it.',
  goals: ['Say why long texts are cut at all', 'Cut a page in three ways and compare them', 'Work out how many pieces you get', 'Repair torn answers with overlap and titles', 'Choose a size by testing, not by feeling'],
  sections: [
    ['Why documents are split', <>
      <p>A search compares your question with pieces of text. If the piece is a whole book, its numbers describe a bit of everything and nothing exactly. And you would have to send the whole book to the model.</p>
      <p>So you cut. Each piece is called a <b>chunk</b>. A good chunk holds <b>one complete thought</b>, and someone who reads only this piece understands it.</p>
    </>],
    ['Chunking strategies', <>
      <Table head={['Way', 'Good', 'Bad']} rows={[['Every few words', 'Very simple, all pieces equally long', 'Cuts through the middle of sentences'], ['Only after a sentence', 'No sentence is torn', 'Two sentences that belong together can still be separated'], ['At the headings', 'Each piece is one subject', 'Needs a text with a clear structure. Long chapters must be cut again']]} />
      <p>There are cleverer ways too, for example letting a model find the borders. They cost more. Start simply and change only if a test shows that it is needed.</p>
    </>],
    ['Exercise: chunk a document', <>
      <p>Here is a small page of a shop. The question at the start is: “What does a repair cost after 2 years?” The answer needs two facts at once. Press the buttons and repair the cutting.</p>
      <CutLab />
      <Check q="why does a short piece get more points with the same matching words?">Because we divide by the root of its length. Three matching words in 12 are a stronger sign than three in 64. With real numbers for meaning it is similar: in a long piece the one important sentence drowns.</Check>
    </>],
    ['Worked example: scoring a chunk', <>
      <p>The question has four important words: repair, cost, 2, years. Little words such as “what” and “a” do not count.</p>
      <ol className="calc"><li>The piece about repairs has 20 words. It contains “repaired”, “2” and “years”: <b>3 matches</b></li><li>√20 = 4.47</li><li>3 ÷ 4.47 = <b>0.67</b></li><li>The piece about refunds has no match: 0 ÷ 5 = <b>0</b></li></ol>
      <p>So the piece about repairs comes first. By the way, our simple counting misses that “cost” and “costs” are the same. An <a href="#embeddings">embedding</a> would notice.</p>
    </>],
    ['Chunk overlap', <>
      <p>With overlap, each piece begins a little before the last one ended. What stands at the edge is then whole in at least one piece.</p>
      <p><b>How many pieces?</b> (words − overlap) ÷ (size − overlap), rounded up. A page with 1,200 words, size 300, overlap 50: (1,200 − 50) ÷ (300 − 50) = 1,150 ÷ 250 = 4.6, so <b>5 pieces</b>.</p>
      <Check q="the same page, but with an overlap of 150. How many pieces?">(1,200 − 150) ÷ (300 − 150) = 1,050 ÷ 150 = 7. You store and search 7 pieces instead of 5, and the same sentences may be sent twice. Overlap is useful, but it is not free.</Check>
    </>],
    ['Adding context to chunks', <>
      <p>“After that it costs 15 euros.” After what? What costs? Taken out of its page, the sentence says nothing. So you write in front of each piece where it comes from: <b>“Returns policy, Repairs:”</b></p>
      <p>It costs a few words and helps twice: the search finds the piece more easily, and the model understands it. You can also let a model write one sentence of context for each piece. This is called contextual retrieval.</p>
    </>],
    ['Chunk size trade-offs', <>
      <Table head={['', 'Small pieces', 'Big pieces']} rows={[['The search', 'hits exactly', 'is blurred'], ['The answer', 'may be torn', 'is probably all there'], ['The cost', 'little text per piece', 'much text with every question']]} />
      <p><b>By hand:</b> you send the best 5 pieces with each question. With 300 words each that is 1,500 words, with 1,000 words each it is 5,000. At 10,000 questions a day the difference is 35 million words.</p>
      <p>A trick that joins both: <b>search with small pieces, send the larger section</b> they came from.</p>
    </>],
    ['Implementation in Python', <>
      <p>The program cuts our page in six ways and counts how often the piece found first holds the whole answer.</p>
      <Program code={program} output={output} />
      <p><b>Try this:</b> put a page of your own in PAGE and write three questions. Does the order of the ways change?</p>
    </>],
    ['Troubleshooting chunking', <>
      <Find film="chunking" ask="What would you repair first?" hint="Look only at the piece. Would you understand it without the rest of the page?" options={['The cut is in the wrong place', 'The title is missing', 'The piece is too big']} cases={[
        ['Case 1', [['Question', 'How long do I bake the bread?'], ['Found', '“… and then bake it for”']], 0, 'The sentence was cut in the middle. Cut after sentences, or let the pieces overlap.'],
        ['Case 2', [['Question', 'How long is the guarantee on the lamp?'], ['Found', '“It is valid for 2 years.”']], 1, 'The sentence is whole, but nobody knows what “it” is. With “Lamp, Guarantee:” in front, it is clear.'],
        ['Case 3', [['Question', 'When are you open on Sunday?'], ['Found', 'Nothing useful. The opening hours stand on page 9 of a piece with 12 pages.']], 2, 'Among twelve pages one line hardly counts. Cut at the headings, so that the opening hours get their own piece.']]} />
    </>],
    ['Choosing and testing a chunk size', <>
      <p>Nobody can tell you in advance. A large comparison from 2026 tried 36 ways of cutting in six subjects. Cutting by whole paragraphs did best on average, blind cutting by length did badly, and no way won everywhere.</p>
      <p>So do it like this:</p>
      <ol className="calc"><li>Write down 20 to 50 real questions and mark the place with the answer</li><li>Begin with whole paragraphs, a few hundred words, title in front</li><li>Count how often the right place is among the pieces found</li><li>Change one thing only, and count again</li></ol>
    </>],
  ],
  takeaways: ['A chunk should be one complete thought.', 'What was torn when cutting, no model can repair.', 'Overlap saves what stands at the edge.', 'A title makes a piece understandable on its own.', 'Choose the size with real questions, and change one thing at a time.'],
  questions: [
    ['Why not put the whole document into the prompt?', 'If it is short, you may. With many or long documents it becomes expensive and slow, and the important sentence can be overlooked among all the others.'],
    ['What is overlap good for, and what does it cost?', 'It keeps sentences at the edge whole in at least one piece. In return you have more pieces to store and sometimes send the same text twice.'],
    ['How would you cut a table?', 'Never through the middle of a row. Keep small tables whole. Split large ones by rows, and repeat the heading of the columns on each piece.'],
    ['The search finds the right piece, but the answer is still wrong. Is it the cutting?', 'Read the piece. If the whole answer is in it and understandable on its own, the cutting is fine and the fault is in the prompt or the model. If something is missing, it is the cutting.'],
  ],
  sources: [['A comparison of 36 ways to cut (arXiv, 2026)', 'https://arxiv.org/abs/2603.06976'], ['Anthropic: contextual retrieval', 'https://www.anthropic.com/engineering/contextual-retrieval']],
  next: ['rag', 'embeddings', 'vector-index', 'reranking', 'rag-evaluation'],
};
