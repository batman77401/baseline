'use strict';
// Keeps phone and computer the same through a private GitHub repo, and reads what the iPhone Shortcut sends.
// The first half is plain data work with no page code, so it can be tested on its own.
const Sync=(()=>{
const LIST={w:['d'],walks:['id'],ses:['id'],foods:['id'],scans:['id']};
// every saved thing gets its own address, so two devices can change different things and both survive
function flat(S){const o={};if(S.p)o.p=S.p;for(const k in S.d)for(const f in S.d[k])if(S.d[k][f]!==undefined)o[`d|${k}|${f}`]=S.d[k][f];for(const l in LIST)for(const x of S[l]||[])o[`${l}|${x[LIST[l][0]]}`]=x;return o}
function build(o,m){const S={v:1,p:null,d:{},w:[],walks:[],ses:[],foods:[],scans:[],m};for(const a in o){const[t,k,f]=a.split('|');if(t==='p')S.p=o[a];else if(t==='d')(S.d[k]=S.d[k]||{})[f]=o[a];else if(LIST[t])S[t].push(o[a])}for(const l in LIST)S[l].sort((a,b)=>{const q=LIST[l][0];return a[q]<b[q]?-1:1});return S}
// note the time of anything added, changed or removed since last look
function stamp(S,old,t=Date.now()){const n=flat(S),m=S.m=S.m||{},txt={};let ch=false;for(const a in n){txt[a]=JSON.stringify(n[a]);if(txt[a]!==old[a]){m[a]=t;ch=true}}for(const a in old)if(!(a in n)){m[a]=t;ch=true}return{txt,ch}}
// newest change wins, item by item. A removal is a stamp with nothing behind it.
function merge(A,B){const a=flat(A),b=flat(B),ma=A.m||{},mb=B.m||{},o={},m={};for(const k of new Set([...Object.keys(a),...Object.keys(b),...Object.keys(ma),...Object.keys(mb)])){const ta=ma[k]??(k in a?1:0),tb=mb[k]??(k in b?1:0),src=tb>ta?b:a;m[k]=Math.max(ta,tb);if(k in src)o[k]=src[k]}return build(o,m)}
// ---- what the Shortcut sends: "name=value" blocks, where a value can run over many lines ----
const MON='jan feb mar apr may jun jul aug sep oct nov dec'.split(' '),z2=n=>String(n).padStart(2,'0');
function when(s){s=String(s).toLowerCase();let y,mo,d,r;if(r=s.match(/(\d{4})-(\d\d)-(\d\d)/))[,y,mo,d]=r;else if(r=s.match(/(\d{1,2})(?:st|nd|rd|th)?\s+([a-z]{3})[a-z]*\.?,?\s+(\d{4})/)){y=r[3];d=r[1];mo=MON.indexOf(r[2])+1}else if(r=s.match(/([a-z]{3})[a-z]*\.?\s+(\d{1,2}),?\s+(\d{4})/)){y=r[3];d=r[2];mo=MON.indexOf(r[1])+1}else if(r=s.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/))[,d,mo,y]=r;else return null;if(!(+mo>0))return null;
const t=s.slice(r.index+r[0].length).match(/(\d{1,2})[:.](\d\d)(?:[:.]\d\d)?\s*([ap])?/);let h=t?+t[1]:0;if(t?.[3])h=h%12+(t[3]==='p'?12:0);return{k:`${y}-${z2(mo)}-${z2(d)}`,m:h*60+(t?+t[2]:0)}}
const day0=k=>Math.round(Date.UTC(...k.split('-').map((x,i)=>i===1?x-1:+x))/864e5),abs=w=>day0(w.k)*1440+w.m,num=(s,lo,hi)=>{const r=String(s||'').replace(/(\d),(?=\d{3}(\D|$))/g,'$1').match(/\d+(\.\d+)?/);const v=r?+r[0]:NaN;return v>=lo&&v<=hi?v:null};
function parse(text,sent){const o={},re=/^\s*(date|steps|distance|restingdate|resting|hrvdate|hrv|sleep|start|end)\s*=/gim,t=String(text).replace(/[\u202f\u00a0]/g,' '),hit=[...t.matchAll(re)];hit.forEach((h,i)=>o[h[1].toLowerCase()]=t.slice(h.index+h[0].length,hit[i+1]?.index).trim());const now=when(o.date||'')||when(sent);if(!now)return null;const out={};
const st=num(o.steps,1,2e5);if(st)out.steps=Math.round(st);let km=num(o.distance,.01,200);
// Health shows miles or km depending on the phone, and the number comes with no unit. Step length tells them apart.
if(km&&st){if(km/st*1000<.52)km*=1.609344;out.km=Math.round(km*100)/100}
const ln=s=>(s||'').split('\n').map(x=>x.trim()).filter(Boolean);
// several days can arrive at once, so only a value dated today counts as today's
const day=(v,d)=>{const a=ln(v),b=ln(d);if(!b.length)return a.length===1?a[0]:'';if(a.length!==b.length)return'';const i=b.findIndex(x=>when(x)?.k===now.k);return i<0?'':a[i]};
const r=num(day(o.resting,o.restingdate),25,150),h=num(day(o.hrv,o.hrvdate),3,300);if(r)out.rhr=Math.round(r);if(h)out.hrv=Math.round(h);
const a=ln(o.start).map(when),b=ln(o.end).map(when),v=ln(o.sleep);if(a.length&&a.length===b.length){let seg=a.map((x,i)=>x&&b[i]?{s:abs(x),e:abs(b[i]),v:v.length===a.length?v[i].toLowerCase():''}:null).filter(x=>x&&x.e>x.s&&x.e-x.s<1440).sort((x,y)=>x.s-y.s);
const asleep=seg.filter(x=>!/awake|in ?bed/.test(x.v)),bl=[];for(const x of asleep){const l=bl.at(-1);if(l&&x.s-l.e<=90){l.n+=Math.max(0,x.e-Math.max(x.s,l.c));l.c=l.e=Math.max(l.e,x.e)}else bl.push({s:x.s,e:x.e,c:x.e,n:x.e-x.s})}
// the longest stretch is the night, so a nap never counts as it
const nt=bl.filter(x=>Math.floor(x.e/1440)===day0(now.k)).sort((x,y)=>y.n-x.n)[0];if(nt&&nt.n>=120){out.bed=((nt.s%1440)+1440)%1440;out.wake=nt.e%1440;out.asleep=nt.n}}
return Object.keys(out).length?{k:now.k,...out}:null}
function take(S,w,at){const e=S.d[w.k]=S.d[w.k]||{},c=e.wa||{},{k,...n}=w;e.wa={...c,...n};for(const f of['steps','km'])if(c[f]>(n[f]||0))e.wa[f]=c[f];if(!(c.at>at))e.wa.at=at}
// ---- GitHub ----
const API='https://api.github.com/repos/',KEY='base27-key',FILE='baseline.json';let cfg=null,sha=null,hooks,snap={},busy=null,again=false,timer,status={};
try{cfg=JSON.parse(localStorage.getItem(KEY))}catch{}
const err=(c,m)=>Object.assign(Error(m),{c});
async function call(path,o={},c=cfg){let r;try{r=await fetch(API+c.repo+path,{...o,cache:'no-store',headers:{Authorization:'Bearer '+c.key,Accept:o.raw?'application/vnd.github.raw+json':'application/vnd.github+json',...(o.body?{'Content-Type':'application/json'}:{})}})}catch{throw err(0,'No connection. It tries again by itself.')}
if(!r.ok)throw err(r.status,r.status===401?'GitHub says the key is wrong or has run out. Connect again with a new one.':r.status===404||r.status===403?'The key cannot open that repo. Check its name and permissions.':'GitHub is not answering properly. It tries again by itself.');return o.raw?r.text():r.status===204?null:r.json()}
const b64=s=>{const b=new TextEncoder().encode(s);let o='';for(let i=0;i<b.length;i+=8192)o+=String.fromCharCode(...b.subarray(i,i+8192));return btoa(o)};
async function pull(){let l;try{l=await call('/contents/')}catch(e){if(e.c===404){await call('');sha=null;return null}throw e}const f=l.find(x=>x.name===FILE);if(!f){sha=null;return null}const t=await call('/git/blobs/'+f.sha,{raw:1});sha=f.sha;const j=JSON.parse(t);if(!Array.isArray(j.walks)||typeof j.d!=='object')throw err(1,'The saved file is damaged. Nothing was changed.');return j}
async function push(S){const r=await call('/contents/'+FILE,{method:'PUT',body:JSON.stringify({message:'Update',content:b64(JSON.stringify(S)),...(sha?{sha}:{})})});sha=r.content.sha}
const clean=S=>{const{live,...x}=S;return x};
const same=(a,b)=>{const o=x=>JSON.stringify(Object.entries(flat(x)).map(([k,v])=>k+JSON.stringify(v)).sort());return o(a)===o(b)};
async function round(first){for(let n=0;n<4;n++){const R=await pull(),mail=(await call('/issues?state=open&per_page=100&sort=created&direction=asc')).filter(i=>!i.pull_request&&/^watch$/i.test(i.title.trim()));let L=clean(hooks.get());if(first&&R)L={...L,m:Object.fromEntries(Object.keys(flat(L)).map(k=>[k,1]))};let M=R?merge(L,R):L;const before=JSON.stringify(flat(M));
if(mail.length){const old=Object.fromEntries(Object.entries(flat(M)).map(([k,v])=>[k,JSON.stringify(v)]));for(const i of mail){const d=new Date(i.created_at),w=parse(i.body||'',`${d.getFullYear()}-${z2(d.getMonth()+1)}-${z2(d.getDate())}`);if(w){take(M,w,+d);status.watch=Math.max(status.watch||0,+d);status.empty=false}else status.empty=true}stamp(M,old)}
if(!same(M,hooks.get())){hooks.set(M)}snap=txt(M);const need=!R||!same(M,R)||before!==JSON.stringify(flat(M));if(need)try{await push(clean(M))}catch(e){if(e.c===409||e.c===422)continue;throw e}
for(const i of mail)await call('/issues/'+i.number,{method:'PATCH',body:JSON.stringify({state:'closed'})});return}throw err(2,'Both devices were saving at once. It tries again by itself.')}
const txt=S=>Object.fromEntries(Object.entries(flat(S)).map(([k,v])=>[k,JSON.stringify(v)]));
function run(first){if(!cfg)return Promise.resolve();if(busy){again=true;return busy}clearTimeout(timer);busy=round(first).then(()=>{status.ok=Date.now();status.err='';},e=>{status.err=e.m||e.message;if(first)throw e}).finally(()=>{busy=null;hooks.done();if(again){again=false;timer=setTimeout(run,1500)}});return busy}
return{flat,build,stamp,merge,parse,when,take,status,on:()=>!!cfg,repo:()=>cfg?.repo,key:()=>cfg?.key,run,
init(h){hooks=h;snap=txt(h.get());if(!cfg)return;run();document.addEventListener('visibilitychange',()=>{if(!document.hidden)run()});addEventListener('online',()=>run());setInterval(()=>!document.hidden&&run(),3e5)},
// called on every save
saved(S){const r=stamp(S,snap);snap=r.txt;if(r.ch&&cfg){clearTimeout(timer);timer=setTimeout(run,4000)}return r.ch},
async connect(repo,key){const c={repo,key},r=await call('',{},c);if(!r.private)throw err(3,'That repo is public, so anyone could read it. Set it to Private first.');cfg=c;try{await run(true)}catch(e){cfg=null;throw e}localStorage.setItem(KEY,JSON.stringify(c))},
off(){localStorage.removeItem(KEY);cfg=null;clearTimeout(timer)}}})();
if(typeof module!=='undefined')module.exports=Sync;
