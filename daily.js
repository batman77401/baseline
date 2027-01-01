'use strict';
// One message a day, in order, so none repeats for over 10 weeks. Big days get their own.
const Daily=(()=>{const{gap,add,week,km,build,bulkFrom,D}=Plan;
const L=`Day one beats one day.|You do not have to feel like it. You just have to start.
Nobody regrets the walk once it is done.|Shoes on first. Think about it after.
Small steps, every day, in the same direction.|That is the whole secret.
You are not starting over. You are building.|One more brick today.
Done is better than perfect.|A slow walk still counts.
The scale goes up and down. You keep going.|Watch the trend, not the day.
Eat like you respect the work you are putting in.|You have earned a proper meal.
Be the person who turns up.|Especially when it is raining.
Motivation gets you started. Routine gets you there.|Same time, same walk, today.
You are one decision away from a good day.|Make the easy one now.
Hard now, easier later.|Or easy now and harder later. You choose.
Your future self is watching.|Give them something to thank you for.
Strong is built on ordinary days like this one.|Nothing fancy. Just do it.
A bad meal is not a bad week.|The next one puts you back on track.
Sleep is training too.|Get to bed on time tonight.
Lift with care, rest with purpose.|Muscle is made in between.
You have done hard things before.|This is just the next one.
Progress is quiet.|Then one day your clothes are too big.
Less scrolling, more strolling.|Ten minutes out, ten minutes back.
Every kilometre is one you never have to do again.|Go and bank it.
Keep the promise you made to yourself.|It is the one that matters most.
Nobody can do this for you.|That is why it will feel so good.
Drink your water, hit your protein, get your steps.|Win the boring stuff.
If it was easy, you would have done it already.|You are doing it now.
Your legs are stronger than last week.|Go and use them.
Do not wait for Monday.|Today works just fine.
You are allowed to go slowly.|You are not allowed to forget why you started.
Discipline is just being kind to tomorrow.|Start with one good choice.
One session closer.|They all add up, even the rough ones.
Look how far you have come.|Then look up and keep walking.
The first five minutes are the worst.|After that, you are just out for a walk.
What you do most days beats what you do some days.|Make today a most day.
Food is fuel, not a reward.|Eat your meals. You need them for this.
You are proving something to yourself.|Keep the evidence coming.
Put your phone in your pocket and your head up.|Enjoy this one.
Nothing changes if nothing changes.|Luckily, you are changing plenty.
Carry on even when it is dull.|Dull is where results come from.
Your pace is the right pace.|The only race is with last week.
Every stone started as a single pound.|Go and get the next one.
Tired is fine. Hurt is not.|Listen to your body and be smart today.
You will not always be motivated.|So be organised instead.
Be proud, not finished.|There is more in you.
The hardest lift is off the sofa.|You have got that one covered.
A little better than yesterday.|That is all today needs.
You are not giving things up.|You are getting yourself back.
Trust the plan on the days you doubt it.|It was made for those days.
Make it so routine that skipping feels strange.|You are getting there.
Eat slowly, walk briskly, sleep deeply.|Three wins, one day.
You have survived every tough day so far.|Your record is perfect.
Think of someone who is proud of you.|Now make it two, and be one of them.
Do it for the next staircase.|And the next, without stopping for breath.
One good hour can turn a day round.|Have yours now.
Less weight to carry, more life to live.|Keep going.
Comparison is a waste of a walk.|Look at your own day one.
Confidence comes from kept promises.|Keep a small one today.
Rest if you must.|Then lace up again.
You cannot rush it, but you can refuse to stop.|Refuse today.
This gets easier to start every time you start it.|So start.
Your plate, your pace, your plan.|All in your hands.
Somebody is starting today because they saw you not quit.|Keep walking.
The view is better further along.|Go and see it.
Save your excuses for when you need a laugh.|Right now, it is go time.
Be stubborn about the goal and relaxed about the day.|Just keep moving.
You are closer than you were yesterday.|That is how it is done.
Heavy days happen.|Do the smallest version and call it a win.
Nobody sees the quiet work.|Everybody sees the result.
Warm up, show up, never give up.|Cheesy, but true.
You did not come this far to only come this far.|On you go.
Future you walks past the old clothes and smiles.|Go and meet them.
Turn up today and tomorrow gets lighter.|Literally.
Your goal does not care what the weather is doing.|Grab a coat.
Breathe in. Shoulders back. Off you go.|You have got this.`.split('\n').map(x=>x.split('|'));
// x = {walked, lost} from the app
function pick(p,k,x={}){const i=Math.max(0,gap(p.from,k)),d=km(p,k),y=i?km(p,add(k,-1)):0,b=bulkFrom(p);
if(k<p.from)return['Nearly time.','Get your shoes by the door.'];
if(i===0)return['Day one.','Everything starts with the first 2 km. Go and get it.'.replace('2 km',d+' km')];
if(k===p.end)return['This is the day.','Look back at your day one photo. That was you.'];
if(b&&k===b)return['Time to build.','You did the hard part. Now let’s make you strong.'];
if(!build(p,k)&&d===30&&y&&y<30&&week(p,k)<=20&&D(k).getDay()!==6)return['30 km. You are here.','You started at 2. Take it steady, and split it up.'];
if(!build(p,k)&&d>y&&D(k).getDay()!==6)return[`${d} km starts today.`,`${y} km was hard once too. Now it is just a walk.`];
return L[(i-1)%L.length]}
return{pick,L}})();
if(typeof module!=='undefined')module.exports=Daily;
