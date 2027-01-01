import { Curve, Descend, TurnKnob, TwoKnobs } from '../../components/LearnFigures.jsx';
import { Check, Find, Program, Table } from '../../components/DeepParts.jsx';
import program from './gradient-descent.py?raw';
import output from './gradient-descent.out.txt?raw';

const H = 'Look again at where the two lines go, and whether they stay close together.';
export const gradientDescent = {
  minutes: 20,
  lead: 'The method behind almost all modern AI training. Here you do it by hand, break it on purpose, and then write it yourself.',
  goals: ['Say what a loss and a slope are', 'Do two steps with pen and paper', 'Choose a sensible learning rate', 'Read a training curve and name the problem', 'Write gradient descent in 20 lines'],
  sections: [
    ['First we need a number for “how wrong”', <>
      <p>Three taxi rides: 1 km cost 2 euros, 2 km cost 4, 3 km cost 6. We want the price per km. You see at once that it is 2. A computer does not see it. It has to search.</p>
      <p>Our model has a single knob, called w: <b>price = w × km</b>. To search, we need a number that says how bad a setting is. For each ride take the mistake, square it, and take the average. This number is called the <b>loss</b>.</p>
      <Table head={['Knob w', 'Guesses for 1, 2, 3 km', 'Mistakes', 'Loss']} rows={[
        ['0', '0, 0, 0', '−2, −4, −6', '(4 + 16 + 36) ÷ 3 = 18.67'], ['1', '1, 2, 3', '−1, −2, −3', '(1 + 4 + 9) ÷ 3 = 4.67'], ['2', '2, 4, 6', '0, 0, 0', '0'], ['3', '3, 6, 9', '1, 2, 3', '4.67']]} />
      <p>Why square? Too high and too low must not cancel each other out, and one big mistake should weigh more than many small ones.</p>
    </>],
    ['Why not simply try every setting?', <>
      <p>With one knob you could. Try 100 settings and keep the best. With two knobs it is 100 × 100 = 10,000. With ten knobs it is a 1 with 20 zeros, and language models have billions of knobs.</p>
      <p>So we need a hint that says: turn this knob <b>that</b> way, and by about <b>so much</b>. This hint is the slope.</p>
    </>],
    ['The slope, without fear', <>
      <p>The slope answers one question: if I turn the knob up a tiny bit, how much does the loss change?</p>
      <p><b>Measure it.</b> At w = 0 the loss is 18.6667. At w = 0.01 it is 18.4805. The loss fell by 0.1862 for a turn of 0.01. Per full turn that is about −18.6.</p>
      <p>Mathematics gives the exact value without trying. For our loss the rule is: slope = average of 2 × mistake × km.</p>
      <ol className="calc"><li>Ride 1: 2 × (−2) × 1 = −4</li><li>Ride 2: 2 × (−4) × 2 = −16</li><li>Ride 3: 2 × (−6) × 3 = −36</li><li>Average: −56 ÷ 3 = <b>−18.67</b></li></ol>
      <p>A minus sign means: the loss falls when the knob goes up. So go up. A plus sign means go down. We always move <b>against</b> the slope.</p>
      <p><b>Turn it yourself</b> and watch the sign of the slope:</p>
      <TurnKnob />
      <Check q="at w = 3 the slope is +9.33. What should you do, and why?">Turn the knob down. The plus sign says that the loss rises when w goes up, so the bottom lies in the other direction, at 2.</Check>
    </>],
    ['Two steps by hand', <>
      <p>The whole method is one line: <b>new knob = old knob − learning rate × slope</b>. We take a learning rate of 0.05.</p>
      <Table head={['Step', 'New knob', 'Loss there', 'Slope there']} rows={[['start', '0', '18.67', '−18.67'], ['1', '0 − 0.05 × (−18.67) = 0.93', '5.31', '−9.96'], ['2', '0.93 − 0.05 × (−9.96) = 1.43', '1.51', '−5.31']]} />
      <p>Look at the slope: it shrinks by itself, because the ground gets flatter near the bottom. So the steps get smaller although we never changed the learning rate.</p>
      <p>Choose rate 0.05, press <b>One step</b> twice and compare with the table. The sum of each step is shown.</p>
      <Descend />
      <Check q="the slope at the start is −18.67. Where does a rate of 0.22 land after one step?">At 0 − 0.22 × (−18.67) = 4.11. The goal is 2, so it has jumped far past it, and it is now even further away than at the start (2.11 instead of 2). The next step is larger still.</Check>
      <p className="note"><b>Remember:</b> if a loss suddenly becomes huge, or the screen shows NaN (“not a number”), the first suspect is a learning rate that is too high.</p>
    </>],
    ['Many knobs at once', <>
      <p>With more knobs, each gets its own slope. The list of all slopes is called the <b>gradient</b>, which gave the method its name. All knobs move at the same moment, each by its own slope.</p>
      <p>Here is a practical trap. If one input is “rooms” (1 to 5) and another is “size in square centimetres” (up to a million), their slopes differ enormously. One learning rate cannot suit both.</p>
      <TwoKnobs />
      <p>The cure is simple: bring all inputs to a similar scale before training, for example by subtracting the average and dividing by the usual spread. This is called normalising.</p>
    </>],
    ['Using a handful of examples at a time', <>
      <p>To get the exact slope you need all examples. With a million of them, one single step would take very long. But a small random group already points roughly the right way.</p>
      <Table head={['Kind', 'Examples per step', 'Good', 'Bad']} rows={[['All at once', 'all', 'Exact, smooth path', 'Slow, needs much memory'], ['One by one', '1', 'Many quick steps', 'Very jumpy'], ['Mini-batch', 'often 32 to several thousand', 'Quick, and fits a GPU well', 'A little jumpy']]} />
      <p>Mini-batches are the normal way today. An example: 1,000,000 examples in groups of 256 make 3,907 steps. One walk through all examples is called an <b>epoch</b>.</p>
      <p>The jumpiness is not only bad. It can shake the ball out of a small dent where the exact method would stay.</p>
    </>],
    ['Helpers: momentum and Adam', <>
      <p><b>Momentum</b> lets the ball roll. It keeps most of its last speed: speed = 0.9 × old speed + slope. Zigzags cancel out, and along a steady slope it gets faster.</p>
      <p><b>Adam</b> also gives each knob its own step size. A knob whose slopes are usually large gets smaller steps, one with tiny slopes gets larger steps. Adam and its relative AdamW are a common first choice for neural networks.</p>
      <p>Very often the learning rate also changes during training: it rises during the first steps, which is called warm-up, and then falls slowly. Big steps to get near, small steps to land.</p>
    </>],
    ['Is the deepest point found?', <>
      <p>Our taxi valley has one bottom, so we always reach it. A neural network has a landscape with very many valleys, and the ball feels only the ground beneath it.</p>
      <p>In practice this is less bad than it sounds. In large networks many valleys are about equally good. More often the ball slows down on a <b>saddle</b>: flat in one direction, falling in another, like a mountain pass. Momentum helps it across.</p>
      <p>And the very deepest point for the training examples is not even what we want. It may be a place where the network has learned them by heart.</p>
    </>],
    ['Write it yourself', <>
      <p>Now with two knobs: a price per km and a fixed start price. The program needs nothing but Python.</p>
      <Program code={program} output={output} />
      <p>It finds about 1.97 euros per km and 3.09 euros to start. The loss stays at 0.018, because the real prices wobble a little and no straight line fits them perfectly.</p>
      <p><b>Try this:</b> set the rate to 0.01 and count how much longer it takes. Then set it to 0.1 and watch the loss explode.</p>
    </>],
    ['Read the curve like a doctor', <>
      <p>People who train models look at this picture every day. The <b>blue line</b> is the loss on practised examples, the <b>dashed orange line</b> the loss on new ones that were kept aside. Lower is better.</p>
      <Find ask="What is going on?" hint={H} options={['All is well', 'Learning rate too low', 'Learning rate too high', 'Learning by heart']} cases={[
        ['Curve 1', <Curve key="1" kind="slow" />, 1, 'Both lines fall, but hardly. Raise the learning rate, for example by three times, and look again.'],
        ['Curve 2', <Curve key="2" kind="over" />, 3, 'On practised examples it gets better and better, on new ones worse. Stop at the lowest point of the orange line, or add more data.'],
        ['Curve 3', <Curve key="3" kind="wild" />, 2, 'It jumps from one side of the valley to the other. Divide the learning rate by three or ten.'],
        ['Curve 4', <Curve key="4" kind="good" />, 0, 'Both fall quickly, then level off close together. This is how it should look.']]} />
      <Table head={['What you see', 'First thing to try']} rows={[['Loss does not fall at all', 'Train on 10 examples only. If even that fails, there is a mistake in the code'], ['Loss becomes NaN', 'Lower the learning rate. Look for empty cells or a division by zero'], ['Falls, then stays too high', 'A bigger model, better inputs, or a learning rate that falls later'], ['Good in training, bad on new examples', 'More data, stop earlier, or a simpler model']]} />
    </>],
    ['When you do not need it', <>
      <ul><li><b>A straight line:</b> for linear regression the best answer can be calculated directly, in one go.</li><li><b>Decision trees:</b> they ask yes or no questions. There is no smooth slope to follow.</li><li><b>Only a few settings to compare:</b> just try them all.</li></ul>
      <p>You need it when there are many knobs and a small turn of each makes a small change to the loss.</p>
    </>],
  ],
  takeaways: ['The loss says how wrong you are. The slope says which way is better.', 'New knob = old knob − learning rate × slope. That is all.', 'Too small a rate is slow, too big a rate explodes.', 'Bring the inputs to the same scale first.', 'Watch two curves: practised examples and new ones.'],
  questions: [
    ['The slope of a knob is +4 and the learning rate is 0.1. What happens?', 'The knob goes down by 0.4. A positive slope means the loss rises when the knob goes up, so we go the other way.'],
    ['Why do the steps get smaller near the bottom, although the learning rate stays the same?', 'A step is learning rate × slope, and the slope shrinks as the ground gets flatter.'],
    ['Your colleague doubles the batch size and the curve gets smoother. Why?', 'The slope is now an average over more examples, so chance plays a smaller part. Each step also costs more work.'],
    ['What is the difference between gradient descent and backpropagation?', 'Backpropagation works out the slope for every weight in a network. Gradient descent then uses these slopes to move the weights.'],
  ],
  sources: [['3Blue1Brown: gradient descent', 'https://www.3blue1brown.com/lessons/gradient-descent/'], ['Google: linear regression and gradient descent', 'https://developers.google.com/machine-learning/crash-course/linear-regression'], ['Distill: why momentum really works', 'https://distill.pub/2017/momentum'], ['The Adam paper (Kingma and Ba)', 'https://arxiv.org/abs/1412.6980']],
  next: ['linear-regression', 'overfitting', 'neural-network', 'backpropagation'],
};
