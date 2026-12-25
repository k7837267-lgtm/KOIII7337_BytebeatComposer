r=x=>(t?0:ar=Array(4096).fill(0),
r2=x+ar.shift(),ar.push(r2/1.5),r2),

aa = t*2**(('beilnpbeilnpbeilnpbeilnpaehlmoaehlmoaehlmoaehlmobeilnpbeilnpbeilnpbeilnpdgjmnpdgjmnpdgjmnpdgjmnp'.charCodeAt((t>>12)%96)-58)/12)/8,
ba = t*2**(('pnliebpnlpnlmojgagmojgag'.charCodeAt((t>>13)%24)-58)/12)/32,
ca = ((t*2**(('pliepeqq'.charCodeAt((t/1.5>>15)%8)-58)/12)/64)%64)+((t*2**(('liibllpp'.charCodeAt((t/1.5>>15)%8)-58)/12)/64)%64)+((t*2**(('niblnill'.charCodeAt((t/1.5>>15)%8)-58)/12)/64)%64),
da = t*2**(('bilibelm'.charCodeAt((t/1.5>>15)%8)-58)/12)/4,

a = (sin(aa/40+sin(3*aa/40)))/2*(1-t/4096%1),
b = max(min(int(tan(ba/40)),1),-1)/2*(1-t/8192%1),
c = ((ca/2)&96)/64*(1-t/49152%1),
d = sin(da/40)*(1-t/49152%1)/2,
e = sin(10*cbrt(t%16384))*'10010010'[(t/1.5>>14)%8],
f = (2*random()*(1-t/16384%1)**3)*'00100101'[(t/1.5>>14)%8],

r([a,a+b,a+b+c,a+b+c+d,a+b+c+d+e+f,a+b+c+d+e+f,a+c+d+e+f,a+d+e+f,a+d,a+c+d][(t/1.5>>18)%10]/3)