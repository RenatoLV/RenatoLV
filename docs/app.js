const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)];
const calma=matchMedia('(prefers-reduced-motion:reduce)').matches,G='https://github.com/RenatoLV/',CORREO='mailto:renatoalvarez1137@gmail.com',LINK='https://www.linkedin.com/in/renato-alonso-alvarez-dinamarca-b6bb33223/';
const azar=l=>l[Math.random()*l.length|0],fuera=(h,t,k='b')=>`<a class="${k}" href="${h}" target="_blank" rel="noopener">${t}</a>`;

/* Portadas oficiales: las entrega Spotify, no se guardan aquí */
DISCOS.forEach(D=>D.m=fetch('https://open.spotify.com/oembed?url=https://open.spotify.com/album/'+D.s).then(q=>q.json()).then(q=>new Promise((ok,no)=>{const m=new Image();m.onload=()=>{D.img=m;ok(m)};m.onerror=no;m.src=q.thumbnail_url})).catch(()=>null));
const pon=(g,i,x,y,s)=>{const m=DISCOS[i].img;if(m){const e=s/Math.max(m.naturalWidth,m.naturalHeight),w=m.naturalWidth*e,h=m.naturalHeight*e;g.drawImage(m,x+(s-w)/2,y+(s-h)/2,w,h)}};

/* Ventanas */
let z=10,abiertas=0;const V={};
function frente(v){$$('#ventanas>.v').forEach(e=>e.classList.add('off'));v.classList.remove('off');v.style.zIndex=++z;v.hidden=false}
function tareas(){const t=$('#tareas');t.textContent='';for(const k in V){const v=V[k];if(v.pop)continue;const b=document.createElement('button');b.className=!v.hidden&&!v.classList.contains('off')?'on':'';b.title=v.tit;b.innerHTML=`<img src="${icono(v.ic)}" alt=""><span></span>`;$('span',b).textContent=v.tit;b.onclick=()=>{if(v.hidden||v.classList.contains('off'))frente(v);else esconde(v);tareas()};t.append(b)}}
function siguiente(){const q=Object.values(V).filter(v=>!v.hidden).sort((a,b)=>b.style.zIndex-a.style.zIndex)[0];if(q)frente(q)}
function esconde(v){v.hidden=true;v.classList.add('off');siguiente()}
function cerrar(k){const v=V[k];if(!v)return;delete V[k];v.fin?.();v.remove();siguiente();tareas()}
function ventana(k,tit,ic,html,o={}){
 if(V[k]){frente(V[k]);tareas();return V[k]}
 const v=document.createElement('section');v.className='v';v.setAttribute('role','dialog');v.setAttribute('aria-label',tit);v.tit=tit;v.ic=ic;v.pop=o.pop;v.style.width=(o.w||420)+'px';if(o.h)v.style.height=o.h+'px';
 v.innerHTML=`<div class="t"><img src="${icono(ic)}" alt=""><span></span>${o.pop?'':'<button class="_" aria-label="Minimizar">_</button><button class="m" aria-label="Maximizar">□</button>'}<button class="x" aria-label="Cerrar">×</button></div>${o.antes||''}<div class="c ${o.cl||''}">${html}</div>${o.pie?`<div class="estado">${o.pie}</div>`:''}`;
 $('.t span',v).textContent=tit;$('.x',v).onclick=()=>cerrar(k);
 if(!o.pop){$('._',v).onclick=()=>{esconde(v);tareas()};$('.m',v).onclick=()=>v.classList.toggle('max');$('.t',v).ondblclick=e=>{if(!e.target.closest('button'))v.classList.toggle('max')}}
 $('#ventanas').append(v);
 const W=innerWidth-v.offsetWidth-4,H=innerHeight-v.offsetHeight-36;v.style.left=Math.max(4,Math.min(W,o.x??W*(.34+.07*(abiertas%6))))+'px';v.style.top=Math.max(4,Math.min(H,o.y??24+26*(abiertas++%7)))+'px';
 v.addEventListener('pointerdown',()=>{if(v.classList.contains('off')){frente(v);tareas()}});
 const t=$('.t',v);t.onpointerdown=e=>{if(e.target.closest('button')||v.classList.contains('max'))return;const dx=e.clientX-v.offsetLeft,dy=e.clientY-v.offsetTop;t.setPointerCapture(e.pointerId);t.onpointermove=m=>{v.style.left=Math.max(60-v.offsetWidth,Math.min(innerWidth-60,m.clientX-dx))+'px';v.style.top=Math.max(0,Math.min(innerHeight-62,m.clientY-dy))+'px'};t.onpointerup=t.onpointercancel=()=>t.onpointermove=null};
 if(!o.pop){const q=document.createElement('div');q.className='esq';v.append(q);q.onpointerdown=e=>{if(v.classList.contains('max'))return;e.preventDefault();q.setPointerCapture(e.pointerId);const w=v.offsetWidth-e.clientX,h=v.offsetHeight-e.clientY;q.onpointermove=m=>{v.style.width=Math.max(220,w+m.clientX)+'px';v.style.height=Math.max(140,h+m.clientY)+'px'};q.onpointerup=q.onpointercancel=()=>q.onpointermove=null}}
 V[k]=v;frente(v);tareas();return v}
addEventListener('keydown',e=>{if(e.key!='Escape'||$('#salva')||$('#azul'))return;if($('#casc'))return $('#casc').click();if(!$('#menu').hidden||!$('#ctx').hidden)return cierraMenus();const k=Object.keys(V).find(k=>!V[k].classList.contains('off')&&!V[k].hidden);if(k)cerrar(k)});

/* Mis proyectos */
let carpeta='todo',elegido='';
function proyectos(id){
 const v=ventana('pro','Mis proyectos','carpeta','<div class="lado"></div><div class="lista"></div>',{w:680,h:500,x:innerWidth*.13,y:26,cl:'exp',antes:'<div class="dir">Dirección <b></b></div>',pie:' '});
 if(id){elegido=id;carpeta='todo'}pintaPro(v)}
