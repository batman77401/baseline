'use strict';
// Progress photos. Kept in this browser only (IndexedDB): never synced, never in a backup, never sent anywhere.
const Photos=(()=>{let db;
const open=()=>db||(db=new Promise((ok,no)=>{const r=indexedDB.open('base27-photos',1);r.onupgradeneeded=()=>r.result.createObjectStore('p',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>{db=null;no(r.error)}}));
const run=async(mode,f)=>{const d=await open();return new Promise((ok,no)=>{const t=d.transaction('p',mode),q=f(t.objectStore('p'));t.oncomplete=()=>ok(q.result);t.onerror=t.onabort=()=>no(t.error)})};
// shrink to 1280 px and redraw, which also drops the location a phone hides inside a photo
const shrink=f=>new Promise((ok,no)=>{const u=URL.createObjectURL(f),i=new Image;i.onload=()=>{const s=Math.min(1,1280/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(i.naturalWidth*s);c.height=Math.round(i.naturalHeight*s);c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.85))};i.onerror=()=>{URL.revokeObjectURL(u);no(Error('not a photo'))};i.src=u});
return{all:async()=>(await run('readonly',s=>s.getAll())).sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:a.id-b.id),add:async(f,x)=>{const src=await shrink(f);await run('readwrite',s=>s.put({...x,src}))},put:x=>run('readwrite',s=>s.put(x)),del:id=>run('readwrite',s=>s.delete(id))}})();
