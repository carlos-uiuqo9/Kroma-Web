// Menú con servicios: lo que muestra cada botón. Los precios salen de datos.js
{const M=document.getElementById('menu'),H=M.closest('header'),L=[...M.querySelectorAll('a')],
 aqui=!!document.getElementById('planes'),I=aqui?'':'index.html?de=menu',N=document.getElementById('lenguajes')?'':'nosotros.html',
 D={llave:'M14.500 6.500a4.500 4.500 0 0 0-6 5.500L3 17.500 6.500 21l5.500-5.500a4.500 4.500 0 0 0 5.500-6L14.500 12 12 9.500z',
 hoja:'M6 3h9l4 4v14H6zM9 12h7M9 16h5',hojas:'M8 3h12v14H8zM8 7H4v14h12v-4M11 7h6M11 11h6',bolsa:'M4 8h16l-1 13H5zM8.500 8a3.500 4 0 0 1 7 0',
 hexa:'M7.500 4h9L21 12l-4.500 8h-9L3 12zM9 12l3-3 3 3-3 3z',mas:'M4 4h10v10H4zM17 13v8M13 17h8',pasos:'M4 19h5v-5h5V9h5V4',no:'M12 3a9 9 0 1 0 .01 0M6 6l12 12',
 gente:'M12 4a4 4 0 1 0 .01 0M4 21c0-9 16-9 16 0',codigo:'M8 7l-5 5 5 5M16 7l5 5-5 5M13.500 4.500l-3 15',ojo:'M2 12c5-9 15-9 20 0-5 9-15 9-20 0M12 9a3 3 0 1 0 .01 0',duda:'M8.500 9C8.500 4.500 15.500 4.500 15.500 9c0 2.800-3.500 2.800-3.500 5.600M12 19h.01'},
 S=[
 {n:4,l:[...PLANES.map((p,i)=>[p.n,p.para,I+'#plan-'+i,['hoja','hojas','bolsa'][i],p.precio]),['Cambios y mantención','Fotos, videos, arreglos y cuidado después de publicar.',I+'#cuidado','llave','desde '+CUIDADO[0].precio]],pie:'Pago único, sin mensualidad obligatoria.',ir:['Comparar los planes',I+'#planes']},
 {n:4,l:[['Logo para tu empresa','Tres propuestas y una ronda de ajustes.','logos.html#logos','hexa',PRECIO_LOGO.solo],['Logo con tu página','El mismo logo, a menor precio si pides también la web.','logos.html#logos','mas',PRECIO_LOGO.pagina],['Cómo funciona','De la primera reunión a los archivos listos.','logos.html#como','pasos'],['Qué no incluye','Lo que se cotiza aparte, sin sorpresas.','logos.html#aparte','no']],pie:'Lo recibes en PNG, JPG y PDF.',ir:['Pedir un logo',(aqui?"index.html?de=menu":I)+"&logo=1#pedir"]},
 {n:4,f:1,l:[['Páginas web','bb-barber'],['Reservas y ventas','bb-barber-reservas'],['En el celular','studio-erd-celular'],['3D y animación','camaleon']].map(([t,f])=>[t,'','trabajos.html?tipo='+encodeURIComponent(t),f]),pie:'Páginas que ya puedes abrir y recorrer.',ir:['Ver todos los trabajos','trabajos.html']},
 {n:4,l:[['Eliges el plan','Nos cuentas qué hace tu negocio.'],['Envías tu material','Logo, textos, fotos y contacto.'],['Revisas el diseño','Ves la página antes de que salga.'],['La publicamos','En línea, con tu dirección web.']].map(([t,d],i)=>[t,d,I+'#proceso',i+1]),pie:'Antes de empezar te damos una fecha de entrega.',ir:['Ver el proceso',I+'#proceso']},
 {n:3,s:1,l:[['¿Qué plan me conviene?',1],['¿Cuánto demora?',5],['¿Qué tengo que preparar?',3],['¿Quién paga el dominio?',7],['¿Puedo crecer después?',6],['¿Por qué el precio es un rango?',10]].map(([t,i])=>[t,'',I+'#duda-'+i,'duda']),pie:'¿No está la tuya? Escríbenos.',ir:['Ver todas las preguntas',I+'#preguntas']},
 {n:4,l:[['Quiénes somos','Qué hacemos y cómo trabajamos.',N+'#quienes','gente'],['Lenguajes que usamos','HTML, CSS, JavaScript, SVG y WebGL.',N+'#lenguajes','codigo'],['Dónde los ves','Lo que hace cada uno en esta página.',N+'#donde','ojo'],['Preguntas frecuentes','Plazos, dominio, cambios y precios.',I+'#preguntas','duda']],pie:'Páginas web, tiendas y logos para negocios.',ir:['Conócenos',N||'#quienes']}],
 P=document.createElement('div'),quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
 P.id='sub';P.innerHTML='<div class="su-m"><div class="su-i">'+S.map((s,k)=>`<div class="su-p${s.f?' con-f':''}${s.s?' sin-d':''}" id="sub-${k}" role="group" aria-label="${L[k].textContent.trim()}" style="--n:${s.n}" hidden><ul class="su-g">${s.l.map(([t,d,h,i,v],j)=>`<li style="--i:${j}"><a href="${h}"${typeof i==='number'?` data-paso="${i}"`:''}>${s.f?`<span class="su-f"><img data-src="trabajos/${i}.webp" alt=""></span>`:`<span class="su-h">${typeof i==='number'?`<span>${i}</span>`:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${D[i]}"/></svg>`}</span>`}<b>${t}${v?`<em>${v}</em>`:''}</b>${d?`<small>${d}</small>`:''}</a></li>`).join('')}</ul><div class="su-b"><span>${s.pie}</span><a href="${s.ir[1]}">${s.ir[0]}</a></div></div>`).join('')+'</div></div>';
 H.append(P);const C=[...P.querySelectorAll('.su-p')];let k=-1,T=0,dedo=false;
 L.forEach((a,i)=>{a.setAttribute('aria-expanded','false');a.setAttribute('aria-controls','sub-'+i)});
 const mide=()=>{if(k<0)return;const h=H.getBoundingClientRect(),a=L[k].getBoundingClientRect(),cs=getComputedStyle(H),p=parseFloat(getComputedStyle(M).fontSize)/16,x0=innerWidth<721?10:parseFloat(cs.paddingLeft),
   W=document.documentElement.clientWidth,ancho=innerWidth<721?W-20:Math.min(W-2*Math.min(x0,W*.05),S[k].n*(S[k].f?250:S[k].n===3?300:272)*p+50*p),der=W-(innerWidth<721?10:Math.min(x0,W*.05)),
   c=a.left+a.width/2,x=Math.max(W-der,Math.min(c-ancho/2,der-ancho)),st=P.style;
  C[k].style.setProperty('--n',ancho<520?(S[k].f?2:1):ancho<860&&S[k].n>3?2:S[k].n);
  st.setProperty('--w',ancho+'px');st.setProperty('--x',x-h.left+'px');st.setProperty('--c',c-x+'px');st.setProperty('--g',Math.max(4,h.bottom-a.bottom)+'px');
  st.setProperty('--h',Math.min(C[k].offsetHeight+4,Math.max(200,innerHeight-Math.max(0,h.bottom)-12))+'px')},
 abre=i=>{clearTimeout(T);if(i===k)return;const antes=k;k=i;C.forEach((c,j)=>c.hidden=j!==i);C[i].querySelectorAll('[data-src]').forEach(m=>{m.src=m.dataset.src;m.removeAttribute('data-src')});
  L.forEach((a,j)=>{a.classList.toggle('abre',j===i);a.setAttribute('aria-expanded',j===i)});P.classList.toggle('mueve',antes>=0);P.querySelector('.su-i').scrollTop=0;mide();P.classList.add('on');document.documentElement.classList.add('sub-ab')},
 cierra=()=>{clearTimeout(T);if(k<0)return;k=-1;P.classList.remove('on','mueve');document.documentElement.classList.remove('sub-ab');L.forEach(a=>{a.classList.remove('abre');a.setAttribute('aria-expanded','false')})},
 luego=(f,ms)=>{clearTimeout(T);T=setTimeout(f,ms)};
 // Mouse: abre al pasar por encima
 L.forEach((a,i)=>a.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')luego(()=>abre(i),k<0?70:130)}));
 M.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')luego(cierra,280)});
 P.addEventListener('pointerenter',()=>clearTimeout(T));P.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')luego(cierra,280)});
 // Dedo: el primer toque abre los servicios y el segundo los cierra
 addEventListener('pointerdown',e=>{dedo=e.pointerType!=='mouse';if(k>=0&&!H.contains(e.target))cierra()},true);
 M.addEventListener('click',e=>{const i=L.findIndex(a=>a.contains(e.target));if(i<0)return;if(dedo&&e.detail){e.preventDefault();k===i?cierra():abre(i)}else cierra()});
 // Teclado: flecha abajo abre y entra, Escape cierra
 M.addEventListener('keydown',e=>{const i=L.indexOf(document.activeElement);if(i<0)return;if(e.key==='ArrowDown'){e.preventDefault();abre(i);C[i].querySelector('a').focus({preventScroll:true})}if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const v=L.filter(a=>a.offsetWidth),j=v.indexOf(L[i])+(e.key==='ArrowRight'?1:-1);v[(j+v.length)%v.length].focus()}});
 H.addEventListener('keydown',e=>{if(e.key==='Escape'&&k>=0){const a=L[k];cierra();a.focus({preventScroll:true})}});
 H.addEventListener('focusout',e=>{if(k>=0&&e.relatedTarget&&!H.contains(e.relatedTarget))cierra()});
 addEventListener('resize',mide);
 // Enlaces a esta misma página: abre la pregunta o baja al paso elegido
 const duda=()=>{const e=/^#duda-/.test(location.hash)&&document.getElementById(location.hash.slice(1));if(e)e.open=true};addEventListener('hashchange',duda);duda();
 P.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;cierra();if(a.getAttribute('href')[0]!=='#')return;const q=document.querySelector(a.hash);if(q?.tagName==='DETAILS'){e.preventDefault();history.replaceState(null,'',a.hash);q.open=true;setTimeout(()=>q.scrollIntoView({behavior:quieto?'auto':'smooth'}),60);setTimeout(()=>{const y=q.getBoundingClientRect().top;if(q.open&&(y<H.offsetHeight||y>innerHeight*.6))q.scrollIntoView({behavior:quieto?'auto':'smooth'})},1300);return}
  const s=a.dataset.paso&&document.querySelector('.pista:not(.suelta)');if(s&&s.offsetHeight>innerHeight*1.3){e.preventDefault();scrollTo({top:s.getBoundingClientRect().top+scrollY+(s.offsetHeight-innerHeight)*(a.dataset.paso-.6)/4,behavior:quieto?'auto':'smooth'})}});}
