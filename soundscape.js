/* Original, locally synthesized mystery-school music and short feedback sounds. */
const GameSound=(()=>{
 let ctx=null,musicBus=null,fxBus=null,timer=null,next=0,step=0,enabled=true;
 try{enabled=localStorage.getItem('riddle-sound')!=='off'}catch{}
 const chord=[[50,57,62,65],[46,53,58,62],[48,55,60,64],[45,52,57,61],[50,57,62,69],[43,50,55,58],[46,53,58,65],[45,52,57,64]];
 const melody=[74,0,69,72,77,76,74,0,70,0,74,72,69,0,65,0,72,0,67,69,76,74,72,0,69,0,73,76,74,73,69,0,77,0,74,72,69,72,74,0,70,0,67,69,74,0,72,0,70,74,77,0,76,74,72,0,73,0,69,76,73,0,69,0];
 const freq=n=>440*Math.pow(2,(n-69)/12);
 function audio(){if(ctx)return true;let C=window.AudioContext||window.webkitAudioContext;if(!C)return false;ctx=new C();musicBus=ctx.createGain();musicBus.gain.value=.14;musicBus.connect(ctx.destination);fxBus=ctx.createGain();fxBus.gain.value=.23;fxBus.connect(ctx.destination);return true}
 function voice(n,t,d,v,bus,type='triangle'){if(!n||!ctx)return;let o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=freq(n);o.connect(g);g.connect(bus);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.start(t);o.stop(t+d+.03)}
 function bell(n,t,d,v,bus){voice(n,t,d,v,bus,'sine');voice(n+12,t,d*.52,v*.23,bus,'sine');voice(n+19,t,d*.23,v*.12,bus,'sine')}
 function schedule(){if(!ctx||!enabled||ctx.state!=='running'||document.hidden)return;while(next<ctx.currentTime+.24){let i=step%64,ch=chord[Math.floor(i/8)],b=i%8;let ar=[0,2,1,3,0,2,1,3][b];voice(ch[ar]+12,next,.46,.10,musicBus,'triangle');if(b===0||b===4)voice(ch[0]-12,next,.8,.15,musicBus,'sine');if(melody[i])bell(melody[i],next+.01,.7,.15,musicBus);next+=.38;step++}}
 function sync(){let btn=document.getElementById('soundBtn');if(btn){btn.innerHTML='<span>'+(enabled?'♫':'♪')+'</span> '+(enabled?'소리 켜짐':'소리 꺼짐');btn.setAttribute('aria-pressed',String(enabled));btn.title=enabled?'배경음과 효과음 끄기':'배경음과 효과음 켜기'}}
 async function start(){if(!enabled||!audio())return;if(ctx.state==='suspended')try{await ctx.resume()}catch{}if(ctx.state!=='running')return;if(!timer){next=ctx.currentTime+.06;timer=setInterval(schedule,110);schedule()}sync()}
 function toggle(){enabled=!enabled;try{localStorage.setItem('riddle-sound',enabled?'on':'off')}catch{}if(enabled){if(ctx){musicBus.gain.value=.14;fxBus.gain.value=.23}start()}else{if(timer)clearInterval(timer);timer=null;if(ctx){musicBus.gain.value=0;fxBus.gain.value=0}}sync()}
 function effect(kind='discovery',n=0){if(!enabled||!audio())return;start();let t=ctx.currentTime+.035;
 if(kind==='discovery'){bell(84,t,.48,.8,fxBus);bell(91,t+.115,.72,.65,fxBus);bell(96,t+.225,.65,.4,fxBus)}
 else if(kind==='bottle'){bell(n,t,.6,.75,fxBus)}
 else if(kind==='correct'){[72,76,79,84].forEach((p,i)=>bell(p,t+i*.10,.38,.5,fxBus))}
 else if(kind==='tap'){voice(69,t,.08,.18,fxBus,'sine')}
 else if(kind==='pour'){voice(52,t,.2,.10,fxBus,'triangle');voice(55,t+.08,.24,.10,fxBus,'sine')}
 }
 document.addEventListener('pointerdown',()=>start(),{passive:true});
 document.addEventListener('keydown',()=>start(),{passive:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){if(timer)clearInterval(timer);timer=null}else if(enabled)start()});
 return{start,toggle,effect,sync}
})();
