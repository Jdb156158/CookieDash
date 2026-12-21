'use strict';
const play=$('#play'),pause=$('#pause'),sound=$('#sound'),back=$('#back'),statusText=$('[role=status]');
const total=30,fly=.19;
let audio,audible=true,best=0,pressed=false;
try{best=Number(localStorage.getItem('cookie-dash-best'))||0}catch{}
function startAudio(){
 if(!audible||!window.AudioContext)return;
 audio??=new AudioContext();
 if(audio.state==='suspended')audio.resume()
}
function tone(f,to,seconds,delay=0,gain=.056,wave='sine'){
 if(!audio||!audible)return;
 const o=audio.createOscillator(),v=audio.createGain(),t=audio.currentTime+delay;
 o.type=wave;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(to,t+seconds);
 v.gain.setValueAtTime(.001,t);v.gain.exponentialRampToValueAtTime(gain,t+.009);v.gain.exponentialRampToValueAtTime(.001,t+seconds);
 o.connect(v).connect(audio.destination);o.start(t);o.stop(t+seconds)
}
function chime(notes){notes.forEach((f,i)=>tone(f,f,.28,.095*i))}
function layout(){
 const size=min(innerWidth/W,innerHeight/H);
 $('main').style.width=W*size+'px';$('main').style.height=H*size+'px';
 $('#ui').style.transform='scale('+size+')';
 const k=clamp(size*devicePixelRatio,1,3);
 canvas.width=Math.round(W*k);canvas.height=Math.round(H*k);
 c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
 c.lineCap=c.lineJoin='round'
}
window.addEventListener('resize',layout);
layout();
let mode='home',elapsed=0,remaining=total,saved=0,lost=0,next=0,finish=0,finalAge=0;
let hand=null;
let runners=[],escapees=[],slots=[null,null,null],effects=[],record=false;
function menu(name){
 mode=name;pressed=false;hand=null;canvas.style.cursor='default';
 const playing=name==='play';
 play.hidden=playing;pause.hidden=!playing;back.hidden=playing||name==='home';
 play.textContent={home:'开始游戏',paused:'继续游戏',result:'再来一局'}[name]||'';
 play.style.top=(name==='home'?601:546)+'px';
 sound.style.left=(playing?163:189)+'px';
 statusText.textContent=name==='result'?'抓到 '+saved+' 块，逃走 '+lost+' 块。':name==='paused'?'已暂停':''
}
function reset(){
 runners=[];escapees=[];slots=[null,null,null];effects=[];
 remaining=total;saved=lost=finish=elapsed=finalAge=0;next=.14;record=false
}
function start(){
 startAudio();
 if(mode!=='paused')reset();
 menu('play');chime([523,659,784])
}
play.onpointerdown=()=>pressed=true;
window.addEventListener('pointerup',()=>pressed=false);
window.addEventListener('pointercancel',()=>pressed=false);
play.onclick=start;
pause.onclick=()=>menu('paused');
back.onclick=()=>{reset();menu('home')};
sound.onclick=()=>{
 audible=!audible;sound.setAttribute('aria-label',audible?'关闭音效':'开启音效');
 if(audible){startAudio();tone(690,920,.16)}
};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='play')menu('paused')});
window.addEventListener('keydown',e=>{
 if(e.repeat||e.target.tagName==='BUTTON'&&e.key==='Enter')return;
 if(e.code==='Space'||e.key==='Escape'){
  e.preventDefault();
  if(mode==='play')menu('paused');
  else if(mode==='paused'||e.code==='Space')start()
 }
 if(e.key.toLowerCase()==='m')sound.click()
});
function effect(type,x,y,text='',duration=.7){
 effects.push({type,x,y,text,age:0,duration})
}
function spawn(){
 const id=total-remaining,k=id/29;
 remaining--;
 runners.push({id,d:0,x:93,y:754,speed:(90+63*k)*(.9+Math.random()*.29),z:Math.random()*TAU});
 next+=id<2?1.54:1.1-.56*k+Math.random()*.15;
 tone(415+id%4*38,690,.1,0,.019,'triangle')
}
function drop(x,y){
 if(mode!=='play'||finish||y<101||y>762)return;
 const i=slots.indexOf(null);
 if(i<0){
  if(!effects.some(e=>e.type==='wait')){
   effect('wait',302,699,'等罩子飞回来',.6);tone(230,164,.12)
  }
  return
 }
 startAudio();
 slots[i]={x:clamp(x,28,392),y:clamp(y,133,749),age:0,caught:null};
 tone(750,156,fly,0,.047,'triangle')
}
function pointer(e){
 const r=canvas.getBoundingClientRect();
 const x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
 if(mode==='play'&&e.pointerType==='mouse'&&y>100&&y<763){
  hand={x,y,t:e.type==='pointerdown'?clock:hand?.t??-1};canvas.style.cursor='none'
 }else{hand=null;canvas.style.cursor='default'}
 if(e.type==='pointerdown'&&e.button===0)drop(x,y)
}
canvas.onpointerdown=canvas.onpointermove=pointer;
canvas.onpointerleave=()=>{hand=null};
function land(b){
 // Judge the moving cookies at impact. A single dome can collect a whole group.
 b.caught=runners.filter(a=>hypot((a.x-b.x)/49,(a.y-b.y)/45)<1);
 runners=runners.filter(a=>!b.caught.includes(a));
 const n=b.caught.length;
 // Choose the free side of the flour trail so latecomers run around the glass.
 const near=road.reduce((a,p)=>(a.x-b.x)**2+(a.y-b.y)**2 < (p.x-b.x)**2+(p.y-b.y)**2?a:p);
 const heading=track(near.l).angle;
 const gap=(near.y-b.y)*cos(heading)-(near.x-b.x)*sin(heading);
 b.d=near.l;
 const side=abs(gap)>10?Math.sign(gap):Math.sign((414-near.y)*cos(heading)-(210-near.x)*sin(heading))||1;
 b.detour=side*max(0,65-abs(gap));
 saved+=n;
 b.stay=n?1.18:.43;
 effect(n?'hit':'miss',b.x,b.y,n?'+'+n:'扑空',n?.77:.48);
 if(n){
  tone(250,80,.09);chime(n>1?[784,988,1318,1568]:[784,1175]);
  statusText.textContent='抓到 '+saved+' 块'
 }else tone(270,104,.17,0,.065,'triangle')
}
function escape(a){
 lost++;escapees.push({x:a.x,y:a.y,id:a.id,age:0});
 effect('lost',40+38*(3-lost),35,'−1',.72);tone(695,220,.44);tone(390,132,.35,.12);
 statusText.textContent='逃跑了 '+lost+' 块'
}
function guideRunner(a,dt){
 const p=track(a.d),dx=cos(p.angle),dy=sin(p.angle);
 let offset=14*sin(a.z+elapsed*2.4)+5*sin(a.d*.04);
 for(const b of slots){
  if(!b?.caught||!b.detour)continue;
  const dist=abs(b.d-a.d)/100;
  if(dist>=1)continue;
  const weight=(1-dist**2)**2*clamp((fly+b.stay+.18-b.age)/.18);
  offset=mix(offset,b.detour,weight)
 }
 for(const other of runners){
  if(other===a||abs(a.d-other.d)>=42)continue;
  const spread=19*(1-abs(a.d-other.d)/42);
  offset+=a.id>other.id?spread:-spread
 }
 a.lane=mix(a.lane||0,clamp(offset,-76,76),min(1,dt*23));
 const drift=a.lane*clamp(min((lengthPx-a.d)/42,a.d/48));
 a.x=clamp(p.x-dy*drift,21,399);a.y=clamp(p.y+dx*drift,137,752);
 a.dx=dx
}
function moveDomes(dt){
 slots.forEach((b,i)=>{
  if(!b)return;
  if(finish&&!b.caught){slots[i]=null;return}
  b.age+=dt;
  if(b.age>=fly&&!b.caught)land(b);
  if(b.caught&&b.age>=fly+b.stay+.4)slots[i]=null
 });
}
function update(dt){
 if(mode!=='play'){
  if(mode==='result')finalAge+=dt;
  return
 }
 for(let f of effects)f.age+=dt;
 effects=effects.filter(f=>f.age<f.duration);
 for(let f of escapees)f.age+=dt;
 if(finish){
  moveDomes(dt);
  finish-=dt;
  if(finish<=0){
   record=saved>best;
   if(record){
    best=saved;
    try{localStorage.setItem('cookie-dash-best',best)}catch{}
   }
   menu('result');chime(lost===3?[440,349,330,262]:[523,659,784,1047,1319])
  }
  return
 }
 elapsed+=dt;next-=dt;
 if(remaining&&next<=0)spawn();
 for(const a of runners){
  const stride=sin(elapsed*5.4+a.z);
  a.d+=a.speed*dt*(1+.24*stride+.12*sin(a.z+elapsed*2.1));
 }
 for(const a of runners)guideRunner(a,dt);
 moveDomes(dt);
 for(const a of runners){
  if(a.d>=lengthPx&&lost<3)escape(a)
 }
 runners=runners.filter(a=>a.d<lengthPx);
 if(lost===3||saved+lost===total){
  finish=.91;
  for(const b of slots)if(b?.caught)b.stay=min(b.stay,b.age-fly+.41)
 }
}
function drawRun(a){
 const k=clamp(a.d/60),t=elapsed*14+a.id*1.64;
 shadow(a.x,a.y+21,26,7,.58);
 local(a.x,a.y-abs(sin(t))*4,0,.65+.19*k);
 if(k===1){
  local(0,0,Math.atan2(a.dy,a.dx));
  for(let i=0;i<3;i++){
   let x=-24-5*sin(t+i),y=(i-1)*8;
   path('M'+x+' '+y+'h-'+(7+4*sin(t+i)),null,i===1?'#fffbe4':'#a45727aa',2.5)
  }
  end()
 }
 cookie(0,0,1,a.id,sin(t),'run',a.dx*.21+.085*sin(t*.5));end()
}
function dome(b,i){
 const t=b.age;
 if(!b.caught){
  local(b.x,b.y);
  c.setLineDash([6,5]);oval(0,6,44,22,'#ffee9780','#985023',2.4);oval(0,5,43,21,null,'white',2);end();
  const d=t/fly,y=b.y-210*(1-d*d);
  for(let j=-1;j<=1;j++){
   path('M'+(b.x+26*j)+' '+(y-47)+'v-'+(j?28:53),null,'#c46b32',4);
   path('M'+(b.x+26*j)+' '+(y-47)+'v-'+(j?28:53),null,'#fff8dd',2.5)
  }
  glass(b.x,y,1.1+.17*(1-d));return
 }
 const age=t-fly,p=clamp((age-b.stay)/.4),f=p*p*(3-2*p);
 const x=mix(b.x,267+i*53,f),y=mix(b.y,748,f)-124*sin(PI*p);
 const bump=sin(age*33)*Math.exp(-11*age),size=1.05-.38*f;
 shadow(x,y+16,61*size,17*size,.54);
 local(x,y,0,size*(1+bump*.2),size*(1-bump*.25));
 const n=b.caught.length;
 for(let j=0;j<n;j++){
  const k=n===1?.69:n===2?.54:.4;
  cookie(((j+.5)/n-.5)*57,-5+sin(age*11+j)*2,k,b.caught[j].id,0,'caught',.12*sin(age*21+j))
 }
 glass(0,0,1);end()
}
function fx(e){
 const p=e.age/e.duration,opacity=clamp((1-p)*4);
 local(e.x,e.y);c.globalAlpha=opacity;
 if(e.type==='hit'||e.type==='miss'){
  for(let i=0;i<12;i++){
   const a=i*TAU/12,d=28+43*Math.sqrt(p);
   if(i%2&&e.type==='hit')star(cos(a)*d,sin(a)*d*.88,7*(1-p)+2,gold,ink,1.4,p*6);
   else dot(cos(a)*d,sin(a)*d*.58+9,10*(1-p),'#fffae3da')
  }
  const hit=e.type==='hit';
  bold(e.text,0,-31-44*Math.sqrt(p),hit?29+8*sin(p*PI):17,hit?gold:cream,ink,6)
 }else if(e.type==='lost'){
  heart(0,0,1+p,true);bold(e.text,4,31+16*p,26,'#ff5945',cream,5)
 }else bold(e.text,0,-14*p,16,cream,ink,5);
 end()
}
function outside(){
 escapees.forEach((e,i)=>{
  const p=clamp(e.age/.65),x=mix(e.x,[90,311,154][i],p),y=mix(e.y,125,p)-sin(p*PI)*73;
  cookie(x,y,1-p*.64,e.id,sin(e.age*15),'joy',sin(e.age*11)*.2)
 })
}
function panel(){
 const over=mode==='result',won=lost<3;
 box(0,0,W,H,0,'#4016098a');
 shadow(210,654,191,77);
 box(44,204,332,484,38,'#a34620',ink,4);
 box(44,195,332,483,38,grad(195,462,'#fffbee','#ffe6ad'),ink,4);
 c.setLineDash([5,6]);box(54,205,312,463,32,null,'#c26235',2);c.setLineDash([]);
 for(let x of [98,322]){
  leaf(x-12,200,-.6,.9);leaf(x-10,197,.9,.93);
  berry(x-5,194,7);berry(x+6,197,6)
 }
 ribbon(210,196,1.38);
 bold(over?(won?saved===30?'一块都没跑！':'烘焙成功！':'溜走了三块！'):'休息一下',210,253,32,ink);
 if(over){
  shadow(210,370,135,27);
  oval(210,357,126,30,'#bf653f',ink,3);
  oval(210,351,126,30,cream,ink,3);
  oval(210,351,113,22,'#c8e3cf',mint,3);
  for(let i=0;i<saved;i++){
   const row=floor(i/10),count=min(10,saved-row*10);
   const x=210+(i%10-(count-1)/2)*21;
   const y=344+(row-.5)*18;
   if(finalAge>i*.027)mini(x,y-5,1.03)
  }
  bold('抓到 '+saved+' 块',210,416,32,'#ab411d');
  const ranks=won?3:saved>=20?2:saved>=10?1:0;
  for(let i=0;i<3;i++){
   const on=ranks>i&&finalAge>.2*i;
   star(210+(i-1)*53,478+abs(1-i)*7,i===1?29:24,on?gold:'#e2c9a1',on?ink:'#bc9263',2.5,(i-1)*.17)
  }
  bold(record?'刷新纪录啦！':'最佳纪录  '+best+' 块',210,531,17,'#9d4922')
 }else{
  cookie(210,362,1.64,0,.4,'joy',-.1,true);
  bold('还剩 '+(total-lost-saved)+' 块饼干在桌上',210,443,22);
  bold('点脚印，提前一点落罩',210,487,18,'#a54b27');
  bold('罩子飞回篮子就能再用',210,515,18,'#a54b27')
 }
 button(581,play.textContent,pressed);bold('返回首页',210,650,17,'#884024')
}
function render(t){
 room(t);
 outside();
 counter(remaining,slots);
 if(mode==='home'){
  intro(t,pressed);
  if(best)bold('最佳纪录  '+best+' 块',210,699,17,cream,ink,4)
 }else{
  if(elapsed<3.85){
   local(210,220);c.globalAlpha=clamp((3.85-elapsed)*2);
   box(-125,-18,250,37,18,'#652c15db');
   bold('点桌面落罩，别让饼干跑掉！',0,1,16,cream);end()
  }
  for(const a of runners)drawRun(a);
  slots.forEach((b,i)=>{
   if(!b)return;
   const x=267+53*i;
   dot(x,740,14,'#894524bb');
   c.beginPath();c.arc(x,740,11,-PI/2,TAU*clamp(b.age/(fly+(b.stay??1.18)+.4))-PI/2);
   c.lineWidth=3.6;c.strokeStyle=cream;c.stroke()
  });
  slots.forEach((b,i)=>{if(b)dome(b,i)})
 }
 hud(lost,saved,audible,mode==='play');
 for(const e of effects)fx(e);
 if(mode==='result'||mode==='paused')panel();
 if(hand&&mode==='play')glove(hand.x,hand.y,clamp(1-(clock-hand.t)*5))
}
let last=performance.now(),clock=0;
function tick(now){
 const dt=clamp((now-last)/1000,0,.1);
 last=now;
 if(mode!=='paused')clock+=dt;
 for(let rem=dt;rem>0;rem-=1/90)update(min(rem,1/90));
 render(clock);
 requestAnimationFrame(tick)
}
menu('home');
requestAnimationFrame(tick)