function pintaPro(v){
 const R=REPOS.filter(r=>carpeta=='todo'||r.c==carpeta),E=REPOS.find(r=>r.id==elegido);
 $('.dir b',v).textContent='C:\\Renato\\Mis proyectos'+(carpeta=='todo'?'':'\\'+CARPETAS[carpeta]);$('.estado',v).textContent=R.length+' proyectos';
 $('.lado',v).innerHTML=`<div class="caja car"><h3>Carpetas</h3><div>${[['todo','Todo'],...Object.entries(CARPETAS)].map(([k,n])=>`<button data-c="${k}" aria-pressed="${k==carpeta}">${n}</button>`).join('')}</div></div>
 <div class="caja" aria-live="polite"><h3>Detalles</h3><div>${E?`<p><b>${E.n}</b></p><p>${E.d}</p><p>${E.s}</p>${E.u?fuera(E.u,'Abrir'):''}${fuera(G+E.id,'Código')}`:'Elige un proyecto.'}</div></div>`;
 $$('[data-c]',v).forEach(b=>b.onclick=()=>{carpeta=b.dataset.c;pintaPro(v);$(`[data-c=${carpeta}]`,v).focus()});
 const L=$('.lista',v),y=L.scrollTop;L.textContent='';let g='';
 R.forEach(r=>{if(r.c!=g){g=r.c;const h=document.createElement('div');h.className='grupo';h.textContent=CARPETAS[g];L.append(h)}
  const b=document.createElement('button');b.className='fila';b.dataset.r=r.id;b.setAttribute('aria-pressed',r.id==elegido);b.innerHTML=`<img src="${icono(r.i)}" alt=""><b>${r.n}</b><span>${r.q}</span>`;b.onclick=()=>{elegido=r.id;pintaPro(v);$(`[data-r="${r.id}"]`,v).focus({preventScroll:true});if(innerWidth<=640)$('.exp',v).scrollTop=0};b.ondblclick=()=>open(r.u||G+r.id,'_blank','noopener');L.append(b)});L.scrollTop=y}

/* Reproductor oficial de Spotify: avisa cuándo suena y con eso se mueven las barras */
let act=2,son=false,sp;
function spotify(){return sp??=new Promise((ok,no)=>{window.onSpotifyIframeApiReady=ok;const e=document.createElement('script');e.src='https://open.spotify.com/embed/iframe-api/v1';e.onerror=no;document.head.append(e);setTimeout(no,8000)})}
function disco(i){act=(i+DISCOS.length)%DISCOS.length;pinta()}
function pinta(){const v=V.rep;if(!v)return;const D=DISCOS[act],m=$('#marco',v),uri='spotify:album:'+D.s;
 if(v.act!=act){v.act=act;
  if(v.sp){const s=son;son=false;v.sp.loadUri(uri);if(s)v.sp.play()}
  else if(v.plano)$('iframe',m).src='https://open.spotify.com/embed/album/'+D.s;
  else if(!v.pide){v.pide=1;spotify().then(A=>{if(V.rep!=v)return;const e=document.createElement('div');m.append(e);A.createController(e,{uri:'spotify:album:'+DISCOS[act].s,width:'100%',height:352},c=>{const pedido=act;v.sp=c;c.addListener('playback_update',q=>{son=!q.data.isPaused&&!q.data.isBuffering});if(v.act!=pedido)c.loadUri('spotify:album:'+DISCOS[act].s)})}).catch(()=>{if(V.rep!=v)return;v.plano=1;const f=document.createElement('iframe');f.src='https://open.spotify.com/embed/album/'+DISCOS[act].s;f.title='Reproductor de Spotify';f.allow='autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';m.append(f)})}}
 $('#led b',v).textContent=`${D.a} - ${D.d} *** ${D.t.join(' *** ')}`;$('#lista',v).value=act}
function reproductor(){const nuevo=!V.rep,v=ventana('rep','Reproductor','disco',`<div class="fin"><button class="b" id="an" aria-label="Disco anterior">«</button><select id="lista" aria-label="Elegir disco"></select><button class="b" id="si" aria-label="Disco siguiente">»</button></div><div id="led"><b></b></div><div id="marco"></div><div class="fin" style="margin-top:8px"><img src="${icono('musica')}" alt=""><canvas id="eq" width="60" height="26"></canvas><button class="b" id="to">Ver portadas</button></div>`,{w:410,x:innerWidth*.6,y:14});
 if(nuevo){v.fin=()=>{son=false;v.sp?.destroy()};$('#an',v).onclick=()=>disco(act-1);$('#si',v).onclick=()=>disco(act+1);$('#to',v).onclick=vitrina;const l=$('#lista',v);DISCOS.forEach((D,i)=>l.add(new Option(`${D.a} - ${D.d}`,i)));l.onchange=()=>disco(+l.value)}pinta()}
addEventListener('blur',()=>setTimeout(()=>{if(V.rep&&V.rep.contains(document.activeElement)&&document.activeElement.tagName=='IFRAME'){frente(V.rep);tareas()}}));
function vitrina(){const nueva=!V.vit,v=ventana('vit','Discoteca','disco','<div class="vit"></div>',{w:560,h:460,x:innerWidth*.12,y:40,pie:'Portadas y música: Spotify'});if(!nueva)return;
 DISCOS.forEach((D,i)=>{const e=document.createElement('div'),a=document.createElement('a'),b=document.createElement('button');a.href='https://open.spotify.com/album/'+D.s;a.target='_blank';a.rel='noopener';a.textContent=D.d;b.className='b';b.textContent='Poner';b.setAttribute('aria-label','Poner '+D.d);b.onclick=()=>{reproductor();disco(i)};e.append(a,b);$('.vit',v).append(e);
 D.m.then(o=>{if(!o)return;const m=o.cloneNode();m.alt=`Portada de ${D.d}, ${D.a}`;a.prepend(m)})})}

