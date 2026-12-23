// Hold the Vowel. The typeface is drawn here: consonants are square and fixed, vowels are round and stretch.
const W=1920,H=1080,X=document.getElementById('c').getContext('2d'),TAU=Math.PI*2,D=60,B=.6;
const K='#0a0a0a',Y='#ffd21a',P='#ffffff',R='#ff3d2e';
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lin=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,p)=>a+(b-a)*p,io=p=>p*p*(3-2*p),out=p=>1-(1-p)**4,S=(t,a,b)=>io(lin(t,a,b));
const hit=p=>p<=0?0:1-Math.exp(-9*p)*Math.cos(p*15); // lands hard, rings a little
const h1=n=>{const x=Math.sin(n*127.1+31.7)*43758.5453;return x-Math.floor(x)};
// ---------- glyphs, in units of cap height. Each returns its advance width; e = how long the vowel is held.
const poly=(...p)=>{p.forEach((q,i)=>i?X.lineTo(q[0],q[1]):X.moveTo(q[0],q[1]));X.closePath()},rc=(x,y,w,h)=>X.rect(x,y,w,h);
const wedge=(x0,x1,y,a,b)=>{ // a counter that opens as the breath runs out
 X.moveTo(x0+a,y-a);X.lineTo(x1-b,y-b);X.arc(x1-b,y,b,-Math.PI/2,Math.PI/2);X.lineTo(x0+a,y+a);X.arc(x0+a,y,a,Math.PI/2,Math.PI*1.5);X.closePath()};
const thin=e=>cl(1-Math.exp(-e*.55));
const GL={
 G:()=>{rc(0,0,.66,1);poly([.27,.33],[.66,.33],[.66,.45],[.385,.45],[.385,.6],[.47,.6],[.47,.7],[.27,.7]);return .66},
 C:()=>{rc(0,0,.6,1);rc(.28,.36,.32,.28);return .6},
 L:()=>{poly([0,0],[.28,0],[.28,.71],[.58,.71],[.58,1],[0,1]);return .58},
 M:()=>{rc(0,0,.92,1);poly([.29,0],[.63,0],[.46,.36]);poly([.27,.42],[.355,.62],[.355,1],[.27,1]);poly([.65,.42],[.565,.62],[.565,1],[.65,1]);return .92},
 B:()=>{poly([0,0],[.58,0],[.64,.08],[.64,.41],[.57,.49],[.67,.58],[.67,.92],[.61,1],[0,1]);rc(.28,.23,.13,.12);rc(.28,.64,.14,.13);return .67},
 V:()=>{poly([0,0],[.28,0],[.36,.56],[.44,0],[.72,0],[.53,1],[.19,1]);return .72},
 S:()=>{rc(0,0,.62,1);rc(.27,.25,.35,.12);rc(0,.62,.35,.12);return .62},
 P:()=>{poly([0,0],[.64,0],[.64,.68],[.28,.68],[.28,1],[0,1]);rc(.28,.26,.12,.17);return .64},
 D:()=>{poly([0,0],[.52,0],[.66,.14],[.66,.86],[.52,1],[0,1]);rc(.28,.26,.12,.48);return .66},
 Y:()=>{poly([0,0],[.28,0],[.36,.32],[.44,0],[.72,0],[.5,.62],[.5,1],[.22,1],[.22,.62]);return .72},
 T:()=>{poly([0,0],[.64,0],[.64,.29],[.46,.29],[.46,1],[.18,1],[.18,.29],[0,.29]);return .64},
 R:()=>{poly([0,0],[.56,0],[.65,.09],[.65,.56],[.57,.66],[.69,1],[.39,1],[.3,.71],[.28,.71],[.28,1],[0,1]);rc(.28,.25,.12,.18);return .69},
 9:()=>{rc(0,0,.64,1);rc(.27,.23,.11,.19);rc(0,.65,.36,.12);return .64},
 2:()=>{rc(0,0,.62,1);rc(0,.25,.35,.12);rc(.27,.62,.35,.12);return .62},
 H:()=>{poly([0,0],[.27,0],[.27,.36],[.41,.36],[.41,0],[.68,0],[.68,1],[.41,1],[.41,.65],[.27,.65],[.27,1],[0,1]);return .68},
 N:()=>{poly([0,0],[.3,0],[.44,.44],[.44,0],[.7,0],[.7,1],[.4,1],[.26,.56],[.26,1],[0,1]);return .7},
 1:()=>{poly([.12,0],[.42,0],[.42,1],[.14,1],[.14,.33],[0,.33],[0,.12]);return .42},
 O:e=>{const w=.8+e,q=thin(e);X.roundRect(0,0,w,1,.48);wedge(.28,w-mix(.28,.13,q),.5,.075,mix(.09,.33,q));return w},
 A:e=>{const w=.78+e,q=thin(e);X.roundRect(0,0,w,1,[.46,.46,0,0]);wedge(.27,w-mix(.27,.14,q),.4,.06,mix(.07,.2,q));X.roundRect(.27,.74,w-.27-mix(.27,.14,q),.26,[.06,.06,0,0]);return w},
 E:e=>{const w=.6+e,q=thin(e),a=.055,b=mix(.06,.115,q);X.roundRect(0,0,w,1,[.34,0,0,.34]);for(const y of[.31,.69]){X.moveTo(w,y-b);X.lineTo(w,y+b);X.lineTo(.27+a,y+a);X.arc(.27+a,y,a,Math.PI/2,Math.PI*1.5);X.closePath()}return w},
 I:e=>{const w=.32+e;if(e<.12){X.roundRect(0,0,w,1,.14);return w}const b=mix(.5,.27,cl((e-.12)*3)),s=Math.min(w,.32+e*.18),x=(w-s)/2,r=.12;X.roundRect(0,0,w,1,r);if(x>.01){X.roundRect(0,b,x,1-2*b,[0,.08,.08,0]);X.roundRect(w-x,b,x,1-2*b,[.08,0,0,.08])}return w},
 U:e=>{const w=.76+e,q=thin(e);X.roundRect(0,0,w,1,[0,0,.46,.46]);const r=w-mix(.27,.14,q),b=mix(.66,.8,q);X.roundRect(.27,0,r-.27,b,[0,0,Math.min(.2,(r-.27)/2),.06]);return w},
 0:e=>GL.O(e-.06)};
