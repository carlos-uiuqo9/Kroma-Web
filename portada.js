{
/* ===== EDITA AQUÍ ===== */
// El nombre, el WhatsApp, las redes, los planes y sus precios están en datos.js. Tus trabajos, en trabajos.js
const BORRADOR=true;             // cambia a false cuando confirmes precios y planes
/* ====================== */
const $=i=>document.getElementById(i);
const ICONOS={instagram:['Instagram','M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077'],
 facebook:['Facebook','M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z'],
 tiktok:['TikTok','M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z'],
 whatsapp:['WhatsApp','M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z']};
const wa=t=>'https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(t);
const ico=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONOS[k][1]}"/></svg>`;
document.querySelectorAll('.redes').forEach(e=>e.innerHTML=Object.keys(ICONOS).map(k=>{const n=ICONOS[k][0],u=k==='whatsapp'?(WHATSAPP&&wa('Hola, quiero información sobre una página web.')):REDES[k];
 return u?`<a href="${u}" target="_blank" rel="noopener" aria-label="${n}" title="${n}">${ico(k)}</a>`:`<span role="img" aria-label="${n}, enlace pendiente" title="${n}: falta el enlace">${ico(k)}</span>`}).join(''));
const entrada=()=>{
 // Tiempos en milisegundos: sube los números para que vaya más lento
 const LOGO=1700,NITIDO=2100,SALE=3300,FIN=4400;
 const cv=document.createElement('canvas'),x=cv.getContext('2d'),W=document.documentElement.clientWidth,H=Math.max(innerHeight,$('intro').offsetHeight),k=Math.min(devicePixelRatio||1,1.5);
 cv.id='escamas';cv.setAttribute('aria-hidden','true');cv.width=W*k;cv.height=H*k;document.body.append(cv);
 const lim=t=>Math.max(0,Math.min(1,t)),suave=t=>{t=lim(t);return t*t*t*(t*(6*t-15)+10)};
 const ROSA=[255,39,104],CELESTE=[0,238,255],OSCURO=[11,15,25]; // los del logo
 const hexa=(g,q)=>{g.beginPath();for(let i=0;i<6;i++){const o=Math.PI/3*i+Math.PI/6;g.lineTo(Math.cos(o)*q,Math.sin(o)*q)}g.closePath()};
 const juego=r=>{const D=Math.ceil(r*2.3),pinta=(c,l)=>{const m=document.createElement('canvas'),g=m.getContext('2d'),q=r*1.05,col='rgb('+c.map(v=>v*l|0)+')';m.width=m.height=Math.ceil(D*k);g.scale(k,k);g.translate(D/2,D/2);
   hexa(g,q);g.fillStyle=col;g.fill();g.save();g.clip();
   g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.moveTo(q,-q*.5);g.lineTo(q,q);g.lineTo(-q,q);g.lineTo(-q,q*.5);g.lineTo(0,0);g.closePath();g.fill();
   hexa(g,q*.6);g.fillStyle=col;g.fill();g.beginPath();g.moveTo(-q*.52,-q*.3);g.lineTo(0,-q*.6);g.lineTo(q*.52,-q*.3);g.lineTo(0,0);g.closePath();g.fillStyle='rgba(255,255,255,.13)';g.fill();g.restore();
   hexa(g,q);g.lineWidth=Math.min(1.6,r*.1);g.strokeStyle='rgba(0,0,0,.7)';g.stroke();return m};
  return{D,T:[ROSA,CELESTE,OSCURO].map(c=>[1,.9,.78].map(l=>pinta(c,l)))}};
 // Dibuja un hexágono de tamaño z
 const pon=({D,T},e,z)=>{if(z<.01)return;x.setTransform(k,0,0,k,e.cx*k,e.cy*k);x.rotate((1-z)*.6);x.scale(z,z);x.drawImage(T[e.c][e.l],-D/2,-D/2,D,D)};
 const malla=(r,x0,y0,w,h,f)=>{const L=[],an=r*Math.sqrt(3),al=r*1.5;for(let j=0;j*al<h+r*2;j++)for(let i=0;i*an<w+an;i++){const e=f(x0+i*an+(j%2?an/2:0),y0+j*al);if(e){e.l=Math.random()*3|0;L.push(e)}}return L};
 // Hexágonos del logo
 const svg=document.querySelector('#intro svg'),nom=document.querySelector('#intro b'),c=svg.getBoundingClientRect(),esc=934/c.width;
 const P=['.a','.b','.c'].map(q=>new Path2D(svg.querySelector(q).getAttribute('d'))),r1=Math.max(3.4,c.width/88),J1=juego(r1);
 x.setTransform(1,0,0,1,0,0);
 const L1=malla(r1,c.left,c.top,c.width,c.height,(cx,cy)=>{const n=P.findIndex(p=>x.isPointInPath(p,(cx-c.left)*esc-6,(cy-c.top)*esc-6,'evenodd'));if(n<0)return;
  return{cx,cy,c:n,d:Math.hypot(cx-c.left-c.width/2,cy-c.top-c.height/2)/(c.width/2)*.92+Math.random()*.08}});
 // Al salir, el logo viaja hasta su lugar en el menú y el fondo se aclara
 const m=document.querySelector('header .logo img').getBoundingClientRect(),dx=m.left+m.width/2-c.left-c.width/2,dy=m.top+m.height/2-c.top-c.height/2,ez=m.width/c.width;
 let t=0,antes=0;
 const cuadro=now=>{t+=antes?Math.min(now-antes,40):0;antes=now;const I=$('intro');
  if(!I||t>=FIN){cv.remove();I?.remove();return}
  x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,cv.width,cv.height);
  if(t<SALE){const n=suave((t-NITIDO)/600);svg.style.opacity=n;nom.style.opacity=suave((t-NITIDO-150)/700);nom.style.transform='translateY('+(1-suave((t-NITIDO-150)/700))*14+'px)';
   const h=1-suave((t-NITIDO-300)/650);if(h>0){x.globalAlpha=h;for(const e of L1)pon(J1,e,suave((t-e.d*(LOGO-900))/900));x.globalAlpha=1}}
  else{const v=suave((t-SALE)/1000);svg.style.transform=`translate(${dx*v}px,${dy*v}px) scale(${1+(ez-1)*v})`;nom.style.opacity=1-suave((t-SALE)/450);I.style.background='rgba(0,0,0,'+(1-suave((t-SALE-250)/800))+')'}
  requestAnimationFrame(cuadro)};
 requestAnimationFrame(cuadro)};
