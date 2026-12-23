# A waltz that shrinks with the posters: brass band, trio, ukulele, toy piano, music box. Then the whole band comes back.
# 150 bpm in three (beat 0.4 s, bar 1.2 s). Original tune, all synthesised here.
import numpy as np,sys
from scipy.signal import butter,sosfilt,fftconvolve,lfilter
from scipy.io import wavfile
SR=48000;D=48;N=D*SR;rng=np.random.default_rng(585);TAU=2*np.pi;B=.4;BAR=1.2
flt=lambda x,f,k='low',o=2:sosfilt(butter(o,f,k,fs=SR,output='sos'),x);T=lambda d:np.arange(int(d*SR))/SR;hz=lambda m:440*2**((m-69)/12);nz=lambda n:rng.standard_normal(n);new=lambda:np.zeros((N,2))
def add(b,x,t,g=1,p=0):
    i=int(round(t*SR))
    if i<0 or i>=N:return
    x=x[:N-i];a=(p+1)*np.pi/4;b[i:i+len(x),0]+=x*g*np.cos(a)*1.414;b[i:i+len(x),1]+=x*g*np.sin(a)*1.414
env=lambda t,d,a=60,r=20:np.minimum(t*a,1)*np.minimum((d-t)*r,1)
def brass(m,d,br=1.1,vib=1):
    t=T(d);f=hz(m)*(1+.004*vib*np.sin(TAU*5.4*t)*np.minimum(t*2.5,1));ph=TAU*np.cumsum(f)/SR;e=env(t,d,32,16)*(.75+.25*np.exp(-t*5));return sum(np.sin(h*ph)/h**(br+.8*(1-e))for h in range(1,12))*e
def reed(m,d):t=T(d);ph=TAU*hz(m)*t;return (np.sin(ph)+.5*np.sin(3*ph)+.25*np.sin(5*ph)+.1*np.sin(7*ph))*env(t,d,40,20)
def pluck(m,d,br=.6):
    n=int(SR/hz(m)-.5);x=np.zeros(int(d*SR));e=lfilter([br],[1,br-1],rng.uniform(-1,1,n));x[:n]=e-e.mean();a=np.zeros(n+2);a[0]=1;a[n]=a[n+1]=-.4965;y=lfilter([1],a,x);return y/abs(y).max()*np.minimum((d-T(d)[:len(y)])*30,1)
def toy(m,d=.8):t=T(d);f=hz(m);return (np.sin(TAU*f*t)+.5*np.sin(TAU*2.76*f*t)*np.exp(-t*12)+.3*np.sin(TAU*5.4*f*t)*np.exp(-t*30))*np.exp(-t*6)*np.minimum(t*900,1)
def mbox(m,d=1.8):t=T(d);f=hz(m);return (np.sin(TAU*f*t)+.18*np.sin(TAU*6.27*f*t)*np.exp(-t*24)+.25*np.sin(TAU*2*f*t)*np.exp(-t*5))*np.exp(-t*2.8)*np.minimum(t*1200,1)
def whis(m,d):t=T(d);f=hz(m)*(1+.008*np.sin(TAU*5.8*t)*np.minimum(t*3,1))*(1-.03*np.exp(-t*35));return (np.sin(TAU*np.cumsum(f)/SR)+.05*flt(nz(len(t)),[2000,6000],'band'))*env(t,d,40,18)
bd=lambda:np.sin(TAU*(62*T(.35)+1.3*(1-np.exp(-T(.35)*30))))*np.exp(-T(.35)*10);sn=lambda:flt(nz(int(.14*SR)),[1200,7500],'band')*np.exp(-T(.14)*30);cym=lambda d=.9:flt(nz(int(d*SR)),4500,'high')*np.exp(-T(d)*(4/d))
CH=[(41,(57,60,65)),(41,(57,60,65)),(46,(58,62,65)),(41,(57,60,65)),(43,(58,62,67)),(36,(58,60,64)),(41,(57,60,65)),(36,(58,60,64))]
TU=[[(0,72,1.5),(1.5,74,.5),(2,72,1)],[(0,69,2),(2,65,1)],[(0,70,1.5),(1.5,72,.5),(2,70,1)],[(0,69,3)],[(0,67,1.5),(1.5,69,.5),(2,70,1)],[(0,72,1),(1,76,1),(2,74,1)],[(0,77,2),(2,72,1)],[(0,76,1),(1,74,1),(2,70,1)]]
lo,ha,me,dr,fx=new(),new(),new(),new(),new()
def band(b0,n,style,off=0,g=1,up=0):
    for k in range(n):
        t=(b0+k)*BAR;r,c=CH[(k+off)%8];tn=TU[(k+off)%8]
        if style=='full':
            add(lo,brass(r,.36,1.5,0),t,.17*g,-.2)
            for q in(1,2):
                for j,m in enumerate(c):add(ha,brass(m,.2,1.3,0),t+q*B,.034*g,.5*(j-1))
                add(dr,sn(),t+q*B,.1*g,.2)
            add(dr,bd(),t,.4*g);add(dr,cym(.35),t,.05*g,.3)
            for o,m,d in tn:add(me,brass(m+up,d*B*.94),t+o*B,.085*g,-.1);add(me,brass(m-(3 if (m%12)in(0,5,9)else 4)+up,d*B*.94),t+o*B,.05*g,.3);add(me,toy(m+12),t+o*B,.04*g,.5)
        if style=='trio':
            add(lo,pluck(r+12,.5,.5),t,.24,-.2)
            for q in(1,2):
                for j,m in enumerate(c):add(ha,pluck(m,.25,.8),t+q*B,.07,.4*(j-1))
            for o,m,d in tn:add(me,reed(m,d*B*.9),t+o*B,.075,.1)
        if style=='uke':
            add(lo,pluck(r+24,.4,.7),t,.16)
            for q in(1,2):
                for j,m in enumerate(c):add(ha,pluck(m+12,.28,.9),t+q*B+j*.012,.06,.3*(j-1))
            for o,m,d in tn:add(me,whis(m+12,d*B*.9),t+o*B,.055,.1)
        if style=='toy':
            for q in(0,1,2):add(ha,toy((r+36 if q==0 else c[q]+12),.5),t+q*B,.07,-.3)
            for o,m,d in tn:add(me,toy(m+19),t+o*B,.11,.2)
        if style=='box':
            for o,m,d in tn[:2]:add(me,mbox(m+24),t+o*B,.08,.15)
