//Tripany Krark
//by hcdphobe, date: 2023-04-24
volume=100, //the volume
x=volume>100?0:volume<0?0:volume/100, //check exceeds and below 0 and mute it
samp_rate=44100,
p=256,
beat=p*t/samp_rate,
v=beat/6.5,
w=v/64,
//shortcuts
l='length',
k=sin(t*44100/samp_rate>>5),
n=1&t*44100/samp_rate,
q=int,
//the notes
c=65.41*beat,
cs=69.30*beat,
d=73.42*beat,
ds=77.78*beat,
e=82.41*beat,
f=87.31*beat,
fs=92.50*beat,
g=98*beat,
gs=103.83*beat,
a=110*beat,
as=116.54*beat,
b=123.47*beat,
//the breakbeat rhythm variables
b1=[1,0,n*2,n*2,k,0,n*2,n*2],
b2=[1,0,n,0,n,0,n,0,k,0,n,0,n,0,n,0,],
//this song requires constructor to make up with functions
channel={
ch1:[f,f,f,f,e,e,e,e,d,d,d,d,g,g,g,g], //ch1
ch2:[c,c,f,f,e,e,g,g], //ch2
ch3:(w>64&&w<96)?[c/2,g/2,c,c,c/2,c,c,c,c/2,g/2,c,c,e/2,e,e,e,]:[c,a,d,e,f,a,d,b], //ch3
ch4:[c,c,0,0,c,c,0,0,g/2,g/2,0,0,g/2,g/2,0,0,c,c,0,0,c,c,0,0,e,e,0,0,e,e,0,0,], //ch4
breakbeat:w>128?b2:b1, //a shoutout to u/Greaserpirate
//configuration
//turn on/off channels
ch1enabled:(w>128&&w<192)&&true,
ch2enabled:(w<15||w>16&&w<192)&&true,
ch3enabled:(w>8&&w<32||w>40&w<128&&w<192)&&true,
ch4enabled:(w>32&&w<64&&w<192)&&true,
breakbeatenabled:(w>16&&w<192)||false,
//ch1 ch2 ch3 ch4 pitch
ch1p:2,
ch2p:1,
ch3p:4,
ch4p:4,
speed:1,
ch1speed:1/8, //set ch1 speed
ch2speed:.015625, //set ch2 speed
ch3speed:1/8, //set ch3 speed
ch4speed:.25,  //set ch4 speed
breakbeatspeed:.25, 
pitch:1.038, //set pitch
ch2duty:25, //duty
ch3duty:25, //duty
//divisor for ch1,ch2,ch3,ch4,breakbeat
ch1v:1.5,
ch2v:2.5,
ch3v:2.5,
ch4v:2.5,
breakbeatv:3
},
main()
//main songs, the ch1, ch2, ch3 and ch4
function main(){
//4 functions for channel
function CH1(x){
return channel.ch1enabled==(true||1)&&x/2&127;
};
function CH2(x,b){
return channel.ch2enabled==(true||1)&&((x/2&127)+b*1.3&128);
};
function CH3(x,b){
return channel.ch3enabled==(true||1)&&((x/2&127)+b*1.3&128);
};
function CH4(x){
return channel.ch4enabled==(true||1)&&x&128;
};
/*main*/
return x*(
CH1(channel.pitch*channel.ch1p*channel.ch1[q(v*channel.ch1speed*channel.speed)%channel.ch1[l]])/channel.ch1v+
CH2(channel.pitch*channel.ch2p*channel.ch2[q(v*channel.ch2speed*channel.speed)%channel.ch2[l]],channel.ch2duty)/channel.ch2v+
CH3(channel.pitch*channel.ch3p*channel.ch3[q(v*channel.ch3speed*channel.speed)%channel.ch3[l]],channel.ch3duty)/channel.ch3v+
CH4(channel.pitch*channel.ch4p*channel.ch4[q(v*channel.ch4speed*channel.speed)%channel.ch4[l]])/channel.ch4v+(
channel.breakbeatenabled==(true||1)&&((2e5/((v*1024*channel.breakbeatspeed*2)&(2**12/channel.breakbeat[int(v*channel.breakbeatspeed)%channel.breakbeat[l]])-1))&255))/channel.breakbeatv
); //get song length
}