/* Camaleón en 3D: figura de caras planas armada desde las vistas de lado y de frente. Se gira arrastrando. */
const camaleon=()=>{
 const cv=$('camaleon'),gl=cv.getContext('webgl',{antialias:true,alpha:true,premultipliedAlpha:true});if(!gl)return;
 const ROSA=[1,.153,.408],CELESTE=[0,.933,1],NEGRO=[.075,.088,.135],V=[],MX=490,MY=376;
 // Colores del cuerpo, dibujados de lado
 const tx=document.createElement('canvas'),g=tx.getContext('2d');tx.width=tx.height=2048;g.scale(2048/420,2048/310);g.translate(-280,-220);
 const css=c=>'rgb('+c.map(v=>v*255|0)+')',pol=(c,s)=>{g.beginPath();s.split(' ').forEach(q=>g.lineTo(...q.split(',')));g.closePath();g.fillStyle=css(c);g.fill()};
 g.fillStyle=css(NEGRO);g.fillRect(280,220,420,310);
 pol(ROSA,'280,353 295,353 340,297 370,285 398,253 441,228 443,284 510,240 595,272 652,358 646,358 613,329 576,296 510,280 427,329 427,276 398,294 373,290 343,301 310,346 332,336 348,351 374,354 394,334 396,365 419,349 404,379 386,387 314,377 336,389 398,409 438,406 448,416 448,430 398,430 328,410 280,380');
 pol(CELESTE,'280,354 295,353 340,297 370,285 398,253 441,229 441,220 380,220 280,300');
 pol(NEGRO,'280,360 365,361.500 392,371 389,373.500 364,365.500 280,364');
 pol(CELESTE,'576,296 613,329 613,365 567,337 543,368 461,379');pol(ROSA,'461,379 543,368 527,390 481,402');
 pol(ROSA,'635,380 680,414 676,471 658,426 627,401');
 pol(CELESTE,'680,414 700,414 700,530 595,530 595,440 660,440 660,490 640,496 626,480 636,485 645,482 645,470 632,463 616,474 616,496 636,509 661,501 676,471');
 // Triángulo: puntos [x,y,z] en las medidas del dibujo; sin color usa la textura
 const uv=(p,c)=>c?[0,0]:[((p[3]??p[0])-280)/420,((p[4]??p[1])-220)/310];
 const tri=(a,b,c,k)=>{const P=[a,b,c].map(p=>[(p[0]-MX)/150,(MY-p[1])/150,p[2]/150]),u=P[1].map((v,i)=>v-P[0][i]),w=P[2].map((v,i)=>v-P[0][i]);
  let n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];const l=Math.hypot(...n);if(l<1e-7)return;n=n.map(v=>v/l);
  [a,b,c].forEach((p,i)=>V.push(...P[i],...n,...(k||[0,0,0]),...uv(p,k),k?1:0,p.o||0,p.g||0,p.w||0))};
 const cara=(a,b,c,d,k)=>{tri(a,b,c,k);tri(a,c,d,k)};
 const esp=p=>{const q=[...p];q[2]=-q[2];q.g=p.g;q.w=p.w;return q};
 // Marca un punto: parte 1 a 4 = patas, 5 = cola, 6 = hexágonos del mareo; w = cuánto se mueve (0 a 1)
 const marca=(p,g,w)=>{p.g=g;p.w=w;return p};
 // Une secciones (cada una: puntos de arriba a abajo, solo un lado) y refleja el otro lado
 const cuerpo=(S,tapa0,tapa1,k0,k1)=>{for(let i=0;i+1<S.length;i++){const A=S[i],B=S[i+1],m=A.length;
   for(let j=0;j+1<m;j++){cara(A[j],B[j],B[j+1],A[j+1]);cara(...[A[j],B[j],B[j+1],A[j+1]].map(esp))}
   cara(A[0],B[0],esp(B[0]),esp(A[0]),k0);cara(A[m-1],B[m-1],esp(B[m-1]),esp(A[m-1]),k1)}
  [[tapa0,S[0]],[tapa1,S[S.length-1]]].forEach(([t,A])=>{if(t)for(let j=0;j+1<A.length;j++)cara(A[j],A[j+1],esp(A[j+1]),esp(A[j]))})};
 // Cabeza
 const cab=[[291,353,5,354,7,355,9,357,12,361,13,363,11,366,6],[302,337,6,340,11,344,20,351,26,362,30,373,25,381,8],[328,292,15,296,23,302,36,325,41,363,49,388,34,401,10],
  [356,284,17,287,29,291,46,325,50,364.500,59,396,39,410,12],[395,249,5,274,30,284,53,325,54,371,65,404,43,424,12],[441,230,1,268,30,282,49,325,53,366,58,402,44,418,12]];
 const cabeza=cab.map(s=>{const r=[],y0=s[1],y1=s[13];for(let i=1;i<15;i+=2){const y=s[i],m=Math.max(y0+1.5,Math.min(y1-1.5,y));r.push([s[0],y,s[i+1],s[0],m])}return r});
 // La boca se abre: arriba queda fijo y abajo es la mandíbula, que gira desde atrás
 const BOCA=[.42,.03,.15];cuerpo(cabeza.map(R=>R.slice(0,5)),1,1,null,BOCA);
 cuerpo(cabeza.map((R,i)=>R.slice(4).map(p=>i<4?marca([...p],7,1):p)),1,1,BOCA);
 // Tronco y cola: borde de afuera, borde de adentro y ancho
 const per=[[0,.1],[.16,.5],[.5,1],[.82,.74],[1,.2]];
 const tr=[[408,302,412,414,44],[442,289,446,424,51],[475,272,478,431,58],[510,256,512,434,61],[548,269,545,437,60],[585,282,580,436,50],[613,317,598,430,38],[646,358,615,426,25],[664,386,632,430,19],[680,414,647,439,15],[688,444,658,455,13],[694,472,665,471,12],[684,492,661,485,11.500],[672,513,656,494,11],[652,519,645,498,10.500],[635,524,636,501,10],[605,502,622,492,9.500],[606,468,622,478,9],[631,452,632,470,8],[654,465,640,474,7],[651,486,639,481,6],[635,491,634,483,5],[628,480,628,479,2]];
 cuerpo(tr.map(([a,b,c,d,w],i)=>per.map(([t,z])=>{const m=Math.max(.035,Math.min(.965,t)),f=(p,q,t)=>p+(q-p)*t;return[f(a,c,t),f(b,d,t),w*z,f(a,c,m),f(b,d,m)]}).map(p=>i>7?marca(p,5,(i-7)/15):p)),1,1);
 // Ojos
 [1,-1].forEach(s=>{const O=[[348,307],[373,301],[388,321],[376,345],[351,345],[340,328]],Q=[[350,319],[359.500,314.500],[368,320],[368,329.500],[359,334.500],[350,329.500]];
  const r=(L,cx,cy,k,z,dz)=>L.map(([x,y])=>[cx+(x-364)*k,cy+(y-324)*k,s*(z+(x-364)*(dz||0))]).map(p=>{if(dz)p.o=s;return p}),A=r(O,364,324,1,46),B=r(O,363,324,.93,60,.16),C=r(O,361,324.500,.62,68,.28);
  const D=Q.map(([x,y])=>Object.assign([x,y,s*(69+(x-364)*.28)],{o:s*2})),cen=Object.assign([359,324.500,s*66.500],{o:s*2});
  for(let i=0;i<6;i++){const j=(i+1)%6;cara(A[i],A[j],B[j],B[i],ROSA);cara(B[i],B[j],C[j],C[i],ROSA);cara(C[i],C[j],D[j],D[i],ROSA);tri(D[i],D[j],cen,NEGRO)}});
 // Patas: cada articulación es [frente x,y, lado x,y, atrás x,y, centro z, grosor z]
 const pata=(J,K,D,s,dx,g)=>{const R=J.map(([a,b,c,d,e,f,z,h],i)=>[[a+dx,b,s*z],[c+dx,d,s*(z+h+3)],[e+dx,f,s*z],[(a+e)/2+dx,(b+f)/2,s*(z-h-2)]].map(p=>marca(p,g,[0,.55,1][i])));
  for(let i=0;i+1<R.length;i++)for(let k=0;k<4;k++){const n=(k+1)%4;cara(R[i][k],R[i+1][k],R[i+1][n],R[i][n],K[i][k])}
  const F=R[R.length-1];cara(...F,K[K.length-1][0]);
  D.forEach(([x,y,z,k1,k2])=>{const cx=(F[0][0]+F[2][0])/2,cy=(F[0][1]+F[2][1])/2,cz=(F[1][2]+F[3][2])/2,X=x+dx,Z=s*z,l=Math.hypot(X-cx,Z-cz),ux=(X-cx)/l,uz=(Z-cz)/l,w=8.500;
   const at=[cx-ux*7,cy+2,cz-uz*7],up=[cx+ux*3,cy-7,cz+uz*3],m=[cx+ux*l*.5,cy+9,cz+uz*l*.5],i1=[m[0]-uz*w,cy+22,m[2]+ux*w],i2=[m[0]+uz*w,cy+22,m[2]-ux*w],p=[X,y,Z],b=[at[0],cy+20,at[2]];[at,up,m,i1,i2,p,b].forEach(v=>marca(v,g,1));
   const [q1,q2]=i1[2]*s>i2[2]*s?[k1,k2]:[k2,k1];
   tri(up,m,i1,q1);tri(m,p,i1,q1);tri(up,m,i2,q2);tri(m,p,i2,q2);tri(up,i1,at,q1);tri(up,i2,at,q2);tri(i1,p,b,NEGRO);tri(i2,p,b,NEGRO);tri(i1,b,at,q1);tri(i2,b,at,q2)})};
 const C=CELESTE,N=NEGRO,Ro=ROSA;
 [[1,0,0],[-1,-22,-14]].forEach(([s,d1,d2])=>{
  pata([[436,384,447,372,460,366,44,15],[466,431,484,425,500,427,88,13],[440,489,450,491,462,494,78,10]],[[N,C,N,N],[C,N,N,Ro]],[[410,515,104,C,Ro],[424,519,48,Ro,Ro],[476,520,86,N,N]],s,d1,s>0?1:3);
  pata([[596,372,622,396,612,424,24,20],[548,427,562,429,584,440,76,14],[566,487,580,488,592,494,66,10]],[[C,N,N,N],[C,N,N,N]],[[540,516,92,C,N],[548,519,40,Ro,Ro],[606,520,74,N,N]],s,d2,s>0?2:4)});
 // Hexágonos que dan vueltas sobre la cabeza cuando se marea
 const FIGURA=V.length/15;
 for(let i=0;i<6;i++){const a=i*Math.PI/3,cx=396+82*Math.cos(a),cz=82*Math.sin(a),q=i%3===2?11:14,k=i%2?CELESTE:ROSA,A=[],B=[];
  for(let j=0;j<6;j++){const b=j*Math.PI/3,x=cx+q*Math.cos(b)*-Math.sin(a),z=cz+q*Math.cos(b)*Math.cos(a),y=238+q*Math.sin(b),ex=3*Math.cos(a),ez=3*Math.sin(a);A.push(marca([x+ex,y,z+ez],6,0));B.push(marca([x-ex,y,z-ez],6,0))}
  for(let j=0;j<6;j++){const n=(j+1)%6;cara(A[j],A[n],B[n],B[j],k);if(j>0&&j<5){tri(A[0],A[j],A[n],k);tri(B[0],B[j],B[n],k)}}}
 // Lengua y libélula
 const CAZA=V.length/15,pm=(x,y,z,g,w)=>marca([MX+150*x,MY-150*y,150*z],g,w),CARNE=[1,.42,.58],ALA=[.8,.97,1];
 [[0,.045],[.86,.03],[.93,.075],[1,.05]].forEach(([w,q],i,T)=>{const c=(w,q)=>[[q,0],[0,q],[-q,0],[0,-q]].map(([y,z])=>pm(0,y,z,8,w));if(i<3){const A=c(w,q),B=c(...T[i+1]);A.forEach((_,j)=>cara(A[j],B[j],B[(j+1)%4],A[(j+1)%4],CARNE))}else cara(...c(w,q),CARNE)});
 const gema=(x0,x1,xm,q,k)=>{const M=[0,1,2,3,4,5].map(i=>pm(xm,q*Math.cos(i*Math.PI/3),q*Math.sin(i*Math.PI/3),9,0));M.forEach((p,i)=>{tri(pm(x0,0,0,9,0),p,M[(i+1)%6],k);tri(pm(x1,0,0,9,0),p,M[(i+1)%6],k)})};
 const INSECTO=V.length/15;
 gema(.58,.36,.47,.12,ROSA);gema(.42,.0,.24,.14,CELESTE);gema(.1,-.7,.0,.08,CELESTE);gema(-.58,-.82,-.7,.07,ROSA);
 [1,-1].forEach(s=>[[.3,.1,.8],[.12,-.14,.68]].forEach(([x,d,l])=>{const a=pm(x,.08,.04*s,9,0),b=pm(x+d*.5+.1,.08,l*.6*s,9,l*.6),c=pm(x+d,.08,l*s,9,l),e=pm(x+d*.5-.1,.08,l*.6*s,9,l*.6);cara(a,b,c,e,ALA)}));
 // Letras Z que suben mientras duerme
 const ZETAS=V.length/15;
 [CELESTE,ROSA,[1,1,1]].forEach((k,i)=>{const c=(...L)=>cara(...L.map(([x,y])=>pm(x,y,0,10,i/3)),k);
  c([-.5,.5],[.5,.5],[.5,.28],[-.5,.28]);c([-.5,-.28],[.5,-.28],[.5,-.5],[-.5,-.5]);c([.18,.3],[.5,.3],[-.18,-.3],[-.5,-.3])});
 const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const FINZ=V.length/15;
 // Ropa: un conjunto por rubro, en el mismo orden de la lista. Las medidas son las del dibujo (x hacia atrás, y hacia abajo, z al costado)
 const ROPA=[],col=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255),BL=col('#fbfbff'),GR=col('#c9ced9'),AM=col('#ffc21a');
 {const G0=.2,G1=.3,un=(p,g)=>marca([...p],g,0),lam=(a,b,c,d,k,g=G1)=>cara(un(a,g),un(b,g),un(c,g),un(d,g),k);
 // Puntos de un gorro: h sube, x va hacia atrás, z al costado; el gorro queda apoyado sobre la frente
 let ox=401,oy=287,inc0=.24;const g3=(h,x,z)=>[ox+x*Math.cos(inc0)-h*Math.sin(inc0),oy-x*Math.sin(inc0)-h*Math.cos(inc0),z];
 // Capas de abajo hacia arriba [altura, radio, corrimiento, ancho]; k: color de cada capa; onda: pliegues
 const gorro=(S,k,n=12,onda=0)=>{const R=S.map(([h,q,dx=0,an=1])=>Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2,m=q*(1+(q>50?onda*(i%2?-1:1):0));return g3(h,dx+m*Math.cos(a),m*an*Math.sin(a))}));
  for(let i=0;i+1<R.length;i++)for(let j=0;j<n;j++){const l=(j+1)%n,c=k(i,j);lam(R[i][j],R[i+1][j],R[i+1][l],R[i][l],c,G0)}const T=R[R.length-1];for(let j=1;j+1<n;j++)tri(un(T[0],G0),un(T[j],G0),un(T[j+1],G0),k(R.length-2,j))};
 // Visera o ala entre dos ángulos (Math.PI es la frente)
 const ala=(q0,q1,a0,a1,h0,h1,k,n=10,an=1)=>{for(let i=0;i<n;i++){const A=[i,i+1].map(j=>a0+(a1-a0)*j/n),p=(q,a,h)=>g3(h,q(a)*Math.cos(a),q(a)*an*Math.sin(a)),b=3;const[u,v]=A;lam(p(q0,u,h0+b),p(q1,u,h1+b),p(q1,v,h1+b),p(q0,v,h0+b),k,G0);lam(p(q0,u,h0),p(q1,u,h1),p(q1,v,h1),p(q0,v,h0),k.map(c=>c*.6),G0);lam(p(q1,u,h1),p(q1,u,h1+b),p(q1,v,h1+b),p(q1,v,h1),k,G0)}};
 // Tela que rodea el tronco: s0 a s1 a lo largo, t0 (lomo) a t1 (guata), a = holgura
 const piel=(s,t,a)=>{const i=Math.min(tr.length-2,Math.floor(s)),f=s-i,q=tr[i].map((v,k)=>v+(tr[i+1][k]-v)*f);let j=0;while(j<3&&per[j+1][0]<t)j++;const z=per[j][1]+(per[j+1][1]-per[j][1])*Math.min(1,(t-per[j][0])/(per[j+1][0]-per[j][0])),T=.5+(t-.5)*a;return[q[0]+(q[2]-q[0])*T,q[1]+(q[3]-q[1])*T,q[4]*z*a+3]};
 const tela=(s0,s1,t0,t1,a,k)=>{const n=Math.max(1,Math.round((s1-s0)*3)),T=[t0,...[.08,.16,.33,.5,.66,.82,.92].filter(t=>t>t0+.02&&t<t1-.02),t1];
  for(let i=0;i<n;i++){const u=s0+(s1-s0)*i/n,v=s0+(s1-s0)*(i+1)/n;for(let j=0;j+1<T.length;j++){const q=[piel(u,T[j],a),piel(v,T[j],a),piel(v,T[j+1],a),piel(u,T[j+1],a)];lam(...q,k);lam(...q.map(([x,y,z])=>[x,y,-z]),k)}
   for(const t of[t0,t1])if(t===0||t===1){const p=piel(u,t,a),q=piel(v,t,a);lam(p,q,[q[0],q[1],-q[2]],[p[0],p[1],-p[2]],k)}}};
 const caja3=([x,y,z],[w,hh,d],k,k2=k,g=G1)=>{const c=(a,b,e)=>[x+a*w/2,y+b*hh/2,z+e*d/2];for(const e of[1,-1]){lam(c(-1,-1,e),c(1,-1,e),c(1,1,e),c(-1,1,e),k,g);lam(c(e,-1,-1),c(e,-1,1),c(e,1,1),c(e,1,-1),k2,g);lam(c(-1,e,-1),c(1,e,-1),c(1,e,1),c(-1,e,1),k2,g)}};
 // Tira gruesa que pasa por una lista de puntos [x,y,z,grosor]
 const tira=(L,k,g=G1)=>{const A=L.map(([x,y,z,q])=>[[x,y-q,z],[x-q*.7,y,z+q*.7],[x,y+q,z],[x+q*.7,y,z-q*.7]]);for(let i=0;i+1<A.length;i++)for(let j=0;j<4;j++)lam(A[i][j],A[i+1][j],A[i+1][(j+1)%4],A[i][(j+1)%4],k,g)};
 const domo=(q,al,n=5)=>Array.from({length:n},(_,i)=>{const a=i/(n-.35)*Math.PI/2;return[al*Math.sin(a),q*Math.cos(a)]});
 const conjunto=f=>{const a=V.length/15;f();ROPA.push([a,V.length/15-a])};
 // Restaurantes y cafeterías: gorro de chef, pañuelo y delantal
 conjunto(()=>{const R=col('#c4331d'),V1=col('#1f5a45');gorro([[-4,60],[26,58]],()=>R);gorro([[26,57],[40,62],[66,80,2],[92,82,3],[110,62,3],[117,26,3]],(i,j)=>i<1?GR:BL,16,.055);
  tela(1.15,1.75,0,1,1.17,R);tira([[430,424,6,9],[424,446,14,7],[420,462,20,2]],R);tira([[430,424,-6,9],[430,446,-13,7],[432,460,-18,2]],R);
  tela(1.9,4.9,.3,1,1.1,V1);tela(4.55,4.9,0,.3,1.1,V1);tela(1.9,2.15,0,.3,1.1,V1);tela(3,4.2,.42,.68,1.14,BL)});
 // Peluquerías y barberías: jopo con peineta, bigote y capa con los colores del poste
 conjunto(()=>{const O=col('#c9502a'),R=col('#e0304a'),A=col('#2f62d9');const j=(i,l)=>l%2?O:O.map(v=>v*.6);
  gorro([[-2,56,2],[22,64,-6],[46,66,-16],[70,58,-28],[86,38,-40],[90,14,-52]],j,14,.085);
  const pz=66;caja3([414,240,pz],[70,12,6],BL,GR,G0);for(let i=0;i<9;i++)caja3([383+i*7.7,253,pz],[4,18,5],BL,GR,G0);
  for(const s of[1,-1])tira([[288,350,0,6],[293,349,s*15,8.5],[303,346,s*29,7],[309,336,s*40,4.5],[304,326,s*45,2.5],[298,328,s*44,1]],O);
  tela(1.1,1.5,0,1,1.2,BL);for(let i=0;i<9;i++)tela(1.5+i*.42,1.92+i*.42,0,.9,1.11+i*.004,[BL,R,BL,A][i%4])});
 // Talleres y construcción: casco con linterna y chaleco reflectante
 conjunto(()=>{const N=col('#ff6a13'),L=col('#e9ff3d');const D=domo(65,90);gorro([[-6,66],...D],()=>AM,14);ala(a=>62,a=>74+22*Math.max(0,-Math.cos(a)),0,Math.PI*2,-4,-8,AM,18);
  for(let i=0;i<8;i++){const f=i=>{const a=.1+i/8*(Math.PI-.2);return[-Math.cos(a)*67,Math.sin(a)*93]},[a,b]=f(i),[c,d]=f(i+1);for(const s of[1,-1])lam(g3(b,a,s*9),g3(d,c,s*9),g3(d-9,c*.9,s*9),g3(b-9,a*.9,s*9),AM.map(v=>v*.85),G0);lam(g3(b,a,9),g3(d,c,9),g3(d,c,-9),g3(b,a,-9),col('#ffd95c'),G0)}
  {const c=g3(24,-70,0);caja3(c,[16,26,30],NEGRO,NEGRO,G0);caja3([c[0]-9,c[1],0],[4,18,21],BL,BL,G0)}
  tela(1.15,5.1,0,1,1.11,N);for(const s of[1.5,3.1,4.55])tela(s,s+.32,0,1,1.135,L);tela(1.5,4.8,.42,.52,1.135,L)});
 // Profesionales: sombrero, anteojos, camisa con corbata y chaleco
 conjunto(()=>{const A=col('#232c66'),C=col('#7fb0ff'),R=col('#e23d5b');gorro([[-2,60],[18,60],[60,55],[76,46],[70,18]],i=>i<1?R:A,14);ala(a=>58,a=>94-10*Math.max(0,Math.cos(a)),0,Math.PI*2,-2,2,A,18,.94);
  for(const s of[1,-1]){const o=(k,z)=>Array.from({length:8},(_,i)=>{const a=(i+.5)/8*Math.PI*2,x=363+k*Math.cos(a);return[x,325+k*Math.sin(a),s*(z+(x-364)*.16)]}),a=o(27,63),b=o(35,63),c=o(35,58);for(let i=0;i<8;i++){const j=(i+1)%8;lam(a[i],a[j],b[j],b[i],AM);lam(b[i],b[j],c[j],c[i],AM)}tira([[336,309,s*58,3.5],[326,292,s*30,3.5],[322,287,0,3.5]],AM);tira([[397,322,s*67,3],[428,322,s*62,2]],AM)}
  tela(1.1,1.7,0,1,1.2,BL);tela(1.7,4.9,0,1,1.09,A);for(const s of[1,-1])lam([438,414,0],[448,398,s*46],[430,420,s*34],[424,436,s*12],BL);
  tira([[428,426,0,4],[424,436,0,10],[422,444,0,5],[418,478,0,13],[416,496,0,1]],R)});
 // Tiendas y emprendimientos: jockey, delantal y una bolsa de compras al lomo
 conjunto(()=>{const M=col('#8e3bd6'),R=col('#ff5c9a');gorro([[-4,63],...domo(63,86)],(i,j)=>j>4&&j<7&&i>0&&i<3?BL:M,12);ala(a=>60,a=>62+48*Math.pow(Math.max(0,-Math.cos(a)),.7),Math.PI*.58,Math.PI*1.42,0,-10,R,10);{const c=g3(88,0,0);caja3(c,[12,8,12],R,R,G0)}
  tela(1.2,4.4,.3,1,1.1,R);tela(4.1,4.4,0,.3,1.1,R);tela(1.2,1.45,0,.3,1.1,R);tela(2.6,3.7,.42,.66,1.14,BL);
  caja3([535,218,0],[74,82,54],BL,GR);caja3([535,222,0],[34,26,58],M);for(const s of[1,-1])tira([[518,178,s*20,3.5],[522,156,s*20,3.5],[548,156,s*20,3.5],[552,178,s*20,3.5]],M);tela(3.6,4,0,1,1.12,M)});
 // Negocios que recién parten: gorro con hélice y un cohete al lomo
 conjunto(()=>{const C=[ROSA,CELESTE,AM,BL],D=[[-4,62],...domo(62,82)];gorro(D,(i,j)=>i?C[(j>>1)%4]:BL,16);{const c=g3(90,0,0);tira([[...g3(78,0,0),4],[...g3(100,0,0),4]],BL,G0);
   for(const s of[1,-1])cara(...[[4,0],[14,-14],[58,-12],[58,8]].map(([x,z])=>marca([400+s*x-23,287-101-(z<0?3:-3)*s,s*z],.4,0)),s>0?ROSA:CELESTE)}
  const X=538,ej=(y,q,k,k1)=>Array.from({length:8},(_,i)=>{const a=i/8*Math.PI*2;return[X+q*Math.cos(a)+(250-y)*.32,y,q*Math.sin(a)]}),S=[[262,15],[250,24],[214,28],[182,23],[158,11],[146,1]].map(([y,q])=>ej(y,q));for(let i=0;i<5;i++)for(let j=0;j<8;j++)lam(S[i][j],S[i+1][j],S[i+1][(j+1)%8],S[i][(j+1)%8],i>2?ROSA:i===0?GR:BL);
  for(let i=0;i<4;i++){const a=i*Math.PI/2+.78,c=Math.cos(a),s=Math.sin(a),p=(q,y)=>[X+q*c+(250-y)*.32,y,q*s];lam(p(20,226),p(48,262),p(44,278),p(16,258),ROSA)}
  for(const s of[1,-1])caja3([X+18,206,s*26],[16,16,8],CELESTE);tela(2.6,3,0,1,1.1,ROSA);tela(4,4.4,0,1,1.1,ROSA)});}
 const ropa={n:-1,z:0},viste3=d=>{const q=casa===1?rubroActivo:-1;if(quieto){ropa.n=q;ropa.z=q<0?0:1;return}if(ropa.n!==q){ropa.z-=d*6;if(ropa.z<=0){ropa.z=0;ropa.n=q}}else if(q>=0)ropa.z=Math.min(1,ropa.z+d*1.7)};
 // Dibujo
 let ur,ue,uo,uL,um,uT,uH,uQ,uK,uZ,uD,uF,uX,uY,uO,uJ;
 const monta=()=>{const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},pr=gl.createProgram();
 gl.attachShader(pr,sh(gl.VERTEX_SHADER,`attribute vec3 p,n,c,u;attribute float o;attribute vec2 g;uniform mat3 A,B;uniform vec3 L[4],m;uniform vec4 T,Q;uniform vec4 K;uniform vec3 Z;uniform vec4 D;uniform float F;uniform vec2 J;varying float I;uniform vec4 r;uniform vec3 e;varying vec3 N,C,U,W;vec3 G(vec3 v){v=vec3(v.x*r.x+v.z*r.y,v.y,v.z*r.x-v.x*r.y);return vec3(v.x,v.y*r.z-v.z*r.w,v.z*r.z+v.y*r.w);}void main(){vec3 a=p,s=n;I=step(.5,abs(o));if(abs(o)>1.5)a.y=mix(a.y,.3433+(a.y-.3433)*.16,T.x);
if(g.x>.1&&g.x<.5){if(g.x>.35){float c=cos(J.y),d=sin(J.y);a.x+=.753;a.xz=vec2(a.x*c-a.z*d,a.x*d+a.z*c);a.x-=.753;}vec3 v=g.x>.25&&g.x<.35?vec3(-.05,.2,0.):vec3(-.6,.6,0.);a=v+(a-v)*J.x;if(g.x<.25||g.x>.35)a.y+=.9*max(0.,1.-J.x);}
if(g.x>8.5){a.y+=g.y*(.35+.75*K.y);a*=Q.w;float c=cos(K.x),d=sin(K.x);a.yz=mat2(.8,.6,-.6,.8)*a.yz;a.xz=vec2(a.x*c-a.z*d,a.x*d+a.z*c);a+=Q.xyz;}
else if(g.x>7.5){a+=mix(vec3(-1.03,.075,0.),Z,g.y);}
else if(g.x>6.5){float c=cos(K.z),d=sin(K.z);vec2 e=vec2(-.633,.0333);a.xy=e+mat2(c,d,-d,c)*(a.xy-e);s.xy=mat2(c,d,-d,c)*s.xy;}
else if(g.x>5.5){float c=cos(T.w),d=sin(T.w);a.x+=.6267;a.xz=vec2(a.x*c-a.z*d,a.x*d+a.z*c);a.x-=.6267;a.y+=.05*sin(T.w*2.+a.x*6.);}
else if(g.x>4.5){float w=max(0.,(g.y-.4)/.6),r=T.z*w,c=cos(r),d=sin(r);vec2 e=vec2(.947,-.687);a.xy=e+mat2(c,d,-d,c)*(a.xy-e);r=T.y*g.y;c=cos(r);d=sin(r);a.x-=1.;a.xz=vec2(a.x*c-a.z*d,a.x*d+a.z*c);a.x+=1.;s.xz=vec2(s.x*c-s.z*d,s.x*d+s.z*c);}
else if(g.x>.5)a+=L[int(g.x-.5)]*g.y;
vec3 h=vec3(-.84,.34667,.29333*sign(o));if(o>.5){a=h+A*(a-h);s=A*n;}else if(o<-.5){a=h+B*(a-h);s=B*n;}if(g.x<.5||g.x>4.5)a+=m;else a+=m*(1.-g.y);vec3 q=G(a);N=G(s);float R=cos(e.z),S=sin(e.z);q.y+=.95;q.xy=vec2(q.x*R-q.y*S,q.x*S+q.y*R);q.y-=.95;q.x+=K.w;if(g.x>9.5){float f=fract(F+g.y),w=.17*(.6+.7*f)*sin(3.1416*f)*D.w,z=.25*sin(f*7.);q=D.xyz+vec3(p.x*cos(z)-p.y*sin(z),p.x*sin(z)+p.y*cos(z),0.)*w+vec3(-.12-.32*f+.06*sin(f*9.),.62*f,.2);N=vec3(0.,.5,1.);}C=c;U=u;W=q;float d=7.-q.z;gl_Position=vec4(q.x*e.x,q.y*e.y,(d-4.5)/5.*2.*d-d,d);}`));
 gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`precision highp float;varying vec3 N,C,U,W;varying float I;uniform sampler2D t;uniform vec2 H;uniform vec3 X,Y;uniform float O;
float azar(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*437.58);}
void main(){if(H.x>0.){vec2 r=vec2(1.,1.732),f=gl_FragCoord.xy/H.y,a=mod(f,r)-r*.5,b=mod(f-r*.5,r)-r*.5,c=dot(a,a)<dot(b,b)?a:b;if(azar(mod(floor((f-c)*2.+.5),97.))<H.x*1.5-.5*I)discard;}vec3 v=normalize(vec3(0,0,7)-W),n=normalize(N);if(dot(n,v)<0.)n=-n;vec3 c=mix(texture2D(t,U.xy).rgb,C,U.z);if(O>0.){float a=clamp((c.r-.075)/.925,0.,1.),b=clamp((c.g-.088-a*.065)/.845,0.,1.);c=vec3(.075,.088,.135)*max(0.,1.-a-b)+a*X+b*Y;}float k=max(dot(n,normalize(vec3(-.45,.75,.65))),0.),b=max(dot(n,normalize(vec3(.9,.15,.1))),0.);float o=step(max(c.r,max(c.g,c.b)),.3);vec3 l=c*(.58+.52*k+.12*b);l+=o*vec3(.13,.155,.23)*(k*k+.55*b);
if(O>0.){float q=1.-max(dot(n,v),0.),z=q*q*q;l=mix(l,c.r>c.b?Y*.85:X*.85,.42*z*step(.3,max(c.r,max(c.g,c.b))));l+=mix(X,Y,step(0.,n.x))*z*o*.75;l+=vec3(1.)*(.3*pow(max(dot(n,normalize(normalize(vec3(-.35,.8,.75))+v)),0.),22.)+.16*pow(max(dot(n,normalize(normalize(vec3(.95,.3,.35))+v)),0.),14.));}
gl_FragColor=vec4(l,1);}`));
 gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){console.warn(gl.getProgramInfoLog(pr));return}gl.useProgram(pr);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(V),gl.STATIC_DRAW);
 'pncuog'.split('').forEach((a,i)=>{const l=gl.getAttribLocation(pr,a);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,[3,3,3,3,1,2][i],gl.FLOAT,false,60,[0,12,24,36,48,52][i])});
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,tx);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 const an=gl.getExtension('EXT_texture_filter_anisotropic');if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,8);
 gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);
 ur=gl.getUniformLocation(pr,'r');ue=gl.getUniformLocation(pr,'e');uo=['A','B'].map(n=>gl.getUniformLocation(pr,n));[uL,um,uT,uH,uQ,uK,uZ,uD,uF,uX,uY,uO,uJ]=['L','m','T','H','Q','K','Z','D','F','X','Y','O','J'].map(n=>gl.getUniformLocation(pr,n));return 1};
 if(!monta())return;
 cv.addEventListener('webglcontextlost',e=>e.preventDefault());cv.addEventListener('webglcontextrestored',()=>{monta();sigue()});
 const VUELTA=16; // segundos que tarda en dar una vuelta completa
 let giro=.62,inc=.16,vel=1,mano=null,raton=null,visto=-1e9,ve=true,antes=0,pide=0;
 // Reacciones: cambia estos números a gusto
 const VUELTAS=2;       // vueltas seguidas que hay que darle para que se maree
 const MAREO=4500;      // milisegundos que dura mareado
 const TOQUES=5;        // toques seguidos para que se vuelva invisible
 const INVISIBLE=3500;  // milisegundos que se queda invisible
 const SUENO=30;       // segundos sin que nadie haga nada para que se duerma
 // El camaleón se muda a la guarida que esté a la vista y toma los colores del rubro elegido
 const guaridas=[...document.querySelectorAll('.guarida')],rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);let casa=0,piel1=[...ROSA],piel2=[...CELESTE];
 const mudanza=d=>{let m=casa,v=0;guaridas.forEach((g,i)=>{const q=g.getBoundingClientRect(),w=Math.min(q.bottom,innerHeight)-Math.max(q.top,0)+(i===casa?20:0);if(w>v){v=w;m=i}});if(m!==casa){if(m===2)dudas.ini=performance.now();casa=m;guaridas[m].append(cv)}
  const p=casa===1&&rubroActivo>=0?PALETAS[rubroActivo]:casa===2&&dudas.abierta>=0?PALETAS[(dudas.abierta+5)%6]:casa===3?[0,0,...COLPLAN[$('plan').selectedIndex]]:PALETAS[5],k=quieto?1:1-Math.exp(-d*4);[[piel1,rgb(p[2])],[piel2,rgb(p[3])]].forEach(([a,b])=>a.forEach((_,i)=>a[i]+=(b[i]-a[i])*k));
  const c=document.activeElement;if(casa===3&&c&&$('f').contains(c)){const q=c.getBoundingClientRect();raton=[q.left+Math.min(q.width-20,16+(c.value||'').length*9),q.top+q.height/2];visto=performance.now()}
  // En las preguntas mira la que abrieron y mueve la boca como si la respondiera
  const ha=casa===2&&dudas.abierta>=0&&performance.now()<dudas.fin;if(ha){const q=dudas.lista[dudas.abierta].getBoundingClientRect();raton=performance.now()-dudas.ini<1100||!idea.ojo?[q.left+q.width*.3,q.top+q.height*.6]:idea.ojo;visto=performance.now()}
  if(casa===3&&pedido.bocado){raton=pedido.bocado;visto=performance.now()}
  const come=casa!==3||quieto?0:performance.now()<pedido.abre?.52:performance.now()<pedido.mastica?.2*Math.abs(Math.sin(reloj*11)):0;
  habla+=((come||ha&&!quieto?come||.1+.24*Math.abs(Math.sin(reloj*7.3)*Math.sin(reloj*3.1+1)):0)-habla)*Math.min(1,d*(come>.5?26:16))};
 let habla=0;
 // Gestos del cuerpo según la pregunta: ladeo de cabeza, salto y tamaño
 let ladeo=0,salto=0,talla=1;const idea={ojo:null,x:0,y:0,a:0,n:-1};
 const gestos=(d,t,R,libre)=>{const n=casa===2&&dudas.abierta>=0&&libre?dudas.abierta:-1,u=quieto?2.6:(t-dudas.ini)/1000,k=quieto?1:1-Math.exp(-d*7),v=quieto?0:1;
  ladeo+=((n===0?.13*Math.sin(u*2.2):n===8?.05*Math.sin(u*9)*(u%3<1?1:0):n===4?.05*Math.sin(u*Math.PI*2):0)*v-ladeo)*k;
  pedido.boca=casa===3&&libre?enPantalla([-1.3,.12,0],R):null;const br=casa===3&&t<pedido.brinca;
  salto+=((br?.16*Math.abs(Math.sin((pedido.brinca-t)/1300*Math.PI*3)):n===9?.09*Math.max(0,Math.sin(u*5.2)):n===2&&u%5.6>3.4&&u%5.6<4.4?.14*Math.abs(Math.sin((u%5.6-3.4)*6.28)):0)*v-salto)*Math.min(1,k*2);
  talla+=((n===5&&!quieto?.74+.26*Math.min(1,(u%6)/2.6):casa===1?[.8,.8,.8,.8,.73,.7][rubroActivo]||.8:1)-talla)*k;
  if(n===7&&!quieto&&u<1.8)giro+=d*Math.PI*2/1.8;
  const L=$('ideas'),G=L.getBoundingClientRect();idea.a+=((n>=0?1:0)-idea.a)*k;
  if(casa!==2||idea.a<.01){if(idea.n!==-1){idea.n=-1;L.width=L.width}idea.ojo=null;return}
  if(n>=0)idea.n=n;const[hx,hy,px]=enPantalla([-.62,.86,0],R),techo=Math.max(0,document.querySelector('header').getBoundingClientRect().bottom-G.top),lado=hy-G.top-techo<100,S=lado?Math.min(G.height*.72,G.width*.3):Math.max(80,Math.min(hy-G.top-techo-6,G.width*.5)),x=lado?G.width/2+px*1.5+S*.5:hx-G.left,y=lado?G.height*.46:hy-G.top-S*.52,q=quieto||!idea.x||idea.l!==lado?1:1-Math.exp(-d*5);
  idea.l=lado;idea.x+=(Math.max(S*.6,Math.min(G.width-S*.6,x))-idea.x)*q;idea.y+=(y-idea.y)*q;
  const c=enPantalla([-.75,.3,0],R);idea.ojo=[G.left+idea.x+(idea.n===4?S*.5*Math.sin(u*6.28):0),G.top+idea.y+(idea.n===4?-S*.5*Math.cos(u*6.28):0)];
  dibujaIdea(L,G,idea.n<0?0:idea.n,u,idea.x,idea.y,S/2,idea.a,[(c[0]-G.left-idea.x)/S*2,(c[1]-G.top-idea.y)/S*2,px*.95/S*2,lado])};
 let sueno=0,actividad=0,reloj=0,paso=0,andar=0,cierra=0,parpadeo=2,apretado=false,cerrado=-1e9,movido=0,giros=0,mareo=0,finMareo=0,rueda=0,toques=[],oculto=-1e9,nada=0,suelto=-1e9;
 const ATENTO=4000; // milisegundos que sigue mirando después del último movimiento del mouse
 const TOPE=.8,mira=[[0,0],[0,0]];
 // Cuánto debe girar cada ojo para apuntar a un punto
 const apunta=(s,[tx,ty,tz])=>{const c=Math.cos(giro),n=Math.sin(giro),ci=Math.cos(inc),si=Math.sin(inc),px=-.84,py=.34667,pz=.38*s;
  let x=px*c+pz*n,z=pz*c-px*n,y=py*ci-z*si;z=z*ci+py*si;
  const dx=tx-x,dy=ty-y,dz=tz-z,my=dy*ci+dz*si,mz=dz*ci-dy*si,vx=dx*c-mz*n,vz=(mz*c+dx*n)*s,l=Math.hypot(vx,my)||1,a=TOPE*Math.tanh(Math.atan2(l,vz)/TOPE);
  return[-s*my/l*a,s*vx/l*a]};
 const enMundo=([a,b,e])=>{const c=Math.cos(giro),n=Math.sin(giro),ci=Math.cos(inc),si=Math.sin(inc),z=e*c-a*n;return[a*c+e*n,b*ci-z*si,z*ci+b*si]};
 // La libélula vuela por toda la pantalla (dibujada aparte, en #libelula). Cuando pasa cerca del camaleón,
 // él se acomoda, abre la boca, lanza la lengua y se la come.
 const HAMBRE=[9,16];  // segundos entre una libélula y otra (mínimo y máximo)
 const PASEO=[6,11];   // segundos que pasea antes de acercarse al camaleón
 const CERCA=190;      // a cuántos píxeles de su boca empieza la caza
 const BASE=[-1.03,.075,0],FRENTE=[-1.98,-.02,0],azar=(a,b)=>a+Math.random()*(b-a);
 let espera=2,caza=-1,lejos=0,boca=0,tam=0,bicho=[-4,2,0],punta=[...BASE],vaiven=[0,0];
 const lib=document.createElement('canvas'),lx=lib.getContext('2d');lib.id='libelula';lib.setAttribute('aria-hidden','true');lib.hidden=true;document.body.append(lib);
 const ins={modo:0,x:0,y:0,vx:0,vy:0,ang:0,mx:0,my:0,t:0,fin:0,s:.33}; // modo 0 no está, 1 pasea, 2 se acerca, 3 la dibuja el camaleón
 const mezcla=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),va=(a,b)=>{const t=Math.max(0,Math.min(1,(caza-a)/(b-a)));return t*t*(3-2*t)};
 // De la figura 3D a la pantalla
 const enPantalla=(p,R)=>{const w=enMundo([p[0]+vaiven[0],p[1]+vaiven[1],p[2]]),f=Math.min(4.35*R.width/R.height,6.1)*(1-.19*lejos)*talla,e=7-w[2];
  return[R.left+R.width/2*(1+(w[0]+.5*lejos)*f*R.height/R.width/e),R.top+R.height/2*(1-w[1]*f/e),f/e*R.height/2]};
 const sueltaA=(x,y)=>{ins.x=x;ins.y=y;ins.modo=1;ins.t=0;ins.fin=azar(...PASEO);rumbo()};
 const rumbo=()=>{ins.mx=azar(.08,.92)*innerWidth;ins.my=azar(.14,.86)*innerHeight};
 const pintaInsecto=S=>{const k=Math.min(devicePixelRatio||1,2),L=Math.ceil(S*2.3/24)*24;if(lib.width!==(L*k|0)){lib.width=lib.height=L*k;lib.style.width=lib.style.height=L+'px'}
  lx.setTransform(k,0,0,k,0,0);lx.clearRect(0,0,L,L);const c=Math.cos(ins.ang),n=Math.sin(ins.ang),ci=Math.cos(.16),si=Math.sin(.16),al=.35+.75*Math.sin(reloj*38),T=[];
  for(let i=INSECTO*15;i<ZETAS*15;i+=45){const P=[0,15,30].map(o=>{let x=V[i+o],y=V[i+o+1]+V[i+o+14]*al,z=V[i+o+2];[y,z]=[.8*y-.6*z,.6*y+.8*z];[x,z]=[x*c-z*n,x*n+z*c];return[x,y*ci-z*si,z*ci+y*si]}),a=P[1].map((v,q)=>v-P[0][q]),b=P[2].map((v,q)=>v-P[0][q]);
   let N=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];const l=(Math.hypot(...N)||1)*(N[2]<0?-1:1);N=N.map(v=>v/l);
   const luz=.58+.52*Math.max(0,(-.45*N[0]+.75*N[1]+.65*N[2])/1.09)+.12*Math.max(0,.98*N[0]+.16*N[1]+.11*N[2]);T.push([P[0][2]+P[1][2]+P[2][2],P,[6,7,8].map(q=>Math.min(255,V[i+q]*luz*255|0))])}
  T.sort((a,b)=>a[0]-b[0]);lx.lineWidth=.6;lx.lineJoin='round';
  for(const[,P,q]of T){lx.beginPath();P.forEach(([x,y])=>lx.lineTo(L/2+x*S,L/2-y*S));lx.closePath();lx.fillStyle=lx.strokeStyle='rgb('+q+')';lx.fill();lx.stroke()}
  lib.style.transform='translate('+(ins.x-L/2)+'px,'+(ins.y-L/2)+'px) rotate('+Math.max(-.35,Math.min(.35,ins.vy/700*(Math.cos(ins.ang)<0?-1:1)))+'rad)'};
 const cazar=(d,libre,R,dormido)=>{
  const quietud=()=>{lejos+=(.55*sueno-lejos)*Math.min(1,d*2.5);boca+=(0-boca)*Math.min(1,d*10);tam=0;punta=[...BASE]};
  if(ins.modo===0&&caza<0){quietud();if(!dormido&&(espera-=d)<=0){const l=Math.random()<.5;sueltaA(l?-90:innerWidth+90,azar(.15,.7)*innerHeight);ins.vx=l?200:-200;ins.vy=0;ins.ang=l?-.27:Math.PI+.27}return}
  // Lugar frente a la boca donde la libélula se queda flotando
  const n=1-va(3.3,3.5),flota=[FRENTE[0]+n*.07*Math.sin(reloj*3.1),FRENTE[1]+n*(.1+.06*Math.sin(reloj*4.3)),n*.1*Math.sin(reloj*2.3)];
  if(ins.modo===1||ins.modo===2){
   const[hx,hy,px]=enPantalla(flota,R),dist=Math.hypot(hx-ins.x,hy-ins.y),visible=hx>20&&hx<innerWidth-20&&hy>70&&hy<innerHeight-30&&R.bottom<innerHeight+R.height*.45;
   ins.t+=d;let mx=ins.mx,my=ins.my,tope=300;
   if(ins.modo===1){quietud();
    const seVa=dormido||(ins.t>9&&!visible);
    if(seVa){mx=ins.x<innerWidth/2?-200:innerWidth+200;my=ins.y-60;if(ins.x<-110||ins.x>innerWidth+110){ins.modo=0;lib.hidden=true;espera=azar(...HAMBRE);return}}
    else if(visible&&libre&&ins.t>ins.fin){mx=hx;my=hy}
    else if(Math.hypot(mx-ins.x,my-ins.y)<50)rumbo();
    if(!seVa&&visible&&libre&&ins.t>2.5&&dist<Math.min(CERCA,innerWidth*.26)){ins.modo=2;caza=0}
   }else{ // el camaleón ya la vio
    if(!libre||!visible){caza=-1;sueltaA(ins.x,ins.y);ins.vx=(ins.x<innerWidth/2?1:-1)*420;ins.vy=-260;return}
    lejos+=(1-lejos)*Math.min(1,d*2.8);mx=hx;my=hy;
    if(dist<7&&lejos>.97&&ins.s>.46){ins.modo=3;lib.hidden=true;caza=2.7}
   }
   if(ins.modo<3){const D=Math.hypot(mx-ins.x,my-ins.y)||1,v=Math.min(tope,D*2.6),a=Math.min(1,d*(ins.modo===2?7:2.4));
    ins.vx+=((mx-ins.x)/D*v-ins.vx)*a;ins.vy+=((my-ins.y)/D*v-ins.vy)*a;
    const o=ins.modo===1?1:Math.min(1,dist/150);ins.x+=(ins.vx+o*50*Math.cos(reloj*2.7))*d;ins.y+=(ins.vy+o*90*Math.sin(reloj*3.9))*d;
    const der=ins.modo===2&&dist<120||ins.vx>0,meta=der?(ins.modo===2?.45+.25*Math.sin(reloj*1.7)-giro%(Math.PI*2):-.27):Math.PI+.27;ins.ang+=(((meta-ins.ang)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI)*Math.min(1,d*7);
    lib.hidden=false;ins.s+=((ins.modo===2?.47:.33)-ins.s)*Math.min(1,d*3);pintaInsecto(px*ins.s);return}
  }
  // Ya está frente a la boca: la lengua, la mordida y a masticar
  if(ins.modo===3&&!libre&&caza<3.5){const[x,y]=enPantalla(bicho,R);caza=-1;sueltaA(x,y);ins.vx=-420;ins.vy=-260;return}
  caza+=d;lejos+=((caza<5.2?1:0)-lejos)*Math.min(1,d*2.5);
  const sale=va(3.55,3.68),vuelve=va(3.8,4.15);
  punta=mezcla(mezcla(BASE,flota,sale),BASE,vuelve);bicho=vuelve>0?[...punta]:flota;tam=vuelve>=1?0:.47*(1-.9*vuelve*vuelve);
  boca=caza<4.35?.5*va(3.1,3.45)*(1-va(4.12,4.3)):caza<5.8?.13*Math.abs(Math.sin((caza-4.35)*6.5)):0;
  if(vuelve>=1)ins.modo=0;
  if(caza>6){caza=-1;espera=azar(...HAMBRE)}};
 const matriz=([x,y])=>{const a=Math.hypot(x,y);if(a<1e-4)return[1,0,0,0,1,0,0,0,1];x/=a;y/=a;const c=Math.cos(a),s=Math.sin(a),t=1-c;return[c+x*x*t,x*y*t,-y*s,x*y*t,c+y*y*t,x*s,y*s,-x*s,c]};
 const pinta=()=>{const w=cv.clientWidth,h=cv.clientHeight,k=Math.min(devicePixelRatio||1,2);if(!w||gl.isContextLost())return;if(cv.width!==(w*k|0)||cv.height!==(h*k|0)){cv.width=w*k;cv.height=h*k}
  gl.viewport(0,0,cv.width,cv.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);const f=Math.min(4.35*w/h,6.1)*(1-.19*lejos)*talla;uo.forEach((u,i)=>gl.uniformMatrix3fv(u,false,matriz(mira[i])));gl.uniform4f(ur,Math.cos(giro),Math.sin(giro),Math.cos(inc),Math.sin(inc));gl.uniform3f(ue,f*h/w,f,mareo*.1*Math.sin(reloj*4.2)+ladeo);
  const vivo=quieto?0:1,sube=[0,Math.PI,Math.PI,0].flatMap(q=>[-andar*.17*Math.sin(paso+q),andar*.15*Math.max(0,Math.cos(paso+q)),0]);
  gl.uniform3fv(uL,sube);vaiven=[vivo*(1-sueno)*.035*Math.sin(reloj*1.4),salto+vivo*((1-sueno)*.012*Math.sin(reloj*2.1)+andar*.018*Math.sin(paso*2))+sueno*(.022*Math.sin(reloj*1.5)-.15)];gl.uniform3f(um,...vaiven,mareo*.05*Math.sin(reloj*3.1));
  gl.uniform4f(uT,cierra,vivo*((1-.85*sueno)*.42*Math.sin(reloj*1.5)+mareo*.3*Math.sin(reloj*6)),vivo*(1-sueno)*.3*Math.sin(reloj*.9)-sueno*.45,rueda);gl.uniform2f(uH,nada,9*k);
  gl.uniform4f(uQ,...bicho,tam);gl.uniform4f(uK,.45+.25*Math.sin(reloj*1.7),Math.sin(reloj*38),Math.max(boca,habla),.5*lejos);gl.uniform3f(uZ,...punta);
  gl.uniform3f(uX,...piel1);gl.uniform3f(uY,...piel2);gl.uniform1f(uO,1);gl.drawArrays(gl.TRIANGLES,0,FIGURA);gl.uniform1f(uO,0);if(mareo>.02)gl.drawArrays(gl.TRIANGLES,FIGURA,CAZA-FIGURA);
  if(ropa.n>=0&&ropa.z>0){const z=ropa.z,q=quieto?1:1+2.2*Math.pow(z-1,3)+1.2*Math.pow(z-1,2);gl.uniform2f(uJ,Math.max(0,q),quieto?.5:reloj*9);gl.drawArrays(gl.TRIANGLES,...ROPA[ropa.n])}
  if(tam>0)gl.drawArrays(gl.TRIANGLES,CAZA,ZETAS-CAZA);
  if(sueno>.05){const o=enMundo([-1.2,.42,0]);gl.uniform4f(uD,o[0]+.5*lejos,o[1],o[2],sueno);gl.uniform1f(uF,reloj*.28);gl.drawArrays(gl.TRIANGLES,ZETAS,FINZ-ZETAS)}};
 const cuadro=t=>{pide=0;const d=antes?Math.min(t-antes,50)/1000:0;antes=t;
  const fuera=!$('intro')&&!$('escamas'),R=cv.getBoundingClientRect(),dormido=!quieto&&fuera&&caza<0&&mareo===0&&t-oculto>INVISIBLE+1500&&t-actividad>SUENO*1000,mareado=mareo>0&&t<finMareo,escondido=t-oculto<INVISIBLE,atento=raton&&fuera&&!mareado&&!escondido&&t-visto<ATENTO,f=Math.min(4.35*R.width/R.height,6.1);
  const antesG=giro;reloj+=d;mudanza(d);viste3(d);
  if(!quieto)cazar(d,!dormido&&fuera&&!mano&&!mareado&&!escondido&&nada<.05&&t-suelto>1200&&t-cerrado>900&&!(casa===2&&dudas.abierta>=0&&t-dudas.ini<7000),R,dormido);
  if(!fuera)actividad=t;sueno+=((dormido?1:0)-sueno)*(1-Math.exp(-d*(dormido?1.3:5)));if(!dormido&&sueno<.01)sueno=0;
  const caza1=caza>=0;
  if(!mano&&!quieto&&fuera&&nada<.05){inc+=(.16-inc)*Math.min(1,d*1.5);
   if(caza1||dormido){const v=Math.PI*2,dif=((.72-giro)%v+v*1.5)%v-Math.PI;giro+=dif*(1-Math.exp(-d*(dormido?1.4:2.6)));vel=0}
   else if(mareado){ // tambalea de cara a la persona
    const v=Math.PI*2,q=1+.35*Math.sin(reloj*1.7),dif=((q-giro)%v+v*1.5)%v-Math.PI;giro+=dif*(1-Math.exp(-d*2.2));vel=0}
   else if(atento&&t-suelto>1200){ // se acomoda para que se le vean los ojos y mira hacia el lado del mouse
    const lado=Math.max(-1,Math.min(1,(raton[0]-R.left-R.width/2)/(R.width*.7))),q=1.57+lado*.95,v=Math.PI*2,dif=((q-giro)%v+v*1.5)%v-Math.PI;giro+=dif*(1-Math.exp(-d*2.6));vel=0}
   else{vel+=(1-vel)*Math.min(1,d*1.5);giro+=d*vel*Math.PI*2/VUELTA}}
  // Patas: camina mientras el cuerpo gira
  const rapido=d?Math.abs(giro-antesG)/d:0;andar+=((quieto||mano?0:mareado?.6:rapido>.12?1:0)-andar)*Math.min(1,d*4);paso+=d*(mareado?9:Math.min(9,4+rapido*3));
  // Mareo
  if(!mano)giros=Math.max(0,giros-d*.8);
  if(!quieto&&giros>VUELTAS*Math.PI*2&&!escondido){giros=0;finMareo=t+MAREO;mareo=Math.max(mareo,.01)}
  mareo+=((t<finMareo?1:0)-mareo)*Math.min(1,d*3);if(mareo<.005&&t>finMareo)mareo=0;rueda+=d*4;
  // Ojos: se cierran al tocarlo y a veces parpadea
  parpadeo-=d;if(parpadeo<-.13)parpadeo=2.5+Math.random()*4;
  const cerrar=apretado||dormido||t-cerrado<650||(parpadeo<0&&!quieto&&!mareado&&!(caza1&&caza<4.2))||(caza1&&caza>4.5&&caza<5.7);cierra+=((cerrar?1:0)-cierra)*(1-Math.exp(-d*(dormido?2.5:24)));
  // Invisible
  nada+=((escondido?1:-1)*d/1.1);nada=Math.max(0,Math.min(1,nada));
  const desde=(x,y)=>[(x-R.left-R.width/2)/(R.width/2)*4.6/(f*R.height/R.width)-.5*lejos,-(y-R.top-R.height/2)/(R.height/2)*4.6/f,2.4];
  mira.forEach((m,i)=>{const q=mareo>.1?[.62*mareo*Math.cos(reloj*7+i*2),.62*mareo*Math.sin(reloj*7+i*2)]:ins.modo===3&&caza<4.1?apunta(i?-1:1,enMundo(bicho)):ins.modo===2||ins.modo===1&&!atento&&!dormido?apunta(i?-1:1,desde(ins.x,ins.y)):atento?apunta(i?-1:1,desde(...raton)):[0,0],k=quieto?1:1-Math.exp(-d*9);m[0]+=(q[0]-m[0])*k;m[1]+=(q[1]-m[1])*k});
  gestos(d,t,R,fuera&&!dormido&&!mareado&&!escondido&&caza<0);
  if(ve)pinta();if(!quieto||ve&&(nada>0||escondido||apretado||cierra>.01||t-cerrado<700))sigue();else antes=0};
 const sigue=()=>{if(!pide)pide=requestAnimationFrame(cuadro)};
['pointermove','pointerdown'].forEach(n=>addEventListener(n,e=>{if(n==='pointermove'&&raton&&raton[0]===e.clientX&&raton[1]===e.clientY)return;raton=[e.clientX,e.clientY];visto=performance.now();if(ve)sigue()},{passive:true}));
 ['pointermove','pointerdown','keydown','wheel','scroll','touchstart'].forEach(n=>{let u='';addEventListener(n,e=>{const p=e.clientX+','+e.clientY;if(n==='pointermove'&&p===u)return;u=p;actividad=performance.now()},{passive:true})});
 // En el celular los ojos siguen el dedo también mientras se baja por la página
 addEventListener('touchmove',e=>{const q=e.touches[0];raton=[q.clientX,q.clientY];visto=actividad=performance.now()},{passive:true});
 // Al inclinar el teléfono el camaleón mira y se acomoda hacia ese lado; si lo agitan, se marea
 {let b=null,u=null,s=0;const inclina=e=>{if(e.gamma===null||e.beta===null)return;const g=(screen.orientation?.angle??window.orientation??0),v=g===90?[e.beta,-e.gamma]:g===270||g===-90?[-e.beta,e.gamma]:[e.gamma,e.beta];
   if(!b){b=[...v];u=[...v];inclinado?.();return}const m=Math.hypot(v[0]-u[0],v[1]-u[1]);if(m>60){b=[...v];u=[...v];return}if(m<.7)return;
   b=b.map((q,i)=>q+(v[i]-q)*.02);u=v;const t=performance.now();if(m>5&&!mano)giros+=m*.05;
   const R=cv.getBoundingClientRect(),l=q=>Math.max(-1,Math.min(1,q/18));raton=[R.left+R.width/2+l(v[0]-b[0])*innerWidth*.6,R.top+R.height*.45+l(v[1]-b[1])*innerHeight*.4];visto=actividad=t;sigue()};
  let inclinado;window.escuchaInclinacion=f=>{inclinado=f;b=null;removeEventListener('deviceorientation',inclina);addEventListener('deviceorientation',inclina)}}
 // ¿El punto está sobre el camaleón?
 const encima=e=>{const R=cv.getBoundingClientRect(),k=cv.width/R.width,p=new Uint8Array(4);pinta();gl.readPixels((e.clientX-R.left)*k,cv.height-(e.clientY-R.top)*k,1,1,gl.RGBA,gl.UNSIGNED_BYTE,p);return p[3]>0};
 const toca=()=>{const t=performance.now();if(t-oculto<INVISIBLE){if(t-oculto>1500)oculto=-1e9;return}cerrado=t;toques=toques.filter(q=>t-q<3000).concat(t);if(toques.length>=TOQUES){toques=[];oculto=t+250;finMareo=0}sigue()};
 cv.addEventListener('pointerdown',e=>{mano=[e.clientX,e.clientY];movido=0;apretado=encima(e);cv.setPointerCapture(e.pointerId);sigue()});
 cv.addEventListener('pointermove',e=>{if(!mano)return;const dx=e.clientX-mano[0],dy=e.clientY-mano[1];movido+=Math.hypot(dx,dy);mano=[e.clientX,e.clientY];if(movido<6)return;apretado=false;giro+=dx*.01;giros+=Math.abs(dx*.01);inc=Math.max(-.25,Math.min(.75,inc+dy*.006));vel=Math.max(-5,Math.min(5,dx*.8));sigue()});
 cv.addEventListener('pointerup',()=>{if(mano&&movido<6){if(apretado||nada>0)toca()}else suelto=performance.now();mano=null;apretado=false;sigue()});
 cv.addEventListener('pointercancel',()=>{mano=null;apretado=false;sigue()});
 cv.addEventListener('keydown',e=>{const s={ArrowLeft:-.25,ArrowRight:.25}[e.key];if(s){e.preventDefault();giro+=s;vel=0;sigue()}else if((e.key==='Enter'||e.key===' ')&&!e.repeat){e.preventDefault();toca()}});
 new IntersectionObserver(([e])=>{ve=e.isIntersecting;if(ve)sigue()}).observe(cv);
 if(quieto)addEventListener('scroll',sigue,{passive:true});
 addEventListener('resize',sigue);document.querySelector('.hero').classList.add('con3d');document.documentElement.classList.add('vivo');sigue()};
