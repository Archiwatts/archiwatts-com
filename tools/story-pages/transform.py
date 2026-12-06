"""Move the project collection pages onto the Hive story layout.

Only the <main> element of each page is rebuilt (plus two <script> tags), so the
script can be re-run on top of other branches that change the sidebar or <head>.

    python3 tools/story-pages/transform.py            # rewrite pages in place
    python3 tools/story-pages/transform.py --check    # list what would change
"""
import json, os, re, sys, html
from pathlib import Path
from bs4 import BeautifulSoup
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(Path(__file__).parent))
from content import PAGES  # noqa: E402

E = html.escape
JUNK = re.compile(r'(dall·e|^bg$|vector \d{5,})', re.I)
FIXES = {'perpecttive': 'perspective', 'sqaure': 'square', 'diagrame': 'diagram', 'exop': 'exploded',
         'axo': 'axonometric', 'pres': 'presentation', 'fin': 'final', 'b&w': 'black and white',
         'neg': 'negative', 'pos': 'positive', 'ent': 'entrance', 'n': 'north', 'po': 'plan overlay',
         'e w': 'east–west', '3d': '3D', 'hii': '', 'transp': 'transparent', '1floor': 'floor',
         'd5': '', 'juicebar': 'juice bar', 'copy': '', 'ext': 'exterior'}


def clean_caption(t, project):
    t = re.sub(r'\s+', ' ', t)
    for pat in [project, 'Museum of E', 'M.O.E.', r'\(\d\)', r'\d{1,2} \d{1,2} \d{2,4}', r'11x17', r'16\.9']:
        t = re.sub(pat, ' ', t, flags=re.I)
    t = re.sub(r'\s+', ' ', t).strip(' -·')
    t = re.sub(r'^E W ', 'East and west ', t)
    words = []
    for w in t.split(' '):
        lw = w.lower()
        words.append(FIXES.get(lw, w))
    t = ' '.join(x for x in words if x).replace('east–west elevations', 'East and west elevations')
    t = re.sub(r'\binvert\b', '(inverted)', t, flags=re.I)
    t = re.sub(r'\s+', ' ', t).strip()
    ws = t.split(' ')
    ws = [w if i == 0 or w.isupper() or any(ch.isdigit() for ch in w) or w in ('3D',) else w.lower() for i, w in enumerate(ws)]
    t = ' '.join(ws)
    return (t[:1].upper() + t[1:]) if t else project


def rel(page_dir, src):
    """Resolve an img src relative to the page into a repo path."""
    return os.path.normpath(os.path.join(page_dir, src.split('?')[0]))


def ratio_of(page_dir, src):
    try:
        with Image.open(ROOT / rel(page_dir, src)) as im:
            return round(im.width / im.height, 4)
    except Exception:
        return 0.75


def figure(img, caption, project):
    if img.name == 'video':
        return f'<figure>{img}<figcaption>{E(caption)}</figcaption></figure>'
    img = BeautifulSoup(str(img), 'html.parser').img
    img.attrs.pop('class', None)
    img['alt'] = f'{project} — {caption}'
    img['loading'] = 'lazy'
    img['decoding'] = 'async'
    return (f'<figure><button aria-label="Enlarge {E(caption)}" class="image-open" type="button">{img}</button>'
            f'<figcaption>{E(caption)}</figcaption></figure>')


def collect(main, page_dir, title):
    """Pull documents (multi-page sets) and image groups out of the old page."""
    docs, groups, singles = [], [], []
    for d in main.find_all('details'):
        name = re.sub(r'\s*·\s*\d+ pages?$', '', re.sub(r'\s+', ' ', d.summary.get_text(' ', strip=True)))
        imgs = d.find_all('img')
        if len(imgs) > 1:
            docs.append(dict(name=name, pages=[i['src'] for i in imgs], ratio=ratio_of(page_dir, imgs[0]['src'])))
        elif imgs:
            singles.append((BeautifulSoup(str(imgs[0]), 'html.parser').img, name))
        d.decompose()
    for sec in main.find_all('section', class_=['pp-block', 'addition-section']):
        h = sec.find('h2')
        figs = sec.find_all('figure')
        if figs:
            items = []
            for f in figs:
                cap = f.find('figcaption').get_text(' ', strip=True) if f.find('figcaption') else ''
                items.append((f.find('video') or f.find('img'), cap))
            groups.append([h.get_text(' ', strip=True) if h else 'Project views', items])
    if singles:
        groups.append(['Boards and sheets', singles])
    return docs, groups


