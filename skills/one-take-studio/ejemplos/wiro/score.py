# Uso: python3 score.py <carpeta assets del proyecto>. Escribe musica.wav y efectos.wav. Requiere numpy, scipy y ffmpeg.
import sys,pathlib
import numpy as np,subprocess
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
OUT=pathlib.Path(sys.argv[1]);SR=48000;N=48*SR;B=.5;rng=np.random.default_rng(5)
def flt(x,f,k='low',o=2): return sosfilt(butter(o,f,k,fs=SR,output='sos'),x)
hz=lambda m:440*2**((m-69)/12)
def add(bus,x,t,g=1,p=0):
    i=int(round(t*SR)); 
    if i>=N: return
    x=x[:N-i]; bus[i:i+len(x),0]+=x*g*np.cos((p+1)*np.pi/4)*1.414; bus[i:i+len(x),1]+=x*g*np.sin((p+1)*np.pi/4)*1.414
def saw(f,n,det=0): 
    ph=(np.arange(n)*f*(1+det)/SR+rng.random())%1; dt=f/SR; y=2*ph-1; a=ph<dt; b=ph>1-dt
    y[a]-=2*ph[a]/dt-(ph[a]/dt)**2-1; z=(ph[b]-1)/dt; y[b]-=z*z+2*z+1; return y
new=lambda:np.zeros((N,2))
pad,arp,bass,dr,lead=new(),new(),new(),new(),new()
CH=[[58,62,65,69,72],[53,60,65,69,72],[60,64,67,71,74],[57,62,65,69,76]]; RT=[34,41,36,38]
bar=lambda b:CH[b%4]
# secciones por tiempo
full=lambda t:(8<=t<19)or(24<=t<28)or(31<=t<38)or(40<=t<43.9)
for b in range(22):
    n=int(2.35*SR);env=np.minimum(np.linspace(0,1,n)*9,1)*np.minimum(np.linspace(1,0,n)*6,1);t=b*2
    g=.5 if t<4 else .8 if t<8 else 1
    cut=[500,650,900,1500][b] if b<4 else 2600 if full(t) else 1700
    for i,m in enumerate(bar(b)):
        for d,p in((-.004,-.7),(.004,.7),(0,0)): add(pad,flt(saw(hz(m),n,d)*env,cut),t,.035*g,p)
