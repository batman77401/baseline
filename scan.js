'use strict';
// Barcode scanner. The camera picture never leaves the phone: only the barcode number goes to Open Food Facts.
const Scan=(()=>{
const API='https://world.openfoodfacts.org/api/v2/product/',FIELDS='product_name,product_name_en,brands,quantity,product_quantity,product_quantity_unit,serving_quantity,nutriments';
// the last digit of a barcode proves the others were read right
function good(c){if(!/^(\d{8}|\d{12,14})$/.test(c))return false;const d=[...c].map(Number),last=d.pop();return(10-d.reverse().reduce((a,x,i)=>a+x*(i%2?1:3),0)%10)%10===last}
const val=(v,max)=>{if(v===''||v==null)return null;v=+v;return v>=0&&v<=max?Math.round(v*10)/10:null};
// one product, as numbers for 100 g or 100 ml. Anything missing stays null, never 0
function read(id,x){const m=x.nutriments||{},kj=val(m['energy-kj_100g']??m.energy_100g,4000),q=String(x.quantity||''),name=String(x.product_name_en||x.product_name||'').trim(),br=String(x.brands||'').split(',')[0].trim();
return{id,n:(name&&br&&!name.toLowerCase().includes(br.toLowerCase())?br+' '+name:name||br).slice(0,60),k:val(m['energy-kcal_100g'],950)??(kj===null?null:Math.round(kj/4.184)),p:val(m.proteins_100g,100),c:val(m.carbohydrates_100g,100),f:val(m.fat_100g,100),u:x.product_quantity_unit==='ml'||/\d\s*(ml|cl|l|litres?)\b/i.test(q)?'ml':'g',sv:val(x.serving_quantity,2000)||null,pk:val(x.product_quantity,10000)||null}}
// do the calories match the protein, carbs and fat? The list is typed in by the public, so some are wrong
function odd(f){if([f.k,f.p,f.c,f.f].some(v=>v==null))return false;const e=4*f.p+4*f.c+9*f.f;return f.p+f.c+f.f>105||Math.abs(e-f.k)>Math.max(40,f.k*.25)}
async function lookup(id){const a=new AbortController,t=setTimeout(()=>a.abort(),12000);try{const r=await fetch(`${API}${id}.json?fields=${FIELDS}`,{signal:a.signal,credentials:'omit',referrerPolicy:'no-referrer'});if(r.status===404)return null;if(!r.ok)throw 0;const j=await r.json();return j.product?read(id,j.product):null}catch{throw Error('net')}finally{clearTimeout(t)}}
// ---- typing a food in ----
// two lists come with the app: everyday British food, and the public US government list. Same columns in both
const SAME=[['crisps','chip'],['chips','fries'],['mince','ground'],['courgette','zucchini'],['aubergine','eggplant'],['prawn','shrimp'],['yoghurt','yogurt'],['biscuit','cookie'],['coriander','cilantro'],['rocket','arugula'],['beetroot','beet'],['sweetcorn','corn'],['swede','rutabaga'],['wholemeal','whole-wheat'],['porridge','oatmeal'],['goujon','tender'],['chilli','chili'],['fizzy','carbonated'],['sweets','candies'],['gammon','ham'],['breadcrumbed','breaded'],['battered','fried'],['lentils','lentil'],['jelly','gelatin'],['grilled','broiled']];
const plain=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’]/g,'').replace(/[^a-z0-9%]+/g,' ').trim(),stem=w=>w.length>3?w.replace(/(oes|ies|s)$/,m=>m==='ies'?'y':m==='oes'?'o':''):w;
const rows=(t,src)=>t.trim().split('\n').map(l=>{const[i,n,k,p,c,f,g,un,x]=l.split('|');return{id:src+i,n,k:+k,p:+p,c:+c,f:+f,u:'g',sv:+g||null,un:un||'',pk:null,src,x}});
const index=L=>L.map(f=>{const n=plain(f.n).split(' ').map(stem);f.z=n.length;f.w=f.x?[...n,...plain(f.x).split(' ').map(stem)]:n;return f});
let list,vocab;
function open(extra){return list=list||Promise.all([['foods-uk.txt','uk'],['foods-db.txt','us']].map(([u,s])=>fetch(u).then(r=>{if(!r.ok)throw 0;return r.text()}).then(t=>rows(t,s)))).then(a=>index([...extra,...a.flat()])).catch(e=>{list=null;throw e})}
// one letter wrong, missing or extra
function near(a,b){if(Math.abs(a.length-b.length)>1||a[0]!==b[0])return false;let i=0;while(i<a.length&&a[i]===b[i])i++;const x=a.slice(i),y=b.slice(i);return x.slice(1)===y.slice(1)||x.slice(1)===y||x===y.slice(1)||(x[0]===y[1]&&x[1]===y[0]&&x.slice(2)===y.slice(2))}
function search(L,q,own=[]){const ws=plain(q).split(' ').filter(w=>w&&!/^(and|with|in|of|the|a|on)$/.test(w)).map(stem);if(!ws.length)return[];const all=[...index(own.map(f=>({...f,src:'my'}))),...L];vocab=vocab||new Set(L.flatMap(f=>f.w));
const alt=ws.map(w=>{const sy=SAME.filter(p=>stem(p[0]).startsWith(w)&&w.length>3).map(p=>stem(p[1])),a=[w,...sy];a.syn=sy.length;if(w.length>4&&![...vocab].some(v=>v.startsWith(w)))a.push(...[...vocab].filter(v=>near(w,v)));return a});
const o=[];for(const f of all){let s=0,ok=true;for(const a of alt){let b=0;const syn=a.syn;a.forEach((t,i)=>{if(i&&i<=syn&&f.src!=='us')return;f.w.forEach((w,j)=>{if(w.startsWith(t))b=Math.max(b,(w===t?3:t.length>2||i?1:.5)+(j===0?1.5:0)-(i?.6:0)-(j>=f.z?1.5:0))})});if(!b){ok=false;break}s+=b}if(ok)o.push([s*2+({my:6,app:3,uk:3}[f.src]||0)-Math.min(f.z,20)*.3,f])}
return o.sort((a,b)=>b[0]-a[0]).slice(0,25).map(x=>x[1])}
const tidy=b=>String(Array.isArray(b)?b[0]||'':b||'').replace(/^[a-z]{2}:/,'').replace(/-/g,' ').replace(/(^|\s)[a-z]/g,m=>m.toUpperCase()).replace(/ S$/,'’s').replace(/^Marks Spencers?$/,'M&S');
const get=async(u,ms)=>{const a=new AbortController,t=setTimeout(()=>a.abort(),ms);try{const r=await fetch(u,{signal:a.signal,credentials:'omit',referrerPolicy:'no-referrer'});if(!r.ok)throw 0;return await r.json()}finally{clearTimeout(t)}};
// a shop or brand in the words is looked up as a brand, as names often leave it out
const SHOP={tesco:['tesco','Tesco','tesco-finest','Tesco Finest'],asda:['asda','Asda','ASDA'],aldi:['aldi','Aldi'],lidl:['lidl','Lidl'],morrisons:['morrisons','Morrisons'],sainsburys:['sainsbury-s',"Sainsbury's",'Sainsburys'],waitrose:['waitrose','Waitrose'],iceland:['iceland','Iceland'],'co op':['co-op','Co-op','coop'],'m s':['marks-spencers','Marks & Spencer','Marks & Spencers','m-s'],'marks and spencer':['marks-spencers','Marks & Spencer'],greggs:['greggs','Greggs'],'birds eye':['birds-eye','Birds Eye'],heinz:['heinz','Heinz'],warburtons:['warburtons','Warburtons'],hovis:['hovis','Hovis'],mcvities:['mcvitie-s',"McVitie's"],walkers:['walkers','Walkers'],cadbury:['cadbury','Cadbury'],quorn:['quorn','Quorn'],muller:['muller','Müller','Muller'],richmond:['richmond','Richmond'],kelloggs:['kellogg-s',"Kellogg's"]};
function ask(q){const b=Object.keys(SHOP).find(x=>(' '+q+' ').includes(' '+x+' ')),rest=b?(' '+q+' ').replace(' '+b+' ',' ').trim():q;return(b&&rest?`${rest} (${SHOP[b].map(x=>`brands:"xx:${x}"`).join(' OR ')})`:q)+' countries:"en:united-kingdom"'}
// packets sold in the UK. The quick search first, the older one only if that finds little
async function shops(q){q=plain(q);const F='&page_size=24&fields='+encodeURIComponent('code,'+FIELDS.replace(',product_name_en','')),seen=new Set,pick=l=>l.map(x=>read(String(x.code||''),{...x,brands:tidy(x.brands)})).filter(f=>f.id&&f.n&&f.k!=null&&f.p!=null&&!odd(f)&&!seen.has(plain(f.n)+Math.round(f.k/8))&&seen.add(plain(f.n)+Math.round(f.k/8)));let a=null;
try{a=pick((await get('https://search.openfoodfacts.org/search?langs=en&q='+encodeURIComponent(ask(q))+F,9000)).hits||[])}catch{}
if(!a||a.length<4)try{const b=pick((await get('https://uk.openfoodfacts.org/cgi/search.pl?action=process&json=1&sort_by=unique_scans_n&search_terms='+encodeURIComponent(q)+F,20000)).products||[]);a=[...(a||[]),...b]}catch{}
if(!a)throw Error('net');return a.slice(0,20)}
let lib;
function load(){return lib=lib||new Promise((ok,no)=>{const s=document.createElement('script');s.src='zxing/reader.js';s.onload=ok;s.onerror=no;document.head.append(s)}).then(()=>ZXingWASM.prepareZXingModule({overrides:{locateFile:()=>new URL('zxing/reader.wasm',document.baseURI).href},fireImmediately:true})).catch(e=>{lib=null;throw e})}
const find=async(img,hard)=>{const r=await ZXingWASM.readBarcodes(img,{formats:['EAN13','EAN8','UPCA'],tryHarder:true,tryRotate:true,tryDownscale:!!hard,maxNumberOfSymbols:1});return r.map(x=>x.text).find(good)||null};
let run=0,cam=null;
function stop(){run++;cam?.getTracks().forEach(t=>t.stop());cam=null}
// say(what) gets 'ready', 'denied', 'none' or 'broken'
async function start(video,hit,say){stop();const me=run;try{if(!navigator.mediaDevices?.getUserMedia)throw{name:'NotFoundError'};const s=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:1920},height:{ideal:1080}}});if(me!==run)return s.getTracks().forEach(t=>t.stop());cam=s;video.srcObject=s;await video.play()}catch(e){if(me===run)say(e.name==='NotAllowedError'?'denied':e.name==='NotFoundError'?'none':'broken');return}
try{await load()}catch{if(me===run)say('broken');return}
if(me!==run)return;say('ready');const c=document.createElement('canvas'),g=c.getContext('2d',{willReadFrequently:true});let was='';
while(me===run){const w=video.videoWidth,h=video.videoHeight;if(w&&!document.hidden){c.width=Math.min(1280,w);c.height=Math.round(h*c.width/w);g.drawImage(video,0,0,c.width,c.height);const r=await find(g.getImageData(0,0,c.width,c.height)).catch(()=>null);if(me!==run)return;
// the same number twice running, so a blurry misread is not taken
if(r&&r===was){stop();return hit(r)}was=r||was}await new Promise(r=>setTimeout(r,120))}}
async function photo(file){await load();const u=URL.createObjectURL(file);try{const i=new Image;i.src=u;await i.decode();const z=Math.min(1,2000/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');c.width=i.naturalWidth*z;c.height=i.naturalHeight*z;const g=c.getContext('2d');g.drawImage(i,0,0,c.width,c.height);return await find(g.getImageData(0,0,c.width,c.height),true)}finally{URL.revokeObjectURL(u)}}
return{open,search,shops,good,read,odd,lookup,start,stop,photo}})();
if(typeof module!=='undefined')module.exports=Scan;