/* Canal de medianoche: sintoniza un proyecto al azar, con un invitado distinto cada vez */
const INVITA=[['yosuke','','Yosuke, de Persona 4, bailando con sus audífonos'],['joker','alto','Joker, de Persona 5, corriendo'],['iori','alto','Iori Yagami, de The King of Fighters'],['majora','foto','La máscara de Majora'],['sailor','foto','Sailor Venus'],['korone','foto','Inugami Korone']];
let ultimo='',turno=0;
function canal(){const nuevo=!V.can,v=ventana('can','Canal de medianoche','tele','<div class="panta"><canvas width="160" height="90"></canvas></div><div class="pie"></div>',{w:520,x:innerWidth*.24,y:60,cl:'canal'});if(!nuevo)return;
 const c=$('canvas',v),g=c.getContext('2d');let r=0,nieve=true;v.fin=()=>{cancelAnimationFrame(r);clearTimeout(v.tm)};
 const f=()=>{if(nieve){const d=g.createImageData(160,90);for(let i=0;i<d.data.length;i+=4){const q=Math.random()*200|0,k=(i/640|0)%9<1?70:0;d.data[i]=q+k;d.data[i+1]=q+k*.8;d.data[i+2]=q*.6;d.data[i+3]=255}g.putImageData(d,0,0)}if(!calma)r=requestAnimationFrame(f)};
 const cambia=()=>{clearTimeout(v.tm);nieve=true;if(calma)f();$('.carta',v)?.remove();$('.pie',v).innerHTML='<span>Buscando señal...</span>';
  v.tm=setTimeout(()=>{nieve=false;const R=azar(REPOS.filter(r=>r.id!=ultimo));ultimo=R.id;const[q,k,al]=INVITA[turno++%INVITA.length],d=document.createElement('div');d.className='carta';d.innerHTML=`<h3>${R.n}</h3><p>${R.q}</p><img class="${k}" src="gifs/${q}.gif" alt="${al}"${q=='sailor'?' width="195"':''}>`;$('.panta',v).append(d);
   $('.pie',v).innerHTML='<button class="b">Cambiar canal</button><button class="b">Ver detalles</button>'+fuera(R.u||G+R.id,R.u?'Abrir':'Código');const[a,b]=$$('.pie button',v);a.onclick=cambia;b.onclick=()=>proyectos(R.id)},900)};
 f();cambia()}

/* Consejo: tres computadores votan */
const TEMAS=[['¿Automatizar la planilla?',[1,1,1],'Aprobado por unanimidad'],['¿Copiar y pegar a mano?',[0,0,0],'Rechazado por unanimidad'],['¿Subir a producción un viernes?',[0,1,0],'Rechazado. Script-3 insiste'],['¿Una reunión que cabía en un correo?',[0,0,0],'Rechazado. Enviando correo'],['¿Otra vuelta al disco de The Strokes?',[1,1,1],'Aprobado. Suba el volumen'],['¿Poner a Teto en el escritorio?',[1,1,1],'Aprobado. Ya estaba ahí']];
function consejo(){const nuevo=!V.con,N3=['PYTHON-1','SQL-2','SCRIPT-3'],v=ventana('con','Consejo','consejo',`<img class="eva" src="gifs/eva00.gif" width="200" height="50" alt="Rei Ayanami y el EVA-00"><select aria-label="Asunto a votar">${TEMAS.map((t,i)=>`<option value="${i}">${t[0]}</option>`).join('')}</select><div class="magos">${N3.map(n=>`<div class="mago"><b>待機</b>${n}</div>`).join('')}</div><div class="fallo" aria-live="polite">Esperando asunto</div><button class="b">Votar</button>`,{w:440,x:innerWidth*.3,y:80,cl:'cons'});if(!nuevo)return;
 const b=$('.b',v);b.onclick=()=>{b.disabled=true;const T=TEMAS[$('select',v).value],m=$$('.mago',v),F=$('.fallo',v);F.textContent='Deliberando...';F.style.color='';m.forEach(e=>{e.className='mago';$('b',e).textContent='審議'});let k=0;
  const q=setInterval(()=>{k++;m.forEach((e,i)=>{if(k<8+i*6)e.classList.toggle('si',(k+i)%2);else{e.className='mago '+(T[1][i]?'si':'no');$('b',e).textContent=T[1][i]?'承認':'否定'}});if(k>20){clearInterval(q);F.textContent=T[2];F.style.color=T[1].filter(Boolean).length>1?'#2fdc6a':'#ff4a5c';b.disabled=false}},90);v.fin=()=>clearInterval(q)}}

/* Messenger */
const CHARLA=[['¿Qué haces?','Programas que llenan planillas, arman documentos y revisan boletas. Vengo de Recursos Humanos, así que sé cuánto demora hacerlo a mano.'],['¿Dónde estudiaste?','En IPCHILE. Me titulé de Técnico Analista Programador y sigo con Ingeniería en Informática.'],['¿Con qué trabajas?','Python, JavaScript, TypeScript, React, Apps Script, SQL Server, Firebase y Power BI. También Kotlin, Java y C#.'],['¿Qué escuchas?',()=>{const D=azar(DISCOS);return`Ahora, ${D.d}. <button class="b" data-d="${DISCOS.indexOf(D)}">Ponerlo</button>`}],['¿Cómo te escribo?',`${fuera(CORREO,'Correo')} ${fuera(LINK,'LinkedIn')} ${fuera(G.slice(0,-1),'GitHub')}`]];
function messenger(){const nuevo=!V.msn,v=ventana('msn','Renato (conectado)','msn','<div class="yop"><img src="gifs/korone.gif" alt=""><span><b>Renato</b> (conectado)<br>Escuchando música</span></div><div class="hist" aria-live="polite"></div><div class="resp"></div>',{w:400,h:470,x:innerWidth*.55,y:50,cl:'msn'});if(!nuevo)return;
 const H=$('.hist',v),R=$('.resp',v),dice=(q,t,yo)=>{const p=document.createElement('p');if(yo)p.className='yo';p.innerHTML=`<b>${q} ${yo?'dices':'dice'}:</b>${t}`;H.append(p);H.scrollTop=H.scrollHeight;$('[data-d]',p)?.addEventListener('click',e=>{reproductor();disco(+e.target.dataset.d)})};
 dice('Renato','Hola. Pregunta lo que quieras.');
 CHARLA.forEach(([p,r])=>{const b=document.createElement('button');b.className='b';b.textContent=p;b.onclick=()=>{b.disabled=true;dice('Tú',p,1);setTimeout(()=>{dice('Renato',typeof r=='function'?r():r);b.disabled=false},650)};R.append(b)});
 const s=document.createElement('button');s.className='b';s.textContent='Zumbido';s.onclick=()=>{v.classList.remove('zumba');void v.offsetWidth;v.classList.add('zumba');dice('Tú','Enviaste un zumbido.',1)};R.append(s)}

