(function(){
var S=1,out={},M,PI=Math.PI;
function r(){S=S*16807%2147483647;return S/2147483647}
function R(a,b){return a+r()*(b-a)}
function L(x1,y1,x2,y2,t){
var d=Math.hypot(x2-x1,y2-y1),n=Math.max(1,Math.round(d/62)),a=Math.atan2(y2-y1,x2-x1);
for(var i=0;i<n;i++){
var k=(i+.5)/n,x=x1+(x2-x1)*k,y=y1+(y2-y1)*k,l=d/n;
M.push([x+R(-26,26),y+R(-26,26),l*R(.5,.9),a+R(-.8,.8),t===3?3:t?1:0,x,y,l,a,t]);
}
}
function poly(p,t,shut){
for(var i=0;i<p.length-(shut?0:1);i++){var q=p[(i+1)%p.length];L(p[i][0],p[i][1],q[0],q[1],t)}
}
function box(x,y,w,h,t){poly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],t,true)}
function arc(cx,cy,rad,a,b,n,t){
var p=[];
for(var i=0;i<=n;i++){var k=a+(b-a)*i/n;p.push([cx+Math.cos(k)*rad,cy+Math.sin(k)*rad])}
poly(p,t);
}
function fig(id,seed,fn){S=seed*7919;M=[];fn();out[id]=M}

fig('tacit',3,function(){
box(120,276,320,48,2);
L(142,289,142,311,3);
[[52,0],[166,0],[280,3],[394,0],[508,0]].forEach(function(p,i){L(216+i*32,266,p[0],132,p[1]===3?3:1)});
[[24,34],[56,34],[24,66],[56,66]].forEach(function(p){box(p[0],p[1],24,24,2)});
arc(166,50,18,-PI/2,PI*1.5,10,2);
arc(166,106,32,-PI,0,7,2);
poly([[252,28],[292,28],[310,46],[310,106],[252,106],[252,28]],3);
poly([[292,28],[292,46],[310,46]],3);
L(264,66,298,66,3);L(264,82,290,82,3);
[[36,412],[66,382],[96,402]].forEach(function(p){L(362,p[0],426,p[0],2);L(p[1],p[0]-9,p[1],p[0]+9,2)});
poly([[494,30],[484,36],[484,58],[474,67],[484,76],[484,98],[494,104]],2);
poly([[522,30],[532,36],[532,58],[542,67],[532,76],[532,98],[522,104]],2);
});

fig('randomizer',13,function(){
function die(cx,cy,s,f){
var a=s*.866,b=s*.5,c=[cx,cy],p=[[cx,cy-s],[cx+a,cy-b],[cx+a,cy+b],[cx,cy+s],[cx-a,cy+b],[cx-a,cy-b]],i;
for(i=1;i<13;i++){var k=i/13;L(cx-a*(1-k),cy-b*(1-k)+4,cx-a*(1-k),cy-b*(1-k)+s-4,0)}
poly(p,2,true);
[1,3,5].forEach(function(j){L(cx,cy,p[j][0],p[j][1],2)});
function face(o,u,v,n){
var q={1:[[.5,.5]],2:[[.28,.28],[.72,.72]],3:[[.25,.25],[.5,.5],[.75,.75]],5:[[.25,.25],[.75,.25],[.5,.5],[.25,.75],[.75,.75]]}[n];
q.forEach(function(e){
var x=o[0]+(u[0]-o[0])*e[0]+(v[0]-o[0])*e[1],y=o[1]+(u[1]-o[1])*e[0]+(v[1]-o[1])*e[1],g=s*.055;
[-1,0,1].forEach(function(z){L(x-g*1.3,y+z*g*.8,x+g*1.3,y+z*g*.8,3)});
});
}
face(p[5],p[0],c,f[0]);
face(p[5],c,p[4],f[1]);
face(c,p[1],p[3],f[2]);
}
die(192,170,158,[5,1,3]);
die(446,226,102,[1,2,3]);
});

fig('reaction-time',17,function(){
var i,a,x=280,y=170;
function ray(a,r0,r1,t){L(x+Math.cos(a)*r0,y+Math.sin(a)*r0,x+Math.cos(a)*r1,y+Math.sin(a)*r1,t)}
for(i=0;i<78;i++){a=-PI/2+i*PI/39;ray(a,i%6?154:142,166,i%6?1:2)}
for(i=1;i<27;i++)ray(-PI/2+i*.083,46,126,i<20?0:1);
ray(-PI/2,30,134,2);
ray(-PI/2+27*.083,18,160,3);
arc(x,y,18,0,PI*2,8,2);
});

fig('tarq',19,function(){
var rows=[[10,0],[9,20],[7,48]],i,j;
rows.forEach(function(w,n){
for(i=0;i<w[0];i++){
var x=8+w[1]+i*55,y=28+n*72,hot=n===0&&i===4;
box(x,y,45,56,hot?3:n===1?2:1);
if(hot)for(j=1;j<6;j++)L(x+j*7.5,y+6,x+j*7.5,y+50,3);
if(n===1&&(i===3||i===6))L(x+14,y+45,x+31,y+45,3);
}
});
box(140,244,280,56,2);
});