// Al volver desde un ejemplo no se repite la entrada
if(new URLSearchParams(location.search).get('plan')!==null||new URLSearchParams(location.search).get('de')!==null||location.hash==='#ejemplos')$('intro').remove();else if(!matchMedia('(prefers-reduced-motion:reduce)').matches)entrada();
$('intro')?.addEventListener('click',()=>$('intro').remove());
$('intro')?.addEventListener('animationend',e=>{if(e.target===$('intro'))$('intro').remove()});
document.querySelectorAll('[data-brand]').forEach(e=>e.textContent=MARCA);
$('desde').innerHTML=PLANES.map((p,i)=>`<a href="#plan-${i}"><b>${p.n}</b><span>desde<strong>${p.precio.split(' ')[0]}</strong></span></a>`).join('');
$('plans').innerHTML=PLANES.map((p,i)=>{const[d,,h]=p.precio.split(' ');return`<article class="plan" id="plan-${i}"><header><span class="tag">${p.tag}</span><h3>${p.n}</h3><p>${p.para}</p></header><div class="box"><span class="pay">Pago único, desde</span><div class="price">${d}</div><small>${h?`hasta ${h} ${MONEDA}, según lo que necesites`:MONEDA}</small></div><ul>${p.li.map(l=>`<li>${l}</li>`).join('')}</ul><footer><p class="no"><b>Se cotiza aparte:</b> ${p.no}</p><a class="btn" href="#pedir" data-p="${i}">Cotizar ${p.n}</a></footer></article>`}).join('');
if(BORRADOR)$('note').textContent='Borrador: precios y contenido de los planes por confirmar.';
$('plan').innerHTML=PLANES.map((p,i)=>`<option${i===1?' selected':''}>${p.n}</option>`).join('')+'<option>Solo un logo</option><option>Cambios o mantención</option>';
$('send').innerHTML=WHATSAPP?'<a class="btn wa" id="go" target="_blank" rel="noopener">Enviar por WhatsApp</a>':'<button class="btn" id="go" type="button">Copiar mensaje</button>';
const pr=()=>{const p=PLANES[$('plan').selectedIndex];return p&&p.precio?` (${p.precio} ${MONEDA})`:''};
const solo=()=>$('plan').selectedIndex===PLANES.length;
// Pedido de quien ya tiene su página: qué opción y qué situación eligió
const cuida={op:0,caso:-1},ayudar=()=>$('plan').selectedIndex===PLANES.length+1;
const textoCuida=(n,g)=>{const o=CUIDADO[cuida.op],c=CASOS[cuida.caso],v=`${o.antes?o.antes+' ':''}${o.precio} ${MONEDA} ${o.cada}`;return `Hola${n?', soy '+n:''}. Ya tengo mi página${g?' de '+g:''} y quiero ${cuida.op?`${o.pide} (${v})${c?`. Necesito ${c[3]}`:''}`:`${c?c[3]:o.pide} (${v})`}. ¿Me dan más información?`};
const text=()=>{$('junto').hidden=solo()||ayudar();const n=$('nombre').value.trim(),g=$('negocio').value.trim();if(ayudar())return textoCuida(n,g);return `Hola${n?', soy '+n:''}. ${solo()?`Quiero un logo para ${g||'mi empresa'} (${PRECIO_LOGO.solo} ${MONEDA})`:`Quiero una página web${g?' para '+g:''} con el plan ${$('plan').value}${pr()}${$('conlogo').checked?` y también un logo (${PRECIO_LOGO.pagina} ${MONEDA} más)`:''}`}. ¿Me dan más información?`};
const upd=()=>{const t=text();if(WHATSAPP)$('go').href=wa(t);marcaPlan();if(!pedido.vuela)escribe(t)};
// Lo que el cliente elige vuela a la boca del camaleón y después aparece en el mensaje
const pedido={boca:null,bocado:null,abre:0,mastica:0,brinca:0,vuela:0},COLPLAN=[['#ff2768','#ff9f1c'],['#ff2768','#00eeff'],['#a27bff','#00eeff'],['#ffd23f','#1fc98b'],['#00eeff','#ff2768']],calmo=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
$('opc').innerHTML='<span class="mc"></span>'+[...PLANES.map(p=>[p.n,'desde '+p.precio.split(' ')[0]]),['Solo un logo',PRECIO_LOGO.solo],['Cambios o mantención','desde '+CUIDADO[0].precio]].map(([n,v],i)=>`<button type="button" role="radio" style="--pc:${COLPLAN[i][0]}">${n}<small>${v}</small></button>`).join('');
const OPC=[...$('opc').querySelectorAll('button')],marcaPlan=()=>{const i=$('plan').selectedIndex,b=OPC[i],s=$('pedir').style;OPC.forEach((o,k)=>{o.setAttribute('aria-checked',k===i);o.tabIndex=k===i?0:-1});s.setProperty('--c1',COLPLAN[i][0]);s.setProperty('--c2',COLPLAN[i][1]);[['x',b.offsetLeft],['y',b.offsetTop],['w',b.offsetWidth],['h',b.offsetHeight]].forEach(([k,v])=>$('opc').firstChild.style.setProperty('--'+k,v+'px'))};
new ResizeObserver(()=>marcaPlan()).observe($('opc'));
let dicho='',tecla=0,calla=0;
const escribe=t=>{if(t===dicho)return;const o=$('out'),v=dicho;dicho=t;clearInterval(tecla);const q=o.getBoundingClientRect();if(!v||calmo()||q.bottom<0||q.top>innerHeight){o.textContent=t;return}
 let a=0,b=0;while(a<v.length&&a<t.length&&v[a]===t[a])a++;while(b<v.length-a&&b<t.length-a&&v[v.length-1-b]===t[t.length-1-b])b++;while(a&&!/\s/.test(t[a-1]))a--;while(b&&!/\s/.test(t[t.length-b]))b--;
 const m=t.slice(a,t.length-b),s=document.createElement('span'),f=document.createElement('span');s.className='nue';f.className='fal';o.replaceChildren(t.slice(0,a),s,f,t.slice(t.length-b));
 const fin=()=>{s.textContent=m;f.remove();requestAnimationFrame(()=>s.classList.add('ya'))};if(m.length<14){fin();return}
 let n=0;const paso=Math.max(1,Math.ceil(m.length/34));f.textContent=m;tecla=setInterval(()=>{n+=paso;if(n>=m.length){clearInterval(tecla);fin();return}s.textContent=m.slice(0,n);f.textContent=m.slice(n)},20)};
