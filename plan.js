'use strict';
// Dates, the walking ladder and the calorie maths. No page code in here, so it can be tested on its own.
const Plan=(()=>{
const dk=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const D=k=>{const[y,m,d]=k.split('-');return new Date(+y,m-1,+d,12)},add=(k,n)=>{const d=D(k);d.setDate(d.getDate()+n);return dk(d)},gap=(a,b)=>Math.round((D(b)-D(a))/864e5);
const KG=.45359237,TOP=30,STEP=2;
const week=(p,k)=>Math.max(1,Math.floor(gap(p.from,k)/7)+1);
// holds = weeks he chose to repeat. Each one pushes every later step back by a week.
const stage=(p,w)=>w-(p.holds||[]).filter(h=>h<w).length;
const PEAK=TOP/STEP;
// phase 2 is the muscle building phase. It starts the day after the goal date, unless he turns it off
const bulkFrom=p=>p.bulk===false?null:add(p.end,1),build=(p,k)=>{const b=bulkFrom(p);return!!b&&k>=b},bulkWeek=(p,k)=>Math.floor(gap(bulkFrom(p),k)/7)+1,BWEEKS=26,BKM=6,BDAYS=[1,2,4,5];
const last=p=>p.bulk===false?p.end:add(p.end,BWEEKS*7),daysOn=(p,k)=>build(p,k)?p.days2||BDAYS:p.days;
function km(p,k){if(k<p.from)return 0;if(build(p,k))return BKM;const s=stage(p,week(p,k));if(s<=PEAK)return s*STEP;return D(k).getDay()===6?TOP:12}
// steps a day: 5,000 in week 1, 10,000 for the month after, then 15,000. Building muscle goes back to 10,000
const S10=7,S15=38,steps=(p,k)=>{const n=gap(p.from,k);return n<S10?5000:build(p,k)||n<S15?1e4:15e3};
const peakWeek=p=>{let w=1;while(stage(p,w)<PEAK)w++;return w};
const gym=(p,k)=>k>=p.from&&daysOn(p,k).includes(D(k).getDay());
// boxing: the days he picked, or 1 a week for the first 4 weeks and then 2, on days with no weights
const boxDays=(p,k)=>p.box||[2,4,3,6,0,1,5].filter(d=>!daysOn(p,k).includes(d)).slice(0,build(p,k)||week(p,k)<5?1:2);
const box=(p,k)=>k>=p.from&&boxDays(p,k).includes(D(k).getDay());
// Mifflin-St Jeor for rest, a sitting-day multiplier, then walking (about 0.5 kcal per kg per km on top) and lifting
const bmr=(p,kg)=>10*kg+6.25*p.cm-5*p.age+(p.sex==='m'?5:-161);
const walkKcal=(kg,d)=>.5*kg*d;
const burn=(p,kg,k,d=km(p,k))=>bmr(p,kg)*p.act+walkKcal(kg,d)+(gym(p,k)?150:0)+(box(p,k)?250:0);
const floor=p=>p.sex==='m'?1800:1400;
function sim(p,lb,from,K,days){let kg=lb*KG;const o=[{d:from,l:lb}];for(let i=0;i<days;i++){const k=add(from,i);kg-=(burn(p,kg,k)-K)/7700;o.push({d:add(k,1),l:kg/KG})}return o}
// building: back up to what holds his weight over 2 weeks, then about 250 over, which is roughly half a pound a week
function bulk(p,lb,k){const w=bulkWeek(p,k),hold=lb>p.goal+7;let m=0;for(let i=0;i<7;i++)m+=burn(p,lb*KG,add(k,i))/7;const up=(w===1?-300:w===2||hold?0:250)+(w>2?p.adj||0:0);return{k:Math.max(floor(p),Math.round((m+up)/50)*50),even:Math.round(m/50)*50,up,w,build:true,over:lb>p.goal+7,n:0}}
// one steady number a day that lands on the goal on the goal date, never under the floor
function solve(p,lb,from){if(build(p,from))return bulk(p,lb,from);const n=gap(from,p.end),lo0=floor(p);if(lb<=p.goal)return{k:Math.round(burn(p,lb*KG,from,0)/50)*50,keep:true,floor:false,n};if(n<7)return{k:Math.max(lo0,Math.round((burn(p,lb*KG,from)-1000)/50)*50),floor:false,late:true,n};
let a=500,b=6000;for(let i=0;i<30;i++){const m=(a+b)/2;sim(p,lb,from,m,n).at(-1).l>p.goal?b=m:a=m}const want=Math.floor(a/50)*50;return{k:Math.max(lo0,want),want,floor:want<lo0,n}}
// first date the goal is reached at a given intake, looking up to 2 years ahead
function reach(p,lb,from,K){const r=sim(p,lb,from,K,730).find(x=>x.l<=p.goal);return r?r.d:null}
return{boxDays,box,S10,S15,steps,bulkFrom,build,bulkWeek,bulk,BWEEKS,BKM,last,daysOn,dk,D,add,gap,KG,TOP,STEP,PEAK,week,stage,km,peakWeek,gym,bmr,burn,walkKcal,floor,sim,solve,reach}})();
if(typeof module!=='undefined')module.exports=Plan;
