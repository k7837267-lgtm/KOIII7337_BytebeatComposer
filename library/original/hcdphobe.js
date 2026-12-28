volume=91.5, //the volume
x=volume>100?0:volume<0?0:volume/100, //check exceeds and below 0 and mute it
samp_rate=32000,
p=256,
beat=p*t/samp_rate,
v=beat/64,
k=1.03,
//pow and length shortcuts
p=pow,
l="length",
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
//rhythms and drums
r1=[ds,0,cs,ds,0,ds,cs,0,fs,0,e,fs,0,fs,e,0],
r1=(r1[int(v)%r1[l]]*k/s3&127)+32&128,
r2=[ds,fs],
r2=(r2[int(v/s4)%r2[l]]*k*s2>>(v*8&3)&127)+32&128,
r3=[ds,fs],
r3=(r3[int(v/s4)%r3[l]]*k/s2<<(v&3)&127)+72&128,
d1=((a*32&128)*(8/(beat%32+4))&128)/3,
d2=(30/(beat%128)&1)*64,
d3=(random())*(300/(128+beat&255)&96)*1,
min(255,((r1+r2+r3+d1)/2.5+d2+d3))*x