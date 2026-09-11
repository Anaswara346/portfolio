window.addEventListener('load', ()=>{ document.getElementById('loader').classList.add('hide'); });

// scroll progress
window.addEventListener('scroll', ()=>{
  const h = document.documentElement;
  const pct = (h.scrollTop)/(h.scrollHeight - h.clientHeight) * 100;
  document.getElementById('progress').style.width = pct + '%';
});

// cursor glow
document.addEventListener('mousemove', e=>{
  const g = document.getElementById('cursor-glow');
  g.style.left = e.clientX + 'px';
  g.style.top = e.clientY + 'px';
});

// to top
document.getElementById('to-top').addEventListener('click', ()=> window.scrollTo({top:0, behavior:'smooth'}));

// burger menu
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
burger.addEventListener('click', ()=> mobileMenu.classList.toggle('open'));
mobileMenu.querySelectorAll('a').forEach(a=> a.addEventListener('click', ()=> mobileMenu.classList.remove('open')));

// theme toggle
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', ()=>{
  document.body.classList.toggle('light');
  themeToggle.textContent = document.body.classList.contains('light') ? '☀️' : '🌙';
});

// typing effect
const words = ['Software Developer.','AI Enthusiast.','Python Programmer.','Full Stack Learner.'];
let wi=0, ci=0, deleting=false;
const typedEl = document.getElementById('typed');
function tick(){
  const word = words[wi];
  if(!deleting){
    ci++;
    typedEl.textContent = word.slice(0,ci);
    if(ci === word.length){ deleting = true; setTimeout(tick, 1400); return; }
  } else {
    ci--;
    typedEl.textContent = word.slice(0,ci);
    if(ci === 0){ deleting = false; wi = (wi+1)%words.length; }
  }
  setTimeout(tick, deleting ? 40 : 80);
}
tick();

// reveal on scroll
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(en=>{ if(en.isIntersecting) en.target.classList.add('in'); });
},{threshold:0.15});
document.querySelectorAll('.reveal').forEach(el=> observer.observe(el));