const piensa=ms=>{const c=document.querySelector('.msg');c.classList.add('come');clearTimeout(calla);calla=setTimeout(()=>{c.classList.remove('come');c.classList.remove('listo');void c.offsetWidth;c.classList.add('listo')},ms)};
const chispas=(x,y,n=14)=>{if(calmo())return;for(let i=0;i<n;i++){const e=document.createElement('i'),a=Math.PI*2*i/n+Math.random()*.4,l=50+Math.random()*70;e.className='chispa';e.style.background=['#ff2768','#00eeff','#fff'][i%3];document.body.append(e);e.animate([{transform:`translate(${x-7}px,${y-6}px) scale(.3)`},{transform:`translate(${x-7+Math.cos(a)*l}px,${y-6+Math.sin(a)*l}px) scale(1.2) rotate(${a*90}deg)`,offset:.55},{transform:`translate(${x-7+Math.cos(a)*l*1.15}px,${y+30+Math.sin(a)*l}px) scale(0)`}],{duration:750+Math.random()*250,easing:'cubic-bezier(.2,.7,.4,1)'}).onfinish=()=>e.remove()}};
const alimenta=(origen,txt)=>{const B=pedido.boca,listo=()=>{pedido.vuela=0;pedido.bocado=null;escribe(text())};if(calmo()||!B||B[1]<20||B[1]>innerHeight-10||!txt){listo();return}
 document.querySelectorAll('.bocado').forEach(e=>e.remove());const q=origen.getBoundingClientRect(),e=document.createElement('span'),n=++alimenta.n;e.className='bocado';e.textContent=txt.length>22?txt.slice(0,21)+'…':txt;const s=getComputedStyle($('pedir'));e.style.setProperty('--c1',s.getPropertyValue('--c1'));e.style.setProperty('--c2',s.getPropertyValue('--c2'));document.body.append(e);
 const x0=q.left+Math.min(q.width/2,e.offsetWidth/2+16),y0=q.top+q.height/2,T=760,ini=performance.now(),w=e.offsetWidth/2,h=e.offsetHeight/2;pedido.vuela=1;piensa(1500);
 const va=()=>{if(n!==alimenta.n)return;const t=performance.now()-ini,k=Math.min(1,t/T),z=k*k*(3-2*k),[bx,by]=pedido.boca||B,mx=(x0+bx)/2,my=Math.min(y0,by)-110,x=(1-z)**2*x0+2*z*(1-z)*mx+z*z*bx,y=(1-z)**2*y0+2*z*(1-z)*my+z*z*by,c=k<.15?.7+k*2.4:1.06-.86*Math.max(0,(k-.55)/.45);
  e.style.transform=`translate(${x-w}px,${y-h}px) scale(${c}) rotate(${(bx>x0?1:-1)*z*16}deg)`;pedido.bocado=[x,y];if(k>.5)pedido.abre=performance.now()+90;
  if(k<1){requestAnimationFrame(va);return}e.remove();pedido.mastica=performance.now()+900;chispas(bx,by,7);listo()};va()};alimenta.n=0;
