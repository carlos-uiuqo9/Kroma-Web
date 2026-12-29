// Cada icono hace su gesto al pasar el mouse o tocarlo, y por turnos cuando nadie los toca
{const G=[...document.querySelectorAll('.redes')],quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;let n=0,encima=false;
 const gesto=(e,ms=1500)=>{if(!e)return;clearTimeout(e._f);e.classList.remove('vivo');void e.offsetWidth;e.classList.add('vivo');e._f=setTimeout(()=>e.classList.remove('vivo'),ms)};
 G.forEach(g=>{g.addEventListener('pointerover',e=>{const i=[...g.children].find(c=>c.contains(e.target));encima=true;if(i&&!i.contains(e.relatedTarget))gesto(i)});g.addEventListener('pointerleave',()=>encima=false);g.addEventListener('focusin',e=>gesto(e.target))});
 if(!quieto)setInterval(()=>{if(document.hidden||encima||document.getElementById('intro'))return;G.forEach(g=>{const q=g.getBoundingClientRect();if(q.bottom>0&&q.top<innerHeight)gesto(g.children[n%g.children.length])});n++},2600)}
