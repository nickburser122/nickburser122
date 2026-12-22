(function(){
function unit(v){return v<0?0:v>1?1:v}
function ease(v){return v*v*(3-2*v)}
function mix(a,b,t){return a+(b-a)*t}
function hash(n){
n=Math.imul(n^(n>>>15),2246822507);
n=Math.imul(n^(n>>>13),3266489909);
return((n^(n>>>16))>>>0)/4294967296;
}

function loose(b,s,st,k){
var q=st.slide*(k||1);
if(st.flat)return[b[0]+(hash(s)-.5)*q,b[1],b[2]*(.35+.65*hash(s+1)),0,b[4]];
return[b[0]+(hash(s)-.5)*q,b[1]+(hash(s+1)-.5)*q,b[2]*(.5+.4*hash(s+2)),b[3]+(hash(s+3)-.5)*1.3,b[4]];
}

function place(fig,x,y,s,st){
return fig.map(function(m){
return{k:0,w:st.thick*s,a:[x+m[0]*s,y+m[1]*s,m[2]*s,m[3],m[4]],b:[x+m[5]*s,y+m[6]*s,m[7]*s,m[8],m[9]]};
});
}

function scatter(st,x,y,w,h,skip,k){
var out=[],pw=st.pitch[0]*k,ph=st.pitch[1]*k,cols=Math.max(1,Math.floor(w/pw)),rows=Math.max(1,Math.floor(h/ph));
var x0=x+(w-cols*pw)/2,y0=y+(h-rows*ph)/2,s=1;
function add(cx,cy,len,rot){
s+=9;
var hx=rot?1:len/2,hy=rot?len/2:1,p=14*k;
if(skip&&cx+hx>skip[0]-p&&cx-hx<skip[2]+p&&cy+hy>skip[1]-p&&cy-hy<skip[3]+p)return;
var hot=st.flat&&hash(s+5)<.05,b=[cx,cy,len,rot,hot?3:2],a=loose([cx,cy,len,rot,hot?3:0],s,st,st.flat?.6*k:1.1*k);
if(st.flat)a[0]=Math.max(x+a[2]/2,Math.min(x+w-a[2]/2,a[0]));
out.push({k:1,w:st.thick*k*(st.flat?.86:.8),a:a,b:b});
}
for(var r=0;r<=rows;r++)for(var c=0;c<=cols;c++){
if(st.flat){if(c<cols&&r<rows)add(x0+(c+.5)*pw,y0+(r+.5)*ph,pw-28*k,0)}
else{
if(c<cols)add(x0+(c+.5)*pw,y0+r*ph,pw,0);
if(r<rows)add(x0+c*pw,y0+(r+.5)*ph,ph,Math.PI/2);
}
}
return out;
}

function letters(text,st,width){
var cv=document.createElement('canvas'),cx=cv.getContext('2d',{willReadFrequently:true});
var face=st.weight+' SZpx '+st.face;
cx.font=face.replace('SZ',200);
var m=cx.measureText(text),size=200*width/(m.actualBoundingBoxLeft+m.actualBoundingBoxRight);
cx.font=face.replace('SZ',size);
m=cx.measureText(text);
var W=Math.ceil(width),H=Math.ceil(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent),ox=m.actualBoundingBoxLeft,oy=m.actualBoundingBoxAscent;
cv.width=W;cv.height=H;
cx.font=face.replace('SZ',size);
cx.fillText(text,ox,oy);
var px=cx.getImageData(0,0,W,H).data;
var at=text.indexOf('i'),i0=ox+cx.measureText(text.slice(0,at)).width,i1=ox+cx.measureText(text.slice(0,at+1)).width;
var xh=oy-cx.measureText('x').actualBoundingBoxAscent*1.06;
var dg=text.search(/\d/),d0=dg<0?W+1:ox+cx.measureText(text.slice(0,dg)).width;
var step=Math.max(st.least,size*st.step),w=step*st.fill,ang=st.hatch,dx=Math.cos(ang),dy=Math.sin(ang),out=[],seed=3;
var span=W+H,mx=W/2,my=H/2,reach=Math.ceil(Math.hypot(W,H)/2)+2;
function lit(x,y){
x=Math.round(x);y=Math.round(y);
return x>=0&&y>=0&&x<W&&y<H&&px[(y*W+x)*4+3]>127;
}
function put(o,t0,t1){
var len=t1-t0-w;
if(t1-t0<w*.7)return;
len=Math.max(.1,len);
var t=(t0+t1)/2,x=mx-dy*o+dx*t,y=my+dx*o+dy*t;
var tone=x>i0&&x<i1&&y<xh?3:x>=d0?1:2,b=[x,y,len,ang,tone];
seed+=7;
out.push({k:2,w:w,a:loose([x,y,len,ang,tone===3?3:0],seed,st,st.flat?1.5:1),b:b});
}
for(var o=st.flat?step/2-my:-reach;o<(st.flat?my:reach);o+=step){
var from=null;
for(var t=-reach;t<=reach;t+=.5){
var hit=lit(mx-dy*o+dx*t,my+dx*o+dy*t);
if(hit&&from===null)from=t;
if(!hit&&from!==null){put(o,from,t);from=null}
}
}
return{marks:out,w:W,h:H};
}

function shift(marks,x,y){
marks.forEach(function(m){m.a[0]+=x;m.b[0]+=x;m.a[1]+=y;m.b[1]+=y});
return marks;
}

function rgb(c){
var n=parseInt(c.trim().slice(1),16);
return[n>>16,n>>8&255,n&255];
}

function Stage(cv,st){
var cx=cv.getContext('2d'),W=0,H=0,items=[],scene=null,running=false,seen=true,dead=false,tone=[],prev=0;
var still=matchMedia('(prefers-reduced-motion: reduce)');
var P={x:0,y:0,on:false},gx=0,gy=0,set=false;
function tones(){
var s=getComputedStyle(document.documentElement);
tone=['--faint','--bar','--ink','--acc'].map(function(n){return rgb(s.getPropertyValue(n))});
}
function size(){
var d=Math.min(window.devicePixelRatio||1,2);
W=cv.clientWidth;H=cv.clientHeight;
cv.width=Math.round(W*d);cv.height=Math.round(H*d);
cx.setTransform(d,0,0,d,0,0);
return{w:W,h:H};
}
function show(sc,now0){
var now=performance.now(),had=items.length>0&&!now0,n=sc.marks.length,N=Math.max(items.length,n);
if(!n)return;
for(var i=0;i<N;i++){
var it=items[i]||(items[i]={c:null});
it.f=had&&it.c?it.c.slice():null;
it.h=had&&i<n&&it.m===sc.marks[i];
it.m=sc.marks[i%n];
it.g=i>=n;
it.s=now0||still.matches?-9999:now+hash(i+1)*380;
it.u=now0&&it.m.k!==1?1:0;
}
sc.t=now0?0:now+(had?850:300);
scene=sc;
kick();
}
function frame(now){
running=false;
if(dead||!scene||!W||document.hidden||!seen)return;
var rm=still.matches,dy=scene.scroll?-scrollY:0,dt=prev?Math.min(64,now-prev):16,live=now<scene.t+900,k=rm?1:1-Math.exp(-dt/150),fx,fy;
prev=now;
if(P.on){fx=P.x;fy=P.y}
else{fx=W*(rm?.7:.55+.36*Math.sin(now*.00017));fy=H*(rm?.7:.55+.36*Math.sin(now*.00023+1.3))}
var q=rm||!set?1:1-Math.exp(-dt/(P.on?90:650));
gx=mix(gx,fx,q);gy=mix(gy,fy,q);set=true;
cx.clearRect(0,0,W,H);
cx.lineCap='round';
for(var i=0;i<items.length;i++){
var it=items[i],m=it.m,a=m.a,b=m.b,v=rm?1:unit((now-it.s)/900),tg;
if(it.g&&v>=1){if(it.c)it.c[8]=0;continue}
var r=m.k===1?st.reach:st.reach*.62,near=unit(1.25-Math.hypot(b[0]-gx,(b[1]+dy-gy)*st.oval)/r);
if(m.k===1){tg=near;if(!rm)live=true}
else{
tg=rm||it.h||now>=scene.t+b[0]/W*600?1:0;
if(m.k===0&&P.on&&!rm)tg=Math.min(tg,1-near);
}
it.u+=(tg-it.u)*k;
if(Math.abs(tg-it.u)>.003)live=true;else it.u=tg;
var e=ease(unit(it.u)),A=tone[a[4]],B=tone[b[4]];
var c=[mix(a[0],b[0],e),mix(a[1],b[1],e)+dy,mix(a[2],b[2],e),mix(a[3],b[3],e),mix(A[0],B[0],e),mix(A[1],B[1],e),mix(A[2],B[2],e),m.w,1];
if(it.g)c[8]=0;
if(v<1){
live=true;
var z=v*v*v*(v*(v*6-15)+10);
if(it.f)for(var j=0;j<9;j++)c[j]=mix(it.f[j],c[j],z);
else c[8]*=z;
}
it.c=c;
if(c[8]<.01||c[1]<-60||c[1]>H+60)continue;
var l=Math.max(.1,c[2])/2,hx=Math.cos(c[3])*l,hy=Math.sin(c[3])*l;
cx.globalAlpha=c[8];
cx.strokeStyle='rgb('+(c[4]|0)+','+(c[5]|0)+','+(c[6]|0)+')';
cx.lineWidth=c[7];
cx.beginPath();
cx.moveTo(c[0]-hx,c[1]-hy);
cx.lineTo(c[0]+hx,c[1]+hy);
cx.stroke();
}
cx.globalAlpha=1;
if(live){running=true;requestAnimationFrame(frame)}
}
function kick(){
if(!running&&!dead){running=true;prev=0;requestAnimationFrame(frame)}
}
function point(e){
var r=cv.getBoundingClientRect(),y=e.clientY-r.top;
if(y<-40||y>r.height+40){drop();return}
P.x=e.clientX-r.left;P.y=y;P.on=true;kick();
}
function drop(){if(P.on){P.on=false;kick()}}
function up(e){if(e.pointerType!=='mouse')drop()}
addEventListener('pointermove',point);
addEventListener('pointerdown',point);
addEventListener('pointerup',up);
addEventListener('pointercancel',drop);
addEventListener('blur',drop);
document.addEventListener('mouseleave',drop);
document.addEventListener('visibilitychange',kick);
var io=new IntersectionObserver(function(en){seen=en[en.length-1].isIntersecting;if(seen)kick()});
io.observe(cv);
tones();
return{
size:size,show:show,kick:kick,
tones:function(){tones();kick()},
end:function(){
dead=true;io.disconnect();
removeEventListener('pointermove',point);
removeEventListener('pointerdown',point);
removeEventListener('pointerup',up);
removeEventListener('pointercancel',drop);
removeEventListener('blur',drop);
document.removeEventListener('mouseleave',drop);
document.removeEventListener('visibilitychange',kick);
}
};
}

window.Field={Stage:Stage,place:place,scatter:scatter,letters:letters,shift:shift,loose:loose};
})();
