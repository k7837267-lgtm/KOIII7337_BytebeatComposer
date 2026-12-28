//logical && and || test 2
//by hcdphobe, date: 29-03-2023
volume=100, //the volume
x=volume>100?0:volume<0?0:volume/100, //check exceeds and below 0 and mute it
samp_rate=44100,
p=256,
beat=p*t/samp_rate,
v=beat/128,
//shortcuts for your plesure
p=pow,
l='length',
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
//example would be the function to select between && and ||
logical=function(a,b,c,d,e){
//for the return, switch between && and ||
switch(b){
case 1:
a=(a/d)&e&&c;
break;
case 2:
a=(a/d)&e||c;
break;
default:
throw "INVALID; only && and || are allowed" //throw when out of case 1 and 2
}
return a; //output in the function
},
r1=[gs,gs,gs,gs,gs/s2,gs/s2,cs/s2,cs/s2],
r1=r1[q(v)%r1[l]],
k=round(sin(r1*4/40.4))*32+32, // round(sin(x)) can get modified square wave, as per inverter
(logical(r1,1,32,64,3)+logical(r1,1,32,32.01,3)+logical(r1,2,96,4.01,32)+k)*x //output