/* Buscaplanillas */
function mina(){const nuevo=!V.min,v=ventana('min','Buscaplanillas','mina','<div class="tope"><output>010</output><button class="b" id="cara" aria-label="Juego nuevo"><img src="gifs/smile.gif" alt=""></button><button class="b" id="ba" aria-pressed="false">Marcar</button></div><div class="cam"></div><p id="ms" aria-live="polite" style="margin:8px 0 0;text-align:center">Hay 10 planillas escondidas.</p>',{w:290,x:innerWidth*.4,y:90,cl:'mina'});if(!nuevo)return;
 const C=$('.cam',v),COL=['','#0000f0','#007b00','#f00000','#00007b','#7b0000','#007b7b','#000','#7b7b7b'];let T,ab,ma,fin,marcar=false;
 const vec=i=>{const x=i%9,y=i/9|0,r=[];for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if((a||b)&&x+a>=0&&x+a<9&&y+b>=0&&y+b<9)r.push((y+b)*9+x+a);return r};
 const pin=()=>{[...C.children].forEach((b,i)=>{const a=ab.has(i),m=T?.has(i),q=a&&!m?vec(i).filter(j=>T.has(j)).length:0;b.className=a?'ab'+(m?' x':''):'';b.innerHTML=(a||fin)&&m?`<img src="${icono('excel')}" alt="planilla">`:ma.has(i)?'<span style="color:#d00">⚑</span>':q||'';b.style.color=COL[q];b.setAttribute('aria-label',`Fila ${(i/9|0)+1}, columna ${i%9+1}`+(ma.has(i)?', marcada':a?`, ${m?'planilla':q}`:''))});$('output',v).textContent=String(Math.max(0,10-ma.size)).padStart(3,'0')};
 const marca=i=>{if(fin||ab.has(i))return;ma.has(i)?ma.delete(i):ma.add(i);pin()};
 const abre=i=>{if(fin||ma.has(i)||ab.has(i))return;if(!T){const l=[...Array(81).keys()].filter(j=>j!=i&&!vec(i).includes(j));T=new Set;while(T.size<10)T.add(azar(l))}
  const p=[i];while(p.length){const k=p.pop();if(ab.has(k)||ma.has(k))continue;ab.add(k);if(!T.has(k)&&!vec(k).some(j=>T.has(j)))p.push(...vec(k))}
  if(T.has(i)){fin=true;$('#cara img',v).src='gifs/majora.gif';$('#ms',v).textContent='Abriste planilla-final-FINAL.xlsx.'}else if(ab.size==71){fin=true;$('#ms',v).textContent='Todo automatizado. Ganaste.'}pin()};
 const nueva=()=>{T=null;ab=new Set;ma=new Set;fin=false;$('#cara img',v).src='gifs/smile.gif';$('#ms',v).textContent='Hay 10 planillas escondidas.';pin()};
 for(let i=0;i<81;i++){const b=document.createElement('button');b.onclick=()=>marcar?marca(i):abre(i);b.oncontextmenu=e=>{e.preventDefault();e.stopPropagation();marca(i)};C.append(b)}
 $('#cara',v).onclick=nueva;$('#ba',v).onclick=e=>{marcar=!marcar;e.target.setAttribute('aria-pressed',marcar);e.target.textContent=marcar?'Marcando':'Marcar'};nueva()}

/* La planilla que no hay que abrir */
const POP=[['Felicidades','Eres el visitante 1.000.000. Premio: cero planillas.'],['1 mensaje nuevo','Excel te extraña.'],['Advertencia','Apareció planilla-final-FINAL-v3-ahora-si.xlsx.'],['Error 404','No se encontró a nadie que quiera hacerlo a mano.'],['Oferta','Lleva 2 macros y paga 1.'],['Antivirus','Amenaza detectada: celda combinada.'],['¿Seguro?','La fila 1.048.576 dice que sí.'],['Actualización','Instalando 1 de 999.']];
let olas=0;function planilla(){const o=olas++;POP.forEach((p,i)=>setTimeout(()=>{const k='pop'+o+'_'+i,v=ventana(k,p[0],'excel','<p></p><button class="b">Aceptar</button>',{pop:1,w:260,x:20+Math.random()*(innerWidth-300),y:20+Math.random()*(innerHeight-220)});$('p',v).textContent=p[1];$('.c button',v).onclick=()=>cerrar(k)},i*170));
 setTimeout(()=>{const v=ventana('fin','Demasiadas ventanas','peligro','<img src="gifs/majora.gif" width="220" height="212" alt="La máscara de Majora" style="display:block;margin:0 auto 10px"><p>Cerrarlas una por una toma 40 segundos.</p><button class="b">Automatizar</button>',{pop:1,w:290,x:innerWidth/2-145,y:innerHeight/2-190});$('.c button',v).onclick=()=>{cerrar('fin');Object.keys(V).filter(k=>V[k].pop).forEach((k,i)=>setTimeout(()=>cerrar(k),i*90))}},POP.length*170+250)}
