/* ArchiWatts homepage: builds the menu and views from the data below, then handles routing. */
(() => {
const $ = id => document.getElementById(id);
const body = document.body;

/* ---------- data ---------- */
const MAIN = [
  {id:'Hive', title:'Hive', tag:'Capstone · Miami, Florida', img:'img/tiles/hive.jpg?v=c5'},
  {id:'venice-apartments', title:'Venice Apartments', tag:'Venetian canal · 3D model and drawings', img:'interactive/venice-apartments/preview.webp?v=c5', href:'interactive/venice-apartments/index.html', story:'projects/venice-redesign/index.html'},
  {id:'Tranquil-River', title:'Tranquil River', tag:'Kikuletwa Hot Springs · Tanzania', img:'img/tiles/tranquil-river.jpg?v=c5'},
  {id:'Net-Zero-School', title:'Net Zero School', tag:'Henry S. West Laboratory School · Coral Gables', img:'img/tiles/net-zero-school.jpg?v=c5'},
  {id:'north-beach-youth-center', title:'North Beach Youth Center', tag:'Youth center · 3D model and drawings', img:'interactive/north-beach-youth-center/preview.webp?v=c5', href:'interactive/north-beach-youth-center/index.html', story:'projects/north-beach-youth-center/index.html'}
];
const MORE = [
  {title:'Phalanstery', sub:'New Harmony · 3D model · story', slug:'phalanstery', href:'Phalanstery/Phalanstery.html', thumb:'img/tiles/phalanstery.jpg?v=c5', gallery:'Phalanstery/story.html'},
  {title:'Allure Waterways', sub:'3D model · drawings', slug:'allure-waterways', gallery:'projects/allure-of-the-sea/index.html'},
  {title:'Museum of Emotions', sub:'Three studies · 3D', slug:'museum-of-emotions', gallery:'projects/museum-of-emotions/index.html', studies:true},
  {title:'Cantilever Barn', sub:'East Tennessee · drawings · 3D', slug:'east-tennessee-cantilever-barn', gallery:'projects/cantilever-barn/index.html'},
  {title:'Wheels on Water', sub:'3D model', slug:'wheels-on-water', gallery:'projects/wheels-on-water/index.html'},
  {title:'London Vertical Farm · Version 1', sub:'3D model', slug:'london-vertical-farm-v1', gallery:'London-Vertical-Farm/story.html'},
  {title:'London Vertical Farm · Version 2', sub:'3D model', slug:'london-vertical-farm-v2', gallery:'London-Vertical-Farm/story.html'},
  {title:'A Moment in Monument', sub:'Winter Stations 2027 · interactive wall', slug:'winter-station-2027', gallery:'projects/winter-station-2027/index.html'}
];
const STORIES = [
  {title:'Hive', sub:'A new ground above the city.', href:'Hive/story.html', img:'img/Hive/renders/best-render-capstone-front-view.webp'},
  {title:'Phalanstery', sub:'A city within a frame.', href:'Phalanstery/story.html', img:'img/Phalanstery/renders/best-render-phalanstery-17.webp'},
  {title:'Tranquil River', sub:'A hidden spring. A timber ribcage.', href:'Tranquil-River/story.html', img:'img/Tranquil-River/renders/best-render.webp'},
  {title:'Net Zero School', sub:'Learning across a connected campus.', href:'Net-Zero-School/story.html', img:'img/Net-Zero-School/drafting/best-energy-model.webp'},
  {title:'London Vertical Farm', sub:'Vertical farming studies.', href:'London-Vertical-Farm/story.html', img:'img/London-Vertical-Farm/renders/best-render.webp'},
  {title:'Early Studies & Experiments', sub:'First two years: design, hand drawings, CAD, and digital models.', href:'Early-Studies/index.html', badge:'ES'}
];
/* Project stories, newest first (owner, 2026-12-08); sheet numbers match aw-nav.js */
const PROJECTS = [
  {title:'A-101 · A Moment in Monument', sub:'Winter Stations 2027 · interactive wall', href:'projects/winter-station-2027/index.html', img:'interactive/winter-station-2027/preview.webp'},
  {title:'A-102 · Net Zero School', sub:'Learning across a connected campus.', href:'Net-Zero-School/story.html', img:'img/Net-Zero-School/drafting/best-energy-model.webp'},
  {title:'A-103 · Hive', sub:'A new ground above the city.', href:'Hive/story.html', img:'img/Hive/renders/best-render-capstone-front-view.webp'},
  {title:'A-104 · Tranquil River', sub:'A hidden spring. A timber ribcage.', href:'Tranquil-River/story.html', img:'img/Tranquil-River/renders/best-render.webp'},
  {title:'A-105 · Venice Apartments', sub:'A residential block on a Venetian canal.', href:'projects/venice-redesign/index.html', img:'interactive/venice-apartments/preview.webp?v=c5'},
  {title:'A-106 · North Beach Youth Center', sub:'Tropical architecture for the future.', href:'projects/north-beach-youth-center/index.html', img:'interactive/north-beach-youth-center/preview.webp?v=c5'},
  {title:'A-107 · Museum of Emotions', sub:'Three studies · 3D', href:'projects/museum-of-emotions/index.html', img:'interactive/museum-of-emotions/preview.webp?v=c5'},
  {title:'A-108 · London Vertical Farm', sub:'Vertical farming studies · two 3D models', href:'London-Vertical-Farm/story.html', img:'img/London-Vertical-Farm/renders/best-render.webp'},
  {title:'A-109 · Allure Waterways', sub:'A water tank on deck 8.', href:'projects/allure-of-the-sea/index.html', img:'interactive/allure-waterways/preview.webp?v=c5'},
  {title:'A-110 · Wheels on Water', sub:'An accessible houseboat.', href:'projects/wheels-on-water/index.html', img:'interactive/wheels-on-water/preview.webp?v=c5'},
  {title:'A-111 · Phalanstery', sub:'A city within a frame.', href:'Phalanstery/story.html', img:'img/Phalanstery/renders/best-render-phalanstery-17.webp'},
  {title:'A-112 · Computational Design Studies', sub:'Parametric tectonics.', href:'projects/computational-design-studies/index.html', badge:'CD'},
  {title:'A-113 · Early Studies & Experiments', sub:'First two years: design, hand drawings, CAD, and digital models.', href:'Early-Studies/index.html', badge:'ES'}
];
/* STORY_PAGE, the Project Stories page (owner, 2026-12-12): one entry per project, with each version of Museum of Emotions and London Vertical Farm.
   n sheet, t title, ty type, sl/sv second fact, lede highlight text, c concept, s story, m 3D model, cd card image, pn 3D panel image,
   lg logo in img/project-logos, h/hp highlight image and position when it differs from the card, pos card position, plain = no -1200 copy.
   Square footage is not on the site yet, so it shows "To add". */
const STORY_PAGE = [{"n":"A-101","t":"A Moment in Monument","ty":"Competition entry · individual","sl":"Site","sv":"Winter shoreline, Toronto","lede":"What if a monument remembered everyone who touched it? Three perforated walls of sliding tubes stand on the winter shoreline. Visitors press into them with a hand or a shoulder and leave a temporary impression, so the wall is never finished.","c":"Walls of sliding tubes that keep the mark of every visitor.","s":"projects/winter-station-2027/index.html","m":"interactive/winter-station-2027/index.html","cd":"img/additions/studies-experiments/winter-station-2027/renders/render-wall-portrait.webp","pn":"interactive/winter-station-2027/preview-hd.webp","lg":"winter-station-2027.svg","h":"img/arch-index/stories-monument-wall.webp","hp":"100% 50%","plain":1},{"n":"A-102","t":"Net Zero School","ty":"K–12 net zero school","sl":"Location","sv":"Coral Gables, Florida","lede":"A K–12 school proposal for the Henry S. West Laboratory School, with separate learning buildings linked by paths, ramps and shared courtyards, designed to produce as much energy as it uses.","c":"Linked learning buildings that make as much energy as they use.","s":"Net-Zero-School/story.html","m":"Net-Zero-School/Net-Zero-School.html","cd":"img/Net-Zero-School/renders/views-2.webp","pn":"img/tiles/net-zero-school-800.webp","lg":"net-zero-school.svg"},{"n":"A-103","t":"Hive","ty":"Mixed-use capstone","sl":"Location","sv":"2301 NW 33rd Ave, Miami","lede":"A capstone proposal that connects a neighborhood edge, residences and a canal-side public realm, with an elevated shared landscape lifted above the street.","c":"A shared landscape lifted above the street.","s":"Hive/story.html","m":"Hive/Hive.html","cd":"img/Hive/renders/best-render-capstone-front-view.webp","pn":"img/tiles/hive-800.webp","lg":"hive.webp"},{"n":"A-104","t":"Tranquil River","ty":"Sanctuary · design-build","sl":"Location","sv":"Kikuletwa, Tanzania","lede":"Tranquil Oasis is a sequence of shelter and openness along the turquoise water of Kikuletwa Hot Springs, from a public sanctuary through transitional tunnels to an intimate one.","c":"Shelter and openness along a hot spring, held by timber ribs.","s":"Tranquil-River/story.html","m":"Tranquil-River/Tranquil-River.html","cd":"img/Tranquil-River/renders/best-render.webp","pn":"img/tiles/tranquil-river-800.webp","lg":"tranquil-river.png"},{"n":"A-105","t":"Venice Apartments","ty":"Residential block","sl":"Location","sv":"Venetian canal, Venice","lede":"A residential block on a Venetian canal, designed with Annsley Barton and Emel Yilmaz in ARC305. The main apartment is the middle building, with the louvered entrance and the side-gate entry.","c":"A louvered apartment block on a Venetian canal.","s":"projects/venice-redesign/index.html","m":"interactive/venice-apartments/index.html","cd":"img/additions/studies-experiments/venice-redesign/renders/venice-courtyard-03.webp","pn":"interactive/venice-apartments/preview.webp","lg":"venice-apartments.svg"},{"n":"A-106","t":"North Beach Youth Center","ty":"Youth community center","sl":"Location","sv":"North Beach, Miami","lede":"A youth community center in North Beach, Miami, from the ARC306 integrated design studio at the University of Miami, studied through cross ventilation, sun and structure.","c":"Tropical design shaped by cross ventilation, sun and structure.","s":"projects/north-beach-youth-center/index.html","m":"interactive/north-beach-youth-center/index.html","cd":"img/additions/studies-experiments/north-beach-youth-center/render/2-5-23-ext-render.webp","pn":"interactive/north-beach-youth-center/preview.webp","lg":"north-beach-youth-center.png"},{"n":"A-107 · V1","t":"Museum of Emotions, Version 1","ty":"Museum · experiential space","sl":"Study","sv":"Version 1 of 3","lede":"The first of three studies of a museum built around emotion, developed through drawings, renders and presentation boards.","c":"Version 1: drawings, renders and presentation boards.","s":"projects/museum-of-emotions/index.html#version-1-drawings","m":"interactive/museum-of-emotions/index.html","cd":"img/additions/studies-experiments/museum-of-emotions/version-1/renders/heaven-view-test-2.webp","pn":"interactive/museum-of-emotions/preview.webp","lg":"museum-of-emotions.png"},{"n":"A-107 · V2","t":"Museum of Emotions, Version 2","ty":"Museum · experiential space","sl":"Study","sv":"Version 2 of 3","lede":"The second study of a museum built around emotion, developed through drawings, renders and an animation.","c":"Version 2: drawings, renders and an animation.","s":"projects/museum-of-emotions/index.html#version-2-drawings","m":"interactive/museum-of-emotions/index.html","cd":"img/additions/studies-experiments/museum-of-emotions/version-2/renders/view1-1.webp","pn":"interactive/museum-of-emotions/preview.webp","lg":"museum-of-emotions.png"},{"n":"A-107 · V3","t":"Museum of Emotions, Version 3","ty":"Museum · experiential space","sl":"Study","sv":"Version 3 of 3","lede":"The third study of a museum built around emotion, the Evo Cube, developed through drawings and renders.","c":"Version 3, the Evo Cube, in drawings and renders.","s":"projects/museum-of-emotions/index.html#version-3-drawings","m":"interactive/museum-of-emotions/index.html","cd":"img/additions/studies-experiments/museum-of-emotions/version-3/renders/01-pos-temp.webp","pn":"img/additions/studies-experiments/museum-of-emotions/version-3/drawings/evo-cube-axo-1200.webp","lg":"museum-of-emotions.png"},{"n":"A-108 · V1","t":"London Vertical Farm, Version 1","ty":"Vertical farm","sl":"Location","sv":"London, UK","lede":"The first design version of a vertical farm in London: a tapering tower with stacked growing floors and its own 3D model.","c":"Version 1: a tapering tower of stacked growing floors.","s":"London-Vertical-Farm/story.html","m":"interactive/london-vertical-farm-v1/index.html","cd":"interactive/london-vertical-farm-v1/preview.webp","pn":"interactive/london-vertical-farm-v1/preview.webp","lg":"london-vertical-farm.png"},{"n":"A-108 · V2","t":"London Vertical Farm, Version 2","ty":"Vertical farm","sl":"Location","sv":"London, UK","lede":"The second design version of a vertical farm in London: a group of glass cylinder towers, with its own 3D model.","c":"Version 2: a group of glass cylinder towers.","s":"London-Vertical-Farm/story.html","m":"interactive/london-vertical-farm-v2/index.html","cd":"interactive/london-vertical-farm-v2/preview.webp","pn":"interactive/london-vertical-farm-v2/preview.webp","lg":"london-vertical-farm.png"},{"n":"A-109","t":"Allure Waterways","ty":"Pool deck redesign","sl":"Site","sv":"Allure of the Seas, deck 8","lede":"A redesign of the pool deck on Royal Caribbean's Allure of the Seas for ARC409: a water tank on deck 8, with a ramp and elevators that carry guests down through the water.","c":"A water tank on deck 8 that guests ride down through.","s":"projects/allure-of-the-sea/index.html","m":"interactive/allure-waterways/index.html","cd":"img/additions/studies-experiments/allure-of-the-sea/renders/tank-ramp-perspective.webp","pn":"interactive/allure-waterways/preview.webp","lg":"allure.png","plain":1},{"n":"A-110","t":"Wheels on Water","ty":"Floating home · accessibility","sl":"Program","sv":"Aqua therapy, living, helm","lede":"A two-level houseboat designed for wheelchair users, with an aqua therapy pool at its center, a fold-down boarding ramp and a lift between the decks.","c":"A two-level houseboat for wheelchair users, around a therapy pool.","s":"projects/wheels-on-water/index.html","m":"interactive/wheels-on-water/index.html","cd":"img/additions/studies-experiments/wheels-on-water/pdf-slides/wheels-on-water/page-003.webp","pn":"interactive/wheels-on-water/preview-800.webp","lg":"wheels-on-water.svg"},{"n":"A-111","t":"Phalanstery","ty":"Architectural representation","sl":"Place","sv":"New Harmony, Indiana","lede":"A bounded urban composition of towers, courts, water and an elliptical building, linked by a circular route and read through color.","c":"Towers, courts and water bound in one frame, read through color.","s":"Phalanstery/story.html","m":"Phalanstery/Phalanstery.html","cd":"img/Phalanstery/renders/best-render-phalanstery-17.webp","pn":"img/tiles/phalanstery-800.webp","lg":"phalanstery.svg"},{"n":"A-112","t":"Computational Design Studies","ty":"Parametric studies","sl":"Course","sv":"ARC556","lede":"Studies that grow form from a simple rule, such as dividing a line, setting circle radii along it and lofting them into a funnel.","c":"Form grown from a simple rule, like circles lofted into a funnel.","s":"projects/computational-design-studies/index.html","m":"","cd":"img/additions/studies-experiments/computational-design-studies/homework-1.webp","pn":"img/arch-index/stories-computational.webp","lg":"computational-design-studies.svg","pos":"30% 50%"},{"n":"A-113","t":"Early Studies & Experiments","ty":"Design studios · drawing","sl":"Work","sv":"Hand drawing, CAD, Revit","lede":"The first two years: design studios, hand drawing, CAD and early digital models, from a golden ratio study to a church of light and a lifeguard tower.","c":"First studios, from a golden ratio study to a church of light.","s":"Early-Studies/index.html","m":"","cd":"img/studies-and-experiments/first-2-years/design-one/design1-golden-ratio/page-01.webp","pn":"img/studies-and-experiments/first-2-years/design-one/axonometric-drawing-1-800.webp","lg":"early-studies.svg"}];
const GALLERIES = [
  {title:'New project collections', sub:'Latest drawings, renders, and presentations.', href:'latest-additions.html', badge:'NEW'},
  {title:'North Beach Youth Center', sub:'Drawings and studies', href:'projects/north-beach-youth-center/index.html', img:'interactive/north-beach-youth-center/preview.webp?v=c5'},
  {title:'Venice Apartments', sub:'Drawings and studies', href:'projects/venice-redesign/index.html', img:'interactive/venice-apartments/preview.webp?v=c5'},
  {title:'Allure Waterways', sub:'Drawings and studies', href:'projects/allure-of-the-sea/index.html', img:'interactive/allure-waterways/preview.webp?v=c5'},
  {title:'Museum of Emotions', sub:'Drawings and studies', href:'projects/museum-of-emotions/index.html', img:'interactive/museum-of-emotions/preview.webp?v=c5'},
  {title:'Wheels on Water', sub:'Drawings and studies', href:'projects/wheels-on-water/index.html', img:'interactive/wheels-on-water/preview.webp?v=c5'},
  {title:'Winter Station 2027', sub:'Drawings, presentation, and project PDF', href:'projects/winter-station-2027/index.html', img:'interactive/winter-station-2027/preview.webp'},
  {title:'Computational Design Studies', sub:'Drawings and studies', href:'projects/computational-design-studies/index.html', badge:'CD'}
];
/* Architecture tabs (owner, 2026-12-11): each tab opens the full page for its section; only Stories stays on this page */
const CATS = [
  ['interactive','Interactive','interactive/index.html'],
  ['stories','Stories','#arch/stories'],
  ['drafting','Drafting','galleries/drafting.html'],
  ['practice','Consulting','galleries/practice.html'],
  ['renders','Renders','galleries/renders.html'],
  ['fabrication','Fabrication','galleries/fabrication.html'],
  ['portfolio','Portfolio','galleries/portfolio.html']
];
/* Architecture overview (A-000, mockup 9): one highlighted 3D project with the rest as a list, then one column per section */
const HERO = {title:'North Beach Youth Center', href:'interactive/north-beach-youth-center/index.html', img:'img/additions/studies-experiments/north-beach-youth-center/render/2-5-23-ext-render.webp', alt:'North Beach Youth Center from the street at dusk'};
const COLS = [
  {h:'Stories', title:'Tranquil River', sub:'A hidden spring. A timber ribcage.', href:'Tranquil-River/story.html', img:'img/Tranquil-River/renders/best-render.webp', all:'View all stories', allHref:'#arch/stories'},
  {h:'Drafting', title:'UBC Tallwood House', sub:'Column to column connection', href:'galleries/drafting.html#project-ubc-tallwood-house', img:'img/arch-index/drafting-ubc-column.webp', plain:true, pos:'50% 40%', all:'View all drawing sets', allHref:'galleries/drafting.html'},
  {h:'Consulting', title:'Design360', sub:'Design consulting, 2022', href:'galleries/practice.html#project-design360', img:'img/Design360/renders/best-render-zoom-action.webp', all:'View all consulting work', allHref:'galleries/practice.html'},
  {h:'Renders', title:'Hive', sub:'Capstone · Miami, Florida', href:'galleries/renders.html', img:'img/Hive/renders/best-render-capstone-front-view.webp', all:'View all renders', allHref:'galleries/renders.html'},
  {h:'Fabrication', title:'Standing Desk', sub:'Built and tested in the shop', href:'galleries/fabrication.html#project-standing-desk', img:'img/arch-index/fabrication-standing-desk.webp', plain:true, pos:'22% 50%', all:'View all fabrication', allHref:'galleries/fabrication.html'},
  {h:'Portfolio', title:'2024 Portfolio', sub:'Collected architectural work', href:'galleries/portfolio.html#year-2024', img:'img/arc-portfolio/2024/page-01.webp', contain:true, all:'View all portfolio books', allHref:'galleries/portfolio.html'}
];
/* Hidden Gems City entry (second card on desktop, first on phones) */
const CITY_URL = 'game/window.html';
const CITY = {title:'Hidden Gems City', sub:'Making the unseen seen. Walk one city built from every project.', href:CITY_URL, poster:'img/home/city-cover.webp'};
const CARDS = [
  {title:'Architecture', sub:'Spatial studies, project stories, and interactive models.', href:'#arch', poster:'img/architecture-poster.jpg', video:'vid/architecture-reel.mp4', wide:true},
  {title:'Graphic Design', sub:'Branding, illustration, and graphic work.', href:'graphic-design/index.html', poster:'img/home/graphic-design-cover.webp'},
  {title:'Art ↗', sub:'Experimental forms and moving images.', href:'https://archiwatts-art.me/', poster:'img/art-poster.jpg', video:'vid/art-animation.mp4'}
];
const SERVICES = {title:'Services', sub:'Floor plans, as-builts, and renderings, to order.', href:'services/index.html', poster:'img/home/services-cover.webp', sheet:{proj:'Dover', desc:'Courtyard house with pool', title:'First floor plan', no:'A-101', scale:'1/8" = 1\'-0"'}};
const DRAFTING = {title:'Drafting', sub:'Ten drawing sets: houses, construction details and timber case studies.', href:'galleries/drafting.html', poster:'img/home/drafting-cover.webp', sheet:{proj:'UBC Tallwood House', desc:'Mass-timber column connections', title:'Column splice', no:'A-503', scale:'NTS'}, topcap:'A-200 · Construction documents'};
CARDS.splice(1, 0, SERVICES, DRAFTING, CITY);
CARDS.push({title:'Traditional Portfolio', sub:'The 2024 architectural portfolio, page by page.', href:'galleries/portfolio.html#year-2024', poster:'img/arc-portfolio/2024/page-01.webp', contain:true}); CARDS.forEach(c => delete c.wide);

/* ---------- templates ---------- */
/* phone-sized copies (name-800.webp / name-1200.webp) sit beside every photo under img/ and portfolio-assets/; tiles are only 1000 px wide */
const copyOf = (s, w) => s.replace(/\.(webp|jpe?g|png)(\?[^#]*)?$/i, '-' + w + '.webp');
const hasCopies = s => /^(img|portfolio-assets)\/[^?#]+\.(webp|jpe?g)(\?v=[\w.-]+)?$/i.test(s) && !/\/logos\/|^img\/share\//.test(s);
const srcset = (s, sizes) => hasCopies(s) ? ` srcset="${copyOf(s, 800)} 800w, ${/^img\/tiles\//.test(s) ? '' : copyOf(s, 1200) + ' 1200w, '}${s} ${/^img\/tiles\//.test(s) ? 1000 : 2048}w" sizes="${sizes}"` : '';
const phoneMedia = matchMedia('(max-width:900px)').matches;
const img = (src, alt, extra = '', sizes = '(max-width:760px) 100vw, 40vw') => `<img src="${src}"${srcset(src, sizes)} alt="${alt}" loading="lazy" decoding="async" ${extra}>`;

const modelTile = p => `<article class="tile">
<a class="thumb" href="${p.href || p.id + '/' + p.id + '.html'}" aria-label="${p.title}: explore in 3D" tabindex="-1">${img(p.img, p.title + ' 3D model')}</a>
<div class="body"><h3>${p.title}</h3><small>${p.tag}</small>
<div class="btns">
<a class="btn dk-only" href="${p.href || p.id + '/' + p.id + '.html'}">Explore in 3D ↗</a>
<a class="btn alt dk-only" href="${p.story || p.id + '/story.html'}">Project story →</a>
<a class="btn ph-only" href="${p.story || p.id + '/story.html'}">Project story →</a>
<a class="btn alt ph-only" href="${p.href || p.id + '/' + p.id + '.html'}">Open 3D model anyway ↗</a>
</div><p class="note">On a phone, tap &ldquo;Load 3D model&rdquo; to open the lighter phone version.</p></div></article>`;

const row = (title, sub, thumb, main, links = '') => `<div class="row"><span class="t">${thumb}</span>
<a class="m" href="${main}"><b>${title}</b><small>${sub}</small></a>${links ? `<span class="links">${links}</span>` : ''}</div>`;

const moreRow = p => {
  const base = p.href || `interactive/${p.slug}/index.html`;
  const studies = p.studies ? `<a href="${base}?study=2">Study 2</a><a href="${base}?study=3">Study 3</a>` : '';
  return row(p.title, p.sub, img(p.thumb || `interactive/${p.slug}/preview.webp?v=c5`, ''), base, `<a href="${p.gallery}">Gallery →</a>${studies}`);
};

const linkRow = r => row(r.title, r.sub, r.img ? img(r.img, '') : (r.badge || ''), r.href);

const tileLink = (href, src, alt, title, sub) => `<a class="tile" href="${href}"><span class="thumb">${img(src, alt)}</span><span class="body"><h3>${title}</h3><small>${sub}</small></span></a>`;

const threeD = [...MAIN.filter(p => p.title !== HERO.title).map(p => ({title:p.title, href:p.href || p.id + '/' + p.id + '.html'})),
  ...MORE.map(p => ({title:p.title.replace(' · Version ', ' '), href:p.href || `interactive/${p.slug}/index.html`}))];
const colCard = c => `<div class="ov-col"><h3>${c.h}</h3><a class="ov-card${c.contain ? ' contain' : ''}" href="${c.href}"><span class="ov-fr">${c.plain ? `<img src="${c.img}" alt="${c.title}" loading="lazy" decoding="async">` : img(c.img, c.title, '', '(max-width:760px) 50vw, 25vw')}<span class="ov-cap"><b>${c.title}</b><small>${c.sub}</small></span></span></a><a class="ov-go" href="${c.allHref}">${c.all} →</a></div>`;
const panels = {
  overview: () => `<h2 class="ov-h">Interactive</h2>
<div class="ov-inter"><a class="ov-hero" href="${HERO.href}"><span class="ov-fr">${img(HERO.img, HERO.alt, 'fetchpriority="high"', '(max-width:1000px) 100vw, 66vw').replace(' loading="lazy"', '')}<span class="ov-cap"><span class="ov-k">Highlighted project</span><b>${HERO.title}</b></span></span></a>
<div class="ov-all"><h3>View all projects</h3><p>${threeD.length} more projects to explore in 3D</p><ul class="ov-list">${threeD.map(p => `<li><a href="${p.href}">${p.title}</a></li>`).join('')}</ul><a class="ov-go" href="interactive/index.html">View all projects →</a></div></div>
<div class="ov-cols">${COLS.map(colCard).join('')}</div>`,
  stories: () => {
    const d = STORY_PAGE[0], lg = f => `img/project-logos/${f}`;
    const cardImg = e => e.plain ? `<img src="${e.cd}" alt="${e.t}" loading="lazy" decoding="async"${e.pos ? ` style="object-position:${e.pos}"` : ''}>` : img(e.cd, e.t, e.pos ? `style="object-position:${e.pos}"` : '', '(max-width:600px) 50vw, (max-width:1000px) 33vw, 30vw');
    return `<h2 class="ov-h">Project stories</h2><p class="st-sub">${new Set(STORY_PAGE.map(e => e.n.slice(0, 5))).size} projects · ${STORY_PAGE.length} entries · newest first</p>
<div class="st-feat" id="stFeat">
<a class="st-hero" id="stHero" href="${d.s}"><span class="st-fr"><img id="stImg" src="${d.h || d.cd}" alt="${d.t}" fetchpriority="high" decoding="async" style="object-position:${d.hp || d.pos || ''}"></span></a>
<div class="st-about"><span class="ov-k" id="stK">Highlighted project · ${d.n}</span><div class="st-tl"><img id="stLogo" src="${lg(d.lg)}" alt=""><h3 id="stT">${d.t}</h3></div>
<p id="stLede">${d.lede}</p>
<div class="st-facts"><div><span class="st-mono">Type</span><b id="stTy">${d.ty}</b></div><div><span class="st-mono" id="stSl">${d.sl}</span><b id="stSv">${d.sv}</b></div><div><span class="st-mono">Sq ft</span><b class="st-tbd">To add</b></div></div>
<div class="st-axo" id="stPanel" role="img" aria-label="3D model view" style="background-image:url('${d.pn}')"></div>
<div class="st-links"><a class="ov-go" id="stStory" href="${d.s}">Read the story →</a><a class="ov-go" id="st3d" href="${d.m}">Explore in 3D →</a></div></div>
<nav class="st-list" aria-label="All project stories"><h3>All projects</h3><ul id="stList">${STORY_PAGE.map((e, i) => `<li><a href="${e.s}" data-i="${i}"${i ? '' : ' class="on"'}><img src="${lg(e.lg)}" alt=""><span><i>${e.n}</i>${e.t}</span></a></li>`).join('')}</ul></nav>
</div>
<div class="st-grid">${STORY_PAGE.map(e => `<div class="st-story"><a class="st-card" href="${e.s}"><span class="st-fr">${cardImg(e)}</span></a><div class="st-desc"><div class="st-dh"><img src="${lg(e.lg)}" alt="${e.t} logo" loading="lazy"><div><i>${e.n}</i><b>${e.t}</b></div></div><dl><dt>Type</dt><dd>${e.ty}</dd><dt>Sq ft</dt><dd class="st-tbd">To add</dd><dt>Concept</dt><dd>${e.c}</dd></dl></div></div>`).join('')}</div>`;
  }
};

/* ---------- build ---------- */
const svg = $('svgsrc').innerHTML;
const tilt = $('tilt');
for (let z = 8; z >= 0; z -= 2) {
  const d = document.createElement('div');
  d.className = 'layer' + (z ? '' : ' front');
  d.style.setProperty('--z', z);
  d.setAttribute('aria-hidden', 'true');
  d.innerHTML = svg;
  tilt.append(d);
}
$('home').firstElementChild.innerHTML = svg;

/* the sheet index (aw-nav.js): the same list, numbers and targets as every other page */
$('links').innerHTML = window.AW ? AW.links({root: '', home: true}).replace(/^<ul class="aw-links">|<\/ul>$/g, '') : '';
const archLi = $('links').querySelector('a[data-r=arch]') && $('links').querySelector('a[data-r=arch]').parentElement;
const SHEET = {home: ['CS', 'Cover sheet'], arch: ['A-000', 'Architecture'], about: ['I-001', 'About & Contact']};

$('cards').innerHTML = CARDS.map(c => `<article class="card${c.wide ? ' wide' : ''}">
<a class="cover" href="${c.href}"${c.href.startsWith('http') ? ' rel="noopener"' : ''}>${c.topcap ? `<div class="cap top"><b>${c.title}</b><span>${c.topcap}</span></div>` : ''}<div class="frame${c.sheet ? ' sheetframe' : ''}">${
  c.sheet ? `<div class="sf-field">${img(c.poster, c.title + ' drawing')}</div><div class="sf-strip" aria-hidden="true"><div class="sf-b sf-firm"><i class="sf-logo">${svg}</i><span>ArchiWatts<small>Drawing set</small></span></div><div class="sf-b"><em>Project</em><strong>${c.sheet.proj}</strong><small>${c.sheet.desc}</small></div><div class="sf-b sf-stamp"><span class="sf-nfc">Not for construction</span><span class="sf-seal"><b>Case<br>Study</b></span></div><div class="sf-b sf-grow"></div><div class="sf-b"><em>Scale</em><small>${c.sheet.scale}</small></div><div class="sf-b"><em>Sheet title</em><b>${c.sheet.title}</b></div><div class="sf-b sf-no"><em>Sheet</em><strong>${c.sheet.no}</strong></div></div>` :
  c.video ? `<video src="${phoneMedia ? c.video.replace(/\.mp4$/, '-480.mp4') : c.video}" poster="${phoneMedia && hasCopies(c.poster) ? copyOf(c.poster, 800) : c.poster}" muted loop playsinline preload="none" aria-label="${c.title.replace(' ↗','')} preview"></video>`
          : `<img class="${c.contain ? 'contain' : ''}" src="${c.poster}"${srcset(c.poster, '(max-width:760px) 100vw, 60vw')} alt="${c.title} preview" loading="lazy">`}</div>
<div class="cap"><b>${c.title}</b><span>${c.sub}</span></div></a>${c.video ? '<button class="vt" type="button">Pause preview</button>' : ''}</article>`).join('');

$('tabs').innerHTML = CATS.map(([id, t, href]) => `<li><a href="${href}" data-c="${id}">${t}</a></li>`).join('');
/* phones: the category strip scrolls sideways; fade the edge that has more tabs behind it, and keep the current tab in view */
const tabs = $('tabs');
function tabEdges() {
  const max = tabs.scrollWidth - tabs.clientWidth;
  tabs.dataset.edge = max < 2 ? 'none' : tabs.scrollLeft < 2 ? 'start' : tabs.scrollLeft > max - 2 ? 'end' : 'mid';
}
function showTab(cat) {
  const a = tabs.querySelector(`[data-c="${cat}"]`);
  if (a && tabs.scrollWidth > tabs.clientWidth + 1) {
    const r = a.getBoundingClientRect(), s = tabs.getBoundingClientRect();
    if (r.left < s.left + 16 || r.right > s.right - 16) tabs.scrollBy({left: r.left - s.left - 16, behavior: reducedMotion() ? 'auto' : 'smooth'});
  }
  tabEdges();
}
const reducedMotion = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
tabs.addEventListener('scroll', tabEdges, {passive: true});
addEventListener('resize', tabEdges, {passive: true});
$('panels').innerHTML = `<section class="panel ov" id="cat-overview" aria-label="Architecture overview" hidden>${panels.overview()}</section><section class="panel" id="cat-stories" aria-label="Project stories" hidden>${panels.stories()}</section>`;

/* Project Stories: pointing at (or focusing) a name in the list shows that project in the highlight until another is chosen; a click or tap opens its story */
{
  const F = $('stFeat'); let cur = 0, t;
  const show = k => {
    if (k === cur) return; cur = k; const d = STORY_PAGE[k];
    document.querySelectorAll('#stList a').forEach((a, i) => a.classList.toggle('on', i === k));
    F.classList.add('swap'); clearTimeout(t);
    t = setTimeout(() => {
      const im = $('stImg'), src = d.h || d.cd;
      im.src = d.plain || !hasCopies(src) ? src : copyOf(src, 1200); im.alt = d.t; im.style.objectPosition = d.hp || d.pos || '';
      $('stK').textContent = 'Highlighted project · ' + d.n; $('stT').textContent = d.t; $('stLogo').src = 'img/project-logos/' + d.lg;
      $('stLede').textContent = d.lede; $('stTy').textContent = d.ty; $('stSl').textContent = d.sl; $('stSv').textContent = d.sv;
      const pa = $('stPanel'); pa.hidden = !d.pn; if (d.pn) pa.style.backgroundImage = `url('${d.pn}')`;
      $('stHero').href = $('stStory').href = d.s; const m = $('st3d'); m.hidden = !d.m; if (d.m) m.href = d.m;
      F.classList.remove('swap');
    }, reducedMotion() ? 0 : 160);
  };
  document.querySelectorAll('#stList a').forEach(a => { const k = +a.dataset.i; a.addEventListener('mouseenter', () => show(k)); a.addEventListener('focus', () => show(k)); });
}

/* ---------- videos ---------- */
const reduced = matchMedia('(prefers-reduced-motion:reduce)');
const videos = [...document.querySelectorAll('#cards video')];
function syncVideos() {
  for (const v of videos) {
    const btn = v.closest('.card').querySelector('.vt');
    const wantPlay = body.dataset.v === 'home' && !document.hidden && v.dataset.inView === 'true' && v.dataset.paused !== 'true';
    if (wantPlay) { const p = v.play(); if (p) p.catch(() => {}); } else v.pause();
    btn.textContent = v.dataset.paused === 'true' ? 'Play preview' : 'Pause preview';
    btn.setAttribute('aria-label', btn.textContent + ': ' + v.getAttribute('aria-label'));
  }
}
videos.forEach(v => {
  /* owner's call: previews autoplay even with reduced motion on; the Pause button still stops them */
  v.closest('.card').querySelector('.vt').onclick = () => {
    v.dataset.paused = String(v.dataset.paused !== 'true');
    syncVideos();
  };
});
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => { for (const e of es) e.target.dataset.inView = String(e.isIntersecting); syncVideos(); }, {threshold: .25});
  videos.forEach(v => io.observe(v));
} else videos.forEach(v => v.dataset.inView = 'true');
document.addEventListener('visibilitychange', syncVideos);

/* ---------- routing ---------- */
const views = {home: $('vHome'), arch: $('vArch'), about: $('vAbout')};
/* phones and touch screens skip the logo intro and open straight on the home view (owner's call) */
const skipIntro = matchMedia('(pointer:coarse), (hover:none), (max-width:760px)').matches;
let first = true;
function route() {
  const hash = location.hash.slice(1);
  if (!hash && skipIntro) { history.replaceState(null, '', location.pathname + location.search + '#home'); return route(); }
  if (!hash) { body.classList.remove('docked'); window.AW && AW.close(); body.dataset.v = 'intro'; syncVideos(); return; }
  const [r, sub0] = hash.split('/');
  /* old tab links: #arch/studies is now #arch/stories; the other tabs now have pages of their own */
  const sub = sub0 === 'studies' ? 'stories' : sub0;
  const away = r === 'arch' && CATS.find(c => c[0] === sub && !c[2].startsWith('#'));
  if (away) { location.replace(away[2]); return; }
  const v = r === 'arch' ? 'arch' : (r === 'about' || r === 'contact') ? 'about' : 'home';
  body.classList.add('docked');
  window.AW && AW.close();
  body.dataset.v = v;
  for (const [k, el] of Object.entries(views)) { el.hidden = k !== v; el.inert = k !== v; }
  const cat = sub === 'stories' ? 'stories' : 'overview';
  document.querySelectorAll('.panel').forEach(p => p.hidden = p.id !== 'cat-' + cat);
  document.querySelectorAll('[data-c]').forEach(a => { if (v === 'arch' && a.dataset.c === cat) a.setAttribute('aria-current', a.closest('#links') ? 'page' : 'true'); else a.removeAttribute('aria-current'); });
  if (v === 'arch') showTab(cat);
  if (archLi) archLi.classList.toggle('aw-path', v === 'arch');
  const sh = SHEET[v]; $('bar-no').textContent = $('tb-no').textContent = sh[0]; $('bar-t').textContent = $('tb-t').textContent = sh[1];
  document.querySelectorAll('#links a[data-r]').forEach(a => { if (a.dataset.r === v) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  document.title = {home: 'ArchiWatts | Architecture, graphics, and art', arch: 'Architecture | ArchiWatts', about: 'About & Contact | ArchiWatts'}[v];
  scrollTo(0, 0);
  if (!first) { const h = views[v].querySelector('h1'); h && h.focus({preventScroll: true}); }
  first = false;
  syncVideos();
}
function enter() { location.hash = 'home'; }
$('logo').addEventListener('click', enter);
/* the phone menu (Sheets button) is wired by aw-nav.js */
document.querySelectorAll('[data-go]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); location.hash = a.dataset.go; }));
addEventListener('hashchange', route);
addEventListener('wheel', e => { if (!location.hash && e.deltaY > 20) enter(); }, {passive: true});
let startY = 0;
addEventListener('touchstart', e => { startY = e.touches[0].clientY; }, {passive: true});
addEventListener('touchend', e => { if (!location.hash && startY - e.changedTouches[0].clientY > 50) enter(); }, {passive: true});
let frame = 0, pt;
addEventListener('pointermove', e => {
  if (location.hash || reduced.matches) return;
  pt = e; if (frame) return;
  frame = requestAnimationFrame(() => { frame = 0; tilt.style.setProperty('--ry', (pt.clientX / innerWidth - .5) * 34 + 'deg'); tilt.style.setProperty('--rx', (.5 - pt.clientY / innerHeight) * 22 + 'deg'); });
}, {passive: true});
/* ---------- ambient circuit background: faint traces like the logo, with pink pulses ---------- */
(() => {
  const c = $('bg'); if (!c) return;
  const ctx = c.getContext('2d');
  const phone = matchMedia('(max-width:760px)').matches;
  let W = 0, H = 0, D = 1, paths = [], raf = 0, last = 0, running = false;
  const rnd = (a, b) => a + Math.random() * (b - a);
  function build() {
    D = Math.min(devicePixelRatio || 1, 1.5);
    W = c.width = Math.round(innerWidth * D); H = c.height = Math.round(innerHeight * D);
    const g = 56 * D, count = phone ? 7 : 16;
    paths = [];
    for (let i = 0; i < count; i++) {
      let x = Math.round(rnd(0, W / g)) * g, y = Math.round(rnd(0, H / g)) * g;
      const pts = [[x, y]];
      let diag = Math.random() < .5;
      const segs = 3 + Math.floor(Math.random() * 3);
      for (let s = 0; s < segs; s++) {
        const n = 2 + Math.floor(Math.random() * 5), sx = Math.random() < .5 ? 1 : -1;
        if (diag) { x += sx * n * g; y += n * g; } else { y += (Math.random() < .5 ? 1 : -1) * n * g; }
        pts.push([x, y]); diag = !diag;
      }
      let len = 0; const L = [0];
      for (let k = 1; k < pts.length; k++) { len += Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]); L.push(len); }
      paths.push({pts, L, len, t: Math.random(), v: rnd(.00004, .00009), node: ['ring', 'dot', 'pink'][Math.floor(Math.random() * 3)]});
    }
  }
  function at(p, t) {
    const d = t * p.len; let k = 1; while (k < p.L.length - 1 && p.L[k] < d) k++;
    const a = p.pts[k - 1], b = p.pts[k], u = (d - p.L[k - 1]) / (p.L[k] - p.L[k - 1] || 1);
    return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
  }
  function draw(dt) {
    ctx.clearRect(0, 0, W, H);
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    for (const p of paths) {
      ctx.strokeStyle = 'rgba(242,240,244,.075)'; ctx.lineWidth = 1.6 * D;
      ctx.beginPath(); p.pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
      const e = p.pts[p.pts.length - 1];
      ctx.beginPath(); ctx.arc(e[0], e[1], 5 * D, 0, 7);
      if (p.node === 'pink') { ctx.fillStyle = 'rgba(224,85,124,.35)'; ctx.fill(); }
      else if (p.node === 'dot') { ctx.fillStyle = 'rgba(242,240,244,.10)'; ctx.fill(); }
      else { ctx.strokeStyle = 'rgba(242,240,244,.12)'; ctx.stroke(); }
      p.t = (p.t + p.v * dt) % 1;
      const [px, py] = at(p, p.t);
      const g = ctx.createRadialGradient(px, py, 0, px, py, 14 * D);
      g.addColorStop(0, 'rgba(224,85,124,.75)'); g.addColorStop(1, 'rgba(224,85,124,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(px, py, 14 * D, 0, 7); ctx.fill();
    }
  }
  function frame(now) {
    raf = 0;
    if (!running) return;
    if (now - last >= (phone ? 50 : 33)) { draw(Math.min(now - last, 100)); last = now; }
    raf = requestAnimationFrame(frame);
  }
  function sync() {
    const should = body.classList.contains('docked') && !document.hidden && !reduced.matches;
    if (should && !running) { running = true; last = performance.now(); if (!raf) raf = requestAnimationFrame(frame); }
    else if (!should) { running = false; if (raf) { cancelAnimationFrame(raf); raf = 0; } if (body.classList.contains('docked')) draw(0); }
  }
  build();
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { build(); sync(); draw(0); }, 200); });
  document.addEventListener('visibilitychange', sync);
  addEventListener('hashchange', sync);
  new MutationObserver(sync).observe(body, {attributes: true, attributeFilter: ['class']});
  sync();
})();
route();
})();

/* Hidden Gems City: mark the cards for the new layout, dress the city card, add the intro-screen entry */
(() => { const url = 'game/window.html';
  [...document.querySelectorAll('#cards .card')].forEach((c, i) => c.classList.add(['c-arch', 'c-svc', 'c-draft', 'c-city', 'c-gd', 'c-art', 'c-pf'][i]));
  const f = document.querySelector('#cards .c-city .frame');
  if (f) { f.style.position = 'relative'; f.insertAdjacentHTML('beforeend', '<span class="citytag">New</span>'); }
  const card = document.querySelector('#cards .c-city'); if (card) card.insertAdjacentHTML('beforeend', '<p class="citynote">Touch controls: drag to move and look.</p>');
  document.body.insertAdjacentHTML('beforeend', '<div id="introacts"><button id="entersheets" type="button">Open the sheet set</button><a id="entercity" href="' + url + '"><img src="game/brand/gem-mark.png" alt="">Enter Hidden Gems City</a></div>');
  document.getElementById('entersheets').addEventListener('click', () => { location.hash = 'home'; });   // same as clicking the logo
})();