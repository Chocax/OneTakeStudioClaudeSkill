// Stick to tractors: one take, everything is a circle. All drawing is a function of t (seconds).
const W=1920,H=1080,C=document.getElementById('c'),X=C.getContext('2d'),PI=Math.PI,TAU=PI*2;
const INK='#1d1030',RED='#e0252b',DRED='#9c1230',YEL='#ffb61a',DYEL='#e0730f',PET='#0b4f57',PINK='#ff9f8a',CREAM='#fff1cf',TURQ='#37b3a6';
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lin=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,p)=>a+(b-a)*p;
const io=p=>p*p*(3-2*p),out=p=>1-(1-p)**3,inn=p=>p**3,back=p=>1+2.4*(p-1)**3+1.4*(p-1)**2,S=(t,a,b)=>io(lin(t,a,b));
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mc=(a,b,p)=>{a=hex(a);b=hex(b);return'#'+a.map((v,i)=>Math.round(mix(v,b[i],p)).toString(16).padStart(2,'0')).join('')};
const h1=n=>{const x=Math.sin(n*127.1+31.7)*43758.5453;return x-Math.floor(x)};
const circ=(x,y,r,f,c=X)=>{c.fillStyle=f;c.beginPath();c.arc(x,y,Math.max(0,r),0,TAU);c.fill()};
// ---------- road speed (px/s) and distance table
const V=[[0,170],[4.6,190],[6,620],[9,640],[10.2,300],[12.2,120],[13,0],[21.8,0],[23,260],[26.4,340],[28.6,900],[31,1150],[35,1500],[44,1500]];
const spd=t=>{for(let i=1;i<V.length;i++)if(t<=V[i][0]){const a=V[i-1],b=V[i];return mix(a[1],b[1],io((t-a[0])/(b[0]-a[0])))}return V.at(-1)[1]};
const DT=1/240,TAB=[0];for(let i=1;i<=44*240+2;i++)TAB[i]=TAB[i-1]+spd(i*DT)*DT;
const dist=t=>{const i=cl(t,0,44)*240,k=Math.floor(i);return mix(TAB[k],TAB[k+1]??TAB[k],i-k)};
// ---------- outlines: smooth closed curves resampled so any shape can become any other
const rs=(pts,n=220)=>{const d=[];const L=pts.length;for(let i=0;i<L;i++){const p=[pts[(i-1+L)%L],pts[i],pts[(i+1)%L],pts[(i+2)%L]];for(let j=0;j<24;j++){const u=j/24,q=[0,1].map(k=>{const m1=(p[2][k]-p[0][k])*.34,m2=(p[3][k]-p[1][k])*.34,a=p[1][k],b=p[2][k];return a*(2*u**3-3*u*u+1)+m1*(u**3-2*u*u+u)+b*(-2*u**3+3*u*u)+m2*(u**3-u*u)});d.push(q)}}
 const s=[0];for(let i=1;i<=d.length;i++){const a=d[i-1],b=d[i%d.length];s[i]=s[i-1]+Math.hypot(a[0]-b[0],a[1]-b[1])}const o=[];let k=0;for(let i=0;i<n;i++){const v=s.at(-1)*i/n;while(s[k+1]<v)k++;const u=(v-s[k])/(s[k+1]-s[k]||1),a=d[k],b=d[(k+1)%d.length];o.push([mix(a[0],b[0],u),mix(a[1],b[1],u)])}return o};
const TR=rs([[-150,-90],[-178,-120],[-176,-180],[-130,-190],[-60,-182],[-48,-214],[-30,-262],[0,-272],[120,-266],[232,-254],[262,-240],[272,-200],[268,-130],[246,-108],[150,-98],[40,-88],[-60,-84]]);
const YC=rs([[-352,-74],[-374,-104],[-372,-158],[-340,-172],[-255,-186],[-160,-226],[-70,-254],[0,-258],[60,-244],[150,-186],[262,-164],[345,-134],[384,-104],[380,-76],[340,-56],[0,-50],[-300,-52]]);
const RC=rs([[-338,-70],[-362,-100],[-352,-150],[-318,-176],[-250,-196],[-190,-240],[-120,-264],[-50,-262],[20,-216],[52,-192],[190,-188],[306,-168],[364,-128],[374,-96],[352,-64],[300,-54],[0,-50],[-290,-54]]);
const lp=(a,b,p)=>a.map((q,i)=>[mix(q[0],b[i][0],p),mix(q[1],b[i][1],p)]);
const path=(P,c=X)=>{c.beginPath();P.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath()};
const poly=(P,f)=>{X.fillStyle=f;path(P);X.fill()};
function body(P,col,dark,light){poly(P,col);X.save();path(P);X.clip();X.fillStyle=dark;X.beginPath();X.moveTo(-460,-112);X.quadraticCurveTo(0,-132,460,-106);X.lineTo(460,0);X.lineTo(-460,0);X.fill();
 X.strokeStyle=light;X.lineWidth=9;X.translate(5,8);path(P);X.stroke();X.restore()}
