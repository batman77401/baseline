'use strict';
// Streaks, badges and the Sunday review. Plain sums over what he logged, so they can be tested on their own.
const Prog=(()=>{const{add,gap,D,km,gym}=Plan;
const byDay=S=>{const o={};for(const w of S.walks)o[w.d]=(o[w.d]||0)+w.km;return o};
// a day counts when that day's planned walk is done. Today does not break the run until it is over
function streak(S,today){const m=byDay(S),ok=k=>{const t=km(S.p,k);return t>0&&(m[k]||0)>=t*.97};let now=0,k=ok(today)?today:add(today,-1);while(ok(k)){now++;k=add(k,-1)}let best=0,run=0;for(let d=S.p.from;d<=today;d=add(d,1)){run=ok(d)?run+1:0;best=Math.max(best,run)}return{now,best,today:ok(today)}}
function badges(S){const o=[],m=byDay(S),days=Object.keys(m).sort(),bx=S.ses.filter(x=>x.s==='BOX').sort((a,b)=>a.d<b.d?-1:1),ses=S.ses.filter(x=>x.s!=='BOX').sort((a,b)=>a.d<b.d?-1:1),put=(id,t,n,d)=>o.push({id,t,n,d:d||null});
put('w1','1st','First walk',days[0]);
let run=0,at={};for(let d=S.p.from;days.length&&d<=days.at(-1);d=add(d,1)){const t=km(S.p,d);run=t>0&&(m[d]||0)>=t*.97?run+1:0;for(const n of[7,30,100])if(run===n&&!at[n])at[n]=d}
for(const n of[7,30,100])put('s'+n,n+'','Days in a row',at[n]);
for(const n of[10,20,30])put('k'+n,n+'k',n+' km in a day',days.find(d=>m[d]>=n*.97));
let tot=0;const T={};for(const d of days){tot+=m[d];for(const n of[100,500,1000,2000])if(tot>=n&&!T[n])T[n]=d}
for(const n of[100,500,1000,2000])put('t'+n,n>=1000?n/1000+'K':n+'',n.toLocaleString('en-GB')+' km in total',T[n]);
for(const n of[1,10,50])put('g'+n,n===1?'1st':n+'',n===1?'First weights':n+' weights sessions',ses[n-1]?.d);
if(bx.length||Plan.boxDays(S.p,S.p.from).length)for(const n of[1,10])put('b'+n,n===1?'1st':n+'',n===1?'First boxing session':n+' boxing sessions',bx[n-1]?.d);
const ws=[...S.w].sort((a,b)=>a.d<b.d?-1:1),lost=n=>ws.find(w=>w.l<=S.p.start-n)?.d;for(let n=1;n*14<S.p.start-S.p.goal;n++)put('l'+n,n+'st',n+' stone gone',lost(n*14));put('goal','★','Goal weight',lost(S.p.start-S.p.goal));return o}
// Monday to Sunday. tr = smoothed weights, get = helpers for food and sleep from the app
function review(S,end,today,tr,get){const from=[add(end,-6),S.p.from].sort().at(-1),to=end<today?end:today,m=byDay(S),r={from,to,end,days:Math.max(0,gap(from,to)+1),km:0,kmT:0,walks:0,ses:0,sesT:0,box:0,boxT:0,food:0,prot:0,sleep:[],weigh:S.w.filter(w=>w.d>=from&&w.d<=to).length};
for(let k=from;k<=to;k=add(k,1)){const t=km(S.p,k),v=m[k]||0;r.km+=v;r.kmT+=t;if(v>=t*.97)r.walks++;if(gym(S.p,k))r.sesT++;if(Plan.box(S.p,k))r.boxT++;const f=get.food(k);if(f.k>600){r.food++;if(f.p>=get.protein(k)*.9)r.prot++}const s=get.sleep(k);if(s!=null)r.sleep.push(s)}
const on=f=>new Set(S.ses.filter(x=>x.d>=from&&x.d<=to&&f(x)).map(x=>x.d)).size;r.ses=on(x=>x.s!=='BOX');r.box=on(x=>x.s==='BOX');
const a=tr.filter(x=>x.d<=from).at(-1)||tr[0],b=tr.filter(x=>x.d<=to).at(-1);r.lb=a&&b&&b.d>a.d?b.t-a.t:null;r.span=r.lb===null?0:gap(a.d,b.d);
r.slp=r.sleep.length?r.sleep.reduce((x,y)=>x+y,0)/r.sleep.length:null;
const build=Plan.build(S.p,to),rate=r.lb===null?0:r.lb/r.span*7;
// one thing only, the biggest first
r.fix=!r.weigh?['Weigh in','There was no weigh-in this week. Do one tomorrow morning, before breakfast.']
:!build&&r.span>=6&&gap(S.p.from,to)>20&&rate<-6?['Slow down a little','You are losing over 6 lb a week. Eat a bit more, and speak to your GP if you feel faint or unwell.']
:r.ses<r.sesT?['Get your weights done',`You did ${r.ses} of ${r.sesT}. They are what stops you losing muscle, so do them first and cut the walk short if you have to.`]
:r.walks<r.days*.7?['Get the walks in',`You finished ${r.walks} of ${r.days}. Split them in two if that is easier, or repeat the week in Plan.`]
:r.food<r.days*.6?['Log your food',`You logged ${r.food} of ${r.days} days. Tap “I ate this” on each meal. It takes seconds.`]
:r.prot<r.food*.6?['Eat more protein',`You got there on ${r.prot} of ${r.food} days. Have the extra yoghurt, or eggs.`]
:r.slp!==null&&r.slp<S.p.sleep-45?['Get to bed earlier','You are well under your sleep goal. Try 30 minutes earlier this week.']
:['Do the same again','Everything is on track. Keep it boring and keep it going.'];
return r}
// the Sunday on or before today that finishes the newest full week, or this week's Sunday
const sunday=k=>add(k,(7-D(k).getDay())%7);
return{streak,badges,review,sunday}})();
if(typeof module!=='undefined')module.exports=Prog;
