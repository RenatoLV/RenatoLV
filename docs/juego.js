/* Kong: cuatro pantallas para llegar donde está Teto.
   El estado E son datos simples; paso(E,d) lo avanza y pintaKong(g,E,t) lo dibuja. */
const KA=480,KH=432,META=[150,84,290,84];
// P: plataformas [x1,y1,x2,y2,velocidad de cinta] · L: escaleras [x, arriba, abajo], con número de plataforma o altura · A: ascensores
const NIVELES=[
{n:'Vigas',m:'25 m',P:[[0,414,480,414],[44,347,480,336],[0,270,436,281],[44,215,480,204],[0,138,436,149],META],L:[[400,1,0],[96,2,1],[230,2,1],[384,3,2],[300,3,2],[110,4,3],[200,4,3],[272,5,4]],
 kong:[40,4],teto:[200,5],meta:5,ini:[190,0],cosas:[['martillo',330,1],['martillo',150,3],['llave',456,1],['llave',456,3]],col:['#d02f48','#8a1c30','#ff8296','#33c3f0']},
{n:'Cintas',m:'50 m',P:[[0,414,480,414],[20,346,460,346,-40],[0,278,196,278],[284,278,480,278],[20,210,460,210,40],[0,144,480,144],META],L:[[60,1,0],[420,1,0],[150,2,1],[330,3,1],[36,4,2],[444,4,3],[130,5,4],[350,5,4],[272,6,5]],
 kong:[40,5],teto:[200,6],meta:6,ini:[240,0],cosas:[['martillo',90,2],['llave',462,3],['llave',462,5],['smile',240,1]],fuego:[[400,3],[440,5]],col:['#e08a2e','#7a4310','#ffd27a','#9be37a']},
{n:'Ascensores',m:'75 m',P:[[0,414,72,414],[0,330,72,330],[136,372,216,372],[136,280,216,280],[280,372,340,372],[352,340,412,340],[424,306,480,306],[330,222,480,222],[0,144,440,144],META],L:[[30,1,0],[176,3,2],[440,7,6],[350,8,7],[272,9,8]],
 A:[[82,126,-36],[226,270,36]],kong:[40,8],teto:[200,9],meta:9,ini:[24,0],cosas:[['llave',20,1],['llave',204,3],['smile',468,7]],fuego:[[380,7],[160,3]],col:['#2fa84a','#17572a','#9be8a8','#ffd21f']},
{n:'Remaches',m:'100 m',P:[[0,414,480,414],...[[20,460,346],[40,440,278],[60,420,210],[80,400,144]].flatMap(([a,b,y])=>[[a,y,135,y],[135,y,165,y,0,1],[165,y,315,y],[315,y,345,y,0,1],[345,y,b,y]]),[190,92,290,92],[330,92,400,92]],
 L:[[40,346,414],[240,346,414],[440,346,414],[60,278,346],[240,278,346],[420,278,346],[100,210,278],[240,210,278],[380,210,278],[110,144,210],[240,144,210],[370,144,210]],
 kong:[240,21],teto:[365,22],ini:[24,0],cosas:[['martillo',420,5],['martillo',90,11],['llave',240,3],['llave',240,13]],fuego:[[200,8],[290,13],[380,20]],col:['#2f74c0','#163a66','#9cc8ff','#ff7ad0']}];
