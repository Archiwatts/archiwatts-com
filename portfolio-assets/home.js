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
  {title:'London Vertical Farm · v.1', sub:'3D model', slug:'london-vertical-farm-v1', gallery:'London-Vertical-Farm/story.html'},
  {title:'London Vertical Farm · v.2', sub:'3D model', slug:'london-vertical-farm-v2', gallery:'London-Vertical-Farm/story.html'},
  {title:'A Moment in Monument', sub:'Winter Stations 2027 · interactive wall', slug:'winter-station-2027', gallery:'projects/winter-station-2027/index.html'}
];
const STORIES = [
  {title:'Hive', sub:'A new ground above the city.', href:'Hive/story.html', img:'img/Hive/renders/archiwatts-hive-render.webp'},
  {title:'Phalanstery', sub:'A city within a frame.', href:'Phalanstery/story.html', img:'img/Phalanstery/renders/archiwatts-phalanstery-3d-model.webp'},
  {title:'Tranquil River', sub:'A hidden spring. A timber ribcage.', href:'Tranquil-River/story.html', img:'img/Tranquil-River/renders/archiwatts-tranquil-river-render.webp'},
  {title:'Net Zero School', sub:'Learning across a connected campus.', href:'Net-Zero-School/story.html', img:'img/Net-Zero-School/drafting/best-energy-model.webp'},
  {title:'London Vertical Farm', sub:'Vertical farming studies.', href:'London-Vertical-Farm/story.html', img:'img/London-Vertical-Farm/renders/archiwatts-london-vertical-farm-render.webp'},
  {title:'Early Studies & Experiments', sub:'First two years: design, hand drawings, CAD, and digital models.', href:'Early-Studies/index.html', badge:'ES'}
];
/* Project stories, newest first (owner, 2026-12-08); sheet numbers match aw-nav.js */
const PROJECTS = [
  {title:'A-101 · A Moment in Monument', sub:'Winter Stations 2027 · interactive wall', href:'projects/winter-station-2027/index.html', img:'interactive/winter-station-2027/preview.webp'},
  {title:'A-102 · Net Zero School', sub:'Learning across a connected campus.', href:'Net-Zero-School/story.html', img:'img/Net-Zero-School/drafting/best-energy-model.webp'},
  {title:'A-103 · Hive', sub:'A new ground above the city.', href:'Hive/story.html', img:'img/Hive/renders/archiwatts-hive-render.webp'},
  {title:'A-104 · Tranquil River', sub:'A hidden spring. A timber ribcage.', href:'Tranquil-River/story.html', img:'img/Tranquil-River/renders/archiwatts-tranquil-river-render.webp'},
  {title:'A-105 · Venice Apartments', sub:'A residential block on a Venetian canal.', href:'projects/venice-redesign/index.html', img:'interactive/venice-apartments/preview.webp?v=c5'},
  {title:'A-106 · North Beach Youth Center', sub:'Tropical architecture for the future.', href:'projects/north-beach-youth-center/index.html', img:'interactive/north-beach-youth-center/preview.webp?v=c5'},
  {title:'A-107 · Museum of Emotions', sub:'Three studies · 3D', href:'projects/museum-of-emotions/index.html', img:'img/interactive-index/museum-of-emotions-v1-model.webp?v=c5'},
  {title:'A-108 · London Vertical Farm', sub:'Vertical farming studies · two 3D models', href:'London-Vertical-Farm/story.html', img:'img/London-Vertical-Farm/renders/archiwatts-london-vertical-farm-render.webp'},
  {title:'A-109 · Allure Waterways', sub:'A water tank on deck 8.', href:'projects/allure-of-the-sea/index.html', img:'interactive/allure-waterways/preview.webp?v=c5'},
  {title:'A-110 · Wheels on Water', sub:'An accessible houseboat.', href:'projects/wheels-on-water/index.html', img:'interactive/wheels-on-water/preview.webp?v=c5'},
  {title:'A-111 · Phalanstery', sub:'A city within a frame.', href:'Phalanstery/story.html', img:'img/Phalanstery/renders/archiwatts-phalanstery-3d-model.webp'},
  {title:'A-112 · Computational Design Studies', sub:'Parametric tectonics.', href:'projects/computational-design-studies/index.html', badge:'CD'},
  {title:'A-113 · Early Studies & Experiments', sub:'First two years: design, hand drawings, CAD, and digital models.', href:'Early-Studies/index.html', badge:'ES'}
];
/* STORY_PAGE, the Project Stories page (owner, 2026-12-12): one entry per project, with each version of Museum of Emotions and London Vertical Farm.
   n sheet, t title, ty type, sl/sv second fact, lede highlight text, c concept, s story, m 3D model, cd card image, pn 3D panel image,
   lg logo in img/project-logos, h/hp highlight image and position when it differs from the card, pos card position, plain = no -1200 copy.
   Square footage is not on the site yet, so it shows "To add". */