pat=[0,2,4,1,3,2,4,3]
for k in range(int(44/.125)):
    t=k*.125;b=int(t//2);c=bar(b);m=c[pat[k%8]]+12*(1+(k%16>=8 and k%2))
    if t<2 or(k%8 in(5,)and full(t)):continue
    n=int(.42*SR);x=np.arange(n)/SR;f=hz(m);y=(np.sin(2*np.pi*f*x+1.6*np.exp(-x*16)*np.sin(2*np.pi*f*2*x))+.25*np.sin(4*np.pi*f*x))*np.exp(-x*11)*np.minimum(x*500,1)
    g=.05+.05*min(1,(t-2)/5) if t<8 else .1
    if 28<=t<31 or 38<=t<40:g=.075
    add(arp,y,t,g*(1 if k%4==0 else .72),.55*np.sin(k*1.7))
for k in range(int(48/.25)):
    t=k*.25
    if not full(t):continue
    r=RT[int(t//2)%4];on=k%8 in(0,2,3,5,6,7)
    if on:
        n=int(.24*SR);x=np.arange(n)/SR;f=hz(r+(12 if k%8 in(3,7)else 0));y=flt(saw(f,n)*.5+np.sin(2*np.pi*f*x),620)*np.exp(-x*5)*np.minimum((n-np.arange(n))/600,1);add(bass,np.tanh(y*1.5),t,.24)
def kick():
    x=np.arange(int(.34*SR))/SR;return np.sin(2*np.pi*(46*x+ (1-np.exp(-x*34))*3.6))*np.exp(-x*9)+.25*rng.standard_normal(len(x))*np.exp(-x*400)
def clap():
    x=np.arange(int(.24*SR))/SR;z=flt(rng.standard_normal(len(x)),[900,6500],'band');e=sum(np.exp(-np.abs(x-d)*(260 if x is None else 260))*(x>=d) for d in(0,.011,.022))+.7*np.exp(-x*22);return z*e
def hat(d):
    x=np.arange(int(.2*SR))/SR;return flt(rng.standard_normal(len(x)),7500,'high')*np.exp(-x*d)
duck=np.ones(N)
for k in range(96):
    t=k*B
    if full(t)and not(18.5<=t<19):
        add(dr,kick(),t,.62);i=int(t*SR);L=int(.3*SR);duck[i:i+L]=np.minimum(duck[i:i+L],.35+.65*np.linspace(0,1,L)**.8)
        if k%2:add(dr,clap(),t,.16,.1)
        for h in(0,.125,.25,.375):add(dr,hat(24 if h==.25 else 75),t+h,(.085 if h==.25 else .04),.3)
    elif 4<=t<8 or 28<=t<31 or 22<=t<24 or 38<=t<40:
        add(dr,hat(70),t,.05,-.2);add(dr,hat(70),t+.25,.035,.3)
    if 28<=t<30.5:add(dr,kick(),t,.38)
for a,b in((7,8),(23,24),(39,40)):   # redoble corto que sube
    for q in range(8):add(dr,clap(),a+q*.125,.03+.013*q)
# melodia: corta, en las partes llenas
MEL=[(0,74),(.75,77),(1.5,76),(2,72),(2.75,74),(4,76),(4.75,79),(5.5,77),(6,76),(6.75,74)]
for s,e in((8,16),(31,38),(40,44)):
    for d,m in MEL:
        if s+d<e:
            q=(s%8);n=int(.8*SR);x=np.arange(n)/SR;f=hz(m+0)
            y=(np.sin(2*np.pi*f*x)+.35*np.sin(4*np.pi*f*x)*np.exp(-x*8)+.12*np.sin(6*np.pi*f*x)*np.exp(-x*14))*np.exp(-x*3.6)*np.minimum(x*200,1);add(lead,y,s+d,.085,.1)
for m in(34,46,58,65,69,74,77):   # acorde final
    n=int(3.9*SR);x=np.arange(n)/SR;f=hz(m);y=(np.sin(2*np.pi*f*x)+.3*np.sin(4*np.pi*f*x)*np.exp(-x*3))*np.exp(-x*.95)*np.minimum(x*120,1);add(lead,y,44,.1 if m>50 else .2,.4*np.sin(m))
ir=rng.standard_normal((int(2.2*SR),2))*np.exp(-np.arange(int(2.2*SR))/SR*3.1)[:,None];ir=np.stack([flt(flt(ir[:,c],5200),250,'high')for c in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
wet=arp*.5+lead*.6+pad*.25
rv=np.stack([fftconvolve(wet[:,c],ir[:,c])[:N]for c in(0,1)],1)
mus=(pad+bass+arp*.9+rv*.5)*duck[:,None]+lead+dr
mus=np.tanh(mus*1.25)*.62
fade=np.ones(N);fade[-int(1.2*SR):]=np.linspace(1,0,int(1.2*SR))**1.5;mus*=fade[:,None]
wavfile.write(OUT/'musica.wav',SR,(mus*32767).astype(np.int16))
# efectos (CC0)
S=pathlib.Path(__file__).resolve().parents[3]/'video-efectos-sonido'/'sfx'
def L(f):
    r=subprocess.run(['ffmpeg','-v','error','-i',f'{S}/{f}','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout;x=np.frombuffer(r,np.float32).astype(float);return x/max(1e-6,abs(x).max())
c={k:L('kit/'+k+'.ogg')for k in('click','impact','pop','riser','tick','whoosh')};w2=L('whoosh/fs-264777-swoosh.ogg');lo=L('impact/kenney-impact-impactsoft-heavy-000.ogg');pk=[c['pop'],L('pop/fs527522.ogg'),L('pop/kenney-interface-pluck-001.ogg')]
print({k:len(v)/SR for k,v in dict(w2=w2,lo=lo).items()})
fx=new();peak=lambda x:np.argmax(abs(x))/SR
def at(x,t,g,p=0):add(fx,x,max(0,t-peak(x)),g,p)
add(fx,c['riser'],8-len(c['riser'])/SR,.4)
for t,g in((8.03,.75),(40.02,.75),(44,.45)):at(c['impact'],t,g);at(lo,t,g*.7)
for t in(11.5,27.5):at(c['click'],t+.015,.65,.3)
for i,t in enumerate((14.5,15.5,16.5)):at(pk[0],t+.03,.5,.4)
for i in range(4):at(pk[0],38.0+i*.125,.24,-.6+.4*i)
for t,g,x in((11.65,.2,c['whoosh']),(19.25,.42,w2),(23.95,.3,c['whoosh']),(27.95,.5,w2),(30.85,.36,c['whoosh']),(34.15,.2,c['whoosh']),(37.45,.32,w2),(39.9,.45,c['whoosh']),(43.2,.28,c['whoosh'])):at(x,t,g)
for i,t in enumerate((28.62,29.12,29.62)):at(c['tick'],t,.4)
at(lo,34.52,.7);at(pk[0],31.1,.4,.4)
wavfile.write(OUT/'efectos.wav',SR,(np.clip(fx*.8,-.95,.95)*32767).astype(np.int16))