def build_main(spec, old_main, page_dir):
    title = spec['title']
    docs, groups = collect(old_main, page_dir, title)
    docs = spec.get('docs_before', []) + docs
    if 'doc_names' in spec:
        for d in docs:
            d['name'] = spec['doc_names'].get(d['name'], d['name'])
    keep = [str(x) for x in old_main.select(spec.get('keep', '__none__'))]
    footer = old_main.find('footer', class_='aw-titleblock')
    seen, gal = set(), []
    originals = {clean_caption(c, title).lower() for _, items in groups for _, c in items if not re.search(r'\bcopy\b', c, re.I)}
    group_names = spec.get('group_names', {})
    for name, items in groups:
        name = group_names.get(name, name)
        if name is None:
            continue
        figs = []
        for img, cap in items:
            if img is None or (img.name == 'img' and JUNK.search(cap)):
                continue
            if img.name == 'img' and re.search(r'\bcopy\b', cap, re.I) and clean_caption(cap, title).lower() in originals:
                continue
            c = clean_caption(cap, title) if not spec.get('keep_captions') else cap
            base, n = c, 2
            while c.lower() in seen:
                c = f'{base} ({n})'; n += 1
            seen.add(c.lower())
            figs.append(figure(img, c, title))
        if figs:
            gap = ' style="margin-top:56px"' if gal else ''
            gal.append(f'<h2{gap}>{E(name)}</h2><div class="gallery-grid">{"".join(figs)}</div>')

    nav = []
    out = [f'<span class="eyebrow">{E(spec["eyebrow"])}</span><h1>{E(title)}</h1>',
           f'<p class="intro">{E(spec["intro"])}</p><p class="summary">{E(spec["summary"])}</p>']
    parts = []
    if spec.get('interactive'):
        it = spec['interactive']
        nav.append(('interactive', it.get('nav', 'Explore in 3D')))
        parts.append(
            f'<section class="story-interactive" id="interactive"><a class="explore" href="{it["href"]}">'
            f'<img alt="{E(title)} 3D model" src="{it["img"]}"/><div><span class="eyebrow">Interactive project</span>'
            f'<strong>{E(it.get("label", "Explore in 3D"))} ↗</strong><span>{E(it.get("text", "Click to navigate the model, discover its spaces, and see the project from your own perspective."))}</span></div></a></section>')
    nav.append(('concept', 'Concept'))
    facts = ''.join(f'<div><dt>{E(k)}</dt><dd>{E(v)}</dd></div>' for k, v in spec['facts'])
    narrative = ''
    if spec.get('narrative'):
        narrative = '<section class="narrative">' + ''.join(
            f'<article><span class="eyebrow">{i + 1:02d}</span><h2>{E(h)}</h2><p>{E(p)}</p></article>'
            for i, (h, p) in enumerate(spec['narrative'])) + '</section>'
    concept = ''.join(f'<p>{E(p)}</p>' for p in spec['concept'])
    parts.append(f'<section class="story-concept" id="concept"><section class="editable"><span class="eyebrow">Design concept</span>'
                 f'<h2>The idea behind the project</h2>{concept}</section><dl class="project-facts">{facts}</dl>{narrative}</section>')
    if docs:
        nav.append(('documents', 'PDF books'))
        opts = ''.join(f'<option value="{i}">{E(d["name"])}</option>' for i, d in enumerate(docs))
        first = docs[0]
        data = [dict(title=d['name'], pages=d['pages'], cover=False, ratio=d['ratio']) for d in docs]
        links = ''.join(f'<a href="{href}">{E(t)} →</a>' for t, href in spec.get('pdf_links', []))
        parts.append(
            '<section class="project-documents" id="documents"><span class="eyebrow">Project documents</span>'
            '<h2>Presentation &amp; PDF books</h2>'
            + (f'<label>Choose a project document <select class="document-select" data-project="{E(title)}">{opts}</select></label>' if len(docs) > 1 else '')
            + f'<div class="document-reader"><section data-book-id="{E(title)}-document" data-cover="false" data-page-ratio="{first["ratio"]}" '
            f"data-pages='{json.dumps(first['pages'])}' data-paper-book=\"\" data-title=\"{E(first['name'])}\"></section></div>"
            f'<script class="project-document-data" type="application/json">{json.dumps(data)}</script>'
            + (f'<div class="addition-links">{links}</div>' if links else '') + '</section>')
    if gal:
        nav.append(('gallery', 'Renders & drawings'))
        parts.append(f'<section id="gallery">{"".join(gal)}</section>')
    parts += keep
    navhtml = '<nav aria-label="Project sections" class="story-section-nav">' + ''.join(
        f'<a href="#{a}">{E(t)}</a>' for a, t in nav) + '</nav>'
    tail = (f'<a class="action" href="{spec["back"]}">Back to {E(spec.get("back_label", "Architecture"))} →</a>'
            f'<div class="addition-links"><a href="{spec["root"]}interactive/index.html">Interactive projects →</a>'
            f'<a href="{spec["root"]}latest-additions.html">All new work →</a></div>')
    return '<main>' + ''.join(out) + navhtml + ''.join(parts) + tail + (str(footer) if footer else '') + '</main>'


def run(check=False):
    for rel_path, spec in PAGES.items():
        p = ROOT / rel_path
        raw = p.read_text()
        soup = BeautifulSoup(raw, 'html.parser')
        old = soup.find('main')
        if old.find(class_='story-section-nav'):
            print('already converted:', rel_path)
            continue
        new_main = build_main(spec, old, str(Path(rel_path).parent))
        # splice the new <main> into the original text so nothing else in the file changes
        start, end = raw.index('<main'), raw.index('</main>') + len('</main>')
        out = raw[:start] + new_main + raw[end:]
        root = spec['root']
        if 'paper-book.css' not in out:
            m = re.search(r'<link[^>]*aw-system\.css[^>]*>', out)
            out = out[:m.start()] + f'<link href="{root}portfolio-assets/paper-book.css?v=aw3" rel="stylesheet"/>' + out[m.start():]
        for name in ('paper-book.js?v=aw3', 'project-documents.js'):
            if name.split('?')[0] not in out:
                m = re.search(r'<script[^>]*aw-nav\.js[^>]*></script>', out)
                out = out[:m.start()] + f'<script src="{root}portfolio-assets/{name}"></script>' + out[m.start():]
        print(('would rewrite ' if check else 'rewrote ') + rel_path, len(raw), '->', len(out))
        if not check:
            p.write_text(out)


if __name__ == '__main__':
    run('--check' in sys.argv)
