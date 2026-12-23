# Spy-surf score in D minor, 120 bpm (one beat = 0.5 s), plus engines and effects. Original music, all synthesised here.
import numpy as np,subprocess,os,sys
from scipy.signal import butter,sosfilt,fftconvolve,lfilter
from scipy.io import wavfile
SR=48000;D=44;N=D*SR;rng=np.random.default_rng(63);S=sys.argv[1];OUT=sys.argv[2]
def flt(x,f,k='low',o=2):return sosfilt(butter(o,f,k,fs=SR,output='sos'),x)
hz=lambda m:440*2**((m-69)/12);T=lambda d:np.arange(int(d*SR))/SR;new=lambda:np.zeros((N,2))
def add(b,x,t,g=1,p=0):
    i=int(round(t*SR))
    if i>=N or i<0:return
    x=x[:N-i];a=(p+1)*np.pi/4;b[i:i+len(x),0]+=x*g*np.cos(a)*1.414;b[i:i+len(x),1]+=x*g*np.sin(a)*1.414
def pluck(m,d,br=.5,dec=.996):   # plucked string
    n=int(SR/hz(m)-.5);x=np.zeros(int(d*SR));e=rng.uniform(-1,1,n);e=lfilter([br],[1,br-1],e);e-=e.mean();x[:n]=e
    a=np.zeros(n+2);a[0]=1;a[n]=-dec*.5;a[n+1]=-dec*.5;return lfilter([1],a,x)
def twang(m,d=.9):x=pluck(m,d,.75,.9975);x=x/abs(x).max();x=np.tanh(2.2*flt(flt(x,3800),130,'high'));t=T(d)[:len(x)];return x*(1-.22*(1+np.sin(TAU*6.4*t)))*np.minimum((d-t)*30,1)
TAU=2*np.pi
def ubass(m,d=.45):t=T(d);f=hz(m);return (np.sin(TAU*f*t)+.5*np.sin(TAU*2*f*t)*np.exp(-t*7)+.2*np.sin(TAU*3*f*t)*np.exp(-t*14)+.25*rng.standard_normal(len(t))*np.exp(-t*220))*np.exp(-t*3.2)*np.minimum((d-t)*50,1)
def vibe(m,d=1.6):t=T(d);f=hz(m);return (np.sin(TAU*f*t)+.3*np.sin(TAU*4*f*t)*np.exp(-t*9))*np.exp(-t*2.4)*(1+.25*np.sin(TAU*5*t))*np.minimum(t*500,1)*np.minimum((d-t)*20,1)
def brass(m,d):
    t=T(d);f=hz(m);v=1+.004*np.sin(TAU*5.5*t)*np.minimum(t*2,1);ph=TAU*np.cumsum(f*v*(1-.03*np.exp(-t*40)))/SR;e=np.minimum(t*45,1)*np.minimum((d-t)*22,1)*(.65+.35*np.exp(-t*7))
    x=sum(np.sin(h*ph)/h**(1+.55*(1-e)) for h in range(1,14));return x*e