const BASE={'Í':'I','Ó':'O','Á':'A'},VOW='OAEIU0',WD=c=>c==' '?.34:(X.beginPath(),GL[BASE[c]||c](0)),GAP=.055;
const width=(s,e)=>[...s].reduce((a,c,i)=>a+WD(c)+(VOW.includes(BASE[c]||c)?(e[i]||0):0)+(i?GAP:0),0);
// draws a word; e = stretch per letter, col = colour or function(i), ls = per letter transform {s,y,a}
function word(s,x,y,h,e=[],col=K,ls){X.save();X.translate(x,y);X.scale(h,h);[...s].forEach((c,i)=>{if(c==' '){X.translate(.34+GAP,0);return}const g=BASE[c]||c,v=VOW.includes(g);X.beginPath();const w=GL[g](v?(e[i]||0):0);const f=ls?ls(i,w):null;if(!f||f.a!==0){X.save();if(f){X.translate(w/2,1);X.scale(f.s??1,f.sy??f.s??1);X.translate(-w/2,-1+(f.y||0));X.beginPath();GL[g](v?(e[i]||0):0)}X.fillStyle=typeof col=='function'?col(i,v):col;X.fill('evenodd');if(BASE[c]){X.beginPath();poly([w/2-.02,-.06],[w/2+.12,-.27],[w/2+.36,-.27],[w/2+.18,-.06]);X.fill()}X.restore()}X.translate(w+GAP,0)});X.restore()}
// fit a word into a width by sharing the held time among its vowels
function fit(s,h,target,share){const n=[...s],vs=n.map((c,i)=>VOW.includes(BASE[c]||c)?i:-1).filter(i=>i>=0),free=target/h-width(s,[]),k=share?vs.map((_,j)=>share(j,vs.length)):vs.map(()=>1),sum=k.reduce((a,b)=>a+b,0),e=[];vs.forEach((i,j)=>e[i]=Math.max(0,free*k[j]/sum));return e}
// captions arrive one word at a time, like a commentator
function say(txt,x,y,size,col,t,a,b,{al='left',w=600,step=.11}={}){if(t<a||t>=b)return;X.font=`${w} ${size}px Talk`;X.textBaseline='alphabetic';X.textAlign='left';const ws=txt.split(' '),sp=X.measureText(' ').width,wd=ws.map(q=>X.measureText(q).width),tot=wd.reduce((p,c)=>p+c,0)+sp*(ws.length-1);let cx=al=='center'?x-tot/2:x;X.fillStyle=col;ws.forEach((q,i)=>{const p=(t-a)/step-i;if(p>0){const k=hit(cl(p/2.2));X.save();X.translate(cx+wd[i]/2,y);X.scale(mix(1.25,1,k),mix(1.25,1,k));X.fillText(q,-wd[i]/2,0);X.restore()}cx+=wd[i]+sp})}
const bg=c=>{X.fillStyle=c;X.fillRect(0,0,W,H)};
const pulse=(t,off=0)=>{const q=((t-off)%B+B)%B/B;return Math.exp(-q*5)};
// ---------- scenes
function s0(t){bg(K);say('June 1990. Colombia are losing. Seconds left.',W/2,560,76,P,t,.35,2.4,{al:'center',step:.2})
 X.fillStyle=P;const n=90;for(let i=0;i<n;i++){const a=(.15+.85*h1(i+Math.floor(t*15)*7))*70*lin(t,.1,.5);X.fillRect(W/2-n*5+i*10,690-a/2,4,a)}}