function tyre(x,y,r,a,trac,rim){X.save();X.translate(x,y);X.rotate(a);
 if(trac>.01){X.fillStyle=INK;for(let i=0;i<20;i++){X.save();X.rotate(i/20*TAU);X.fillRect(-r*.075,-r*(1+.07*trac),r*.15,r*.3);X.restore()}}
 circ(0,0,r,INK);circ(0,0,r*.68,rim);circ(0,0,r*.68,rim);X.strokeStyle=INK;X.lineWidth=r*.05;
 const n=6;for(let i=0;i<n;i++){X.save();X.rotate(i/n*TAU);circ(0,-r*.42,r*.1,INK);X.restore()}circ(0,0,r*.2,INK);circ(0,0,r*.09,rim);X.restore()}
// driver: straw hat outside, only a head inside
function driver(x,y,hat,s=1){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle=INK;X.beginPath();X.moveTo(-34,70);X.quadraticCurveTo(-34,8,0,8);X.quadraticCurveTo(30,8,36,70);X.fill();circ(4,-16,24,'#c65a3c');X.fillStyle='#c65a3c';X.fillRect(20,-18,14,9);
 X.strokeStyle=INK;X.lineWidth=15;X.lineCap='round';X.beginPath();X.moveTo(8,30);X.lineTo(62,40);X.stroke();if(hat)strawHat(4,-32,0);X.restore()}