const STORY_PAGE = [{"n":"A-101","t":"A Moment in Monument","ty":"Competition entry · individual","sl":"Site","sv":"Winter shoreline, Toronto","lede":"What if a monument remembered everyone who touched it? Three perforated walls of sliding tubes stand on the winter shoreline. Visitors press into them with a hand or a shoulder and leave a temporary impression, so the wall is never finished.","c":"Walls of sliding tubes that keep the mark of every visitor.","s":"projects/winter-station-2027/index.html","m":"interactive/winter-station-2027/index.html","cd":"img/additions/studies-experiments/winter-station-2027/renders/render-wall-portrait.webp","pn":"interactive/winter-station-2027/preview-hd.webp","lg":"winter-station-2027.svg","h":"img/arch-index/stories-monument-wall.webp","hp":"100% 50%","plain":1},{"n":"A-102","t":"Net Zero School","ty":"K–12 net zero school","sl":"Location","sv":"Coral Gables, Florida","lede":"A K–12 school proposal for the Henry S. West Laboratory School, with separate learning buildings linked by paths, ramps and shared courtyards, designed to produce as much energy as it uses.","c":"Linked learning buildings that make as much energy as they use.","s":"Net-Zero-School/story.html","m":"Net-Zero-School/Net-Zero-School.html","cd":"img/Net-Zero-School/renders/archiwatts-net-zero-school-render.webp","pn":"img/tiles/net-zero-school-800.webp","lg":"net-zero-school.svg"},{"n":"A-103","t":"Hive","ty":"Mixed-use capstone","sl":"Location","sv":"2301 NW 33rd Ave, Miami","lede":"A capstone proposal that connects a neighborhood edge, residences and a canal-side public realm, with an elevated shared landscape lifted above the street.","c":"A shared landscape lifted above the street.","s":"Hive/story.html","m":"Hive/Hive.html","cd":"img/Hive/renders/archiwatts-hive-render.webp","pn":"img/tiles/hive-800.webp","lg":"hive.webp"},{"n":"A-104","t":"Tranquil River","ty":"Sanctuary · design-build","sl":"Location","sv":"Kikuletwa, Tanzania","lede":"Tranquil Oasis is a sequence of shelter and openness along the turquoise water of Kikuletwa Hot Springs, from a public sanctuary through transitional tunnels to an intimate one.","c":"Shelter and openness along a hot spring, held by timber ribs.","s":"Tranquil-River/story.html","m":"Tranquil-River/Tranquil-River.html","cd":"img/Tranquil-River/renders/archiwatts-tranquil-river-render.webp","pn":"img/tiles/tranquil-river-800.webp","lg":"tranquil-river.png"},{"n":"A-105","t":"Venice Apartments","ty":"Residential block","sl":"Location","sv":"Venetian canal, Venice","lede":"A residential block on a Venetian canal, designed with Annsley Barton and Emel Yilmaz in ARC305. The main apartment is the middle building, with the louvered entrance and the side-gate entry.","c":"A louvered apartment block on a Venetian canal.","s":"projects/venice-redesign/index.html","m":"interactive/venice-apartments/index.html","cd":"img/additions/studies-experiments/venice-redesign/renders/archiwatts-venice-apartments-render.webp","pn":"interactive/venice-apartments/preview.webp","lg":"venice-apartments.svg"},{"n":"A-106","t":"North Beach Youth Center","ty":"Youth community center","sl":"Location","sv":"North Beach, Miami","lede":"A youth community center in North Beach, Miami, from the ARC306 integrated design studio at the University of Miami, studied through cross ventilation, sun and structure.","c":"Tropical design shaped by cross ventilation, sun and structure.","s":"projects/north-beach-youth-center/index.html","m":"interactive/north-beach-youth-center/index.html","cd":"img/additions/studies-experiments/north-beach-youth-center/render/archiwatts-north-beach-youth-center-render.webp","pn":"interactive/north-beach-youth-center/preview.webp","lg":"north-beach-youth-center.png"},{"n":"A-107 · v.1","t":"Museum of Emotions · v.1","ty":"Museum · experiential space","sl":"Study","sv":"v.1 of 3","lede":"The first of three studies of a museum built around emotion, developed through drawings, renders and presentation boards.","c":"v.1: drawings, renders and presentation boards.","s":"projects/museum-of-emotions/index.html#version-1-drawings","m":"interactive/museum-of-emotions/index.html","cd":"img/additions/studies-experiments/museum-of-emotions/version-1/renders/archiwatts-museum-of-emotions-v1-render.webp","pn":"img/interactive-index/museum-of-emotions-v1-model.webp","lg":"museum-of-emotions.png"},{"n":"A-107 · v.2","t":"Museum of Emotions · v.2","ty":"Museum · experiential space","sl":"Study","sv":"v.2 of 3","lede":"The second study of a museum built around emotion, developed through drawings, renders and an animation.","c":"v.2: drawings, renders and an animation.","s":"projects/museum-of-emotions/index.html#version-2-drawings","m":"interactive/museum-of-emotions/index.html","cd":"img/additions/studies-experiments/museum-of-emotions/version-2/renders/archiwatts-museum-of-emotions-v2-render.webp","pn":"img/interactive-index/museum-of-emotions-v1-model.webp","lg":"museum-of-emotions.png"},{"n":"A-107 · v.3","t":"Museum of Emotions · v.3","ty":"Museum · experiential space","sl":"Study","sv":"v.3 of 3","lede":"The third study of a museum built around emotion, the Evo Cube, developed through drawings and renders.","c":"v.3, the Evo Cube, in drawings and renders.","s":"projects/museum-of-emotions/index.html#version-3-drawings","m":"interactive/museum-of-emotions/index.html","cd":"img/additions/studies-experiments/museum-of-emotions/version-3/renders/archiwatts-museum-of-emotions-v3-render.webp","pn":"img/additions/studies-experiments/museum-of-emotions/version-3/drawings/evo-cube-axo-1200.webp","lg":"museum-of-emotions.png"},{"n":"A-108 · v.1","t":"London Vertical Farm · v.1","ty":"Vertical farm","sl":"Location","sv":"London, UK","lede":"The first design version of a vertical farm in London: a tapering tower with stacked growing floors and its own 3D model.","c":"v.1: a tapering tower of stacked growing floors.","s":"London-Vertical-Farm/story.html","m":"interactive/london-vertical-farm-v1/index.html","cd":"interactive/london-vertical-farm-v1/preview.webp","pn":"interactive/london-vertical-farm-v1/preview.webp","lg":"london-vertical-farm.png"},{"n":"A-108 · v.2","t":"London Vertical Farm · v.2","ty":"Vertical farm","sl":"Location","sv":"London, UK","lede":"The second design version of a vertical farm in London: a group of glass cylinder towers, with its own 3D model.","c":"v.2: a group of glass cylinder towers.","s":"London-Vertical-Farm/story.html","m":"interactive/london-vertical-farm-v2/index.html","cd":"interactive/london-vertical-farm-v2/preview.webp","pn":"interactive/london-vertical-farm-v2/preview.webp","lg":"london-vertical-farm.png"},{"n":"A-109","t":"Allure Waterways","ty":"Pool deck redesign","sl":"Site","sv":"Allure of the Seas, deck 8","lede":"A redesign of the pool deck on Royal Caribbean's Allure of the Seas for ARC409: a water tank on deck 8, with a ramp and elevators that carry guests down through the water.","c":"A water tank on deck 8 that guests ride down through.","s":"projects/allure-of-the-sea/index.html","m":"interactive/allure-waterways/index.html","cd":"img/additions/studies-experiments/allure-of-the-sea/renders/archiwatts-allure-waterways-render.webp","pn":"interactive/allure-waterways/preview.webp","lg":"allure.png","plain":1},{"n":"A-110","t":"Wheels on Water","ty":"Floating home · accessibility","sl":"Program","sv":"Aqua therapy, living, helm","lede":"A two-level houseboat designed for wheelchair users, with an aqua therapy pool at its center, a fold-down boarding ramp and a lift between the decks.","c":"A two-level houseboat for wheelchair users, around a therapy pool.","s":"projects/wheels-on-water/index.html","m":"interactive/wheels-on-water/index.html","cd":"img/additions/studies-experiments/wheels-on-water/pdf-slides/wheels-on-water/archiwatts-wheels-on-water-houseboat.webp","pn":"interactive/wheels-on-water/preview-800.webp","lg":"wheels-on-water.svg"},{"n":"A-111","t":"Phalanstery","ty":"Architectural representation","sl":"Place","sv":"South Florida","lede":"A bounded urban composition of towers, courts, water and an elliptical building, linked by a circular route and read through color.","c":"Towers, courts and water bound in one frame, read through color.","s":"Phalanstery/story.html","m":"Phalanstery/Phalanstery.html","cd":"img/Phalanstery/renders/archiwatts-phalanstery-3d-model.webp","pn":"img/tiles/phalanstery-800.webp","lg":"phalanstery.svg"},{"n":"A-112","t":"Computational Design Studies","ty":"Parametric studies","sl":"Course","sv":"ARC556","lede":"Studies that grow form from a simple rule, such as dividing a line, setting circle radii along it and lofting them into a funnel.","c":"Form grown from a simple rule, like circles lofted into a funnel.","s":"projects/computational-design-studies/index.html","m":"","cd":"img/additions/studies-experiments/computational-design-studies/homework-1.webp","pn":"img/arch-index/stories-computational.webp","lg":"computational-design-studies.svg","pos":"30% 50%"},{"n":"A-113","t":"Early Studies & Experiments","ty":"Design studios · drawing","sl":"Work","sv":"Hand drawing, CAD, Revit","lede":"The first two years: design studios, hand drawing, CAD and early digital models, from a golden ratio study to a church of light and a lifeguard tower.","c":"First studios, from a golden ratio study to a church of light.","s":"Early-Studies/index.html","m":"","cd":"img/studies-and-experiments/first-2-years/design-one/design1-golden-ratio/page-01.webp","pn":"img/studies-and-experiments/first-2-years/design-one/axonometric-drawing-1-800.webp","lg":"early-studies.svg"}];
const GALLERIES = [
  {title:'North Beach Youth Center', sub:'Drawings and studies', href:'projects/north-beach-youth-center/index.html', img:'interactive/north-beach-youth-center/preview.webp?v=c5'},
  {title:'Venice Apartments', sub:'Drawings and studies', href:'projects/venice-redesign/index.html', img:'interactive/venice-apartments/preview.webp?v=c5'},
  {title:'Allure Waterways', sub:'Drawings and studies', href:'projects/allure-of-the-sea/index.html', img:'interactive/allure-waterways/preview.webp?v=c5'},
  {title:'Museum of Emotions', sub:'Drawings and studies', href:'projects/museum-of-emotions/index.html', img:'img/interactive-index/museum-of-emotions-v1-model.webp?v=c5'},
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
const HERO = {title:'North Beach Youth Center', href:'interactive/north-beach-youth-center/index.html', img:'img/additions/studies-experiments/north-beach-youth-center/render/archiwatts-north-beach-youth-center-render.webp', alt:'North Beach Youth Center from the street at dusk'};
const COLS = [
  {h:'Stories', title:'Tranquil River', sub:'A hidden spring. A timber ribcage.', href:'Tranquil-River/story.html', img:'img/Tranquil-River/renders/archiwatts-tranquil-river-render.webp', all:'View all stories', allHref:'#arch/stories'},
  {h:'Drafting', title:'UBC Tallwood House', sub:'Column to column connection', href:'galleries/drafting.html#project-ubc-tallwood-house', img:'img/arch-index/drafting-ubc-column.webp', plain:true, pos:'50% 40%', all:'View all drawing sets', allHref:'galleries/drafting.html'},
  {h:'Consulting', title:'Design360', sub:'Design consulting, 2022', href:'galleries/practice.html#project-design360', img:'img/Design360/renders/archiwatts-design360-render.webp', all:'View all consulting work', allHref:'galleries/practice.html'},
  {h:'Renders', title:'Hive', sub:'Capstone · Miami, Florida', href:'galleries/renders.html', img:'img/Hive/renders/archiwatts-hive-render.webp', all:'View all renders', allHref:'galleries/renders.html'},
  {h:'Fabrication', title:'Standing Desk', sub:'Built and tested in the shop', href:'galleries/fabrication.html#project-standing-desk', img:'img/arch-index/fabrication-standing-desk.webp', plain:true, pos:'22% 50%', all:'View all fabrication', allHref:'galleries/fabrication.html'},
  {h:'Portfolio', title:'2024 Portfolio', sub:'Collected architectural work', href:'galleries/portfolio.html#year-2024', img:'img/arc-portfolio/2024/archiwatts-architecture-portfolio-2024.webp', contain:true, all:'View all portfolio books', allHref:'galleries/portfolio.html'}
];
/* Hidden Gems City entry (second card on desktop, first on phones) */
const CITY_URL = 'game/window.html';
const CITY = {title:'Hidden Gems City', sub:'Making the unseen seen. Walk one city built from every project.', href:CITY_URL, poster:'img/home/city-cover.webp'};
const CARDS = [
  {title:'Architecture', sub:'Spatial studies, project stories, and interactive models.', href:'#arch', poster:'img/architecture-poster.jpg', video:'vid/architecture-reel.mp4', wide:true},
  {title:'Graphic Design', sub:'Branding, illustration, and graphic work.', href:'graphic-design/index.html', poster:'img/home/graphic-design-cover.webp'},
  {title:'Art ↗', sub:'Experimental forms and moving images.', href:'https://archiwatts-art.me/', poster:'img/art-poster.jpg', video:'vid/art-animation.mp4'}
];
const SERVICES = {title:'Services', sub:'Floor plans, as-builts, and renderings, to order.', href:'services/index.html', poster:'img/home/archiwatts-twin-gable-house-floor-plan.webp', sheet:{proj:'Twin Gable House', desc:'Courtyard house with pool', title:'First floor plan', no:'A-101', scale:'1/8" = 1\'-0"'}};
const DRAFTING = {title:'Drafting', sub:'Ten drawing sets: houses, construction details and timber detail studies.', href:'galleries/drafting.html', poster:'img/home/drafting-cover.webp', sheet:{proj:'UBC Tallwood House', desc:'Mass-timber column connections', title:'Column splice', no:'A-503', scale:'NTS'}, topcap:'A-200 · Construction documents'};
CARDS.splice(1, 0, SERVICES, DRAFTING, CITY);
CARDS.push({title:'Traditional Portfolio', sub:'The 2024 architectural portfolio, page by page.', href:'galleries/portfolio.html#year-2024', poster:'img/arc-portfolio/2024/archiwatts-architecture-portfolio-2024.webp', contain:true}); CARDS.forEach(c => delete c.wide);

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
  const studies = p.studies ? `<a href="${base}?study=2">v.2</a><a href="${base}?study=3">v.3</a>` : '';
  return row(p.title, p.sub, img(p.thumb || `interactive/${p.slug}/preview.webp?v=c5`, ''), base, `<a href="${p.gallery}">Gallery →</a>${studies}`);
};

