// per 100 g (or 100 ml): kcal, protein, carbs, fat. unit = grams in one, with its name
const F={};`chicken|Chicken breast, cooked|165|31|0|3.6|Meat and fish
thigh|Chicken thighs, skinless|175|24|0|9|Meat and fish
turkey|Turkey mince, 5% fat|125|23|0|3.5|Meat and fish
beef|Beef mince, 5% fat|130|21|0|5|Meat and fish
steak|Sirloin steak, trimmed|175|23|0|9|Meat and fish
pork|Pork tenderloin|120|22|0|3.5|Meat and fish
bacon|Bacon medallions|135|21|0.5|5.5|Meat and fish
ham|Cooked ham|110|20|1|3|Meat and fish
salmon|Salmon fillet|205|20|0|14|Meat and fish
smsal|Smoked salmon|180|23|0.5|10|Meat and fish
cod|Cod fillet|80|18|0|0.7|Meat and fish
prawn|Cooked prawns|75|17|0.3|0.7|Meat and fish
sausage|Pork sausage, cooked|290|15|9|21|Meat and fish|50|sausage
egg|Eggs|143|12.6|0.7|9.5|Fridge|55|egg
yog|Greek yoghurt, 0% fat|57|10|4|0.2|Fridge
milk|Semi-skimmed milk|48|3.5|4.7|1.7|Fridge
cott|Cottage cheese, low fat|75|11|4.5|1.5|Fridge
ched|Cheddar|416|25|0.1|35|Fridge
mozz|Light mozzarella|165|19|1.5|9|Fridge
parm|Parmesan|400|33|0|29|Fridge
butter|Butter|745|0.6|0.6|82|Fridge
oats|Porridge oats|370|12|60|7|Cupboard
granola|Granola|440|10|62|15|Cupboard
rice|Rice, cooked|130|2.7|28|0.3|Cupboard
pasta|Pasta, dry|355|12.5|72|1.6|Cupboard
noodle|Egg noodles, dry|355|12|69|2.5|Cupboard
bread|Wholemeal bread|225|10.5|39|2.5|Bakery|40|slice
wbread|White bread|240|8.5|47|1.8|Bakery|40|slice
wrap|Tortilla wrap|300|8|50|7|Bakery|62|wrap
muffin|English muffin|230|10|43|1.8|Bakery|65|muffin
bun|Burger bun|265|9|47|4|Bakery|60|bun
bagel|Bagel|265|10.5|52|1.5|Bakery|85|bagel
potato|Potatoes|77|2|17|0.1|Fruit and veg
sweetp|Sweet potato|86|1.6|20|0.1|Fruit and veg
banana|Banana|89|1.1|23|0.3|Fruit and veg|110|banana
apple|Apple|52|0.3|13|0.2|Fruit and veg|140|apple
orange|Orange|47|0.9|11|0.1|Fruit and veg|150|orange
berry|Mixed berries, frozen|45|1|9|0.3|Fruit and veg
grape|Grapes|67|0.6|17|0.2|Fruit and veg
spin|Spinach|23|2.9|1.5|0.4|Fruit and veg
tom|Tomatoes|18|0.9|3.5|0.2|Fruit and veg
pep|Peppers|28|1|5|0.3|Fruit and veg
broc|Broccoli|34|3|4|0.4|Fruit and veg
carrot|Carrots|41|0.9|8|0.2|Fruit and veg
cour|Courgette|18|1.5|2|0.3|Fruit and veg
lett|Lettuce|15|1.3|1.7|0.2|Fruit and veg
cuc|Cucumber|15|0.7|2.5|0.1|Fruit and veg
gbean|Green beans|31|1.8|5|0.2|Fruit and veg
avo|Avocado|160|2|2|15|Fruit and veg
peas|Peas, frozen|75|5.5|10|0.9|Freezer
corn|Sweetcorn|85|2.9|16|1.3|Cupboard
beans|Baked beans|80|4.7|13|0.3|Cupboard
kidney|Kidney beans, drained|105|7.5|15|0.6|Cupboard
bbean|Black beans, drained|115|8|15|0.6|Cupboard
chick|Chickpeas, drained|125|7|17|2.5|Cupboard
lentil|Red lentils, dry|345|24|56|1.5|Cupboard
ctom|Chopped tomatoes, tinned|24|1.2|4|0.2|Cupboard
pass|Passata|32|1.4|5.5|0.2|Cupboard
whey|Whey protein powder|390|78|6|6|Cupboard|30|scoop
pbar|Protein bar|360|33|33|12|Cupboard|60|bar
pb|Peanut butter|600|26|13|50|Cupboard
honey|Honey|320|0.4|80|0|Cupboard
seeds|Pumpkin seeds|570|28|13|46|Cupboard
nuts|Almonds|610|21|7|53|Cupboard
crack|Rye crispbread|335|9|66|1.5|Cupboard|10|cracker
voil|Vegetable oil|900|0|0|100|Cupboard
oil|Olive oil|880|0|0|100|Cupboard
soy|Soy sauce|60|8|6|0|Cupboard
chsauce|Sweet chilli sauce|220|0.5|53|0.3|Cupboard
salsa|Tomato salsa, no onion pieces|35|1.2|6|0.3|Cupboard
caesar|Light Caesar dressing|180|2|11|14|Cupboard
paste|Tikka curry paste|210|3.5|13|15|Cupboard
onp|Onion powder|340|10|79|1|Cupboard
mayo|Light mayonnaise|270|0.7|8|26|Cupboard
ketch|Ketchup|100|1.2|23|0.1|Cupboard
choc|Milk chocolate|535|7.5|57|30|Treats
crisps|Crisps|525|6|51|32|Treats|25|bag
beer|Lager|42|0.4|3|0|Treats|568|pint
pizza|Pepperoni pizza|265|11.5|31|10.5|Treats
chips|Chip shop chips|240|3.2|31|11|Treats
burger|Takeaway cheeseburger|255|13|26|11|Treats
icec|Ice cream|205|3.5|24|11|Treats
cola|Cola|42|0|10.6|0|Treats|330|can
diet|Diet fizzy drink|1|0|0|0|Treats|330|can
tea|Tea with milk|7|0.5|0.6|0.3|Drinks|300|mug
coffee|Coffee with milk|9|0.6|0.8|0.4|Drinks|300|mug
latte|Latte|52|3.2|4.6|2.2|Drinks|350|cup
juice|Orange juice|45|0.7|10|0.1|Drinks|200|glass
wine|Wine|83|0.1|2.6|0|Treats|175|glass
cereal|Cornflakes|378|7|84|0.9|Cupboard
weeta|Wheat biscuits|362|12|69|2|Cupboard|19|biscuit
mash|Mashed potato|105|2|15.5|4|Fruit and veg
crump|Crumpet|195|6.5|39|0.8|Bakery|55|crumpet
dig|Digestive biscuit|485|7|63|22|Treats|15|biscuit
sroll|Sausage roll|330|9|25|21.5|Treats|100|sausage roll
kebab|Doner kebab in pitta|235|13|19|12|Treats
takecurry|Takeaway chicken curry|160|11|6|10|Treats
bfish|Battered fish|240|15|14|14|Treats|225|fish
nugget|Chicken nuggets|265|15|18|15|Treats|18|nugget
ffing|Fish fingers|215|13|20|9|Freezer|28|fish finger
lamb|Lamb, roasted|240|27|0|14|Meat and fish
hummus|Hummus|300|7|11|25|Fridge
jam|Jam|250|0.4|62|0|Cupboard
soup|Tomato soup|55|0.9|7|2.7|Cupboard
donut|Doughnut|400|6|48|20|Treats|60|doughnut
croiss|Croissant|410|8|45|22|Bakery|55|croissant
straw|Strawberries|32|0.7|7|0.3|Fruit and veg
pear|Pear|57|0.4|14|0.1|Fruit and veg|150|pear
gravy|Gravy|30|0.6|4.5|1|Cupboard
yorkie|Yorkshire pudding|290|9|36|12|Freezer|20|pudding
cust|Custard|100|3|16|2.9|Fridge`.split('\n').forEach(l=>{const[i,n,k,p,c,f,a,u,un]=l.split('|');F[i]={i,n,k:+k,p:+p,c:+c,f:+f,a,u:+u||0,un}});
const R=[
['b1','breakfast','Berry overnight oats','oats 80,yog 200,milk 150,whey 30,berry 100,honey 10',5,'Stir everything except the berries together in a tub.|Top with the berries and leave in the fridge overnight.|Eat it cold, or give it 90 seconds in the microwave.'],
['b2','breakfast','Bacon and egg muffin','muffin 65,egg 110,bacon 90,tom 80,spin 40',12,'Grill the bacon for 6 to 8 minutes, turning once.|Fry the eggs in a non-stick pan. Wilt the spinach beside them.|Toast the muffin and stack it all up with the tomato.'],
['b3','breakfast','Scrambled eggs and smoked salmon','egg 165,bread 80,smsal 70,butter 5',10,'Beat the eggs and cook them low and slow in the butter.|Take them off the heat while they still look slightly wet.|Pile onto toast with the salmon and black pepper.'],
['b4','breakfast','Banana protein porridge','oats 70,milk 300,whey 30,banana 110,pb 15',8,'Simmer the oats and milk for 5 minutes, stirring.|Take off the heat, wait a minute, then stir in the protein powder.|Top with sliced banana and the peanut butter.'],
['b5','breakfast','Crunchy yoghurt bowl','yog 300,granola 50,berry 120,seeds 10,whey 15',3,'Mix the protein powder into the yoghurt.|Top with berries, granola and seeds.'],
['l1','lunch','Chicken burrito bowl','chicken 180,rice 200,bbean 100,corn 60,salsa 60,ched 20,lett 50',15,'Season the chicken with smoked paprika, cumin and garlic powder, then warm it through.|Heat the rice and beans.|Build the bowl and finish with salsa and cheese.'],
['l2','lunch','Chicken Caesar wraps','wrap 124,chicken 160,lett 60,caesar 30,parm 10',8,'Slice the chicken and toss with the lettuce, dressing and parmesan.|Fill the wraps and fold the ends in.|Toast them seam side down in a dry pan for 2 minutes.'],
['l3','lunch','Loaded jacket potato','potato 380,beans 200,ched 30,cott 150,lett 50',12,'Prick the potato and microwave for 10 to 12 minutes, turning halfway.|Warm the beans.|Split, fill, and add the cheese. Cottage cheese and salad on the side.'],
['l4','lunch','Turkey pasta pot','pasta 75,turkey 160,pass 160,spin 50,mozz 40',18,'Brown the turkey with garlic, oregano and a pinch of chilli.|Add the passata and simmer while the pasta cooks.|Stir in the spinach and pasta. Top with mozzarella.'],
['l5','lunch','Tomato lentil soup and ham sandwich','lentil 60,pass 200,carrot 80,bread 80,ham 90,onp 2',25,'Simmer the lentils, grated carrot, passata, onion powder and 400 ml stock for 20 minutes.|Blend until smooth.|Serve with the ham sandwich.'],
['l6','lunch','Sweet chilli prawn noodles','prawn 200,noodle 75,pep 80,cuc 80,chsauce 25,soy 10',10,'Cook the noodles, then rinse them under cold water.|Slice the pepper and cucumber thinly.|Toss everything with the sauces. Good hot or cold.'],
['d1','dinner','Proper beef chilli','beef 180,kidney 100,ctom 200,pep 80,rice 200,yog 40,onp 3',35,'Brown the mince hard until it catches on the pan.|Add chilli powder, cumin, smoked paprika, garlic and onion powder.|Add tomatoes, pepper and beans. Simmer for 25 minutes.|Serve on rice with a spoon of yoghurt.'],
['d2','dinner','One-tray chicken and potatoes','thigh 230,potato 320,pep 120,cour 100,oil 8',45,'Heat the oven to 200C, or 180C fan.|Toss everything with the oil, garlic, paprika and salt on one tray.|Roast for 40 minutes, until the chicken is cooked through.'],
['d3','dinner','Crispy salmon, potatoes and greens','salmon 150,potato 300,broc 150,gbean 80,butter 5',25,'Boil the potatoes for 15 minutes.|Cook the salmon skin side down for 5 minutes, flip, then 2 more.|Steam the greens. Finish with butter and lemon.'],
['d4','dinner','Chicken tikka curry','chicken 200,paste 35,yog 80,ctom 200,spin 60,rice 190,onp 3',25,'Fry the curry paste for a minute, then add the tomatoes and onion powder.|Simmer for 10 minutes and add the chicken.|Off the heat, stir in the yoghurt and spinach. Serve with rice.'],
['d5','dinner','Steak and oven chips','steak 225,potato 320,oil 8,peas 100,tom 80',40,'Cut the potatoes into chips, toss in the oil and bake at 220C, 200C fan, for 35 minutes.|Get a pan very hot. Cook the steak 2 to 3 minutes each side.|Rest it for 5 minutes, then slice.'],
['d6','dinner','Turkey burger and wedges','turkey 190,bun 60,ched 25,potato 280,oil 6,lett 30,tom 60',35,'Bake the wedges in the oil at 220C, 200C fan, for 30 minutes.|Shape the turkey into a patty with garlic and paprika. Fry for 5 minutes each side until cooked through.|Melt the cheese on top and stack it up.'],
['d7','dinner','Spaghetti bolognese','beef 170,pass 220,carrot 60,pasta 90,parm 10,onp 3',35,'Brown the mince, then add grated carrot, garlic and onion powder.|Add the passata and oregano. Simmer for 25 minutes.|Toss with the pasta and a splash of its water. Parmesan on top.'],
['d8','dinner','Sticky pork stir-fry','pork 210,noodle 80,pep 80,broc 100,carrot 50,soy 15,honey 10,oil 6',15,'Slice the pork thinly and fry it hard in the oil until cooked through.|Add the veg for 3 minutes.|Add noodles, soy, honey, ginger and garlic. Toss until glossy.'],
['s1','snack','Banana protein shake','whey 30,milk 250,banana 110',2,'Blend it, or shake the protein and milk and eat the banana.|Add 5 g of creatine if you have not had it today.'],
['s2','snack','Yoghurt and berries','yog 250,berry 100,honey 8',2,'Bowl, spoon, done.'],
['s3','snack','Apple and peanut butter','apple 140,pb 25,yog 100',2,'Slice the apple and dip it.'],
['s4','snack','Cottage cheese crispbreads','crack 30,cott 200,tom 80',4,'Spread, slice, black pepper.'],
['s5','snack','Boiled eggs and an orange','egg 110,orange 150',10,'Boil the eggs for 8 minutes, then cool under the tap.'],
['s6','snack','Protein bar and an apple','pbar 60,apple 140',0,'Keep one in the car or your bag.'],
['e1','breakfast','Banana overnight oats','oats 70,yog 250,milk 120,banana 110',5,'Stir the oats, yoghurt and milk together in a tub and leave it in the fridge overnight.|Slice the banana on top in the morning.'],
['e2','breakfast','Scrambled eggs on toast','egg 165,bread 80,milk 30,voil 3',8,'Beat the eggs with the milk.|Cook them slowly in the oil, stirring, until they are just set.|Pile onto the toast with black pepper.'],
['f1','lunch','Lentil soup and cheese on toast','lentil 75,carrot 100,ctom 200,onp 2,bread 80,ched 30',30,'Simmer the lentils, grated carrot, tomatoes, onion powder and 400 ml of stock for 25 minutes.|Blend it until smooth.|Grill the cheese on the toast and dunk it.'],
['f2','lunch','Jacket potato, beans and cheese','potato 380,beans 205,ched 30',12,'Prick the potato and microwave it for 10 to 12 minutes, turning it halfway.|Warm the beans.|Split the potato, pile on the beans and top with the cheese.'],
['f3','lunch','Egg fried rice','rice 250,egg 165,peas 100,carrot 50,soy 10,voil 6',12,'Fry the grated carrot and peas in the oil for 3 minutes.|Add cold cooked rice and fry until it is steaming hot all the way through.|Push it to one side, scramble the eggs in the gap, then mix in the soy sauce.'],
['g1','dinner','Chicken thigh tray bake','thigh 180,potato 320,carrot 120,broc 90,voil 6',45,'Heat the oven to 200C, or 180C fan.|Toss the chicken, chopped potatoes and carrots with the oil, garlic powder and paprika on one tray.|Roast for 40 minutes, until the chicken is cooked through. Add the broccoli for the last 15.'],
['g2','dinner','Big batch chilli','beef 50,lentil 60,kidney 120,ctom 200,carrot 60,rice 200,onp 3',40,'Brown the mince, then add chilli powder, paprika, garlic and onion powder.|Add the lentils, grated carrot, tomatoes, beans and a mug of water.|Simmer for 30 minutes, until the lentils are soft. Serve on the rice.'],
['g3','dinner','Lentil and beef bolognese','beef 50,lentil 65,ctom 200,carrot 80,pasta 85,ched 15,onp 3',40,'Brown the mince, then add the grated carrot, garlic and onion powder.|Add the lentils, tomatoes, dried herbs and a mug of water. Simmer for 30 minutes.|Toss with the pasta and top with the cheese.'],
['g4','dinner','Chicken and lentil curry','thigh 140,lentil 45,ctom 200,paste 25,yog 60,peas 80,rice 200,onp 3',35,'Chop the chicken and brown it, then stir in the curry paste and onion powder for a minute.|Add the lentils, tomatoes and a mug of water. Simmer for 25 minutes, until the chicken is cooked through.|Add the peas for the last 3 minutes. Take it off the heat, stir in the yoghurt and serve on the rice.'],
['g5','dinner','Turkey pasta bake','turkey 110,pasta 80,ctom 200,peas 80,ched 25,onp 3',35,'Brown the turkey with garlic, onion powder and dried herbs until cooked through.|Add the tomatoes and peas and simmer while the pasta cooks.|Mix it together in a dish, top with the cheese and bake at 200C, or 180C fan, for 15 minutes.'],
['h1','snack','Yoghurt and banana','yog 300,banana 110',2,'Slice the banana over the yoghurt.'],
['h2','snack','Boiled eggs and an apple','egg 110,apple 140',10,'Boil the eggs for 8 minutes, then cool them under the tap.'],
['h3','snack','Peanut butter toast and milk','bread 40,pb 20,milk 200',3,'Toast, spread, and pour a glass of milk.']
].map(([id,m,n,ing,min,how])=>({id,m,n,min,how:how.split('|'),ing:ing.split(',').map(x=>{const[i,g]=x.split(' ');return[i,+g]})}));
