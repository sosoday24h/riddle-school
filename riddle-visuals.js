const RiddleV2=(()=>{
const svg=(body,v='0 0 160 130')=>'<svg viewBox="'+v+'" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+body+'</svg>';
const card=(text,body)=>'<div class="illustrated-card">'+body+'<span>'+text+'</span></div>';
const pal=['#c67354','#7296a2','#dec076','#77956d'];
const square=(cells,colors)=>svg(cells.map((x,i)=>'<rect x="'+(36+(i%2)*45)+'" y="'+(15+Math.floor(i/2)*45)+'" width="43" height="43" rx="5" fill="'+colors[x]+'" stroke="#825f3e" stroke-width="2"/>').join(''));
const stamps=(cells)=>svg('<rect x="30" y="10" width="100" height="100" rx="8" fill="#e6c48c" stroke="#8e6239" stroke-width="3"/>'+cells.map((a,i)=>a?'<text x="'+(55+i%2*50)+'" y="'+(44+Math.floor(i/2)*50)+'" text-anchor="middle" font-size="30" fill="#755139">'+a+'</text>':'').join(''));
const shape=(cells,turn=0)=>svg('<g transform="rotate('+turn+' 80 65)">'+cells.map(i=>'<rect x="'+(38+i%5*18)+'" y="'+(20+Math.floor(i/5)*18)+'" width="18" height="18" rx="2" fill="#966d44" stroke="#65492e" stroke-width="1.2"/>').join('')+'</g>');
const arrows=['↑','→','↓','←'];
const simpleArrow=d=>svg('<text x="80" y="92" text-anchor="middle" font-size="90" font-weight="bold" fill="#466b59">'+d+'</text>');
const textArt=(x)=>svg('<rect x="18" y="18" width="124" height="90" rx="8" fill="#e2c9a1" stroke="#99734a"/><text x="80" y="76" text-anchor="middle" font-size="34" font-weight="bold" fill="#6b4c31">'+x+'</text>');
const fold=(holes)=>svg('<rect x="26" y="10" width="108" height="106" rx="3" fill="#f0dfb3" stroke="#9d7a4d" stroke-width="2"/><line x1="80" y1="10" x2="80" y2="116" stroke="#a88d6b" stroke-dasharray="5 5"/>'+holes.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="9" fill="#f9f5e8" stroke="#a99373"/>').join(''));
const clock=(n)=>svg('<circle cx="80" cy="65" r="55" fill="#f8e8c3" stroke="#956c42" stroke-width="5"/>'+Array.from({length:12},(_,i)=>'<text x="'+(80+Math.sin(i*Math.PI/6)*44)+'" y="'+(69-Math.cos(i*Math.PI/6)*44)+'" font-size="10" text-anchor="middle" fill="#674b30">'+(i||12)+'</text>').join('')+'<line x1="80" y1="65" x2="80" y2="24" stroke="#5c402b" stroke-width="3"/><line x1="80" y1="65" x2="'+(80+Math.sin(n*Math.PI/6)*30)+'" y2="'+(65-Math.cos(n*Math.PI/6)*30)+'" stroke="#a75239" stroke-width="6" stroke-linecap="round"/><circle cx="80" cy="65" r="3" fill="#68482e"/>');
const books=(i)=>svg('<rect x="51" y="12" width="58" height="105" rx="5" fill="'+pal[i]+'" stroke="#775139" stroke-width="3"/><path d="M58 24H102M58 106H102" stroke="#f2d49b" stroke-width="4"/><text x="80" y="66" text-anchor="middle" font-size="20" font-weight="bold" fill="#fff3d4" transform="'+(i===2?'rotate(180 80 65)':'')+'">책</text><text x="80" y="89" text-anchor="middle" font-size="19" fill="#fff3d4">★</text>');
const credShapes={seal:[7,12,17,18,19,11,4],key:[6,7,8,12,16,17,22]};
function rotateCells(cells,t){return cells.map(i=>{let x=i%5,y=Math.floor(i/5);for(let a=0;a<t;a++){let z=x;x=4-y;y=z}return y*5+x})}
function pictureOption(p,i,s){
let v=p.visual;
if(v==='stamp')return stamps([['★','','●','▲'],['','★','▲','●'],['▲','★','●',''],['★','▲','','●']][i]);
if(v==='windows')return square([[0,1,3,2],[3,0,2,1],[0,3,1,2],[2,3,1,0]][i],pal);
if(v==='silhouette'){let paths=['M45 35H70V15H92V35H112V106H45Z','M45 35H86V15H108V35H112V106H65V92H45Z','M45 35H70V15H92V35H112V90H128V106H45Z','M45 35H65V15H86V35H112V90H128V106H45Z'];return svg('<path d="'+paths[i]+'" fill="'+pal[i]+'" stroke="#78593c" stroke-width="2"/>')}
if(v==='books')return books(i);
if(v==='fold')return fold([[[50,33],[110,33]],[[50,33],[50,94]],[[50,33],[110,94]],[[50,65],[110,65]]][i]);
if(v==='names')return svg('<rect x="14" y="27" width="132" height="70" rx="9" fill="#e4c69a" stroke="#977449" stroke-width="2"/><text x="80" y="73" font-size="27" font-weight="bold" fill="#704b31" text-anchor="middle" transform="'+(['','rotate(180 80 62)','translate(160 0) scale(-1 1)',''][i])+'">'+['린하','하린','하린','하하'][i]+'</text>');
if(v==='arrowpattern')return simpleArrow(['→','↓','←','↑'][i]);
if(v==='mirrorclock')return clock([2,4,8,10][i]);
return '';
}
const tracePoints=[[22,20],[80,20],[138,20],[138,70],[138,120],[80,120],[22,120],[22,70],[80,70]],traceEdges=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,0],[1,3],[1,8],[3,8],[5,8],[7,8]],traceKeys=traceEdges.map(e=>e.slice().sort((a,b)=>a-b).join('-'));
function art(p,s){let v=p.visual;
if(p.kind==='matches'){
let segs=[];for(let y=0;y<3;y++)for(let x=0;x<2;x++)segs.push([x,y,x+1,y]);for(let x=0;x<3;x++)for(let y=0;y<2;y++)segs.push([x,y,x,y+1]);
return '<div class="art-panel"><div class="match-board">'+segs.map((z,i)=>'<button class="matchstick '+(s.removed.includes(i)?'removed':'')+' '+(z[1]===z[3]?'horizontal':'vertical')+'" data-match="'+i+'" style="--x:'+(z[0]*40+10)+'%;--y:'+(z[1]*40+10)+'%" aria-label="성냥개비 '+(i+1)+'"></button>').join('')+'</div><div class="match-tray" data-match-tray><small>여기에 성냥개비를 끌어 놓으세요</small>'+s.removed.map(i=>'<button class="tray-stick" data-match-return="'+i+'" aria-label="성냥개비 되돌리기"></button>').join('')+'</div><p class="board-label">제거한 성냥개비 '+s.removed.length+' / 2</p></div>';
}
if(p.kind==='seat')return '<div class="art-panel"><div class="seat-table"><div class="table-top">✦</div>'+s.seats.map((n,i)=>'<button class="seat-place '+(n?'occupied':'')+'" data-seat="'+i+'" style="left:'+(50+Math.sin(i*Math.PI/3)*38)+'%;top:'+(50-Math.cos(i*Math.PI/3)*40)+'%" '+(i===0?'disabled':'')+'>'+ (n||'빈자리')+'</button>').join('')+'</div><div class="cards">'+['하린','다온','미나','서준','유나'].map(n=>'<button class="secondary '+(s.pick===n?'checked':'')+'" data-person="'+n+'" '+(s.seats.includes(n)?'disabled':'')+'>'+n+'</button>').join('')+'</div><p class="board-label">친구를 빈자리로 끌어 놓거나, 친구를 고른 뒤 빈자리를 눌러 주세요.</p></div>';
if(p.kind==='slide')return '<div class="art-panel"><div class="slide-board">'+s.slide.map((n,i)=>'<button class="slide-tile '+(n===0?'blank':'')+'" data-slide="'+i+'" '+(!n?'disabled':'')+'>'+ (n||'')+'</button>').join('')+'</div><p class="board-label">이동 '+s.moves+'회 · 빈칸 옆 타일을 끌어 놓거나 눌러 이동</p><div class="jug-buttons"><button class="secondary" data-act="resetPuzzle">처음부터</button></div></div>';
if(p.kind==='trace'){let points=tracePoints,edges=traceEdges;return '<div class="art-panel"><div class="trace-board">'+svg(edges.map(([a,b])=>'<line data-edge="'+[a,b].sort().join('-')+'" x1="'+points[a][0]+'" y1="'+points[a][1]+'" x2="'+points[b][0]+'" y2="'+points[b][1]+'" stroke="'+(s.edges.includes([a,b].sort().join('-'))?'#4d8865':'#ab9571')+'" stroke-width="6" stroke-linecap="round"/>').join(''),'0 0 160 140')+points.map(([x,y],i)=>'<button class="trace-point '+(s.trace.at(-1)===i?'current':'')+'" data-trace="'+i+'" style="left:'+(x/160*100)+'%;top:'+(y/140*100)+'%">'+String.fromCharCode(65+i)+'</button>').join('')+'</div><p class="board-label">그린 선 '+s.edges.length+' / '+traceEdges.length+'</p><div class="jug-buttons"><button class="secondary" data-act="resetPuzzle">지우고 다시 그리기</button></div></div>'}
if(p.kind==='weigh'){
const wt=a=>a.length*10+(a.includes(s.heavy)?1:0),delta=wt(s.left)-wt(s.right),ang=delta===0?0:Math.sign(-delta)*(Math.abs(delta)<2?7:13);
const former=s.scaleAngle||0;s.scaleAngle=ang;
const result=delta>0?'left':delta<0?'right':'equal';
const weights=a=>a.map(n=>'<button class="weight-token badge-medal" data-weight="'+n+'" aria-label="'+n+'번 배지"><span class="badge-ribbon"></span><span class="badge-disc"><i>✦</i><b>'+n+'</b><i>✦</i></span></button>').join('');
const pan=(side,caption)=>'<div class="weigh-side '+(s.side===side?'active':'')+'" data-drop-pan="'+side+'" style="--tilt:'+((side==='left'?-1:1)*ang*2.3)+'px;--old-tilt:'+((side==='left'?-1:1)*former*2.3)+'px"><div class="pan-stack">'+weights(s[side])+'</div><button class="pan '+(s.side===side?'chosen':'')+'" data-pan="'+side+'">'+caption+'</button><span class="pan-hanger"></span></div>';
return '<div class="art-panel"><p class="board-label">배지를 접시 위로 끌어 놓아 저울의 움직임을 관찰하세요.</p><div class="scale-apparatus interactive-scale"><div class="scale-beam" style="--angle:'+ang+'deg;--old-angle:'+former+'deg;transform:rotate('+ang+'deg)"></div><div class="scale-post"></div><div class="weigh-pans">'+pan('left','왼쪽 접시')+pan('right','오른쪽 접시')+'</div></div><div class="cards weight-stock" data-drop-stock><small>배지 보관함</small>'+weights([1,2,3,4,5,6].filter(n=>!s.left.includes(n)&&!s.right.includes(n)))+'</div><p class="board-label balance-reading" aria-live="polite">'+(result==='left'?'왼쪽이 더 무거워요':result==='right'?'오른쪽이 더 무거워요':'양쪽 무게가 같아요')+' · 기록 '+s.weighCount+' / 2</p><div class="jug-buttons"><button class="secondary" data-act="weigh" '+(s.weighCount>=2?'disabled':'')+'>이번 비교 기록</button><button class="secondary" data-act="clearPans">접시 비우기</button><button class="secondary" data-act="resetPuzzle">다시 시작</button></div><p class="board-label">더 무거운 배지를 고르세요.</p><div class="cards">'+[1,2,3,4,5,6].map(n=>'<button class="secondary '+(s.answer===String(n)?'checked':'')+'" data-weightanswer="'+n+'">'+n+'</button>').join('')+'</div></div>'}
if(p.kind==='order'){let prop=n=>PuzzleIllustrations.orderProp(p,n);return '<div class="art-panel order-art"><p class="board-label">물건을 아래 빈자리로 끌어 놓거나 순서대로 누르세요.</p><div class="cards order-stock">'+p.options.map(n=>'<button class="order-object" data-order="'+n+'" '+(s.choices.includes(n)?'disabled':'')+'>'+prop(n)+'</button>').join('')+'</div>'+(p.visual==='bottles'?'<div class="jug-buttons">'+p.options.map((n,i)=>'<button class="secondary bottle-listen" data-bottle-sound="'+i+'">♫ '+n+'</button>').join('')+'</div>':'')+'<div class="order-shelf"><div class="slots">'+Array.from({length:4},(_,i)=>'<button class="slot order-slot '+(s.choices[i]?'filled':'')+'" data-order-slot="'+i+'">'+(s.choices[i]?prop(s.choices[i]):'<small>'+(i+1)+'번 자리</small>')+'</button>').join('')+'</div></div></div>'}
if(p.kind==='rotate'){let ref=credShapes[v],variants=v==='seal'?[ref.map(i=>4-i%5+Math.floor(i/5)*5),rotateCells(ref,2),[7,12,17,18,19,11,3]]:[[6,7,8,12,17,18,22],[6,7,8,12,16,21,22],rotateCells(ref,3)];return '<div class="art-panel"><div class="reference-shape">'+card('기준 모양',shape(ref))+'</div><div class="illustrated-options">'+variants.map((c,i)=>'<div class="rotate-choice"><button class="illustrated-choice '+(s.answer===p.options[i]?'checked':'')+'" data-rotate-select="'+i+'">'+card(p.options[i],shape(c,s.rotations[i]*90))+'</button><button class="secondary" data-rotate="'+i+'">↻ 회전</button></div>').join('')+'</div></div>'}
if(p.kind==='pieces'){const symbols=['⚓','☆','★','❧','↗','⚿'];return '<div class="art-panel"><div class="crest-ref"><span>⚓</span><span>★</span><span>❧</span><span>⚿</span></div><p class="board-label">문장 모양과 같은 조각을 아래의 틀에 끌어 놓으세요.</p><div class="crest-frame">'+Array.from({length:4},(_,i)=>'<button class="piece-slot" data-piece-slot="'+i+'">'+(Number.isInteger(s.pieces[i])?symbols[s.pieces[i]]:'?')+'</button>').join('')+'</div><div class="piece-grid">'+symbols.map((x,i)=>'<button class="piece '+(s.pieces.includes(i)?'checked':'')+'" data-piece="'+i+'" '+(s.pieces.includes(i)?'disabled':'')+'><b>'+x+'</b><small>'+String.fromCharCode(65+i)+'</small>'+(i===1?'↻':'')+'</button>').join('')+'</div></div>'}
if(v==='stamp')return '<div class="art-panel reference-shape">'+card('원래 도장',stamps(['★','','●','▲']))+'</div>';
if(v==='silhouette')return '<div class="art-panel reference-shape">'+card('그림자',svg('<path d="M45 35H65V15H86V35H112V90H128V106H45Z" fill="#635c4d"/>'))+'</div>';
if(v==='footprints')return '<div class="art-panel"><div class="map-grid">'+Array.from({length:25},(_,i)=>'<div class="map-cell '+([6,7,8,12,17].includes(i)?'map-mark':'')+'">'+({6:'A',7:'B',8:'C',12:'D',17:'🐾'}[i]||'')+'</div>').join('')+'</div></div>';
if(v==='bells')return '<div class="art-panel bells-board">'+[3,4].map(n=>'<div class="bell-row"><span>🔔</span>'+Array.from({length:12},(_,i)=>'<i class="'+((i+1)%n===0?'ring':'')+'">'+(i+1)+'</i>').join('')+'</div>').join('')+'<p class="board-label">A: 4칸　 B: 6칸　 C: 8칸　 D: 12칸</p></div>';
if(v==='code')return '<div class="art-panel code-board"><div>★ = 2</div><div>☾ = 3</div><div>★ ☾ = 23</div><div>☾ ★ = ?</div></div>';
if(v==='fold')return '<div class="art-panel reference-shape">'+card('접힌 손수건',svg('<rect x="28" y="12" width="54" height="105" fill="#e9d4ac" stroke="#987a4f" stroke-width="2"/><path d="M82 12V117" stroke="#a4673b" stroke-width="3"/><circle cx="50" cy="33" r="9" fill="#faf4e0" stroke="#a58b66"/>'))+'</div>';
if(v==='mirrorclock')return '<div class="art-panel reference-shape">'+card('거울 속 시계',clock(8))+'</div>';
if(v==='arrowpattern')return '<div class="art-panel"><div class="pattern-row">'+['↑','→','↓','←','?'].map(x=>'<span>'+x+'</span>').join('')+'</div></div>';
if(v==='squares')return '<div class="art-panel reference-shape">'+svg('<path d="M40 115V35L80 5L120 35V115ZM40 35H120M80 35V115M40 75H120" stroke="#79522f" stroke-width="3.5" fill="none" stroke-linejoin="round"/>')+'</div>';
if(v==='letters')return '<div class="art-panel mini-visual"><span>✉</span><span>📚</span><span>🔑</span><span>▧</span></div>';
return '';
}
function init(s,p){Object.assign(s,{removed:[],seats:['하준','','','','',''],pick:'',slide:[2,3,6,1,5,8,4,0,7],moves:0,trace:[],edges:[],left:[],right:[],side:'left',weighCount:0,weighResult:'',heavy:Math.floor(Math.random()*6)+1,rotations:[0,0,0],pieces:[]})}
function ok(p,s){switch(p.kind){
case 'matches':{let squareSets=[[0,2,6,8],[1,3,8,10],[2,4,7,9],[3,5,9,11],[0,1,4,5,6,7,10,11]];return s.removed.length===2&&squareSets.filter(x=>x.every(i=>!s.removed.includes(i))).length===3}
case 'seat':{let a=s.seats.indexOf('하준'),b=s.seats.indexOf('하린'),c=s.seats.indexOf('다온'),d=s.seats.indexOf('미나'),e=s.seats.indexOf('서준'),adj=(x,y)=>Math.abs(x-y)===1||Math.abs(x-y)===5;return s.seats.every(Boolean)&&b===3&&adj(a,c)&&adj(c,d)&&Math.abs(e-c)===3}
case 'slide':return s.slide.join(',')==='1,2,3,4,5,6,7,8,0';
case 'trace':return s.edges.length===traceEdges.length;
case 'weigh':return s.weighCount>0&&s.weighCount<=2&&s.answer===String(s.heavy);
case 'order':return s.choices.join(',')===p.answer;
case 'pieces':return s.pieces.filter(Number.isInteger).length===4&&[0,2,3,5].every(x=>s.pieces.includes(x));
case 'picture':case 'rotate':return s.answer===p.answer;
default:return null}}
function click(d,s,p,render){if(s.good)return false;
if(d.match!==undefined){let i=+d.match;s.removed.includes(i)?s.removed=s.removed.filter(x=>x!==i):s.removed.length<2&&s.removed.push(i)}
else if(d.person!==undefined)s.pick=d.person;
else if(d.seat!==undefined){let i=+d.seat;if(s.seats[i])s.seats[i]='';else if(s.pick&&!s.seats.includes(s.pick)){s.seats[i]=s.pick;s.pick=''}}
else if(d.slide!==undefined){let i=+d.slide,j=s.slide.indexOf(0);if(Math.abs(i%3-j%3)+Math.abs(Math.floor(i/3)-Math.floor(j/3))===1){[s.slide[i],s.slide[j]]=[s.slide[j],s.slide[i]];s.moves++}}
else if(d.trace!==undefined){let i=+d.trace;if(!s.trace.length)s.trace.push(i);else{let a=s.trace.at(-1),key=[a,i].sort().join('-');if(traceKeys.includes(key)&&!s.edges.includes(key)){s.edges.push(key);s.trace.push(i)}}}
else if(d.pan!==undefined)s.side=d.pan;
else if(d.weight!==undefined){let n=+d.weight;if(s.left.includes(n))s.left=s.left.filter(x=>x!==n);else if(s.right.includes(n))s.right=s.right.filter(x=>x!==n);else s[s.side].push(n);s.weighResult='';s.feedback=''}
else if(d.weightanswer!==undefined)s.answer=d.weightanswer;
else if(d.order!==undefined){if(!s.choices.includes(d.order)){let i=Array.from({length:4},(_,i)=>i).find(i=>!s.choices[i]);if(i!==undefined)s.choices[i]=d.order}}
else if(d.orderSlot!==undefined)s.choices[+d.orderSlot]='';
else if(d.rotate!==undefined)s.rotations[+d.rotate]=(s.rotations[+d.rotate]+1)%4;
else if(d.rotateSelect!==undefined)s.answer=p.options[+d.rotateSelect];
else if(d.piece!==undefined){let i=+d.piece,slot=Array.from({length:4},(_,j)=>j).find(j=>!Number.isInteger(s.pieces[j]));if(slot!==undefined&&!s.pieces.includes(i))s.pieces[slot]=i}
else if(d.pieceSlot!==undefined)delete s.pieces[+d.pieceSlot]
else if(d.matchReturn!==undefined)s.removed=s.removed.filter(x=>x!==+d.matchReturn)
else if(d.act==='weigh'){if(s.weighCount<2&&s.left.length&&s.right.length&&s.left.length===s.right.length){let wt=a=>a.length*10+(a.includes(s.heavy)?1:0);s.weighResult=wt(s.left)>wt(s.right)?'left':wt(s.left)<wt(s.right)?'right':'equal';s.weighCount++;s.feedback=''}else s.feedback='양쪽에 같은 수의 배지를 올려 주세요.'}
else if(d.act==='clearPans'){s.left=[];s.right=[];s.weighResult=''}
else return false;
render();return true}
return {art,init,ok,click,pictureOption};
})();