band(0,4,'full');band(4,3,'trio',4);band(7,3,'uke',0);band(10,3,'toy',4);band(13,3,'box',0)
for i in range(30):add(dr,sn(),19.2+i*.08,.03+.13*(i/30)**1.5,.2*np.sin(i))
for i,m in enumerate((53,57,60,65,69,72)):add(ha,brass(m,2.4-i*.36,1.2),19.2+i*.36,.045,.5*np.sin(i*2))
add(dr,cym(1.6),21.6,.3);add(dr,bd(),21.6,.6);band(18,5,'full',0,1.15);band(23,7,'uke',4);band(23,7,'trio',4)
band(30,1,'full',0);band(31,1,'trio',1);band(32,1,'uke',2);band(33,1,'toy',3);band(34,2,'box',4)
for i,(t,m)in enumerate(((43.6,77),(44.0,72),(44.4,69))):add(me,mbox(m+12-i*0),t,.12-.03*i)
for t,c,d in((45.0,(29,41,53,57,60,65,69,72,77),.35),(45.4,(29,41,53,57,60,65,69,72,77),.25),(45.8,(29,41,53,57,60,65,69,72,77),1.9)):
    for j,m in enumerate(c):add(me,brass(m,d,1.1),t,.05,.6*(j-4)/4)
    add(dr,bd(),t,.6);add(dr,cym(1.2 if d>1 else .4),t,.25)
# foley
pop=lambda f=420:(lambda t:np.sin(TAU*(f*t+40*(1-np.exp(-t*60))/60*8))*np.exp(-t*34))(T(.16));
step=lambda:flt(nz(int(.05*SR)),[300,1800],'band')*np.exp(-T(.05)*90)
for a,b in((.3,3.4),(3.5,4.9),(7.3,8.5),(10.9,12.1),(14.5,15.8),(18.5,21.4)):
    for i in range(int((b-a)/.2)):add(fx,step(),a+i*.2+.02*(i%2),.1,-.4)
t=T(.9);add(fx,flt(nz(len(t)),[500,2600],'band')*np.sin(np.pi*np.minimum(t/.8,1))**2,21.55,.12,.3);add(fx,bd(),22.4,.3,.3)
for i in range(7):add(fx,pop(380+45*i),22.45+i*.2,.28,.35)
for i in range(6):add(fx,pop(520),29.85+i*.8,.12,.4);add(fx,pop(260),30.55+i*.8,.3,.1);add(fx,step(),30.55+i*.8,.25,.1)
t=T(1.6);add(fx,flt(nz(len(t)),[2500,6000],'band')*(.5+.5*np.sign(np.sin(TAU*17*t)))*np.linspace(1,0,len(t)),27.7,.035,.5)
for i in range(6):add(fx,pop(700+(5-i)*-60+i*70),37.2+i*.35 if i<5 else 40,.2,-.5+.2*i)
t=T(1.5);ir=np.stack([flt(flt(nz(len(t)),6000),220,'high')*np.exp(-t*4.2)for _ in(0,1)],1);ir/=np.sqrt((ir**2).sum(0));wet=me*.7+ha*.5+dr*.3+lo*.15;rv=np.stack([fftconvolve(wet[:,c],ir[:,c])[:N]for c in(0,1)],1)
m=np.tanh((lo+ha+me+dr+fx+rv*.42)*1.25)*.78;f=np.ones(N);n=int(.4*SR);f[-n:]=np.linspace(1,0,n);wavfile.write(sys.argv[1],SR,(m*f[:,None]*32767).astype(np.int16))
