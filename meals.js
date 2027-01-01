'use strict';
// The weekly menu and the shopping list. No page code in here, so it can be tested on its own.
const Meals=(()=>{
// four weeks that repeat. Dinners go aabbcca, so you cook once and eat twice, and the shop stays short.
const AB=(a,b)=>[a,b,a,b,a,b,a],AABB=(a,b)=>[a,a,b,b,a,a,b],D3=(a,b,c)=>[a,a,b,b,c,c,a];
const WK=[
{breakfast:AB('b1','b2'),lunch:AABB('l1','l3'),dinner:D3('d1','d2','d6'),snack:AB('s2','s1')},
{breakfast:AB('b4','b2'),lunch:AABB('l4','l2'),dinner:D3('d4','d8','d7'),snack:AB('s2','s1')},
{breakfast:AB('b1','b2'),lunch:AABB('l5','l4'),dinner:D3('d2','d7','d4'),snack:AB('s2','s5')},
{breakfast:AB('b4','b1'),lunch:AABB('l3','l2'),dinner:D3('d1','d8','d2'),snack:AB('s1','s2')}];
// the budget four weeks: cheap protein, and the same few things bought in bulk and used up
const BUD=[
{breakfast:AB('e1','e2'),lunch:AABB('f1','f2'),dinner:D3('g3','g1','g2'),snack:AB('h1','h1')},
{breakfast:AB('e1','e2'),lunch:AABB('f3','f1'),dinner:D3('g4','g3','g1'),snack:AB('h1','h2')},
{breakfast:AB('e1','e2'),lunch:AABB('f2','f1'),dinner:D3('g4','g5','g5'),snack:AB('h1','h1')},
{breakfast:AB('e1','e2'),lunch:AABB('f2','f3'),dinner:D3('g2','g1','g3'),snack:AB('h1','h1')}];
const SLOT=['breakfast','lunch','dinner','snack'],by=Object.fromEntries(R.map(r=>[r.id,r]));
// the cheapest protein there is: about £1.50 per 100 g of protein, against over £3 for powder
const POT={id:'pot',m:'shake',n:'Extra pot of yoghurt',min:1,how:['Have it after weights, or before bed.'],ing:[['yog',220]]};
const SHAKE={id:'shake',m:'shake',n:'Protein shake with water',min:1,how:['Shake one scoop with cold water.','Add 5 g of creatine if you have not had it today.'],ing:[['whey',30]]};
const kc=ing=>ing.reduce((a,[i,g])=>a+F[i].k*g/100,0),pr=ing=>ing.reduce((a,[i,g])=>a+F[i].p*g/100,0),cf=ing=>({c:ing.reduce((a,[i,g])=>a+F[i].c*g/100,0),f:ing.reduce((a,[i,g])=>a+F[i].f*g/100,0)});
// whole eggs, slices and wraps; everything else to the nearest 5 g
const scale=(ing,f)=>ing.map(([i,g])=>{const u=F[i].u;return[i,u?Math.max(1,Math.round(g*f/u))*u:g<12?Math.max(1,Math.round(g*f)):Math.max(5,Math.round(g*f/5)*5)]});
const ids=(w,i,swap={},bud)=>Object.fromEntries(SLOT.map(s=>[s,by[swap[s]]?.m===s?swap[s]:(bud?BUD:WK)[(w-1)%4][s][i]]));
// size the day's meals to the calorie target, and add a shake if that leaves protein short
function dayMenu(w,i,K,P,swap,bud){const rs=Object.values(ids(w,i,swap,bud)).map(x=>by[x]);const fit=(list,K)=>{let best,gap=1e9;for(let f=.35;f<2.6;f+=.01){const o=list.map(r=>scale(r.ing,f)),d=Math.abs(o.reduce((a,x)=>a+kc(x),0)-K);if(d<gap){gap=d;best=o}}
// whole eggs and wraps leave a gap, so make it up with the plain filling stuff
for(const i of['rice','potato','oats','pasta','noodle','yog','milk']){const g=K-best.reduce((a,x)=>a+kc(x),0);if(Math.abs(g)<20)break;const x=best.flat().find(y=>y[0]===i);if(x)x[1]=Math.max(Math.ceil(x[1]*.12)*5,Math.min(Math.floor(x[1]*.28)*5,Math.round((x[1]+g/F[i].k*100)/5)*5))}
return best};
let o=fit(rs,K),p=o.reduce((a,x)=>a+pr(x),0);const X=bud?{...POT,ing:[['yog',Math.round(Math.max(150,Math.min(350,(P-p)*12))/10)*10]]}:SHAKE,sh=p<P-(bud?4:12);if(sh)o=fit(rs,K-kc(X.ing));const out=rs.map((r,j)=>({slot:r.m,id:r.id,n:r.n,min:r.min,how:r.how,ing:o[j],k:kc(o[j]),p:pr(o[j]),...cf(o[j])}));if(sh)out.push({slot:'shake',id:X.id,n:X.n,min:1,how:X.how,ing:X.ing,k:kc(X.ing),p:pr(X.ing),...cf(X.ing)});
return out}
// what you buy: pack size in grams as sold, how much bought weight makes 1 g as eaten, price, keeps for weeks (1) or not
const P={};`chicken|Chicken breast fillets|1000|1 kg|1.35|6.69|0|Meat and fish
thigh|Skinless chicken thighs|1000|1 kg|1.1|5.49|0|Meat and fish
turkey|Turkey mince, 5% fat|500|500 g|1|3.29|0|Meat and fish
beef|Beef mince, 5% fat|500|500 g|1|5.19|0|Meat and fish
steak|Sirloin steak|227|227 g|1|4.99|0|Meat and fish
pork|Pork tenderloin|450|450 g|1|3.99|0|Meat and fish
bacon|Bacon medallions|300|300 g|1|2.49|0|Meat and fish
ham|Cooked ham|250|250 g|1|1.99|0|Meat and fish
salmon|Salmon fillets|240|2 fillets|1|3.99|0|Meat and fish
smsal|Smoked salmon|100|100 g|1|2.99|0|Meat and fish
prawn|Cooked prawns|200|200 g|1|2.79|0|Meat and fish
egg|Free-range eggs|825|15 eggs|1|2.85|0|Fridge
yog|Fat-free Greek-style yoghurt|1000|1 kg|1|1.49|0|Fridge
milk|Semi-skimmed milk|2272|4 pints|1|1.45|0|Fridge
cott|Low-fat cottage cheese|300|300 g|1|1.09|0|Fridge
ched|Cheddar|400|400 g|1|2.79|1|Fridge
mozz|Light mozzarella|125|125 g|1|0.75|0|Fridge
parm|Italian hard cheese|200|200 g|1|2.49|1|Fridge
butter|Butter|250|250 g|1|1.99|1|Fridge
potato|White potatoes|2000|2 kg|1.05|1.49|0|Fruit and veg
banana|Bananas|550|5 bananas|1|0.79|0|Fruit and veg
apple|Apples|840|6 apples|1|1.35|0|Fruit and veg
orange|Oranges|750|5 oranges|1|1.25|0|Fruit and veg
spin|Spinach|240|240 g|1|1.15|0|Fruit and veg
tom|Salad tomatoes|480|6 tomatoes|1|0.95|0|Fruit and veg
pep|Mixed peppers|450|3 peppers|1|1.45|0|Fruit and veg
broc|Broccoli|350|1 head|1|0.75|0|Fruit and veg
carrot|Carrots|1000|1 kg|1|0.69|0|Fruit and veg
cour|Courgettes|500|3 courgettes|1|1.25|0|Fruit and veg
lett|Iceberg lettuce|400|1 lettuce|1|0.79|0|Fruit and veg
cuc|Cucumber|300|1 cucumber|1|0.85|0|Fruit and veg
gbean|Green beans|200|200 g|1|0.95|0|Fruit and veg
bread|Wholemeal bread|800|800 g loaf|1|0.75|0|Bakery
wrap|Tortilla wraps|496|8 wraps|1|1.05|0|Bakery
muffin|English muffins|260|4 muffins|1|0.85|0|Bakery
bun|Burger buns|240|4 buns|1|0.85|0|Bakery
berry|Frozen mixed berries|500|500 g|1|2.49|1|Freezer
peas|Frozen peas|900|900 g|1|1.25|1|Freezer
oats|Porridge oats|1000|1 kg|1|0.95|1|Cupboard
granola|Granola|500|500 g|1|1.79|1|Cupboard
rice|Long grain rice|1000|1 kg|0.36|1.25|1|Cupboard
pasta|Pasta|500|500 g|1|0.75|1|Cupboard
noodle|Egg noodles|250|250 g|1|0.95|1|Cupboard
corn|Tinned sweetcorn|165|1 tin|1|0.55|1|Cupboard
beans|Baked beans|410|1 tin|1|0.45|1|Cupboard
kidney|Kidney beans|240|1 tin|1|0.49|1|Cupboard
bbean|Black beans|240|1 tin|1|0.55|1|Cupboard
lentil|Red lentils|500|500 g|1|1.29|1|Cupboard
ctom|Chopped tomatoes|400|1 tin|1|0.43|1|Cupboard
pass|Passata|500|500 g|1|0.55|1|Cupboard
whey|Whey protein powder|500|500 g|1|12.99|1|Cupboard
pbar|Protein bars|240|4 bars|1|3.49|1|Cupboard
pb|Peanut butter|340|340 g|1|1.29|1|Cupboard
honey|Honey|340|340 g|1|0.99|1|Cupboard
seeds|Pumpkin seeds|150|150 g|1|1.29|1|Cupboard
crack|Rye crispbread|200|200 g|1|0.99|1|Cupboard
voil|Vegetable oil|1000|1 litre|1|1.79|1|Cupboard
oil|Olive oil|500|500 ml|1|3.69|1|Cupboard
soy|Soy sauce|150|150 ml|1|0.69|1|Cupboard
chsauce|Sweet chilli sauce|250|250 ml|1|0.99|1|Cupboard
salsa|Smooth salsa, no onion bits|300|300 g|1|0.95|1|Cupboard
caesar|Light Caesar dressing|250|250 ml|1|1.09|1|Cupboard
paste|Tikka curry paste|200|200 g|1|1.35|1|Cupboard
onp|Onion powder|50|50 g|1|0.85|1|Cupboard`.split('\n').forEach(l=>{const[i,n,g,t,f,c,keep,a]=l.split('|');P[i]={i,n,g:+g,t,f:+f,c:+c,keep:+keep,a}});
const AISLE=['Meat and fish','Fridge','Fruit and veg','Bakery','Freezer','Cupboard'];
const needs=days=>{const o={};for(const d of days)for(const m of d)for(const[i,g]of m.ing)o[i]=(o[i]||0)+g*P[i].f;return o};
const packs=(n,x)=>Math.max(1,Math.ceil(n/x.g-.08));
// have = what should still be in the cupboard from earlier weeks, so it is not bought twice
function shop(days,price={},have={}){const need=needs(days),still=[],l=[];for(const i of Object.keys(need)){const x=P[i],n=need[i]-(have[i]||0);if(have[i]&&n<=x.g*.08){still.push(x.n);continue}const q=packs(n,x),c=price[i]??x.c;l.push({...x,need:need[i],q,each:c,cost:q*c})}const g=AISLE.map(a=>({a,l:l.filter(x=>x.a===a).sort((p,q)=>p.keep-q.keep||q.cost-p.cost)})).filter(x=>x.l.length);g.still=still;return g}
// carry one week forward: only cupboard things he ticked as bought are counted
function carry(have,days,got){const need=needs(days),o={...have};for(const i in need){if(!P[i].keep)continue;const s=(have[i]||0),n=need[i]-s;if(got[i])o[i]=s+packs(n,P[i])*P[i].g;o[i]=Math.max(0,(o[i]||0)-need[i])}return o}
const cost=(ing,price={})=>ing.reduce((a,[i,g])=>a+g*P[i].f/P[i].g*(price[i]??P[i].c),0);
return{WK,BUD,cost,carry,SLOT,by,dayMenu,shop,P,kc,pr,AISLE}})();
if(typeof module!=='undefined')module.exports=Meals;
