(() => {
  const menu=document.querySelector('.menu-toggle');
  const nav=document.getElementById('primary-nav');
  if(!menu || !nav) return;
  const header=menu.closest('header');
  const set=(open)=>{menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('is-open',open);};
  const open=()=>menu.getAttribute('aria-expanded')==='true';
  header.classList.add('enhanced');
  menu.hidden=false;
  menu.addEventListener('click',()=>set(!open()));
  document.addEventListener('keydown',event=>{if(event.key==='Escape' && open()){set(false);menu.focus();}});
  document.addEventListener('click',event=>{if(open() && !header.contains(event.target)) set(false);});
  nav.addEventListener('click',event=>{if(event.target.closest('a')) set(false);});
  window.matchMedia('(min-width: 980px)').addEventListener('change',()=>set(false));
})();