fig('waymark',29,function(){
var n=[9,7,5,4,2,1],k,i,at=2;
function yy(k,i){return 170+(i-(n[k]-1)/2)*38}
function go(k,i){return n[k]>1?Math.round(i*(n[k+1]-1)/(n[k]-1)):0}
for(k=0;k<6;k++){
var x=14+k*98,next=k<5?go(k,at):0;
for(i=0;i<n[k];i++){
var hot=i===at;
L(x,yy(k,i)-13,x,yy(k,i)+13,hot?3:2);
if(k<5)L(x+10,yy(k,i),x+88,yy(k+1,go(k,i)),hot?3:1);
}
at=next;
}
L(514,170,556,170,3);
poly([[542,156],[556,170],[542,184]],3);
});

fig('cadence',37,function(){
for(var i=0;i<6;i++)for(var c=0;c<10;c++){
var v=(i+c)%6,a=v*PI/6,x=28+c*56,y=30+i*56,h=21;
L(x-Math.cos(a)*h,y-Math.sin(a)*h,x+Math.cos(a)*h,y+Math.sin(a)*h,v===0?3:v===3?2:1);
}
});

fig('daleel',41,function(){
var i,j;
[8,186].forEach(function(y){
poly([[4,y],[88,y],[112,y+24],[112,y+146],[4,y+146]],2,true);
poly([[88,y],[88,y+24],[112,y+24]],2);
for(i=0;i<5;i++)L(20,y+42+i*20,i===4?66:96,y+42+i*20,1);
});
for(i=0;i<9;i++){
var y=18+i*38,hot=i===6,s=i<4?50+i*20:208+(i-4)*20,n=[5,4,5,3,5,4,5,2,4][i];
L(122,s,292,y,hot?3:0);
L(304,y,456,y,hot?3:1);
for(j=0;j<5;j++)L(484+j*17,y-9,484+j*17,y+9,j<n?hot?3:2:0);
}
});

fig('ag-search',47,function(){
function cap(x,y,t,a){
var w=22,h=15,p=[],i,k,c=Math.cos(a),s=Math.sin(a);
for(i=0;i<=4;i++){k=-PI/2+i*PI/4;p.push([w+Math.cos(k)*h,Math.sin(k)*h])}
for(i=0;i<=4;i++){k=PI/2+i*PI/4;p.push([-w+Math.cos(k)*h,Math.sin(k)*h])}
p=p.map(function(q){return[x+q[0]*c-q[1]*s,y+q[0]*s+q[1]*c]});
poly(p,t,true);
L(x-h*-s,y-h*c,x-h*s,y+h*c,t);
}
for(var i=0;i<4;i++)for(var c=0;c<6;c++){
var hot=i===1&&c===3,near=!hot&&Math.abs(i-1)<2&&Math.abs(c-3)<2;
cap(44+c*94,42+i*86,hot?3:near?2:0,hot?0:-.62);
}
});

fig('bayan',59,function(){
var i,j,sum=0,all=0,pts=[],h=[];
for(i=0;i<8;i++){h.push(Math.pow(.7,i));all+=h[i]}
L(548,8,548,320,2);
L(6,320,548,320,2);
for(i=0;i<8;i++){
var x=494-i*66,t=h[i]*236;
poly([[x,318],[x,318-t],[x+42,318-t],[x+42,318]],i<3?2:1);
if(i<3)for(j=t-10;j>8;j-=11)L(x+5,318-j,x+37,318-j-Math.min(8,t-j-2),1);
sum+=h[i];
pts.push([x+21,320-sum/all*300]);
}
poly(pts,3);
pts.forEach(function(p){L(p[0],p[1]-7,p[0],p[1]+7,3)});
});

fig('duckbench',67,function(){
var i;
function grid(x,t){
for(i=0;i<=5;i++)L(x,88+i*34,x+120,88+i*34,i<2?2:t);
for(i=0;i<=3;i++)L(x+i*40,88,x+i*40,258,t);
}
grid(4,1);grid(436,1);
function way(lift,n,t){
var p=[];
function at(k){return[134+k*292,173+lift*4*k*(1-k)]}
for(i=0;i<=12;i++)p.push(at(i/12));
poly(p,t);
for(i=1;i<=n;i++){
var k=i/(n+1),q=at(k),d=lift*4*(1-2*k)/292,l=Math.hypot(1,d),nx=-d/l*13,ny=13/l;
L(q[0]-nx,q[1]-ny,q[0]+nx,q[1]+ny,t);
}
}
way(-150,11,2);
way(128,4,3);
});

window.Figures=out;
window.Style={flat:false,face:'Newsreader',weight:700,step:.032,least:2.6,fill:.46,hatch:-1.02,thick:2.6,slide:34,pitch:[104,36],reach:150,oval:1.4};
})();