const T1=2.4,STEP=4.35/29,CELL=[348,140],GX=100,GY=60; // 29 shouts, then one more held
function s1(t){bg(Y);const n=Math.min(29,Math.floor((t-T1)/STEP)+1),z=S(t,7.7,8.45),h=112,e=[0,.55],ww=width('GOL',e)*h;
 // the camera dives into one GOL of the grid (index 12)
 const cx=GX+2*CELL[0]+ww/2,cy=GY+2*CELL[1]+h/2,k=Math.exp(Math.log(430/h)*z);X.save();X.translate(mix(cx,W/2,z),mix(cy,560,z));X.scale(k,k);X.translate(-cx,-cy);
 for(let i=0;i<n;i++){const p=hit(cl((t-T1-i*STEP)/.25)),x=GX+(i%5)*CELL[0],y=GY+Math.floor(i/5)*CELL[1];if(z>.02&&i!=12)X.globalAlpha=1-z;word('GOL',x,y,h,e,i==n-1&&n<29?R:K,()=>({s:mix(1.16,1,p)}));X.globalAlpha=1}
 if(n==29){X.globalAlpha=1-z;X.font='700 118px Talk';X.textAlign='left';X.textBaseline='alphabetic';X.fillStyle=R;X.fillText('×29',GX+4*CELL[0],GY+5*CELL[1]+100);X.globalAlpha=1}X.restore();
 if(z<.3)say('On the radio, one commentator shouted it 29 times in a row.',GX,1000,60,K,t,3.4,7.75)}
function s2(t){bg(Y);const p=S(t,8.45,12.0),e=mix(.55,14,p**1.5),full=width('GOL',[0,e]);
 // follow the end of the O, then pull back to see how long it was
 const back=S(t,12.05,13.0),hh=mix(430,1740/full,back),w0=width('GOL',[0,.55])*430,x0=W/2-w0/2,xf=Math.min(x0,W-420-full*430+180*(1-lin(t,8.45,9.2)));
 const landed=t>12.0;const x=mix(xf,90,back),y=mix(560-215,540-hh/2,back);
 const j=landed?0:lin(t,9,12)*7;X.save();X.translate(j*Math.sin(t*71),j*Math.cos(t*83));
 word('GOL',x,y,hh,[0,e],(i)=>i==1?R:K,i=>i==2?{s:landed?mix(1.35,1,hit(lin(t,12,12.4))):1}:{});X.restore();
 say('Here, a goal is not announced.',W/2,190,84,K,t,8.7,11.3,{al:'center'});say('It is held.',W/2,300,130,K,t,12.15,14.4,{al:'center',w:700})}
function s3(t){bg(P);const a=t<16.8,h=470,p=a?0:out(lin(t,16.85,18.1)),e=[0,mix(.3,1.75,p)],w=width('GOL',e)*h,x=W/2-w/2,y=400,k1=pulse(t);
 word('GOL',x,y,h,e,i=>a?(i==1?'#d9d9d9':K):(i==1?R:'#d9d9d9'),i=>a&&i!=1?{s:1+.09*k1}:{});
 say('Consonants hit.',W/2,270,150,K,t,14.55,16.8,{al:'center',w:700,step:.3});say('Vowels hold.',W/2,270,150,R,t,16.85,19.2,{al:'center',w:700,step:.3})}
