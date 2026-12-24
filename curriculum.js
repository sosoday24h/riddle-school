// 2026 grade-six curriculum. Category codes are stable and separate from puzzle IDs.
const UNIT_GROUPS=[
 {name:'6학년 1학기',units:[['61-1','분수의 나눗셈'],['61-2','각기둥과 각뿔'],['61-3','소수의 나눗셈'],['61-4','비와 비율'],['61-5','여러 가지 그래프'],['61-6','직육면체의 겉넓이와 부피']]},
 {name:'6학년 2학기',units:[['62-1','분수의 나눗셈'],['62-2','소수의 나눗셈'],['62-3','공간과 입체'],['62-4','비례식과 비례배분'],['62-5','원의 넓이'],['62-6','원기둥, 원뿔, 구']]},
 {name:'교과 복습 · 창의 사고력',units:[['extra-logic','조건 추리와 경우의 수'],['extra-shape','평면도형과 공간 감각'],['extra-count','수와 규칙 · 계산 추리'],['extra-measure','측정과 실험 · 문제 해결']]}
];
const UNIT_IDS=UNIT_GROUPS.flatMap(g=>g.units.map(([id])=>id));
const UNIT_LABELS=Object.fromEntries(UNIT_GROUPS.flatMap(g=>g.units.map(([id,name],i)=>[id,g.name.startsWith('6학년')?g.name+' '+(i+1)+'단원 · '+name:name])));
const unitMap={
 1:'extra-logic',2:'extra-count',3:'extra-measure',4:'extra-logic',5:'extra-measure',6:'extra-shape',7:'extra-count',8:'62-4',9:'extra-shape',10:'extra-logic',11:'extra-count',12:'extra-count',13:'extra-shape',14:'extra-count',15:'extra-logic',16:'extra-count',17:'62-4',18:'61-4',19:'61-2',20:'61-4',21:'61-4',22:'extra-count',23:'extra-measure',24:'extra-count',25:'extra-logic',26:'extra-count',27:'62-4',28:'extra-count',29:'extra-count',30:'extra-logic',
 101:'extra-shape',102:'extra-logic',103:'extra-shape',104:'extra-shape',105:'extra-shape',106:'extra-shape',107:'extra-logic',108:'extra-shape',109:'extra-logic',110:'extra-shape',111:'extra-shape',112:'extra-measure',113:'extra-measure',114:'extra-measure',115:'extra-shape',116:'extra-logic',117:'extra-logic',118:'extra-logic',119:'extra-count',120:'extra-shape',121:'extra-count',122:'extra-shape',123:'extra-logic',124:'extra-shape',125:'extra-count',126:'extra-shape',127:'extra-shape',128:'extra-logic',129:'extra-count',130:'extra-logic',131:'extra-count',132:'extra-count',133:'extra-measure',134:'extra-count',135:'extra-shape'
};
P.forEach(p=>p.unit=unitMap[p.id]||'extra-logic');
const curriculumQuestions=[
 ['61-1','미술실의 물감','미술실에 물감 3/4L가 있습니다. 같은 양을 담은 컵 3개로 나누었더니 물감이 하나도 남지 않았어요. 컵 한 개에는 몇 L가 들어갔을까요?','1/4 L',['1/4 L','1/3 L','3/4 L','1/12 L'],['3/4L를 똑같이 3묶음으로 나눈다고 생각해 보세요.','1/4L가 3개 모이면 3/4L예요.'],'3/4 ÷ 3 = 1/4L.','portion','3/4 L|3개의 컵'],
 ['61-1','책갈피의 재료','긴 가죽끈 5/6m를 같은 길이로 5명에게 남김없이 나누려고 합니다. 한 명의 끈은 몇 m인가요?','1/6 m',['1/5 m','1/6 m','5/6 m','1/30 m'],['5/6은 1/6이 다섯 개 있는 양이에요.','다섯 명에게 똑같이 나누어 보세요.'],'5/6 ÷ 5 = 1/6m.','portion','5/6 m|5명의 학생'],
 ['61-2','삼각 기둥의 자물쇠','삼각기둥처럼 생긴 비밀 상자의 모든 모서리를 따라 금빛 끈을 붙일 거예요. 모서리는 모두 몇 개인가요?','9',[],['위쪽과 아래쪽의 삼각형 모서리를 각각 세어 보세요.','두 삼각형을 잇는 모서리도 있어요.'],'3+3+3=9개예요.','prism','삼각기둥'],
 ['61-2','지붕 모형의 단서','밑면이 사각형이고 꼭짓점 하나로 뾰족하게 모이는 모형이에요. 밑면을 포함한 면은 모두 몇 개일까요?','5',[],['밑면이 한 개라는 점을 기억하세요.','밑면의 각 변마다 삼각형 옆면이 하나씩 있어요.'],'사각형 1면과 삼각형 4면, 모두 5면.','pyramid','사각뿔'],
 ['61-3','향수 공방의 비밀','향기 물 2.4L를 똑같은 병 6개에 나누어 담았습니다. 한 병의 양은 몇 L일까요?','0.4',[],['2.4L를 0.1L 단위로 나타내 보세요.','24개의 0.1L를 6개 병에 나누세요.'],'2.4 ÷ 6 = 0.4L.','portion','2.4 L|6개의 병'],
 ['61-3','표지판의 나사','같은 무게의 나사 8개가 3.6g입니다. 나사 한 개의 무게는 몇 g일까요?','0.45',[],['3.6을 3.60이라고 써도 크기는 같아요.','360개의 0.01g을 8묶음으로 나눠 보세요.'],'3.60 ÷ 8 = 0.45g.','portion','3.6 g|8개의 나사'],
 ['61-4','푸른 물방울의 비율','약병에 든 20개의 구슬 중 푸른 구슬은 7개입니다. 푸른 구슬의 비율을 백분율로 나타내면 몇 %일까요?','35',[],['전체 구슬 수가 기준량이에요.','7을 20으로 나누고 100을 곱해 보세요.'],'7÷20×100=35%.','beads','7|13'],
 ['61-4','축제 표 판매소','첫째 날 초대권 80장 중 60장을 팔았어요. 둘째 날에는 100장 중 72장을 팔았습니다. 판매한 비율이 더 높은 날은 언제인가요?','첫째 날',['첫째 날','둘째 날','같다'],['팔린 장수만 비교하면 안 돼요.','각각 판매량을 전체 장수로 나누어 비교하세요.'],'첫째 날 75%, 둘째 날 72%이므로 첫째 날.','fractioncompare','60 / 80|72 / 100'],
 ['61-5','도서관 인기 책','도서관 방문자 40명의 선호 분야를 띠그래프로 나타냈어요. 추리책이 35%라면 추리책을 고른 학생은 몇 명인가요?','14',[],['전체 인원은 40명이에요.','35%를 0.35로 바꾸어 전체에 곱하세요.'],'40×0.35=14명.','bargraph','35|25|40'],
 ['61-5','동물 돌봄 설문','60명이 좋아하는 동물을 원그래프로 나타냈어요. 강아지 40%, 토끼 30%, 고양이는 나머지입니다. 고양이를 고른 사람은 몇 명인가요?','18',[],['원 전체는 100%예요.','남은 비율을 먼저 구해 보세요.'],'100-40-30=30%, 60×0.3=18명.','piegraph','40|30|?'],
 ['61-6','고양이의 비밀 상자','가로 6cm, 세로 4cm, 높이 3cm인 직육면체 상자에 1cm³ 정육면체를 빈틈없이 넣어요. 모두 몇 개가 들어갈까요?','72',[],['한 층에 몇 개가 들어갈까요?','층의 수는 높이와 같아요.'],'6×4×3=72개.','box','6|4|3'],
 ['61-6','선물 상자의 포장지','가로 5cm, 세로 3cm, 높이 2cm인 직육면체 상자의 겹치는 부분 없이 겉 전체를 포장하려고 해요. 포장지 넓이는 몇 cm²인가요?','62',[],['마주 보는 면의 크기가 같아요.','서로 다른 세 면의 넓이를 더한 뒤 두 배 하세요.'],'2×(5×3+3×2+5×2)=62cm².','box','5|3|2'],
 ['62-1','비밀 온실의 물병','3/4L의 물을 1/8L씩 담는 작은 병에 남김없이 나눠 담습니다. 몇 병이 필요할까요?','6',[],['3/4L가 1/8L 몇 개와 같은지 생각해 봐요.','3/4의 분모를 8로 바꿔 보세요.'],'3/4 ÷ 1/8=6병.','portion','3/4 L|한 병 1/8 L'],
 ['62-1','리본 조각의 암호','길이 2m인 리본을 2/5m씩 잘라 장식하려고 합니다. 모두 몇 조각을 얻을까요?','5',[],['2m를 1/5m 단위로 바꾸어 보세요.','2/5m씩 묶어 보세요.'],'2 ÷ 2/5 = 5조각.','ribbon','2 m|한 조각 2/5 m'],
 ['62-2','숨겨진 잉크병','비밀 잉크 4.2L를 0.6L씩 병에 담으려고 해요. 빈 병은 몇 개가 필요할까요?','7',[],['두 양을 모두 0.1L 단위로 바꾸어 보세요.','42÷6으로 생각해 볼 수 있어요.'],'4.2÷0.6=7개.','portion','4.2 L|한 병 0.6 L'],
 ['62-2','별관의 금속 추','같은 추 한 개가 0.25kg입니다. 추 전체의 무게가 1.5kg이라면 추는 몇 개 있나요?','6',[],['1.5와 0.25의 소수점 자리를 맞춰 보세요.','150÷25로 바꾸면 쉬워요.'],'1.5÷0.25=6개.','portion','1.5 kg|한 개 0.25 kg'],
 ['62-3','사라진 쌓기나무','쌓기나무 모형을 위에서 보니 네 칸이 모두 채워져 있어요. 각 칸의 높이는 그림과 같습니다. 쌓기나무는 모두 몇 개인가요?','8',[],['위에서 본 칸 하나에 나무가 여러 개 쌓일 수 있어요.','네 칸의 높이를 모두 더해 보세요.'],'1+3+2+2=8개.','stack','1|3|2|2'],
 ['62-3','파수꾼의 전망대','아래 그림은 모형의 위에서 본 모양과 각 칸의 높이입니다. 그림 아래쪽에서 정면으로 보았을 때 왼쪽과 오른쪽의 높이는 각각 얼마인가요?','3, 2',['3, 2','1, 2','3, 1','4, 3'],['앞뒤가 겹쳐서 보이는 칸이 있어요.','각 열에서 가장 높은 높이를 찾으세요.'],'왼쪽 열은 max(1,3)=3, 오른쪽은 max(2,1)=2.','stack','1|2|3|1'],
 ['62-4','학생회의 보물 분배','전시회에서 받은 금빛 토큰 48개를 미술부와 음악부에 5:3으로 나누려 해요. 미술부는 몇 개를 받나요?','30',[],['전체를 5+3개의 같은 묶음으로 생각하세요.','한 묶음의 토큰 수를 먼저 구하세요.'],'48÷8×5=30개.','ratio','5|3|48'],
 ['62-4','비밀 지도 축척','지도에서 학교와 별관의 거리는 3cm이고 실제 거리는 150m입니다. 지도에서 5cm 떨어진 운동장은 실제로 몇 m 떨어져 있나요?','250',[],['지도 1cm에 해당하는 실제 거리를 먼저 구해 봐요.','150÷3한 값을 5배 하세요.'],'150÷3×5=250m.','ribbon','3 cm = 150 m|5 cm = ? m'],
 ['62-5','정원 연못의 비밀','반지름이 5m인 원형 연못의 넓이는 몇 m²인가요? 원주율은 3.14로 계산해 주세요.','78.5',[],['지름이 아니라 반지름을 사용해요.','반지름×반지름×원주율.'],'5×5×3.14=78.5m².','circle','5 m'],
 ['62-5','원형 정원의 울타리','지름이 10m인 원형 정원의 둘레에 울타리를 만들려 해요. 입구 2m는 비워 둡니다. 울타리는 몇 m 필요할까요? 원주율은 3.14입니다.','29.4',[],['먼저 원 전체의 둘레를 구하세요.','울타리를 설치하지 않는 입구 2m를 빼야 해요.'],'10×3.14-2=29.4m.','circle','지름 10 m'],
 ['62-6','모자 장식 공방','원기둥 모양 통의 옆면을 잘라 펼쳤습니다. 옆면의 전개도는 어떤 모양일까요?','직사각형',['삼각형','원','직사각형','오각형'],['곡면을 끊지 않고 펼친다고 생각해 보세요.','위아래의 원은 밑면이고, 그 사이를 둘러싼 면이에요.'],'원기둥의 옆면을 펼치면 직사각형이 됩니다.','solids','원기둥'],
 ['62-6','굴러가는 마법 공','원기둥, 원뿔, 구 모형을 평평한 책상에서 살짝 밀어 보았습니다. 어느 방향으로 굴려도 항상 같은 모양이며 평평한 면이 없는 것은 무엇인가요?','구',['원기둥','원뿔','구'],['평평한 밑면이 있는지 살펴보세요.','모든 방향에서 둥근 물체를 찾아보세요.'],'구에는 평평한 면이 없고 모든 방향으로 굴릴 수 있어요.','solids','모두']
];
curriculumQuestions.forEach(([unit,title,q,a,opts,hint,solution,diagram,data])=>r(title,UNIT_LABELS[unit],q,opts.length?'choice':'number',a,opts,[...hint,hint[1]],solution,'',{unit,diagram,data,strategy:'그림으로 나타내기 · 식 만들기 · 검토하기'}));
function curriculumArt(p){
 if(!p.diagram)return '';
 const v=p.data.split('|'),rep=(n,f)=>Array.from({length:n},f).join(''),lab=t=>'<b class="diagram-note">'+t+'</b>';
 let h='';
 switch(p.diagram){
 case 'portion':h='<div class="curr-flow"><div class="curr-vessel">✧<b>'+v[0]+'</b></div><span>⇢</span><div class="curr-vessel empty">?<b>'+v[1]+'</b></div></div>';break;
 case 'prism':h='<div class="curr-prism"><i></i><i></i><i></i></div>'+lab(v[0]);break;
 case 'pyramid':h='<div class="curr-pyramid"><i></i><i></i></div>'+lab(v[0]);break;
 case 'beads':h='<div class="curr-beads">'+rep(+v[0]+ +v[1],(_,i)=>'<i class="'+(i<+v[0]?'blue':'gold')+'"></i>')+'</div>'+lab('푸른 구슬 '+v[0]+'개 · 나머지 '+v[1]+'개');break;
 case 'fractioncompare':h='<div class="curr-fraction">'+v.map((x,i)=>'<div><b>'+(i+1)+'일차 · '+x+'</b><i style="--fill:'+([75,72][i])+'%"></i></div>').join('')+'</div>';break;
 case 'bargraph':h='<div class="curr-bar"><i style="width:35%">추리 35%</i><i style="width:25%">과학 25%</i><i style="width:40%">모험 40%</i></div>'+lab('전체 방문자 40명');break;
 case 'piegraph':h='<div class="curr-pie-row"><div class="curr-pie"></div><div>🟠 강아지 40%<br>🟢 토끼 30%<br>🔵 고양이 ?%</div></div>'+lab('전체 응답자 60명');break;
 case 'box':h='<div class="curr-box-wrap"><div class="curr-box"><i></i><i></i><i></i><span class="box-w">'+v[0]+' cm</span><span class="box-d">'+v[1]+' cm</span><span class="box-h">'+v[2]+' cm</span></div></div>';break;
 case 'ribbon':h='<div class="curr-ribbons"><div>'+v[0]+'</div><div>'+v[1]+'</div></div>';break;
 case 'stack':h='<div class="curr-stacks">'+v.map(n=>'<div><span>'+rep(+n,()=>'<i></i>')+'</span><b>'+n+'</b></div>').join('')+'</div>'+lab('위에서 본 네 칸 · 각 칸의 높이')+'<small class="diagram-note">↑ 앞에서 보기</small>';break;
 case 'ratio':h='<div class="curr-ratio">'+rep(+v[0],()=>'<i></i>')+rep(+v[1],()=>'<i class="green"></i>')+'</div>'+lab('미술부 '+v[0]+' : 음악부 '+v[1]+' · 전체 '+v[2]+'개');break;
 case 'circle':h='<div class="curr-circle"><span>'+v[0]+'</span><i class="'+(v[0].startsWith('지름')?'diameter':'')+'"></i></div>';break;
 case 'solids':h='<div class="curr-solids"><div><i class="cylinder"></i><b>원기둥</b></div>'+(v[0]==='모두'?'<div><i class="cone"></i><b>원뿔</b></div><div><i class="sphere"></i><b>구</b></div>':'')+'</div>';break;
 }
 return '<div class="art-panel curriculum-art">'+h+'</div>';
}
