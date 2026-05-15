 /* LOADER */
  window.addEventListener('load',()=>setTimeout(()=>document.getElementById('loader').classList.add('hidden'),1800));

  /* CURSOR */
  const cur=document.getElementById('cursor'),ring=document.getElementById('cursor-ring');
  let mx=0,my=0,rx=0,ry=0;
  window.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;cur.style.left=mx+'px';cur.style.top=my+'px'});
  (function lerpCursor(){rx+=(mx-rx)*.12;ry+=(my-ry)*.12;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(lerpCursor)})();
  document.querySelectorAll('a,button,.project-card').forEach(el=>{
    el.addEventListener('mouseenter',()=>{cur.style.width='20px';cur.style.height='20px';ring.style.width='56px';ring.style.height='56px';ring.style.opacity='0.8'});
    el.addEventListener('mouseleave',()=>{cur.style.width='12px';cur.style.height='12px';ring.style.width='36px';ring.style.height='36px';ring.style.opacity='0.5'});
  });
  /* THEME TOGGLE */

  const toggle = document.getElementById('themeToggle');
  const icon = toggle.querySelector('.icon');

  const savedTheme = localStorage.getItem('theme') || 'dark';

  document.documentElement.setAttribute('data-theme', savedTheme);

  icon.textContent =
    savedTheme === 'light'
    ? '☀️'
    : '🌙';

  toggle.addEventListener('click', () => {

  const currentTheme =
    document.documentElement.getAttribute('data-theme');

  const nextTheme =
    currentTheme === 'dark'
      ? 'light'
      : 'dark';

  document.documentElement.setAttribute(
    'data-theme',
    nextTheme
  );

  localStorage.setItem('theme', nextTheme);

  icon.textContent =
    nextTheme === 'light'
      ? '☀️'
      : '🌙';
 });
  /* MOBILE NAV */
  const hamburger=document.getElementById('hamburger'),mobileNav=document.getElementById('mobile-nav');
  hamburger.addEventListener('click',()=>{hamburger.classList.toggle('open');mobileNav.classList.toggle('open')});
  function closeMobileNav(){hamburger.classList.remove('open');mobileNav.classList.remove('open')}

  /* SCROLL SPY */
  const sections=document.querySelectorAll('section[id]'),navLinks=document.querySelectorAll('#nav-ul li a');
  window.addEventListener('scroll',()=>{
    let c='';
    sections.forEach(s=>{if(window.scrollY>=s.offsetTop-130)c=s.id});
    navLinks.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+c));
    document.getElementById('back-top').classList.toggle('visible',window.scrollY>400);
  },{passive:true});

  /* TYPEWRITER */
  const roles=['Fullstack Developer','UI Enthusiast','Problem Solver','React Developer'];
  let ri=0,ci=0,deleting=false;
  const tw=document.getElementById('typewriter');
  function typeLoop(){
    const word=roles[ri];
    if(!deleting){tw.textContent=word.slice(0,++ci);if(ci===word.length){deleting=true;setTimeout(typeLoop,1800);return}}
    else{tw.textContent=word.slice(0,--ci);if(ci===0){deleting=false;ri=(ri+1)%roles.length;setTimeout(typeLoop,400);return}}
    setTimeout(typeLoop,deleting?60:100);
  }
  setTimeout(typeLoop,2500);

  /* SCROLL REVEAL */
  const revObs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.15});
  document.querySelectorAll('.reveal,.stagger').forEach(el=>revObs.observe(el));

  /* SKILL BARS */
  const skillObs=new IntersectionObserver(entries=>entries.forEach(e=>{
    if(e.isIntersecting)e.target.querySelectorAll('.skill-fill').forEach((f,i)=>setTimeout(()=>{f.style.width=f.dataset.level+'%';f.classList.add('animated')},i*120));
  }),{threshold:.2});
  const expSec=document.querySelector('.experience');
  if(expSec)skillObs.observe(expSec);

  /* COUNT-UP */
  const countObs=new IntersectionObserver(entries=>entries.forEach(e=>{
    if(e.isIntersecting)e.target.querySelectorAll('.stat-num[data-count]').forEach(el=>{
      const target=+el.dataset.count;let n=0;
      const iv=setInterval(()=>{n=Math.min(n+1,target);el.textContent=n+'+';if(n>=target)clearInterval(iv)},50);
    });
  }),{threshold:.4});
  const aboutSec=document.querySelector('.about');
  if(aboutSec)countObs.observe(aboutSec);

  /* PARALLAX BLOBS */
  window.addEventListener('scroll',()=>{
    const sy=window.scrollY;
    document.querySelectorAll('.blob').forEach((b,i)=>{b.style.transform=`translateY(${sy*(i%2===0?.08:-.06)}px)`});
  },{passive:true});