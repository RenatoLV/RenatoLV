/* Kong: trepar cinco pisos esquivando barriles hasta llegar donde está Teto */
const KA=480,KH=432,TRAMO=[[0,480],[44,480],[0,436],[44,480],[0,436],[150,290]],ESCALAS=[[0,400],[1,96],[1,230],[2,384],[2,300],[3,110],[3,200],[4,272]];
const piso=(i,x)=>i==5?84:!i?414:402-i*66+12*(i%2?1-x/KA:x/KA);
const HOJA=new Image();HOJA.src=(window.RUTA||'')+'gifs/kong.png';
function partida(){
 const E={estado:'inicio',puntos:0,vidas:3,nivel:1,t:0,mejor:0,tecla:{}};try{E.mejor=+localStorage.kong||0}catch{}
 const J=()=>({x:190,y:414,i:0,vy:0,aire:false,esc:null,dir:1,mov:0});
 const puesta=todo=>{E.j=J();E.b=[];E.lanza=1.2;E.brazo=0;E.poder=0;E.t=0;if(todo){E.bono=5000;E.cosas=[{n:'llave',i:1,x:452},{n:'llave',i:3,x:452},{n:'smile',i:2,x:24}]}};
 E.nueva=()=>{E.puntos=0;E.vidas=3;E.nivel=1;puesta(true);E.estado='juega'};puesta(true);
 const suma=(n,x,y)=>{E.puntos+=n;E.aviso={n,x,y,t:.8};if(E.puntos>E.mejor){E.mejor=E.puntos;try{localStorage.kong=E.mejor}catch{}}};
 E.paso=d=>{
  if(E.estado=='pausa')return;
  E.t+=d;if(E.aviso&&(E.aviso.t-=d)<=0)E.aviso=null;
  if(E.estado=='cae'){if(E.t>1.5){if(!E.vidas)E.estado='fin';else{puesta();E.estado='juega'}}return}
  if(E.estado=='gana'){if(E.t>1.8){E.nivel++;puesta(true);E.estado='juega'}return}
  if(E.estado!='juega')return;
  E.tecla.sal=Math.max(0,(E.tecla.sal||0)-d); // el salto queda pedido un instante, aunque el toque sea corto
  const j=E.j,k=E.tecla,lado=(k.der?1:0)-(k.izq?1:0);E.bono=Math.max(0,E.bono-d*60);E.poder=Math.max(0,E.poder-d);
  if(j.esc!=null){const v=(k.aba?1:0)-(k.arr?1:0);j.y+=v*78*d;j.mov+=Math.abs(v)*d;if(j.y<=piso(j.i+1,j.x)){j.i++;j.esc=null;j.y=piso(j.i,j.x)}else if(j.y>=piso(j.i,j.x)){j.esc=null;j.y=piso(j.i,j.x)}}
  else{
   if(lado){j.dir=lado;j.mov+=d}else j.mov=0;const[a,b]=TRAMO[j.i];j.x=Math.max(a+12,Math.min(b-12,j.x+lado*98*d));
   if(j.aire){j.y+=j.vy*d;j.vy+=620*d;if(j.vy>0&&j.y>=piso(j.i,j.x)){j.aire=false;j.y=piso(j.i,j.x)}}
   else{j.y=piso(j.i,j.x);const cerca=i=>ESCALAS.find(e=>e[0]==i&&Math.abs(e[1]-j.x)<10);
    if(k.sal){j.aire=true;j.vy=-212;k.sal=0}
    else if(k.arr&&cerca(j.i)){j.x=cerca(j.i)[1];j.esc=1;j.mov=0;j.y-=1}
    else if(k.aba&&cerca(j.i-1)){j.x=cerca(j.i-1)[1];j.i--;j.esc=1;j.mov=0;j.y+=2}}}
  if(j.i==5){suma(1000+Math.round(E.bono/100)*100,j.x,j.y-50);E.estado='gana';E.t=0;return}
  E.cosas=E.cosas.filter(c=>{if(c.i!=j.i||Math.abs(c.x-j.x)>18||j.esc!=null)return true;if(c.n=='smile')E.poder=7;suma(c.n=='smile'?200:300,j.x,j.y-46)});
  E.brazo=Math.max(0,E.brazo-d);if((E.lanza-=d)<=0){E.lanza=Math.max(1.3,3-.3*E.nivel)*(.8+Math.random()*.5);E.brazo=.45;E.b.push({x:84,i:4,y:piso(4,84)-9,a:0,f:'rueda',v:92+8*Math.min(6,E.nivel)})}
  E.b=E.b.filter(b=>{
   if(b.f=='rueda'){const s=b.i%2?-1:1,x0=b.x;b.x+=s*b.v*d;b.a+=s*b.v*d/9;b.y=piso(b.i,b.x)-9;const[l,r]=TRAMO[b.i];
    if(!b.i){if(b.x>KA+12)return false}else if(b.x<l-6||b.x>r+6){b.f='cae';b.vy=0;b.i--}
    else for(const[i,x]of ESCALAS)if(i==b.i-1&&(x0-x)*(b.x-x)<=0&&x0!=x&&Math.random()<.2){b.f='baja';b.x=x;b.i--;break}}
   else{b.f=='cae'?b.y+=(b.vy+=500*d)*d:b.y+=85*d;b.a+=6*d;if(b.y>=piso(b.i,b.x)-9)b.f='rueda'}
   const dx=Math.abs(b.x-j.x);
   if(dx<13&&b.y>j.y-34&&b.y<j.y+5&&E.estado=='juega'){if(E.poder){suma(200,b.x,b.y-10);return false}E.vidas--;E.estado='cae';E.t=0}
   else if(j.aire&&!b.p&&b.i==j.i&&dx<8&&b.y>j.y){b.p=1;suma(100,j.x,j.y-46)}
   return true})};
 return E}
