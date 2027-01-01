/* films and cases of chunking, MCP, fine-tuning and testing, in the short form of lib/scene.js */
import { cast, scene } from '../../lib/scene.js';
import { CASES, FILM } from './films.js';

const film = (who, facts, scenes) => ({ cast: cast(who), facts, sc: scenes.map(([title, text, s]) => [title, text, scene(s)]) });
Object.assign(FILM, {
  chunking: film('b=books,a,Cookbook|k=tools,c,Cutting|o=box,f,Pieces|p=person,h,Riya,coral|t=flag,d,Titles',
    [['Pieces', '1', '40', '40', '30', '30', '30'], ['Riya finds', 'nothing exact', '–', 'half a tip', 'a whole tip', 'a whole tip', 'the right tip']], [
      ['A book is too big', 'Riya asks: “How long do I bake the bread?” The book is about everything at once. The search finds nothing exact in it.', 'bp|p>b=baking time?|b:Somewhere…'],
      ['Cut it into pieces', 'So the book is cut, simply after every hundred words. That is quick and needs no thinking.', 'bko|b>k=pages|k>o=100 words|k>o=100 words'],
      ['Torn in the middle', 'Riya asks again. One piece says “bake it for”, the next one says “40 minutes”. Each has only half.', 'kop|p>o=baking time?|o>p=bake it for …|p:For how long?'],
      ['Cut where a thought ends', 'Now we cut only between two steps of a recipe. The sentence stays whole: “Bake it for 40 minutes.”', 'bkop|b>k=pages|k>o=whole steps|o>p=for 40 minutes|*k'],
      ['But what is “it”?', 'The piece is whole, but it does not say what is baked. Bread or cake? So each piece gets a title in front.', 'kopt|t>o=Bread, step 4|*t'],
      ['The right piece, and clear', 'The search finds “Bread, step 4: Bake it for 40 minutes.” Riya reads only this, and she knows everything she needs.', 'opt|p>o=baking time?|o>p=Bread: 40 min|p:Thank you!|*o']]),
  mcp: film('p=person,a,You,coral|h=bot,b,AI app|c=hub,c,MCP plug|k=clock,f,Calendar server|m=mailbox,d,Mail server',
    [['Connections to build', '2 for one app', '1 plug', '1 plug', '1 plug', '1 plug', '1 plug'], ['The app knows', 'nothing', 'nothing', 'the menu', 'Fri 10:00', 'Fri 10:00', 'Fri 10:00']], [
      ['Each tool has its own cable', 'The AI app wants to use your calendar and your mail. Each needs a different cable, and every other app needs them too.', 'hkm|h>k=cable 1|h>m=cable 2|h:So many cables'],
      ['One shared plug', 'Now all agree on one plug: MCP. The app learns it once, and each tool offers it once.', 'hckm|*c'],
      ['What is on the menu?', 'The app asks the server what it can do. Back comes a list with names and descriptions.', 'hck|h>c=tools/list|c>k=tools/list|k>h=find_event(week)|*k'],
      ['Order something', 'You ask about the dentist. The AI chooses the tool, the server looks it up and answers: Friday at ten.', 'phck|p>h=dentist?|h>k=find_event|k>h=Fri 10:00|h>p=Fri 10:00'],
      ['Nothing is remembered', 'The server has already forgotten you. So each request brings everything along: version, abilities and wish.', 'hck|h>k=version + wish|k:Who are you again?'],
      ['You decide who comes in', 'The plug fits everywhere, even on things that do harm. Before a mail is sent, the app asks you.', 'phcm|h>p=send this mail?|p>h=yes|h>m=send|*p']]),
  'fine-tuning': film('m=bot,c,Model|e=books,a,Good examples|x=doc,f,Hidden exam|u=person,d,Customer,coral|s=tools,h,Small addition',
    [['Trained weights', '0', '0', '0.39%', '0.39%', '0.39%', '0.39%'], ['Exam', '–', '–', '–', '80%', '94%', '94%']], [
      ['Clever, but not one of us', 'The model answers correctly, but not in the tone of the shop. So far, three pages of instructions go along with each question.', 'mu|m>u=Your order is on its way.|u:How cold…'],
      ['Collect good examples', 'The shop chooses its best answers. It hides some of them. The model never gets to see these.', 'mex|e>m=practise|e>x=hide 50|*x'],
      ['Only a small addition learns', 'The large old table stays locked. Beside it lie two thin strips of numbers, and only they are changed.', 'mes|e>m=example|s>m=+ a little|*s'],
      ['The exam before', 'The old model, with its best prompt, takes the hidden exam: 40 of 50 are right. That is the mark to beat.', 'mx|x>m=50 questions|m>x=40 right'],
      ['The exam after', 'After the training, the same exam: 47 of 50. And the prompt is now only a few lines long.', 'mxs|x>m=50 questions|m>x=47 right|*m'],
      ['Stop in time', 'If it goes on practising, it learns its examples by heart, and the exam gets worse again. So stop at the best point.', 'mesu|m>u=Thanks for asking!|u:Nice!|*m']]),
  'testing-ai': film('b=bot,a,The bot|g=gate,c,Your rules|p=person,f,You,coral|d=dice,h,Luck|j=model,d,AI judge',
    [['Questions asked', '1', '1', '10', '1,000', '1,000', '1,000'], ['The bot is right in', '?', '?', '49 to 94%', '86 to 90%', '86 to 90%', '86 to 90%']], [
      ['Two answers, both right', 'You ask twice. Once the bot says “30 days”, once “thirty days”. A test that compares letters would call one of them wrong.', 'bp|b>p=30 days|b>p=thirty days|p:Which one?'],
      ['Rules instead of words', 'So you write rules. Does it name the time limit? Does it name the source? Does it promise nothing extra?', 'bgp|b>g=thirty days [1]|g>p=passes|*g'],
      ['Ten questions are too few', '8 of 10 are right. Skill or luck? The truth may lie anywhere between 49 and 94 percent.', 'bgpd|b>g=10 answers|g>p=8 right|d:Maybe me!'],
      ['A thousand say more', 'Now you ask 1,000 questions. The range becomes narrow: 86 to 90 percent. You can build on that.', 'bgp|b>g=1,000 answers|g>p=884 right|*p'],
      ['A judge for the rest', '“Is it friendly?” No simple rule can check that. So another AI helps as a judge.', 'bjp|b>j=friendly?|j>p=yes'],
      ['Check the judge too', 'Some judges simply call everything good. So you give it ten bad answers and count how many it finds.', 'pj|p>j=10 bad ones|j>p=found 9|*j']]),
});

