// name, equipment, rep range, cue, common fix
const EX={};`gsq|Goblet squat|gym|8-12|Hold one dumbbell at your chest. Sit down between your knees, then stand up tall.|Heels lifting? Put small plates under them.
legp|Leg press|gym|10-15|Feet shoulder width. Lower until your knees are at about 90 degrees, then press.|Keep your lower back on the pad.
rdl|Dumbbell Romanian deadlift|gym|8-12|Soft knees. Push your hips back, slide the weights down your thighs, then stand.|Stop when your back wants to round.
lcurl|Leg curl machine|gym|10-15|Pull your heels in, pause, and let them out slowly.|Take 3 seconds on the way back.
press|Dumbbell bench press|gym|8-12|Shoulder blades back. Lower to your chest, press up and slightly in.|Elbows at about 45 degrees, not straight out.
incl|Incline chest press machine|gym|8-12|Chest up, press without shrugging.|Adjust the seat so the handles meet mid chest.
ohp|Seated shoulder press|gym|8-12|Ribs down. Press overhead and lower to ear height.|If your back arches, go lighter.
pull|Lat pulldown|gym|8-12|Pull your elbows to your back pockets. Bar to upper chest.|Do not lean back to cheat it down.
row|Seated cable row|gym|8-12|Sit tall and pull to your belly button. Squeeze for a second.|Let your shoulders move, not your lower back.
frow|Chest-supported row|gym|8-12|Chest on the pad. Pull your elbows back past your ribs.|No jerking off the pad.
curl|Dumbbell curl|gym|10-15|Elbows still. Curl up, lower slowly.|Swinging means it is too heavy.
tri|Rope triceps pushdown|gym|10-15|Elbows pinned to your sides. Push down, split the rope.|Keep your shoulders down.
fpull|Face pull|gym|12-15|Pull the rope towards your eyes, elbows high.|Light and slow is the point.
carry|Farmer carry|gym|30-45 sec|Heavy dumbbells, tall posture, steady walk.|Short, controlled steps.
bike|Bike, steady|gym|15-20 min|Easy enough to hold a conversation.|Seat at hip height.
box|Sit to stand|home|10-15|Sit back to a sturdy chair, touch it, then stand up without using your hands.|Too easy? Hold a loaded backpack.
split|Supported split squat|home|8-12|Hold a wall. Drop your back knee towards the floor, then push up. Each side.|Knees sore? Do a smaller range.
bridge|Glute bridge|home|12-20|On your back, feet flat. Drive your hips up and squeeze for 2 seconds.|Push through your heels.
hinge|Backpack Romanian deadlift|home|12-15|Loaded backpack in both hands. Hips back, flat back, stand up.|Fill it with books or water bottles.
push|Incline push-up|home|6-15|Hands on a worktop or sofa arm. Body straight, chest to the edge.|Lower the surface as you get stronger.
pike|Backpack shoulder press|home|8-15|Press the bag overhead from your shoulders.|Squeeze your glutes to stop your back arching.
brow|Backpack row|home|10-15|Lean forward, flat back. Pull the bag to your belly.|Pause at the top.
bcurl|Backpack curl|home|10-15|Hold the bag by its top handle and curl.|Keep your elbows still.
dip|Close-hands incline push-up|home|6-12|Hands just inside shoulder width on a worktop. Elbows close.|Higher surface if your wrists ache.
sup|Superman hold|home|20-30 sec|Face down. Lift your chest and legs slightly and hold.|Look at the floor, not forward.
bcarry|Shopping bag carry|home|30-45 sec|A heavy bag in each hand. Stand tall and walk.|Do not let the bags swing.
march|Marching on the spot|home|10-15 min|Knees up, arms moving, steady pace.|Put a playlist on.
dead|Dead bug|both|8-12|On your back. Lower the opposite arm and leg, then switch. Each side.|Keep your lower back pressed down.
plank|Plank|both|20-45 sec|Elbows under your shoulders, body in one line.|Drop to your knees if your hips sag.
calf|Standing calf raise|both|12-20|Up on your toes, pause, down slowly.|Hold a wall for balance.
stretch|Hip and chest stretch|both|5 min|Kneeling hip stretch, then hands behind your back and open your chest.|Breathe out slowly.`.split('\n').forEach(l=>{const[i,n,w,r,cue,fix]=l.split('|');EX[i]={i,n,w,r,cue,fix}});
const SES=[
{id:'A',n:'Full body: squat and press',gym:'gsq 3,press 3,row 3,lcurl 2,dead 2,carry 2',home:'box 3,push 3,brow 3,bridge 3,dead 2,bcarry 2'},
{id:'B',n:'Full body: hinge and pull',gym:'rdl 3,pull 3,ohp 3,legp 2,plank 2,curl 2',home:'hinge 3,brow 3,pike 3,split 2,plank 2,bcurl 2'},
{id:'C',n:'Full body: strong all over',gym:'legp 3,incl 3,frow 3,rdl 2,tri 2,calf 2',home:'split 3,push 3,brow 3,hinge 2,dip 2,calf 2'},
{id:'D',n:'Upper body',gym:'press 3,pull 3,ohp 2,row 2,curl 3,tri 3,fpull 2',home:'push 3,brow 3,pike 3,dip 2,bcurl 3,sup 2'},
{id:'E',n:'Easy fitness and core',gym:'bike 1,dead 3,plank 3,calf 2,stretch 1',home:'march 1,dead 3,plank 3,calf 2,stretch 1'},
// phase 2: upper and lower twice a week, so every muscle gets trained twice
{id:'U1',n:'Upper body: press focus',gym:'press 4,row 4,ohp 3,pull 3,tri 3,curl 2',home:'push 4,brow 4,pike 3,sup 2,dip 3,bcurl 3'},
{id:'L1',n:'Lower body: squat focus',gym:'gsq 4,rdl 3,legp 3,lcurl 3,calf 3,dead 3',home:'split 4,hinge 3,box 3,bridge 3,calf 3,dead 3'},
{id:'U2',n:'Upper body: back focus',gym:'pull 4,incl 4,frow 3,fpull 3,curl 3,tri 2',home:'brow 4,push 4,sup 3,pike 3,bcurl 3,dip 2'},
{id:'L2',n:'Lower body: hinge focus',gym:'rdl 4,legp 4,lcurl 3,gsq 2,calf 3,plank 3',home:'hinge 4,split 3,bridge 4,box 2,calf 3,plank 3'}];
for(const s of SES)for(const w of['gym','home'])s[w]=s[w].split(',').map(x=>{const[i,n]=x.split(' ');return[i,+n]});