const elige=(i,b)=>{if(i===$('plan').selectedIndex)return;pedido.vuela=1;$('plan').selectedIndex=i;upd();alimenta(b,OPC[i].firstChild.textContent)};
OPC.forEach((b,i)=>{b.addEventListener('click',()=>elige(i,b));b.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();const k=(i+d+OPC.length)%OPC.length;elige(k,OPC[k]);OPC[k].focus()})});
['nombre','negocio'].forEach(k=>{$(k).addEventListener('input',()=>piensa(700));$(k).addEventListener('change',()=>alimenta($(k),$(k).value.trim()))});
$('conlogo').addEventListener('change',()=>{if($('conlogo').checked)alimenta($('conlogo'),'+ logo');else piensa(600)});
$('conlogo').addEventListener('input',()=>{if($('conlogo').checked&&!calmo())pedido.vuela=1},true);
$('go').addEventListener('click',()=>{const q=$('go').getBoundingClientRect();pedido.brinca=performance.now()+1300;$('go').classList.add('ok');setTimeout(()=>$('go').classList.remove('ok'),2500);chispas(q.left+q.width/2,q.top+q.height/2,18)});
if(!calmo()){const S=$('pedir'),o=new IntersectionObserver(([e])=>{if(e.isIntersecting){S.classList.remove('sube');o.disconnect()}},{threshold:.12});S.classList.add('sube');o.observe(S)}
$('f').addEventListener('input',upd);$('f').addEventListener('submit',e=>e.preventDefault());upd();
const ayuda=v=>{$('ayuda').hidden=!v;$('abrir').setAttribute('aria-expanded',v);if(v&&matchMedia('(hover:hover)').matches)$('duda').focus()};
$('duda-ok').textContent=WHATSAPP?'Enviar por WhatsApp':'Copiar pregunta';
$('abrir').addEventListener('click',()=>ayuda($('ayuda').hidden));
$('duda-faq').addEventListener('click',()=>ayuda(false));
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('ayuda').hidden){ayuda(false);$('abrir').focus()}});
$('duda-ok').addEventListener('click',async()=>{const d=$('duda').value.trim();if(!d){$('duda').focus();return}
 const t='Hola, tengo una duda: '+d;if(WHATSAPP){const l=document.createElement('a');l.href=wa(t);l.target='_blank';l.rel='noopener';document.body.append(l);l.click();l.remove();return}
 try{await navigator.clipboard.writeText(t);$('duda-ok').textContent='Pregunta copiada'}catch{$('duda').select();$('duda-ok').textContent='Selecciónala y cópiala'}setTimeout(()=>$('duda-ok').textContent='Copiar pregunta',2500)});
