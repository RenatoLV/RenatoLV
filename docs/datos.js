// c: carpeta · q: qué hace, en una línea · d: detalle · s: hecho con · u: se puede abrir
const CARPETAS={trabajo:'Trabajo',estudio:'Estudio',personal:'Personal'};
const REPOS=[
{id:'LecturaBoletasHonorariosSII',i:'boleta',c:'trabajo',n:'Lector de Boletas SII',q:'Lee boletas de honorarios por lotes y las deja en Excel.',d:'Encuentra cada boleta por su código de barras, incluso dentro de un PDF largo, y no repite las que ya leyó. El OCR corre en el computador.',s:'Python · Flet · PaddleOCR'},
{id:'aplicacionTransparencia',i:'lupa',c:'trabajo',n:'Gestor de Transparencia',q:'Lee decretos escaneados y avisa qué reportes faltan.',d:'Cruza el texto de los decretos con la nómina y sube los reportes a Google Drive.',s:'Python · Tesseract · Pandas'},
{id:'ORGANIGRAMA-MUNICIPALIDAD-DE-COQUIMBO',i:'arbol',c:'trabajo',n:'Organigrama municipal',q:'Convierte cinco informes de Word en un árbol navegable.',d:'Compara la estructura vigente con la propuesta y muestra la justificación de los cambios.',s:'React · Tailwind CSS · Vite',u:'https://orgama-react.firebaseapp.com/'},
{id:'EPE3-IPCHILE-ING',i:'grafico',c:'estudio',n:'NexaFlow',q:'Predice la demanda diaria por ruta y la pinta en un mapa.',d:'El modelo, la API y la interfaz corren por separado. Usa datos sintéticos.',s:'Python · scikit-learn · FastAPI'},
{id:'epe3-mobile',i:'cruz',c:'estudio',n:'Consultas Médicas',q:'Videoconsulta e historial clínico en Android.',d:'Se compila en dos variantes, una sin optimizar y otra optimizada, para medir la diferencia.',s:'Kotlin · Compose · WebRTC'},
{id:'EPE-3-IPCHILE',i:'mando',c:'estudio',n:'Tres minijuegos',q:'Serpiente, duelo del oeste y un mundo zen para celular.',d:'Los puntajes pasan por una API propia; los duelos y el chat van en vivo por Firebase.',s:'React Native · Node.js · Firebase'},
{id:'Web-HTML-CSS-JAVASCRIPT',i:'naipe',c:'estudio',n:'Juegos web',q:'Cachipún, adivina el número y memorice.',d:'Hecho sin librerías, junto a Jose Lamas.',s:'HTML · CSS · JavaScript'},
{id:'MultadoMunicipal',i:'multa',c:'estudio',n:'Multado Municipal',q:'Prototipo para actas, permisos y casos judiciales.',d:'Proyecto de la carrera de Analista Programador.',s:'JavaScript · Firebase'},
{id:'ejercicios-del-javita',i:'nota',c:'estudio',n:'Primeros algoritmos',q:'Años bisiestos, promedios y tablas de multiplicar.',d:'Los ejercicios con que empecé en 2023.',s:'Java'},
{id:'portafolio-demos',i:'ventana',c:'personal',n:'Nueve demos',q:'Contratos, salas en vivo, normativa y seis más, sin instalar.',d:'Las nueve corren en el navegador. Tres tienen además su servidor en Python.',s:'TypeScript · React · FastAPI',u:'https://portafolio-7b7f9.web.app/#demos'},
{id:'PORTAFOLIO-WEB',i:'mundo',c:'personal',n:'Portafolio',q:'Casos de trabajo contados en español e inglés.',d:'Cada caso muestra el problema, la solución y el flujo.',s:'React · Vite · Tailwind CSS',u:'https://portafolio-7b7f9.firebaseapp.com/'},
{id:'App_Aniversario',i:'gato',c:'personal',n:'Anivermaru',q:'Minijuegos con gatos, una casita y 422 cartas.',d:'El mismo proyecto corre en la web y en Android, y guarda los avances sin internet.',s:'Flutter · Firebase',u:'https://renatolv.github.io/App_Aniversario/'},
{id:'GimnasioMB',i:'pesa',c:'personal',n:'GymnasioMobil',q:'Rutinas, récords y proteína desde la etiqueta. En diseño.',d:'Están listos el alcance, el modelo de datos y seis pantallas. Falta programarla.',s:'React Native · Expo'}
];

