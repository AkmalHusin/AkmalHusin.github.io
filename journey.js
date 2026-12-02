(() => {
  const root = document.documentElement;
  const storage = {get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
  const themeButton = document.querySelector('#theme-toggle');
  const paletteButton = document.querySelector('#palette-toggle');
  const palette = document.querySelector('#palette');
  function setTheme(theme){root.dataset.theme=theme;storage.set('akmal-theme',theme);themeButton?.setAttribute('aria-label',`Switch to ${theme==='dark'?'light':'dark'} theme`)}
  function setAccent(accent){if(!['teal','blue','purple'].includes(accent))accent='teal';root.dataset.accent=accent;storage.set('akmal-accent',accent);document.querySelectorAll('[data-accent]').forEach(b=>{if(b.tagName==='BUTTON')b.setAttribute('aria-pressed',String(b.dataset.accent===accent))})}
  setTheme(storage.get('akmal-theme')==='dark'?'dark':'light');setAccent(storage.get('akmal-accent')||'teal');
  themeButton?.addEventListener('click',()=>setTheme(root.dataset.theme==='dark'?'light':'dark'));
  function closePalette(){if(palette)palette.hidden=true;paletteButton?.setAttribute('aria-expanded','false')}
  paletteButton?.addEventListener('click',()=>{palette.hidden=!palette.hidden;paletteButton.setAttribute('aria-expanded',String(!palette.hidden))});
  palette?.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{setAccent(b.dataset.accent);closePalette();paletteButton.focus()}));
  document.addEventListener('click',e=>{if(!e.target.closest('.appearance'))closePalette()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){closePalette();document.querySelector('#main-nav')?.classList.remove('open');document.querySelector('.menu-toggle')?.setAttribute('aria-expanded','false')}});
  const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('#main-nav');
  menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
  nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu?.setAttribute('aria-expanded','false')}));
  const sections=[...document.querySelectorAll('main>section[id]')];
  const progress=document.querySelector('.reading-progress');
  function updateScroll(){const max=document.documentElement.scrollHeight-innerHeight;if(progress)progress.style.width=`${max>0?Math.min(100,scrollY/max*100):0}%`;let active=sections[0];for(const s of sections){if(s.getBoundingClientRect().top<160)active=s}if(active)nav?.querySelectorAll('a').forEach(a=>{const selected=a.getAttribute('href')==='#'+active.id;a.classList.toggle('active',selected);if(selected)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}
  let pending=false;addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(()=>{updateScroll();pending=false})}},{passive:true});updateScroll();
  if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('revealed');observer.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.section-title,.mini-card,.skill-card,.journey-project,.timeline-card,.contact-layout').forEach(el=>{el.classList.add('reveal-ready');observer.observe(el)})}
})();