const CH=[['VAMOS',245,50],['COLOMBIA',245,325],['SÍ SE PUEDE',245,655]];
function s4(t){const c=t<24?K:t<28.8?Y:R;bg(c);const ink=c==K?Y:c==Y?K:P;say('So we drew a typeface that does the same.',W/2,1000,60,ink,t,19.3,24,{al:'center'});say('The chant sets the width.',W/2,1000,60,ink,t,24.1,30.6,{al:'center'});
 CH.forEach(([s,h,y],r)=>{const st=19.2+r*1.2;if(t<st)return;const go=out(lin(t,st,st+.7));
  const e=fit(s,h,mix(width(s,[])*h,1740,go),(j,n)=>{ // the held vowel moves along the word with the beat
   const q=((t-19.2)/B+r)%n,d=Math.min(Math.abs(q-j-.5),n-Math.abs(q-j-.5));return .28+2.6*Math.exp(-d*d*3.2)});
  word(s,90,y,h,e,(i,v)=>ink)})}
function shirt(cx,y,s){X.save();X.translate(cx,y);X.scale(s,s);X.fillStyle=Y;X.beginPath();X.moveTo(-120,0);X.quadraticCurveTo(0,46,120,0);X.lineTo(270,48);X.lineTo(440,300);X.lineTo(300,392);X.lineTo(262,336);X.quadraticCurveTo(250,620,268,860);X.quadraticCurveTo(0,900,-268,860);X.quadraticCurveTo(-250,620,-262,336);X.lineTo(-300,392);X.lineTo(-440,300);X.lineTo(-270,48);X.closePath();X.fill();
 X.strokeStyle='rgba(10,10,10,.16)';X.lineWidth=5;X.beginPath();X.moveTo(-262,336);X.quadraticCurveTo(-240,180,-268,56);X.moveTo(262,336);X.quadraticCurveTo(240,180,268,56);X.moveTo(-120,18);X.quadraticCurveTo(0,64,120,18);X.moveTo(-215,790);X.quadraticCurveTo(-150,600,-200,480);X.moveTo(214,770);X.quadraticCurveTo(170,640,206,520);X.stroke();X.restore()}
const SHIRTS=BRAND.shirts||[['SOTO','10'],['MALDONADO','10'],['LEAL','10'],['BASTIDAS','10']];
function s5(t){bg(K);const cx=1330,s=1.12,up=(1-out(lin(t,30.6,31.3)))*900;shirt(cx,70+up,s);const i=Math.min(3,Math.floor((t-31.2)/1.5)),q=(t-31.2)-i*1.5;if(t>31.2){const n=SHIRTS[i][0],h=54,p=hit(cl(q/.5)),tg=430;word(n,cx-tg/2,232,h,fit(n,h,mix(width(n,[])*h,tg,p)),K)}
 const no=SHIRTS[t>31.2?i:0][1],e=[...no].map(c=>c=='0'?.22+.2*Math.sin((t-30.6)*TAU/2.4)*S(t,31.5,32.5):0),h=318,w=width(no,e)*h;word(no,cx-w/2,365+up,h,e,K);
 say('Short name or',110,430,104,P,t,31.1,37.8,{w:700});say('long name,',110,540,104,P,t,31.5,37.8,{w:700});say('it fills the shirt.',110,650,104,Y,t,32,37.8,{w:700})}
function person(x,y,h,c){X.fillStyle=c;X.beginPath();X.arc(x,y-h*.91,h*.085,0,TAU);X.fill();X.beginPath();X.roundRect(x-h*.12,y-h*.81,h*.24,h*.42,h*.08);X.fill();X.beginPath();X.roundRect(x-h*.105,y-h*.5,h*.09,h*.5,4);X.roundRect(x+h*.015,y-h*.5,h*.09,h*.5,4);X.fill()}
function s6(t){ // a very long wall
 bg('#ffe88a');const cam=mix(0,4300,S(t,37.9,44.2)),h=520;X.save();X.translate(-cam,0);X.fillStyle=R;X.fillRect(180,170,5760,680);X.fillStyle='#d42a1d';for(let x=180;x<5940;x+=360)X.fillRect(x,170,4,680);
 word('GOL',300,250,h,fit('GOL',h,5520),P);X.fillStyle='#3a3a3a';X.fillRect(-400,850,9000,230);X.fillStyle='#575757';X.fillRect(-400,850,9000,16);
 for(let i=0;i<15;i++){const d=i%2?1:-1,x=500+i*400+h1(i)*180+d*(t-41)*70,b=Math.abs(Math.sin(t*6+i))*6;person(x,960+h1(i+3)*50-b,230+h1(i+8)*50,K)}
 X.restore();say('On the street, it runs as long as the wall.',W/2,110,72,K,t,38,45,{al:'center'})}