const two = (who, a, b) => [cast(who), scene(a), scene(b)];
Object.assign(CASES, {
  chunking: [
    two('p=person,a,Riya,coral|k=tools,c,Cutting|o=doc,f,Piece 7', 'pko|k>o=and then bake it for|p>o=how long?|o:I stop here', 'pko|k>o=bake it for 40 min.|o>p=40 minutes|*k'),
    two('p=person,a,Customer,coral|o=doc,c,A piece|t=flag,f,Title', 'po|o>p=valid for 2 years|p:What is?', 'pot|t>o=Lamp, Guarantee|o>p=lamp: 2 years|*t'),
    two('p=person,a,Customer,coral|b=books,c,12 pages|o=doc,f,Opening hours', 'pb|p>b=open on Sunday?|b:Page 9, somewhere', 'po|p>o=open on Sunday?|o>p=8 to 11|*o')],
  mcp: [
    two('m=model,a,AI|s=server,c,Bakery server|f=crates,f,Flour', 'mf|m:The flour is gone', 'msf|m>s=order_flour(5 kg)|s>f=5 kg|*s'),
    two('m=model,a,AI|a=desk,c,Your app|b=books,f,Recipe book', 'mb|m:I don’t know it', 'mab|b>a=bread recipe|a>m=to read|*b'),
    two('p=person,a,You,coral|a=desk,c,Your app|d=doc,f,Weekly plan', 'pa|p:The same words every Monday', 'pad|p>a=pick it|d>a=ready template|*d')],
  'fine-tuning': [
    two('p=person,a,Customer,coral|b=bot,c,The bot|l=doc,f,Today’s prices', 'pb|p>b=bread?|b>p=3 euros|b:From last year…', 'pbl|l>b=3.40 euros|b>p=3.40 euros|*l'),
    two('p=person,a,You,coral|b=bot,c,The bot', 'pb|b>p=long long long text|p:Too long!', 'pb|p>b=at most 2 sentences|b>p=two sentences|*b'),
    two('q=crowd,a,50000 questions|d=books,c,3-page prompt|b=bot,f,The bot', 'qdb|q>b=question|d>b=3 pages each time', 'qb|q>b=question|b:I know it already|*b')],
  'testing-ai': [
    two('b=bot,a,The bot|p=person,c,You,coral|q=crowd,f,100 questions', 'bp|b>p=5 of 5|p:Perfect!', 'bpq|q>b=100 questions|b>p=83 right|*q'),
    two('b=bot,a,The bot|g=gate,c,Your rule|p=person,f,You,coral', 'bg|b>g=thirty days|g:Not “30 days”. No!', 'bgp|b>g=thirty days|g>p=passes|*g'),
    two('j=bot,c,AI judge|s=box,a,100 answers|p=person,f,A person,coral', 'js|s>j=100 answers|j:All good!', 'jsp|p>j=exact rule|s>j=100 answers|j>p=found 11 of 12|*j')],
});