const alt=(p,x)=>p.y1+(p.y2-p.y1)*(x-p.x1)/(p.x2-p.x1);
const rnd=E=>{E.sem=E.sem+0x6D2B79F5|0;let t=Math.imul(E.sem^E.sem>>>15,1|E.sem);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const bajo=(E,x,y,e=4)=>E.P.findIndex(p=>!p.no&&x>=p.x1-6&&x<=p.x2+6&&Math.abs(alt(p,x)-y)<=e);
const suelta=(E,o,d,g)=>{const y0=o.y;o.y+=o.vy*d;o.vy+=g*d;return o.vy<0?-1:E.P.findIndex(p=>!p.no&&o.x>=p.x1-6&&o.x<=p.x2+6&&y0<=alt(p,o.x)+3&&o.y>=alt(p,o.x))};
const chispas=(E,x,y,c,n=10)=>{for(let i=0;i<n;i++)E.f.push({x,y,vx:(rnd(E)-.5)*190,vy:-rnd(E)*170,t:.5+rnd(E)*.35,c})};
const suma=(E,n,x,y)=>{E.puntos+=n;E.avisos.push({n,x,y,t:.9});if(E.puntos>E.mejor)E.mejor=E.puntos};
function monta(E,n,todo){
 const N=NIVELES[n%4],h=v=>v<30?null:v;E.n=n%4;E.estado=todo?'entra':'juega';E.t=0;E.b=[];E.f=[];E.avisos=[];E.maza=E.brazo=E.tiembla=0;E.lanza=1.4;E.reloj=0;
 if(todo){E.P=N.P.map(([x1,y1,x2,y2,v,rem])=>({x1,y1,x2,y2,v:v||0,rem}));E.L=N.L.map(([x,a,b])=>({x,y1:h(a)??alt(E.P[a],x),y2:h(b)??alt(E.P[b],x)}));E.bono=5000;E.cosas=N.cosas.map(([n,x,p])=>({n,x,y:alt(E.P[p],x)}));
  for(const[x1,x2,vy]of N.A||[])for(let k=0;k<3;k++){const y=190+k*86;E.P.push({x1,x2,y1:y,y2:y,v:0,vy})}}
 const F=N.fuego||[];F.slice(0,Math.min(F.length,(E.n==3?2:1)+E.ronda)).forEach(([x,p])=>E.b.push({t:'fuego',x,y:alt(E.P[p],x),dir:1,e:-1,k:x}));
 const[x,p]=N.ini;E.j={x,y:alt(E.P[p],x),vy:0,p,e:-1,dir:1,mov:0,quieto:0,alto:0,polvo:0}}
function partida(){const E={puntos:0,mejor:0,vidas:3,ronda:0,sem:Date.now()|0,ev:[],tecla:{}};monta(E,0,true);E.estado='inicio';return E}
function empieza(E,n=0){Object.assign(E,{puntos:0,vidas:3,ronda:0,tecla:{}});monta(E,n,true)}
function golpea(E){if(E.estado!='juega')return;E.vidas--;E.estado='cae';E.t=0;E.maza=0;E.tiembla=.3;E.ev.push('golpe');chispas(E,E.j.x,E.j.y-20,'#fff')}
function logra(E){suma(E,1000+Math.round(E.bono/100)*100,E.j.x,E.j.y-50);E.estado='gana';E.t=0;E.b.forEach(b=>chispas(E,b.x,b.y-9,'#ffd21f',5));E.b=[];E.maza=0;E.ev.push('gana')}
function paso(E,d){
 if(/inicio|pausa|fin/.test(E.estado))return;
 E.t+=d;E.reloj+=d;E.tiembla=Math.max(0,E.tiembla-d);
 E.avisos=E.avisos.filter(a=>(a.t-=d)>0);E.f=E.f.filter(f=>{f.x+=f.vx*d;f.y+=f.vy*d;f.vy+=520*d;return(f.t-=d)>0});
 if(E.estado=='entra'){if(E.t>1.7){E.estado='juega';E.t=0}return}
 if(E.estado=='cae'){const j=E.j;if(j.y<414&&E.t>.25){j.vy=Math.min(260,j.vy+500*d);const p=bajo(E,j.x,j.y,5);if(p<0)j.y+=Math.max(0,j.vy)*d;else j.vy=0}if(E.t>2){if(!E.vidas){E.estado='fin';E.ev.push('fin')}else monta(E,E.n)}return}
 if(E.estado=='gana'){if(E.n==3&&E.t>.7&&!E.derrumbe){E.derrumbe=1;E.tiembla=.9;E.ev.push('golpe')}if(E.t>(E.n==3?4.2:2.6)){E.derrumbe=0;if(E.n==3)E.ronda++;monta(E,E.n+1,true)}return}
 const N=NIVELES[E.n],j=E.j,k=E.tecla,lado=(k.der?1:0)-(k.izq?1:0),rap=1+E.ronda*.18;
 k.sal=Math.max(0,(k.sal||0)-d);E.bono=Math.max(0,E.bono-d*55);if(E.maza&&!(E.maza=Math.max(0,E.maza-d)))E.ev.push('suelta');
 E.P.forEach((p,i)=>{if(!p.vy)return;p.y1=p.y2+=p.vy*d;if(p.y1<188||p.y1>446){p.y1=p.y2=p.vy<0?446:188;if(j.p==i){j.p=-1;j.vy=0;j.alto=j.y}}});
 if(E.n==1&&(E.gira=(E.gira??6)-d)<0){E.gira=6;E.P[4].v*=-1}
 // Diddy
 if(j.e>=0){const e=E.L[j.e],v=(k.aba?1:0)-(k.arr?1:0);j.y+=v*80*d;j.mov+=Math.abs(v)*d;if(j.y<=e.y1){j.y=e.y1;j.e=-1}else if(j.y>=e.y2){j.y=e.y2;j.e=-1}if(j.e<0){j.p=bajo(E,j.x,j.y);j.mov=0}}
 else{
  if(lado){j.dir=lado;j.mov+=d;j.quieto=0}else{j.mov=0;j.quieto+=d}j.x+=lado*98*d;
  if(j.p>=0){const p=E.P[j.p];j.x+=p.v*d;if(p.rem)p.rem=2;let q=!p.no&&j.x>=p.x1&&j.x<=p.x2?j.p:bajo(E,j.x,p.y1==p.y2?p.y1:alt(p,j.x));
   if(q<0){j.p=-1;j.vy=0;j.alto=j.y}else{j.p=q;j.y=alt(E.P[q],j.x);const busca=c=>E.L.findIndex(e=>Math.abs(e.x-j.x)<10&&Math.abs(e[c]-j.y)<4);let e;
    if(k.sal&&!E.maza){j.p=-1;j.vy=-212;j.alto=j.y;k.sal=0;E.ev.push('salta')}
    else if(k.arr&&!E.maza&&(e=busca('y2'))>=0){j.e=e;j.x=E.L[e].x;j.y-=1;j.p=-1;j.mov=0}
    else if(k.aba&&!E.maza&&(e=busca('y1'))>=0){j.e=e;j.x=E.L[e].x;j.y+=2;j.p=-1;j.mov=0}}}
  else{const q=suelta(E,j,d,620);if(q>=0){j.y=alt(E.P[q],j.x);j.p=q;j.polvo=.25;if(j.y-j.alto>80)golpea(E)}else if(j.y>KH+30)golpea(E)}
  j.x=Math.max(10,Math.min(KA-10,j.x))}
 j.polvo=Math.max(0,j.polvo-d);if(E.estado!='juega')return;
 if(N.meta&&j.p==N.meta)return logra(E);
 E.P.forEach((p,i)=>{if(p.rem==2&&j.p!=i&&!p.no){p.no=1;suma(E,100,(p.x1+p.x2)/2,p.y1-20);chispas(E,(p.x1+p.x2)/2,p.y1,'#ffd21f',7);E.ev.push('moneda')}});
 if(E.n==3&&E.P.every(p=>!p.rem||p.no))return logra(E);
 E.cosas=E.cosas.filter(c=>{if(Math.abs(c.x-j.x)>17||c.y<j.y-34||c.y>j.y+40||j.e>=0||c.y>j.y+38)return true;
  if(c.n=='martillo'){E.maza=9;E.ev.push('maza')}else if(c.n=='smile'){E.vidas++;E.avisos.push({n:'vida',x:j.x,y:j.y-46,t:1.2});E.ev.push('moneda')}else{suma(E,300,j.x,j.y-46);E.ev.push('moneda')}return false});
 // lo que lanza cada pantalla
 E.brazo=Math.max(0,E.brazo-d);
 if(E.n!=3&&(E.lanza-=d)<=0){const az=.8+rnd(E)*.5;
  if(E.n==0){E.lanza=Math.max(1.3,2.8/rap)*az;E.brazo=.5;E.cuenta=(E.cuenta||0)+1;E.b.push({t:'barril',x:84,y:alt(E.P[4],84),dir:1,a:0,vy:0,v:98*rap,azul:E.cuenta%6==1,f:'rueda'})}
  if(E.n==1){E.lanza=2.7/rap*az;const i=rnd(E)<.55?1:4,p=E.P[i];E.b.push({t:'planilla',x:p.v>0?p.x1:p.x2,y:p.y1,p:i})}
  if(E.n==2){E.lanza=2.9/rap*az;E.brazo=.5;E.b.push({t:'resorte',x:77,x0:77,y:144,vy:0,f:'bota'})}}
 E.b=E.b.filter(b=>{
  if(b.y>KH+20)return false;
  if(b.t=='barril'){
   if(b.f=='rueda'){const x0=b.x;b.x+=b.dir*b.v*d;b.a+=b.dir*b.v*d/9;const p=bajo(E,b.x,b.y);if(b.x>KA+14||b.x<-14)return false;if(p<0){b.f='cae';b.vy=0}
    else{b.y=alt(E.P[p],b.x);for(const e of E.L)if(Math.abs(e.y1-b.y)<4&&(x0-e.x)*(b.x-e.x)<=0&&x0!=e.x&&rnd(E)<.22){b.f='baja';b.x=e.x;b.hasta=e.y2;break}}}
   else{let p=-1;if(b.f=='baja'){b.y+=88*d;if(b.y>=b.hasta){b.y=b.hasta;p=bajo(E,b.x,b.y)}}else p=suelta(E,b,d,560);b.a+=6*d;
    if(p>=0){const q=E.P[p];b.y=alt(q,b.x);b.f='rueda';b.dir=q.y2>q.y1?1:q.y2<q.y1?-1:b.x<240?1:-1;if(b.azul&&p==0&&E.b.filter(o=>o.t=='fuego').length<1+E.ronda){b.t='fuego';b.e=-1;b.k=b.x;chispas(E,b.x,b.y,'#ff8214')}}}}
  else if(b.t=='planilla'){const p=E.P[b.p];b.x+=p.v*d;if(b.x<p.x1-8||b.x>p.x2+8)return false}
  else if(b.t=='resorte'){if(b.f=='bota'){b.x+=112*d;const u=((b.x-b.x0)%78)/78;b.y=144-4*50*u*(1-u);if(b.x>452){b.f='cae';b.vy=60}}else{b.y+=b.vy*d;b.vy+=420*d;if(b.y>KH+20)return false}}
  else{const v=(E.maza?26:44)*rap;if(b.e>=0){const e=E.L[b.e];b.y+=b.s*34*rap*d;if(b.y<=e.y1||b.y>=e.y2){b.y=b.y<=e.y1?e.y1:e.y2;b.e=-1}}
   else{const x0=b.x;b.x+=b.dir*v*d;let p=bajo(E,b.x+b.dir*7,b.y);if(p<0){b.dir*=-1;b.x=x0;p=bajo(E,b.x,b.y,8)}if(p<0)return false;if(!E.P[p].vy)b.y=alt(E.P[p],b.x);if(rnd(E)<.35*d)b.dir*=-1;
    const e=E.L.findIndex(e=>(x0-e.x)*(b.x-e.x)<=0&&x0!=e.x&&e.y1>90&&(Math.abs(e.y1-b.y)<4||Math.abs(e.y2-b.y)<4));if(e>=0&&rnd(E)<.3){b.e=e;b.x=E.L[e].x;b.s=Math.abs(E.L[e].y1-b.y)<4?1:-1;b.y+=b.s}}}
  const dx=b.x-j.x;
  if(E.maza&&Math.abs(dx-j.dir*20)<21&&Math.abs(b.y-j.y)<24||E.maza&&Math.abs(dx)<17&&b.y>j.y-62&&b.y<j.y-20){suma(E,b.t=='fuego'?500:300,b.x,b.y-14);chispas(E,b.x,b.y-9,b.t=='fuego'?'#ff8214':b.t=='planilla'?'#2fa84a':'#b8702c',14);E.tiembla=.08;E.ev.push('rompe');return false}
  if(Math.abs(dx)<13&&b.y>j.y-25&&b.y<j.y+14)golpea(E);
  else if(j.p<0&&j.e<0&&!b.pt&&Math.abs(dx)<9&&b.y>=j.y+14&&b.y<j.y+46){b.pt=1;suma(E,100,j.x,j.y-46);E.ev.push('moneda')}
  return true})}

/* Dibujo */
const HOJA=new Image();HOJA.src=(window.RUTA||'')+'gifs/kong.png';
let fondoK,claveK;
function viga(g,x1,x2,y,C){for(let x=x1;x<x2;x+=8){const Y=Math.round(y(x+4)),w=Math.min(8,x2-x);g.fillStyle=C[0];g.fillRect(x,Y,w,3);g.fillRect(x,Y+10,w,3);g.fillStyle=C[1];g.fillRect(x+(x>>3)%2*Math.max(0,Math.min(5,w-3)),Y+3,3,7);g.fillStyle=C[2];g.fillRect(x,Y,w,1)}}
function escenario(E){const N=NIVELES[E.n],C=N.col,c=document.createElement('canvas');c.width=KA;c.height=KH;const g=c.getContext('2d');g.fillStyle='#0b1330';g.fillRect(0,0,KA,KH);
 g.fillStyle='#24357c';for(let i=0;i<40;i++)g.fillRect((i*137)%KA,(i*89)%300,2,2);
 for(let i=0;i<16;i++){const x=i*31-6,h=60+(i*53+E.n*37)%110;g.fillStyle=i%2?'#111c47':'#0f1839';g.fillRect(x,KH-h,29,h);g.fillStyle='#2b3a75';for(let y=KH-h+7;y<KH-22;y+=12)for(let a=0;a<3;a++)if((i*7+y+a*5)%4==0)g.fillRect(x+5+a*8,y,3,5)}
 for(const e of E.L){g.fillStyle=C[3];g.fillRect(e.x-9,e.y1,3,e.y2-e.y1);g.fillRect(e.x+6,e.y1,3,e.y2-e.y1);for(let y=e.y2-6;y>e.y1;y-=9)g.fillRect(e.x-9,y,18,2)}
 for(const[a,b]of N.A||[]){g.fillStyle='#3a4a8a';g.fillRect((a+b)/2-1,186,2,KH-186);g.fillStyle='#6d7ec4';g.fillRect((a+b)/2-7,180,14,7)}
 E.P.forEach(p=>{if(!p.vy&&!p.no&&!p.v&&!p.rem)viga(g,p.x1,p.x2,x=>alt(p,x),C)});return c}
function pintaKong(g,E,t){
 const N=NIVELES[E.n],C=N.col,j=E.j,clave=E.n+'/'+(E.P.length);
 const s=(n,k,x,y,inv,giro)=>{const L=ATLAS[n],[a,b,w,h]=L[(k%L.length+L.length)%L.length];g.save();g.translate(Math.round(x),Math.round(y));if(giro){g.translate(0,-h/2);g.rotate(giro);g.translate(0,h/2)}if(inv)g.scale(-1,1);g.drawImage(HOJA,a,b,w,h,-(w>>1),-h,w,h);g.restore()};
 if(clave!=claveK){fondoK=escenario(E);claveK=clave}
 g.imageSmoothingEnabled=false;g.save();if(E.tiembla)g.translate(Math.round(Math.sin(t*90)*3),Math.round(Math.cos(t*70)*2));g.drawImage(fondoK,0,0);
 const der=E.n==3&&E.estado=='gana'?Math.max(0,E.t-.7):0;
 E.P.forEach(p=>{if(p.vy){g.fillStyle='#ffd21f';g.fillRect(p.x1,p.y1,p.x2-p.x1,4);g.fillStyle='#8a6a00';g.fillRect(p.x1,p.y1+4,p.x2-p.x1,5);g.fillStyle='#fff3a0';g.fillRect(p.x1,p.y1,p.x2-p.x1,1)}
  else if(p.v){const y=p.y1;g.fillStyle='#55555f';g.fillRect(p.x1,y,p.x2-p.x1,12);g.fillStyle='#8d8d99';g.fillRect(p.x1,y,p.x2-p.x1,2);g.fillStyle=C[0];const o=((t*p.v)%12+12)%12;for(let x=p.x1+o;x<p.x2-5;x+=12)g.fillRect(Math.round(x),y+3,6,6);g.fillStyle=C[2];for(const x of[p.x1,p.x2-10]){g.beginPath();g.arc(x+5,y+6,7,0,7);g.fill()}g.fillStyle=C[1];for(const x of[p.x1,p.x2-10]){const a=t*p.v/7;g.fillRect(Math.round(x+5+4*Math.cos(a)-1),Math.round(y+6+4*Math.sin(a)-1),3,3)}}
  else if(p.rem&&!p.no){viga(g,p.x1,p.x2,()=>p.y1,C);g.fillStyle='#ffd21f';g.fillRect(p.x1+9,p.y1-4,12,5);g.fillRect(p.x1+12,p.y1+1,6,12);g.fillStyle=p.rem==2?'#fff':'#fff3a0';g.fillRect(p.x1+10,p.y1-3,5,1)}});
 // Teto y Kong
 const[tx,tp]=N.teto,ty=alt(E.P[tp],tx);s('teto',Math.floor(t*12),tx,ty);
 if(E.estado=='gana'){const u=Math.min(1,E.t*2);g.fillStyle='#ff4fa0';const x=tx+30,y=ty-50-8*u;g.fillRect(x-6,y-4,5,5);g.fillRect(x+1,y-4,5,5);g.fillRect(x-6,y-1,12,4);g.fillRect(x-4,y+3,8,3);g.fillRect(x-2,y+6,4,2)}
 else if(E.estado=='juega'&&t%5<1.3){g.fillStyle='#fff';g.fillRect(tx+22,ty-62,48,17);g.fillRect(tx+20,ty-50,6,6);g.fillStyle='#d02f48';g.font='700 11px Tahoma,Verdana,sans-serif';g.textAlign='center';g.fillText('¡Aquí!',tx+46,ty-50)}
 const[kx,kp]=N.kong,ky=alt(E.P[kp],kx);
 if(der){const y=Math.min(414,ky+300*der*der);s('furia',Math.floor(t*10),kx,y,false,y<414?der*7:Math.PI);if(y>=414)for(let i=0;i<4;i++){g.fillStyle='#ffd21f';g.fillRect(Math.round(kx+26*Math.cos(t*5+i*1.57)),Math.round(372+6*Math.sin(t*5+i*1.57)),4,4)}}
 else if(E.estado=='gana')s('golpe',Math.floor(t*9),kx,ky);
 else if(E.estado=='cae'||E.n==3)s('furia',[0,1,2,3,4,3,2,1][Math.floor(t*9)%8],kx,ky,E.n==3&&j.x<kx);
 else if(E.brazo)s('lanza',[1,2,3,0,4][Math.min(4,Math.floor((.5-E.brazo)*10))],kx+4,ky);
 else if(E.lanza<.35&&E.n!=1)s('golpe',Math.floor((.35-E.lanza)*14),kx,ky);
 else s('pecho',[0,1,2,3,4,3,2,1][Math.floor(t*7)%8],kx,ky);
 if(E.n==0)for(const[x,y]of[[8,4],[8,24]]){g.fillStyle='#6e3d12';g.fillRect(x-7,ky-y-16,14,18);g.fillStyle='#b8702c';g.fillRect(x-5,ky-y-16,4,18);g.fillRect(x+1,ky-y-16,3,18);g.fillStyle='#55555f';g.fillRect(x-8,ky-y-12,16,2);g.fillRect(x-8,ky-y-3,16,2)}
 for(const c of E.cosas){const y=c.y-6-Math.round(2*Math.sin(t*4+c.x));if(c.n=='martillo')maza(g,c.x-4,y+2,1,0);else s(c.n,Math.floor(t*10),c.x,y)}
 for(const b of E.b){const x=Math.round(b.x),y=Math.round(b.y);
  if(b.t=='barril'){const c=b.azul?['#1c2f6e','#3d6fe0','#8fb4ff']:['#6e3d12','#b8702c','#e09a4a'];g.save();g.translate(x,y-9);if(b.f=='baja'){g.fillStyle=c[0];g.fillRect(-11,-8,22,17);g.fillStyle=c[1];for(let i=0;i<4;i++)g.fillRect(-9+((i*5+Math.floor(t*14))%19),-7,3,15);g.fillStyle='#55555f';g.fillRect(-8,-8,3,17);g.fillRect(5,-8,3,17)}
   else{g.rotate(Math.round(b.a/(Math.PI/4))*Math.PI/4);g.fillStyle='#3a3a44';g.beginPath();g.arc(0,0,10,0,7);g.fill();g.fillStyle=c[1];g.beginPath();g.arc(0,0,8,0,7);g.fill();g.fillStyle=c[0];g.fillRect(-7,-3,14,1);g.fillRect(-7,2,14,1);g.fillStyle=c[2];g.fillRect(-2,-7,3,4);g.fillRect(-5,-1,3,2)}g.restore()}
  else if(b.t=='planilla'){g.fillStyle='#1c7a34';g.fillRect(x-12,y-18,24,18);g.fillStyle='#fff';g.fillRect(x-10,y-13,20,11);g.fillStyle='#9ad0a8';for(let i=0;i<3;i++)g.fillRect(x-10+i*7,y-13,1,11);g.fillRect(x-10,y-8,20,1);g.fillStyle='#fff';g.fillRect(x-9,y-16,8,1);g.fillStyle='#e0301e';g.fillRect(x+4,y-11,5,2)}
  else if(b.t=='resorte'){const u=b.f=='bota'?Math.max(0,1-(144-b.y)/16):0,h=Math.round(16-8*u);g.fillStyle='#c3c3c3';for(let i=0;i<4;i++)g.fillRect(x-8+(i%2)*2,y-2-Math.round(i*h/4),14,2);g.fillStyle='#e0301e';g.fillRect(x-9,y-h-3,18,3);g.fillRect(x-9,y-2,18,2)}
  else{const a=E.maza,k=Math.floor(t*9+b.k)%2,c=a?['#1c3fae','#4d8dff','#d6e8ff']:['#c2200e','#ff8214','#ffe45a'];g.fillStyle=c[0];g.fillRect(x-8,y-12,16,12);g.fillRect(x-5+k*2,y-18,5,8);g.fillRect(x+1-k*3,y-15,5,6);g.fillStyle=c[1];g.fillRect(x-6,y-10,12,9);g.fillRect(x-3+k*2,y-15,3,7);g.fillStyle=c[2];g.fillRect(x-4,y-6,8,5);g.fillStyle='#000';g.fillRect(x-4+b.dir,y-9,2,4);g.fillRect(x+2+b.dir,y-9,2,4)}}
 // Diddy
 const inv=j.dir<0,X=j.x,Y=j.y;
 if(j.polvo){g.fillStyle='rgba(255,255,255,'+j.polvo*2.4+')';const r=(.25-j.polvo)*50;for(const q of[-1,1])g.fillRect(Math.round(X+q*(8+r)),Math.round(Y-4-r/5),4,3)}
 if(E.estado=='cae'){if(E.t<1.1)s('caido',Math.min(11,Math.floor(E.t*11)),X-(inv?-1:1)*Math.min(18,E.t*22),Y,inv);else s('cae',Math.floor(E.t*9),X-(inv?-1:1)*18,Y,inv)}
 else if(E.estado=='gana')s('baile',E.t<.3?Math.floor(E.t*7):2+Math.floor(E.t*9)%9,X,Y);
 else if(j.e>=0)s('trepa',1+Math.floor(j.mov*12)%9,X-2,Y);
 else if(E.maza){const abajo=Math.floor(E.maza*7)%2,av=E.maza<2&&Math.floor(E.maza*10)%2;s(j.mov?'corre':'quieto',Math.floor(j.mov?j.mov*22:t*7),X,Y,inv);if(!av)maza(g,X+(abajo?j.dir*9:0),Y-(abajo?4:32),j.dir,abajo)}
 else if(j.p<0){if(Y-j.alto>30&&j.vy>0)s('rueda',Math.floor(t*24),X,Y,inv);else s('salta',Math.max(0,Math.min(11,Math.round((j.vy+212)/424*8)+2)),X,Y,inv)}
 else if(j.mov)s('corre',Math.floor(j.mov*22),X,Y,inv);
 else if(j.quieto>4)s('malabar',Math.floor((j.quieto-4)*11),X,Y,inv);
 else s('quieto',[0,1,2,3,4,5,4,3,2,1][Math.floor(t*7)%10],X,Y,inv);
 for(const f of E.f){g.fillStyle=f.c;g.fillRect(Math.round(f.x),Math.round(f.y),f.t>.3?4:2,f.t>.3?4:2)}
 g.textAlign='center';g.font='700 13px Tahoma,Verdana,sans-serif';g.fillStyle='#ffd21f';for(const a of E.avisos)g.fillText(a.n=='vida'?'+1 vida':a.n,a.x,a.y-(1-a.t)*16);g.restore();
 // marcador
 g.textAlign='left';g.fillStyle='#fff';g.fillText(`Puntos ${E.puntos}`,8,18);g.fillText(`${N.m} · ${N.n}`,8,34);g.textAlign='right';g.fillText(`Récord ${E.mejor}`,KA-8,18);g.fillText(`Vidas ${E.vidas}`,KA-8,34);g.fillStyle='#ffd21f';g.fillText(E.maza?`Martillo ${Math.ceil(E.maza)}`:`Bono ${Math.round(E.bono/100)*100}`,KA-8,50);
 g.textAlign='center';
 if(E.estado=='entra'){g.fillStyle='#05081c';g.fillRect(0,0,KA,KH);for(let i=0;i<=E.n;i++){s('furia',Math.floor(t*8)+i,KA/2,372-i*62);g.fillStyle='#fff';g.font='700 14px Tahoma,Verdana,sans-serif';g.textAlign='left';g.fillText(NIVELES[i].m,KA/2+50,360-i*62)}g.textAlign='center';g.fillStyle='#ffd21f';g.font='900 30px "Arial Black",Impact,sans-serif';g.fillText(N.n,KA/2,64);g.font='14px Tahoma,Verdana,sans-serif';g.fillStyle='#fff';g.fillText(['Esquiva los barriles o rómpelos con el martillo.','Las cintas traen planillas. No las toques.','Sube y baja con los ascensores.','Pisa los ocho remaches para botar a Kong.'][E.n],KA/2,90)}
 const cartel={inicio:['KONG','Teto está arriba. Son cuatro pantallas.'],fin:['FIN DEL JUEGO',`Hiciste ${E.puntos} puntos.`],pausa:['PAUSA','P para seguir.']}[E.estado];
 if(cartel){g.fillStyle='rgba(5,8,28,.82)';g.fillRect(0,166,KA,92);g.fillStyle='#ffd21f';g.font='900 32px "Arial Black",Impact,sans-serif';g.fillText(cartel[0],KA/2,208);g.fillStyle='#fff';g.font='15px Tahoma,Verdana,sans-serif';g.fillText(cartel[1],KA/2,236)}}
function maza(g,x,y,dir,abajo){g.save();g.translate(Math.round(x),Math.round(y));g.scale(dir,1);const r=(c,...q)=>{g.fillStyle=c;g.fillRect(...q)};if(abajo){r('#b8702c',0,-9,14,4);r('#ffd21f',12,-18,12,20);r('#fff3a0',14,-17,3,18);r('#8a6a00',12,-18,12,2);r('#8a6a00',12,0,12,2)}else{r('#b8702c',-2,-16,4,18);r('#ffd21f',-11,-28,22,13);r('#fff3a0',-10,-26,20,3);r('#8a6a00',-11,-28,2,13);r('#8a6a00',9,-28,2,13)}g.restore()}

/* Ventana, teclado y sonido */
const TONOS={salta:[[320,.07],[520,.1]],moneda:[[880,.06],[1175,.12]],maza:[[523,.08],[659,.08],[784,.14]],suelta:[[392,.1],[294,.14]],rompe:[[160,.05],[90,.12]],golpe:[[400,.1],[280,.12],[140,.3]],gana:[[523,.1],[659,.1],[784,.1],[1046,.28]],fin:[[330,.16],[262,.16],[196,.4]]};
let acK,sonido=false;function toca(n){if(!sonido)return;acK??=new(window.AudioContext||webkitAudioContext)();let t=acK.currentTime;for(const[f,d]of TONOS[n]||[]){const o=acK.createOscillator(),g=acK.createGain();o.type='square';o.frequency.value=f;g.gain.setValueAtTime(.05,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(acK.destination);o.start(t);o.stop(t+d);t+=d*.8}}
function kong(){
 const nuevo=!V.kong,v=ventana('kong','Kong','kong',`<canvas width="${KA}" height="${KH}" tabindex="0" aria-label="Juego Kong: flechas para moverse, espacio para saltar"></canvas><div class="mandos"><button class="b" data-k="izq" aria-label="Izquierda">◀</button><button class="b" data-k="der" aria-label="Derecha">▶</button><button class="b" data-k="arr" aria-label="Subir">▲</button><button class="b" data-k="aba" aria-label="Bajar">▼</button><button class="b" data-k="sal">Saltar</button></div><div class="fin"><button class="b" id="jk">Jugar</button><select id="nk" aria-label="Pantalla">${NIVELES.map((n,i)=>`<option value="${i}">${n.m} · ${n.n}</option>`).join('')}</select><button class="b" id="sk" aria-pressed="false">Sonido: no</button><span class="ayuda">Flechas o WASD, espacio, P</span></div>`,{w:486,x:innerWidth*.3,y:14,cl:'kong'});if(!nuevo)return;
 const c=$('canvas',v),g=c.getContext('2d'),E=v.E=partida(),bo=$('#jk',v),nk=$('#nk',v),MAPA={ArrowLeft:'izq',a:'izq',ArrowRight:'der',d:'der',ArrowUp:'arr',w:'arr',ArrowDown:'aba',s:'aba',' ':'sal'};let r,an=performance.now(),resto=0,rec;
 try{rec=E.mejor=+localStorage.kong||0}catch{}
 const lejos=()=>v.hidden||v.classList.contains('off'),pausa=()=>{E.estado=E.estado=='juega'?'pausa':E.estado=='pausa'?'juega':E.estado;E.tecla={}},arranca=()=>empieza(E,+nk.value);
 bo.onclick=()=>{/pausa|juega/.test(E.estado)?pausa():/inicio|fin/.test(E.estado)&&arranca();c.focus({preventScroll:true})};nk.onchange=()=>{arranca();c.focus({preventScroll:true})};
 $('#sk',v).onclick=e=>{sonido=!sonido;e.target.textContent='Sonido: '+(sonido?'sí':'no');e.target.setAttribute('aria-pressed',sonido);toca('moneda');c.focus({preventScroll:true})};
 const tecla=e=>{const si=e.type=='keydown',q=e.key.length==1?e.key.toLowerCase():e.key,k=MAPA[q];if(!si){if(k&&k!='sal')E.tecla[k]=false;return}
  if(lejos()||e.ctrlKey||e.altKey||e.metaKey||document.activeElement==nk)return;if(q=='p')return e.repeat||pausa();if(!k||(k=='sal'&&document.activeElement?.tagName=='BUTTON'))return;e.preventDefault();if(e.repeat)return;if(k=='sal'&&/inicio|fin/.test(E.estado))return arranca();E.tecla[k]=k=='sal'?.13:true};
 addEventListener('keydown',tecla);addEventListener('keyup',tecla);v.fin=()=>{cancelAnimationFrame(r);removeEventListener('keydown',tecla);removeEventListener('keyup',tecla)};
 $$('[data-k]',v).forEach(b=>{const k=b.dataset.k;b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);if(/inicio|fin/.test(E.estado))return arranca();E.tecla[k]=k=='sal'?.13:true};b.onpointerup=b.onpointercancel=()=>{if(k!='sal')E.tecla[k]=false};b.oncontextmenu=e=>e.preventDefault()});
 (function f(t){r=requestAnimationFrame(f);const d=Math.min(.1,Math.max(0,(t-an)/1000));an=t;if(E.estado=='juega'&&(lejos()||document.hidden))pausa();for(resto+=d;resto>=1/120;resto-=1/120)paso(E,1/120);pintaKong(g,E,t/1000);
  new Set(E.ev.splice(0)).forEach(toca);if(E.mejor!=rec){rec=E.mejor;try{localStorage.kong=rec}catch{}}
  if(document.activeElement!=nk&&+nk.value!=E.n)nk.value=E.n;const n={pausa:'Seguir',fin:'Otra vez',inicio:'Jugar'}[E.estado]||'Pausar';if(bo.textContent!=n)bo.textContent=n})(an);
 c.focus({preventScroll:true})}
