(function(){
var F=window.Field,st=window.Style,root=document.documentElement;
var cv=document.getElementById('field'),sheet=document.querySelector('.sheet');
var text=document.querySelector('h1').textContent.trim();
var tools=[].slice.call(document.querySelectorAll('.tool'));
var links=[].slice.call(document.querySelectorAll('nav[aria-label="Tools"] a'));
var ids=links.map(function(a){return a.getAttribute('href').slice(1)});
var wide=matchMedia('(min-width:900px)'),dark=matchMedia('(prefers-color-scheme: dark)');
var stage=F.Stage(cv,st),W=0,H=0,cur=-1,peek=-1,name=null,base=0,due=false;

function area(){
var r=sheet.getBoundingClientRect();
return r.left>W-r.right?[0,r.left]:[r.right,W];
}
function fit(i,x,y,w,h,most){
var s=Math.min(w/560,h/344,most),fx=x+(w-560*s)/2,fy=y+(h-340*s)/2;
return{marks:F.place(window.Figures[ids[i]],fx,fy,s,st),box:[fx-26,fy-26,fx+560*s+26,fy+340*s+26]};
}
function heading(){
var pad=wide.matches?Math.max(28,Math.min(88,W*.05)):22;
var l=F.letters(text,st,W-pad*2),y=wide.matches?60:(H-l.h)/2;
name={marks:F.shift(l.marks,pad,y),box:[pad,y,pad+l.w,y+l.h]};
base=y+l.h;
root.style.setProperty('--name',Math.round(base)+'px');
}
function scene(i,over){
var a,f,top,end;
if(!wide.matches){
if(i>=0)return{marks:fit(i,18,14,W-36,H-28,1.2).marks};
return{marks:name.marks.concat(F.scatter(st,0,0,W,H,name.box,.62))};
}
a=area();
if(i<0){
top=base+44;
if(over>=0)return{scroll:true,marks:name.marks.concat(fit(over,a[0]+36,top,a[1]-a[0]-72,Math.max(180,H-top-36),1.15).marks)};
end=tools[0].getBoundingClientRect().top+scrollY;
return{scroll:true,marks:name.marks.concat(F.scatter(st,a[0]+14,top,a[1]-a[0]-28,Math.max(120,end-top),null,.92))};
}
f=fit(i,a[0]+44,44,a[1]-a[0]-88,H-88,1.35);
return{marks:f.marks.concat(F.scatter(st,a[0]+14,10,a[1]-a[0]-28,H-20,f.box,.92))};
}
function build(){
var s=stage.size();
if(!s.w||!s.h)return;
var first=!name;
W=s.w;H=s.h;
heading();
cur=where();
mark();
stage.show(scene(cur,-1),!first);
}
function where(){
var at=wide.matches?innerHeight*.46:H+(innerHeight-H)*.36,n=-1;
for(var i=0;i<tools.length;i++){
if(tools[i].getBoundingClientRect().top<=at)n=i;else break;
}
if(n>=0&&innerHeight+scrollY>=root.scrollHeight-2)n=tools.length-1;
return n;
}
function mark(){
links.forEach(function(a,i){
if(i===cur)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
});
}
function track(){
due=false;
if(!name)return;
var n=where();
if(n!==cur){cur=n;peek=-1;mark();stage.show(scene(cur,-1))}
else stage.kick();
}
function look(i){
if(!name||cur>=0||peek===i||!wide.matches)return;
peek=i;
stage.show(scene(-1,i));
}
links.forEach(function(a,i){
a.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')look(i)});
a.addEventListener('focus',function(){look(i)});
a.addEventListener('blur',function(){look(-1)});
});
document.querySelector('nav[aria-label="Tools"]').addEventListener('pointerleave',function(){look(-1)});
addEventListener('scroll',function(){if(!due){due=true;requestAnimationFrame(track)}},{passive:true});
dark.addEventListener('change',stage.tones);
function start(){new ResizeObserver(build).observe(cv)}
document.fonts.load(st.weight+' 100px '+st.face,text).then(start,start);
})();
