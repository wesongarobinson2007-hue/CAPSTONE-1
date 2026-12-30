
const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav-links');
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.innerHTML=open?'<i class="fa-solid fa-xmark"></i>':'<i class="fa-solid fa-bars"></i>';});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.innerHTML='<i class="fa-solid fa-bars"></i>';}));}
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
const revealEls=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});revealEls.forEach(el=>observer.observe(el));}else revealEls.forEach(el=>el.classList.add('visible'));
const topBtn=document.querySelector('.back-top');if(topBtn){window.addEventListener('scroll',()=>topBtn.classList.toggle('show',window.scrollY>500),{passive:true});topBtn.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));}
const form=document.getElementById('contactForm');if(form){form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const body=`Hello Robinson,%0A%0AMy name is ${encodeURIComponent(d.get('name'))}.%0AEmail: ${encodeURIComponent(d.get('email'))}%0AService: ${encodeURIComponent(d.get('service'))}%0A%0AProject details:%0A${encodeURIComponent(d.get('message'))}`;window.open(`https://wa.me/254116774266?text=${body}`,'_blank','noopener');});}
