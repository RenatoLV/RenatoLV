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

// Iconos: Betty's Graphics
const icono=k=>(window.RUTA||'')+'iconos/'+k+(/kong|calc/.test(k)?'.png':'.gif');
