// Nadie puede mostrar esta página metida dentro de otro sitio para engañar a tus clientes
if(self!==top&&/github\.io$/.test(location.hostname)){document.documentElement.style.display='none';try{top.location.href=location.href}catch{}}
// Enlaces antiguos a secciones que ahora son páginas
if(/\/(index\.html)?$/.test(location.pathname)){if(location.hash==='#trabajos')location.replace('trabajos.html');if(location.hash==='#logos')location.replace('logos.html')}
// Si el teléfono tiene "Reducir movimiento", la página parte quieta. Con el botón de la portada la persona la activa y se recuerda aquí.
(()=>{const Q='(prefers-reduced-motion:reduce)',m=matchMedia(Q).matches;let on=/[?&]mover=1/.test(location.search);try{on=on||localStorage.getItem('mover')==='1'}catch{}
window.MENOS=m&&!on;if(!m||!on)return;const o=matchMedia.bind(window);window.matchMedia=q=>/reduced-motion/.test(q)?{matches:false,media:q,addEventListener(){},removeEventListener(){}}:o(q);
for(const s of document.styleSheets)try{for(let i=s.cssRules.length;i--;)if(/reduced-motion/.test(s.cssRules[i].conditionText||''))s.deleteRule(i)}catch{}})();
if(!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){r=Math.min(+r||0,w/2,h/2);this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath()};