['plans','rubros'].forEach(q=>$(q).addEventListener('click',e=>{const a=e.target.closest('[data-p]');if(a){$('plan').selectedIndex=+a.dataset.p;$('plan').dispatchEvent(new Event('input',{bubbles:true}))}}));
{const n=new URLSearchParams(location.search).get('plan');if(/^\d$/.test(n)&&PLANES[n]){$('plan').selectedIndex=+n;$('plan').dispatchEvent(new Event('input',{bubbles:true}))}}
/* ===== Ayuda después de publicar ===== */
{const C=$('casos'),R=$('cuida');C.innerHTML=CASOS.map(([t])=>`<button type="button" aria-pressed="false">${t}</button>`).join('');
 R.innerHTML=CUIDADO.map((o,i)=>`<article class="cu" style="--c:${['#ff2768','#00eeff','#fff'][i]}"><h3>${o.n}</h3><p class="cu-p">${o.antes?`<span>${o.antes}</span> `:''}<strong>${o.precio}</strong> <span>${o.cada}</span></p><ul>${o.li.map(l=>`<li>${l}</li>`).join('')}</ul><a class="btn" href="#pedir" data-o="${i}">${i?'Pedir mantención':'Pedir un cambio'}</a></article>`).join('');
 $('note-c').textContent='La mantención es opcional: tu página sigue en línea aunque no la contrates.'+(BORRADOR?' Borrador: precios por confirmar.':'');
 const B=[...C.children],A=[...R.children],ve=i=>{cuida.caso=i;B.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));const o=CUIDADO[CASOS[i][2]],s=document.createElement('span');s.textContent=`Te sirve: ${o.n}, ${o.antes?o.antes+' ':''}${o.precio} ${o.cada}`;$('resp').replaceChildren(CASOS[i][1],s);A.forEach((a,k)=>a.classList.toggle('es',k===CASOS[i][2]))};
 B.forEach((b,i)=>b.addEventListener('click',()=>ve(i)));ve(0);
 R.addEventListener('click',e=>{const a=e.target.closest('[data-o]');if(!a)return;cuida.op=+a.dataset.o;$('plan').selectedIndex=PLANES.length+1;upd()})}
/* ===== Logos: la información está en logos.html ===== */
document.querySelectorAll('[data-lp]').forEach(e=>e.textContent=PRECIO_LOGO[e.dataset.lp]);
if(new URLSearchParams(location.search).get('logo')){$('plan').selectedIndex=PLANES.length;upd()}
/* ===== Menú y ejemplos ===== */
{const L=[...document.querySelectorAll('#menu a[href^="#"]')],S=L.map(a=>document.querySelector(a.hash)),m=document.querySelector('.pinta'),V=[...document.querySelectorAll('.ej')],q0=matchMedia('(prefers-reduced-motion:reduce)').matches;let a=-2,pend=0;
 const mide=()=>{pend=0;const y=innerHeight*.42,k=S.findIndex(s=>{const q=s.getBoundingClientRect();return q.top<=y&&q.bottom>y});
  if(k!==a){a=k;L.forEach((l,i)=>i===k?l.setAttribute('aria-current','true'):l.removeAttribute('aria-current'));m.classList.toggle('on',k>=0)}
  if(k>=0){m.style.setProperty('--x',L[k].offsetLeft+'px');m.style.setProperty('--w',L[k].offsetWidth+'px')}
  V.forEach(e=>{const q=e.getBoundingClientRect();if(q.bottom>0&&q.top<innerHeight)e.style.setProperty('--v',q0?0:Math.max(0,Math.min(.8,(innerHeight*.75-q.top)/(innerHeight*1.1))).toFixed(3))})},
 pide=()=>{if(!pend)pend=requestAnimationFrame(mide)};addEventListener('scroll',pide,{passive:true});addEventListener('resize',pide);document.fonts?.ready.then(pide);mide()}
/* ===== Escenas al bajar ===== */
const quietud=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Colores de cada rubro: fo fondo, ti texto, c1 principal, c2 secundario, so texto sobre c1
const PALETAS=[['#ecc99a','#2a1710','#b5451f','#e0a458','#fff'],['#0f1a17','#f2efe6','#d8b45a','#3f9b7f','#14110a'],['#e9edf0','#14202b','#f2a900','#2f6690','#14202b'],['#f5f6fc','#1a1f4a','#3b4cca','#7fb0ff','#fff'],['#fff0f7','#3a0f2c','#8e3bd6','#ff7fae','#fff'],['#0d0d10','#ffffff','#ff2768','#00eeff','#000']];
const viste=(e,p)=>['--fo','--ti','--c1','--c2','--so'].forEach((n,i)=>e.style.setProperty(n,p[i]));
const dibujo=s=>`<svg viewBox="0 0 120 110" aria-hidden="true">${s}</svg>`;
const FIGURAS=[
 '<path class="u" d="M18 42h64l-8 46-14 10H40L26 88z"/><path class="d" d="M18 42h64l-10 12H28z"/><path class="o" d="M82 50l20 4-4 24-22 8 2-9 13-6 2-11-12-2z"/><path class="d" d="M36 32l6-12-4-12 12 12-6 12zM56 32l6-12-4-12 12 12-6 12z"/>',
 '<path class="d" d="M20 18l12-6 34 48-8 8z"/><path class="u" d="M100 18l-12-6-34 48 8 8z"/><path class="u" d="M58 66l-12-4-18 8-4 16 12 12 16-6 6-16z"/><path class="d" d="M62 66l12-4 18 8 4 16-12 12-16-6-6-16z"/><path class="o" d="M34 78l8-4 6 6-4 10-8 0zM86 78l-8-4-6 6 4 10 8 0z"/>',
 '<path class="d" d="M14 88l44-44 14 14-44 44-14 0z"/><path class="u" d="M58 44l-4-18 18-18 10 2-10 14 4 12 12 4 14-10 2 10-18 18-18-4z"/><path class="o" d="M22 86l8-2 2 8-8 2z"/>',
 '<path class="u" d="M10 40h100v52l-8 8H18l-8-8z"/><path class="d" d="M10 40h100l-22 26H32z"/><path class="o" d="M44 40V26l6-6h20l6 6v14h-8V28H52v12zM52 60h16v14H52z"/>',
 '<path class="u" d="M20 38h80l8 62H12z"/><path class="d" d="M20 38h80l-20 20H40z"/><path class="o" d="M42 46V30l10-14h16l10 14v16h-7V32l-7-9h-8l-7 9v14z"/>',
 '<path class="u" d="M40 10l30 17v34L40 78 10 61V27z"/><path class="d" d="M80 34l30 17v34l-30 17-30-17V51z"/><path class="o" d="M60 46l10 6v16l-10 6-10-6V52z"/>'];
