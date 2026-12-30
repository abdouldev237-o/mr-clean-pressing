// Mr. Clean Pressing — interactions and motion
const menuButton=document.getElementById('menuButton');
const mobileNav=document.getElementById('mobileNav');
menuButton?.addEventListener('click',()=>{
  const open=mobileNav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded',String(open));
  menuButton.innerHTML=open?'<i data-lucide="x"></i>':'<i data-lucide="menu"></i>';
  window.lucide?.createIcons();
});
mobileNav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  mobileNav.classList.remove('open');menuButton?.setAttribute('aria-expanded','false');
  if(menuButton){menuButton.innerHTML='<i data-lucide="menu"></i>';window.lucide?.createIcons();}
}));

const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target);}
}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));

const bubbleLayer=document.getElementById('bubbleLayer');
if(bubbleLayer&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  for(let i=0;i<17;i++){
    const bubble=document.createElement('span');bubble.className='bubble';
    const size=8+Math.random()*25;
    bubble.style.width=`${size}px`;bubble.style.height=`${size}px`;
    bubble.style.left=`${Math.random()*100}%`;
    bubble.style.animationDuration=`${17+Math.random()*24}s`;
    bubble.style.animationDelay=`-${Math.random()*35}s`;
    bubbleLayer.appendChild(bubble);
  }
}
document.getElementById('year').textContent=new Date().getFullYear();
window.lucide?.createIcons();