function strawHat(x,y,a){X.save();X.translate(x,y);X.rotate(a);X.fillStyle=CREAM;X.beginPath();X.ellipse(0,0,44,8,0,0,TAU);X.fill();X.beginPath();X.ellipse(0,-4,24,22,0,PI,TAU);X.fill();X.fillStyle=RED;X.fillRect(-24,-10,48,7);X.restore()}
const win=(P,p)=>{if(p<=0)return;X.globalAlpha*=p;poly(rs(P,60),'#0c3a48');X.save();path(rs(P,60));X.clip();X.fillStyle='rgba(255,241,207,.30)';X.beginPath();X.moveTo(P[1][0]+10,-270);X.lineTo(P[1][0]+48,-270);X.lineTo(P[1][0]-10,-170);X.lineTo(P[1][0]-48,-170);X.fill();X.restore()};
// m: 0 tractor, 1 car
function yellow(x,y,s,m,d,t,o={}){X.save();X.translate(x,y);X.scale(s,s);const shake=(1-m)*Math.sin(t*TAU*4)*2.5;const e=io(cl(m)),R=mix(118,66,e),F=mix(64,66,e),bx=mix(-112,-236,e),fx=mix(190,232,e);
 X.fillStyle='rgba(29,16,48,.45)';X.beginPath();X.ellipse(0,3,mix(260,400,e),13,0,0,TAU);X.fill();
 X.save();X.translate(0,shake);const g=1-cl(m*2.2);
 if(g>0){X.save();X.translate(0,(1-g)*70);X.fillStyle=INK;X.fillRect(150,-345,15,110);X.fillRect(143,-352,29,12);X.lineWidth=9;X.strokeStyle=INK;X.beginPath();X.moveTo(-20,-255);X.lineTo(-52,-292);X.stroke();X.lineWidth=11;X.beginPath();X.moveTo(-72,-316);X.lineTo(-34,-272);X.stroke();X.restore()}
 const seat=[mix(-108,-22,e),mix(-272,-206,e)];if(m<.62){X.save();X.translate(0,60*lin(m,.3,.6));driver(seat[0],seat[1],m<.12,mix(1,.72,e));X.restore()};
 const P=lp(TR,YC,e);body(P,YEL,DYEL,'#ffd977');
 if(m<.5){X.globalAlpha=1-m*2;X.fillStyle=INK;for(let i=0;i<5;i++)X.fillRect(60+i*26,-232,11,70);X.fillRect(252,-222,13,78);X.globalAlpha=1}
 if(m>.55){const q=lin(m,.55,.95);X.save();win([[-128,-196],[-62,-238],[0,-243],[48,-230],[112,-188],[0,-184]],q);if(q>.5){X.fillStyle=INK;X.beginPath();X.arc(-10,-206,17,0,TAU);X.fill();X.fillRect(-32,-192,44,12)}X.restore();
  X.save();X.globalAlpha=q;X.fillStyle=INK;for(let i=0;i<4;i++){X.save();X.translate(-262+i*32,-184-i*12);X.rotate(-.35);X.fillRect(0,0,24,7);X.restore()}X.strokeStyle=INK;X.lineWidth=4;X.beginPath();X.moveTo(-105,-184);X.quadraticCurveTo(-120,-110,-90,-66);X.moveTo(112,-184);X.quadraticCurveTo(128,-120,108,-64);X.stroke();X.fillRect(-88,-160,30,6);circ(336,-126,14,CREAM);X.fillStyle=RED;X.fillRect(-374,-146,13,24);X.fillStyle=INK;X.fillRect(354,-92,28,9);X.restore()}
 // rear fender follows the big wheel
 X.restore();X.fillStyle=mc(DYEL,INK,e);X.beginPath();X.arc(bx,-R+shake*.4,R+mix(20,9,e),PI*1.0,TAU);X.lineTo(bx+R+4,-R+6);X.arc(bx,-R,R+2,0,PI,true);X.fill();
 if(e>.4){X.globalAlpha=lin(e,.4,.8);X.fillStyle=INK;X.beginPath();X.arc(fx,-F,F+9,PI,TAU);X.fill();X.globalAlpha=1}
 tyre(bx,-R,R,d/(R*s),1-e,mc(RED,CREAM,e));tyre(fx,-F,F,d/(F*s),1-e,mc(RED,CREAM,e));
 if(o.lamp){X.globalAlpha=o.lamp;const gr=X.createLinearGradient(340,0,900,0);gr.addColorStop(0,'rgba(255,241,207,.75)');gr.addColorStop(1,'rgba(255,241,207,0)');X.fillStyle=gr;X.beginPath();X.moveTo(342,-132);X.lineTo(900,-210);X.lineTo(900,0);X.lineTo(342,-116);X.fill()}X.restore()}
function red(x,y,s,d,o={}){X.save();X.translate(x,y);X.scale(s,s);X.rotate(o.tilt||0);X.fillStyle='rgba(29,16,48,.45)';X.beginPath();X.ellipse(0,3,390,13,0,0,TAU);X.fill();body(RC,RED,DRED,'#ff7a5e');
 X.save();win([[-214,-196],[-164,-230],[-112,-246],[-54,-244],[4,-206],[16,-190],[-100,-188]],1);X.fillStyle=INK;X.beginPath();X.arc(-84,-208,17,0,TAU);X.fill();X.fillRect(-108,-196,46,14);if(o.hat)strawHat(-84,-221,0);X.restore();
 X.strokeStyle=INK;X.lineWidth=4;X.beginPath();X.moveTo(20,-188);X.quadraticCurveTo(34,-120,14,-64);X.moveTo(-140,-190);X.quadraticCurveTo(-150,-120,-120,-66);X.stroke();X.fillStyle=INK;X.fillRect(-116,-160,28,6);for(let i=0;i<3;i++){X.save();X.translate(76+i*24,-146);X.rotate(.25);X.fillRect(0,0,9,42);X.restore()}
 circ(330,-140,16,CREAM);X.fillStyle=INK;X.fillRect(352,-104,20,22);X.fillStyle=YEL;X.fillRect(-356,-138,13,22);
 for(const q of [-226,232]){X.fillStyle=INK;X.beginPath();X.arc(q,-66,75,PI,TAU);X.fill();tyre(q,-66,66,d/(66*s),0,CREAM)}
 if(o.lamp){X.globalAlpha=o.lamp;const gr=X.createLinearGradient(340,0,900,0);gr.addColorStop(0,'rgba(255,241,207,.75)');gr.addColorStop(1,'rgba(255,241,207,0)');X.fillStyle=gr;X.beginPath();X.moveTo(336,-148);X.lineTo(900,-220);X.lineTo(900,0);X.lineTo(336,-128);X.fill()}X.restore()}