function creditos(){const o='https://opengameart.org/content/';ventana('cre','Créditos','creditos',`<p>Página de fan, sin fines comerciales. Cada personaje es de sus dueños:</p><p>Kasane Teto, TWINDRILL. Inugami Korone, COVER. Yosuke y Joker, Atlus. Donkey Kong, Diddy y Majora, Nintendo. Pikachu, The Pokémon Company. Iori, SNK. Rei y el EVA-00, khara. Sailor Venus, Naoko Takeuchi. Shin-chan, Yoshito Usui. Hamtaro, Ritsuko Kawai. Chiyu, Chiyu 12-sai.</p><p>Iconos: ${fuera('https://bettysgraphics.neocities.org/webgraphics','Betty\'s Graphics',' ')}. Gato pixelado: ${fuera(o+'cat-2','kotnaszynce',' ')}, CC0.</p><p style="margin:0">Portadas y música: Spotify.</p>`,{w:360})}

/* Mis GIF: cada uno se pega en el escritorio y se puede arrastrar */
const GIFS={cato:['Gatito',120],chiyu:['Chiyu',150],hamtaro:['Hamtaro',120],pika:['Pikachu',96],shin:['Shin-chan',104],korone:['Korone',150],puglobe:['Pugs',170],iori:['Iori',204],joker:['Joker',130],yosuke:['Yosuke',220],majora:['Majora',150],sailor:['Sailor Venus',96],eva00:['EVA-00',50],smile:['Carita',56],llave:['Llave',50],kittywalk:['Gato caminando',116],teto:['Teto',160]};
const guardaPeg=()=>{try{localStorage.peg=JSON.stringify($$('.peg').map(e=>[e.dataset.n,Math.round(e.offsetLeft/innerWidth*1e3)/1e3,innerHeight-32-e.offsetTop-e.offsetHeight]))}catch{}};
function pega(n,x,y){const o=n.startsWith('d:')?dibujos().find(d=>'d:'+d.id==n):null,G=o?[o.n,150,o.d]:Object.hasOwn(GIFS,n)&&GIFS[n];if(!G)return;const[t,h,src]=G,e=document.createElement('button');e.className='peg';e.dataset.n=n;e.title='Arrastra para mover, doble clic para quitar';e.setAttribute('aria-label',t+': flechas para mover, Suprimir para quitar');{const m=new Image();m.src=src||`gifs/${n}.gif`;m.height=h;m.alt='';if(src)m.className='dib';e.append(m)}document.body.insertBefore(e,$('#ventanas'));
 const pon=(l,b)=>{e.style.left=Math.max(-20,Math.min(innerWidth-40,l))+'px';e.style.bottom=32+Math.max(0,Math.min(innerHeight-32-h,b))+'px'};pon(x*innerWidth,y);
 let sx,sy,m=false;const abajo=q=>innerHeight-32-q.clientY;e.onpointerdown=q=>{if(q.button)return;e.setPointerCapture(q.pointerId);m=true;sx=q.clientX-e.offsetLeft;sy=abajo(q)-(parseFloat(e.style.bottom)-32)};e.onpointermove=q=>{if(m)pon(q.clientX-sx,abajo(q)-sy)};e.onpointerup=e.onpointercancel=()=>{if(m){m=false;guardaPeg()}};
 const quita=()=>{e.remove();guardaPeg()};e.ondblclick=quita;e.oncontextmenu=q=>{q.preventDefault();quita()};e.onkeydown=q=>{const d={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,12],ArrowDown:[0,-12]}[q.key];if(d){q.preventDefault();pon(e.offsetLeft+d[0],parseFloat(e.style.bottom)-32+d[1]);guardaPeg()}else if(q.key=='Delete')quita()};return e}
function misgif(){const nuevo=!V.gif,v=ventana('gif','Mis GIF','pegatinas',`<div class="gifs">${Object.entries(GIFS).map(([n,[t]])=>`<button data-g="${n}"><img src="gifs/${n}.gif" alt="">${t}</button>`).join('')}</div>`,{w:500,h:420,x:innerWidth*.08,y:36,antes:'<div class="menu"><button>Pegar uno al azar</button><button>Quitar todos</button></div>',pie:'Clic para pegarlo en el escritorio. Doble clic encima para quitarlo.'});if(!nuevo)return;
 const p=n=>{pega(n,.15+Math.random()*.65,Math.random()*innerHeight*.45);guardaPeg()};$$('[data-g]',v).forEach(b=>b.onclick=()=>p(b.dataset.g));const[a,b]=$$('.menu button',v);a.onclick=()=>p(azar(Object.keys(GIFS)));b.onclick=()=>{$$('.peg').forEach(e=>e.remove());guardaPeg()}}
{let L=null;try{L=JSON.parse(localStorage.peg)}catch{}if(!Array.isArray(L))L=innerWidth>1050?[['cato',.44,0],['chiyu',.54,0],['hamtaro',.63,0],['pika',.74,0],['shin',.82,0],['puglobe',.9,0]]:innerWidth>640?[['cato',.6,0],['pika',.8,0]]:[['pika',.7,0]];L.forEach(p=>pega(...p))}

/* Salvapantallas */
function salva(){const c=document.createElement('canvas');c.id='salva';c.tabIndex=0;c.setAttribute('aria-label','Salvapantallas: presiona una tecla para salir');document.body.append(c);c.focus();const g=c.getContext('2d');let vivo=true;const L=[...Array(26)].map((_,i)=>({i:i%DISCOS.length,x:Math.random()*2-1,y:Math.random()*2-1,z:Math.random()}));let a=performance.now();
 const fin=()=>{vivo=false;setTimeout(()=>c.remove());removeEventListener('keydown',fin)};setTimeout(()=>{c.onclick=fin;addEventListener('keydown',fin)},250);
 (function f(t){if(!vivo)return;const d=calma?0:(t-a)/5200;a=t;c.width=innerWidth;c.height=innerHeight;L.forEach(o=>{o.z-=d;if(o.z<=.02){o.z=1;o.x=Math.random()*2-1;o.y=Math.random()*2-1}});L.sort((p,q)=>q.z-p.z).forEach(o=>{const s=30/o.z;g.globalAlpha=Math.min(1,(1-o.z)*2.5);pon(g,o.i,c.width/2+o.x*c.width*.35/o.z-s/2,c.height/2+o.y*c.height*.35/o.z-s/2,s)});requestAnimationFrame(f)})(a)}

