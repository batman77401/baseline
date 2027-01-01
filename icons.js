'use strict';
// Food pictures, drawn to match the supplement pills: ice blues, a soft shine and a shadow underneath.
const Ico=(()=>{
const N='#1f4b9a',B='#2a5fc0',M='#5a97e6',C='#4fc0e4',L='#a9cdf3',I='#dcebfb',W='#fbfcfe',G='#b9c4d4';
const sh=(r=16)=>`<ellipse cx="28" cy="51" rx="${r}" ry="3" fill="#1c4684" opacity=".28"/>`,hi=(x,y,w,h,t='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(w,h)/2}" fill="#fff" opacity=".45" ${t}/>`,c=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`,p=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,l=(d,s,w=2)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const bowl=(top,f=B)=>top+p('M7 26h42c0 13-8 23-21 23S7 39 7 26z',f)+p('M7 26h42l-.4 4H7.400z','#fff','opacity=".3"')+hi(13,32,4,10,'transform="rotate(-20 15 37)"');
const can=(f,m)=>`<rect x="13" y="9" width="30" height="40" rx="4" fill="${G}"/><rect x="13" y="16" width="30" height="26" fill="${f}"/><ellipse cx="28" cy="10.500" rx="15" ry="3.500" fill="${I}"/>${m}${hi(17,17,4,24)}`;
const jar=(f,m='')=>`<rect x="13" y="15" width="30" height="34" rx="7" fill="${f}"/><rect x="15" y="7" width="26" height="9" rx="3" fill="${N}"/><rect x="13" y="26" width="30" height="13" fill="${W}"/>${m}${hi(17,18,4,28)}`;
const bottle=(f,cap=N)=>`<rect x="23" y="5" width="10" height="7" rx="2" fill="${cap}"/>`+p('M24 12h8v6c0 3 7 4 7 11v16q0 4-4 4H21q-4 0-4-4V29c0-7 7-8 7-11z',f)+`<rect x="17" y="30" width="22" height="11" fill="${W}"/>`+hi(20,25,3.5,21);
const bag=(f,m)=>p('M13 12h30l3 33q0 4-4 4H14q-4 0-4-4z',f)+p('M13 12l3-5h24l3 5z',N)+`<rect x="16" y="22" width="24" height="17" rx="4" fill="${W}"/>${m}`+hi(13,17,3,27,'transform="rotate(4 14 30)"');
const steak=p('M9 30C8 17 20 9 32 11s17 12 15 21-10 15-17 13-6-5-11-6-9-2-10-9z',B)+p('M14 29c0-9 9-14 17-13s12 8 11 15-7 10-11 9-6-5-11-6-6-2-6-5z',M)+c(33,25,4,W)+c(33,25,1.8,G)+hi(17,21,10,3,'transform="rotate(-28 22 22)"');
const X={
oats:bowl(`<ellipse cx="28" cy="25" rx="20" ry="8" fill="${W}"/>`+c(20,23,3.5,B)+c(28,21,3.5,N)+c(35,24,3.5,M)+c(27,26,2.5,C)),
yog:p('M12 14h32l-4 31q-.5 4-4 4H20q-3.500 0-4-4z',W)+p('M14 26h28l-1.500 12h-25z',M)+`<rect x="10" y="9" width="36" height="6" rx="3" fill="${C}"/>`+hi(18,18,4,27,'transform="rotate(-6 20 31)"'),
egg:p('M28 7c9 0 16 14 16 25s-7 17-16 17-16-6-16-17S19 7 28 7z',W)+c(28,33,8.500,C)+c(25.500,30.500,2.500,'#fff')+p('M19 18q3-6 7-7',"none",'stroke="#dfe7f1" stroke-width="3" stroke-linecap="round"'),
muffin:p('M8 24c0-9 9-14 20-14s20 5 20 14z',L)+`<rect x="7" y="24" width="42" height="6" rx="3" fill="${W}"/><rect x="9" y="30" width="38" height="5" rx="2.500" fill="${N}"/>`+p('M8 36h40c0 8-5 12-12 12H20c-7 0-12-4-12-12z',M)+hi(16,14,13,4,'transform="rotate(-14 22 16)"'),
burger:p('M8 25C8 15 17 9 28 9s20 6 20 16z',L)+l('M8 29q5 5 10 0t10 0 10 0 10 0',C,4)+`<rect x="8" y="33" width="40" height="7" rx="3.500" fill="${N}"/>`+p('M9 41h38c0 5-3 8-8 8H17c-5 0-8-3-8-8z',M)+c(20,17,1.300,W)+c(28,14,1.300,W)+c(36,18,1.300,W),
chicken:p('M31 8c10-1 18 8 15 18-2 8-11 12-19 11l-7 6-6-6 6-7C18 20 22 9 31 8z',M)+p('M14 37l6 6-3 2q0 5-4 4-1-2-3-2-2-4 2-5z',W)+hi(28,13,12,4,'transform="rotate(24 34 15)"'),
meat:steak,
mince:`<rect x="7" y="17" width="42" height="31" rx="6" fill="${N}"/><rect x="10" y="20" width="36" height="25" rx="4" fill="${M}"/>`+l('M14 26q4-4 8 0t8 0 8 0 4 0M14 33q4-4 8 0t8 0 8 0 4 0M14 40q4-4 8 0t8 0 8 0 4 0',L,3)+hi(12,21,16,2.5),
bacon:l('M14 12q7 6 2 13t2 13 0 10',B,9)+l('M15 12q7 6 2 13t2 13 0 10',W,2.500)+l('M35 10q7 6 2 13t2 13 0 10',M,9)+l('M36 10q7 6 2 13t2 13 0 10',W,2.500),
fish:p('M5 28c8-13 24-15 34-4l10-9q-2 13 0 26l-10-9C29 43 13 41 5 28z',M)+p('M5 28c8 13 24 15 34 4-10 3-24 3-34-4z',B)+c(15,25.500,2.200,W)+c(15,25.500,1,N)+l('M22 20q5 8 0 15M29 20q4 7 0 14',L,1.800)+hi(18,18.500,13,2.500),
prawn:l('M40 17C31 8 13 13 13 27s13 17 20 13',M,11)+l('M22 15l4 8M15 24l8 3M17 36l7-4',W,2)+p('M31 36l12 2-9 9z',C)+l('M40 15q7-4 8 2',N,1.800)+c(37,16,1.500,N),
milk:p('M15 20l6-9h14l6 9v25q0 4-4 4H19q-4 0-4-4z',W)+`<rect x="20" y="6" width="16" height="6" rx="2" fill="${B}"/><path d="M15 27h26v13H15z" fill="${C}"/>`+hi(19,21,3.500,25),
cheese:p('M6 32L36 12q11 4 13 15v5z',L)+p('M6 32h43v13q0 3-3 3H9q-3 0-3-3z',M)+c(17,40,3.500,B)+c(30,38,2.500,B)+c(40,42,3,B)+c(34,24,2.500,M),
butter:p('M8 27l8-9h32l-6 9z',W)+`<path d="M8 27h34v17H10q-2 0-2-2z" fill="${L}"/>`+p('M42 27l6-9v16l-6 10z',M)+hi(12,31,16,3),
bread:p('M13 24c-7-2-6-14 5-14h20c11 0 12 12 5 14v20q0 5-5 5H18q-5 0-5-5z',M)+p('M17 23c-5-3-3-9 3-9h16c6 0 8 6 3 9v18q0 4-4 4H21q-4 0-4-4z',I)+hi(20,18,12,3),
wrap:`<g transform="rotate(32 28 28)">`+p('M17 14h22v28q0 7-11 7t-11-7z',I)+`<ellipse cx="28" cy="14" rx="11" ry="5" fill="${L}"/>`+c(24,13,3,C)+c(31,13,3,B)+c(28,11,2.500,W)+p('M17 29h22v13q0 7-11 7t-11-7z',M)+hi(20,20,3.500,24)+`</g>`,
potato:p('M12 20C17 9 32 7 41 15s9 23-2 30-24 3-28-6-3-12 1-19z',L)+c(22,23,1.500,M)+c(34,21,1.500,M)+c(29,33,1.500,M)+c(38,32,1.500,M)+c(20,36,1.500,M)+hi(17,15,13,4,'transform="rotate(-28 23 17)"'),
banana:p('M13 9c2 16 10 26 30 29q5 1 5 5-3 6-15 5C17 46 7 31 9 11z',L)+p('M9 11l1-5 4 1-1 4z',N)+l('M12 15c3 14 12 24 29 27',W,2.500)+c(46,42,2.500,N),
apple:p('M28 18c4-5 18-5 18 9 0 11-7 22-13 22-3 0-3-1-5-1s-2 1-5 1c-6 0-13-11-13-22 0-14 14-14 18-9z',M)+l('M28 18q0-6 3-10',N,2.500)+p('M31 12q4-7 11-6-1 8-11 6z',C)+hi(15,22,5,13,'transform="rotate(14 17 28)"'),
orange:c(28,29,20,M)+c(28,29,16.500,I)+['0','60','120'].map(a=>`<path d="M28 13v32" stroke="${M}" stroke-width="2.200" transform="rotate(${a} 28 29)"/>`).join('')+c(28,29,2.500,W)+hi(15,14,9,3,'transform="rotate(-40 19 15)"'),
berry:c(18,34,11,B)+c(37,34,11,N)+c(28,19,11,M)+[[18,34],[37,34],[28,19]].map(([x,y])=>p(`M${x} ${y-5}l1.300 3.400 3.600.2-2.800 2.300 1 3.500-3.100-2-3.100 2 1-3.500-2.800-2.300 3.600-.2z`,I)).join('')+hi(21,12,6,3,'transform="rotate(-35 24 13)"'),
leaf:p('M9 43C5 22 19 8 47 9c2 27-13 41-34 36z',C)+l('M10 47C18 33 28 24 40 16M22 32l-1-9M22 32l9 2M30 25v-8M30 25l8 1',W,2),
tomato:c(28,30,19,M)+p('M28 17l3-6 1 6 7-2-4 6 5 3-8 1-4 5-4-5-8-1 5-3-4-6 7 2z',N)+hi(14,26,4,12,'transform="rotate(10 16 32)"'),
pepper:p('M28 17c5-5 18-3 17 9-1 12-5 23-11 23-3 0-4-2-6-2s-3 2-6 2c-6 0-10-11-11-23-1-12 12-14 17-9z',B)+l('M28 18q-1-7 4-10',C,4)+l('M28 20v22',N,1.800)+hi(15,21,4.500,17,'transform="rotate(-6 17 30)"'),
broc:p('M23 30h10l2 15q0 4-7 4t-7-4z',L)+c(16,24,9,B)+c(40,24,9,B)+c(28,16,11,C)+c(22,28,7,M)+c(34,28,7,M)+hi(22,9,9,3.5,'transform="rotate(-20 26 11)"'),
carrot:p('M17 15c8-5 21 3 20 12L12 48q-5 2-4-4z',M)+p('M30 15l3-10 4 8 9-4-4 9 8 3-10 4z',C)+l('M17 24l6 4M14 33l6 4M27 32l4 4',I,2),
cour:`<g transform="rotate(38 28 28)"><rect x="18" y="8" width="20" height="40" rx="10" fill="${B}"/><rect x="24" y="4" width="8" height="7" rx="2" fill="${C}"/><path d="M25 16v25M32 18v24" stroke="${M}" stroke-width="2" stroke-linecap="round"/>${hi(20.500,15,3,22)}</g>`,
bean:l('M10 41C24 40 38 30 44 11',C,10)+[[17,38],[25,34.500],[32.500,28.500],[38.500,21]].map(([x,y])=>c(x,y,3,W)).join(''),
peas:p('M5 34C18 46 40 41 50 17c-8 2-38 4-45 17z',B)+c(16,32,5,C)+c(26,30,5.500,C)+c(36,25,5,C)+hi(23,26,4,2.500),
corn:p('M28 5c8 5 10 16 8 31H20C18 21 20 10 28 5z',I)+[14,20,26,32].map(y=>[23,28,33].map(x=>c(x,y,1.800,C)).join('')).join('')+p('M28 50C15 47 11 34 14 22c8 5 13 15 14 28z',M)+p('M28 50c13-3 17-16 14-28-8 5-13 15-14 28z',B),
rice:bowl(p('M9 27C10 15 18 9 28 9s18 6 19 18z',W)+[[20,19],[27,14],[34,19],[25,22],[39,24],[32,24],[16,25]].map(([x,y],i)=>`<rect x="${x-2.5}" y="${y-1}" width="5" height="2" rx="1" fill="${G}" transform="rotate(${i*47} ${x} ${y})"/>`).join(''),M),
pasta:bowl(l('M12 25q4-12 10-4t8-3 8 2 7 5M16 20q6-9 13-3t12 1M15 27q7-8 14-3t13 1',I,3.500)+c(28,15,4.500,B)+c(36,18,3.500,N),B),
noodle:bowl(l('M12 26q3-10 8-2t8-2 8 2 8 0M14 21q6-7 12-1t15 0',W,3)+l('M33 22L45 4M38 23L50 7',N,2.200),C),
curry:bowl(`<ellipse cx="28" cy="25" rx="20" ry="8" fill="${M}"/>`+c(20,24,4,W)+c(30,22,4.500,I)+c(37,26,3.500,W)+p('M24 28q5-4 9 0-4 3-9 0z',C),N),
chilli:bowl(`<ellipse cx="28" cy="25" rx="20" ry="8" fill="${N}"/>`+[[17,24],[24,21],[33,22],[39,25],[22,28],[31,28]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y}" rx="3.300" ry="2.200" fill="${i%2?C:M}"/>`).join('')+c(28,24,3.500,W),M),
soup:bowl(`<ellipse cx="28" cy="25" rx="20" ry="8" fill="${C}"/>`+l('M19 25q4-4 9 0t9 0',W,2.500)+l('M20 12q-3-3 0-6M28 12q-3-3 0-6M36 12q-3-3 0-6',L,2),B),
tray:`<rect x="5" y="16" width="46" height="32" rx="7" fill="${N}"/><rect x="9" y="20" width="38" height="24" rx="4" fill="${B}"/>`+p('M15 30c0-7 9-9 13-4s-1 13-7 12-6-4-6-8z',L)+c(35,26,4,W)+c(41,34,4,W)+c(33,37,4,C)+hi(12,22,12,2.5),
shaker:p('M15 17h26l-3 28q-.5 4-4 4H22q-3.500 0-4-4z',M)+p('M17 31h22l-1.500 14q-.5 4-4 4H22q-3.500 0-4-4z',B)+`<rect x="13" y="11" width="30" height="7" rx="3" fill="${N}"/><rect x="22" y="5" width="12" height="7" rx="3" fill="${C}"/>`+hi(19,20,3.500,25,'transform="rotate(-5 21 32)"'),
can:can(B,c(28,29,6.500,W)+c(28,29,3,C)),tin:can(C,c(28,29,6.500,W)+c(28,29,3,B)),jar:jar(M,l('M20 32.500h16',B,2.500)),honey:jar(L,l('M20 32.500h16',C,2.500)),bottle:bottle(C),sauce:bottle(B,C),
bag:bag(M,l('M21 28h14M21 33h9',B,2.500)),sack:bag(C,l('M21 28h14M21 33h9',N,2.500)),
bar:`<g transform="rotate(-24 28 28)"><rect x="5" y="19" width="46" height="19" rx="4" fill="${B}"/><path d="M33 19h14q4 0 4 4v11q0 4-4 4H33l-3-5 3-5-3-4z" fill="${L}"/>${hi(9,22,18,3)}</g>`,
crack:`<rect x="9" y="11" width="38" height="36" rx="5" fill="${L}"/>`+[19,28,37].flatMap(y=>[18,28,38].map(x=>c(x,y+.5,1.800,M))).join('')+hi(13,13.500,18,2.500)
};
const MAP={pot:'yog',e1:'oats',e2:'egg',f1:'soup',f2:'potato',f3:'rice',g1:'tray',g2:'chilli',g3:'pasta',g4:'curry',g5:'pasta',h1:'yog',h2:'egg',h3:'bread',voil:'bottle',b1:'oats',b2:'muffin',b3:'egg',b4:'oats',b5:'yog',l1:'rice',l2:'wrap',l3:'potato',l4:'pasta',l5:'soup',l6:'noodle',d1:'chilli',d2:'tray',d3:'fish',d4:'curry',d5:'meat',d6:'burger',d7:'pasta',d8:'noodle',s1:'shaker',s2:'yog',s3:'apple',s4:'crack',s5:'egg',s6:'bar',shake:'shaker',
thigh:'chicken',turkey:'mince',beef:'mince',steak:'meat',pork:'meat',ham:'bacon',salmon:'fish',smsal:'fish',cod:'fish',cott:'yog',ched:'cheese',mozz:'cheese',parm:'cheese',spin:'leaf',lett:'leaf',tom:'tomato',pep:'pepper',cuc:'cour',gbean:'bean',bun:'burger',granola:'bag',oats2:'bag',noodle2:'sack',beans:'tin',kidney:'can',bbean:'can',lentil:'sack',ctom:'tin',pass:'jar',whey:'shaker',pbar:'bar',pb:'jar',seeds:'sack',oil:'bottle',soy:'sauce',chsauce:'sauce',salsa:'jar',caesar:'sauce',paste:'jar',onp:'honey'};
return i=>`<svg viewBox="0 0 56 56" aria-hidden="true">${sh()}${X[MAP[i]||i]||X.bag}</svg>`})();