// ---------- landscape
const hill=(o,y,a,f,col,b=1080)=>{X.fillStyle=col;X.beginPath();X.moveTo(0,b);for(let x=0;x<=W;x+=16){const u=(x+o)*f;X.lineTo(x,y-a*(Math.sin(u)+.45*Math.sin(u*2.3+1.7)+.2*Math.sin(u*4.1+.4)))}X.lineTo(W,b);X.fill()};
const tile=(o,step,fn)=>{const a=Math.floor(o/step)-2,b=Math.ceil((o+W)/step)+2;for(let i=a;i<=b;i++)fn(i,i*step-o)};
function cypress(x,y,h,c){X.fillStyle=c;X.beginPath();X.moveTo(x,y-h);X.bezierCurveTo(x+h*.16,y-h*.55,x+h*.15,y-h*.1,x+4,y-6);X.lineTo(x+4,y+8);X.lineTo(x-4,y+8);X.lineTo(x-4,y-6);X.bezierCurveTo(x-h*.15,y-h*.1,x-h*.16,y-h*.55,x,y-h);X.fill()}
function farm(x,y,k,wall,roof,lit){X.fillStyle=wall;X.fillRect(x,y-90,150,110);X.fillStyle=roof;X.beginPath();X.moveTo(x-14,y-88);X.lineTo(x+75,y-134);X.lineTo(x+164,y-88);X.fill();if(k%2){X.fillStyle=wall;X.fillRect(x+170,y-190,44,210);X.fillStyle=roof;X.beginPath();X.moveTo(x+162,y-188);X.lineTo(x+192,y-240);X.lineTo(x+222,y-188);X.fill();X.fillStyle=lit;X.fillRect(x+183,y-170,18,30)}X.fillStyle=lit;for(let i=0;i<3;i++)X.fillRect(x+22+i*42,y-62,20,30)}
const PAL=[ // sky, sun, far, mid, field, road, line, tree, wall, roof, window
 ['#ffc4a3','#ff6b4a','#f08f7d','#b8566b','#7a2f55',INK,CREAM,'#5b2150','#ffe3b8','#d9432f','#7a2f55'],
 ['#5cc4b6','#fff1cf','#2f9a94','#1f7a7a','#d98a1c',INK,CREAM,'#0b4f57','#fff1cf','#e0252b','#0b4f57'],
 [RED,'#ffb61a','#b81632','#861034','#560f38',INK,CREAM,'#3a0d33','#ff8a5a','#560f38','#ffb61a'],
 ['#0a3d50','#fff1cf','#0c3046','#141f42','#1b1539','#100822',YEL,'#0d0a26','#24355c','#141034','#ffb61a'],
 ['#ffb61a','#e0252b','#ee7a1c','#c43a2a','#6b1740',INK,CREAM,'#4d1040','#ffe3b8','#e0252b','#6b1740']];
// the light changes as a circle that opens from the sun, never as a fade: [start, end, next palette, x, y]
const WIPES=[[4.75,6.1,1,1390,540],[22,22,2,0,0],[30.95,32.4,3,1560,-150],[36.7,38,4,960,1000]];
const lit=(t,fn)=>{let k=0;for(const w of WIPES){if(t<w[0])break;if(t>=w[1]){k=w[2];continue}fn(PAL[k]);X.save();X.beginPath();X.arc(w[3],w[4],2300*lin(t,w[0],w[1])**1.6,0,TAU);X.clip();fn(PAL[w[2]]);X.restore();return}fn(PAL[k])};
const pal=t=>{let k=0;for(const w of WIPES)if(t>=(w[0]+w[1])/2)k=w[2];return PAL[k]};
function sky(t,c){X.fillStyle=c[0];X.fillRect(0,0,W,H)}
function sun(t,c){let x=1380,y=mix(720,560,out(lin(t,0,4))),r=250;if(t>4.6){const p=S(t,4.6,7);y=mix(560,250,p);x=mix(1380,1500,p);r=mix(250,120,p)}if(t>=22){x=1420;r=230;y=mix(470,900,S(t,28,31))}if(t>31){const p=S(t,31.2,32.8);x=1560;y=mix(-150,210,p);r=80}if(t>36.2){const p=out(lin(t,36.6,40.5));x=960;y=mix(1250,560,p);r=430}
 X.globalAlpha=.22;circ(x,y,r*1.5,c[1]);circ(x,y,r*1.24,c[1]);X.globalAlpha=1;circ(x,y,r,c[1])}