/* Fondos */
const F=$('#fondo'),g=F.getContext('2d');let pos=[],quieto=null,FONDO='colina';
const nubes=[[.12,.13,1.1],[.46,.08,.8],[.72,.2,1.3],[.95,.1,.9],[.3,.27,.7]];
const bola=document.createElement('canvas');bola.width=bola.height=128;{const q=bola.getContext('2d'),r=q.createRadialGradient(64,64,4,64,64,64);r.addColorStop(0,'rgba(255,255,255,.85)');r.addColorStop(.5,'rgba(255,255,255,.4)');r.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=r;q.fillRect(0,0,128,128)}
function cerro(W,H){const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');let s=1251;const rn=()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const loma=(f,a,b)=>{const y0=Math.min(...[...Array(21)].map((_,i)=>f(i/20)))*H,r=q.createLinearGradient(0,y0,W*.15,H);r.addColorStop(0,a);r.addColorStop(1,b);q.save();q.beginPath();q.moveTo(0,H);for(let i=0;i<=60;i++)q.lineTo(i/60*W,f(i/60)*H);q.lineTo(W,H);q.clip();q.fillStyle=r;q.fillRect(0,y0-2,W,H);for(let i=0;i<W*H/260;i++){const x=rn()*W,y=y0+(H-y0)*rn(),k=1+3*(y-y0)/(H-y0);q.fillStyle=rn()<.5?'rgba(255,255,140,.09)':'rgba(0,60,0,.1)';q.fillRect(x,y,k*3,k)}q.restore()};
 loma(x=>.74-.1*Math.sin(x*3.4+2.2),'#7db646','#4d8a25');loma(x=>.67+.17*Math.sin(x*3.1-.35)-.05*x,'#8fca3e','#3f8413');return c}
const PINTA={
 colina(t,W,H){if(!quieto)quieto=cerro(W,H);const r=g.createLinearGradient(0,0,0,H*.8);r.addColorStop(0,'#2a6fd6');r.addColorStop(.6,'#7fb2f0');r.addColorStop(1,'#d6e8fb');g.fillStyle=r;g.fillRect(0,0,W,H);
  nubes.forEach(([x,y,e],n)=>{const X=((x*W+t/90*(.5+e/3))%(W+500))-250;for(let i=0;i<11;i++){const w=(120+(i*53+n*31)%90)*e;g.drawImage(bola,X+(i*37+n*17)%230*e-w/2,y*H+((i*29)%46-23)*e-w*.28,w,w*.56)}});g.drawImage(quieto,0,0)},
 portadas(t,W,H){g.fillStyle='#0b1a4a';g.fillRect(0,0,W,H);const P=140,m=DISCOS.length,R=Math.ceil(H/P)+2;for(let c=0;c*P<W;c++){const al=P*m,o=((c%2?-1:1)*t/38%al+al)%al,i0=Math.floor(o/P);for(let r=0;r<=R;r++){const i=(i0+r+c*5)%m,x=c*P+10,y=r*P-o%P;pon(g,i,x,y,120);pos.push([i,x,y])}}},
 alerta(t,W,H){g.fillStyle='#0a0a0a';g.fillRect(0,0,W,H);const R=46,w=R*1.5,h=R*Math.sqrt(3);for(let c=-1;c*w<W+R;c++)for(let r=-1;r*h<H+h;r++){const x=c*w,y=r*h+(c%2?h/2:0),d=Math.hypot(x-W/2,y-H/2),k=Math.max(0,Math.sin(d/120-t/700));g.beginPath();for(let a=0;a<6;a++)g.lineTo(x+(R-3)*Math.cos(a*Math.PI/3),y+(R-3)*Math.sin(a*Math.PI/3));g.closePath();g.fillStyle=`rgba(255,${90+k*50|0},0,${.05+k*.5})`;g.fill();g.strokeStyle='rgba(255,122,0,.45)';g.stroke()}
  const b=H*.5-46;g.fillStyle='#0a0a0a';g.fillRect(0,b,W,92);g.fillStyle='#ff7a00';for(let x=-60+(t/26)%48;x<W+60;x+=48)for(const y of[b,b+82]){g.beginPath();g.moveTo(x,y);g.lineTo(x+24,y);g.lineTo(x+14,y+10);g.lineTo(x-10,y+10);g.fill()}g.font='900 44px "Arial Narrow",Impact,sans-serif';g.textAlign='center';g.fillText('PLANILLA NO IDENTIFICADA',W/2,b+61,W*.9)},
 dibujo(t,W,H){g.fillStyle='#3a6ea5';g.fillRect(0,0,W,H);const m=fondoIm;if(m){const e=Math.max(W/m.width,(H-32)/m.height);g.imageSmoothingEnabled=true;g.drawImage(m,(W-m.width*e)/2,(H-32-m.height*e)/2,m.width*e,m.height*e)}},
 canal(t,W,H){g.fillStyle='#ffe600';g.fillRect(0,0,W,H);g.save();g.translate(W/2,H/2);g.rotate(-.35);const L=W+H;for(let i=-20;i<20;i++){g.fillStyle=i%2?'#ffd500':'#fff04a';g.fillRect(-L,i*70+(t/40)%140,2*L,70)}g.restore();['#ff5a3c','#ff9d2e','#39c46a','#2aa7e0','#7a4fd0'].forEach((c,i)=>{g.strokeStyle=c;g.lineWidth=16;g.beginPath();g.arc(W*1.02,H*1.05,H*.42+i*17,0,7);g.stroke()})}};
