const CustomPuzzles=(()=>{
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=v=>String(v??'').normalize('NFKC').toLowerCase().replace(/\s+/g,'').trim();
let db;
function open(){return db?Promise.resolve(db):new Promise((resolve,reject)=>{const req=indexedDB.open('riddle-school-teacher',1);req.onupgradeneeded=()=>req.result.createObjectStore('puzzles',{keyPath:'id'});req.onsuccess=()=>resolve(db=req.result);req.onerror=()=>reject(req.error)})}
async function op(mode,fn){let d=await open();return new Promise((resolve,reject)=>{const tx=d.transaction('puzzles',mode),r=fn(tx.objectStore('puzzles'));tx.oncomplete=()=>resolve(r.result);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error)})}
const load=()=>op('readonly',o=>o.getAll());const put=r=>op('readwrite',o=>o.put(r));const del=id=>op('readwrite',o=>o.delete(id));
async function retain(){try{if(navigator.storage?.persisted&&await navigator.storage.persisted())return true;return Boolean(await navigator.storage?.persist?.())}catch{return false}}
const readImage=f=>new Promise((res,rej)=>{if(!f||!f.size)return res('');if(!/^image\/(png|jpeg|webp|gif)$/.test(f.type)||f.size>8*1024*1024)return rej(new Error('PNG, JPG, WebP, GIF 사진을 8MB 이하로 올려 주세요.'));let r=new FileReader();r.onload=()=>res(r.result);r.onerror=()=>rej(new Error('사진을 읽을 수 없습니다.'));r.readAsDataURL(f)});
const validImage=v=>typeof v==='string'&&/^data:image\/(png|jpeg|webp|gif);base64,/.test(v);
const img=(image,alt)=>validImage(image)?'<div class="art-panel custom-art"><img alt="'+esc(alt)+'" src="'+esc(image)+'"></div>':'';
const defaults=['문제에 나타난 중요한 조건을 하나씩 찾아보자.','그림을 그리거나 표로 정리하면 아직 보이지 않던 규칙을 찾을 수 있어.','생각한 답이 문제의 모든 조건을 만족하는지 하나씩 확인해 보자.'];
function make(r){
const answers=Array.isArray(r.answers)?r.answers.filter(a=>String(a).trim()):[];
const title=r.title||String(r.question||'').trim().split(/[\n.!?。！？]/)[0].slice(0,35)||'오늘 도착한 수수께끼';
const hints=[0,1,2].map(i=>esc(r.hints?.[i]||(i===0?r.hint:'')||defaults[i]));
return {id:r.id,custom:true,raw:r,title:esc(title),question:esc([r.question,r.version===2?'':r.extra].filter(Boolean).join('\n\n')||'그림 속 수수께끼를 살펴보고 해결해 보세요.'),kind:'custom-text',answer:answers[0]||'',teacherAnswer:esc(answers.length?answers.join(' / '):'정답 그림을 확인하세요.'),solution:esc(r.solution||'조건과 풀이 과정을 함께 확인해 보세요.'),hints,learningLink:'교사 추가 문제',level:'교사 등록',tag:'논리적 사고',strategy:'조건 확인 및 풀이 점검',referenceSet:false,manual:!answers.length&&validImage(r.answerImage)}}
function art(p){return img(p.raw.image,'교사가 등록한 문제 그림')}
function answerArt(p){return p.custom?img(p.raw.answerImage,'교사가 등록한 정답 그림'):''}
function notes(p){return p.custom&&p.raw.version===2&&p.raw.extra?'<div class="teacher-extra"><b>추가 내용</b><p>'+esc(p.raw.extra)+'</p></div>':''}
const ok=(p,s)=>p.custom?(p.manual?Boolean(s.manualApproved):(p.raw.answers||[]).some(a=>norm(s.answer)!==''&&norm(a)===norm(s.answer))):null;
return {esc,readImage,load,put,del,make,art,answerArt,notes,ok,retain};
})();
