'use strict';
const icing='#fff9da',baked='#6a2b10',mint='#13876b';
function heart(x,y,s,on=true){
 local(x,y,0,s);
 path('M0 12C-3 10 -16 1 -13 -7Q-9 -16 0 -9Q10 -16 13 -7C16 1 5 10 0 12',on?'#b82429':'#b69d87',ink,2.2);
 path('M0 9C-5 5 -14 -2 -11 -7Q-7 -13 0 -6Q8 -13 11 -7Q15 -1 0 9',on?grad(-12,19,'#ff9b7c','#fa4b46','#dd222e'):'#d4bda9');
 if(on)oval(-6,-5,3,1.9,'#fff4cf',null,0,-.59);
 end()
}
function limb(x,y,a,len,w){
 local(x,y,a);
 box(-w/2,0,w,len,w/2,grad(2,len,'#d67428','#ffae51','#df7d2a'),ink,2.6);
 path('M-'+w*.42+' '+(len-8)+'q3 -3 5 0t5 0',null,'#fff2cc',2.3);
 end()
}
function cap(){
 path('M-16 -21 C-15 -39 -4 -48 9 -46 Q25 -43 22 -25 L9 -33 L14 -19',grad(-45,23,'#ff7150','#e5302c','#b51a24'),ink,2.3);
 path('M-10 -32Q-5 -42 5 -42',null,'#ffae71',2);
 dot(22,-25,6,icing,ink,2);
 path('M-17 -21Q-20 -25 -16 -29Q-2 -35 15 -27Q21 -24 16 -18Q14 -16 11 -18Q-2 -23 -16 -19Z',icing,ink,2.4)
}
function cookie(x,y,size,kind,step,mood='run',angle=0,hat=false){
 local(x,y,angle,size);
 const cocoa=kind%4===3,base=cocoa?'#ae5826':'#e88a35',mid=cocoa?'#da8446':'#ffaf53',tint=[mint,'#db343a','#1196b8','#e83c63'][kind%4];
 const hurry=mood==='run',stride=hurry?step:.13;
 for(let d of [-1,1]){
  limb(6*d,8,-d*(.33+stride*.42),20.5+d*stride*3.5,12.4);
  limb(8*d,-2,-d*(hurry?1.26+stride*.57:mood==='caught'?1.88:.74),18+d*stride*2,11)
 }
 path('M-10 -6Q-17 18 -9 18Q0 16 9 18Q17 18 10 -6Z',base,ink,2.3);
 path('M-11 -4L-12 11Q-8 17 0 16Q11 17 12 11L11 -4',grad(-5,22,base,mid,base));
 for(let j=0;j<2;j++){dot(0,6+j*7,2.35,j?'#f45236':tint,'#842d12',1);dot(-.5,5.3+j*7,.63,'#fff7d7')}
 if(hurry){
  const d=cos(angle)>0&&angle<0?1:-1;
  local(0,0,0,d,1);
  path('M4 -5Q15 -9 20 -5L29 -7L25 -2L29 1 Q19 5 9 0Z',tint,ink,1.7);
  path('M21 -5L19 1',null,icing,2);end()
 }
 box(-12,-6,24,8,4,tint,ink,1.8);
 for(let i=-9;i<=8;i+=7)path('M'+i+' -5l-2 5',null,icing,2);
 local(0,-14,hurry?.075*step:.04);
 oval(0,0,17.4,16.3,grad(-17,33,'#ffe095',mid,base,'#ae501e'),ink,2.6);
 oval(0,-.9,15.6,14.3,null,'#fff0af80',1.3);
 path('M-14 -6Q-13 -12 -7 -10Q-4 -9 -2 -12Q1 -15 3 -12Q7 -8 10 -10L14 -6',null,icing,2.6);
 for(let d of [-1,1]){
  oval(10.5*d,3.4,3.3,2.1,cocoa?'#ff9a71':'#ff795c');
  if(mood==='caught'){
   local(d*6,0,0,d,1);
   path('M2 -3L-2 0L2 2',null,'#44200f',2.1);end()
  }else if(mood==='joy'||(hat&&d===-1)){
   path('M'+(6*d-2.5)+' 0q2.6 -5 5 0',null,'#482112',2.2)
  }else{
   oval(d*6+(hurry?-angle*5:0),-.9,2.45,3.26,'#371b12');
   dot(d*6-.62+(hurry?-angle*5:0),-2,.88,'white')
  }
 }
 if(mood==='caught')oval(0,5,2.1,2.8,'#52210d');
 else{
  path('M-4 3 Q0 5 4 3Q4 10 0 10Q-4 10 -4 3','#6d241a','#4f240e',1.3);
  oval(0,7.4,2.5,1.45,'#ff8b84')
 }
 if(hat){local(0,8);cap();end()}
 else if(kind%4===1){ribbon(-10,-14,.36)}
 else if(kind%4===2){star(11,-12,6,gold,ink,1.3,.2)}
 else if(kind%4===3){leaf(5,-14,-.04,.34);berry(8,-14,3.6)}
 end();end()
}
function glass(x,y,s){
 local(x,y,0,s);
 path('M-41 9 C-41 -20 -24 -35 0 -35 C26 -35 41 -20 41 9 Q41 21 0 21 Q-41 21 -41 9Z',grad(-34,56,'#f3feffcd','#79ddec44','#e6ffff40','#6bc8e768'),'#482619',2.9);
 path('M-39 9C-38 -16 -23 -32 0 -32C21 -32 38 -19 39 9',null,'#f4ffff',1.8);
 path('M-34 -1 Q-31 -19 -17 -24L-12 -19Q-23 -12 -26 1Z','#ffffffc9');
 path('M15 -24Q29 -17 33 -3',null,'#ffffffdd',3.4);
 oval(-12,-26,4,1.5,'#ffffffdf',null,0,-.38);
 oval(0,-34,11,3.2,'#c9832b',ink,1.8);
 box(-4,-40,8,6,2,'#fbb12a',ink,1.5);
 oval(0,-42,7.3,5.5,grad(-47,10,'#ffffaf','#ffc442','#ea7622'),ink,1.9);
 oval(-2,-44,3,1.3,'#fff8cb');
 path('M-41 6 C-53 23 47 31 41 6 Q48 9 42 17 C29 29 -28 28 -42 16 Q-47 11 -41 6Z',grad(8,16,'#feffff','#9ae9f6','#62a1be'),'#45291f',2.5);
 path('M-39 13Q-25 22 4 21',null,'white',2.5);
 flash(-32,-11,5);end()
}
function tin(){
 shadow(99,785,117,56,.53);
 box(11,728,177,91,15,'#7c361d',ink,3);
 box(11,722,177,91,15,grad(722,91,'#ffcf7c','#f18c47','#dc5833'),ink,3);
 box(17,727,165,80,11,'#fff1bd',ink,2);
 box(22,731,155,72,9,grad(730,80,'#31283a','#513c42','#775041'),'#7b3517',2);
 for(let i=0;i<40;i++)dot(26+rand()*143,734+rand()*66,rand()*1.2+.3,'#ffa85999')
}
function mini(x,y,k){
 local(x,y,0,k);
 path('M-4 -3 L-9 -2Q-13 2 -8 4L-5 3L-7 9Q-7 13 -2 12L0 8L3 12Q8 13 7 8L5 3L9 4Q13 1 9 -2L4 -3', '#e69648','#391e14',1.35);
 dot(0,-6,6.2,'#f7ad58','#3b1a0b',1.55);
 dot(-2,-6,1,'#4c210e');dot(2,-6,1,'#4c210e');
 path('M-2 -3q2 2 4 0M-4 -9q3 -2 8 0',null,'#fff3ce',1.35);dot(0,3,1.4,'#ef3b30');
 end()
}
function basket(){
 shadow(321,801,106,25,.52);
 local(321,763,-.032);
 let body=path('M-81 -6L-72 33 C-69 57 70 57 73 33 L82 -6Z',grad(-6,60,'#ae4d20','#ffc25b','#cb6e28'),ink,3);
 local(0,0);c.clip(body);
 for(let i=-7;i<=7;i++){
  path('M'+(i*12)+' 5L'+(i*10)+' 47',null,'#94361899',3.1);
  path('M'+(i*12+3)+' 5L'+(i*10+3)+' 47',null,'#ffdf7f',2.6)
 }
 for(let i=1;i<=3;i++)path('M-80 '+(i*10-2)+'q76 21 160 0',null,'#924020a8',1.6);end();
 oval(0,-4,84,21,'#ebb34c',ink,3);
 local(0,0);c.clip(oval(0,-6,80,16,'#6e341c',ink,2));plaid(-86,-22,170,38,8);end();
 let nap=path('M-75 -3Q-68 12 -16 10L-43 35Z',null,ink,2.4);local(0,0);c.clip(nap);plaid(-80,-5,68,50,8);end();
 ribbon(33,24,.66);
 end()
}
const tinArt=cache(202,128,()=>{local(0,-700);tin();end()});
const basketArt=cache(210,132,()=>{local(-215,-696);basket();end()});
const miniArt=cache(24,26,()=>mini(12,13,1),3);
function counter(left,slots){
 c.drawImage(tinArt,0,700,202,128);
 for(let i=0;i<left;i++){
  let col=i%10,row=floor(i/10);
  c.drawImage(miniArt,23+col*15.1,734+row*22,18,19.5)
 }
 c.drawImage(basketArt,215,696,210,132);
 for(let i=0;i<3;i++)if(slots[i]===null)glass(267+i*53,748,.67)
}
function plaque(x,y,w,h,fill=cream){
 box(x,y+4,w,h,h*.5,'#ba692f',ink,2.8);
 box(x,y,w,h,h*.5,fill,ink,2.7);
 box(x+3,y+3,w-6,h-6,h*.5,null,'#fffad399',1.7)
}
function hud(lost,score,sound,playing){
 plaque(11,12,134,42);
 for(let i=0;i<3;i++)heart(40+i*38,33,1.09,i<3-lost);
 plaque(275,12,134,42);
 mini(300,33,1.16);
 bold(score+'',340,34,27,ink);
 label('/ 30',377,35,16,'#a1643b',null);
 const sx=playing?184:210;
 plaque(sx-21,12,42,42);
 local(sx,33);
 path('M-12 -4H-7L0 -10V10L-7 4H-12Z',ink,ink,1.7);
 path(sound?'M5 -5 Q10 0 5 5 M9 -8 Q16 0 9 8':'M5 -4L13 4M5 4L13 -4',null,ink,2.8);
 end();
 if(playing){
  plaque(214,12,42,42);
  for(let x of [228,238])box(x,24,5.5,18,2,ink)
 }
}
function button(y,text,pressed=false){
 local(210,y+(pressed?5:0),0,pressed?.98:1);
 shadow(0,37,143,19,.46);
 box(-118,pressed?-30:-24,236,68,26,'#8a2b1c',ink,4);
 box(-118,-34,236,70,26,grad(-34,68,'#ff8057','#f54837','#de281e'),ink,4);
 box(-114,-30,228,62,22,null,'#ffb270',2.1);
 c.setLineDash([4,5]);box(-109,-25,218,52,18,null,'#fff5b5a6',1.4);c.setLineDash([]);
 path('M-92 -25Q-85 -30 -59 -27',null,'#fff4cb',3);
 bold(text,-8,5,30,'#872619','#872619',3);bold(text,-8,1,30,'#fff8df','#922814',3);
 path('M67 -9 L79 0L67 9Z','#ffeea0','#a23111',2);end()
}
function heading(y){
 const word='饼干大逃亡';
 for(let pass=0;pass<3;pass++)for(let i=0;i<5;i++){
  const z=abs(2-i);
  local(210+(i-2)*68,y+z*z*2.6,[-.17,-.04,.02,.09,.16][i]);
  if(pass===0)bold(word[i],0,6,67,'#fff4cd','#fff4cd',17);
  if(pass===1)bold(word[i],0,6,67,'#843012','#54230f',12);
  if(pass===2)bold(word[i],0,0,67,grad(-28,58,'#ffffed','#fff4bf','#ffbf49'),ink,8);
  end()
 }
}
function intro(t,pressed){
 box(0,163,W,558,0,spot(210,413,318,'#ffedbbbd','#ffd58055','#ffcb8200'));
 local(210,197,-.035);
 path('M-81 -10L-115 -15L-106 0L-118 12L-74 16H74L118 12L106 -1L114 -15L72 -10Z','#bf3129',ink,2.5);
 box(-89,-19,178,37,9,'#117962',ink,2.6);
 box(-85,-15,170,29,6,null,'#7fcea2',1.3);
 for(let d of [-1,1])star(d*70,0,6,gold,null);
 bold('圣 诞 烘 焙 屋',0,1,17,'#fff7dc');end();
 heading(257+2*sin(2*t));
 for(let i=0;i<11;i++){
  let x=210+176*cos(i*2.4),y=411+70*sin(i*2.4);
  flash(x,y,8+sin(t*4+i)*4,cream,.2)
 }
 shadow(206,488,189,30,.39);
 for(let i=0;i<9;i++){let x=42+i*32.3,y=475+sin(i)*10;dot(x,y,6+i%4,'#fff6d8ad')}
 local(91,411+.4*sin(t),-.14);
 cookie(-2,12,.99,1,0,'caught');glass(0,16,1.38);end();
 for(let j=0;j<3;j++)path('M'+(78-j*9)+' '+(335+j*10)+'l'+(28-7*j)+' 6',null,'#a35225',3);
 local(322,429-abs(sin(t*6))*8,.28);
 cookie(0,0,1.64,2,sin(t*6),'run',-.09);end();
 for(let j=0;j<3;j++)star(321+j*23,350+sin(j*4)*15,10-j*1.6,gold,ink,2,t+j);
 cookie(208,423-abs(sin(t*5))*9,2.27,0,sin(t*5),'run',.15+.05*sin(t*5),true);
 flash(159,335,10);star(51,480,12,gold,ink,2,-.25);
 local(210,546);
 box(-164,-39,328,80,23,'#8b431ebe');
 box(-164,-43,328,80,23,'#fff3cf',ink,2.6);
 c.setLineDash([4,4]);box(-158,-37,316,68,17,null,'#dc924f',1.5);c.setLineDash([]);
 bold('点一下，罩住逃跑的姜饼人',0,-16,20,'#6a2d16');
 bold('别让它们从窗户溜走！',0,12,17,'#b44225');end();
 button(637,'开始游戏',pressed);
}
function glove(x,y,press){
 local(x,y,-.29+.15*press,.79-.10*press);
 local(3,5);oval(12,36,24,25,'#782d1433');end();
 path('M-7 54Q-9 48 -19 38Q-26 26 -17 26Q-13 25 -6 33L-6 7Q-6 -1 0 0Q6 0 6 7L6 23Q9 15 17 22Q23 18 28 26Q40 25 36 41L29 57Z',grad(0,57,'#fffff7','#fff5d7','#f5b77c'),ink,3);
 path('M6 23v6M17 22v7M28 26v5',null,'#8c502e',2.5);
 path('M-6 33q6 0 7 9',null,'#c47b51',2);
 box(-9,52,42,16,6,mint,ink,3);
 for(let i=0;i<7;i++)box(-4+i*5,56,2,9,1,'#65c896');
 box(-9,49,42,7,4,cream,ink,2);
 berry(24,58,4);berry(29,62,3);leaf(26,58,.13,.29);end()
}
