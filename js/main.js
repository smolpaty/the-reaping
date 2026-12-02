//12012026 start pat Patrick Sacramento
(function(){
var root=document.documentElement;
var tbtn=document.getElementById('theme-btn');
//12022026 start pat Patrick Sacramento
function label(){var lt=root.dataset.theme==='light';tbtn.setAttribute('aria-label',lt?'Switch to dark mode':'Switch to light mode');var tc=document.querySelector('meta[name="theme-color"]');if(tc)tc.setAttribute('content',lt?'#f3ecdf':'#000000');}
label();
tbtn.addEventListener('click',function(){
var next=root.dataset.theme==='light'?'dark':'light';
root.classList.add('theme-anim');
tbtn.classList.add('spin');
root.dataset.theme=next;
try{localStorage.setItem('theme',next);}catch(e){}
label();
setTimeout(function(){root.classList.remove('theme-anim');tbtn.classList.remove('spin');},500);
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
//12012026 start pat Patrick Sacramento
var fbtn=document.getElementById('fx-btn');
function fxLabel(){var off=root.dataset.fx==='off';fbtn.textContent='Effects: '+(off?'off':'on');fbtn.setAttribute('aria-pressed',off?'false':'true');}
fxLabel();
fbtn.addEventListener('click',function(){
var off=root.dataset.fx==='off';
if(off)delete root.dataset.fx;else root.dataset.fx='off';
try{localStorage.setItem('fx',off?'on':'off');}catch(e){}
fxLabel();
});
//12012026 start pat Patrick Sacramento
var list=[];
try{list=JSON.parse(localStorage.getItem('read')||'[]');}catch(e){}
var here=location.pathname.split('/').pop();
if(document.getElementById('progress')&&list.indexOf(here)<0){
list.push(here);
try{localStorage.setItem('read',JSON.stringify(list));}catch(e){}
}
document.querySelectorAll('.card').forEach(function(c){
var l=c.querySelector('.more');
if(l&&list.indexOf(l.getAttribute('href').split('/').pop())>-1)c.classList.add('done');
});
//12022026 start pat Patrick Sacramento
document.querySelectorAll('.copy-btn').forEach(function(b){
b.addEventListener('click',function(){
var old=b.textContent;
function show(t){b.textContent=t;setTimeout(function(){b.textContent=old;},2000);}
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(b.dataset.copy).then(function(){show('Copied');},function(){show('Copy failed');});}
else{show('Copy failed');}
});
});
//12012026 start pat Patrick Sacramento
var form=document.querySelector('form.form');
var sbtn=form?form.querySelector('button[type="submit"]'):null;
if(form){
var msgs={name:'Please enter your name.',email:'Please enter your email.',message:'Please write a message.'};
var fields=[].slice.call(form.querySelectorAll('[required]'));
var check=function(f){
var m='';
if(!f.value.trim())m=msgs[f.name];
else if(f.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value))m='That email does not look right.';
document.getElementById('err-'+f.name).textContent=m;
if(m)f.setAttribute('aria-invalid','true');else f.removeAttribute('aria-invalid');
return !m;
};
fields.forEach(function(f){
f.addEventListener('blur',function(){check(f);});
f.addEventListener('input',function(){if(f.getAttribute('aria-invalid'))check(f);});
});
form.addEventListener('submit',function(e){
var first=null;
fields.forEach(function(f){if(!check(f)&&!first)first=f;});
if(first){e.preventDefault();first.focus();return;}
sbtn.disabled=true;
sbtn.textContent='Sending...';
});
}
//12012026 start pat Patrick Sacramento
var calm=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
document.addEventListener('click',function(e){
var a=e.target.closest('a');
if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
if(a.target||a.hasAttribute('download')||a.protocol!==location.protocol||a.origin!==location.origin)return;
if(a.pathname===location.pathname)return;
if(calm||root.dataset.fx==='off')return;
e.preventDefault();
root.classList.add('leaving');
setTimeout(function(){location.href=a.href;},220);
});
window.addEventListener('pageshow',function(){
root.classList.remove('leaving');
if(sbtn){sbtn.disabled=false;sbtn.textContent='Send';}
});
})();