function land(t,d,c,y){ // y: road line
 hill(d*.05+200,y-215,34,.0042,c[2]);tile(d*.12,430,(i,x)=>{if(h1(i)>.45)farm(x+h1(i+9)*90,y-150,i&1,mc(c[8],c[2],.35),c[9],c[10])});
 hill(d*.14,y-140,22,.0055,c[3]);tile(d*.22,150,(i,x)=>{if(h1(i+50)>.35)cypress(x+h1(i)*60,y-96,110+70*h1(i+3),c[7])});
 X.fillStyle=c[4];X.fillRect(0,y-100,W,H);X.strokeStyle=c[3];X.lineWidth=5;X.globalAlpha=.7;const o=d*.55;for(let i=-4;i<40;i++){const x=((i*90-o%90));X.beginPath();X.moveTo(960+(x-960)*.55,y-100);X.lineTo(960+(x-960)*1.05,y-38);X.stroke()}X.globalAlpha=1;
 X.fillStyle=c[5];X.fillRect(0,y-38,W,H);X.fillStyle=c[6];tile(d,320,(i,x)=>X.fillRect(x,y+62,170,11));X.globalAlpha=.55;X.fillRect(0,y-30,W,4);X.globalAlpha=1}
function near(t,d,c,y){const o=d*1.7;tile(o,1500,(i,x)=>{const h=h1(i+7);X.fillStyle=c[7];if(h>.5){X.beginPath();for(let k=0;k<7;k++)X.ellipse(x+k*60,H+16,58,60+34*h1(i*7+k),0,0,TAU);X.fill()}else{X.fillRect(x,y+30,44,260);X.fillStyle=RED;X.fillRect(x,y+30,44,30)}})}
const puff=(t,x,y,every,life,vx,vy,r,col,a0,a1)=>{for(let k=Math.floor(a0/every);k*every<Math.min(t,a1);k++){const b=k*every;if(b<a0)continue;const q=(t-b)/life;if(q>1)continue;circ(x+vx*q+20*h1(k),y+vy*out(q),r*(.35+q)*(1-q*q),col)}};
// ---------- type
function line(s,x,y,size,col,p,q,al='left',st=100){if(p<=0||q>=1)return;X.save();X.font=`${size}px Poster`;X.fontStretch=st>90?'normal':'extra-condensed';X.textAlign=al;X.textBaseline='alphabetic';const w=X.measureText(s).width,x0=al=='center'?x-w/2:x;X.beginPath();X.rect(x0-20,y-size*.86,w+40,size*1.08);X.clip();X.fillStyle=col;X.fillText(s,x,y+(1-out(p))*size*1.1-inn(q)*size*1.15);X.restore()}
const T=(t,a,b,rows,x,y,size,col,al,lh=.9)=>rows.forEach((s,i)=>line(s,x,y+i*size*lh,size,Array.isArray(col)?col[i]:col,lin(t,a+i*.16,a+.62+i*.16),lin(t,b+i*.07,b+.4+i*.07),al));
// ---------- clutch disc
function clutch(x,y,r,a,col,dark,p=1){X.save();X.translate(x,y);X.rotate(a);circ(0,0,r,INK);circ(0,0,r*.93,col);for(let i=0;i<16;i++){X.save();X.rotate(i/16*TAU);X.fillStyle=dark;X.fillRect(-r*.025,-r*.93,r*.05,r*.36);circ(-r*.12,-r*.76,r*.026,INK);X.restore()}
 circ(0,0,r*.57,INK);circ(0,0,r*.52,CREAM);for(let i=0;i<6;i++){X.save();X.rotate(i/6*TAU);X.strokeStyle=INK;X.lineWidth=r*.035;X.fillStyle=col;X.beginPath();X.roundRect(-r*.065,-r*.45,r*.13,r*.2,r*.04);X.fill();X.stroke();X.beginPath();for(let k=0;k<4;k++){X.moveTo(-r*.065,-r*(.42-k*.045));X.lineTo(r*.065,-r*(.4-k*.045))}X.lineWidth=r*.018;X.stroke();X.restore()}
 circ(0,0,r*.19,INK);X.fillStyle=CREAM;for(let i=0;i<10;i++){X.save();X.rotate(i/10*TAU);X.fillRect(-r*.018,-r*.14,r*.036,r*.05);X.restore()}circ(0,0,r*.1,CREAM);X.restore()}
