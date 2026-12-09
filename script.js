document.addEventListener('DOMContentLoaded',()=>{
  const toast=msg=>{const t=document.createElement('div');t.className='toast';t.textContent=msg;document.body.appendChild(t);setTimeout(()=>t.remove(),2200)};
  const items=()=>[...document.querySelectorAll('.grid .item, tbody tr')];
  let term='',cat='all';
  const apply=()=>items().forEach(el=>{const x=el.textContent.toLowerCase();el.hidden=!(x.includes(term)&&(cat==='all'||x.includes(cat)))});
  document.querySelector('.search')?.addEventListener('input',e=>{term=e.target.value.toLowerCase();apply()});
  document.querySelectorAll('.chips').forEach(g=>g.querySelectorAll('.chip').forEach(c=>c.addEventListener('click',()=>{
    g.querySelectorAll('.chip').forEach(o=>o.classList.remove('on'));c.classList.add('on');
    cat=c.textContent.trim().toLowerCase()==='all'||c.textContent.trim().toLowerCase()==='all bakes'?'all':c.textContent.trim().toLowerCase();apply()})));
  document.querySelectorAll('.tabs').forEach(g=>{const f=g.hasAttribute('data-filter-tabs');
    g.querySelectorAll('a').forEach(a=>a.addEventListener('click',e=>{
      if(a.getAttribute('href')!=='#')return;e.preventDefault();
      g.querySelectorAll('a').forEach(o=>o.classList.remove('on'));a.classList.add('on');
      if(f){const t=a.textContent.trim().toLowerCase();cat=t==='all'?'all':t;apply()}}))});
  document.querySelectorAll('.switch').forEach(s=>{s.setAttribute('role','switch');s.tabIndex=0;
    const flip=()=>{s.classList.toggle('off');s.setAttribute('aria-checked',!s.classList.contains('off'))};
    s.addEventListener('click',flip);s.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();flip()}})});
  document.querySelectorAll('.pager span').forEach(p=>p.addEventListener('click',()=>{
    const pg=p.parentElement;if(/[<>]/.test(p.textContent))return;pg.querySelectorAll('span').forEach(o=>o.classList.remove('on'));p.classList.add('on')}));
  document.querySelectorAll('.panel .btn, .btn[href="#"]').forEach(b=>b.addEventListener('click',e=>{
    if(b.closest('form'))return;e.preventDefault();toast('Perubahan tersimpan (demo, belum terhubung database)')}));
  document.querySelectorAll('.stack > .btn, .layout .btn:not([href])').forEach(b=>b.addEventListener('click',()=>toast('Aksi dijalankan (demo)')));
});
