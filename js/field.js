//12012026 start pat Patrick Sacramento
(function(){
var cv=document.getElementById('field');
if(!cv)return;
var ctx=cv.getContext('2d');
var root=document.documentElement;
var calm=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
var R=36,cells=[],ox=[],oy=[],W=0,H=0,rgb=[224,177,60],baseA=0.07,maxA=0.8;
var mouse={x:-999,y:-999,on:false},lastMove=0,rings=[],sweep=null,running=false,last=0,rt=0;
function colors(){
var c=getComputedStyle(root).getPropertyValue('--accent').trim();
var m=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(c);
if(m)rgb=[parseInt(m[1],16),parseInt(m[2],16),parseInt(m[3],16)];
baseA=0.07;
maxA=0.8;
}
function size(){
var dpr=Math.min(window.devicePixelRatio||1,window.innerWidth<700?1.5:2);
W=window.innerWidth;
H=window.innerHeight;
cv.width=W*dpr;
cv.height=H*dpr;
ctx.setTransform(dpr,0,0,dpr,0,0);
R=W<700?28:36;
var w=Math.sqrt(3)*R,rowH=R*1.5;
ox=[];oy=[];
for(var k=0;k<6;k++){var a=(60*k+30)*Math.PI/180;ox.push(R*Math.cos(a));oy.push(R*Math.sin(a));}
cells=[];
for(var r=-1;r*rowH<H+R;r++){
for(var c=-1;c*w<W+w;c++){cells.push({x:c*w+(r%2?w/2:0),y:r*rowH,i:0,v:0});}
}
}
function hex(x,y){
ctx.moveTo(x+ox[0],y+oy[0]);
for(var k=1;k<6;k++)ctx.lineTo(x+ox[k],y+oy[k]);
ctx.closePath();
}
function frame(now){
if(W<700&&now-last<33){requestAnimationFrame(frame);return;}
var dt=Math.min(now-last,50);
last=now;
var i,j,c,d,v,busy=false;
for(i=rings.length-1;i>=0;i--){rings[i].t+=dt;if(rings[i].t>rings[i].life)rings.splice(i,1);}
if(sweep){sweep.t+=dt;if(sweep.t>sweep.life)sweep=null;}
var glow=mouse.on&&now-lastMove<1200;
for(i=0;i<cells.length;i++){
c=cells[i];
c.i*=0.93;
if(glow){d=Math.hypot(c.x-mouse.x,c.y-mouse.y);if(d<130&&1-d/130>c.i)c.i=1-d/130;}
v=c.i;
for(j=0;j<rings.length;j++){
d=Math.abs(Math.hypot(c.x-rings[j].x,c.y-rings[j].y)-rings[j].t*0.55);
if(d<70){var q=(1-d/70)*(1-rings[j].t/rings[j].life);if(q>v)v=q;}
}
if(sweep){
d=Math.abs(c.x+c.y-(sweep.t/sweep.life*(W+H+400)-200));
if(d<140){var s=(1-d/140)*0.45;if(s>v)v=s;}
}
c.v=v;
if(c.i>0.02)busy=true;
}
ctx.clearRect(0,0,W,H);
ctx.lineWidth=1;
ctx.strokeStyle='rgba('+rgb+','+baseA+')';
ctx.beginPath();
for(i=0;i<cells.length;i++)hex(cells[i].x,cells[i].y);
ctx.stroke();
for(i=0;i<cells.length;i++){
c=cells[i];
if(c.v>0.03){
ctx.beginPath();
hex(c.x,c.y);
ctx.fillStyle='rgba('+rgb+','+(c.v*maxA*0.12)+')';
ctx.fill();
ctx.strokeStyle='rgba('+rgb+','+Math.min(1,baseA+c.v*maxA)+')';
ctx.stroke();
}
}
if(busy||rings.length||sweep||glow)requestAnimationFrame(frame);else running=false;
}
function wake(){
if(running||root.dataset.fx==='off')return;
running=true;
last=performance.now();
requestAnimationFrame(frame);
}
colors();
size();
wake();
window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){size();wake();},150);});
new MutationObserver(function(){colors();wake();}).observe(root,{attributes:true,attributeFilter:['data-fx']});
if(!calm){
window.addEventListener('pointermove',function(e){
if(e.pointerType==='touch')return;
mouse.x=e.clientX;mouse.y=e.clientY;mouse.on=true;lastMove=performance.now();
wake();
},{passive:true});
root.addEventListener('mouseleave',function(){mouse.on=false;});
window.addEventListener('pointerdown',function(e){
rings.push({x:e.clientX,y:e.clientY,t:0,life:1400});
if(rings.length>4)rings.shift();
wake();
},{passive:true});
(function idle(){
setTimeout(function(){
if(!document.hidden){sweep={t:0,life:2600};wake();}
idle();
},9000+Math.random()*3000);
})();
}
})();
