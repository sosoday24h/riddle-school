// Original interactive boards, based on familiar recreational reasoning mechanisms.
const MorePuzzles=(()=>{
const add=(id,title,question,kind,answer,hints,solution,teacherAnswer,topic)=>P.push({id,title,question,kind,answer:String(answer),options:[],hints,solution,teacherAnswer,learningLink:topic,unit:'extra-logic',tag:topic,level:'중상',strategy:topic,referenceSet:true,moreType:kind==='number'?title:kind});
add(1001,'붉은 정육면체의 비밀','나무 정육면체의 겉면 여섯 곳을 붉은색으로 칠했다. 그림의 선을 따라 가로, 세로, 높이를 각각 3등분하여 작은 정육면체 27개로 자른다. 그중 붉게 칠해진 면이 정확히 한 면뿐인 작은 정육면체는 몇 개일까?','number',6,['모서리에 있는 조각은 두 면 이상 칠해져 있어.','각 큰 면의 한가운데를 생각해 보자.','큰 정육면체에는 면이 여섯 개 있다.'],'각 면의 중앙에 있는 작은 정육면체만 한 면이 칠해져 있다. 정상, 바닥, 앞, 뒤, 왼쪽, 오른쪽에 각각 하나씩 있으므로 6개이다. 꼭짓점 8개는 3면, 모서리 중앙 12개는 2면, 안쪽 1개는 0면이다.','6개','입체도형 · 공간 감각');
add(1002,'사라진 모자이크 조각','학교의 오래된 모자이크는 세 종류의 문양이 일정한 규칙으로 반복된다. 깨진 부분을 같은 규칙에 맞게 채워 완성하라. 빈 칸을 눌러 문양을 바꿀 수 있다.','more-pattern','',['같은 줄에서 세 칸씩 반복되는 무늬를 찾아봐.','아래 줄은 앞 줄에 비해 무늬가 한 칸씩 이동한다.','빈 칸을 행과 열에 있는 문양과 비교해 하나씩 채워 보자.'],'각 가로줄은 원·네모·십자 순서가 반복되고, 다음 줄은 한 칸씩 앞으로 밀린다. 주위의 문양을 연장하면 빈 칸이 모두 결정된다.','위에서 아래 순서: 십자·원 / 십자·원·네모 / 십자·원 / 원','규칙 찾기 · 관찰');
add(1003,'창고의 이삿짐 상자','창고에 같은 크기의 상자 20개가 빈틈없이 쌓여 있다. 상자를 움직이지 않고 바닥에 붙은 면을 제외한 겉면에만 내용을 적으려 한다. 다른 상자가 모든 면을 가리고 있어서 어느 면에도 표시할 수 없는 상자는 몇 개일까? 상자 더미의 뒤쪽도 확인할 수 있다.','number',3,['가장 아랫단도 살펴봐. 바닥면에는 글을 쓸 수 없어.','옆의 네 면과 윗면이 모두 막힌 상자를 찾아보자.','맨 아래 층에 두 개, 그 위 층에 한 개가 숨어 있다.'],'바닥 층에는 옆 네 면과 윗면이 모두 막힌 상자가 2개, 둘째 층에는 여섯 면이 모두 가려진 상자가 1개 있다. 나머지 상자는 하나 이상의 면이 노출되어 있다.','3개','입체도형 · 공간 추론');
add(1004,'성냥개비 쓰레받기','성냥개비 네 개로 만든 쓰레받기 바깥에 종이 뭉치가 떨어져 있다. 종이는 움직일 수 없다. 성냥개비 두 개만 옮겨 종이 뭉치가 쓰레받기 안에 들어가도록 하라. 쓰레받기의 모양은 유지해야 한다.','more-dust','',['종이를 옮기는 것이 아니라 쓰레받기를 옮겨야 해.','손잡이였던 개비가 새 쓰레받기의 옆면이 될 수도 있어.','가로 개비를 반 칸 옆으로 옮기고 반대편 옆 개비를 아래쪽으로 옮겨 봐.'],'가로 개비를 반 개비만큼 왼쪽으로 옮기고 오른쪽 세로 개비를 왼쪽 아래에 배치하면, 기존 왼쪽 개비가 손잡이가 되고 기존 손잡이는 오른쪽 벽이 된다. 쓰레받기는 아래 방향으로 열린다.','성냥개비 2개를 옮겨 종이를 U자 안에 넣기','도형 이동 · 발상');
add(1005,'돌아가는 카드 문장','네 개의 둥근 문장에는 같은 종류의 카드 다섯 장이 놓여 있다. 그중 세 개는 같은 배열을 통째로 회전한 것이고 하나는 회전해도 나머지와 같아질 수 없다. 다른 문장을 찾아라.','more-rotate','',['각 문장의 중심 그림을 기준으로 방향을 맞춰 봐.','카드의 순서뿐 아니라 기호가 향하는 방향도 확인해.','한 문장은 서로 다른 두 바깥 카드의 위치가 바뀌었다.'],'A, C, D는 같은 배열을 각기 0°, 90°, 180° 돌린 것이다. B는 카드 두 장의 위치가 서로 바뀌어 어떤 회전으로도 일치할 수 없다.','B','평면 회전 · 관찰');
add(1006,'저녁 식탁의 양초','식당에 켜진 양초가 10개 놓여 있었다. 창문으로 바람이 불어 두 개가 꺼졌고, 잠시 뒤 또 하나가 꺼졌다. 창문을 닫은 뒤에는 양초가 더 이상 바람에 꺼지지 않았다. 시간이 충분히 흐른 뒤, 처음의 양초 중 마지막까지 형태가 남아 있는 것은 몇 개일까?','number',3,['불이 꺼진 양초는 더 이상 타지 않아.','계속 불이 켜진 양초는 시간이 지나면 어떻게 될까?','처음에 꺼진 두 개와 나중에 꺼진 한 개를 생각해 봐.'],'계속 켜져 있던 일곱 개는 끝까지 타서 사라지고, 불이 꺼졌던 양초 세 개만 남아 있다.','3개','조건 해석 · 발상');
add(1007,'부채꼴 창문의 대각선','원의 중심 B를 꼭짓점으로 하는 직사각형 ABCD가 사분원의 안에 놓여 있다. D는 원호 위에 있고, BC와 C에서 원호가 만나는 점 E까지의 길이는 각각 5cm이다. 직사각형의 대각선 AC의 길이는 몇 cm인가?','number',10,['직사각형에는 길이가 같은 대각선이 두 개 있어.','대각선 BD를 생각해 보자.','BD는 원의 반지름과 같아.'],'직사각형의 두 대각선 AC와 BD의 길이는 같다. B는 원의 중심, D는 원호 위에 있으므로 BD는 반지름 BE와 같다. BE = 5+5 = 10cm이므로 AC도 10cm이다.','10cm','평면도형 · 원의 반지름');
const key=(x,y,z)=>[x,y,z].join(',');
const cube=[];for(let z=0;z<3;z++)for(let y=0;y<3;y++)for(let x=0;x<3;x++)cube.push([x,y,z]);
const layers=[[[0,1],[0,2],[1,0],[1,1],[1,2],[2,0],[2,1],[2,2],[3,0],[3,1]],[[0,1],[1,0],[1,1],[1,2],[2,0],[2,1]],[[1,0],[1,1],[2,1]],[[1,1]]];
const boxes=layers.flatMap((l,z)=>l.map(([x,y])=>[x,y,z]));
const buried=()=>{const occ=new Set(boxes.map(v=>v.join(',')));return boxes.filter(([x,y,z])=>[[x-1,y,z],[x+1,y,z],[x,y-1,z],[x,y+1,z],[x,y,z+1]].every(v=>occ.has(v.join(',')))&&(z===0||occ.has(key(x,y,z-1))))};
const gaps=[[1,4],[1,5],[2,3],[2,4],[2,5],[3,5],[3,6],[4,5]];
const symbol=(r,c)=>(r+c)%3;
const dust0=[[160,120,0],[124,84,90],[196,84,90],[160,156,90]];
const dustGoal=[[124,120,0],[124,84,90],[88,156,90],[160,156,90]];
const copy=a=>a.map(v=>[...v]);
function init(s,p){if(!p.moreType)return;s.more={angle:Math.PI/4,elevation:.54,pattern:Array(gaps.length).fill(-1),dust:copy(dust0),picked:0,card:null};}
function panel(body,tip=''){return '<div class="art-panel more-panel">'+body+(tip?'<p class="board-label">'+tip+'</p>':'')+'</div>'}
const symbols=['●','■','×'];
function patternArt(a){return panel('<div class="more-mosaic">'+Array.from({length:54},(_,i)=>{let r=Math.floor(i/9),c=i%9,j=gaps.findIndex(([y,x])=>y===r&&x===c),v=j>=0?a.pattern[j]:symbol(r,c);return j>=0?'<button class="mosaic-cell gap-cell sym-'+v+'" data-more-pattern="'+j+'" aria-label="빈 칸 '+(j+1)+'">'+(v<0?'?':symbols[v])+'</button>':'<span class="mosaic-cell sym-'+v+'">'+symbols[v]+'</span>'}).join('')+'</div>','빈 칸을 눌러 원, 네모, 십자를 순서대로 바꿀 수 있어요.')}
function dustArt(a){return panel('<div class="more-dust-board"><div class="dust-paper" aria-label="종이 뭉치">✳</div>'+a.dust.map(([x,y,d],i)=>'<button class="dust-match '+(a.picked===i?'dust-picked':'')+'" data-dust-index="'+i+'" style="left:'+x/3.2+'%;top:'+y/2.6+'%;--rot:'+d+'deg" aria-label="성냥개비 '+(i+1)+'"><i class="match-wood"></i><span class="match-head"></span></button>').join('')+'</div><div class="more-controls"><button class="secondary" data-more-turn="1">선택한 성냥 회전</button><button class="secondary" data-more-reset="1">처음부터</button></div>','몸통을 끌어 이동, 붉은 머리를 끌어 회전 (클릭: 15°). 옮긴 개비 '+MatchTools.moved(a.dust,dust0)+'개');}
const cardBase=[['◆',0],['♣',90],['♥',180],['♠',270]];
function cardsArt(a){return panel('<div class="more-card-grid">'+[0,0,90,180].map((rot,i)=>{let cards=cardBase.map(x=>[...x]);if(i===1)[cards[0],cards[2]]=[cards[2],cards[0]];return '<button class="more-card-option '+(a.card===i?'selected':'')+'" data-more-card="'+i+'"><b>'+String.fromCharCode(65+i)+'</b><div class="more-card-disc"><div class="more-card-inner" style="transform:rotate('+rot+'deg)">'+cards.map(([sym,d],j)=>'<span class="more-playing-card '+(['♥','◆'].includes(sym)?'red':'')+'" style="--x:'+([50,80,50,20][j])+'%;--y:'+([20,50,80,50][j])+'%;--d:'+d+'deg">'+sym+'</span>').join('')+'<span class="more-center-card">♣</span></div></div></button>'}).join('')+'</div>','서로 다른 문장 하나를 선택하세요.')}
function art(p,s){if(!p.moreType)return '';let a=s.more;
switch(p.id){case 1001:case 1003:return panel('<canvas class="more-3d" id="moreCanvas" width="720" height="450" aria-label="'+(p.id===1001?'붉은 정육면체 27개':'상자 20개')+'의 3차원 모형"></canvas><div class="more-controls"><button class="secondary" data-more-rotate="-1">왼쪽으로 돌리기</button><button class="secondary" data-more-rotate="1">오른쪽으로 돌리기</button><button class="secondary" data-more-tilt="1">위에서 보기</button><button class="secondary" data-more-reset="1">처음 시점</button></div>','모형을 드래그하거나 아래 버튼을 눌러 다른 방향에서 관찰하세요.');case 1002:return patternArt(a);case 1004:return dustArt(a);case 1005:return cardsArt(a);case 1006:return panel('<canvas id="moreCanvas" class="more-illustration" width="720" height="380" aria-label="촛대 위에 켜진 양초 10개"></canvas>','처음 식탁에 놓여 있던 양초 10개');case 1007:return panel('<canvas id="moreCanvas" class="more-illustration" width="720" height="450" aria-label="사분원과 직사각형 ABCD, BC 5cm와 CE 5cm"></canvas>');}return '';}
function ok(p,s){if(!p.moreType)return null;const a=s.more;if(p.id===1002)return gaps.every(([r,c],i)=>a.pattern[i]===symbol(r,c));if(p.id===1004)return MatchTools.dust(a.dust,dust0,dustGoal);if(p.id===1005)return a.card===1;return String(s.answer).trim()!==''&&Number(s.answer)===Number(p.answer);}
function click(d,s,p,render){if(!p.moreType||s.good)return false;let a=s.more;
if(d.moreRotate!==undefined)a.angle+=Number(d.moreRotate)*Math.PI/2;
else if(d.moreTilt!==undefined)a.elevation=a.elevation>.8?.54:1.12;
else if(d.morePattern!==undefined){let i=+d.morePattern;a.pattern[i]=(a.pattern[i]+1)%3;}
else if(d.moreCard!==undefined)a.card=+d.moreCard;
else if(d.moreTurn!==undefined)a.dust[a.picked][2]+=15;
else if(d.moreReset!==undefined)init(s,p);
else return false;render();return true;}
function poly(ctx,pts,fill,stroke='#634b36',width=1.6){ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke();}
function model(ctx,p,a){let list=p.id===1001?cube:boxes,W=720,H=450,co=Math.cos(a.angle),si=Math.sin(a.angle),el=Math.sin(a.elevation),up=Math.cos(a.elevation),center=p.id===1001?[1.5,1.5,1.5]:[2,1.5,2],scale=p.id===1001?81:67;
 const project=([x,y,z])=>{x-=center[0];y-=center[1];z-=center[2];return [W/2+(x*co-y*si)*scale,H/2+(x*si+y*co)*scale*el-z*scale*up,(x*si+y*co)*up+z*el]};
 const faces=[
 {n:[0,0,1],v:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],color:0},
 {n:[1,0,0],v:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]],color:1},
 {n:[0,1,0],v:[[0,1,0],[0,1,1],[1,1,1],[1,1,0]],color:2},
 {n:[-1,0,0],v:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],color:1},
 {n:[0,-1,0],v:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],color:2}
 ];const occ=new Set(list.map(v=>v.join(','))),draw=[];
 ctx.fillStyle='#e8d9bb';ctx.fillRect(0,0,W,H);ctx.fillStyle='#6c573a22';ctx.beginPath();ctx.ellipse(W/2,H*.82,175,30,0,0,Math.PI*2);ctx.fill();
 for(let [x,y,z] of list)for(let f of faces){let [nx,ny,nz]=f.n,vis=nx*si*up+ny*co*up+nz*el;if(vis<=0.001||occ.has(key(x+nx,y+ny,z+nz)))continue;let pts=f.v.map(([u,v,w])=>project([x+u,y+v,z+w]));draw.push({pts,f,x,y,z,d:pts.reduce((n,t)=>n+t[2],0)/4});}
 draw.sort((a,b)=>a.d-b.d);for(let item of draw){let {pts,f,x,y,z}=item;let colors=p.id===1001?['#b74a40','#913a35','#a83d36']:['#dbba8a','#b88962','#c89c75'];poly(ctx,pts,colors[f.color],p.id===1001?'#f2c5a0':'#694f37',p.id===1001?2:1.6);
 if(p.id===1003&&f.color===0){let tape=[[.36,0,1],[.64,0,1],[.64,1,1],[.36,1,1]].map(([u,v,w])=>project([x+u,y+v,z+w]));poly(ctx,tape,'#9c8053','#957648',.5);}
 }
}
function candles(ctx){let grad=ctx.createLinearGradient(0,0,0,380);grad.addColorStop(0,'#53443b');grad.addColorStop(1,'#8e6d4e');ctx.fillStyle=grad;ctx.fillRect(0,0,720,380);ctx.fillStyle='#273f46';ctx.fillRect(281,15,160,126);ctx.strokeStyle='#b39368';ctx.lineWidth=7;ctx.strokeRect(281,15,160,126);ctx.beginPath();ctx.moveTo(361,15);ctx.lineTo(361,141);ctx.stroke();ctx.fillStyle='#b49769';ctx.beginPath();ctx.ellipse(360,285,316,93,0,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#755338';ctx.lineWidth=4;ctx.stroke();
let spots=Array.from({length:10},(_,i)=>[120+(i%5)*120, i<5?206:304]);for(let [x,y] of spots){let h=67;ctx.fillStyle='#745337';ctx.beginPath();ctx.ellipse(x,y,32,11,0,0,Math.PI*2);ctx.fill();let g=ctx.createLinearGradient(x-20,0,x+20,0);g.addColorStop(0,'#c5b18c');g.addColorStop(.5,'#fff0ca');g.addColorStop(1,'#d8c3a1');ctx.fillStyle=g;ctx.fillRect(x-17,y-h,34,h);ctx.fillStyle='#fff0c8';ctx.beginPath();ctx.ellipse(x,y-h,17,6,0,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#493727';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,y-h);ctx.lineTo(x,y-h-11);ctx.stroke();ctx.beginPath();ctx.moveTo(x,y-h-4);ctx.bezierCurveTo(x-16,y-h-15,x+4,y-h-23,x+3,y-h-38);ctx.bezierCurveTo(x+20,y-h-16,x+13,y-h-4,x,y-h-4);ctx.fillStyle='#ffc665';ctx.fill();ctx.fillStyle='#fff1ad';ctx.beginPath();ctx.ellipse(x,y-h-13,5,9,0,0,Math.PI*2);ctx.fill();}
}
function quarter(ctx){ctx.fillStyle='#f4e7c8';ctx.fillRect(0,0,720,450);let bx=190,by=369,r=300,cx=bx+r/2,ay=by-Math.sqrt(r*r-(r/2)**2);ctx.beginPath();ctx.moveTo(bx,by);ctx.lineTo(bx,by-r);ctx.arc(bx,by,r,-Math.PI/2,0);ctx.closePath();ctx.fillStyle='#fffdf2';ctx.fill();ctx.strokeStyle='#574334';ctx.lineWidth=3;ctx.stroke();ctx.strokeRect(bx,ay,cx-bx,by-ay);ctx.strokeStyle='#a85548';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(bx,ay);ctx.lineTo(cx,by);ctx.stroke();ctx.strokeStyle='#574334';ctx.lineWidth=1.5;ctx.strokeRect(bx,by-20,20,20);ctx.font='bold 20px sans-serif';ctx.fillStyle='#483829';for(let [t,x,y] of [['A',bx-24,ay-5],['B',bx-24,by+20],['C',cx,by+24],['D',cx+8,ay-6],['E',bx+r+10,by+20],['5 cm',bx+51,by+42],['5 cm',cx+51,by+42]])ctx.fillText(t,x,y);ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(bx,by+9);ctx.lineTo(bx+r,by+9);ctx.stroke();ctx.setLineDash([]);}
function draw(p,s,render){
if(p.id===1004)return;
const c=document.getElementById('moreCanvas');if(!c||!p.moreType)return;const ctx=c.getContext('2d');if(p.id===1001||p.id===1003){model(ctx,p,s.more);let drag=null;c.onpointerdown=e=>{drag=[e.clientX,e.clientY,s.more.angle,s.more.elevation];c.setPointerCapture(e.pointerId);e.preventDefault()};c.onpointermove=e=>{if(!drag)return;s.more.angle=drag[2]+(e.clientX-drag[0])*.012;s.more.elevation=Math.max(.25,Math.min(1.2,drag[3]+(e.clientY-drag[1])*.007));model(ctx,p,s.more)};c.onpointerup=c.onpointercancel=()=>drag=null;}
else if(p.id===1006)candles(ctx);else if(p.id===1007)quarter(ctx);}
return {init,art,click,ok,draw,boxes,buried,gaps,symbol,dust0,dustGoal};
})();
