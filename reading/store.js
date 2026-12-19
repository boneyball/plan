// Saves check-offs, ratings, notes and added goals on this device.
(()=>{
const KEY='reading2027-v1',subs=[];
let D={state:{},goals:{}};
try{D={...D,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){}
const docs=c=>({docs:Object.entries(D[c]).map(([id,v])=>({id,data:()=>v})),metadata:{}});
const put=f=>{const n=JSON.parse(JSON.stringify(D));f(n);localStorage.setItem(KEY,JSON.stringify(n));D=n;subs.forEach(([c,cb])=>cb(docs(c)))};
const db={
 doc(path){const[c,id]=path.split('/');return{
  async set(v){put(n=>n[c][id]=v)},
  async delete(){put(n=>delete n[c][id])},
  onSnapshot(cb){cb({exists:true,data:()=>PLAN,metadata:{}})}}},
 collection:c=>({onSnapshot(cb){subs.push([c,cb]);cb(docs(c))}})};
window.claude={use:async()=>db};
navigator.storage?.persist?.().catch(()=>{});
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
addEventListener('DOMContentLoaded',()=>{
 const $=i=>document.getElementById(i),say=t=>{$('bk-msg').textContent=t};
 $('bk-save').onclick=()=>{const t=JSON.stringify(D);$('bk-text').value=t;
  (navigator.clipboard?.writeText(t)||Promise.reject()).then(()=>say('Backup copied. Paste it into Notes to keep it.'),()=>{$('bk-text').select();say('Copy the text above and keep it in Notes.')})};
 $('bk-load').onclick=()=>{let v;try{v=JSON.parse($('bk-text').value)}catch(e){}
  if(!v||typeof v.state!=='object'||!v.state||typeof v.goals!=='object'||!v.goals)return say('Paste your backup text in the box first.');
  if(!confirm('Replace everything saved on this phone with this backup?'))return;
  try{put(n=>{n.state=v.state;n.goals=v.goals});say('Backup restored.')}catch(e){say('That didn’t save. Try again.')}};
});
})();
