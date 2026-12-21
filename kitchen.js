'use strict';
const $=s=>document.querySelector(s),canvas=$('canvas');
let c=canvas.getContext('2d');
const W=420,H=828,PI=Math.PI,TAU=2*PI,{sin,cos,min,max,abs,hypot,pow,floor}=Math;
const ink='#562812',cream='#fff5d7',gold='#ffcc4b',red='#e54037';
const font='"Arial Rounded MT Bold","PingFang SC","Hiragino Sans GB","Microsoft YaHei",system-ui,sans-serif';
const clamp=(v,a=0,b=1)=>min(b,max(a,v)),mix=(a,b,t)=>a+(b-a)*t;
let seed=778;
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
function local(x,y,r=0,s=1,h=s){c.save();c.translate(x,y);if(r)c.rotate(r);c.scale(s,h)}
function end(){c.restore()}
function color(g,stops){stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g}
function grad(y,h,...s){return color(c.createLinearGradient(0,y,0,y+h),s)}
function spot(x,y,r,...s){return color(c.createRadialGradient(x,y,0,x,y,r),s)}
function draw(d,f,b,w=2){
 if(f){c.fillStyle=f;c.fill(d)}
 if(b){c.lineWidth=w;c.strokeStyle=b;c.stroke(d)}
 return d
}
function path(s,f,b,w){return draw(new Path2D(s),f,b,w)}
function oval(x,y,a,b,f,k,w,r=0){let d=new Path2D();d.ellipse(x,y,a,b,r,0,TAU);return draw(d,f,k,w)}
function box(x,y,w,h,r,f,b,t){let d=new Path2D();d.roundRect(x,y,w,h,r);return draw(d,f,b,t)}
function dot(x,y,r,f,b,w){oval(x,y,r,r,f,b,w)}
function label(s,x,y,size,fill=cream,edge=ink,line=4,weight=900){
 c.font=weight+' '+size+'px '+font;c.textAlign='center';c.textBaseline='middle';
 if(edge){c.lineWidth=line;c.strokeStyle=edge;c.strokeText(s,x,y)}
 if(fill){c.fillStyle=fill;c.fillText(s,x,y)}
}
function bold(s,x,y,size,f=ink,b=null,w=3){
 if(b)label(s,x,y,size,null,b,w+size*.075);
 label(s,x,y,size,f,f,size*.065)
}
function star(x,y,r,f=gold,b=ink,w=1.5,ang=0){
 local(x,y,ang);let p=new Path2D();
 for(let i=0;i<10;i++){const a=i*PI/5,t=r*(i%2?.55:1);p.lineTo(sin(a)*t,-cos(a)*t)}
 p.closePath();draw(p,f,b,w);end()
}
function flash(x,y,r,f='#fffce2',a=0){
 local(x,y,a,r);path('M0 -1 Q.09 -.13 .74 0 Q.09 .09 0 1 Q-.1 .1 -.74 0 Q-.09 -.1 0 -1',f);end()
}
function shadow(x,y,a,b,strength=.33){
 local(x,y,0,a,b);dot(0,0,1,spot(0,0,1,'rgba(109,42,7,'+strength+')','#70300c00'));end()
}
function cache(w,h,paint,ratio=2){
 const image=document.createElement('canvas'),prev=c;
 image.width=w*ratio;image.height=h*ratio;c=image.getContext('2d');
 c.scale(ratio,ratio);c.lineJoin=c.lineCap='round';paint();c=prev;
 return image
}
function plank(x,y,w,h){
 box(x,y,w,h,0,grad(y,h,'#d77330','#f6a64e','#ffc06a','#f7aa55','#f4a050','#da7739'));
 box(x+1,y,1.7,h,0,'#ffdf8c98');box(x+w-1,y,1,h,0,'#ad572290');
 for(let i=0;i<92;i++){
  const u=x+rand()*w,v=y+rand()*h,n=rand()*82;
  c.beginPath();c.moveTo(u,v);c.bezierCurveTo(u+1,v+n*.44,u+rand()*4-2,v+n*.65,u+rand()*3-1,v+n);
  c.strokeStyle=i%3?'#9c421319':'#ffe69744';c.lineWidth=rand()*1.4+.25;c.stroke()
 }
 for(let i=0;i<3;i++){
  const px=x+8+rand()*(w-16),py=y+rand()*h;
  for(let j=1;j<=3;j++)oval(px,py,j*2,j*7,null,'#a8471318',1)
 }
}
function plaid(x,y,w,h,cell=10){
 box(x,y,w,h,0,'#ffefd0');
 for(let j=0;j<w;j+=2*cell)box(x+j,y,cell,h,0,'#e12b2b88');
 for(let j=0;j<h;j+=2*cell)box(x,y+j,w,cell,0,'#d6292488')
}
function townhouse(x,y,k,tone){
 local(x,y,0,k);
 box(-17,-22,34,24,1,tone,'#233654',1);
 box(7,-36,5,12,1,'#8f5260');box(6,-37,8,3,1,'white');
 path('M-20 -21 L-2 -38 L20 -21Z',tone,'#2b4160',2);
 path('M-21 -20 Q-9 -34 -2 -38 L21 -21',null,'#f2fdff',6);
 box(-5,-13,9,15,2,'#713f50');dot(-2,-24,3,'#ffde7a');
 for(let i of [-1,1]){
  dot(11*i,-10,13,spot(11*i,-10,13,'#ffab4a88','#ffbd5300'));
  box(11*i-3,-14,6,8,1,'#ffdc7a','#904447',.7);
  box(11*i-.3,-14,.7,8,0,'#ad6651')
 }
 end()
}
function pine(x,y,k){
 local(x,y,0,k);
 for(let j=0;j<3;j++){
  local(0,-j*11,0,1-.18*j);
  path('M0 -29 Q-5 -13 -17 -5 Q-15 0 -6 -2 Q0 4 7 -2 Q14 0 17 -5 Q6 -13 0 -29','#174b5c');
  path('M0 -30 Q-5 -16 -14 -9 Q-10 -7 -6 -10 Q0 -4 5 -10 Q10 -7 14 -10 Q4 -20 0 -30','#d9f8ff');end()
 }
 end()
}
function village(){
 box(0,0,420,165,0,grad(0,156,'#0c254f','#163f7b','#568fd4','#ffc1a3'));
 dot(268,83,69,spot(268,83,69,'#fff8b443','#fffcca00'));
 dot(268,83,16,'#fff4b3');dot(274,78,14,'#28538c');
 for(let j=0;j<62;j++)dot(rand()*420,rand()*115,.6+rand(),'#fffbdd');
 for(let j=0;j<2;j++){
  for(let x=-20;x<430;x+=25){
   const y=108+j*11+rand()*13;
   path('M'+(x-20)+' 138 L'+x+' '+(y-25)+' l22 50',j?'#5484be':'#4872a5');
  }
 }
 for(const [x,y,s,t] of [[80,134,1.33,'#b55a42'],[123,135,1.04,'#488798'],[156,131,.8,'#ba6657'],[298,135,.87,'#8d6a9b'],[332,138,1.3,'#c55945'],[370,136,.95,'#5a81a1']])townhouse(x,y,s,t);
 path('M0 125 Q75 145 180 127 T420 130 V165 H0','#a8d8f5');
 for(let [x,k] of [[19,1.3],[48,1.5],[112,.63],[177,.72],[234,.51],[278,1],[361,.9],[399,1.56]])pine(x,141,k);
 path('M0 132 Q69 151 180 135 Q260 125 320 137 T420 130 V161 H0','#f7ffff');
 for(let j=0;j<8;j++)dot(200+rand()*27,132+rand()*14,1.6,'#9bc8da')
}
function beam(x,y,w,h){
 box(x,y+4,w,h,5,'#a14a1f',ink,3);
 box(x,y,w,h,5,grad(y,h,'#ffe092','#ee9e49','#d17930'),ink,2.3);
 path('M'+(x+6)+' '+(y+3)+'h'+(w-13),null,'#ffe99a',1.6);
 for(let j=0;j<14;j++)box(x+rand()*(w-27)+2,y+4+rand()*(h-6),rand()*22+1,1,1,'#8943234b')
}
function berry(x,y,r){
 dot(x,y,r,grad(y-r,2*r,'#ff7960','#e22f2a','#8d1e1f'),'#592b1e',1.2);
 dot(x-r*.27,y-r*.37,r*.27,'#ffdfae')
}
function leaf(x,y,r,k=1){
 local(x,y,r,k);
 path('M0 0 Q8 -15 12 -11 Q13 -16 20 -15 Q21 -19 30 -15 Q28 -5 21 -5 Q23 1 13 -2 Q11 4 0 0',grad(-18,20,'#51af68','#19674e','#0a4b41'),'#163f32',1.4);
 path('M4 -1Q13 -7 24 -12',null,'#9ddb73',1.4);end()
}
function ribbon(x,y,s){
 local(x,y,-.08,s);
 for(let d of [-1,1]){
  local(0,0,0,d,1);
  path('M1 3 L12 26 L15 19 L23 20 L12 0',red,ink,2);
  path('M3 -4 Q22 -21 24 -11 Q28 0 25 8 Q22 14 4 6Z',grad(-13,24,'#ff7361','#ed3430','#ad2424'),ink,2);
  path('M9 0 Q16 -4 18 0 Q18 4 10 3','#a62a23');
  path('M12 -7 Q19 -12 21 -9',null,'#ffc08b',2);
  end()
 }
 box(-6,-7,13,15,5,'#fc5144',ink,1.8);box(-3,-5,7,2.3,1,'#ffb789');end()
}
function garland(){
 path('M-10 10 Q95 98 210 15 Q315 98 430 10 L430 -2 H-10','#15563d','#113c36',4);
 for(let x=-4;x<=424;x+=7){
  const y=12+40*abs(sin(x*PI/210));
  leaf(x,y-8,1.5+sin(x)*.4,.74+rand()*.28);
  leaf(x,y,.24+sin(x*.8)*.44,.6+rand()*.38)
 }
 for(let x=0;x<=420;x+=23){
  const y=18+40*abs(sin(x*PI/210));
  if(x%2){berry(x,y,5);berry(x+7,y-6,4)}
  else{
   dot(x,y,15,spot(x,y,15,'#fff177a0','#ffc00000'));
   dot(x,y,5,'#ffca38','#80401f',1.2);dot(x-1,y-1,3,'#fffaae')
  }
 }
 for(let x of [9,411]){
  for(let y=46;y<106;y+=13)leaf(x,y,x<20?1.59:2.42,.77);
  berry(x,99,6);berry(x<20?16:404,94,5);
 }
 for(let x of [94,321]){
  path('M'+x+' 59v20',null,'#ffdc67',1.5);
  star(x,79,10,'#ffcf40','#7f4617',1.5,.13);
  flash(x-2,76,3)
 }
}
const roads=[
 [93,754,80,661,157,660,252,657],
 [252,657,382,653,403,535,270,512],
 [270,512,162,494,59,518,56,405],
 [56,405,52,299,188,317,279,308],
 [279,308,403,292,357,208,281,200],
 [281,200,229,193,210,185,210,141]
];
const road=[];
let lengthPx=0;
for(const [x,y,a,b,m,n,u,v] of roads)for(let i=road.length?1:0;i<=90;i++){
 const t=i/90,q=1-t;
 const px=q*q*q*x+3*q*q*t*a+3*q*t*t*m+t*t*t*u,py=q*q*q*y+3*q*q*t*b+3*q*t*t*n+t*t*t*v,prev=road.at(-1);
 if(prev)lengthPx+=hypot(px-prev.x,py-prev.y);
 road.push({x:px,y:py,l:lengthPx})
}
function track(d){
 let a=0,b=road.length-1;
 while(a+1<b){let i=(a+b)>>1;if(road[i].l<d)a=i;else b=i}
 const p=road[a],q=road[b],t=clamp((d-p.l)/(q.l-p.l));
 return {x:mix(p.x,q.x,t),y:mix(p.y,q.y,t),angle:Math.atan2(q.y-p.y,q.x-p.x)}
}
function flour(){
 let line=new Path2D();line.moveTo(93,754);
 for(let r of roads)line.bezierCurveTo(...r.slice(2));
 for(let w=88;w>8;w-=5)draw(line,null,'#fffce91a',w);
 for(let i=0;i<12900;i++){
  const p=road[floor(rand()*road.length)],r=rand()*58,a=rand()*TAU;
  dot(p.x+cos(a)*r,p.y+sin(a)*r,rand()**3*1.9+.2,i%2?'#fffdf589':'#fff3c477')
 }
 for(let d=14,i=0;d<lengthPx;d+=11,i++){
  let p=track(d);
  local(p.x,p.y,p.angle);
  const y=i%2?-5:5;
  oval(0,y+1,4.4,2.7,'#fff6de');
  oval(0,y,4.3,2.9,'#b15b1e66',null,0,y*.025);end()
 }
}
function spice(x,y,s,r){
 local(x,y,r,s);
 for(let j=0;j<8;j++){local(0,0,j*PI/4);path('M0 0 Q-6 -9 0 -17 Q6 -8 0 0','#b6632c','#7c3318',1.5);oval(0,-9,1.7,5,'#773116');oval(.3,-8,1.2,2.8,'#e08d42');end()}
 dot(0,0,3,'#f4aa57','#763616',1);end()
}
function kitchen(){
 for(let i=0;i<7;i++)plank(-14+i*64,134,64,715);
 box(0,150,420,678,0,spot(210,458,370,'#ffe9a133','#ffaf3a11','#91441638'));
 flour();
 for(let j=0;j<170;j++){
  const x=rand()*420,y=rand()*682+146;
  dot(x,y,rand()*.98+.17,j%3?'#fff6ce88':'#9d53133d')
 }
 // A checked napkin under the baking tin.
 local(-14,720,-.15);shadow(82,85,154,92);
 c.clip(box(-14,14,189,147,10));plaid(-15,14,190,154,12);
 c.setLineDash([4,4]);box(-6,20,172,132,10,null,'#ad3132',1.3);c.setLineDash([]);end();
 for(let j=0;j<2;j++){
  local(401-j*10,676+j*5,-.48+j*.25);
  box(-6,-32,12,69,5,grad(-32,69,'#bc5726','#df7131','#a04b1b'),ink,1.4);
  box(-2,-28,2,60,1,'#75331a');oval(0,-30,5,3,'#763b23','#ffb357',1.2);end()
 }
 spice(372,688,.92,.3);spice(395,630,.6,.14);
 for(const [x,y,r,s] of [[8,201,.8,1],[8,216,1.4,.9],[400,375,.4,1],[403,377,1.9,.9],[5,604,.8,.8],[9,603,1.7,1]]){
  leaf(x,y,r,s);berry(x,y,5);berry(x+6,y+6,4)
 }
 shadow(208,156,330,32);
 village();
 for(let x of [0,420]){
  local(x,0,0,x? -1:1,1);
  box(-3,0,23,151,2,'#bf6526',ink,2.5);
  box(1,0,11,151,2,'#f6a238','#7a3615',2);
  box(4,8,2,139,1,'#ffeb94');
  box(19,56,4,92,0,'#8e451e',ink,1.4);
  end()
 }
 beam(-4,141,428,16);
 path('M14 142 Q25 136 47 139 Q72 133 86 140 Q120 135 129 143 Q115 144 82 144 Q73 152 69 144 H45 Q30 149 14 142M289 142 Q307 135 320 140 Q359 132 367 139 Q400 136 410 142 L393 145 Q384 155 378 144 Q335 148 289 142','#fffef5','#93bbc5',1.1);
 garland()
}
const tabletop=cache(W,H,kitchen);
function room(time){
 c.drawImage(tabletop,0,0,W,H);
 local(0,0);c.clip(box(23,56,374,85,0));
 for(let i=0;i<80;i++){
  const y=(time*(12+i%8*4)+i*49.6)%148;
  dot(23+(i*113.67)%374+sin(i+time*.9)*8,y,.8+i%4*.43,'#ffffffe0')
 }
 for(let i=0;i<7;i++)flash(40+i*54,80+17*sin(i*9),2+2*sin(i+time*3));
 end()
}