const barra=u=>`<div class="barra"><i></i><i></i><i></i><span>${u}</span></div>`;
// Rubros
// Preguntas: al abrir una, el camaleón la mira, la "responde" y toma su color
const dudas={lista:[...document.querySelectorAll('#preguntas details')],abierta:0,fin:0,ini:0};
dudas.lista.forEach((q,i)=>{const p=PALETAS[(i+5)%6];q.style.setProperty('--c1',p[2]);q.style.setProperty('--c2',p[3]);q.addEventListener('toggle',()=>{if(q.open){if(dudas.abierta===i)return;dudas.lista.forEach(o=>{if(o!==q)o.open=false});dudas.abierta=i;dudas.ini=performance.now();dudas.fin=dudas.ini+Math.max(3200,Math.min(5000,900+q.lastElementChild.textContent.length*18));
 // Al cerrarse la anterior la página se corre: que la pregunta no quede tapada
 setTimeout(()=>{const g=document.querySelector('.g4'),l=getComputedStyle(g).position==='sticky'?g.getBoundingClientRect().bottom:document.querySelector('header').getBoundingClientRect().bottom,y=q.getBoundingClientRect().top-Math.max(0,l)-10;if(q.open&&y<0)scrollBy({top:y,behavior:quietud?'auto':'smooth'})},400)}else if(dudas.abierta===i)dudas.abierta=-1;dispatchEvent(new Event('scroll'))})});
// Lo que "piensa" el camaleón en cada pregunta. Una función por pregunta, en el mismo orden.
// c: lienzo con el centro en 0,0 y la caja de -1 a 1; u: segundos; A y B: colores; H: cabeza [x,y,radio]
const TAU=Math.PI*2,lim=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),suave=v=>{v=lim(v);return v*v*(3-2*v)},rebota=v=>v<=0?0:v>=1?1:1+Math.pow(2,-9*v)*Math.sin((v*9-.75)*TAU/3),
 caja=(c,x,y,w,h,q,f,l)=>{c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,Math.min(q,w/2,h/2));if(f){c.fillStyle=f;c.fill()}if(l){c.strokeStyle=l;c.stroke()}},
 disco=(c,x,y,q,f,l)=>{c.beginPath();c.arc(x,y,Math.max(0,q),0,TAU);if(f){c.fillStyle=f;c.fill()}if(l){c.strokeStyle=l;c.stroke()}},
 letra=(c,t,x,y,k,f)=>{c.save();c.translate(x,y);c.scale(k/100,k/100);c.font='800 100px "Space Grotesk",Manrope,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle=f;c.fillText(t,0,4);c.restore()},
 en=(c,x,y,k,g,f)=>{c.save();c.translate(x,y);c.rotate(g);c.scale(k,k);f();c.restore()},
 visto=(c,x,y,k,v,f)=>{if(v<=0)return;c.beginPath();c.moveTo(x-k,y);const a=lim(v*3),b=lim((v*3-1)/2);c.lineTo(x-k+a*k*.7,y+a*k*.6);if(b>0)c.lineTo(x-k*.3+b*k*1.4,y+k*.6-b*k*1.4);c.strokeStyle=f;c.stroke()},
 corazon=(c,f)=>{c.beginPath();c.moveTo(0,.9);c.bezierCurveTo(-1.5,-.1,-.8,-1.1,0,-.4);c.bezierCurveTo(.8,-1.1,1.5,-.1,0,.9);c.fillStyle=f;c.fill()},
 engrane=(c,x,y,q,n,g,f)=>{c.beginPath();for(let i=0;i<n*4;i++){const a=g+(i-.5)/(n*4)*TAU,m=i%4<2?q*1.18:q*.9;c.lineTo(x+m*Math.cos(a),y+m*Math.sin(a))}c.closePath();c.fillStyle=f;c.fill();disco(c,x,y,q*.38,'#000')};
const IDEAS=[
 // ¿Qué plan me conviene?: signos de pregunta que le salen de la cabeza
 (c,u,A,B)=>{for(let i=0;i<5;i++){const v=u/2.8-i/5;if(v<0)continue;const m=Math.floor(v),t=v-m,z=[-.5,.42,-.05,.62,-.3][(i+m)%5];c.globalAlpha*=1;const a=c.globalAlpha;c.globalAlpha=a*lim(t*7)*lim((1-t)*3.5);en(c,z*(.3+t)+.08*Math.sin(u*3+i),1.05-1.85*t,rebota(t*2.6),.35*Math.sin(u*2.4+i*2),()=>letra(c,'?',0,0,.62+.16*(i%3),[A,B,'#fff'][i%3]));c.globalAlpha=a}},
 // Instagram o Facebook: los me gusta y mensajes giran sueltos y terminan juntos en tu página
 (c,u,A,B,H)=>{const w=u%5.4,j=suave((w-2.6)/.8)*(1-suave((w-4.7)/.6)),k=1+.14*Math.sin(lim((w-3.1)/.7)*Math.PI);
  en(c,0,-.05,k,0,()=>{caja(c,0,0,1.35,1,.1,'#15151a',A);c.beginPath();c.moveTo(-.67,-.27);c.lineTo(.67,-.27);c.stroke();[-.53,-.41,-.29].forEach(x=>disco(c,x,-.385,.035,B));c.globalAlpha*=.35;caja(c,0,.12,1,.42,.05,null,'#fff')});
  for(let i=0;i<6;i++){const g=u*1.5+i/6*TAU,x=H[0]+H[2]*1.15*Math.cos(g),y=H[1]+H[2]*(.34*Math.sin(g)-.4),tras=Math.sin(g)<0&&Math.abs(Math.cos(g))<.8,a=c.globalAlpha;c.globalAlpha=a*(tras?.12+.88*j:1);
   en(c,x+(-.36+.36*(i%3)-x)*j,y+(.02+.2*(i>2)-y)*j,.17-.07*j,.2*Math.sin(u*3+i),()=>{if(i%2)corazon(c,A);else{caja(c,0,-.1,1.9,1.35,.4,B);c.beginPath();c.moveTo(-.5,.5);c.lineTo(-.55,1.05);c.lineTo(.1,.5);c.fill();[-.45,0,.45].forEach(q=>disco(c,q,-.1,.13,'#000'))}});c.globalAlpha=a}},
 // ¿Qué tengo que preparar?: una lista que se va marcando
 (c,u,A,B)=>{const w=u%5.6;en(c,0,-.08,1+.07*Math.sin(lim((w-3.3)/.6)*Math.PI),-.05+.03*Math.sin(u*2),()=>{caja(c,0,.05,1.2,1.65,.1,'#fff');caja(c,0,-.76,.46,.18,.06,A);c.lineWidth*=1.5;for(let i=0;i<4;i++){const y=-.42+i*.33,v=(w-.5-i*.7)/.4;caja(c,-.38,y,.22,.22,.04,v>0?A:null,A);c.save();c.lineWidth=.045;visto(c,-.38,y,.075,v,'#fff');c.restore();caja(c,.14,y,.62-.12*(i%2),.075,.04,v>1?B:'#b9bcc4')}})},
 // ¿Se verá bien en el celular?: una pantalla que se encoge hasta ser teléfono y reordena todo
 (c,u,A,B)=>{const w=u%5,m=suave((w-.9)/.9)*(1-suave((w-3.9)/.9)),W=1.9-1.08*m,h=1.15+.45*m;c.save();c.translate(0,-.08);caja(c,0,0,W,h,.1+.06*m,'#15151a',B);c.lineWidth*=1.2;const x0=-W/2+.12,an=W-.24;caja(c,0,-h/2+.2,an,.16,.04,A);for(let i=0;i<3;i++){const cw=(an-.16)/3,x=x0+cw/2+i*(cw+.08),y=.12;caja(c,x+(0-x)*m,y+(-h/2+.5+i*.36-y)*m,cw+(an-cw)*m,.58-.3*m,.05,i===1?A:B)}c.restore();if(m>.95)for(const k of[-1,1])en(c,k*(.62+.05*Math.sin(u*14)),-.08,1,0,()=>{c.beginPath();c.arc(0,0,.16,k>0?-.8:Math.PI-.8,k>0?.8:Math.PI+.8);c.strokeStyle=A;c.stroke()})},
 // ¿Cuánto demora?: un reloj que corre
 (c,u,A,B)=>{const g=u*TAU,t=.03*Math.sin(u*TAU*2);en(c,0,-.05,1,t,()=>{for(const k of[-1,1])en(c,k*.5,-.68,1,k*.7,()=>caja(c,0,0,.4,.22,.11,B));disco(c,0,0,.78,'#15151a');c.lineWidth*=2.2;disco(c,0,0,.78,null,A);for(let i=0;i<12;i++){const a=i/12*TAU;disco(c,.62*Math.cos(a),.62*Math.sin(a),i%3?.022:.045,'#fff')}c.beginPath();c.moveTo(0,0);c.arc(0,0,.52,-Math.PI/2,-Math.PI/2+g/12%TAU);c.closePath();const a=c.globalAlpha;c.globalAlpha=a*.28;c.fillStyle=B;c.fill();c.globalAlpha=a;[[g/12,.34,'#fff'],[g,.52,B]].forEach(([q,l,f])=>{c.beginPath();c.moveTo(0,0);c.lineTo(l*Math.sin(q),-l*Math.cos(q));c.strokeStyle=f;c.stroke()});disco(c,0,0,.07,A)})},
 // Partir con el Básico y crecer: bloques que caen y forman una escalera (y él crece)
 (c,u,A,B)=>{const w=u%6,a=c.globalAlpha;c.globalAlpha=a*(1-suave((w-5.5)/.5));let n=0;for(let i=0;i<3;i++)for(let j=0;j<=i;j++){const v=(w-.2-n++*.38)/.5;if(v<=0)continue;const t=lim(v),y=.68-j*.45-(1-t*t)*.55,q=v>1?.12*Math.exp(-(v-1)*5)*Math.cos((v-1)*16):0;en(c,-.55+i*.55,y,1,0,()=>{c.globalAlpha*=lim(t*4);c.scale(1+q,1-q);caja(c,0,0,.48,.4,.07,[A,B,'#fff'][i])})}const e=rebota((w-2.8)/.9);if(e>0)en(c,.55,-.62,.24*e,u*.8,()=>{c.beginPath();for(let i=0;i<10;i++){const g=i/10*TAU-Math.PI/2,m=i%2?.45:1;c.lineTo(m*Math.cos(g),m*Math.sin(g))}c.closePath();c.fillStyle=B;c.fill()});c.globalAlpha=a},
 // El dominio: un mundo que gira y la dirección que se escribe sola
 (c,u,A,B)=>{const w=u%5.5,t='tunegocio.cl';c.save();c.translate(0,-.32);disco(c,0,0,.56,'#15151a',B);for(let i=0;i<4;i++){const z=Math.cos((u*.22+i/4)%1*Math.PI);c.beginPath();c.ellipse(0,0,Math.abs(z)*.56,.56,0,z>0?-Math.PI/2:Math.PI/2,z>0?Math.PI/2:Math.PI*1.5);c.strokeStyle=B;c.stroke()}[-.28,0,.28].forEach(y=>{const x=Math.sqrt(.3136-y*y);c.beginPath();c.moveTo(-x,y);c.lineTo(x,y);c.stroke()});c.restore();caja(c,0,.52,1.95,.44,.22,'#fff',A);const n=Math.floor(lim((w-.4)/1.7)*t.length+.01);c.save();c.translate(-.8,.52);c.scale(.0024,.0024);c.font='700 100px "Space Grotesk",Manrope,sans-serif';c.textBaseline='middle';c.fillStyle='#0d0d10';const an=Math.min(1,560/c.measureText(t).width);c.scale(an,an);c.fillText(t.slice(0,n),0,4);if(w<2.3||u%1<.5)c.fillRect(c.measureText(t.slice(0,n)).width+8,-48,9,92);c.restore();const v=rebota((w-2.3)/.7);if(v>0)en(c,.94,.3,.2*v,0,()=>{disco(c,0,0,1,A);c.lineWidth=.24;visto(c,0,0,.42,(w-2.4)/.4,'#fff')})},
 // Una ronda de cambios: flechas que dan la vuelta a su cabeza y un lápiz que corrige (y él da un giro)
 (c,u,A,B,H)=>{const x=H[0],y=H[1]-H[2]*.3,a=c.globalAlpha,g0=u*2.1;c.save();const lw=c.lineWidth*2.6;for(let k=0;k<2;k++){const n=22,l=TAU*.4;for(let i=0;i<n;i++){const g=g0+k*Math.PI+i/n*l,h=g+l/n*1.15,z=Math.sin(g);c.globalAlpha=a*(z<-.1&&Math.abs(Math.cos(g))<.82?.12:1);c.lineWidth=lw*(.12+.88*i/n);c.beginPath();c.moveTo(x+H[2]*1.02*Math.cos(g),y+H[2]*.4*z);c.lineTo(x+H[2]*1.02*Math.cos(h),y+H[2]*.4*Math.sin(h));c.strokeStyle=k?B:A;c.stroke()}const g=g0+k*Math.PI+l,z=Math.sin(g);c.globalAlpha=a*(z<-.1&&Math.abs(Math.cos(g))<.82?.12:1);en(c,x+H[2]*1.02*Math.cos(g),y+H[2]*.4*z,.17,Math.atan2(.4*Math.cos(g),-1.2*z),()=>{c.beginPath();c.moveTo(1,0);c.lineTo(-.6,-.9);c.lineTo(-.6,.9);c.closePath();c.fillStyle=k?B:A;c.fill()})}c.restore();if(H[3])return;
  const w=u%3,t=lim(w/2.1),q=-.6+1.2*t,s=.1*Math.sin(t*TAU*4);c.beginPath();for(let i=0;i<=40*t;i++){const m=i/40;c.lineTo(-.6+1.2*m,-.15+.1*Math.sin(m*TAU*4))}c.strokeStyle='#fff';c.globalAlpha=a*(1-suave((w-2.5)/.5));c.stroke();c.globalAlpha=a;en(c,q,-.15+s,.24,.62,()=>{caja(c,0,-1.6,.7,2,.05,B);caja(c,0,-2.75,.7,.4,.1,A);c.beginPath();c.moveTo(-.35,-.62);c.lineTo(.35,-.62);c.lineTo(0,0);c.closePath();c.fillStyle='#fff';c.fill()})},
 // Cambios después de publicada: engranajes que trabajan y sueltan chispas
 (c,u,A,B)=>{const g=u*1.3;engrane(c,-.3,.12,.5,10,g,A);engrane(c,.5,-.36,.3,6,-g*10/6+.28,B);for(let i=0;i<7;i++){const t=(u*1.1+i/7)%1,q=i*2.4;c.save();c.globalAlpha*=1-t;disco(c,.16+(.15+.75*t)*Math.cos(q),-.12+(.15+.75*t)*Math.sin(q)+.4*t*t,.045*(1-t*.5),'#fff');c.restore()}},
 // El precio es un rango: monedas que caen, le rebotan en la cabeza y un marcador entre mínimo y máximo
 (c,u,A,B)=>{const m=.5+.5*Math.sin(u*1.3);c.save();c.lineWidth*=2;c.beginPath();c.moveTo(-.85,-.82);c.lineTo(.85,-.82);c.strokeStyle='#5c5c66';c.stroke();c.beginPath();c.moveTo(-.85,-.82);c.lineTo(-.85+1.7*m,-.82);c.strokeStyle=A;c.stroke();disco(c,-.85+1.7*m,-.82,.13,B);c.restore();
  for(let i=0;i<6;i++){const v=u/2.1+i/6;if(u/2.1<(1-i/6)%1-.02&&u<2.1&&v<1)continue;const t=v%1,z=[-.35,.3,-.05,.45,-.5,.15][i],b=t>.55?(t-.55)/.45:0,x=z*(1+b*1.7),y=t<.55?-.6+1.5*(t/.55)**2:.9-1.1*Math.sin(b*2.4)*(1-b*.3);c.save();c.globalAlpha*=lim(t*8)*(1-suave((b-.55)/.45));c.translate(x,y);c.scale(Math.max(.12,Math.abs(Math.cos(u*5+i))),1);disco(c,0,0,.2,i%2?A:B);disco(c,0,0,.145,null,'#0008');letra(c,'$',0,0,.24,'#fff');c.restore()}}];
const dibujaIdea=(L,G,n,u,x,y,s,a,H)=>{const k=Math.min(devicePixelRatio||1,2),W=G.width*k|0,h=G.height*k|0;if(L.width!==W||L.height!==h){L.width=W;L.height=h}const c=L.getContext('2d'),p=PALETAS[(n+5)%6];
 c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,h);const e=n===1||n===7||n===0||n===9?1:Math.max(0,rebota(u/.7));if(!e)return;c.setTransform(s*k*e,0,0,s*k*e,x*k,y*k);c.globalAlpha=a;c.lineWidth=.05;c.lineCap=c.lineJoin='round';c.save();IDEAS[n](c,u,p[2],p[3],H);c.restore()};
