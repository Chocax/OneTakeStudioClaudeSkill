# Cumbia at 100 bpm (beat 0.6 s), trombones that hold the vowels, and radio static. Everything is synthesised here.
import numpy as np,sys
from scipy.signal import butter,sosfilt,fftconvolve,lfilter
from scipy.io import wavfile
SR=48000;D=60;N=D*SR;rng=np.random.default_rng(29);TAU=2*np.pi;B=.6;BAR=2.4
flt=lambda x,f,k='low',o=2:sosfilt(butter(o,f,k,fs=SR,output='sos'),x);T=lambda d:np.arange(int(d*SR))/SR;hz=lambda m:440*2**((m-69)/12);nz=lambda n:rng.standard_normal(n);new=lambda:np.zeros((N,2))
def add(b,x,t,g=1,p=0):
    i=int(round(t*SR))
    if i<0 or i>=N:return
    x=x[:N-i];a=(p+1)*np.pi/4;b[i:i+len(x),0]+=x*g*np.cos(a)*1.414;b[i:i+len(x),1]+=x*g*np.sin(a)*1.414
def drum(f,drop,dec,d,n=.2,nf=1800):t=T(d);return np.sin(TAU*(f*t+drop*(1-np.exp(-t*35))/35))*np.exp(-t*dec)+n*flt(nz(len(t)),nf)*np.exp(-t*70)
tamb=lambda:drum(58,60,7,.6,.15);llam=lambda:drum(196,50,17,.3,.35,3000);ale=lambda f:drum(f,70,22,.22,.4,4500);rim=lambda:flt(nz(int(.05*SR)),[1800,6000],'band')*np.exp(-T(.05)*120)
def guach(d):t=T(d);r=(.5+.5*np.sign(np.sin(TAU*62*t)))*np.minimum(t*60,1)*np.minimum((d-t)*60,1);return flt(nz(len(t)),[3500,11000],'band')*r
def gaita(m,d):   # cane flute: breathy, slides up into the note
    t=T(d);f=hz(m)*(1-.035*np.exp(-t*28))*(1+.006*np.sin(TAU*5.6*t)*np.minimum(t*3,1));ph=TAU*np.cumsum(f)/SR;e=np.minimum(t*30,1)*np.minimum((d-t)*18,1)
    return (np.sin(ph)+.38*np.sin(2*ph)+.3*np.sin(3*ph)+.1*np.sin(5*ph)+.16*flt(nz(len(t)),[1200,5200],'band'))*e
def bass(m,d):t=T(d);f=hz(m);return np.tanh(1.5*(np.sin(TAU*f*t)+.4*np.sin(2*TAU*f*t)*np.exp(-t*5)))*np.exp(-t*2.6)*np.minimum((d-t)*40,1)*np.minimum(t*300,1)
def addst(b,x,t,g):i=int(t*SR);x=x[:N-i];b[i:i+len(x)]+=x*g
# The shout is played, not spoken: trombones hit for the consonants and slide for the vowels, as in a porro band.
def bone(m0,m1,d,vib=1):
    t=T(d);u=t/d;m=m0+(m1-m0)*u**1.4;f=440*2**((m-69)/12)*(1-.025*np.exp(-t*30))*(1+.007*vib*np.sin(TAU*5.3*t)*np.clip((t-.5)*1.5,0,1));ph=TAU*np.cumsum(f)/SR
    e=np.minimum(t*38,1)*np.minimum((d-t)*20,1);k=.55+.35*u if d>1 else .8*np.exp(-t*3)+.1
    return sum(np.sin(h*ph)*np.exp(-(h-1)*(1-k)*.62)/h**.75 for h in range(1,15))*e
def bones(b,ms,m1,d,t,g):
    for j,m in enumerate(ms):add(b,bone(m,m+m1,d*(1-.004*j)),t+.004*j,g,.7*(j/(len(ms)-1)-.5)*2 if len(ms)>1 else 0)
perc,mel,low,cr,fx=new(),new(),new(),new(),new()
def groove(a,b,full=1,mute=()):
    k=0
    while a+k*B/4<b-.01:
        t=a+k*B/4;q=k%16
        if q in(4,12):add(perc,llam(),t,.32,.2)                      # llamador on the off beat
        if q in(0,8):add(perc,rim(),t,.25,-.3)
        if full:
            if q in(0,6,8,14):add(perc,tamb(),t,.5 if q in(0,8) else .3)
            if k%4==0:add(perc,guach(.24),t,.06,.45)
            if k%4 in(2,3):add(perc,guach(.07),t,.075,.45)
            if q in(2,3,5,7,10,11,13,15):add(perc,ale([330,262,392][(k*7)%3]),t,.15 if q%2 else .2,-.35)
        k+=1
CHD=[(45,(57,60,64)),(43,(55,59,62)),(41,(53,57,60)),(40,(52,56,59))]  # Am G F E
def bassline(a,b):
    k=0
    while a+k*BAR<b-.01:
        r=CHD[k%4][0];r-=12 if r>43 else 0
        for o,m in((0,r),(1.0,r+7),(1.5,r+12),(2,r),(3,r+7),(3.5,r+12)):add(low,bass(m,.42),a+k*BAR+o*B,.34) if a+k*BAR+o*B<b else 0
        k+=1
