//BYTEBEAT 8-BIT REVOLUTION 2023
//by hcdphobe, date: 01-04-2023
isextmel=false, //NOTE: set this to true for extended melody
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
//at the heart of every song is the constructor, this song requires constructor to make up with functions
channel={
ch1:t>=705600&&beat&64?isextmel==true&&beat&8192?[ds,ds,ds,f,f,f,f,f,f,f,f,f,f,f,as,as]:[c,c,c,b/s2,b/s2,b/s2,b/s2,b/s2,b/s2,b/s2,b/s2,b/s2,b/s2,b/s2,e,e]:[0], //ch1
ch2:t>=705600?[a/2,0,gs,0,a*s2,0,gs,0]:[0], //ch2
ch3:isextmel==true&&beat&8192?[ds,ds,ds,f,f,f,f,f,f,f,f,f,f,f,gs,as]:[c,c,c,b/s2,b/s2,b/s2,b/s2,b/s2,b/s2,b/s2,b/s2,b/s2,b/s2,b/s2,c,e], //ch3
ch4:t>=705600?isextmel==true&&beat&8192?[ds,0,ds,f,0,f,f,0,f,0,f,f,0,f,as,0]:[c,0,g/s2,c,0,c,g/s2,0,c,0,g/s2,c,0,c,e,0]:[0], //ch4
ch1speed:.5, //set ch1 speed
ch2speed:.5, //set ch2 speed
ch3speed:.5, //set ch3 speed
ch4speed:.5,  //set ch4 speed
pitch:1.025, //set pitch
duty:75 //duty
},
main()
//main songs, the ch1, ch2, ch3 and ch4
function main(){
//4 functions for channel
function CH1(x){
this.cx??=0;
t<1?this.cx=0:this.cx=x/256;
return x/2&127;
};
function CH2(x){
w='101010110110100110101010010101101';
return w[r(x/32)%32]*64;
};
function CH3(x,b){
return ((x/2&127)+b*1.3&128);
};
function CH4(x){
return x&128;
};
/*main*/return x*(CH1(channel.pitch*channel.ch1[q(v*channel.ch1speed)%channel.ch1[l]])+CH2(channel.pitch*channel.ch2[q(v*channel.ch2speed*s2)%channel.ch2[l]])+CH3(channel.pitch*s3*channel.ch3[q(v*channel.ch3speed)%channel.ch3[l]],channel.duty)/2+CH4(channel.pitch*s4*channel.ch4[q(v*channel.ch4speed)%channel.ch4[l]])/2)/2; //get song length
}