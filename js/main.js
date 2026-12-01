//12012026 start pat Patrick Sacramento theme
const root=document.documentElement;
let saved=null;
try{saved=localStorage.getItem('theme')}catch(e){}
if(saved)root.dataset.theme=saved;
const themeBtn=document.getElementById('theme-btn');
themeBtn.addEventListener('click',()=>{
const next=root.dataset.theme==='light'?'dark':'light';
root.dataset.theme=next;
themeBtn.setAttribute('aria-label',next==='light'?'Switch to dark mode':'Switch to light mode');
try{localStorage.setItem('theme',next)}catch(e){}
});
//12012026 start pat Patrick Sacramento menu
const menuBtn=document.getElementById('menu-btn');
const siteNav=document.getElementById('site-nav');
menuBtn.addEventListener('click',()=>{
const open=siteNav.classList.toggle('open');
menuBtn.setAttribute('aria-expanded',open);
});
//12012026 start pat Patrick Sacramento year filter
const filterBtns=document.querySelectorAll('.filters button');
const cards=document.querySelectorAll('.card');
filterBtns.forEach(btn=>{
btn.addEventListener('click',()=>{
filterBtns.forEach(b=>b.setAttribute('aria-pressed',b===btn));
cards.forEach(c=>{c.hidden=btn.dataset.filter!=='all'&&c.dataset.year!==btn.dataset.filter});
});
});
