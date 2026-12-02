//12012026 start pat Patrick Sacramento
(function(){
var root=document.documentElement;
var tbtn=document.getElementById('theme-btn');
function label(){tbtn.setAttribute('aria-label',root.dataset.theme==='light'?'Switch to dark mode':'Switch to light mode');}
label();
tbtn.addEventListener('click',function(){
var next=root.dataset.theme==='light'?'dark':'light';
root.classList.add('theme-anim');
root.dataset.theme=next;
try{localStorage.setItem('theme',next);}catch(e){}
label();
setTimeout(function(){root.classList.remove('theme-anim');},450);
});
//12012026 start pat Patrick Sacramento
var mbtn=document.getElementById('menu-btn');
var menu=document.getElementById('menu');
var cbtn=document.getElementById('menu-close');
var rest=document.querySelectorAll('.bar,main,footer,#to-top');
function setInert(v){rest.forEach(function(el){el.inert=v;});}
function openMenu(){menu.classList.add('open');mbtn.setAttribute('aria-expanded','true');setInert(true);cbtn.focus();}
function closeMenu(){menu.classList.remove('open');mbtn.setAttribute('aria-expanded','false');setInert(false);mbtn.focus();}
mbtn.addEventListener('click',openMenu);
cbtn.addEventListener('click',closeMenu);
menu.addEventListener('click',function(e){if(e.target.closest('a'))closeMenu();});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&menu.classList.contains('open'))closeMenu();});
//12012026 start pat Patrick Sacramento
var bar=document.querySelector('.filters');
if(bar){
var cards=[].slice.call(document.querySelectorAll('.card'));
var btns=bar.querySelectorAll('button');
var out=document.getElementById('count');
bar.addEventListener('click',function(e){
var b=e.target.closest('button');
if(!b)return;
var f=b.dataset.filter,n=0;
btns.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});
cards.forEach(function(c){var show=f==='all'||c.dataset.year===f;c.hidden=!show;if(show)n++;});
out.textContent='Showing '+n+' of '+cards.length+' files';
});
}
//12012026 start pat Patrick Sacramento
var tt=document.getElementById('to-top');
window.addEventListener('scroll',function(){tt.classList.toggle('show',window.scrollY>600);},{passive:true});
tt.addEventListener('click',function(){window.scrollTo({top:0});});
//12012026 start pat Patrick Sacramento
document.querySelectorAll('.cue').forEach(function(el){
['pointerenter','focus','click'].forEach(function(ev){el.addEventListener(ev,function(){el.classList.add('seen');},{once:true});});
});
})();