function tail(x,y,r,p,dir,col){if(p<=0)return;X.fillStyle=col;X.beginPath();X.moveTo(x-dir*r*.72,y+r*.45);X.lineTo(x-dir*r*(.55+.55*p),y+r*(.6+.75*p));X.lineTo(x-dir*r*.1,y+r*.9);X.fill()}
// ---------- the take
const GY=880,K=1.3;
function outdoor(t,only){const d=dist(t),c=pal(t);let y=GY;X.save();
 const jolt=(t>9.6&&t<12.4)?Math.max(0,Math.sin((t-9.6)*TAU*1.0))**6*14:0;
 const pull=S(t,36.4,39.6);if(pull>0)y=mix(GY,930,pull);
 lit(t,q=>{sky(t,q);sun(t,q)});
 // words stand behind the hills and the cars
 if(t<5)T(t,.7,4.35,['1948. Ferruccio Lamborghini','builds tractors.'],110,250,176,[INK,INK]);
 if(t>4.8&&t<9.6)T(t,5.5,8.75,['Business is good.','He buys a Ferrari.'],110,250,176,[CREAM,INK]);
 if(t>9&&t<13)T(t,9.5,12.2,['The story goes:','its clutch keeps slipping.'],110,250,176,[CREAM,INK]);
 if(t>=22&&t<26.6)T(t,23.5,25.9,['So he builds','a car.'],110,250,176,[INK,CREAM]);
 if(t>27&&t<31.6)T(t,27.9,31,['1963. Automobili','Lamborghini.'],110,250,176,[INK,CREAM]);
 if(t>31.4&&t<37)T(t,32.35,36,['1964. His first one on sale','has twelve cylinders.'],110,250,176,[YEL,CREAM]);
 lit(t,q=>land(t,d,q,y));
 const fast=lin(spd(t),700,1400);if(fast>0){X.fillStyle=CREAM;for(let i=0;i<16;i++){const sp=2.1+h1(i),L=260+400*h1(i+4),x=W+400-((d*sp+h1(i+20)*3000)%(W+1200)),yy=y-330+h1(i+8)*400;X.globalAlpha=.35*fast*(1-.7*pull);X.fillRect(x,yy,L*fast,4)}X.globalAlpha=1}
 const lamp=S(t,31.2,32.4)*(1-S(t,37,38.4));
 // act 1: tractor, overtaken
 if(t<7){const x=mix(mix(-420,900,out(lin(t,0,3.2))),-520,inn(lin(t,5,6.7)));puff(t,x+205,GY-450,.25,1.3,-150,-170,34,mc(CREAM,c[0],.3),0,6.4);yellow(x,GY,K,0,d*.0+x+dist(t),t)}
 if(t>5&&t<22){const x=mix(-620,1040,out(lin(t,5.4,7.4)))-(t>9.6?0:0);puff(t,x-470,GY-70,.5,1.2,-260,-90,52,CREAM,9.6,12.3);puff(t,x-470,GY-20,.1,.6,-240,-60,26,mc(c[4],CREAM,.4),5.6,7.3);red(x+jolt*2.2,GY-jolt*.35,K,x+d,{hat:t<9.4||1,tilt:-jolt*.0016})}
 // act 3: the tractor becomes a car
 if(t>=22&&t<45){const m=cl(1.0*lin(t,25.9,27.7)),b=m>0&&m<1?Math.sin(m*PI):0;let s=K,x=940,yy=y-b*46;
  if(t<23.2&&only){const p=io(lin(t,21.9,23.2));s=mix(only.s,K,p);x=mix(only.x,940,p);yy=mix(only.y,GY,p)}
  if(t>27.7)x+=-120*Math.sin(cl((t-27.7)/2.4)*PI)*.6; if(t>31)x=mix(940,760,S(t,31,32.6));
  if(t>34)x=mix(760,1120,S(t,34,36.4));
  let rx=0,ro=0;if(t>32.8){ro=1;rx=mix(2650,1420,S(t,32.8,34.4));rx=mix(rx,1000,S(t,34.6,36.6))}
  const s2=mix(1,.62,pull);
  if(ro){const xx=mix(rx,640,pull)+(pull>=1||t>36.6?26*Math.sin((t-36.6)*1.7):0);red(xx,y-mix(14,30,1)*s2,K*.9*s2,d,{lamp})}
  if(t<26.6)puff(t,x+205*s/K,yy-450*s/K,.25,1.3,-150,-170,34*s/K,CREAM,22.6,25.9);
  if(t>26&&t<28.4){const p=lin(t,26.05,27.9);strawHat(x-190-620*p,GY-420-520*Math.sin(p*PI*.62),-p*9)} // the hat stays behind
  if(m>0&&m<1){X.fillStyle=CREAM;for(let i=0;i<14;i++){const a=i/14*TAU,r=230+260*m;X.save();X.translate(x,yy-150);X.rotate(a);X.globalAlpha=(1-m);X.fillRect(r,-4,110,8);X.restore()}X.globalAlpha=1}
  yellow(mix(x,1190,pull)+(t>36.6?26*Math.sin((t-36.6)*1.7+PI)*pull:0),yy+(t>32.8?26*s2*S(t,32.8,34):0),s*s2,m,d,t,{lamp})}
 if(pull<1){X.globalAlpha=1-pull;lit(t,q=>near(t,d,q,y));X.globalAlpha=1}
 X.restore()}