function s7(t){bg(Y);const p=lin(t,46.4,50.4),e=mix(.1,7,p**1.3),full=width('GOL',[0,e]),sd=S(t,50.75,51.3),h=mix(300,400/full,sd),w=full*h,x=W/2-w/2,y=mix(390,470,sd);const held=t>46.2&&t<50.45;
 X.fillStyle=P;X.beginPath();X.roundRect(W/2-235,60,470,960,64);X.fill();X.fillStyle='#ffeb99';X.beginPath();X.roundRect(W/2-215,80,430,920,46);X.fill();
 const by=850,br=62*(held?.88:1);if(held){X.strokeStyle=R;X.lineWidth=5;for(let i=0;i<3;i++){const q=((t*1.4+i/3)%1);X.globalAlpha=(1-q)*.8;X.beginPath();X.arc(W/2,by,br+q*90,0,TAU);X.stroke()}X.globalAlpha=1}
 X.fillStyle=R;X.beginPath();X.arc(W/2,by,br,0,TAU);X.fill();
 // finger
 X.save();X.translate(W/2+22,by+18+(1-S(t,45.6,46.2)+S(t,50.45,50.9))*160);X.rotate(-.35);X.fillStyle='#8a4b2f';X.beginPath();X.roundRect(-42,-30,84,420,42);X.fill();X.fillStyle='#e9b49b';X.beginPath();X.roundRect(-26,-18,52,58,24);X.fill();X.restore();
 const s=held?1:hit(lin(t,50.45,50.9));word('GOL',x,y,h,[0,e],i=>i==1?R:K,i=>i==2&&t>50.45?{s:mix(1.3,1,s)}:{});
 X.font='700 54px Talk';X.textAlign='center';X.fillStyle=K;X.fillText((p*4).toFixed(1)+' s',W/2,250);
 say('Hold to shout.',90,170,84,K,t,45.2,52.2,{w:700});say('Send it to',1300,170,84,K,t,50.5,52.2,{w:700});say('your team.',1300,260,84,K,t,50.7,52.2,{w:700})}
function s8(t){bg(K);const [a,b]=BRAND.closing,h=258,two=[a,b],fin=S(t,56.2,57.0);
 two.forEach((s,r)=>{const st=52.2+r*.6;if(t<st)return;const go=hit(lin(t,st,st+.6)),e=fit(s,h,mix(width(s,[])*h,1680,go),(j,n)=>{const q=((t-52.2)/B*.5+r*.5)%n,d=Math.min(Math.abs(q-j-.5),n-Math.abs(q-j-.5));return .5+1.8*Math.exp(-d*d*2.4)});word(s,120,130+r*320,h,e,r?P:Y)});
 say('Hold the Vowel',W/2,900,74,P,t,55.2,99,{al:'center',w:700});say('A typeface concept for Colombia’s national team',W/2,968,44,'#b9b9b9',t,55.9,99,{al:'center',w:500,step:.07});
 if(logo&&logo.complete&&logo.naturalWidth){const lh=150,lw=lh*logo.naturalWidth/logo.naturalHeight;X.globalAlpha=S(t,56.2,56.6);X.drawImage(logo,W-90-lw,H-70-lh,lw,lh);X.globalAlpha=1}
 X.globalAlpha=S(t,59.4,59.95);bg(K);X.globalAlpha=1}
let logo=null;if(BRAND.logo){logo=new Image();logo.src=BRAND.logo;logo.onload=()=>draw(clock.t)}
function draw(t){X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;(t<2.4?s0:t<8.45?s1:t<14.4?s2:t<19.2?s3:t<30.6?s4:t<37.8?s5:t<45?s6:t<52.2?s7:s8)(t)}
const clock={t:0},tl=gsap.timeline({paused:true});tl.to(clock,{t:D,duration:D,ease:'none',onUpdate:()=>draw(clock.t)});window.__timelines=window.__timelines||{};window.__timelines.main=tl;draw(0);document.fonts.load('600 60px Talk').then(()=>draw(clock.t));