const linkRow = r => row(r.title, r.sub, r.img ? img(r.img, '') : (r.badge || ''), r.href);

const tileLink = (href, src, alt, title, sub) => `<a class="tile" href="${href}"><span class="thumb">${img(src, alt)}</span><span class="body"><h3>${title}</h3><small>${sub}</small></span></a>`;

const threeD = [...MAIN.filter(p => p.title !== HERO.title).map(p => ({title:p.title, href:p.href || p.id + '/' + p.id + '.html'})),
  ...MORE.map(p => ({title:p.title, href:p.href || `interactive/${p.slug}/index.html`}))];
const colCard = c => `<div class="ov-col"><h3>${c.h}</h3><a class="ov-card${c.contain ? ' contain' : ''}" href="${c.href}"><span class="ov-fr">${c.plain ? `<img src="${c.img}" alt="${c.title}" loading="lazy" decoding="async">` : img(c.img, c.title, '', '(max-width:760px) 50vw, 25vw')}<span class="ov-cap"><b>${c.title}</b><small>${c.sub}</small></span></span></a><a class="ov-go" href="${c.allHref}">${c.all} →</a></div>`;
const panels = {
  overview: () => `<div class="aw-story sl-full" ><div class="ip-feat dp-feat dp-wide cw-feat"><div class="dp-view"><div class="dp-bar"><span class="dp-mono sl-ti"><b>${HERO.title}</b><span>Highlighted project</span></span><span class="dp-acts"><button type="button" class="dp-fsbtn sl-fs" aria-label="Full screen">⛶<span class="sl-w"> Full screen</span></button><a class="dp-pdf" href="${HERO.href}" aria-label="Open the 3D model"><span class="sl-w">Open the 3D model </span>↗</a></span></div>
<div class="dp-sheet"><a href="${HERO.href}" aria-label="Open the 3D model of ${HERO.title}">${img(HERO.img, HERO.alt, 'class="sl-pic" fetchpriority="high"', '(max-width:1000px) 100vw, 66vw').replace(' loading="lazy"', '')}</a></div><div class="dp-foot"><div class="ip-about"><div class="ip-facts"><div><span class="ip-mono">TYPE</span><b>Youth center</b></div><div><span class="ip-mono">SHEET</span><b>A-106</b></div><div><span class="ip-mono">SCOPE</span><b>3D model and drawings</b></div></div></div></div></div>
<div class="st-col"><nav class="ip-list" aria-label="All projects"><h2>All projects</h2><ul>${[{t:HERO.title,h:HERO.href,on:1}].concat(threeD.map(p=>({t:p.title,h:p.href}))).map((p,i)=>`<li><a href="${p.h}"${p.on?' class="on"':''}><span class="dp-n" aria-hidden="true">${i+1}</span><span>${p.t}</span></a><span class="cw-sub"><a href="${p.h}" aria-label="Open ${p.t}">Open ↗</a></span></li>`).join('')}</ul></nav><section class="st-story" aria-label="Story"><h2 class="st-h">Story</h2><div class="st-scroll"><p class="hv-q">Tropical architecture for the future. A youth community center in North Beach, Miami, from the ARC306 integrated design studio at the University of Miami, studied through cross ventilation, sun and structure.</p><ol class="hv-sto"><li><div class="hv-sh"><h3>Cooled by the ocean breeze</h3></div><p>The building runs north to south to catch the southeast winds off the Atlantic. A metal screen and air gaps let that air cross the whole building, so it stays cool with less need for mechanical systems.</p></li><li><div class="hv-sh"><h3>Ready for rising water</h3></div><p>The building is raised to the 18 foot water level projected for 2080. Large funnels on the roof collect rain and storm water into catch basins for everyday use, which lowers flooding and filters water back to the aquifer.</p></li><li><div class="hv-sh"><h3>Open to everyone</h3></div><p>A spiral ramp reaches every floor, so the whole center is easy to get around. Round classrooms give better sound and sight lines for people with hearing or vision impairments. The project came back in ARC408 as a 24 by 48 board, new renders and an animation.</p></li></ol><dl class="hv-facts"><div><dt>Type</dt><dd>Youth community center · ARC306 studio</dd></div><div><dt>Location</dt><dd>Collins Ave and 82nd St, North Beach, Miami Beach</dd></div><div><dt>Scope</dt><dd>Skate park, juice bar, classrooms and a gymnastics hall, raised for 2080 water levels</dd></div></dl><div class="st-more"><a href="projects/north-beach-youth-center/index.html">Read the full story →</a></div></div></section></div></div></div>
<div class="ov-cols">${COLS.map(colCard).join('')}</div>`,
  stories: () => "<div class=\"aw-story\"><div class=\"ip-feat dp-feat dp-wide cw-feat\" id=\"ipFeat\"><div class=\"dp-view\" id=\"dpView\" tabindex=\"0\">\n<div class=\"dp-bar\"><span class=\"dp-mono\" id=\"dpSet\">A Moment in Monument · Competition entry · individual</span><span class=\"dp-acts\"><button type=\"button\" class=\"dp-fsbtn\" id=\"dpFsBtn\">⛶ Full screen</button><button type=\"button\" class=\"dp-fsbtn\" id=\"cwMode\" hidden>▤ </button><a class=\"dp-pdf\" id=\"cwDl\" href=\"#\" hidden>Download PDF ↓</a><a class=\"dp-pdf\" id=\"cwWalk\" href=\"projects/winter-station-2027/index.html\">Read the full story ↗</a></span></div>\n<div class=\"dp-sheet\"><img id=\"dpImg\" src=\"img/additions/studies-experiments/winter-station-2027/pres-fin-winter-station-2027/archiwatts-a-moment-in-monument-board-1200.webp\" alt=\"A Moment in Monument, concept board, ArchiWatts architecture\" loading=\"lazy\"></div>\n<div class=\"dp-foot\"><span id=\"dpCap\">Board 1 · Concept</span><span class=\"dp-fl\"><span class=\"dp-num\" id=\"dpNum\">1 / 2</span><button type=\"button\" class=\"dp-wbtn\" id=\"dpFirst\">⇤ First</button><span class=\"dp-pg\"><button type=\"button\" id=\"dpPrev\">‹</button></span><input type=\"range\" id=\"dpRange\" min=\"1\" max=\"2\" value=\"1\"><span class=\"dp-pg\"><button type=\"button\" id=\"dpNext\">›</button></span><button type=\"button\" class=\"dp-wbtn\" id=\"dpLast\">Last ⇥</button></span><div class=\"ip-about\"><span class=\"ip-k\" id=\"dpK\"></span><div class=\"ip-tl\"><h2 id=\"dpT\">A Moment in Monument</h2></div><p id=\"dpLede\"></p><div class=\"ip-facts\"><div><span class=\"ip-mono\">TYPE</span><b id=\"dpTy\">Competition entry · individual</b></div><div><span class=\"ip-mono\" id=\"dpShL\">IMAGES</span><b id=\"dpSh\">2</b></div><div id=\"dpArW\"><span class=\"ip-mono\">SITE</span><b id=\"dpAr\">Winter shoreline, Toronto</b></div><div><span class=\"ip-mono\">SCOPE</span><b id=\"dpSc\">Walls of sliding tubes that keep the mark of every visitor.</b></div></div></div></div></div>\n<div class=\"st-col\"><nav class=\"ip-list\" aria-label=\"All projects\"><h2>All projects</h2><ul id=\"ipList\"><li><a href=\"#dpView\" data-i=\"0\" class=\"on\"><span class=\"dp-n sh\" aria-hidden=\"true\">A-101</span><span>A Moment in Monument</span></a><span class=\"cw-sub\"><a href=\"projects/winter-station-2027/index.html\">Story ↗</a></span></li><li><a href=\"#dpView\" data-i=\"1\"><span class=\"dp-n sh\" aria-hidden=\"true\">A-102</span><span>Net Zero School</span></a><span class=\"cw-sub\"><a href=\"Net-Zero-School/story.html\">Story ↗</a></span></li><li><a href=\"#dpView\" data-i=\"2\"><span class=\"dp-n sh\" aria-hidden=\"true\">A-103</span><span>Hive</span></a><span class=\"cw-sub\"><a href=\"Hive/story.html\">Story ↗</a></span></li><li><a href=\"#dpView\" data-i=\"3\"><span class=\"dp-n sh\" aria-hidden=\"true\">A-104</span><span>Tranquil River</span></a><span class=\"cw-sub\"><a href=\"Tranquil-River/story.html\">Story ↗</a></span></li><li><a href=\"#dpView\" data-i=\"4\"><span class=\"dp-n sh\" aria-hidden=\"true\">A-105</span><span>Venice Apartments</span></a><span class=\"cw-sub\"><a href=\"projects/venice-redesign/index.html\">Story ↗</a></span></li><li><a href=\"#dpView\" data-i=\"5\"><span class=\"dp-n sh\" aria-hidden=\"true\">A-106</span><span>North Beach Youth Center</span></a><span class=\"cw-sub\"><a href=\"projects/north-beach-youth-center/index.html\">Story ↗</a></span></li><li><a href=\"#dpView\" data-i=\"6\"><span class=\"dp-n sh\" aria-hidden=\"true\">A-107</span><span>Museum of Emotions v.1</span></a><span class=\"cw-sub\"><a href=\"projects/museum-of-emotions/index.html#version-1-drawings\">Story ↗</a></span></li><li><a href=\"#dpView\" data-i=\"7\"><span class=\"dp-n sh\" aria-hidden=\"true\">A-107</span><span>Museum of Emotions v.2</span></a><span class=\"cw-sub\"><a href=\"projects/museum-of-emotions/index.html#version-2-drawings\">Story ↗</a></span></li><li><a href=\"#dpView\" data-i=\"8\"><span class=\"dp-n sh\" aria-hidden=\"true\">A-107</span><span>Museum of Emotions v.3</span></a><span class=\"cw-sub\"><a href=\"projects/museum-of-emotions/index.html#version-3-drawings\">Story ↗</a></span></li><li><a href=\"#dpView\" data-i=\"9\"><span class=\"dp-n sh\" aria-hidden=\"true\">A-108</span><span>London Vertical Farm v.1</span></a><span class=\"cw-sub\"><a href=\"London-Vertical-Farm/story.html\">Story ↗</a></span></li><li><a href=\"#dpView\" data-i=\"10\"><span class=\"dp-n sh\" aria-hidden=\"true\">A-108</span><span>London Vertical Farm v.2</span></a><span class=\"cw-sub\"><a href=\"London-Vertical-Farm/story.html\">Story ↗</a></span></li><li><a href=\"#dpView\" data-i=\"11\"><span class=\"dp-n sh\" aria-hidden=\"true\">A-109</span><span>Allure Waterways</span></a><span class=\"cw-sub\"><a href=\"projects/allure-of-the-sea/index.html\">Story ↗</a></span></li><li><a href=\"#dpView\" data-i=\"12\"><span class=\"dp-n sh\" aria-hidden=\"true\">A-110</span><span>Wheels on Water</span></a><span class=\"cw-sub\"><a href=\"projects/wheels-on-water/index.html\">Story ↗</a></span></li><li><a href=\"#dpView\" data-i=\"13\"><span class=\"dp-n sh\" aria-hidden=\"true\">A-111</span><span>Phalanstery</span></a><span class=\"cw-sub\"><a href=\"Phalanstery/story.html\">Story ↗</a></span></li><li><a href=\"#dpView\" data-i=\"14\"><span class=\"dp-n sh\" aria-hidden=\"true\">A-112</span><span>Computational Design Studies</span></a><span class=\"cw-sub\"><a href=\"projects/computational-design-studies/index.html\">Story ↗</a></span></li><li><a href=\"#dpView\" data-i=\"15\"><span class=\"dp-n sh\" aria-hidden=\"true\">A-113</span><span>Early Studies</span></a><span class=\"cw-sub\"><a href=\"Early-Studies/index.html\">Story ↗</a></span></li></ul></nav><section class=\"st-story\" id=\"story\" aria-label=\"Story\"><h2 class=\"st-h\">Story</h2><div class=\"st-scroll more\"><p class=\"hv-q\">What if a monument remembered everyone who touched it? Three perforated walls of sliding tubes stand on the winter shoreline. Visitors press into them with a hand or a shoulder and leave a temporary impression, so the wall is never finished.</p><ol class=\"hv-sto\"><li><div class=\"hv-sh\"><h3>A collective portrait</h3></div><p>Three perforated walls transform the winter shoreline into a collective portrait. Sliding tubes of varying diameters invite visitors to press a hand, lean a shoulder, or trace the contours of their bodies, leaving temporary impressions on the opposite face.</p></li><li><div class=\"hv-sh\"><h3>Open corners</h3></div><p>Open corners frame views of the lake and welcome exploration from multiple directions. From afar, the walls read as textured surfaces. Up close, they reveal individual gestures and unexpected connections between people on either side.</p></li><li><div class=\"hv-sh\"><h3>Always unfinished</h3></div><p>Responding to “monument,” the project locates significance in everyday participation. Each encounter reshapes the installation, so the next visitor can discover, alter, or erase what came before. Its form remains unfinished.</p></li></ol><dl class=\"hv-facts\"><div><dt>Type</dt><dd>Winter Stations 2027 entry · individual</dd></div><div><dt>Location</dt><dd>Winter shoreline, Toronto</dd></div><div><dt>Scope</dt><dd>3 perforated walls, 6.1 m long and 2.3 m tall, with sliding PVC tubes</dd></div></dl><div class=\"st-more\"><a href=\"projects/winter-station-2027/index.html\">Read the full story →</a><a href=\"interactive/winter-station-2027/index.html\">Explore in 3D →</a></div></div></section></div></div></div><div class=\"sv2\"><section class=\"sv2-sec\" id=\"project-work\"><div class=\"sv2-bar\"><b>A-100</b><h2>Project stories</h2><span>13 projects · 16 entries</span></div><div class=\"hv-cards\"><article class=\"hv-card\"><a class=\"sv2-img dp-viewset\" data-i=\"0\" href=\"#dpView\" aria-label=\"Show A Moment in Monument in the viewer\"><img src=\"img/additions/studies-experiments/winter-station-2027/final-renders/archiwatts-a-moment-in-monument-render-1200.webp\" alt=\"\" loading=\"lazy\"></a><div class=\"sv2-rt\"><i>A-101</i><h4>A Moment in Monument</h4></div><p>Walls of sliding tubes that keep the mark of every visitor.</p><div class=\"sv2-rf\"><span>Competition entry · individual</span><a class=\"dp-viewset\" data-i=\"0\" href=\"#dpView\">Show in viewer ↑</a></div></article><article class=\"hv-card\"><a class=\"sv2-img dp-viewset\" data-i=\"1\" href=\"#dpView\" aria-label=\"Show Net Zero School in the viewer\"><img src=\"img/Net-Zero-School/renders/archiwatts-net-zero-school-render.webp\" alt=\"\" loading=\"lazy\"></a><div class=\"sv2-rt\"><i>A-102</i><h4>Net Zero School</h4></div><p>Linked learning buildings that make as much energy as they use.</p><div class=\"sv2-rf\"><span>K–12 net zero school</span><a class=\"dp-viewset\" data-i=\"1\" href=\"#dpView\">Show in viewer ↑</a></div></article><article class=\"hv-card\"><a class=\"sv2-img dp-viewset\" data-i=\"2\" href=\"#dpView\" aria-label=\"Show Hive in the viewer\"><img src=\"img/Hive/renders/archiwatts-hive-render.webp\" alt=\"\" loading=\"lazy\"></a><div class=\"sv2-rt\"><i>A-103</i><h4>Hive</h4></div><p>A shared landscape lifted above the street.</p><div class=\"sv2-rf\"><span>Mixed-use capstone</span><a class=\"dp-viewset\" data-i=\"2\" href=\"#dpView\">Show in viewer ↑</a></div></article><article class=\"hv-card\"><a class=\"sv2-img dp-viewset\" data-i=\"3\" href=\"#dpView\" aria-label=\"Show Tranquil River in the viewer\"><img src=\"img/Tranquil-River/renders/archiwatts-tranquil-river-render.webp\" alt=\"\" loading=\"lazy\"></a><div class=\"sv2-rt\"><i>A-104</i><h4>Tranquil River</h4></div><p>Shelter and openness along a hot spring, held by timber ribs.</p><div class=\"sv2-rf\"><span>Sanctuary · design-build</span><a class=\"dp-viewset\" data-i=\"3\" href=\"#dpView\">Show in viewer ↑</a></div></article><article class=\"hv-card\"><a class=\"sv2-img dp-viewset\" data-i=\"4\" href=\"#dpView\" aria-label=\"Show Venice Apartments in the viewer\"><img src=\"img/additions/studies-experiments/venice-redesign/renders/archiwatts-venice-apartments-render.webp\" alt=\"\" loading=\"lazy\"></a><div class=\"sv2-rt\"><i>A-105</i><h4>Venice Apartments</h4></div><p>A louvered apartment block on a Venetian canal.</p><div class=\"sv2-rf\"><span>Residential block</span><a class=\"dp-viewset\" data-i=\"4\" href=\"#dpView\">Show in viewer ↑</a></div></article><article class=\"hv-card\"><a class=\"sv2-img dp-viewset\" data-i=\"5\" href=\"#dpView\" aria-label=\"Show North Beach Youth Center in the viewer\"><img src=\"img/additions/studies-experiments/north-beach-youth-center/render/archiwatts-north-beach-youth-center-render.webp\" alt=\"\" loading=\"lazy\"></a><div class=\"sv2-rt\"><i>A-106</i><h4>North Beach Youth Center</h4></div><p>Tropical design shaped by cross ventilation, sun and structure.</p><div class=\"sv2-rf\"><span>Youth community center</span><a class=\"dp-viewset\" data-i=\"5\" href=\"#dpView\">Show in viewer ↑</a></div></article><article class=\"hv-card\"><a class=\"sv2-img dp-viewset\" data-i=\"6\" href=\"#dpView\" aria-label=\"Show Museum of Emotions · v.1 in the viewer\"><img src=\"img/additions/studies-experiments/museum-of-emotions/version-1/renders/archiwatts-museum-of-emotions-v1-render.webp\" alt=\"\" loading=\"lazy\"></a><div class=\"sv2-rt\"><i>A-107 · v.1</i><h4>Museum of Emotions · v.1</h4></div><p>v.1: drawings, renders and presentation boards.</p><div class=\"sv2-rf\"><span>Museum · experiential space</span><a class=\"dp-viewset\" data-i=\"6\" href=\"#dpView\">Show in viewer ↑</a></div></article><article class=\"hv-card\"><a class=\"sv2-img dp-viewset\" data-i=\"7\" href=\"#dpView\" aria-label=\"Show Museum of Emotions · v.2 in the viewer\"><img src=\"img/additions/studies-experiments/museum-of-emotions/version-2/renders/archiwatts-museum-of-emotions-v2-render.webp\" alt=\"\" loading=\"lazy\"></a><div class=\"sv2-rt\"><i>A-107 · v.2</i><h4>Museum of Emotions · v.2</h4></div><p>v.2: drawings, renders and an animation.</p><div class=\"sv2-rf\"><span>Museum · experiential space</span><a class=\"dp-viewset\" data-i=\"7\" href=\"#dpView\">Show in viewer ↑</a></div></article><article class=\"hv-card\"><a class=\"sv2-img dp-viewset\" data-i=\"8\" href=\"#dpView\" aria-label=\"Show Museum of Emotions · v.3 in the viewer\"><img src=\"img/additions/studies-experiments/museum-of-emotions/version-3/renders/archiwatts-museum-of-emotions-v3-render.webp\" alt=\"\" loading=\"lazy\"></a><div class=\"sv2-rt\"><i>A-107 · v.3</i><h4>Museum of Emotions · v.3</h4></div><p>v.3, the Evo Cube, in drawings and renders.</p><div class=\"sv2-rf\"><span>Museum · experiential space</span><a class=\"dp-viewset\" data-i=\"8\" href=\"#dpView\">Show in viewer ↑</a></div></article><article class=\"hv-card\"><a class=\"sv2-img dp-viewset\" data-i=\"9\" href=\"#dpView\" aria-label=\"Show London Vertical Farm · v.1 in the viewer\"><img src=\"interactive/london-vertical-farm-v1/preview.webp\" alt=\"\" loading=\"lazy\"></a><div class=\"sv2-rt\"><i>A-108 · v.1</i><h4>London Vertical Farm · v.1</h4></div><p>v.1: a tapering tower of stacked growing floors.</p><div class=\"sv2-rf\"><span>Vertical farm</span><a class=\"dp-viewset\" data-i=\"9\" href=\"#dpView\">Show in viewer ↑</a></div></article><article class=\"hv-card\"><a class=\"sv2-img dp-viewset\" data-i=\"10\" href=\"#dpView\" aria-label=\"Show London Vertical Farm · v.2 in the viewer\"><img src=\"img/London-Vertical-Farm/drafting/38117-the-green-house-nuke-presentation-1200.webp\" alt=\"\" loading=\"lazy\"></a><div class=\"sv2-rt\"><i>A-108 · v.2</i><h4>London Vertical Farm · v.2</h4></div><p>v.2: a group of glass cylinder towers.</p><div class=\"sv2-rf\"><span>Vertical farm</span><a class=\"dp-viewset\" data-i=\"10\" href=\"#dpView\">Show in viewer ↑</a></div></article><article class=\"hv-card\"><a class=\"sv2-img dp-viewset\" data-i=\"11\" href=\"#dpView\" aria-label=\"Show Allure Waterways in the viewer\"><img src=\"img/additions/studies-experiments/allure-of-the-sea/renders/archiwatts-allure-waterways-render.webp\" alt=\"\" loading=\"lazy\"></a><div class=\"sv2-rt\"><i>A-109</i><h4>Allure Waterways</h4></div><p>A water tank on deck 8 that guests ride down through.</p><div class=\"sv2-rf\"><span>Pool deck redesign</span><a class=\"dp-viewset\" data-i=\"11\" href=\"#dpView\">Show in viewer ↑</a></div></article><article class=\"hv-card\"><a class=\"sv2-img dp-viewset\" data-i=\"12\" href=\"#dpView\" aria-label=\"Show Wheels on Water in the viewer\"><img src=\"img/additions/studies-experiments/wheels-on-water/pdf-slides/wheels-on-water/archiwatts-wheels-on-water-houseboat.webp\" alt=\"\" loading=\"lazy\"></a><div class=\"sv2-rt\"><i>A-110</i><h4>Wheels on Water</h4></div><p>A two-level houseboat for wheelchair users, around a therapy pool.</p><div class=\"sv2-rf\"><span>Floating home · accessibility</span><a class=\"dp-viewset\" data-i=\"12\" href=\"#dpView\">Show in viewer ↑</a></div></article><article class=\"hv-card\"><a class=\"sv2-img dp-viewset\" data-i=\"13\" href=\"#dpView\" aria-label=\"Show Phalanstery in the viewer\"><img src=\"img/Phalanstery/renders/archiwatts-phalanstery-3d-model.webp\" alt=\"\" loading=\"lazy\"></a><div class=\"sv2-rt\"><i>A-111</i><h4>Phalanstery</h4></div><p>Towers, courts and water bound in one frame, read through color.</p><div class=\"sv2-rf\"><span>Architectural representation</span><a class=\"dp-viewset\" data-i=\"13\" href=\"#dpView\">Show in viewer ↑</a></div></article><article class=\"hv-card\"><a class=\"sv2-img dp-viewset\" data-i=\"14\" href=\"#dpView\" aria-label=\"Show Computational Design Studies in the viewer\"><img src=\"img/additions/studies-experiments/computational-design-studies/homework-1.webp\" alt=\"\" loading=\"lazy\"></a><div class=\"sv2-rt\"><i>A-112</i><h4>Computational Design Studies</h4></div><p>Form grown from a simple rule, like circles lofted into a funnel.</p><div class=\"sv2-rf\"><span>Parametric studies</span><a class=\"dp-viewset\" data-i=\"14\" href=\"#dpView\">Show in viewer ↑</a></div></article><article class=\"hv-card\"><a class=\"sv2-img dp-viewset\" data-i=\"15\" href=\"#dpView\" aria-label=\"Show Early Studies &amp; Experiments in the viewer\"><img src=\"img/studies-and-experiments/first-2-years/design-one/design1-golden-ratio/page-01.webp\" alt=\"\" loading=\"lazy\"></a><div class=\"sv2-rt\"><i>A-113</i><h4>Early Studies & Experiments</h4></div><p>First studios, from a golden ratio study to a church of light.</p><div class=\"sv2-rf\"><span>Design studios · drawing</span><a class=\"dp-viewset\" data-i=\"15\" href=\"#dpView\">Show in viewer ↑</a></div></article></div></section></div>"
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
/* the light around the logo's orb: a still, grainy glow with a hint of the scribble (owner approved 2026-12-24). Drawn once; it sits inside the logo, so it moves with it. */
function logoGlow() {
  const R = $('logo').offsetWidth * 21.37 / 293.92, N = Math.round(R * 13); if (!N) return;
  let s = 7; const rnd = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const nets = [4, 7, 13, 24].map(n => [n, Float32Array.from({length: (n + 2) * (n + 2)}, rnd)]);
  const cloud = (u, v) => { let q = 0, w = .5; for (const [n, a] of nets) { const x = u * n, y = v * n, i = x | 0, j = y | 0, f = x - i, g = y - j, F = f * f * (3 - 2 * f), H = g * g * (3 - 2 * g), m = n + 2; q += w * ((a[j * m + i] * (1 - F) + a[j * m + i + 1] * F) * (1 - H) + (a[j * m + m + i] * (1 - F) + a[j * m + m + i + 1] * F) * H); w *= .5; } return q / .9375; };
  const lift = (v, bg) => { v = Math.min(255, v); return v + bg * (1 - v / 255); };   // adds the page's gray, so it reads as light and not as paint
  const sheet = () => { const c = document.createElement('canvas'); c.width = c.height = N; return c; };
  const line = sheet().getContext('2d'); line.lineCap = 'round'; line.filter = 'blur(.6px)'; line.lineWidth = 1.1;
  for (let k = 0; k < 3; k++) { let a = rnd() * 6.28; const w = rnd() * 9; line.beginPath();
    for (let i = 0; i < 420; i++) { a += .085 + .05 * Math.sin(i * .07 + w); const r = R * (1.35 + .55 * k + .55 * Math.sin(i * .043 + w) + .28 * Math.sin(i * .19 + k * 2)), x = N / 2 + Math.cos(a) * r, y = N / 2 + Math.sin(a * 1.03) * r * .94; i ? line.lineTo(x, y) : line.moveTo(x, y); }
    line.strokeStyle = `rgba(255,170,200,${[.55, .4, .28][k]})`; line.stroke(); }
  const pen = line.getImageData(0, 0, N, N).data, c = $('logo-glow') || sheet(), g = c.getContext('2d'); c.width = c.height = N;
  const I = g.createImageData(N, N), D = I.data;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const d = Math.hypot(i - N / 2, j - N / 2) / R, k = (j * N + i) * 4, e = Math.max(0, d - .9) * (1.25 - .62 * cloud(i / N, j / N)), gr = rnd(), h = rnd();
    const b = (d < .9 ? .55 : Math.exp(-e * 1.02) * .92 + Math.exp(-e * .42) * .26) * Math.max(0, 1 - Math.pow(d / 6.4, 3));
    let a = b * (d < .9 ? .35 : .5 + .95 * gr); if (d > 1 && h < .10 * b + .02) a *= .18;
    const sk = pen[k + 3] / 255 * Math.exp(-Math.max(0, d - 1) * .42) * .8 * (.45 + .55 * gr), hot = Math.max(0, 1 - (d - .9) / 1.1) * (d >= .9 ? 1 : .3); a = Math.min(1, a + sk);
    D[k] = lift(236 + 19 * hot, 76); D[k + 1] = lift(70 + 95 * hot + 70 * sk, 76); D[k + 2] = lift(124 + 60 * hot + 50 * sk, 84); D[k + 3] = 255 * a;
  }
  g.putImageData(I, 0, 0); c.id = 'logo-glow'; c.setAttribute('aria-hidden', 'true'); if (!c.parentNode) tilt.append(c);
  /* while you look, light goes outward from it, slowly (owner, 2026-12-24): a copy with its middle filled in, behind the glow, which stays as it is. After the click welcome-intro.js beats it faster. Still for visitors who ask for less motion. */
  const u = $('logo-pulse') || sheet(), q = u.getContext('2d'); u.width = u.height = N; q.drawImage(c, 0, 0); q.globalCompositeOperation = 'destination-over'; const m = q.createRadialGradient(N / 2, N / 2, 0, N / 2, N / 2, R * 1.5); m.addColorStop(0, 'rgba(255,120,164,.75)'); m.addColorStop(.6, 'rgba(255,120,164,.7)'); m.addColorStop(1, 'rgba(236,70,124,0)'); q.fillStyle = m; q.fillRect(0, 0, N, N);
  if (u.parentNode) return; u.id = 'logo-pulse'; u.setAttribute('aria-hidden', 'true'); u.style.cssText = 'position:absolute;left:52.395%;top:6.013%;width:94.52%;aspect-ratio:1;pointer-events:none;opacity:0'; c.before(u);
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches) { const at = k => `translate(-50%,-50%) translateZ(.5px) scale(${k})`; u.pulse = u.animate([{transform: at(1), opacity: 0}, {transform: at(1.3), opacity: .9, offset: .45}, {transform: at(1.6), opacity: 0}], {duration: 2800, iterations: Infinity, easing: 'ease-in-out'}); }
}
logoGlow();
let glowW = $('logo').offsetWidth; addEventListener('resize', () => { const w = $('logo').offsetWidth; if (w && w !== glowW) { glowW = w; logoGlow(); } }, {passive: true});
$('home').firstElementChild.innerHTML = svg;