function pintaKong(g,E,t){
 const s=(n,k,x,y,inv)=>{const[a,b,w,h]=ATLAS[n][k%ATLAS[n].length];g.save();g.translate(Math.round(x),Math.round(y));if(inv)g.scale(-1,1);g.drawImage(HOJA,a,b,w,h,-(w>>1),-h,w,h);g.restore()};
 g.imageSmoothingEnabled=false;g.fillStyle='#0b1330';g.fillRect(0,0,KA,KH);g.fillStyle='#24357c';for(let i=0;i<40;i++)g.fillRect((i*137)%KA,(i*89)%400,2,2);
 for(const[i,x]of ESCALAS){const a=piso(i+1,x),b=piso(i,x);g.fillStyle='#33c3f0';g.fillRect(x-9,a,3,b-a);g.fillRect(x+6,a,3,b-a);for(let y=b-6;y>a;y-=9)g.fillRect(x-9,y,18,2)}
 TRAMO.forEach(([a,b],i)=>{for(let x=a;x<b;x+=8){const y=Math.round(piso(i,x+4)),w=Math.min(8,b-x);g.fillStyle='#d02f48';g.fillRect(x,y,w,3);g.fillRect(x,y+10,w,3);g.fillStyle='#8a1c30';g.fillRect(x+(x>>3)%2*Math.min(5,w-3),y+3,3,7);g.fillStyle='#ff8296';g.fillRect(x,y,w,1)}});
 s('teto',Math.floor(t*9),200,84);
 if(E.brazo)s('lanza',[0,4,1][Math.min(2,Math.floor((.45-E.brazo)/.15))],44,piso(4,40));else s('pecho',E.lanza<.5?1:Math.floor(t*4)%2*3,40,piso(4,40));
 for(const c of E.cosas)s(c.n,Math.floor(t*9),c.x,piso(c.i,c.x)-6-Math.round(2*Math.sin(t*4)));
 for(const b of E.b){g.save();g.translate(Math.round(b.x),Math.round(b.y));if(b.f=='baja'){g.fillStyle='#3b2410';g.fillRect(-11,-8,22,16);g.fillStyle='#b8702c';g.fillRect(-10,-7,20,14);g.fillStyle='#55555f';g.fillRect(-7,-8,3,16);g.fillRect(4,-8,3,16)}
  else{g.rotate(b.a);g.fillStyle='#3a3a44';g.beginPath();g.arc(0,0,10,0,7);g.fill();g.fillStyle='#b8702c';g.beginPath();g.arc(0,0,8,0,7);g.fill();g.fillStyle='#6e3d12';g.fillRect(-7,-3,14,1);g.fillRect(-7,2,14,1);g.fillStyle='#e09a4a';g.fillRect(-2,-7,3,4)}g.restore()}
 const j=E.j,inv=j.dir<0;if(E.poder&&(E.poder>2||t*8%2<1)){g.fillStyle='rgba(255,210,31,.35)';g.beginPath();g.arc(j.x,j.y-20,27,0,7);g.fill()}
 if(E.estado=='cae')s('cae',Math.floor(E.t*8),j.x,j.y,inv);else if(E.estado=='gana')s('salta',5+Math.floor(E.t*6)%4,j.x,j.y);else if(j.esc!=null)s('trepa',1+Math.floor(j.mov*10)%9,j.x-2,j.y);else if(j.aire)s('salta',j.vy<-60?4:j.vy<80?5:9,j.x,j.y,inv);else if(j.mov)s('corre',Math.floor(j.mov*20),j.x,j.y,inv);else s('quieto',Math.floor(t*7),j.x,j.y,inv);
 g.font='700 13px Tahoma,Verdana,sans-serif';g.textAlign='left';g.fillStyle='#fff';g.fillText(`Puntos ${E.puntos}`,8,18);g.fillText(`Nivel ${E.nivel}`,8,34);g.textAlign='right';g.fillText(`Récord ${E.mejor}`,KA-8,18);g.fillText(`Vidas ${E.vidas}`,KA-8,34);g.fillStyle='#ffd21f';g.fillText(`Bono ${Math.round(E.bono/100)*100}`,KA-8,50);
 g.textAlign='center';if(E.aviso)g.fillText('+'+E.aviso.n,E.aviso.x,E.aviso.y-(1-E.aviso.t)*14);
 const cartel={inicio:['KONG','Teto está arriba. Esquiva los barriles.'],fin:['FIN DEL JUEGO',`Hiciste ${E.puntos} puntos.`],gana:['LLEGASTE','El que sigue viene más rápido.'],pausa:['PAUSA','P para seguir.']}[E.estado];
 if(cartel){g.fillStyle='rgba(5,8,28,.82)';g.fillRect(0,166,KA,92);g.fillStyle='#ffd21f';g.font='900 32px "Arial Black",Impact,sans-serif';g.fillText(cartel[0],KA/2,208);g.fillStyle='#fff';g.font='15px Tahoma,Verdana,sans-serif';g.fillText(cartel[1],KA/2,236)}}
