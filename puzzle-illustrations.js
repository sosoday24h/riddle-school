/* Original explanatory visuals for text-led riddles; none displays the unknown answer. */
const PuzzleIllustrations=(()=>{
 const panel=(html,caption='')=>'<div class="art-panel story-diagram">'+html+(caption?'<p class="board-label">'+caption+'</p>':'')+'</div>';
 const key=(color='gold')=>'<span class="key-prop '+color+'" aria-hidden="true"><i></i><b></b><em></em></span>';
 const chocolate=()=>'<i class="chocolate-piece" aria-hidden="true"></i>';
 const windowProp=()=>'<i class="window-prop" aria-hidden="true"></i>';
 const flower=()=>'<span class="flower-prop" aria-hidden="true">'+Array.from({length:5},(_,i)=>'<i style="--rot:'+i*72+'deg"></i>').join('')+'<b></b></span>';
 const pot=(n)=>'<span class="flowerpot-prop" style="--pot:'+({초록:'#68936a',노랑:'#d8ae58',빨강:'#b96b54',파랑:'#6391aa'}[n]||'#b48959')+'"><i></i><i></i><i></i><b></b></span>';
 const bottle=(i)=>'<span class="glass-prop"><i style="--waterheight:'+([55,20,82,36][i])+'%"></i></span>';
 function art(p){
  switch(p.title){
  case '세 장의 초대장':return panel('<div class="prop-row invite-scene"><div><span class="book-prop"><i></i></span><span class="envelope-prop"></span><b>책 위</b></div><div><span class="window-prop large"></span><span class="envelope-prop"></span><b>창문 옆</b></div><div>'+key()+'<span class="envelope-prop"></span><b>열쇠 옆</b></div></div>');
  case '비 오는 날의 우산':return panel('<div class="rain-scene"><span class="cloud-prop"></span><span class="rain-strokes"></span><span class="umbrella-prop"><i></i></span><span class="student-prop">🧒</span><div class="ground"></div></div>','비 오는 날의 운동장');
  case '반쯤 잠긴 문':return panel('<div class="prop-row locked-scene"><div><span class="drawer-prop"><i></i><i></i><b>🔒</b></span><b>잠긴 서랍</b></div><div class="ring-prop">'+key()+'<b>열쇠고리</b></div><div><span class="door-prop"><i></i></span><b>문</b></div></div>');
  case '마지막 초콜릿':return panel('<div class="prop-row chocolate-flow"><div><span class="closed-chocolate">?</span><b>처음 상자</b></div><span class="flow-chevron">›</span><div><span class="half-chocolate">반</span><b>친구에게 나누기</b></div><span class="flow-chevron">›</span><div><span class="chocolate-tray">'+Array.from({length:5},chocolate).join('')+'</span><b>남은 5개</b><small>2개를 먹었어요</small></div></div>');
  case '비밀 통로의 세 열쇠':return panel('<div class="prop-row key-row"><div>'+key('gold')+'<b>금색</b></div><div>'+key('silver')+'<b>은색</b></div><div>'+key('copper')+'<b>구리색</b></div></div><div class="lock-slots"><span>1</span><span>2</span></div>','서로 다른 열쇠를 순서대로 꽂는 금고');
  case '토끼와 닭의 마당':return panel('<div class="animal-figures"><div><span class="animal-emoji">🐇</span><b>토끼</b><span>다리 4개</span></div><div><span class="animal-emoji">🐔</span><b>닭</b><span>다리 2개</span></div></div><div class="animal-count">'+Array.from({length:8},()=>'<i>?</i>').join('')+'</div><p class="diagram-total">모두 8마리 · 다리 22개</p>');
  case '종이 왕관':return panel('<div class="flower-examples"><div>'+flower()+'<b>꽃 1개 · 잎 5장</b></div><div><span class="flower-pair">'+flower()+flower()+'</span><b>꽃 2개 · 잎 9장</b></div><div class="flower-question">꽃 4개<strong>?</strong></div></div>');
  case '나무 다리의 판자':return panel('<div class="plank-prop"></div><div class="plank-destination">'+Array.from({length:6},()=>'<span></span>').join('')+'</div>','긴 판자 한 개 → 같은 크기의 여섯 조각');
  case '빨간 리본의 비밀':return panel('<div class="ribbon-diagram"><div><b>빨간 리본</b><span class="ribbon-red"><i>?</i><em>3cm 더 길어요</em></span></div><div><b>파란 리본</b><span class="ribbon-blue">?</span></div><div><b>파란 리본</b><span class="ribbon-blue">?</span></div></div><p class="diagram-total">세 리본의 길이 합 21cm</p>');
  case '교실 창문 배치':return panel('<div class="window-wall">'+Array.from({length:6},windowProp).join('')+'</div><div class="diagram-total">각 창문의 넓이를 두 배로</div>');
  default:return '';
 }}
 function orderProp(p,n){if(p.visual==='bottles')return bottle('ABCD'.indexOf(n))+'<small>'+n+'</small>';if(p.visual==='pots')return pot(n)+'<small>'+n+'</small>';return n}
 return{art,orderProp}
})();