MEL=[[(0,76,.5),(.5,76,.5),(1,79,.5),(1.5,76,1),(2.5,74,.5),(3,72,1)],[(0,74,.5),(.5,74,.5),(1,77,.5),(1.5,74,1),(2.5,72,.5),(3,71,1)],[(0,72,.5),(.5,72,.5),(1,76,.5),(1.5,72,1),(2.5,71,.5),(3,69,1)],[(0,71,.5),(1,74,.5),(1.5,71,.5),(2,68,1),(3,71,1)]]
def tune(a,b,g=.1,up=0):
    k=0
    while a+k*BAR<b-.01:
        for o,m,d in MEL[k%4]:
            if a+(k*4+o)*B<b:add(mel,gaita(m+up,d*B*.95),a+(k*4+o)*B,g,.1)
        k+=1
# radio
t=T(2.4);st=flt(nz(len(t)),[700,3200],'band')*(.5+.5*flt(nz(len(t)),9)/.02*.05);add(fx,st*np.minimum(t*4,1),0,.05);add(fx,np.sin(TAU*np.cumsum(1500+700*np.sin(TAU*.7*t))/SR)*np.exp(-((t-.5)/.3)**2),0,.03)
# 29 shouts, then the one that is held
STEP=4.35/29;UP=[57,57,60,57,62,60,64]
for i in range(29):bones(mel,(UP[i%7]-12+i//10*2,UP[i%7]-5+i//10*2),0,.12,2.4+i*STEP,.05+.035*i/28);add(perc,tamb() if i%4==0 else ale([262,330,392][i%3]),2.4+i*STEP,(.42 if i%4==0 else .2)*(.7+.3*i/28));add(perc,rim(),2.4+i*STEP,.16,.3)
add(perc,tamb(),6.75,.6);groove(7.2,8.4,0)
bones(mel,(45,52,57),7,3.58,8.42,.075);add(fx,flt(nz(int(3.5*SR)),3000,'high')*np.linspace(0,1,int(3.5*SR))**3,8.5,.09)
for i in range(12):add(perc,drum(90+i*6,40,16,.25,.4),9.6+i*.2,.12+.02*i)
add(perc,tamb(),12.0,.95);add(perc,drum(48,90,5,.9,.4),12.0,.7);bones(mel,(45,57,60,64,69),0,.55,12.0,.075);add(fx,flt(nz(int(1.6*SR)),3500,'high')*np.exp(-T(1.6)*3),12.0,.16)
# rule: hits, then a hold
for k in range(4):add(perc,tamb(),14.4+k*B,.7);add(perc,ale(300),14.4+k*B,.4);add(perc,rim(),14.4+k*B,.5)
bones(mel,(57,64),0,2.0,16.85,.07);add(mel,gaita(76,2.1),16.85,.09)
groove(19.2,37.8);bassline(19.2,37.8);tune(21.6,30.6);tune(31.2,37.2,.075,-12)
for k in range(5):   # chant, the vowel that is long on screen
    a=19.2+2*BAR*k
    if a<30:bones(mel,(57,60,64),0,.5,a+.6*2,.04)
for i in range(4):add(perc,ale(392),31.2+1.5*i,.35);add(perc,tamb(),31.2+1.5*i,.4)
groove(37.8,45,1);bassline(37.8,45);tune(37.8,45,.1);bones(mel,(45,52),5,6.0,38.2,.045)
groove(45,46.2,0);bones(mel,(45,52,57),12,4.22,46.2,.07)
for i in range(16):add(perc,ale(240+i*12),47.4+i*.1875,.08+.012*i)
add(perc,tamb(),50.45,.9);add(perc,drum(48,90,6,.8,.4),50.45,.6);t=T(.4);add(fx,flt(nz(len(t)),[900,5000],'band')*np.sin(np.pi*t/.4)**2,50.85,.14)
groove(52.2,57.0);bassline(52.2,57);tune(52.2,57,.11);[bones(mel,c,0,.42,52.2+k*1.2,.042) for k,c in enumerate(((57,60,64),(59,62,67),(57,60,65),(56,59,64)))]
for m in(45,57,64,69):add(low if m<50 else mel,bass(m,2.2) if m<50 else gaita(m+12,2.2),57,.4 if m<50 else .06)
add(perc,tamb(),57,.9);add(perc,llam(),57.6,.35);add(perc,llam(),57.9,.35);add(perc,tamb(),58.2,.8)
t=T(1.9);ir=np.stack([flt(flt(nz(len(t)),5500),200,'high')*np.exp(-t*3.1)for _ in(0,1)],1);ir/=np.sqrt((ir**2).sum(0));wet=perc*.22+mel*.5+cr*.9;rv=np.stack([fftconvolve(wet[:,c],ir[:,c])[:N]for c in(0,1)],1)
m=np.tanh((perc+mel+low+cr+fx+rv*.5)*1.1)*.75;f=np.ones(N);n=int(1.2*SR);f[-n:]=np.linspace(1,0,n)**1.5;wavfile.write(sys.argv[1],SR,(m*f[:,None]*32767).astype(np.int16))
