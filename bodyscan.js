'use strict';
// Body scan: finds the outline and joints in a photo, on this device only, and draws the X-ray picture.
const BScan=(()=>{
let seg=null,pose=null,loading=null;const DIR='bodyscan/',N=512;
const load=()=>loading||(loading=(async()=>{const v=await import('./'+DIR+'vision_bundle.mjs'),fs={wasmLoaderPath:DIR+'vision_wasm_internal.js',wasmBinaryPath:DIR+'vision_wasm_internal.wasm'};
seg=await v.ImageSegmenter.createFromOptions(fs,{baseOptions:{modelAssetPath:DIR+'outline.tflite',delegate:'CPU'},runningMode:'IMAGE',outputCategoryMask:false,outputConfidenceMasks:true,canvas:document.createElement('canvas')});// a plain canvas: Safari may refuse to draw on a hidden one
pose=await v.PoseLandmarker.createFromOptions(fs,{baseOptions:{modelAssetPath:DIR+'joints.task',delegate:'CPU'},runningMode:'IMAGE',numPoses:1,canvas:document.createElement('canvas')})})().catch(e=>{loading=null;throw e}));
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c},cx=(c,r)=>c.getContext('2d',r?{willReadFrequently:true}:undefined);
// a square view of the photo; past its edges the last line of pixels is stretched, so plain borders are not mistaken for a body
function square(src,x,y,s){const c=cv(N,N),g=cx(c,1),k=N/s,W=src.width,H=src.height,X=-x*k,Y=-y*k,w=W*k,h=H*k;g.drawImage(src,X,Y,w,h);if(X>0)g.drawImage(src,0,0,1,H,0,Y,X+1,h);if(X+w<N)g.drawImage(src,W-1,0,1,H,X+w-1,Y,N-X-w+1,h);if(Y>0)g.drawImage(c,0,Math.ceil(Y),N,1,0,0,N,Y+1);if(Y+h<N)g.drawImage(c,0,Math.floor(Y+h)-2,N,1,0,Y+h-1,N,N-Y-h+1);return{c,in:[X,Y,X+w,Y+h]}}
function outline(q){const r=seg.segment(q.c),b=r.confidenceMasks[0].getAsFloat32Array(),cl=r.confidenceMasks[4].getAsFloat32Array(),d=new Uint8ClampedArray(N*N),[x0,y0,x1,y1]=q.in;let cloth=0;for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x;if(x>=x0&&x<x1&&y>=y0&&y<y1)d[i]=255*(1-b[i])}
// keep the biggest single shape
const lab=new Int32Array(N*N),st=[];let best=0,bn=0,n=0;for(let i=0;i<N*N;i++){if(d[i]<128||lab[i])continue;n++;let c=0;st.push(i);lab[i]=n;while(st.length){const p=st.pop(),x=p%N;c++;for(const o of[x?p-1:-1,x<N-1?p+1:-1,p-N,p+N])if(o>=0&&o<N*N&&!lab[o]&&d[o]>=128){lab[o]=n;st.push(o)}}if(c>bn){bn=c;best=n}}
r.confidenceMasks.forEach(m=>m.close());if(bn<N*N*.01)return null;let a=N,z=0,l=N,t=0;const near=i=>lab[i]===best||lab[i-1]===best||lab[i+1]===best||lab[i-N]===best||lab[i+N]===best;for(let i=0;i<N*N;i++){if(!near(i)){d[i]=0;continue}if(lab[i]!==best)continue;const x=i%N,y=i/N|0;a=Math.min(a,y);z=Math.max(z,y);l=Math.min(l,x);t=Math.max(t,x);if(cl[i]>.5)cloth++}
return{w:N,h:N,d,box:[l,a,t,z],cloth:cloth/bn}}
const toCanvas=src=>{const W=src.videoWidth||src.naturalWidth||src.width,H=src.videoHeight||src.naturalHeight||src.height,k=Math.min(1,1600/Math.max(W,H)),c=cv(W*k,H*k);cx(c).drawImage(src,0,0,c.width,c.height);return c};
// view: 'front' or 'side'. Returns {err} or the measurements with a cropped photo
function read(src,view){const im=toCanvas(src),W=im.width,H=im.height,M=Math.max(W,H);let q=square(im,(W-M)/2,(H-M)/2,M),o=outline(q);if(!o)return{err:'nobody'};
const k=M/N,b=o.box.map((v,i)=>v*k+(i%2?(H-M)/2:(W-M)/2));if(b[1]<H*.006||b[3]>H*.994)return{err:'cut'};if(b[3]-b[1]<H*.35)return{err:'far'};
const s=Math.max(b[3]-b[1],b[2]-b[0])*1.1,sx=(b[0]+b[2]-s)/2,sy=(b[1]+b[3]-s)/2;q=square(im,sx,sy,s);o=outline(q)||o;
const r=pose.detect(q.c),p=r.landmarks?.[0];if(!p)return{err:'nobody'};const J=p.map(a=>[a.x*N,a.y*N,a.visibility??1]);
const mid=(a,b)=>[(J[a][0]+J[b][0])/2,(J[a][1]+J[b][1])/2],sh=mid(11,12),hp=mid(23,24),ratio=Math.abs(J[11][0]-J[12][0])/Math.max(1,hp[1]-sh[1]);if(hp[1]-sh[1]<N*.12)return{err:'stand'};
if(view==='front'&&ratio<.4)return{err:'notfront'};if(view==='side'&&ratio>.5)return{err:'notside'};
const face=J[0][0]>=(J[7][0]+J[8][0])/2?1:-1,f=view==='front'?Body.front(o):Body.side(o,face);if(f.err)return f;
let fwd=null;if(view==='side'){const e=J[7][2]>=J[8][2]?7:8,c=J[11][2]>=J[12][2]?11:12;if(J[e][2]>.5&&J[c][2]>.5)fwd=(J[e][0]-J[c][0])*face/f.box.H}
// keep a tidy crop: body plus a margin, 1000 high
const[l,t,R,z]=o.box,pad=(z-t)*.05,Hh=z-t+2*pad,Ww=Math.max(R-l+2*pad,Hh*.46),x0=(l+R-Ww)/2,y0=t-pad,K=1000/Hh,ph=cv(Ww*K,1000),g=cx(ph);g.fillStyle='#0a1424';g.fillRect(0,0,ph.width,1000);g.drawImage(im,(x0/N)*s+sx,(y0/N)*s+sy,Ww/N*s,Hh/N*s,0,0,ph.width,1000);
const mk=cv(N,N),mg=cx(mk),id=mg.createImageData(N,N);for(let i=0;i<N*N;i++){id.data[4*i]=id.data[4*i+1]=id.data[4*i+2]=255;id.data[4*i+3]=o.d[i]}mg.putImageData(id,0,0);const mc=cv(ph.width,1000);cx(mc).drawImage(mk,x0,y0,Ww,Hh,0,0,mc.width,1000);
const Y=v=>Math.round((f.box.t+v*f.box.H-y0)*K);
return{f,fwd,cloth:o.cloth,src:ph.toDataURL('image/jpeg',.86),mask:mc.toDataURL('image/png'),geo:{w:ph.width,view,face,J:J.map(a=>[Math.round((a[0]-x0)*K),Math.round((a[1]-y0)*K),+a[2].toFixed(2)]),top:Y(0),bot:Y(1),pit:f.pit?Y(f.pit):null,cr:f.cr?Y(f.cr):null,mid:f.cx?Math.round((f.cx-x0)*K):null}}}
// ---- drawing ----
const lp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
// ---- real anatomy: BodyParts3D, (c) The Database Center for Life Science, CC BY 4.0, rendered as an X-ray film and as muscle ----
const AT={"x":{"front":{"torso":[0,0,237,338,182,191],"thigh":[241,0,88,332,194,565],"shank":[333,0,65,280,215,883],"arm":[402,0,75,218,132,218],"fore":[481,0,63,177,105,414],"head":[548,0,112,155,244,11],"pelvis":[664,0,207,148,197,480],"hand":[0,342,78,116,74,580],"neck":[82,342,62,89,269,119],"foot":[148,342,92,57,181,1138]},"side":{"torso":[0,0,157,338,225,191],"thigh":[161,0,57,332,263,565],"shank":[222,0,52,280,262,883],"arm":[278,0,40,218,264,218],"fore":[322,0,63,177,259,414],"head":[389,0,151,155,215,11],"pelvis":[544,0,108,149,223,479],"hand":[656,0,64,116,305,580],"neck":[724,0,55,89,243,119],"foot":[0,342,152,57,245,1138]}},"m":{"front":{"torso":[0,0,274,502,163,100],"thigh":[278,0,111,470,184,487],"shank":[393,0,106,355,182,841],"fore":[503,0,105,339,76,348],"arm":[612,0,111,256,135,204],"neck":[727,0,151,204,224,103],"pelvis":[0,506,228,203,186,483],"hand":[232,506,65,92,86,582],"foot":[301,506,77,52,189,1143]},"side":{"torso":[0,0,175,502,211,100],"thigh":[179,0,100,470,240,487],"shank":[283,0,159,355,232,841],"fore":[446,0,107,339,256,348],"arm":[557,0,89,256,229,204],"neck":[650,0,120,204,224,103],"pelvis":[774,0,112,202,214,483],"hand":[0,506,34,92,310,582],"foot":[38,506,113,52,258,1143]}}},AJ={"front":{"sh":[190.5,239.2],"el":[156.0,425.1],"wr":[126.8,582.1],"hp":[240.7,581.8],"kn":[248.4,878.1],"an":[251.3,1154.1],"ix":[97.7,657.3],"to":[220.7,1188.3],"ear":[251.7,113.2]},"side":{"sh":[289.7,239.2],"el":[278.9,425.1],"wr":[310.5,582.1],"hp":[284.7,581.8],"kn":[283.7,878.1],"an":[285.1,1154.1],"ix":[332.3,657.3],"to":[385.7,1188.3],"ear":[288.6,113.2]}};
const pic={},sheet=k=>pic[k]||(pic[k]=img(DIR+k+'.webp').catch(e=>{delete pic[k];throw e}));let sheets={};
const anatomy=async()=>{for(const k of['x-front','x-side','m-front','m-side'])sheets[k]=await sheet(k)};
const ds=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),mirror=p=>[600-p[0],p[1]];
// put one part on the canvas so that its two joints A and B land on a and b. wide: scale across the part, flip: the other side of the body
function put(g,kind,view,seg,A,B,a,b,wide,flip){const r=AT[kind][view][seg];if(!r)return;const L=ds(a,b)/(ds(A,B)||1),tm=Math.atan2(B[1]-A[1],B[0]-A[0]),tu=Math.atan2(b[1]-a[1],b[0]-a[0]);g.save();g.translate(a[0],a[1]);g.rotate(tu);g.scale(L,flip?-wide:wide);g.rotate(-tm);g.translate(-A[0],-A[1]);g.drawImage(sheets[kind+'-'+view],r[0],r[1],r[2],r[3],r[4],r[5],r[2],r[3]);g.restore()}
function pts(G){const J=G.J,H=G.bot-G.top,m=(a,b)=>lp(J[a],J[b],.5),sh=m(11,12),hp=m(23,24),chin=G.top+H*.128;return{J,H,sh,hp,chin,u:H/100}}
const rowAt=(m,y)=>{const w=m.width,d=cx(m,1).getImageData(0,Math.round(y),w,1).data;let a=-1,b=0;for(let x=0;x<w;x++)if(d[4*x+3]>128){if(a<0)a=x;b=x}return a<0?null:[a,b]};
// the head follows the outline: as wide and as high as the real one
function headAt(G,m){const H=G.bot-G.top,y=Math.round(G.top+H*.02),n=Math.round(H*.07),d=cx(m,1).getImageData(0,y,G.w,n).data;let a=G.w,b=0;for(let i=0;i<G.w*n;i++)if(d[4*i+3]>128){const x=i%G.w;if(x<a)a=x;if(x>b)b=x}return b>a?[a,b]:null}
function putHead(g,kind,G,m){const r=AT[kind][G.view].head,e=r&&headAt(G,m);if(!e)return;const H=G.bot-G.top,s=Math.min((e[1]-e[0])*.9/r[2],H*.134/r[3]),F=G.view==='side'&&G.face<0;g.save();g.translate((e[0]+e[1])/2,G.top+H*.011);g.scale(F?-s:s,s);g.drawImage(sheets[kind+'-'+G.view],r[0],r[1],r[2],r[3],-r[2]/2,0,r[2],r[3]);g.restore()}
function figure(G,kind,mk){const c=cv(G.w,1000),g=cx(c),{J,H,sh,hp}=pts(G),Q=AJ[G.view];g.imageSmoothingQuality='high';
if(G.view==='front'){const M=p=>[300,p[1]],T=ds(sh,hp)/(Q.hp[1]-Q.sh[1]),W=Math.max(T*.9,Math.min(T*1.35,Math.abs(J[11][0]-J[12][0])/(600-2*Q.sh[0]))),th=Math.atan2(hp[1]-sh[1],hp[0]-sh[0])-Math.PI/2,
on=p=>{const x=(p[0]-300)*W,y=(p[1]-Q.sh[1])*T;return[sh[0]+x*Math.cos(th)-y*Math.sin(th),sh[1]+x*Math.sin(th)+y*Math.cos(th)]},ear=lp(J[7],J[8],.5),hs=ds(ear,sh)/(Q.sh[1]-Q.ear[1]),s=(T+W)/2;
const limbs=[[12,14,16,20,24,26,28,32,0],[11,13,15,19,23,25,27,31,1]].map(([a,e,w,i,h,k,n,t,f])=>{const q=p=>f?mirror(p):p;return{f,sh:on(q(Q.sh)),hp:on(q(Q.hp)),e:J[e],w:J[w],i:J[i],k:J[k],n:J[n],t:J[t]}});
const limb=(l,seg,A,B,a,b)=>{const q=p=>l.f?mirror(p):p;const L=ds(a,b)/ds(A,B),wd=(L+s)/2;// the left side is the right side seen in a mirror, so its picture is flipped across the limb
put(g,kind,'front',seg,A,B,a,b,wd,l.f)};
const neck=()=>put(g,kind,'front','neck',[300,Q.sh[1]],[300,Q.ear[1]],sh,ear,(hs+W)/2),both=(seg,A,B,x,y)=>limbs.forEach(l=>limb(l,seg,Q[A],Q[B],l[x],l[y]));
// hands and feet point where yours do, but keep a sensible length
for(const l of limbs){const end=(a,b,A,B)=>{const d=ds(a,b)||1,L=Math.min(d,ds(A,B)*s*1.2);return lp(a,b,L/d)};l.t=end(l.n,l.t,Q.an,Q.to);const f=lp(l.e,l.w,1+ds(l.w,l.i)/(ds(l.e,l.w)||1));l.i=end(l.w,lp(l.i,f,.5),Q.wr,Q.ix)}
both('foot','an','to','n','t');both('shank','kn','an','k','n');both('thigh','hp','kn','hp','k');
const trunk=seg=>put(g,kind,'front',seg,[300,Q.sh[1]],[300,Q.hp[1]],sh,on([300,Q.hp[1]]),W);
if(kind==='m'){neck();trunk('pelvis');trunk('torso')}else{trunk('pelvis');trunk('torso');neck()}
both('hand','wr','ix','w','i');both('fore','el','wr','e','w');both('arm','sh','el','sh','e');
putHead(g,kind,G,mk)}
else{const F=G.face<0,s=J[11][2]>=J[12][2]?0:1,at=(a,b)=>J[s?b:a],S=at(11,12),h=at(23,24),ear=at(7,8),T=ds(S,h)/ds(Q.sh,Q.hp),hs=ds(ear,S)/ds(Q.ear,Q.sh),p=(seg,A,B,a,b,w)=>put(g,kind,'side',seg,Q[A],Q[B],a,b,w||(ds(a,b)/ds(Q[A],Q[B])+T)/2,F);
// the ankle can be read too high from the side: then stand the leg on the floor, in the middle of the outline
let K=at(25,26),N=at(27,28),O=at(31,32);const low=N[1]<G.bot-H*.075;if(low){const y=G.bot-H*.048,f=(y-h[1])/Math.max(1,N[1]-h[1]),md=(yy,p)=>{const e=rowAt(mk,yy);return e?[(e[0]+e[1])/2,yy]:[p[0],yy]},ky=h[1]+(K[1]-h[1])*f;K=md(ky,K);N=[md(G.bot-H*.1,N)[0],y];O=[N[0]+(F?-1:1)*H*.085,G.bot-H*.012]}
// the far leg, faint, as it is behind the near one
const far=s?[25,27,31]:[26,28,32],leg=(k,n,t)=>{p('foot','an','to',n,t);p('shank','kn','an',k,n);p('thigh','hp','kn',h,k)};if(!low&&ds(J[far[1]],N)>H*.02){g.globalAlpha=.28;leg(...far.map(i=>J[i]));g.globalAlpha=1}leg(K,N,O);
p('pelvis','sh','hp',S,h,T);if(kind==='m')p('neck','sh','ear',S,ear,hs);p('torso','sh','hp',S,h,T);if(kind==='x')p('neck','sh','ear',S,ear,hs);p('hand','wr','ix',at(15,16),at(19,20));p('fore','el','wr',at(13,14),at(15,16));p('arm','sh','el',S,at(13,14));putHead(g,kind,G,mk)}
return c}
// soft copy of a mask, made by shrinking and growing it: works in every browser
const soft=(m,k)=>{const a=cv(m.width/k,m.height/k);const q=cx(a);q.imageSmoothingQuality='high';q.drawImage(m,0,0,a.width,a.height);const b=cv(m.width,m.height),g=cx(b);g.imageSmoothingQuality='high';g.drawImage(a,0,0,b.width,b.height);return b};
const clip=(c,m,op='destination-in')=>{const g=cx(c);g.globalAlpha=1;g.globalCompositeOperation=op;g.drawImage(m,0,0);g.globalCompositeOperation='source-over';return c};
function base(im,m){const W=m.width,H=m.height,c=cv(W,H),g=cx(c,1);g.drawImage(im,0,0,W,H);const d=g.getImageData(0,0,W,H),M=cx(m,1).getImageData(0,0,W,H).data,B=cx(soft(m,26),1).getImageData(0,0,W,H).data,B2=cx(soft(m,7),1).getImageData(0,0,W,H).data;let s=0,n=0;for(let i=0;i<d.data.length;i+=16)if(M[i+3]>200){s+=d.data[i]*.4+d.data[i+1]*.45+d.data[i+2]*.15;n++}const av=n?s/n:128;
for(let i=0;i<d.data.length;i+=4){const a=M[i+3]/255;if(a<.02){d.data[i+3]=0;continue}const L=d.data[i]*.4+d.data[i+1]*.45+d.data[i+2]*.15,rim=Math.max(0,1-B[i+3]/255)*1.5,edge=Math.max(0,1-B2[i+3]/255)*1.5,v=Math.min(1,Math.max(.06,.1+(L-av)/255*.1)+rim*.2+edge*.42);d.data[i]=10+v*v*190;d.data[i+1]=34+v*190;d.data[i+2]=72+Math.min(183,v*225);d.data[i+3]=a*255}g.putImageData(d,0,0);return c}
// where each part sits on the picture
function spots(G){const{J,H,sh,hp,chin,u}=pts(G),o={};if(G.view==='front'){const T=hp[1]-sh[1],W=ds(J[11],J[12]);o.face=[J[0][0],J[0][1]+u*2];o.neck=[sh[0],lp([0,chin],sh,.5)[1]];o.shoulders=[J[12][0],J[12][1]-u*.3];o.chest=[sh[0]+W*.24,sh[1]+T*.24];o.arms=lp(J[11],J[13],.55);o.fore=lp(J[14],J[16],.5);o.belly=[lp(sh,hp,.68)[0],sh[1]+T*.7];o.love=[lp(sh,hp,.72)[0]-W*.5,sh[1]+T*.72];o.hips=[J[23][0]+u*2.2,hp[1]+u*1.5];o.thighs=lp(J[24],J[26],.5);o.calves=lp(J[25],J[27],.38)}
else{const F=G.face,s=J[11][2]>=J[12][2],q=(a,b)=>J[s?a:b],S=q(11,12),h=q(23,24),T=h[1]-S[1];o.posture=q(7,8);o.neck=[lp(q(7,8),S,.6)[0],lp(q(7,8),S,.6)[1]];o.back=[S[0]-F*u*5,S[1]+T*.3];o.chest=[S[0]+F*u*5,S[1]+T*.28];o.belly=[lp(S,h,.7)[0]+F*u*8,S[1]+T*.68];o.hips=[h[0]-F*u*5,h[1]+u];o.thighs=lp(h,q(25,26),.5);o.calves=lp(q(25,26),q(27,28),.35)}return o}
function fatLayer(G,m,bf,st){const c=cv(G.w,1000),g=cx(c),{J,H,sh,hp,u}=pts(G),T=hp[1]-sh[1],s=spots(G),k=Math.max(.15,Math.min(1,(bf-.1)/.28));
// the layer under the skin, thicker with more body fat
g.fillStyle=`rgba(255,172,58,${.45+.45*k})`;g.fillRect(0,0,G.w,1000);clip(c,m);const core=soft(m,20+26*k),e=cv(G.w,1000),eg=cx(e);eg.drawImage(core,0,0);eg.globalCompositeOperation='destination-in';eg.drawImage(core,0,0);clip(c,e,'destination-out');
const heat=(p,rx,ry,a)=>{if(!p)return;g.save();g.translate(...p);g.scale(rx,ry);const q=g.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,`rgba(255,92,58,${.82*a})`);q.addColorStop(.45,`rgba(255,150,64,${.6*a})`);q.addColorStop(.75,`rgba(255,206,96,${.26*a})`);q.addColorStop(1,'rgba(255,206,96,0)');g.fillStyle=q;g.beginPath();g.arc(0,0,1,0,7);g.fill();g.restore()},lev=i=>({main:1,fat:.72,both:.5,build:.14,good:.05}[st[i]]??0)*(.55+.45*k),mr=p=>[2*sh[0]-p[0],p[1]];
if(G.view==='front'){const W=ds(J[11],J[12]);heat(s.belly,W*.62,T*.4,lev('belly'));heat(s.love,W*.26,T*.2,lev('love'));heat([2*lp(sh,hp,.72)[0]-s.love[0],s.love[1]],W*.26,T*.2,lev('love'));for(const x of[-1,1])heat([sh[0]+x*W*.25,sh[1]+T*.28],W*.26,T*.16,lev('chest'));heat(s.face,u*4.5,u*3.6,lev('face')*.8);for(const[a,b]of[[11,13],[12,14]])heat(lp(J[a],J[b],.6),u*4,u*6.5,lev('arms'));for(const[a,b]of[[23,25],[24,26]]){heat(lp(J[a],J[b],.35),u*6.5,u*11,lev('thighs'));heat([J[a][0],J[a][1]],u*6.5,u*5.5,lev('hips'))}}
else{heat(s.belly,u*9,T*.34,lev('belly'));heat(s.chest,u*5.5,T*.17,lev('chest'));heat(s.hips,u*7,u*7,lev('hips'));heat(s.neck,u*4,u*4,lev('neck')*.8);heat(s.thighs,u*6,u*10,lev('thighs'));heat([s.back[0],s.back[1]+T*.35],u*4,T*.16,lev('love')*.8)}
return clip(c,m)}
const muscle=(G,m)=>clip(figure(G,'m',m),m),skeleton=(G,m)=>{const a=figure(G,'x',m),b=cv(G.w,1000),g=cx(b);g.globalCompositeOperation='lighter';g.globalAlpha=1;g.drawImage(a,0,0);g.globalAlpha=.75;g.drawImage(a,0,0);return clip(b,m)};
const img=s=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=()=>no(Error('photo'));i.src=s});
// builds every layer once. st: part id to status, bf: body fat in percent
async function layers(x,rep){const[a,b]=await Promise.all([img(x.src),img(x.mask),anatomy()]),G=x.geo,raw=cv(G.w,1000);cx(raw).drawImage(b,0,0,G.w,1000);const m=soft(raw,3);const st=Object.fromEntries(rep.P.map(p=>[p.id,p.st]));return{G,photo:a,m,base:base(a,m),bone:skeleton(G,m),fat:fatLayer(G,m,rep.bf/100,st),mus:muscle(G,m),spots:spots(G)}}
const MODE={all:{base:1,mus:.55,fat:.6,bone:1},bones:{base:1,bone:1},muscle:{base:1,mus:1,bone:.25},fat:{base:1,fat:.95,bone:.6}};
function paint(c,L,mode,cut=1){const W=L.G.w,g=cx(c);if(c.width!==W||c.height!==1000){c.width=W;c.height=1000}g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle='#050d1c';g.fillRect(0,0,W,1000);{const q=g.createRadialGradient(W/2,430,60,W/2,500,640);q.addColorStop(0,'#14294a');q.addColorStop(1,'#050b18');g.fillStyle=q;g.fillRect(0,0,W,1000)}
if(mode==='photo'||cut<1){g.drawImage(L.photo,0,0,W,1000);if(mode==='photo')return}
g.save();g.beginPath();g.rect(0,0,W,1000*cut);g.clip();if(cut<1){g.fillStyle='#050d1c';g.fillRect(0,0,W,1000)}const Q=MODE[mode]||MODE.all;for(const k of['base','mus','fat','bone'])if(Q[k]){g.globalAlpha=Q[k];g.globalCompositeOperation=k==='bone'?'screen':'source-over';g.drawImage(L[k],0,0)}g.restore();
if(cut<1){const y=1000*cut,q=g.createLinearGradient(0,y-90,0,y);q.addColorStop(0,'rgba(120,220,255,0)');q.addColorStop(1,'rgba(150,232,255,.5)');g.fillStyle=q;g.fillRect(0,y-90,W,90);g.shadowColor='#8fe9ff';g.shadowBlur=22;g.fillStyle='#e8fbff';g.fillRect(0,y-1.5,W,3);g.shadowBlur=0}}
return{load,read,layers,paint,get ready(){return!!pose}}})();
