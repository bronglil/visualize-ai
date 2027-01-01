import { LearnWord, Lengths, Neighbours, Storage } from '../../components/WordFigures.jsx';
import { Check, Find, Program, Table } from '../../components/DeepParts.jsx';
import program from './embeddings.py?raw';
import output from './embeddings.out.txt?raw';

export const embeddings = {
  minutes: 20,
  lead: 'How a computer can know that a cat is more like a dog than like a cup of tea, and how you use this in real products.',
  goals: ['Explain where the numbers come from', 'Calculate how close two words are', 'Choose between the three ways to compare', 'Plan the storage for a search', 'Avoid the usual traps'],
  sections: [
    ['From words to vectors', <>
      <p>We could number all words: cat = 1, dog = 2, tea = 3. But then dog would lie exactly between cat and tea, and tea would be “three times cat”. That is nonsense.</p>
      <p>Another way gives each word its own switch in a very long row: cat = 1, 0, 0, … and dog = 0, 1, 0, …. Now no word is mistaken for a larger one. But all words are equally far apart. Cat and dog are as different as cat and tea.</p>
      <p>What we want is a short list of numbers for each word in which <b>similar words get similar numbers</b>. This list is called an embedding.</p>
    </>],
    ['Meaning from context', <>
      <p>Read this: “I poured a cup of hot <b>zumo</b> and added sugar.” You have never seen the word, and yet you know it is something to drink. You took the meaning from its neighbours.</p>
      <p>A computer can do the same by counting. How often does each word stand near “fur”, “feed” or “cup”?</p>
      <p><b>Cat and dog, by hand,</b> with only three columns: cat = (8, 6, 0), dog = (7, 7, 1).</p>
      <ol className="calc"><li>Multiply the partners and add: 8 × 7 + 6 × 7 + 0 × 1 = 98</li><li>Length of cat: √(64 + 36 + 0) = 10</li><li>Length of dog: √(49 + 49 + 1) = 9.95</li><li>Divide: 98 ÷ (10 × 9.95) = <b>0.98</b></li></ol>
      <p>With tea = (0, 1, 9) you get 6 ÷ (10 × 9.06) = 0.07. Here is the same with five columns:</p>
      <Neighbours />
      <Check q="tea and coffee both have 0 for “fur”. Does that make them more similar?">No. 0 × 0 adds nothing to the sum. They are close because both have high numbers for “cup” and “hot”.</Check>
    </>],
    ['How embeddings are learned (word2vec)', <>
      <p>Counting works, but the lists become as long as the dictionary and are mostly zeros. Around 2013 a program called word2vec made another way popular: let a small network practise a game, and keep what it learned.</p>
      <p>The game: here is a word, guess its neighbours. At first each word has random numbers. Each time the guess is wrong, the numbers are turned a little, by <a href="#gradient-descent">gradient descent</a>. Words with similar neighbours are pushed in similar directions, until they lie close together.</p>
      <p><b>One round on paper.</b> “Cat” starts as (0.2, 0.4). In the text it stood near “fur” (0.6, −0.2), but never near “cup” (0.5, 0.6). The rules are the same as for a <a href="#neural-network">single neuron</a>:</p>
      <Table head={['', 'With “fur” (right answer 1)', 'With “cup” (right answer 0)']} rows={[
        ['Score', '0.2 × 0.6 + 0.4 × (−0.2) = 0.04', '0.49 × 0.5 + 0.30 × 0.6 = 0.43'],
        ['Chance (squeezed)', '0.51', '0.61'],
        ['Error', '1 − 0.51 = +0.49', '0 − 0.61 = −0.61'],
        ['New “cat”', '(0.49, 0.30), pulled towards fur', '(0.19, −0.06), pushed away from cup']]} />
      <p>Press <b>Learn 1 round</b> and compare. Then press <b>10 rounds</b> and watch the arrows.</p>
      <LearnWord />
      <Check q="“dog” also stands near “fur” and never near “cup”. Where will its arrow go?">In the same direction as “cat”, because it is pulled and pushed by the same words. Nobody compared cat and dog directly. They become similar because they keep the same company.</Check>
      <p>Nobody chooses what each number stands for. You cannot point at number 37 and say “this is the animal number”. The meaning is spread over many of them.</p>
    </>],
    ['Directions in the embedding space', <>
      <p>If you subtract “France” from “Paris”, what remains is roughly “capital of”. Add “Italy”, and you land near “Rome”. Such examples made embeddings famous.</p>
      <p>Be careful with them. It works for some pairs and fails for many others, and in the well-known demonstrations the words you started from are usually left out of the results. It is a nice sign of order in the numbers, not a calculator for facts.</p>
    </>],
    ['Contextual embeddings', <>
      <p>“I sat on the <b>bank</b> of the river” and “the <b>bank</b> lent me money”. In word2vec “bank” has a single list of numbers, a mixture of both.</p>
      <p>Transformers solve this. They start with one list for each token and then change it, layer by layer, by looking at the other words. At the end “bank” has different numbers in the two sentences. These are called contextual embeddings.</p>
      <Table head={['', 'Fixed', 'In context']} rows={[['Example', 'word2vec', 'Inside a language model, or an embedding model'], ['“Bank”', 'Always the same numbers', 'Depends on the sentence'], ['Speed', 'Just look it up', 'The whole text runs through a network']]} />
    </>],
    ['Sentence embeddings', <>
      <p>For a search you need one list for a whole paragraph. A common way is to take the numbers of all its tokens and average them. But a normal language model was not trained to make such averages comparable. So it gets extra practice with pairs:</p>
      <ul><li>“How do I get a refund?” and “I want my money back” belong together: pull them closer.</li><li>“How do I get a refund?” and “When do you open?” do not: push them apart.</li></ul>
      <p>After very many such pairs you have an <b>embedding model</b>. It writes no text. It only turns texts into lists of numbers.</p>
      <p className="note"><b>Remember:</b> lists from two different models cannot be compared. If you change the model, you must turn all your texts into numbers again.</p>
    </>],
    ['Similarity measures', <>
      <Lengths />
      <p>Many embedding models deliver arrows that all have length 1. Then all three ways put the results in the same order, and the dot product is the quickest. If you are not sure, read the model’s description, or use the cosine.</p>
      <p><b>How high is high?</b> There is no fixed limit. In one model 0.8 means “nearly the same”, in another even unrelated texts reach 0.7. So look at 50 real pairs from your own data and set the limit there.</p>
    </>],
    ['Storage and memory', <>
      <p>One number usually takes 4 bytes. A million pieces with 1,024 numbers each need 1,000,000 × 1,024 × 4 = about 4.1 gigabytes, and they should lie in quick memory.</p>
      <Storage />
      <p>Some models are trained so that you may simply cut off the end of the list and keep the first 256 or 512 numbers. Do this only if the model’s description says so.</p>
    </>],
    ['Applications of embeddings', <>
      <Table head={['Product', 'How embeddings help']} rows={[['Search and RAG', 'Find the texts closest to the question'], ['“You may also like”', 'Find the items closest to the last one'], ['Sorting support mail', 'Compare each mail with a few examples of each topic'], ['Finding doubles', 'Very close pairs are probably the same thing, written differently'], ['Overview of 10,000 comments', 'Group close ones together, then read a few from each group'], ['Search pictures by words', 'Some models place pictures and texts on the same map']]} />
    </>],
    ['Implementation in Python', <>
      <p>This program finds related words by pure counting. It has never heard of animals or drinks.</p>
      <Program code={program} output={output} />
      <p>It finds the dog for the cat and the coffee for the tea. Tea and coffee even get exactly 1.00, because in this tiny text they always have the same neighbours. With so little text that is partly luck. Look at “water”, which is as close to cat as “mouse”. More text makes the map better.</p>
    </>],
    ['Limitations and risks', <>
      <Find film="embeddings" ask="What is the trap?" hint="Think about what closeness really measures: similar company, not agreement." options={['Close is not the same as agreeing', 'Two different models', 'The text was too long']} cases={[
        ['Case 1', [['Search', '“hotels that allow dogs”'], ['First result', '“We do not allow dogs”']], 0, 'Both sentences are about dogs in hotels, so they lie close together. A reranker or a check by a language model must look at the “not”.'],
        ['Case 2', [['Since yesterday', 'Search results are completely random'], ['Changed', 'New embedding model for the questions']], 1, 'The stored texts still carry numbers from the old model. Turn them all into numbers again.'],
        ['Case 3', [['Search', '“guarantee for the battery”'], ['Not found', 'A 30-page contract that contains it']], 2, 'One list for 30 pages is an average of everything. Cut the contract into pieces first.']]} />
      <ul><li><b>Prejudice:</b> if texts often write “nurse” near “she”, the numbers contain it too. Be very careful when they are used to choose people.</li><li><b>Special fields:</b> a general model may not know the difference between two similar medicines. Test with your own terms.</li><li><b>Secrets:</b> embeddings are not encryption. Parts of the original text can sometimes be guessed from them, so protect them like the text.</li></ul>
    </>],
    ['Choosing an embedding model', <>
      <ol className="calc"><li>Collect 50 real questions and note the text that answers each.</li><li>Let two or three models search for them.</li><li>Count how often the right text is among the first five.</li><li>Then compare price, speed, languages and the longest text it accepts.</li></ol>
      <p>Public ranking lists help you to pick candidates. Your own 50 questions decide.</p>
    </>],
  ],
  takeaways: ['An embedding is a list of numbers in which similar things get similar numbers.', 'The meaning comes from the company a word keeps.', 'Compare by direction, and set the limit with your own data.', 'Never mix two models.', 'Close means “about the same thing”, not “says the same”.'],
  questions: [
    ['Why not just number the words from 1 to 50,000?', 'The numbers would pretend an order and distances that do not exist. Word 2 is not “closer” to word 1 than word 900 is.'],
    ['A search for “cheap flights” also finds “low-cost air travel”. Why?', 'Both keep the same company in texts, so their numbers point in a similar direction, although they share no word.'],
    ['You have 10 million pieces with 1,024 numbers each. How much memory is that?', '10,000,000 × 1,024 × 4 bytes, about 41 gigabytes. Rounded to one byte per number it is about 10.'],
    ['Why is “I love this phone” often close to “I hate this phone”?', 'Both are opinions about a phone and use almost the same words in the same places. To judge the mood you need a model trained for that.'],
  ],
  sources: [['The word2vec paper (Mikolov and others)', 'https://arxiv.org/abs/1301.3781'], ['The Sentence-BERT paper (Reimers and Gurevych)', 'https://arxiv.org/abs/1908.10084'], ['Google: embeddings', 'https://developers.google.com/machine-learning/crash-course/embeddings'], ['The Pudding: word vectors and cookies', 'https://pudding.cool/2018/05/cookies/']],
  next: ['rag', 'vector-index', 'chunking', 'self-attention'],
};