// Iconos de 16x16: [color, x, y, ancho, alto]
const DIB=(()=>{const N='#1b1464',G='#c3c3c3',B='#ffffff',R='#e0301e',A='#ffd21f',V='#2fa84a',C='#33c3f0',M='#7b1f8a',O='#555555',P='#ff4fa0';const hoja=[[O,2,0,12,16],[B,3,1,10,14]];
return {
boleta:[...hoja,[N,4,3,8,1],[O,4,5,6,1],[O,4,7,7,1],[N,4,10,1,4],[N,6,10,2,4],[N,9,10,1,4],[N,11,10,1,4]],
lupa:[...hoja,[O,4,3,7,1],[O,4,5,5,1],[N,6,6,6,6],[C,7,7,4,4],[B,8,8,1,1],[N,12,12,2,2],[N,13,13,3,3]],
arbol:[[N,5,1,6,4],[C,6,2,4,2],[O,7,5,2,3],[O,2,8,12,1],[O,2,9,1,2],[O,13,9,1,2],[O,7,9,2,2],[V,0,11,5,4],[A,6,11,4,4],[R,11,11,5,4]],
multa:[[O,1,1,14,14],[A,2,2,12,12],[N,4,4,8,1],[N,4,6,6,1],[R,8,8,6,6],[B,10,9,2,3],[B,10,13,2,1]],
grafico:[[O,0,0,16,16],[B,1,1,14,14],[C,3,9,2,5],[C,6,7,2,7],[A,9,5,2,9],[R,12,2,2,12]],
cruz:[[O,3,0,10,16],[B,4,1,8,12],[R,7,3,2,8],[R,5,6,6,2],[G,7,14,2,1]],
mando:[[O,1,4,14,8],[G,2,5,12,6],[O,0,8,4,6],[O,12,8,4,6],[N,4,6,1,3],[N,3,7,3,1],[R,10,6,2,2],[V,12,8,1,1]],
naipe:[[O,1,2,9,13],[B,2,3,7,11],[R,4,5,3,3],[O,7,0,9,13],[B,8,1,7,11],[N,10,4,3,3],[N,11,7,1,2]],
nota:[...hoja,[C,3,1,10,2],[O,4,5,7,1],[O,4,7,5,1],[O,4,9,7,1],[O,4,11,4,1],[A,11,8,2,6],[N,11,14,2,1]],
ventana:[['#0831d9',0,1,16,14],[B,1,5,14,9],[R,13,2,2,2],[A,2,6,3,3],[V,6,6,3,3],[P,10,6,3,3],[C,2,10,3,3],[M,6,10,3,3],[R,10,10,3,3]],
mundo:[[N,4,0,8,16],[N,1,3,14,10],[N,0,5,16,6],[N,2,2,12,12],[C,3,2,10,12],[C,1,5,14,6],[V,4,3,5,4],[V,3,5,3,4],[V,9,8,4,5],[B,10,3,2,1]],
gato:[[N,2,1,3,4],[N,11,1,3,4],[N,1,4,14,9],[P,3,2,1,2],[P,12,2,1,2],[A,4,6,2,3],[A,10,6,2,3],[N,5,7,1,2],[N,10,7,1,2],[P,7,10,2,1],[N,3,13,10,2]],
pesa:[[O,0,5,2,6],[N,2,3,3,10],[G,5,7,6,2],[N,11,3,3,10],[O,14,5,2,6]],
carpeta:[['#c99a00',1,2,6,3],['#c99a00',0,4,16,11],[A,1,5,14,9],['#fff3a0',1,5,14,1]],
disco:[[G,4,0,8,16],[G,1,3,14,10],[G,0,5,16,6],[G,2,2,12,12],[P,3,3,4,3],[C,9,10,4,3],[A,9,3,4,3],[V,3,10,4,3],[B,6,6,4,4],[N,7,7,2,2]],
tele:[[O,4,0,1,3],[O,11,0,1,3],['#332a00',0,3,16,11],[A,1,4,14,9],['#111111',2,5,9,7],[B,3,7,7,1],[B,3,10,5,1],[O,12,6,2,2],[O,12,9,2,1],['#332a00',3,14,2,2],['#332a00',11,14,2,2]],
consejo:[['#111111',0,0,16,16],['#ff7a00',5,1,6,6],['#ff7a00',1,8,6,6],['#2fdc6a',9,8,6,6],['#111111',6,3,4,1],['#111111',2,10,4,1],['#111111',10,10,4,1]],
msn:[['#2fa84a',5,1,6,6],['#2fa84a',3,8,10,7],['#7fdc8c',6,2,2,2],['#1c7a34',3,14,10,1],[C,11,7,4,4],[C,10,11,6,4]],
mina:[[G,0,0,16,16],[B,0,0,16,1],[B,0,0,1,16],[O,0,15,16,1],[O,15,0,1,16],[N,7,2,2,12],[N,2,7,12,2],[N,4,4,8,8],[B,5,5,2,2]],
excel:[...hoja,[V,3,1,10,3],[G,3,6,10,1],[G,3,9,10,1],[G,3,12,10,1],[G,6,4,1,11],[R,10,10,6,6],[B,12,11,2,3],[B,12,15,2,1]],
papelera:[[O,3,2,10,2],[O,6,1,4,1],[G,3,4,10,11],[O,5,6,1,7],[O,8,6,1,7],[O,11,6,1,7],[V,6,8,4,3]],
corazon:[['#fff',1,0,5,1],['#fff',10,0,5,1],['#fff',0,1,16,7],['#fff',1,8,14,2],['#fff',3,10,10,2],['#fff',5,12,6,2],['#fff',7,14,2,1],[R,2,1,4,2],[R,10,1,4,2],[R,1,2,14,5],[R,2,7,12,2],[R,4,9,8,2],[R,6,11,4,2],[R,7,13,2,1],['#ff9a8a',3,2,2,2]],
carta:[[O,0,3,16,11],[B,1,4,14,9],[O,1,4,2,1],[O,3,5,2,1],[O,5,6,2,1],[O,7,7,2,1],[O,9,6,2,1],[O,11,5,2,1],[O,13,4,2,1],[R,11,9,3,3]]
}})();
const icono=(()=>{const m={};return k=>{if(m[k])return m[k];const c=document.createElement('canvas');c.width=c.height=16;const g=c.getContext('2d');DIB[k].forEach(([q,...r])=>{g.fillStyle=q;g.fillRect(...r)});return m[k]=c.toDataURL()}})();
