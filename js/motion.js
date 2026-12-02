//12012026 start pat Patrick Sacramento
(function(){
var root=document.documentElement;
root.classList.add('js');
var calm=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
var seen='IntersectionObserver' in window;
var items=document.querySelectorAll('.reveal,.map');
if(seen){
var io=new IntersectionObserver(function(list){
list.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});
},{threshold:0.25});
items.forEach(function(el){io.observe(el);});
}else{
items.forEach(function(el){el.classList.add('in');});
}
//12012026 start pat Patrick Sacramento
document.querySelectorAll('[data-count]').forEach(function(el){
if(calm||!seen)return;
var end=+el.dataset.count;
el.textContent='0';
var co=new IntersectionObserver(function(list){
if(!list[0].isIntersecting)return;
co.disconnect();
var t0=performance.now();
(function step(t){
var p=Math.min((t-t0)/1200,1);
el.textContent=Math.round(end*p);
if(p<1)requestAnimationFrame(step);
})(t0);
},{threshold:0.6});
co.observe(el);
});
//12012026 start pat Patrick Sacramento
var rail=document.querySelectorAll('.rail a');
if(rail.length&&seen){
var so=new IntersectionObserver(function(list){
list.forEach(function(en){
if(!en.isIntersecting)return;
rail.forEach(function(a){
if(en.target.id&&a.getAttribute('href')==='#'+en.target.id)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');
});
});
},{threshold:0.5});
document.querySelectorAll('.hero,.district').forEach(function(s){so.observe(s);});
}
//12012026 start pat Patrick Sacramento
var bar=document.getElementById('progress');
var post=document.querySelector('.post');
if(bar&&post){
var rt=document.getElementById('readtime');
var words=post.textContent.trim().split(/\s+/).length;
if(rt)rt.textContent=Math.max(1,Math.round(words/200))+' min read';
window.addEventListener('scroll',function(){
var h=document.documentElement.scrollHeight-window.innerHeight;
bar.style.transform='scaleX('+(h>0?Math.min(window.scrollY/h,1):0)+')';
},{passive:true});
}
//12012026 start pat Patrick Sacramento
var mag=document.querySelector('.cue');
if(mag&&!calm){
window.addEventListener('pointermove',function(e){
if(e.pointerType==='touch'||root.dataset.fx==='off')return;
var b=mag.getBoundingClientRect();
var dx=e.clientX-(b.left+b.width/2);
var dy=e.clientY-(b.top+b.height/2);
mag.style.transform=Math.hypot(dx,dy)<150?'translate('+dx*0.25+'px,'+dy*0.25+'px)':'';
},{passive:true});
}
//12012026 start pat Patrick Sacramento
if(!calm){
document.querySelectorAll('.card').forEach(function(c){
c.addEventListener('pointermove',function(e){
if(e.pointerType==='touch'||root.dataset.fx==='off')return;
var b=c.getBoundingClientRect();
var x=(e.clientX-b.left)/b.width-0.5;
var y=(e.clientY-b.top)/b.height-0.5;
c.style.transform='perspective(800px) rotateX('+(-y*6)+'deg) rotateY('+(x*6)+'deg) translateY(-4px)';
});
c.addEventListener('pointerleave',function(){c.style.transform='';});
});
}
})();