let rubroActivo=-1;const filas=[...document.querySelectorAll('.rubros li')];
const ponRubro=i=>{if(i===rubroActivo)return;rubroActivo=i;viste($('rubros'),PALETAS[i]);filas.forEach((f,k)=>{f.classList.toggle('on',k===i);f.querySelector('button').setAttribute('aria-pressed',k===i)});
 const o=$('objeto');o.innerHTML=dibujo(FIGURAS[i]);o.classList.remove('cambia');void o.offsetWidth;o.classList.add('cambia')};
filas.forEach((f,i)=>f.querySelector('button').addEventListener('click',()=>{ponRubro(i);f.scrollIntoView({block:'center',behavior:quietud?'auto':'smooth'})}));
ponRubro(0);
// Planes: qué necesitas
const NECESITAS=[['Que me encuentren en Google',0],['Que me escriban por WhatsApp',0],['Mostrar fotos de mis trabajos',1],['Varias páginas con menú',1],['Vender en línea',2],['Recibir reservas',2],['Editar yo la página',2]];
$('fichas').innerHTML=NECESITAS.map(([t,n])=>`<button type="button" aria-pressed="false" data-n="${n}">${t}</button>`).join('');
$('fichas').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');
 const L=[...$('fichas').querySelectorAll('[aria-pressed=true]')].map(q=>+q.dataset.n),n=L.length?Math.max(...L):-1;$('plans').classList.toggle('eligio',n>=0);document.querySelectorAll('.plan').forEach((q,i)=>q.classList.toggle('rec',i===n));
 $('consejo').innerHTML=n<0?'':`Con eso te alcanza el plan <b>${PLANES[n].n}</b>, ${PLANES[n].precio} ${MONEDA}.`;if(n>=0){$('plan').selectedIndex=n;upd()}});
// Escamas que se encienden con el mouse, el dedo o al bajar
(()=>{const S=$('incluye'),c=$('piel'),g=c.getContext('2d');let E=[],W=0,H=0,k=1,r=30,pide=0,base,onda=-1,antes=0;
 const hex=(x,y,q)=>{g.beginPath();for(let i=0;i<6;i++)g.lineTo(x+q*Math.cos(Math.PI/3*i+Math.PI/6),y+q*Math.sin(Math.PI/3*i+Math.PI/6));g.closePath()};
 const arma=()=>{W=S.clientWidth;H=S.clientHeight;k=Math.min(devicePixelRatio||1,1.5);r=Math.max(24,Math.min(46,W/46));c.width=W*k;c.height=H*k;g.setTransform(k,0,0,k,0,0);E=[];const a=r*Math.sqrt(3);for(let j=0;j*r*1.5<H+r;j++)for(let i=0;i*a<W+a;i++)E.push({x:i*a+(j%2?a/2:0),y:j*r*1.5,e:0,c:Math.random()<.5});
  g.fillStyle='#000';g.fillRect(0,0,W,H);for(const q of E){hex(q.x,q.y,r*.94);g.fillStyle='#070708';g.fill();g.strokeStyle='#17171a';g.lineWidth=1;g.stroke()}base=document.createElement('canvas');base.width=c.width;base.height=c.height;base.getContext('2d').drawImage(c,0,0)};
 const pinta=t=>{pide=0;const d=Math.min(.05,(t-(antes||t))/1000);antes=t;let vivos=0;if(onda>=0){onda+=d*1500;for(const q of E){const f=Math.abs(q.x*.6+q.y-onda);if(f<r*2)q.e=Math.max(q.e,.8-f/r*.3)}if(onda>W*.6+H+200)onda=-1;else vivos=1}
  g.setTransform(1,0,0,1,0,0);g.drawImage(base,0,0);g.setTransform(k,0,0,k,0,0);for(const q of E)if(q.e>.01){vivos=1;const z=r*.94*(1-.14*Math.sin(Math.PI*Math.min(1,q.e)));hex(q.x,q.y,z);g.globalAlpha=Math.min(1,q.e*1.3);g.fillStyle=q.c?'#5c1029':'#00464d';g.fill();g.strokeStyle=q.c?'#ff2768':'#00eeff';g.lineWidth=1.5;g.stroke();g.globalAlpha=1;q.e*=Math.exp(-d*1.5)}
  if(vivos)sigue();else antes=0};
 const sigue=()=>{if(!pide)pide=requestAnimationFrame(pinta)};
 const toca=(x,y,R)=>{const b=c.getBoundingClientRect();x-=b.left;y-=b.top;for(const q of E){const D=Math.hypot(q.x-x,q.y-y);if(D<R)q.e=Math.max(q.e,1.1-D/R*.7)}sigue()};
 S.addEventListener('pointermove',e=>toca(e.clientX,e.clientY,r*2.4));S.addEventListener('pointerdown',e=>toca(e.clientX,e.clientY,r*5));S.addEventListener('touchmove',e=>toca(e.touches[0].clientX,e.touches[0].clientY,r*2.4),{passive:true});
 arma();let an=W,al=H;new ResizeObserver(()=>{if(S.clientWidth!==an||Math.abs(S.clientHeight-al)>4){an=S.clientWidth;al=S.clientHeight;arma()}}).observe(S);
 if(!quietud)new IntersectionObserver(([e])=>{if(e.isIntersecting){onda=0;sigue()}},{threshold:.25}).observe(S)})();
// Proceso: la página se arma según cuánto se ha bajado
const pista=document.querySelector('.pista'),obra=$('obra'),pasos=[...pista.querySelectorAll('ol li')],fija=pista.querySelector('.fija');let suelta=false;const encaja=()=>{suelta=quietud||innerHeight<520;pista.classList.toggle('suelta',suelta)};encaja();addEventListener('resize',encaja);
const PZ=[[6,-6,-14],[14,7,12],[22,-9,-16],[4,11,9],[16,13,-10]];
$('obra-maq').innerHTML=barra('<b id="dir"></b>')+'<div class="pag">'+[`<div class="cab"><b>Tu logo</b><span>Tu menú</span></div>`,`<div class="fr"><div><strong>Aquí va lo que haces</strong><em>Tus textos, tus fotos y tus colores.</em></div><span class="foto-m"><img src="ejemplos/fotos/cafe-latte.webp" alt=""></span></div>`,`<div><span class="bot">Tu botón de WhatsApp</span></div>`,`<div class="mod tres"><div>Servicio</div><div>Servicio</div><div>Servicio</div></div>`,`<div class="mod tres"><div>Horario</div><div>Mapa</div><div>Redes</div></div>`].map((h,i)=>`<div class="pz" style="--x:${PZ[i][0]};--y:${PZ[i][1]};--r:${PZ[i][2]}">${h}</div>`).join('')+'</div><span class="vivo-ya">En línea</span>';
$('muestras').insertAdjacentHTML('beforeend',[5,0,1,3,4].map((n,i)=>`<button type="button" aria-label="Combinación ${i+1}" aria-pressed="${!i}" data-c="${n}" style="background:linear-gradient(120deg,${PALETAS[n][2]} 50%,${PALETAS[n][3]} 50%)"></button>`).join(''));
$('muestras').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;viste(obra,PALETAS[b.dataset.c]);$('muestras').querySelectorAll('button').forEach(q=>q.setAttribute('aria-pressed',q===b))});
viste(obra,PALETAS[5]);
const alBajar=()=>{pendiente=0;const tr=(p,a,b)=>{const t=Math.max(0,Math.min(1,(p-a)/(b-a)));return t*t*(3-2*t)},R=pista.getBoundingClientRect(),p=suelta?1:Math.max(0,Math.min(1,-R.top/(R.height-fija.offsetHeight)));
 [['--a',0,.24],['--b',.27,.46],['--c',.5,.6],['--d',.78,.88]].forEach(([n,a,b])=>obra.style.setProperty(n,tr(p,a,b).toFixed(3)));pasos.forEach((l,i)=>l.classList.toggle('on',suelta||i===Math.min(3,p<.26?0:p<.49?1:p<.76?2:3)));$('muestras').classList.toggle('on',p>.55);
 const dir='tunegocio.cl';$('dir').textContent=p<.76?'borrador':dir.slice(0,Math.ceil(dir.length*tr(p,.76,.86)));
 const cen=innerHeight*(innerWidth<=860?.72:.52);let mejor=-1,dm=1e9;filas.forEach((f,i)=>{const q=f.getBoundingClientRect(),d=Math.abs(q.top+q.height/2-cen);if(d<dm){dm=d;mejor=i}});if(dm<innerHeight*.5)ponRubro(mejor)};
let pendiente=0;const pideBajar=()=>{if(!pendiente)pendiente=requestAnimationFrame(alBajar)};addEventListener('scroll',pideBajar,{passive:true});addEventListener('resize',pideBajar);alBajar();
try{camaleon()}catch(e){console.error(e)}
// Botón de movimiento: enciende las animaciones si el teléfono las apagó y pide permiso para usar la inclinación en iPhone
{const c=$('mover'),b=c.querySelector('button'),p=c.querySelector('p'),D=window.DeviceOrientationEvent,tactil=matchMedia('(hover:none)').matches,oye=()=>window.escuchaInclinacion?.(()=>{b.hidden=true;p.textContent='Inclina el teléfono y el camaleón te sigue. Si lo agitas, se marea.';setTimeout(()=>c.hidden=true,9000)});
 if(MENOS){c.hidden=false;b.textContent='Activar animaciones';p.textContent='Tu equipo tiene activada la opción «Reducir movimiento», por eso la página está quieta.';b.onclick=()=>{let u='';try{localStorage.setItem('mover','1');if(localStorage.getItem('mover')!=='1')throw 0}catch{u='?mover=1'}u?location.search=u:location.reload();}}
 else if(tactil&&D&&document.documentElement.classList.contains('vivo')){if(D.requestPermission){c.hidden=false;b.textContent='Mover con el teléfono';b.onclick=async()=>{let r;try{r=await D.requestPermission()}catch{}if(r==='granted')oye();else p.textContent='Safari no dio el permiso. Igual puedes girarlo con el dedo.'}}else oye()}}
if(!WHATSAPP)$('go').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(text());$('go').textContent='Mensaje copiado'}catch{const r=document.createRange();r.selectNodeContents($('out'));getSelection().removeAllRanges();getSelection().addRange(r);$('go').textContent='Selecciónalo y cópialo'}setTimeout(()=>$('go').textContent='Copiar mensaje',2500)});
// El botón de dudas se aparta al bajar en el celular y al llegar al pie, para no tapar el texto
{const b=$('abrir'),n=document.querySelector('.pie-n');let y0=scrollY,baja=false,pie=false;const pon=()=>b.classList.toggle('fuera',$('ayuda').hidden&&(pie||baja&&innerWidth<720));
 new IntersectionObserver(q=>{pie=q[0].isIntersecting;pon()}).observe(n);addEventListener('scroll',()=>{const d=scrollY-y0;if(Math.abs(d)<12)return;baja=d>0&&scrollY>200;y0=scrollY;pon()},{passive:true})}
}
// Títulos que suben al entrar en pantalla y ejemplos que se recorren solos al bajar
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
 const intro=()=>document.getElementById('intro'),o=new IntersectionObserver(q=>q.forEach(({isIntersecting:v,target:t})=>{if(!v)return;o.unobserve(t);if(t.animate&&!intro())t.animate([{clipPath:'inset(0 -5% 100% -5%)',transform:'translateY(45%)'},{clipPath:'inset(-10% -5% -20% -5%)',transform:'none'}],{duration:900,easing:'cubic-bezier(.16,1,.3,1)'})}));
 document.querySelectorAll('.band>h2,.sub,#pedir h2,.pie-a p').forEach(e=>o.observe(e));}