let previo=0;function fondo(t){if(t-previo>32){previo=t;const W=innerWidth,H=innerHeight;if(F.width!=W||F.height!=H){F.width=W;F.height=H;quieto=null}pos=[];PINTA[FONDO](calma?0:t,W,H);
 const e=$('#eq');if(e){const q=e.getContext('2d');q.clearRect(0,0,60,28);for(let i=0;i<12;i++){const h=son?1+Math.floor(6*Math.abs(Math.sin(t/190*(1+i%3*.4)+i*1.8))):1;for(let j=0;j<h;j++){q.fillStyle=j>5?'#e0301e':j>3?'#ffd21f':'#28d050';q.fillRect(i*5,23-j*4,4,3)}}}}requestAnimationFrame(fondo)}
F.onclick=e=>{if(F.arrastro){F.arrastro=false;return}const q=pos.find(([i,x,y])=>e.clientX>=x&&e.clientX<x+120&&e.clientY>=y&&e.clientY<y+120);if(q){reproductor();disco(q[0])}};
const pinFondo=k=>{FONDO=k;quieto=null;try{localStorage.fondo=k}catch{}};try{if(PINTA[localStorage.fondo]&&(localStorage.fondo!='dibujo'||cargaFondoDib()))FONDO=localStorage.fondo}catch{}

/* Teto: salta sobre las ventanas, se puede arrastrar */
const FRASES=['Estoy trabajando.','No abras la planilla.','El canal amarillo cambia solo a medianoche. Mentira, es con el botón.','Arrástrame a otra ventana.','Baguette.','Prueba el clic derecho en el fondo.','¿Ya votó el consejo?'];
let teto=null;
function ponTeto(){if(teto){teto.e.remove();$('#globo')?.remove();cancelAnimationFrame(teto.r);teto=null;return}
 const e=document.createElement('button');e.id='teto';e.className='sinb';e.style.cssText='border:0;background:none;padding:0';e.setAttribute('aria-label','Teto: tocar para que hable, arrastrar para moverla');e.innerHTML='<img src="gifs/teto.gif" alt="">';document.body.append(e);
 const T=teto={e,x:innerWidth*.46,y:-140,vy:0,dir:1,mano:false,r:0};const w=()=>e.offsetWidth,h=()=>e.offsetHeight;
 const piso=()=>{let p=innerHeight-32;const c=T.x+w()/2,pie=T.y+h();for(const v of Object.values(V)){if(v.hidden||v.classList.contains('max'))continue;const r=v.getBoundingClientRect();if(c>r.left&&c<r.right&&r.top>=pie-14&&r.top>70&&r.top<p)p=r.top+3}return p};
 let an=performance.now();(function f(t){const d=Math.min(40,t-an);an=t;if(!T.mano){const p=piso()-h();if(T.y<p-1){T.vy+=d*.0022;T.y=Math.min(p,T.y+T.vy*d)}else{T.y=p;T.vy=0;if(!calma){T.x+=T.dir*d*.012;if(T.x<96)T.dir=1;if(T.x>innerWidth-w()-6)T.dir=-1}}}
  e.style.left=T.x+'px';e.style.top=T.y+'px';const b=$('#globo');if(b){b.style.left=Math.max(4,Math.min(innerWidth-b.offsetWidth-4,T.x+w()*.6))+'px';b.style.top=Math.max(4,T.y-b.offsetHeight+8)+'px'}T.r=requestAnimationFrame(f)})(an);
 let sx,sy,mov;e.onpointerdown=q=>{e.setPointerCapture(q.pointerId);T.mano=true;sx=q.clientX-T.x;sy=q.clientY-T.y;mov=0};e.onpointermove=q=>{if(!T.mano)return;mov+=Math.abs(q.movementX)+Math.abs(q.movementY);T.x=Math.max(-20,Math.min(innerWidth-w()+20,q.clientX-sx));T.y=Math.max(-20,Math.min(innerHeight-60,q.clientY-sy))};e.onpointerup=e.onpointercancel=()=>{T.mano=false;T.vy=0};
 let ult='';e.onclick=()=>{if(mov>6){mov=0;return}$('#globo')?.remove();const b=document.createElement('div');b.id='globo';b.setAttribute('role','status');b.textContent=ult=azar(FRASES.filter(x=>x!=ult));document.body.append(b);setTimeout(()=>b.remove(),3200)}}
/* Cada cierto rato alguien cruza sobre la barra de tareas */
function gato(){if(calma)return;const e=$('#gato'),[n,h]=azar([['gato',44],['joker',104],['joker',104]]);e.src=`gifs/${n}.gif`;e.style.height=h+'px';e.hidden=false;const a=e.animate([{left:'-120px'},{left:innerWidth+20+'px'}],{duration:innerWidth*5.5});a.onfinish=()=>{e.hidden=true;setTimeout(gato,25000+Math.random()*30000)}}

