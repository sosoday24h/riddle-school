const MatchTools=(()=>{
const obj=m=>Array.isArray(m)?{x:m[0],y:m[1],a:m[2]}:m;
const ad=(a,b)=>Math.abs(((a-b+90)%180+180)%180-90);
const near=(a,b,pos=18,ang=23)=>{a=obj(a);b=obj(b);return Math.hypot(a.x-b.x,a.y-b.y)<=pos&&ad(a.a,b.a)<=ang};
function fit(a,b,pos=18,ang=23){if(a.length!==b.length)return false;function rec(i,used){if(i===b.length)return true;return a.some((m,j)=>!used.includes(j)&&near(m,b[i],pos,ang)&&rec(i+1,[...used,j]))}return rec(0,[])}
function moved(a,b){return a.filter((m,i)=>!near(m,b[i],12,18)).length}
function dust(a,b,g){return moved(a,b)<=2&&fit(a,g,20,25)}
function bind(p,s,render){const dust=p.id===1004,arrow=p.atlasType==='matches';if(!dust&&!arrow)return;const board=document.querySelector(dust?'.more-dust-board':'.free-match-board');if(!board)return;const W=dust?320:300,H=dust?260:200;board.querySelectorAll(dust?'[data-dust-index]':'[data-free-match]').forEach(n=>{
n.onpointerdown=e=>{if(s.good||e.button>0)return;e.preventDefault();e.stopPropagation();let i=+(dust?n.dataset.dustIndex:n.dataset.freeMatch),m=dust?s.more.dust[i]:s.atlas.freeMatches[i],start={...obj(m)},r=board.getBoundingClientRect(),head=!!e.target.closest('.match-head'),xy=ev=>[(ev.clientX-r.left)*W/r.width,(ev.clientY-r.top)*H/r.height],q=xy(e),angle=v=>Math.atan2(v[1]-start.y,v[0]-start.x)*180/Math.PI,initial=angle(q),changed=false;
if(dust)s.more.picked=i;else s.atlas.matchPicked=i;board.querySelectorAll('.dust-picked,.stick-selected').forEach(t=>t.classList.remove('dust-picked','stick-selected'));n.classList.add(dust?'dust-picked':'stick-selected');n.setPointerCapture(e.pointerId);
const update=(x,y,a)=>{if(dust){m[0]=x;m[1]=y;m[2]=a}else Object.assign(m,{x,y,a});n.style.left=x/W*100+'%';n.style.top=y/H*100+'%';n.style.transform='translate(-50%,-50%) rotate('+a+'deg)'};
n.onpointermove=ev=>{let v=xy(ev);if(Math.hypot(v[0]-q[0],v[1]-q[1])>2)changed=true;if(!changed)return;if(head)update(start.x,start.y,start.a+angle(v)-initial);else update(Math.max(15,Math.min(W-15,start.x+v[0]-q[0])),Math.max(15,Math.min(H-15,start.y+v[1]-q[1])),start.a)};
n.onpointerup=()=>{if(head&&!changed)update(start.x,start.y,start.a+15);n.onpointermove=n.onpointerup=n.onpointercancel=null;render()};n.onpointercancel=()=>{update(start.x,start.y,start.a);n.onpointermove=n.onpointerup=n.onpointercancel=null;render()};};
})}
return {fit,moved,dust,bind};
})();
