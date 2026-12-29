/* Spanish site (owner, 2026-12-27): the ES / EN button on every page and the translation itself.
   Text is swapped in place, so the English pages stay as they are. The home page phrases are below; the rest are in aw-es-words.js, loaded only when Spanish is on.
   Project names, sheet numbers and pictures are not translated. To correct a phrase, change its right-hand side. */
(function () {
  var ES = {
    'Skip to content': 'Saltar al contenido', 'Cover sheet': 'Portada', 'Sheets': 'Láminas', 'Close': 'Cerrar',
    'Sheet': 'Lámina', 'Project': 'Proyecto', 'Firm': 'Estudio', 'Date': 'Fecha', 'Time': 'Hora', 'Scale': 'Escala', 'Title': 'Título', 'Rights': 'Derechos', 'Drawn by': 'Dibujado por',
    'Brandon A. Hernandez · Cover sheet': 'Brandon A. Hernandez · Portada', 'Architecture, graphics, art': 'Arquitectura, gráfica, arte', 'Architecture, graphics, and art.': 'Arquitectura, gráfica y arte.',
    'Explore': 'Explorar', '3D models & drawings': 'Modelos 3D y planos', 'Based': 'Ubicación',
    'Explore the work in three dimensions, or browse it by medium.': 'Explora el trabajo en tres dimensiones o recórrelo por disciplina.',
    /* cards */
    'Services': 'Servicios', 'Floor plans, as-builts, and renderings, to order.': 'Planos de planta, planos as-built y renders, por encargo.',
    'Architecture': 'Arquitectura', 'Spatial studies, project stories, and interactive models.': 'Estudios espaciales, historias de proyectos y modelos interactivos.',
    'Drafting': 'Dibujo técnico', 'A-200 · Construction documents': 'A-200 · Documentos de construcción',
    'Ten drawing sets: houses, construction details and timber detail studies.': 'Diez juegos de planos: casas, detalles constructivos y estudios de detalles en madera.',
    'Graphic Design': 'Diseño gráfico', 'Branding, illustration, and graphic work.': 'Identidad de marca, ilustración y trabajo gráfico.',
    'Art': 'Arte', 'Art ↗': 'Arte ↗', 'Experimental forms and moving images.': 'Formas experimentales e imágenes en movimiento.',
    'Traditional Portfolio': 'Portafolio tradicional', 'The 2024 architectural portfolio, page by page.': 'El portafolio de arquitectura de 2024, página por página.',
    'Making the unseen seen. Walk one city built from every project.': 'Hacer visible lo invisible. Recorre una ciudad creada con todos los proyectos.',
    'Touch controls: drag to move and look.': 'Controles táctiles: arrastra para moverte y mirar.', 'New': 'Nuevo', 'Pause preview': 'Pausar video', 'Play preview': 'Reproducir video',
    /* drawing strips on the cards */
    'Drawing set': 'Juego de planos', 'Courtyard house with pool': 'Casa con patio y piscina', 'Mass-timber column connections': 'Conexiones de columnas de madera maciza',
    'Not for construction': 'No apto para construcción', 'Case': 'Estudio', 'Study': 'de caso', 'Sheet title': 'Título de lámina', 'First floor plan': 'Planta baja', 'Column splice': 'Empalme de columna',
    /* menu */
    'Interactive projects': 'Proyectos interactivos', 'Project Stories': 'Historias de proyectos', 'Computational Design Studies': 'Estudios de diseño computacional', 'Early Studies': 'Primeros estudios',
    'Construction Details': 'Detalles constructivos', 'Consulting Work': 'Consultoría', 'Renders': 'Renders', 'Models & Fabrication': 'Maquetas y fabricación', 'Standing Desk': 'Escritorio de pie', 'Table X': 'Mesa X',
    'Architectural Portfolio': 'Portafolio de arquitectura', 'Hire': 'Contratar', 'Floor plans': 'Planos de planta', 'As-built drawings': 'Planos as-built', 'Renderings': 'Renders', '3D walkthroughs': 'Recorridos 3D',
    'Space planning': 'Distribución de espacios', 'Revit & 3D modeling': 'Revit y modelado 3D', 'Interactive 3D for the web': '3D interactivo para la web', 'Presentation boards': 'Láminas de presentación',
    'About & Contact': 'Acerca de y contacto', 'Guestbook': 'Libro de visitas', 'Photography': 'Fotografía',
    'Follow': 'Sígueme', 'Work with me': 'Trabaja conmigo', 'Request a quote': 'Pedir cotización', 'Order on Fiverr': 'Pedir en Fiverr', 'See all services': 'Ver todos los servicios', '(opens in a new tab)': '(se abre en otra pestaña)',
    /* welcome screen and notices */
    'Click the logo, or scroll, to enter': 'Haz clic en el logo o desplázate para entrar', 'Open the sheet set': 'Abrir el juego de láminas',
    '© ArchiWatts. Images on this site may not be used without permission from the creator.': '© ArchiWatts. Las imágenes de este sitio no se pueden usar sin permiso del creador.',
    '© ArchiWatts. Images on this site may not be used or altered without explicit permission from the creator.': '© ArchiWatts. Las imágenes de este sitio no se pueden usar ni modificar sin permiso explícito del creador.',
    'Ask on About & Contact': 'Pregunta en Acerca de y contacto',
    '© 2026 Brandon Hernandez / ArchiWatts (Estados De-Dade County L.L.C.). Architectural visualization, 3D modeling, and non-permitted drafting/BIM support only; not licensed architectural services or signed-and-sealed instruments of service.':
      '© 2026 Brandon Hernandez / ArchiWatts (Estados De-Dade County L.L.C.). Solo visualización arquitectónica, modelado 3D y apoyo de dibujo/BIM que no es para permisos; no son servicios de arquitectura con licencia ni documentos firmados y sellados.',
    /* labels for screen readers and tooltips */
    'ArchiWatts welcome page': 'Página de bienvenida de ArchiWatts', 'Enter the site': 'Entrar al sitio', 'Home': 'Inicio', 'Sheet index': 'Índice de láminas', 'Sheet header': 'Encabezado de lámina', 'Sheet title block': 'Rótulo de lámina',
    'North arrow': 'Flecha de norte', 'North arrow: follows your scroll': 'Flecha de norte: sigue tu desplazamiento'
  };
  ES.Reset = 'Reiniciar'; // short: it sits in a narrow phone bar
  ES['ArchiWatts | Floor Plans, Renderings & 3D Models in Miami'] = 'ArchiWatts | Planos, renders y modelos 3D en Miami';
  /*tr*/
  var DAY = {Sun: 'Dom', Mon: 'Lun', Tue: 'Mar', Wed: 'Mié', Thu: 'Jue', Fri: 'Vie', Sat: 'Sáb'};
  /* phrases built from parts: [pattern, Spanish], where {1} is the part translated and {=1} the part as it is */
  var RE = [
    [/^(.+): show its sheets$/, '{1}: mostrar sus láminas'], [/^(.+): hide its sheets$/, '{1}: ocultar sus láminas'], [/^(.+) \(opens in a new tab\)$/, '{1} (se abre en otra pestaña)'],
    [/^(Pause preview|Play preview): (.+)$/, '{1}: {2}'], [/^Page (\d+), (.+)$/, 'Página {=1}, {2}'], [/^Page (\d+)$/, 'Página {=1}'], [/^page (\d+)$/, 'página {=1}'], [/^Pages (\d+ ?[–-] ?\d+)$/, 'Páginas {=1}'], [/^Page (\d+) of (\d+)$/, 'Página {=1} de {=2}'],
    [/^Pages (\d+ ?[–-] ?\d+) of (\d+)$/, 'Páginas {=1} de {=2}'],
    [/^Show in viewer: (.+)$/, 'Mostrar en el visor: {1}'], [/^Show (.+) in the viewer$/, 'Mostrar {1} en el visor'], [/^Show or hide (.+)$/, 'Mostrar u ocultar {1}'], [/^See samples: (.+)$/, 'Ver ejemplos: {1}'],
    [/^Previous project, (.+)$/, 'Proyecto anterior, {1}'], [/^Next project, (.+)$/, 'Proyecto siguiente, {1}'], [/^Previous 3D model: (.+)$/, 'Modelo 3D anterior: {1}'], [/^Next 3D model: (.+)$/, 'Modelo 3D siguiente: {1}'],
    [/^Jump to (.+)$/, 'Ir a {1}'], [/^Go to (.+)$/, 'Ir a {1}'], [/^Open (.+) in 360° panorama$/, 'Abrir {1} en panorama de 360°'], [/^Compare (.+) with official render$/, 'Comparar {1} con el render oficial'],
    [/^Open the 3D model of (.+)$/, 'Abrir el modelo 3D de {1}'], [/^(.+) · Project story$/, '{1} · Historia del proyecto'], [/^(.+) · 3D preview$/, '{1} · Vista previa 3D'], [/^(.+) interactive 3D model$/, '{1}, modelo 3D interactivo'],
    [/^Open (?!Court Villa)(.+)$/, 'Abrir {1}'], [/^Show (.+)$/, 'Mostrar: {1}'], [/^(.+), shown as an interactive 3D model\. Orbit the whole project, or walk through it at eye level\.$/, '{1}, en un modelo 3D interactivo. Gira todo el proyecto o recórrelo a la altura de los ojos.'],
    [/^(.+) overview$/, 'Vista general de {1}'], [/^(.+) image viewer$/, 'Visor de imágenes de {1}'], [/^(.+) 3D model preview$/, 'Vista previa del modelo 3D de {1}'], [/^(.+) project logo$/, 'Logo del proyecto {1}'], [/^(.+) preview$/, '{1}, vista previa'], [/^(.+) drawing$/, '{1}, plano'],
    [/^Static from ([\d.]+) to ([\d.]+), on a scale of 0 to 1$/, 'Estática de {=1} a {=2}, en una escala de 0 a 1'],
    [/^(\d+) more characters needed\.$/, 'Faltan {=1} caracteres.'],
    [/^Click to walk into (.+)$/, 'Haz clic para entrar: {1}'],
    [/^Section (\d)$/, 'Sección {=1}'],
    [/^Full-detail model · (\d+k) triangles$/, 'Modelo con todo el detalle · {=1} triángulos'], [/^Phone model · (\d+k) triangles$/, 'Modelo para teléfono · {=1} triángulos'], [/^(\d+) frames a second$/, '{=1} cuadros por segundo'],
    [/^Building the city you can touch… ?(.*)$/, 'Construyendo la ciudad que puedes tocar… {=1}'], [/^visit and open its file · (.+)$/, 'visita y abre su archivo · {=1}'], [/^(Cruise ship|Tank enclosure|Elevators|Ramps): on$/, '{1}: sí'], [/^(Cruise ship|Tank enclosure|Elevators|Ramps): off$/, '{1}: no'], [/^Cruise ship: faded$/, 'Crucero: atenuado'],
    [/^Tour timeline: (walk-through|fly-through)$/, 'Línea de tiempo del recorrido: {1}'], [/^Tour timeline: (walk-through|fly-through), (.+)$/, 'Línea de tiempo del recorrido: {1}, {2}'], [/^Revit plan: (.+)$/, 'Planta de Revit: {=1}'],
    [/^This is the live model of (.+)\. Drag to turn it, pinch to zoom, and drag with two fingers to move\. Here is what every button does\.$/, 'Este es el modelo en vivo de {1}. Arrastra para girarlo, pellizca para acercar y arrastra con dos dedos para mover. Esto es lo que hace cada botón.'],
    [/^This is the live model of (.+)\. Drag to turn it, scroll to zoom, and right-drag to move it\. Here is what every button does\.$/, 'Este es el modelo en vivo de {1}. Arrastra para girarlo, desplázate para acercar y arrastra con clic derecho para moverlo. Esto es lo que hace cada botón.'],
    [/^Brings you back to the view of the whole .+\. The R key does the same\.$/, 'Te devuelve a la vista completa. La tecla R hace lo mismo.'], [/^Sit back and the camera walks or flies you through .+, stop by stop\. Pause any time, or jump straight to a place\.$/, 'Relájate y la cámara te lleva caminando o volando, parada por parada. Haz una pausa cuando quieras o salta directo a un lugar.'],
    [/^Walk .+ yourself at eye level with the joystick\. Drag to look around\. Exit walk takes you back\.$/, 'Camina por tu cuenta a la altura de los ojos con el joystick. Arrastra para mirar alrededor. Salir del recorrido te trae de vuelta.'],
    [/^Walk .+ yourself at eye level\. W A S D or the arrow keys to walk, Shift or Run to go faster, drag to look\. Esc or Exit walk takes you back\.$/, 'Camina por tu cuenta a la altura de los ojos. W A S D o las flechas para caminar, Shift o Correr para ir más rápido, arrastra para mirar. Esc o Salir del recorrido te trae de vuelta.'], [/^Level (\d+) (plan|floor plan)$/, 'Planta del nivel {=1}'], [/^Loading (.+)$/, 'Cargando {1}'], [/^Bedroom (\d)$/, 'Dormitorio {=1}'], [/^Closet (\d)$/, 'Clóset {=1}'], [/^Hall (\d)$/, 'Pasillo {=1}'],
    [/^([\d,]+) triangles$/, '{=1} triángulos'], [/^(\d+) material groups$/, '{=1} grupos de materiales'], [/^(\d+ \/ \d+) layers on$/, '{=1} capas activas'], [/^Design (\d)$/, 'Diseño {=1}'], [/^Board (\d)$/, 'Panel {=1}'], [/^Level (\d+)$/, 'Nivel {=1}'], [/^Room (\d+)$/, 'Cuarto {=1}'], [/^Arch · (\d+°)$/, 'Arq. · {=1}'], [/^(Model [ABC]) ·$/, '{1} ·'], [/^(Bath|Bathroom) (\d)$/, 'Baño {=2}'], [/^(\d+(?: \/ \d+)?) spp$/, '{=1} muestras'], [/^(Kitchen|Bedroom|Bathroom|Exterior) ([A-D])$/, '{1} {=2}'], [/^SHEET (WT-[ABC])$/, 'LÁMINA {=1}'], [/^([\d,]+) sf$/, '{=1} pies²'], [/^(\d+) ft$/, '{=1} pies'], [/^Walking to (.+)$/, 'Caminando a: {1}'], [/^Entered (.+) \(Free walk\)$/, 'Entraste a: {1} (Recorrido libre)'], [/^Measured (.+)$/, 'Medida: {=1}'], [/^4K screenshot saved \((.+)\)$/, 'Captura 4K guardada ({1})'], [/^Tube wall (\d)$/, 'Muro de tubos {=1}'],
    [/^Load 3D model \((.+)\)$/, 'Cargar modelo 3D ({=1})'], [/^A still of the 3D model of (.+)\. The interactive model loads only when you ask for it\.$/, 'Una imagen fija del modelo 3D de {1}. El modelo interactivo solo carga cuando lo pides.'],
    [/^(.+) \| ArchiWatts$/, '{1} | ArchiWatts'], [/^(.+), ArchiWatts architecture$/, '{1}, arquitectura de ArchiWatts']
  ];
  var NOUN = {image: 'imagen|imágenes', render: 'render|renders', sheet: 'lámina|láminas', page: 'página|páginas', photo: 'foto|fotos', set: 'juego|juegos', drawing: 'plano|planos', diagram: 'diagrama|diagramas', view: 'vista|vistas', board: 'panel|paneles', video: 'video|videos', model: 'modelo|modelos', slide: 'diapositiva|diapositivas', project: 'proyecto|proyectos', room: 'cuarto|cuartos', spread: 'pliego|pliegos'};
  function own(k) { return Object.prototype.hasOwnProperty.call(ES, k) ? ES[k] : undefined; }
  function tr(s, deep) {
    var v = own(s), m, i; if (v !== undefined) return v; if (!/[A-Za-z]{2}/.test(s) || s.length > 400) return;
    if ((m = /^(Sun|Mon|Tue|Wed|Thu|Fri|Sat)( \d.*)$/.exec(s))) return DAY[m[1]] + m[2];
    if ((m = /^(\d+) (more )?([A-Za-z]+?)([sS]?)$/.exec(s)) && (v = NOUN[m[3].toLowerCase()])) { v = v.split('|')[m[1] === '1' ? 0 : 1]; if (m[3] === m[3].toUpperCase()) v = v.toUpperCase(); return m[1] + ' ' + v + (m[2] ? ' más' : ''); }
    for (i = 0; i < RE.length; i++) if ((m = RE[i][0].exec(s))) { var bad = 0; v = RE[i][1].replace(/\{(=?)(\d)\}/g, function (_, raw, n) { var y = raw ? m[n] : tr(m[n], 1); if (!y && /^[a-z]{2}/.test(m[n])) bad = 1; return y || m[n]; }); if (!bad) return v; }
    /* "A · B": each part on its own; "A, B" only when every part is known */
    if (s.indexOf(' · ') > 0) { var hit = 0; v = s.split(' · ').map(function (x) { var y = tr(x, 1); if (y) hit = 1; return y || x; }).join(' · '); return hit ? v : undefined; }
    if (s.indexOf(', ') > 0) { var p = s.split(', ').map(function (x) { return tr(x, 1) || (/^[A-Z]?[-\d."'\/ ]+$/.test(x) ? x : ''); }); if (p.every(Boolean)) return p.join(', '); }
    if ((m = /^([←→↑↓▶‹↗] ?)(.+)$/.exec(s)) || (m = /^(· ?|, ?)(.+)$/.exec(s))) return (v = tr(m[2], 1)) && m[1] + v;
    if ((m = /^(.+?)( ?[←→↑↓›↗⌄:…])$/.exec(s))) return (v = tr(m[1], 1)) && v + m[2];
    if (s.length > 3 && s === s.toUpperCase()) { if (!UP) { UP = {}; for (i in ES) UP[i.toUpperCase()] = ES[i]; } if ((v = UP[s])) return v.toUpperCase(); }
  }
  var UP;
  /*end tr*/
  /* left alone: code, the button itself, and the 3D pages' hidden original controls, which their scripts find by their English words */
  var SKIP = 'script,style,template,noscript,.aw-lang,nav.view-tools,.u-native-stash,[translate=no]', ATTR = ['aria-label', 'alt', 'title', 'placeholder'], KEY = 'aw-lang';
  var src = document.currentScript.src, WORDS = src.replace(/aw-es\.js.*$/, 'aw-es-words.js?v=4');
  var root = document.documentElement, body = document.body, texts = new Map(), attrs = new Map(), on = false, titles = null, watch;

  function text(n) {
    var p = n.parentElement; if (!p || p.closest(SKIP) || p.tagName === 'TEXTAREA') return;
    var k = n.data.trim().replace(/\s+/g, ' '), v = k && tr(k); if (!v || v === k) return;
    if (/^project controls$/i.test(k) && !document.querySelector('.pp-viewbar')) return; // project-panel.js looks for this heading first
    if (p.tagName === 'OPTION' && !p.hasAttribute('value')) { p.setAttribute('value', p.value); p.dataset.awV = ''; } // scripts read the option's words as its value
    if (texts.size > 4000) texts.forEach(function (_, x) { if (!x.isConnected) texts.delete(x); });
    var en = n.data, es = en.match(/^\s*/)[0] + v + en.match(/\s*$/)[0]; texts.set(n, [en, es]); n.data = es;
  }
  function attr(e, a) {
    var s = e.getAttribute(a), v = s && !e.closest(SKIP) && tr(s.trim().replace(/\s+/g, ' '));
    if (v && v !== s) { var o = attrs.get(e) || {}; o[a] = [s, v]; attrs.set(e, o); e.setAttribute(a, v); }
  }
  function walk(r) {
    if (r.nodeType === 3) return text(r); if (r.nodeType !== 1 || r.closest(SKIP)) return;
    if (r.classList.contains('pp-viewbar') && r.parentElement) r = r.parentElement;
    var w = document.createTreeWalker(r, 4), l = []; while (w.nextNode()) l.push(w.currentNode); l.forEach(text);
    [r].concat([].slice.call(r.querySelectorAll('[aria-label],[alt],[title],[placeholder]'))).forEach(function (e) { ATTR.forEach(function (a) { attr(e, a); }); });
  }
  function title() { var t = document.title, v; if (on && !(titles && t === titles[1]) && (v = tr(t)) && v !== t) { titles = [t, v]; document.title = v; } }
  function start() {
    on = true; root.lang = 'es'; title(); walk(body);
    /* the pages rewrite some words themselves (Sheets / Close, captions, 3D controls): translate those as they change */
    watch = new MutationObserver(function (l) { l.forEach(function (m) { if (m.type === 'attributes') attr(m.target, m.attributeName); else if (m.type === 'characterData') text(m.target); else [].forEach.call(m.addedNodes, walk); }); });
    watch.observe(body, {subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTR});
  }
  function stop() {
    on = false; watch.disconnect(); root.lang = 'en'; if (titles && document.title === titles[1]) document.title = titles[0]; titles = null;
    texts.forEach(function (v, n) { if (n.data === v[1]) n.data = v[0]; }); texts.clear();
    attrs.forEach(function (o, e) { for (var a in o) if (e.getAttribute(a) === o[a][1]) e.setAttribute(a, o[a][0]); }); attrs.clear();
    document.querySelectorAll('option[data-aw-v]').forEach(function (o) { o.removeAttribute('value'); delete o.dataset.awV; });
    /* words the page copied from an already translated spot */
    document.querySelectorAll('.card .vt').forEach(function (b) { var v = b.parentElement.querySelector('video'); if (v) b.setAttribute('aria-label', b.textContent + ': ' + v.getAttribute('aria-label')); });
    var back = {}, k, w = document.createTreeWalker(body, 4), l = []; for (k in ES) if (!back[ES[k]]) back[ES[k]] = k;
    while (w.nextNode()) l.push(w.currentNode);
    l.forEach(function (n) { var t = n.data.trim(), p = n.parentElement; if (t && own(t) === undefined && back.hasOwnProperty(t) && p && !p.closest(SKIP)) n.data = n.data.replace(t, back[t]); });
  }
  function want() { try { return localStorage.getItem(KEY) === 'es'; } catch (e) { return on; } }
  var btns = [], ready = 0;
  function words(then) { // 0 not asked for, 1 on its way, 2 here
    if (window.awEsWords && ready < 2) { for (var k in window.awEsWords) if (own(k) === undefined) ES[k] = window.awEsWords[k]; ready = 2; }
    if (ready === 2) return then(); if (ready === 1) return; ready = 1;
    var s = document.createElement('script'); s.src = WORDS; s.onload = function () { words(function () { sync(want()); }); }; s.onerror = function () { ready = 0; }; document.head.append(s);
  }
  function sync(es) {
    if (es && !on) words(start); else if (!es && on) stop(); else title();
    btns.forEach(function (b) { b.textContent = on ? 'EN' : 'ES'; b.lang = on ? 'en' : 'es'; var l = on ? 'EN: View this page in English' : 'ES: Ver esta página en español'; b.setAttribute('aria-label', l); b.title = l.slice(4); });
  }
  var ask = window.confirm; window.confirm = function (m) { return ask.call(window, on && tr(String(m)) || m); };
  function button(cls) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'aw-lang ' + cls;
    b.addEventListener('click', function () { var es = !on; try { localStorage.setItem(KEY, es ? 'es' : 'en'); } catch (e) {} sync(es); });
    btns.push(b); return b;
  }
  var css = document.createElement('style');
  css.textContent = '.aw-lang{flex:none;width:44px;height:44px;min-width:0;min-height:0;padding:0;font:700 14px/1 Jost,system-ui,sans-serif;letter-spacing:.04em;cursor:pointer}.aw-lang[hidden]{display:none!important}html body .aw-lang{background:rgba(255,255,255,.62)!important;border:2px solid #000!important;border-radius:6px!important;color:#161718!important}html body .aw-lang:hover{background:rgba(255,255,255,.8)!important}.aw-lang:focus-visible{outline:2px solid #fff;outline-offset:2px}' +
    /* the menu buttons' plum; desktop: beside the logo, which gives up a little of its empty side */
    '@media (min-width:901px){.aw-rail>.aw-lang-bar{position:absolute;left:161px;top:12px;width:42px;height:56px;font-size:15px}.aw-rail:has(>.aw-lang-bar:not([hidden]))>.aw-mark{width:147px;box-sizing:border-box;padding-left:6px;padding-right:0;gap:4px}.aw-rail:has(>.aw-lang-bar:not([hidden]))>.aw-mark::before{font-size:12.5px;padding-right:12px}}' +
    /* phones: the button takes some of the page name's room, so the name is a little smaller, and in Spanish may take two lines */
    '@media (max-width:900px){.aw-rail:has(.aw-lang-bar) .aw-bar-title .aw-t{font-size:14px!important}:root[lang=es] .aw-rail .aw-bar-title .aw-t{font-size:12.5px!important;line-height:1.1!important;white-space:normal!important}}' +
    /* 3D pages and the city: the same spot beside the logo; on phones, beside Sheets */
    '.aw-lang-3d{display:none}@media (min-width:901px){.aw-rail--3d>.aw-lang-3d{display:block;position:absolute;left:161px;top:20px;width:42px;height:56px;font-size:15px}.aw-rail--3d>.aw-mark{width:147px!important;box-sizing:border-box}}' +
    '.mm-top>.aw-lang-mm{position:absolute;right:116px;top:50%;transform:translateY(-50%)}.mm-top:has(>.aw-lang-mm) .aw-menu-pill{min-width:0!important;width:92px!important;padding-left:0!important;padding-right:0!important;text-align:center;justify-content:center;margin-left:60px!important}' +
    '.aw-lang-strip{position:absolute;right:58px;top:7px;z-index:2}@media (min-width:901px){.aw-lang-strip{display:none}}' +
    '@media (max-width:900px){.nd-tb:has(>.aw-lang-strip) .aw-tb-proj .aw-tb-v{font-size:11.5px!important}}' +
    '.top-right>.aw-lang-walk{width:40px;height:40px}.aw-lang-walkp{display:none}@media (max-width:760px){.top-right>.aw-lang-walk{display:none}.aw-lang-walkp{display:block;position:fixed;right:12px;top:66px;z-index:30}}' +
    ':root[lang=es] .sf-seal b{font-size:5px!important;letter-spacing:0!important}';
  document.head.append(css);
  /* where the button goes: the site menu, the 3D pages' side menu and phone bar (their scripts build those a moment later), the home walkthrough's bar */
  var SPOT = [['.aw-rail .aw-menu', 'aw-lang-bar', 'before'], ['.aw-rail--3d>.aw-mark', 'aw-lang-3d', 'after'], ['.mm-top>.mm-project', 'aw-lang-mm', 'before'], ['.nd-tb', 'aw-lang-strip', 'append'], ['.top>.top-right', 'aw-lang-walk', 'prepend'], ['body:has(.top>.top-right)', 'aw-lang-walkp', 'append']];
  function place() { SPOT.forEach(function (s) { var e = document.querySelector(s[0]); if (!e || document.querySelector('.' + s[1]) || (s[1] === 'aw-lang-strip' && document.querySelector('.mm-top'))) return; e[s[2]](button(s[1])); sync(want()); }); }
  function go() { // after aw-nav.js has built the strip at the top
    place(); sync(want()); var n = 0, t = setInterval(function () { place(); if (++n > 60) clearInterval(t); }, 500);
    addEventListener('hashchange', function () { sync(want()); }); addEventListener('pageshow', function () { sync(want()); });
    addEventListener('storage', function (e) { if (e.key === KEY) sync(want()); }); // previews inside a page follow the page's button
    new MutationObserver(function () { sync(want()); }).observe(body, {attributes: true, attributeFilter: ['data-v']});
    var h = document.querySelector('title'); if (h) new MutationObserver(title).observe(h, {childList: true, characterData: true, subtree: true});
  }
  if (document.readyState === 'loading') {
    if (want()) { ready = 1; document.write('<script src="' + WORDS + '"><\/script>'); } // here before the page shows, so English does not flash first
    document.addEventListener('DOMContentLoaded', function () { ready = 0; go(); });
  } else go();
})();
