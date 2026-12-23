# Uso: python3 score.py <carpeta assets>. Requiere numpy, scipy y ffmpeg.
import sys,pathlib
OUT=sys.argv[1]
import numpy as np,subprocess
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
SR=48000;D=32;N=D*SR;rng=np.random.default_rng(11);S=str(pathlib.Path(__file__).resolve().parents[3]/'video-efectos-sonido'/'sfx')
def flt(x,f,k='low',o=2): return sosfilt(butter(o,f,k,fs=SR,output='sos'),x)
hz=lambda m:440*2**((m-69)/12);new=lambda:np.zeros((N,2));T=lambda d:np.arange(int(d*SR))/SR
def add(b,x,t,g=1,p=0):
    i=int(round(t*SR));x=x[:max(0,N-i)];a=(p+1)*np.pi/4;b[i:i+len(x),0]+=x*g*np.cos(a)*1.414;b[i:i+len(x),1]+=x*g*np.sin(a)*1.414
pad,mar,bass,dr=new(),new(),new(),new()
CH=[[62,66,69,73],[59,62,66,69],[55,62,66,71],[57,61,64,71]];RT=[38,35,31,33]   # Re, Si menor, Sol, La
full=lambda t:8<=t<17.5 or 20<=t<24.5 or 25.5<=t<27.5
def marimba(m,d=.55):
    x=T(d);f=hz(m);return (np.sin(2*np.pi*f*x)*np.exp(-x*8)+.35*np.sin(2*np.pi*f*3.93*x)*np.exp(-x*26)+.08*rng.standard_normal(len(x))*np.exp(-x*260))*np.minimum(x*900,1)
for b in range(14):
    x=T(2.3);e=np.minimum(x*3,1)*np.minimum((2.3-x)*4,1)
    for i,m in enumerate(CH[b%4]):
        f=hz(m);y=sum(np.sin(2*np.pi*f*h*x*(1+d)+h)/h**1.7 for h in range(1,7) for d in(-.0022,.0022))*e;add(pad,flt(y,900 if b<4 else 2000),b*2,.022*(.7 if b<4 else 1),.5*(-1)**i)
PAT=[0,None,2,1,None,3,None,2,0,None,3,None,2,1,None,3]
for k in range(int(28/.125)):
    t=k*.125;q=PAT[k%16]
    if q is None or 24.5<=t<25.5 or t>=27.5 or (t<4 and k%4):continue
    m=CH[int(t//2)%4][q]+12;add(mar,marimba(m),t,(.1 if t<8 else .15)*(1 if k%4==0 else .8),.5*np.sin(k*2.1))
    if full(t) and k%8==5:add(mar,marimba(m+12),t,.06,-.5)
def kick():x=T(.32);return np.sin(2*np.pi*(48*x+(1-np.exp(-x*36))*3.2))*np.exp(-x*10)
def clap():x=T(.2);return flt(rng.standard_normal(len(x)),[1100,7000],'band')*(np.exp(-x*26)+np.exp(-abs(x-.012)*300))
def hat(d):x=T(.15);return flt(rng.standard_normal(len(x)),8000,'high')*np.exp(-x*d)
duck=np.ones(N)
for k in range(D*4):
    t=k*.25
    if full(t):
        if k%2==0:
            add(dr,kick(),t,.55);i=int(t*SR);L=int(.26*SR);duck[i:i+L]=np.minimum(duck[i:i+L],np.linspace(.4,1,L))
        if k%4==2:add(dr,clap(),t,.13,.1)
        add(dr,hat(32 if k%2 else 80),t,.06 if k%2 else .03,.3)
        if k%8 in(0,3,6,7):
            x=T(.24);f=hz(RT[int(t//2)%4]+(12 if k%8==7 else 0));add(bass,np.tanh(1.6*(np.sin(2*np.pi*f*x)+.45*np.sin(4*np.pi*f*x)))*np.exp(-x*4)*np.minimum((.24-x)*60,1)*np.minimum(x*300,1),t,.24)
    elif 4<=t<8 or 17.5<=t<20:add(dr,hat(80),t,.045 if k%2==0 else .025,.3)
    if t in(5,6,7):add(dr,kick(),t,.45)
for a in(7,24.5):
    for q in range(8):add(dr,clap(),a+q*.125,.02+.012*q)
for j,m in enumerate((38,50,57,62,66,69,74,78)):   # acorde final con el logo
    x=T(3.9);f=hz(m);add(pad,(np.sin(2*np.pi*f*x)+.25*np.sin(4*np.pi*f*x)*np.exp(-x*3))*np.exp(-x*.9)*np.minimum(x*90,1),28,.085 if j else .2,.4*np.sin(j))
for j,m in enumerate((74,78,81,85,86)):add(mar,marimba(m,.9),28+j*.125,.14,.3*(-1)**j)
x=T(1.9);ir=np.stack([flt(flt(rng.standard_normal(len(x)),6000),250,'high')*np.exp(-x*3.4)for _ in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
wet=mar*.6+pad*.3;rv=np.stack([fftconvolve(wet[:,c],ir[:,c])[:N]for c in(0,1)],1)
mus=np.tanh(((pad+bass+mar+rv*.5)*duck[:,None]+dr)*1.25)*.62;f=np.ones(N);n=int(.9*SR);f[-n:]=np.linspace(1,0,n)**1.5
def L(p):
    r=subprocess.run(['ffmpeg','-v','error','-i',f'{S}/{p}','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout;x=np.frombuffer(r,np.float32).astype(float);return x/abs(x).max()
c={k:L('kit/'+k+'.ogg')for k in('click','impact','pop','riser','tick','whoosh')};w2=L('whoosh/fs-264777-swoosh.ogg');fx=new()
def at(x,t,g,p=0):add(fx,x,max(0,t-np.argmax(abs(x))/SR),g,p)
for a,b,n in((.35,1.65,19),(2,2.75,14),(20,21,8),(22,22.45,4)):
    for i in range(n):at(c['tick'],a+(b-a)*(i+1)/n,.12+.05*rng.random(),.3 if a>19 else -.2)
at(c['pop'],2.9,.6);at(w2,4.5,.35);at(c['riser'],7.95,.32);at(c['impact'],8.03,.6)
for i,t in enumerate((9,9.25,9.5)):at(c['pop'],t+.02,.45,-.5+.5*i)
for t,g,x in((11.6,.4,w2),(18.65,.42,w2),(25.15,.42,c['whoosh']),(27.8,.32,c['whoosh'])):at(x,t,g)
at(c['pop'],13.05,.5,.35);at(c['pop'],14.55,.5,.4);at(c['click'],16.5,.6,.4);at(c['pop'],19.6,.35,.35);at(c['pop'],22.55,.5,.4);at(c['click'],24.5,.6,.4);at(c['impact'],28.02,.7)
wavfile.write(OUT+'/music.wav',SR,(mus*f[:,None]*32767).astype(np.int16));wavfile.write(OUT+'/sfx.wav',SR,(np.clip(fx*.75,-.95,.95)*32767).astype(np.int16))
