import { NetLab, OneNeuron, SevenOrOne, Softmax, Stairs, TrainIt } from '../../components/LearnFigures.jsx';
import { Find, Program, Table } from '../../components/DeepParts.jsx';
import program from './neural-network.py?raw';
import output from './neural-network.out.txt?raw';

export const neuralNetwork = {
  minutes: 30,
  lead: 'From a single circle to a network that learns. You calculate one by hand, train a real one in your browser, and write one without any library.',
  goals: ['Calculate what one artificial neuron does', 'Explain why layers need a bend between them', 'Count the weights of a network', 'Do one full round of training on paper', 'Recognise the usual faults'],
  sections: [
    ['The XOR problem', <>
      <p>A light on the stairs has two switches, one upstairs and one downstairs. The lamp is on when exactly <b>one</b> of them is pressed.</p>
      <Table head={['Switch A', 'Switch B', 'Lamp']} rows={[['off', 'off', 'off'], ['off', 'on', 'on'], ['on', 'off', 'on'], ['on', 'on', 'off']]} />
      <p>Draw the four cases as the corners of a square. The two “on” corners lie opposite each other. However you place a straight line, you cannot put both “on” corners on one side and both “off” corners on the other.</p>
      <p>So a model that only weighs and adds, such as linear or logistic regression, must fail here. This small puzzle, called XOR, is the classic reason for having more than one layer.</p>
    </>],
    ['The artificial neuron', <>
      <p>An artificial neuron, drawn as a circle, does three things. It multiplies each input by a <b>weight</b>. It adds everything, plus one extra number, the <b>bias</b>. Then it sends the result through a simple rule, the <b>activation</b>.</p>
      <ol className="calc"><li>Multiply: 0.9 × 2 = 1.8 and 0.2 × 1 = 0.2</li><li>Add, with the bias −1.5: 1.8 + 0.2 − 1.5 = 0.5</li><li>Activation ReLU: 0.5 is above zero, so it stays <b>0.5</b></li></ol>
      <OneNeuron />
      <p>The weights say how much each input matters. A negative weight speaks against. The bias says how easily the circle lights up at all.</p>
    </>],
    ['Activation functions and non-linearity', <>
      <p>Suppose the first layer calculates 2x + 1 and the second takes that result times 3, plus 4. Together: 3 × (2x + 1) + 4 = <b>6x + 7</b>. That is again one straight line. A hundred such layers would still be one straight line.</p>
      <p>With a bend after every sum this no longer works, and that is good. ReLU is the simplest bend: below zero becomes zero, everything else stays. Now each circle can add a corner, and many corners together can form nearly any shape.</p>
      <Table head={['Activation', 'What it does', 'Where you meet it']} rows={[['ReLU', 'Below zero becomes zero', 'Hidden layers, many picture networks'], ['GELU, SiLU', 'Like ReLU, with a soft corner', 'Hidden layers of many language models'], ['Sigmoid', 'Squeezes into 0 to 1', 'The last layer of a yes-or-no question'], ['Softmax', 'Turns scores into shares of 100%', 'The last layer when one of many must be chosen']]} />
    </>],
    ['A hidden layer solves XOR', <>
      <p>Now the puzzle from above. We add a hidden layer with two circles. “Hidden” just means: between input and output.</p>
      <ul><li><b>h1</b> counts how many switches are on.</li><li><b>h2</b> lights up only if both are on.</li><li><b>The lamp</b> takes h1 and subtracts h2 twice.</li></ul>
      <Stairs />
      <p>Try all four cases. Nobody would call this intelligent, and yet the middle layer has done something important: it has invented new, more useful features. In large networks, training finds such features by itself.</p>
    </>],
    ['Counting parameters', <>
      <p>A network that reads handwritten digits gets a picture of 28 × 28 = 784 pixels. It has 128 hidden circles and 10 outputs, one for each digit.</p>
      <ol className="calc"><li>First layer: 784 × 128 weights + 128 biases = 100,480</li><li>Second layer: 128 × 10 weights + 10 biases = 1,290</li><li>Together: <b>101,770</b> numbers to learn</li></ol>
      <p>In practice all this is done with tables of numbers, called matrices. One layer is then a single line: result = bend(inputs × weights + biases). This is the kind of work that graphics chips do very quickly.</p>
      <p>When you read “a model with 7 billion parameters”, it means exactly these numbers, only many more.</p>
    </>],
    ['Softmax: from scores to probabilities', <>
      <p>The last layer gives raw scores, such as cat 2.0, dog 1.0, bird 0.1. They are not chances yet. Softmax raises the number e (about 2.718) to each score and divides by the total.</p>
      <ol className="calc"><li>e² = 7.39, e¹ = 2.72, e⁰·¹ = 1.11</li><li>Total: 11.21</li><li>Shares: 7.39 ÷ 11.21 = <b>66%</b>, then 24% and 10%</li></ol>
      <Softmax />
      <p>A high share is not a promise. A network that sees a picture of a car must still hand out 100% among cat, dog and bird.</p>
    </>],
    ['Training a single neuron', <>
      <p>How do weights get their values? Take the smallest digit reader possible. It has one neuron and looks at only two things: is there a <b>bar</b> at the top, and is there a downward <b>stroke</b>? A 7 has both. A 1 has only the stroke.</p>
      <p>The neuron should say how likely it is that the picture shows a 7. Both weights start at 0, so at first it knows nothing. Press <b>Train 1 round</b> once and compare each line with the table below.</p>
      <SevenOrOne />
      <p><b>The four rules it follows,</b> again and again:</p>
      <ol className="calc">
        <li><b>Score</b> = bar × its weight + stroke × its weight</li>
        <li><b>Chance</b> = the score squeezed between 0 and 1 by the sigmoid curve. A score of 0 becomes 0.50</li>
        <li><b>Error</b> = right answer − chance. The right answer is 1 for a 7 and 0 for a 1</li>
        <li><b>New weight</b> = old weight + error × input</li>
      </ol>
      <p><b>Round 1 on paper:</b></p>
      <Table head={['', 'Picture of a 7', 'Picture of a 1']} rows={[
        ['Inputs (bar, stroke)', '1 and 1', '0 and 1'],
        ['Score', '0 × 1 + 0 × 1 = 0', '0.50 × 0 + 0.50 × 1 = 0.50'],
        ['Chance of 7', '0.50', '0.62'],
        ['Error', '1 − 0.50 = +0.50', '0 − 0.62 = −0.62'],
        ['Weight for the bar', '0 + 0.50 × 1 = 0.50', '0.50 − 0.62 × 0 = 0.50'],
        ['Weight for the stroke', '0 + 0.50 × 1 = 0.50', '0.50 − 0.62 × 1 = −0.12']]} />
      <p>Now go to round 100. The bar has reached +7.38 and the stroke −3.49. For a 7 the score is 7.38 − 3.49 = 3.89, a chance of 98%. For a 1 it is −3.49, a chance of 3%. Both are right.</p>
      <p><b>What did it discover?</b> The bar is the evidence for a 7. The stroke is in both pictures, so it cannot tell them apart. Its negative weight works like a cautious rule: assume it is not a 7, unless there is a bar.</p>
      <details><summary>Check yourself: why did the picture of a 1 change the stroke’s weight but not the bar’s?</summary><p>The change is error × input. A 1 has no bar, so that input is 0, and −0.62 × 0 = 0. A weight is only corrected if its input took part in the guess. The stroke was there (input 1), so it carries the whole error of −0.62.</p></details>
      <p className="note"><b>To be honest:</b> a real digit reader is not told what a bar is. It gets raw pixels and many neurons and has to find such features by itself. But the loop is the same: guess, measure the error, correct the weights, repeat.</p>
    </>],
    ['Backpropagation in a network', <>
      <p>Now a complete small network: the stairs light again, with two switches, two hidden circles and a lamp. Every weight is written on its line, and the three biases are in the list below. You can turn each one and see: <b>if this changes, then that happens</b>.</p>
      <NetLab />
      <p><b>Follow one correction by hand.</b> Press “Start again”, choose “only B on”, and press “Correct it once”. The lamp should be 1.</p>
      <ol className="calc">
        <li><b>Forward, h1:</b> 0 × 1 + 1 × 1 − 0.5 = 0.5, squeezed: <b>0.62</b></li>
        <li><b>Forward, h2:</b> 0 × 1 + 1 × 1 − 1.5 = −0.5, squeezed: <b>0.38</b></li>
        <li><b>Forward, lamp:</b> 0.62 × 1 + 0.38 × (−1) = 0.24, squeezed: <b>0.56</b></li>
        <li><b>Error:</b> 1 − 0.56 = <b>+0.44</b>. The lamp should be brighter</li>
        <li><b>Weight h1 → lamp:</b> 1 + 0.5 × 0.44 × 0.62 = <b>1.14</b></li>
        <li><b>Weight h2 → lamp:</b> −1 + 0.5 × 0.44 × 0.38 = <b>−0.92</b></li>
        <li><b>Blame for h1:</b> error × its weight × how easily it can still move: 0.44 × 1 × 0.62 × 0.38 = <b>+0.10</b></li>
        <li><b>Weight B → h1:</b> 1 + 0.5 × 0.10 × 1 = <b>1.05</b></li>
        <li><b>Weight A → h1:</b> 1 + 0.5 × 0.10 × 0 = <b>1.00</b>. Switch A was off, so nothing changes</li>
      </ol>
      <p>The 0.5 is the learning rate. Afterwards the lamp says 0.65 instead of 0.56, a small step in the right direction.</p>
      <p><b>What is new compared with the single neuron?</b> Only step 7. The hidden circles have no right answer of their own. They get their share of the blame from the circle behind them, through the weight that connects them. This is <b>backpropagation</b>.</p>
      <p>Then press “300 rounds”. All four cases become right, which no single neuron could do.</p>
      <p>In a large network the same thing happens with millions or billions of weights. They start as small random numbers. If they all started equal, all circles in a layer would receive the same blame and stay equal for ever. You would have paid for 128 circles and got one.</p>
      <p><b>And with many circles at once:</b></p>
      <TrainIt />
    </>],
    ['Implementation in Python', <>
      <p>This network learns the stairs light. It uses no library, so nothing is hidden. Look for the three parts: forward, backward, step.</p>
      <Program code={program} output={output} />
      <p><b>Try this:</b> set HIDDEN to 1. The loss gets stuck, because one circle cannot solve the puzzle. Real projects use libraries such as PyTorch, which work out the backward part for you. The idea stays the same.</p>
    </>],
    ['Network depth, width and architecture', <>
      <p>More circles per layer make a network wider, more layers make it deeper. Deep networks build step by step: edges, then corners, then eyes, then a face. For many kinds of data there is a design that fits better than simply connecting everything:</p>
      <Table head={['Data', 'Design', 'The idea']} rows={[['Tables with few columns', 'Often no network at all: boosted trees', 'Simpler, quicker, often just as good'], ['Pictures', 'CNN or vision transformer', 'Looks for the same pattern everywhere'], ['Text', 'Transformer', 'Every word can look at the others'], ['Sound', 'Transformer or CNN on a sound picture', 'Patterns in time and pitch']]} />
    </>],
    ['Common training problems', <>
      <Find film="neural-network" ask="What is the most likely cause?" hint="Compare the two scores with each other, and with pure guessing." options={['Learned by heart', 'Too small or too short', 'A mistake in the data', 'Nothing is wrong']} cases={[
        ['Case 1', [['Practised examples', '99% right'], ['New examples', '71% right']], 0, 'The big gap gives it away. More data, dropout or stopping earlier will help.'],
        ['Case 2', [['Practised examples', '62% right'], ['New examples', '61% right']], 1, 'It is weak even on what it has seen. Use more circles, train longer, or give it better inputs.'],
        ['Case 3', [['Practised examples', '100% after one minute'], ['New examples', '100% too'], ['Note', 'The file name contains the answer']], 2, 'Too good to be true. The answer had leaked into the input, so the network never had to look at the picture.']]} />
      <ul><li><b>Vanishing blame:</b> in very deep networks the blame can shrink to almost nothing on its way back. ReLU and shortcuts around layers, called residual connections, keep it alive.</li><li><b>Dead circles:</b> a ReLU circle that always gets a negative sum passes on 0 for ever. A lower learning rate or a soft ReLU helps.</li><li><b>Too sure:</b> networks often sound more certain than they should. Check how often “90% sure” is really right.</li></ul>
    </>],
    ['When not to use a neural network', <>
      <ul><li><b>You have only a few hundred examples.</b> A simple model usually wins.</li><li><b>You must explain every decision,</b> for example to a customer. A small decision tree can be read, a network cannot.</li><li><b>A fixed rule exists.</b> Nobody needs a network to work out VAT.</li></ul>
    </>],
  ],
  takeaways: ['A neuron multiplies, adds and bends. Nothing more.', 'Without the bend, a hundred layers are worth one.', 'Hidden layers invent useful features by themselves.', 'Training is a loop: guess, measure, hand back the blame, turn the weights.', 'Always compare practised examples with new ones.'],
  questions: [
    ['A layer has 10 inputs and 5 circles. How many numbers does it learn?', '10 × 5 = 50 weights plus 5 biases, so 55.'],
    ['Why can logistic regression not solve the stairs light?', 'It draws one straight border. The two “on” cases lie at opposite corners, so no single straight line separates them from the “off” cases.'],
    ['What happens if all weights start at the same value?', 'All circles in a layer get the same blame and change in the same way. They stay copies of each other, so the layer acts like a single circle.'],
    ['Your network says “cat, 97%”. Your boss asks if it is surely a cat. What do you say?', 'It is the strongest of the answers it was offered. If the picture shows something it never learned, it must still choose one. Test how often its 97% is right on new pictures.'],
  ],
  sources: [['3Blue1Brown: what is a neural network?', 'https://www.3blue1brown.com/lessons/neural-networks/'], ['TensorFlow Playground', 'https://playground.tensorflow.org/'], ['Google Machine Learning Crash Course', 'https://developers.google.com/machine-learning/crash-course']],
  next: ['activation-functions', 'backpropagation', 'dropout', 'image-recognition', 'gradient-descent'],
};