const ZX=1040+(-226)*K,ZY=GY-66*K;
function draw(t){X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;
 if(t<13.4){const z=Math.exp(Math.log(3.7)*S(t,12.1,13.4)),p=S(t,12.1,13.4),cx=mix(ZX,620,p),cy=mix(ZY,630,p);X.save();X.translate(cx,cy);X.scale(z,z);X.translate(-ZX,-ZY);outdoor(t);X.restore();
  const g=out(lin(t,12.75,13.4));if(g>0){circ(cx,cy,g*2100,PET);const r=66*K*z;clutch(cx,cy,r,(ZX-0+dist(t))/(66*K),mc(CREAM,RED,g),DRED)}}
 else if(t<23.2)studio(t); else outdoor(t);
 if(t>36.4)endCard(t);grain(t)}
function studio(t){X.fillStyle=PET;X.fillRect(0,0,W,H);
 X.save();X.globalAlpha=.16*S(t,13.4,14.3);X.fillStyle=TURQ;for(let i=0;i<24;i+=2){X.beginPath();X.moveTo(960,630);X.arc(960,630,1500,i/24*TAU+t*.03,(i+1)/24*TAU+t*.03);X.fill()}X.restore();
 const a0=(ZX+dist(13.4))/(66*K),R0=317,roll=back(lin(t,14.1,15.1)),b=S(t,17,17.7),n=inn(lin(t,19.4,20)),spin=io(lin(t,15.3,16.6))*TAU*.5;
 const rx=mix(620,590,S(t,17.1,17.9)),yx=mix(mix(2400,1300,roll),1330,S(t,17.1,17.9));
 const beat=.012*Math.sin(t*TAU*2),grow=out(lin(t,19.5,20.1)),push=back(lin(t,19.55,20.2));
 const rr=mix(mix(R0,330,b),410,grow)*(1+beat*b),yr=mix(R0,300,b)*mix(1,.5,push)*(1-beat*b);const ry=mix(630,560,b),yy=mix(630,600,b)+push*190,yxx=yx+push*200;
 T(t,13.55,16.5,['He opens it up. It looks a lot','like the ones in his tractors.'],960,170,150,[CREAM,YEL],'center');
 T(t,17.5,19.15,['He complains to Enzo Ferrari.'],960,170,150,CREAM,'center');
 const col=(q)=>q;
 tail(yxx,yy,yr,lin(t,17.8,18.3),-1,YEL);tail(rx,ry,rr,lin(t,19.4,19.9),1,RED);
 clutch(yxx,yy,yr,-(yx-1300)/R0*0+a0-(yx-1300)/300+spin,YEL,DYEL);
 if(b>0){X.globalAlpha=b;circ(yxx,yy,yr,YEL);X.globalAlpha=1;const q=back(lin(t,17.95,18.4));if(q>0){const w=mix(0,1,q);clutch(yxx,yy,yr*.56*w,t*.0,CREAM,PINK);X.save();X.translate(yxx,yy);X.rotate(-.5);X.fillStyle=RED;X.fillRect(-yr*.7*w,-yr*.055,yr*1.4*w,yr*.11);X.restore()}}
 clutch(rx,ry,rr,a0+spin,RED,DRED);if(b>0){X.globalAlpha=b;circ(rx,ry,rr,RED);X.globalAlpha=1}
 // labels under the discs
 const L=(s,x,a)=>line(s,x,1030,64,CREAM,lin(t,a,a+.5),lin(t,16.6,17),'center');L('His Ferrari',620,13.9);L('His tractor',1300,15);
 // the answer: a tractor. The red circle then opens into the next scene.
 const g=inn(lin(t,21.7,22.7));if(t>19.7){const q=back(lin(t,19.9,20.5)),ix=rx+8,iy=ry+130,s=.86*Math.max(0,q);
  T(t,20.05,21.5,['The answer, they say:','stick to tractors.'],1070,270,126,[CREAM,YEL]);
  if(g<=0){if(s>0)yellow(ix,iy,s,0,0,t)}
  else{const r=mix(rr,2300,g);X.save();X.beginPath();X.arc(rx,ry,r,0,TAU);X.clip();X.fillStyle=RED;X.fillRect(0,0,W,H);X.restore();
   X.save();X.beginPath();X.arc(rx,ry,r,0,TAU);X.clip();const lift=(1-out(lin(t,22.1,23.2)))*420;X.save();
   const c=pal(Math.max(t,22.01));X.translate(0,lift);sun(Math.max(t,22.01),c);land(t,dist(t),c,GY);X.restore();
   const p=io(lin(t,21.9,23.2));puff(t,mix(ix,940,p)+205,mix(iy,GY,p)-450,.25,1.3,-150,-170,34,CREAM,22.6,25.9);yellow(mix(ix,940,p),mix(iy,GY,p),mix(.86,K,p),0,dist(t),t);X.save();X.translate(0,lift);near(t,dist(t),c,GY);X.restore();X.restore()}}
}
function endCard(t){T(t,38.2,60,['Never tell a farmer','to stick to tractors.'],960,235,196,[INK,CREAM],'center');
 const p=lin(t,40,40.7);if(p>0){X.globalAlpha=p;X.fillStyle=CREAM;X.font='34px Poster';X.textAlign='center';X.letterSpacing='1px';X.fillText('Based on a story told in many versions. Unofficial film, not affiliated with Ferrari or Lamborghini.',960,1040);X.letterSpacing='0px';X.globalAlpha=1}
 X.fillStyle=INK;X.globalAlpha=S(t,43.35,43.95);X.fillRect(0,0,W,H);X.globalAlpha=1}
// ---------- screen-print paper: speckle where the ink did not take, drawn once
const G=[0,1,2].map(k=>{const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');for(let i=0;i<5200;i++){const a=h1(i+k*9000),b=h1(i*1.7+k*77+5),r=.5+1.5*h1(i+3.3)**3;g.fillStyle=i%3?'rgba(255,241,207,.30)':'rgba(29,16,48,.26)';g.beginPath();g.arc(a*W,b*H,r,0,TAU);g.fill()}return c});
function grain(t){X.drawImage(G[Math.floor(t*8)%3],0,0)}
const clock={t:0},tl=gsap.timeline({paused:true});tl.to(clock,{t:44,duration:44,ease:'none',onUpdate:()=>draw(clock.t)});window.__timelines=window.__timelines||{};window.__timelines.main=tl;
draw(0);document.fonts.load('100px Poster').then(()=>draw(clock.t));