/* the sheet index (aw-nav.js): the same list, numbers and targets as every other page */
$('links').innerHTML = window.AW ? AW.links({root: '', home: true}).replace(/^<ul class="aw-links">|<\/ul>$/g, '') : '';
const archLi = $('links').querySelector('a[data-r=arch]') && $('links').querySelector('a[data-r=arch]').parentElement;
const SHEET = {home: ['CS', 'Cover sheet'], arch: ['A-000', 'Architecture'], about: ['I-001', 'About & Contact']};

$('cards').innerHTML = CARDS.map(c => `<article class="card${c.wide ? ' wide' : ''}">
<a class="cover" href="${c.href}"${c.href.startsWith('http') ? ' rel="noopener"' : ''}>${c.topcap ? `<div class="cap top"><b>${c.title}</b><span>${c.topcap}</span></div>` : ''}<div class="frame${c.sheet ? ' sheetframe' : ''}">${
  c.sheet ? `<div class="sf-field">${img(c.poster, c.title + ' drawing')}</div><div class="sf-strip" aria-hidden="true"><div class="sf-b sf-firm"><i class="sf-logo">${svg}</i><span>ArchiWatts<small>Drawing set</small></span></div><div class="sf-b"><em>Project</em><strong>${c.sheet.proj}</strong><small>${c.sheet.desc}</small></div><div class="sf-b sf-stamp"><span class="sf-nfc">Not for construction</span><span class="sf-seal"><b>Case<br>Study</b></span></div><div class="sf-b sf-grow"></div><div class="sf-b"><em>Scale</em><small>${c.sheet.scale}</small></div><div class="sf-b"><em>Sheet title</em><b>${c.sheet.title}</b></div><div class="sf-b sf-no"><em>Sheet</em><strong>${c.sheet.no}</strong></div></div>` :
  c.video ? `<video src="${phoneMedia ? c.video.replace(/\.mp4$/, '-480.mp4') : c.video}" poster="${phoneMedia && hasCopies(c.poster) ? copyOf(c.poster, 800) : c.poster}" muted loop playsinline disablepictureinpicture preload="none" aria-label="${c.title.replace(' ↗','')} preview"></video>`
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
/* phones and touch screens skip the logo intro on a first visit and open on the home view (owner's call); the ArchiWatts logo
   (#welcome) opens it on every screen (owner, 2026-12-23) */
const skipIntro = matchMedia('(pointer:coarse), (hover:none), (max-width:760px)').matches;
let first = true;
/* Architecture and About use the sheet layout: its styles are on only there, and the Project Stories viewer loads only when it is open */
function stories(on, sheet) {
  document.querySelectorAll('link[data-stories]').forEach(l => l.media = sheet ? 'all' : 'not all'); body.classList.toggle('aw-page', sheet); window.SheetFull && SheetFull();
  if (on && !stories.done) { stories.done = 1; for (const f of ['collection-viewer', 'dp-phone', 'sheet-layout', 'stories-sets']) { const s = document.createElement('script'); s.src = 'portfolio-assets/' + f + '.js?v=ln5'; s.async = false; body.append(s); } }
}
function route() {
  const hash = location.hash.slice(1);
  if (!hash && skipIntro) { history.replaceState(null, '', location.pathname + location.search + '#home'); return route(); }
  if (!hash || hash === 'welcome') { body.classList.remove('docked'); window.AW && AW.close(); body.dataset.v = 'intro'; syncVideos(); scrollTo(0, 0); window.AWIntro && AWIntro.warm(); return; }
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
  if (archLi) { archLi.classList.toggle('aw-path', v === 'arch'); if (archLi.awSet) archLi.awSet(v === 'arch'); }
  const st = v === 'arch' && cat === 'stories'; stories(st, v !== 'home');
  const sh = st ? ['A-100', 'Project Stories'] : SHEET[v]; $('bar-no').textContent = $('tb-no').textContent = sh[0]; $('bar-t').textContent = $('tb-t').textContent = sh[1];
  document.querySelectorAll('#links a[data-r]').forEach(a => { if (a.dataset.r === v) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  document.title = st ? 'Project Stories | ArchiWatts' : {home: 'ArchiWatts | Architectural Drafting, Renderings & 3D in Miami', arch: 'Architecture | ArchiWatts', about: 'About & Contact | ArchiWatts'}[v];
  scrollTo(0, 0);
  if (!first) { const h = views[v].querySelector('h1'); h && h.focus({preventScroll: true}); }
  first = false;
  syncVideos();
}
function enter() { location.hash = 'home'; }
const onIntro = () => body.dataset.v === 'intro' && !(window.AWIntro && AWIntro.busy());
$('logo').addEventListener('click', () => window.AWIntro ? AWIntro.play(enter) : enter());   // welcome-intro.js; the button and scrolling go straight in
/* the phone menu (Sheets button) is wired by aw-nav.js */
document.querySelectorAll('[data-go]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); location.hash = a.dataset.go; }));
addEventListener('hashchange', route);
addEventListener('wheel', e => { if (onIntro() && e.deltaY > 20) enter(); }, {passive: true});
let startY = 0;
addEventListener('touchstart', e => { startY = e.touches[0].clientY; }, {passive: true});
addEventListener('touchend', e => { if (onIntro() && startY - e.changedTouches[0].clientY > 50) enter(); }, {passive: true});
let frame = 0, pt;
addEventListener('pointermove', e => {
  if (!onIntro()) return;   // follows the mouse even with reduced motion on: it only moves when the visitor does (owner, 2026-12-22)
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
  document.body.insertAdjacentHTML('beforeend', '<div id="introacts"><button id="entersheets" type="button">Open the sheet set</button></div>');
  document.getElementById('entersheets').addEventListener('click', () => { location.hash = 'home'; });   // straight in, without the logo's animation
})();