def bongo(hi):t=T(.22);f=(410 if hi else 270);return (np.sin(TAU*(f*t+18*(1-np.exp(-t*40))/40))*np.exp(-t*20)+.25*rng.standard_normal(len(t))*np.exp(-t*160))
def kick():t=T(.3);return np.sin(TAU*(52*t+(1-np.exp(-t*34))*2.6))*np.exp(-t*11)
def snare(g=1):t=T(.24);return (flt(rng.standard_normal(len(t)),[900,8000],'band')*np.exp(-t*17)+.7*np.sin(TAU*190*t)*np.exp(-t*24))
def ride():t=T(.5);x=flt(rng.standard_normal(len(t)),5500,'high');return x*np.exp(-t*(9))+.12*np.sin(TAU*3170*t)*np.exp(-t*12)
def snap():t=T(.12);return flt(rng.standard_normal(len(t)),[1500,4200],'band')*(np.exp(-t*70)+.5*np.exp(-abs(t-.011)*500))
gt,bs,dr,br,vb=new(),new(),new(),new(),new()
B=.5
# two-bar bass figures: Dm | Bb | Gm | A
WALK=[[38,41,45,43],[34,38,41,40],[31,34,38,37],[33,37,40,37]]
RIFF=[(0,62),(.5,62),(1,65),(1.5,69),(2.5,68),(3,65),(3.5,62)],[(0,58),(.5,58),(1,62),(1.5,65),(2.5,69),(3,67),(3.5,65)],[(0,67),(1,70),(1.5,74),(2.5,72),(3,70),(3.5,67)],[(0,69),(.5,73),(1,76),(1.5,73),(2.5,70),(3,69),(3.5,64)]
CH=[[62,65,69,74],[58,62,65,70],[55,62,67,70],[57,61,67,73]]
def groove(a,b,full,bar0=0):
    k=0
    while a+k*B<b-.01:
        t=a+k*B;bar=(k//4+bar0)%4;q=k%4
        add(bs,ubass(WALK[bar][q]),t,.34);
        if full:
            add(dr,kick(),t if q in(0,2) else t+.25,.42 if q in(0,2) else .2)
            if q in(1,3):add(dr,snare(),t,.2,.1)
            if q==3:add(dr,snare(),t+.25,.11,.1)
            for h in(0,.25):add(dr,ride(),t+h,.05 if h else .075,.35)
        for h,hi,g in((0,q%2==0,.11),(.125,True,.05),(.25,False,.1),(.375,True,.07)):add(dr,bongo(hi),t+h,g,-.45)
        if q==0 and t+2<=b+.01:
            for o,m in RIFF[bar]:
                if t+o*B<b:add(gt,twang(m-12 if not full else m,.8),t+o*B,.17 if full else .13,-.25)
        k+=1
groove(1,5,False);groove(5.5,9.5,True)
add(dr,snare(),5.25,.2);add(dr,snare(),5.375,.24)
for t in(9.5,10.25,10.5,11.5,11.75,12.25):add(bs,ubass(38,.3),t,.3);add(dr,snare(),t+.125,.09)   # it stalls
for i,t in enumerate((9.5,10.5,11.5)):add(gt,twang(62-i*2,1),t,.16,-.2)
for k in range(10):   # studio: snaps, tiptoe bass, vibes
    t=13+k*B
    if 13<=t<21.9:
        pass
for k in range(17):
    t=13.5+k*B;bar=[0,0,3,0,2][k//4]
    if k%2:add(dr,snap(),t,.2,.3)
    add(bs,ubass(WALK[bar][k%4]),t,.28)
    if k%4 in(0,3):
        for j,m in enumerate(CH[bar][1:]):add(vb,vibe(m+12),t+(.25 if k%4==3 else 0),.055,.4*(-1)**j)
for t,c in((14.65,(62,69,74)),(17.75,(74,81))):[add(vb,vibe(m+7),t,.08,.3) for m in c]
for t,d in((19.6,.22),(19.85,.7),(20.5,.2),(21,.2),(21.25,.55)):
    for j,m in enumerate((50,57,61,65,68) if t>20.4 else (50,57,62,65,69)):add(br,brass(m,d),t,.05,.5*(j-2)/2)
for k in range(8):   # building
    t=22+k*B
    for h,hi,g in((0,k%2==0,.12),(.125,True,.06),(.25,False,.11),(.375,True,.08)):add(dr,bongo(hi),t+h,g,-.4)
    add(bs,ubass(38+[0,0,3,3,5,5,6,7][k]),t,.32)
    if k%2==0:add(gt,twang(62+[0,3,5,6][k//2],.9),t,.17,-.2)
for i in range(28):add(dr,snare(),26+i*.0625,.03+.17*(i/28)**1.6,.3*np.sin(i))
for j,m in enumerate((50,57,62,65,69,74)):add(br,brass(m,.9),27.75,.055,.5*(j-2.5)/2.5)
groove(28,36,True)
for bar in range(4):   # brass answers on top
    t=28+bar*2
    for o,d in((0,.16),(1.25,.16),(1.5,.4)):
        for j,m in enumerate(CH[bar]):add(br,brass(m+(0 if bar<3 else 0),d),t+o,.036,.5*(j-1.5)/1.5)
for t in(36,36.25,36.5,36.75):add(dr,snare(),t,.2);add(bs,ubass(33+int((t-36)*8)//2,.25),t,.3)
for t,c,d in((37,(50,57,62,66,69,74),1.4),(38.5,(46,58,62,65,70),.9),(39.5,(45,57,61,64,69,73),.45),(40,(38,50,57,62,66,69,74),2.9)):
    for j,m in enumerate(c):add(br,brass(m,d),t,.045,.6*(j-3)/3)
    add(dr,kick(),t,.6);add(bs,ubass(c[0]-(12 if c[0]>45 else 0),1.6),t,.4);add(dr,ride(),t,.2)
for i,m in enumerate((62,66,69,74,78,81)):add(gt,twang(m,2.6),40.5+i*.125,.13,-.4+.16*i)
add(gt,twang(38,3),40,.25)
t=T(1.8);ir=np.stack([flt(flt(rng.standard_normal(len(t)),5200),260,'high')*np.exp(-t*3.6) for _ in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
wet=gt*.7+br*.45+vb*.6+dr*.12;rv=np.stack([fftconvolve(wet[:,c],ir[:,c])[:N] for c in(0,1)],1)
mus=np.tanh((gt+bs+dr+br+vb+rv*.55)*1.15)*.7;f=np.ones(N);n=int(1.0*SR);f[-n:]=np.linspace(1,0,n)**1.5;mus*=f[:,None]
# ---- engines, following the same speeds as the picture
def L(p):
    r=subprocess.run(['ffmpeg','-v','error','-i',f'{S}/{p}','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout;x=np.frombuffer(r,np.float32).astype(float);return x/abs(x).max()
tt=np.arange(N)/SR;fx=new();env=lambda xs,ys:np.interp(tt,xs,ys)
def chug(e):
    ph=(tt*4)%1/4;x=np.sin(TAU*(62*ph+(1-np.exp(-ph*50))*1.5))*np.exp(-ph*17)+.5*flt(rng.standard_normal(N),900)*np.exp(-ph*24);return x*e
def motor(f0,e):
    ph=TAU*np.cumsum(f0)/SR;x=sum(np.sin(h*ph+h*h)/h**.8 for h in(1,2,3,4,6,8,12))*(1+.35*np.sin(ph/2))+.5*flt(rng.standard_normal(N),1400);return flt(np.tanh(x*.7),2600)*e
tr=chug(env([0,.4,3,5.6,6.7,22.3,23.2,25.9,26.6],[0,.5,.45,.4,0,0,.42,.42,0]))
rc=motor(env([5,6.2,7.2,8.2,9.6,10,10.4,10.8,11.2,12.2,13],[70,150,125,165,140,70,120,60,95,50,30]),env([5.1,5.9,6.6,7.4,9.5,11,12.4,12.9],[0,.24,.17,.08,.09,.13,.06,0]))
yc=motor(env([26.4,27.7,28.6,29,30.5,31,33,34,36.5,44],[45,90,170,120,175,130,190,150,205,200]),env([26.4,27.6,28.6,30,33,34.4,36.5,39,42],[0,.16,.17,.07,.07,.1,.09,.02,0]))
for x,p in((tr,.1),(rc,0),(yc,.1)):add(fx,x,0,1,p)
c={k:L('kit/'+k+'.ogg') for k in('click','impact','pop','riser','tick','whoosh')};w2=L('whoosh/fs-264777-swoosh.ogg')
at=lambda x,t,g,p=0:add(fx,x,max(0,t-np.argmax(abs(x))/SR),g,p)
at(w2,5.9,.4);at(c['whoosh'],12.95,.45);at(c['click'],13.4,.5,-.4);at(w2,14.6,.35,.4);at(c['click'],15.0,.55,.4)
for i in range(8):at(c['tick'],15.35+i*.15,.16,.3*(-1)**i)
at(c['pop'],17.85,.5,.4);at(c['pop'],18.2,.4,.4);at(c['impact'],19.62,.55,-.3);at(c['pop'],20.2,.5,-.3);at(c['whoosh'],22.4,.5);at(c['riser'],27.7,.35);at(c['impact'],27.75,.7);at(w2,26.3,.3,-.3);at(w2,31.7,.35);at(w2,33.6,.4,.5);at(c['whoosh'],37.4,.4);at(c['impact'],40,.45)
for t0 in(.75,5.55,9.55,23.55,27.95,32.4,38.25):at(c['tick'],t0+.1,.14,-.4)
wavfile.write(f'{OUT}/music.wav',SR,(np.clip(mus,-1,1)*32767).astype(np.int16));wavfile.write(f'{OUT}/sfx.wav',SR,(np.clip(fx*.7,-.95,.95)*32767).astype(np.int16))