function kong(){
 const nuevo=!V.kong,v=ventana('kong','Kong','kong',`<canvas width="${KA}" height="${KH}" tabindex="0" aria-label="Juego Kong: flechas para moverse, espacio para saltar"></canvas><div class="mandos"><button class="b" data-k="izq" aria-label="Izquierda">◀</button><button class="b" data-k="der" aria-label="Derecha">▶</button><button class="b" data-k="arr" aria-label="Subir">▲</button><button class="b" data-k="aba" aria-label="Bajar">▼</button><button class="b" data-k="sal">Saltar</button></div><div class="fin"><button class="b" id="jk">Jugar</button><span class="ayuda">Flechas o WASD, espacio para saltar, P para pausar</span></div>`,{w:486,x:innerWidth*.3,y:14,cl:'kong'});if(!nuevo)return;
 const c=$('canvas',v),g=c.getContext('2d'),E=v.E=partida(),bo=$('#jk',v),MAPA={ArrowLeft:'izq',a:'izq',ArrowRight:'der',d:'der',ArrowUp:'arr',w:'arr',ArrowDown:'aba',s:'aba',' ':'sal'};let r,an=performance.now(),resto=0;
 const fuera=()=>v.hidden||v.classList.contains('off'),pausa=()=>{E.estado=E.estado=='juega'?'pausa':E.estado=='pausa'?'juega':E.estado;E.tecla={}};
 bo.onclick=()=>{E.estado=='pausa'||E.estado=='juega'?pausa():/inicio|fin/.test(E.estado)&&E.nueva();c.focus({preventScroll:true})};
 const tecla=e=>{const si=e.type=='keydown',q=e.key.length==1?e.key.toLowerCase():e.key,k=MAPA[q];if(!si){if(k&&k!='sal')E.tecla[k]=false;return}
  if(fuera()||e.ctrlKey||e.altKey||e.metaKey)return;if(q=='p')return e.repeat||pausa();if(!k||(k=='sal'&&document.activeElement?.tagName=='BUTTON'))return;e.preventDefault();if(e.repeat)return;if(k=='sal'&&/inicio|fin/.test(E.estado))return E.nueva();E.tecla[k]=k=='sal'?.13:true};
 addEventListener('keydown',tecla);addEventListener('keyup',tecla);v.fin=()=>{cancelAnimationFrame(r);removeEventListener('keydown',tecla);removeEventListener('keyup',tecla)};
 $$('[data-k]',v).forEach(b=>{const k=b.dataset.k;b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);if(/inicio|fin/.test(E.estado))return E.nueva();E.tecla[k]=k=='sal'?.13:true};b.onpointerup=b.onpointercancel=()=>{if(k!='sal')E.tecla[k]=false};b.oncontextmenu=e=>e.preventDefault()});
 (function f(t){r=requestAnimationFrame(f);const d=Math.min(.1,Math.max(0,(t-an)/1000));an=t;if(E.estado=='juega'&&(fuera()||document.hidden))pausa();for(resto+=d;resto>=1/120;resto-=1/120)E.paso(1/120);pintaKong(g,E,t/1000);const n={pausa:'Seguir',fin:'Otra vez',inicio:'Jugar'}[E.estado]||'Pausar';if(bo.textContent!=n)bo.textContent=n})(an);
 c.focus({preventScroll:true})}