/* Escritorio, menú Inicio y clic derecho */
const APPS=[['Mis proyectos','carpeta',()=>proyectos()],['Reproductor','disco',reproductor],['Kong','kong',kong],['Paint','paint',paint],['Mis imágenes','imagenes',imagenes],['Mis GIF','pegatinas',misgif],['Canal de medianoche','tele',canal],['Consejo','consejo',consejo],['Messenger','msn',messenger],['Buscaplanillas','mina',mina],['Solitario','solitario',solitario],['Bloc de notas','notas',notas],['Calculadora','calc',calculadora],['Símbolo del sistema','consola',consola],['planilla-final-FINAL.xlsx','excel',planilla],['Papelera','papelera',papelera]];
APPS.forEach(([n,i,f])=>{const b=document.createElement('button');b.className='ico';b.innerHTML=`<img src="${icono(i)}" alt=""><span>${n}</span>`;b.onclick=f;$('#iconos').append(b)});
$('#inicio img').src=$('link[rel=icon]').href=icono('corazon');
const M=$('#menu'),X=$('#ctx');function cierraMenus(){M.hidden=X.hidden=true;$('#inicio').setAttribute('aria-expanded',false)}
M.innerHTML=`<header><img src="gifs/korone.gif" alt="">Renato Alvarez</header><div class="dos"><div></div><div>${[['Portafolio','mundo',REPOS.find(r=>r.id=='PORTAFOLIO-WEB').u],['GitHub','github',G.slice(0,-1)],['LinkedIn','linkedin',LINK],['Correo','carta',CORREO]].map(([n,i,u])=>`<a href="${u}" target="_blank" rel="noopener"><img src="${icono(i)}" alt="">${n}</a>`).join('')}</div></div><footer><button>Salvapantallas</button><button>Apagar</button></footer>`;
function listaMenu(todo){const D=$('.dos>div',M);D.textContent='';D.classList.toggle('todo',todo);(todo?APPS:APPS.slice(0,8)).forEach(([n,i,f])=>{const b=document.createElement('button');b.innerHTML=`<img src="${icono(i)}" alt="">${n}`;b.onclick=()=>{cierraMenus();f()};D.append(b)});const b=document.createElement('button');b.className='mas';b.textContent=todo?'◀ Volver':'Todos los programas ▶';b.onclick=()=>{listaMenu(!todo);$('button',D).focus({preventScroll:true})};D.append(b)}
listaMenu(false);
{const[a,b]=$$('footer button',M);a.onclick=()=>{cierraMenus();salva()};b.onclick=()=>{cierraMenus();Object.keys(V).forEach(cerrar);arranque()}}
$('#inicio').onclick=e=>{const h=M.hidden;cierraMenus();if(h)listaMenu(false);M.hidden=!h;e.currentTarget.setAttribute('aria-expanded',h);if(h)$('button',M).focus({preventScroll:true})};
function contexto(x,y){cierraMenus();X.textContent='';const it=(n,f)=>{const b=document.createElement('button');b.setAttribute('role','menuitem');b.textContent=n;b.onclick=()=>{cierraMenus();f()};X.append(b)};
 [['Colina','colina'],['Portadas','portadas'],['Alerta','alerta'],['Canal amarillo','canal'],...(dibujos().some(d=>d.id==lee('fondoDib',''))?[['Mi dibujo','dibujo']]:[])].forEach(([n,k])=>it((FONDO==k?'● ':'')+'Fondo: '+n,()=>k=='dibujo'?ponFondoDib(lee('fondoDib','')):pinFondo(k)));X.append(document.createElement('hr'));it(teto?'Guardar a Teto':'Llamar a Teto',ponTeto);it('Dibujar en Paint',paint);it('Pegar un GIF',()=>{pega(azar(Object.keys(GIFS)),x/innerWidth,Math.max(0,innerHeight-90-y));guardaPeg()});it('Minimizar todo',()=>{Object.values(V).forEach(v=>{v.hidden=true;v.classList.add('off')});tareas()});it('Salvapantallas',salva);it('Créditos',creditos);
 X.hidden=false;X.style.left=Math.min(x,innerWidth-X.offsetWidth-4)+'px';X.style.top=Math.min(y,innerHeight-X.offsetHeight-36)+'px';$('button',X).focus()}
let marco=null;F.onpointerdown=e=>{if(e.button||e.pointerType=='touch')return;F.setPointerCapture(e.pointerId);marco={x:e.clientX,y:e.clientY};$$('.ico.sel').forEach(b=>b.classList.remove('sel'))};
F.onpointermove=e=>{if(!marco)return;const x=Math.min(marco.x,e.clientX),y=Math.min(marco.y,e.clientY),w=Math.abs(e.clientX-marco.x),h=Math.abs(e.clientY-marco.y);if(!marco.e){if(w+h<6)return;marco.e=document.createElement('div');marco.e.id='marq';document.body.append(marco.e)}Object.assign(marco.e.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});$$('#iconos .ico').forEach(b=>{const r=b.getBoundingClientRect();b.classList.toggle('sel',r.left<x+w&&r.right>x&&r.top<y+h&&r.bottom>y)})};
F.onpointerup=F.onpointercancel=()=>{if(marco?.e){marco.e.remove();F.arrastro=true}marco=null};
F.oncontextmenu=e=>{e.preventDefault();contexto(e.clientX,e.clientY)};
addEventListener('pointerdown',e=>{if(!e.target.closest('#menu,#ctx,#inicio'))cierraMenus()});
const hora=()=>$('#hora').textContent=new Date().toLocaleTimeString('es-CL',{hour:'2-digit',minute:'2-digit',hour12:false});hora();setInterval(hora,5000);

function listo(){if(!V.pro)proyectos();if(innerWidth>1050){reproductor();frente(V.pro);tareas()}if(!teto)ponTeto();({kong,paint,solitario,gif:misgif,canal,musica:reproductor})[location.hash.slice(1)]?.()}
// globo de la barra de tareas, una sola vez
function globito(){if(lee('globito',0)||$('#tip'))return;graba('globito',1);const e=document.createElement('div');e.id='tip';e.setAttribute('role','status');e.innerHTML='<b>Paint instalado</b><button aria-label="Cerrar">×</button><p>Lo que dibujes queda guardado en este navegador.</p>';document.body.append(e);const f=()=>e.remove();$('button',e).onclick=q=>{q.stopPropagation();f()};e.onclick=()=>{f();paint()};setTimeout(f,12000)}
setTimeout(globito,14000);
function arranque(){const a=document.createElement('button');a.id='arranque';a.setAttribute('aria-label','Iniciando, toca para saltar');a.innerHTML='<span>renato<sup>.exe</sup></span><div><i></i></div>';document.body.append(a);let ya;const f=()=>{if(ya)return;ya=1;a.remove();listo()};a.onclick=f;setTimeout(f,calma?0:1700)}
requestAnimationFrame(fondo);setTimeout(gato,9000);location.hash=='#listo'?listo():arranque();
