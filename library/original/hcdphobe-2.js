//the unknown title screen atari base
//by hcdphobe, date: 30-03-2023
volume=100, //the volume
x=volume>100?0:volume<0?0:volume/100, //check exceeds and below 0 and mute it
samp_rate=44100,
p=256,
beat=p*t/samp_rate,
v=beat/32,
//shortcuts
p=pow,
l='length',
r=round,
q=int,
//the notes
//meantone (81/80==1)
_1=1,
_2=2,
_3=p(5,0.25)*2, //uses p from shortcuts
_4=_2*_2,
_5=5,
_6=_2*_3,
_8=_4*_2,
_9=_3*_3,
_10=_2*_5,
_12=_4*_3,
_15=_3*_5,
_16=_8*_2,
a=110*beat,
e=a*_3/_4,
b=e*_3/_2,
fs=b*_3/_4,
cs=fs*_3/_4,
gs=cs*_3/_2,
d=a*_2/_3,
g=d*_4/_3,
c=g*_2/_3,
f=c*_4/_3,
as=f*_4/_3,
ds=as*_2/_3,
//the notes pitch
//note: the division is the low pitch and the multiplier is the high pitch
s2=2,
s3=4,
s4=8,
s5=16,
//"this is my sound chip" -hcdphobe
CH1=function(x){
this.cx??=0;
t<1?this.cx=0:this.cx=x/256;
return ((x/2&127)+cx&128)
},
CH2=function(x){
w='101010010010100110101010010101101';
return w[r(x/16)%32]*32
},
CH3=function(x,b){
return ((x/2&127)+b&128)
},
CH4=function(x){
return x&128
},
r1=[cs*s2,cs*s2,b,0,cs*s2,0,cs*s2,b,0,cs*s2,b,0,cs*s2,b,0,cs*s2],
r1=r1[q(v)%r1[l]],
r2=[b,b,b,cs,cs,cs,cs,cs],
r2=r2[q(v/2)%r2[l]],
r3=[fs,fs,fs,e,e,e,e,e],
r3=r3[q(v/2)%r3[l]],
d1=[c/s2,0,b/s2,0,c*s2,0,b/s2,0],
d1=d1[q(v)%d1[l]],
(CH3(r1,32)/4+CH1(r3)/3+CH2(d1)/1.5+CH4(r2/s2)/4)*x