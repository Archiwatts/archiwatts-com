"""Text for each project page on the story layout. Edit the words here, then re-run transform.py."""

SE = '../../img/additions/studies-experiments/'


def book(folder, n):
    return [f'{SE}{folder}/page-{i:02d}.webp' for i in range(1, n + 1)]


COMMON = dict(root='../../', back='../../index.html#arch')

PAGES = {
    'projects/venice-redesign/index.html': dict(COMMON,
        title='Venice Apartments', eyebrow='Studio ARC305 · Venice, Italy',
        intro='A residential block on a Venetian canal.',
        summary='Designed with Annsley Barton and Emel Yilmaz. The main apartment is the middle building, with the louvered entrance and side-gate entry.',
        interactive=dict(href='../../interactive/venice-apartments/index.html', img='../../interactive/venice-apartments/preview.webp'),
        concept=['A residential block set along a Venetian canal, shared between three partner buildings around a common courtyard. '
                 'The middle building is the main apartment, entered through a louvered gate at the side of the courtyard.'],
        facts=[('Project type', 'Residential block, studio project'), ('Location', 'Venice, Italy'),
               ('Team', 'Annsley Barton, Emel Yilmaz, ArchiWatts'), ('Scope', 'Courtyard, apartments, plans, elevations and details')],
        docs_before=[dict(name='Project portfolio · 46 pages', pages=book('venice-redesign/pdf-books/venice-project-portfolio', 46), ratio=1.7774),
                     dict(name='Design presentation · 5 pages', pages=book('venice-redesign/pdf-books/venice-design-presentation', 5), ratio=1.4996)],
        pdf_links=[('Open the project portfolio PDF', f'{SE}venice-redesign/pdf/venice-project-portfolio.pdf'),
                   ('Open the design presentation PDF', f'{SE}venice-redesign/pdf/venice-design-presentation.pdf')],
        keep_captions=True),

    'projects/allure-of-the-sea/index.html': dict(COMMON,
        title='Allure Waterways', eyebrow='Studio ARC409 · Allure of the Seas',
        intro='A water tank you can walk down through.',
        summary="A redesign of the pool deck on Royal Caribbean's Allure of the Seas: a water tank on deck 8 with a ramp and elevators that carry guests down through it.",
        interactive=dict(href='../../interactive/allure-waterways/index.html', img='../../interactive/allure-waterways/preview.webp'),
        concept=["The project replaces part of the deck 8 pool deck with a deep water tank. A ramp and a pair of elevators take guests "
                 "down through the tank, so the water becomes something to move through and look into, not only to swim in."],
        facts=[('Project type', 'Cruise ship deck redesign, studio project'), ('Location', 'Allure of the Seas, deck 8'),
               ('Studio', 'ARC409'), ('Scope', 'Water tank, ramp, elevators and pool deck')],
        docs_before=[dict(name='Project board · 3 pages', pages=book('allure-of-the-sea/pdf-books/allure-board', 3), ratio=0.6667)],
        pdf_links=[('Open the board PDF', f'{SE}allure-of-the-sea/pdf/allure-board.pdf')],
        keep_captions=True),

    'projects/wheels-on-water/index.html': dict(COMMON,
        title='Wheels on Water', eyebrow='Studies & Experiments · Floating dwelling',
        intro='A small home that sits on the water.',
        summary='A compact floating dwelling moored at the end of a pier, studied through plans, sections and framing axonometrics.',
        interactive=dict(href='../../interactive/wheels-on-water/index.html', img='../../interactive/wheels-on-water/preview.webp'),
        concept=['A single-room dwelling on a floating platform, reached by a long pier. The set works through the furnished plan, '
                 'the program zones, a moving wall panel, the section through the two levels and the structural frame.'],
        facts=[('Project type', 'Floating dwelling study'), ('Drawings', 'Plans, program diagram, section, framing axonometrics'),
               ('Model', 'Interactive 3D model'), ('Set', '7 sheets')],
        doc_names={'wheels on water': 'Wheels on Water · 7 sheets'}),

    'projects/north-beach-youth-center/index.html': dict(COMMON,
        title='North Beach Youth Center', eyebrow='Studios ARC306 and ARC408 · Miami Beach, Florida',
        intro='A community building that breathes and collects its own water.',
        summary='A youth and community center designed around passive cross ventilation, a perforated screen wall and funnel structures that collect and filter rainwater.',
        interactive=dict(href='../../interactive/north-beach-youth-center/index.html', img='../../interactive/north-beach-youth-center/preview.webp',
                         label='Explore the interactive 3D model'),
        concept=['The building is designed to reduce its environmental impact and support the well-being of its community. '
                 'A panel screen system shades the facade and drives natural cross ventilation, cutting the need for mechanical cooling. '
                 'Funnel-shaped structures collect and filter rainwater as a sustainable source of clean water.'],
        facts=[('Project type', 'Youth and community center'), ('Location', 'North Beach, Miami Beach, Florida'),
               ('Studios', 'ARC306 and ARC408'), ('Scope', 'Screen wall, cross ventilation, water collection, structure')],
        doc_names={'05062022 ARC306 VICTORIA S22 HERNANDEZ FINAL SUBMISSION': 'ARC306 final submission · 54 pages',
                   'Updateed ARC408 YC Board Brandon H. 24 x 48 board': 'ARC408 presentation boards · 2 pages'},
        group_names={'Project material': 'Drawings, diagrams and renders'}),

    'projects/museum-of-emotions/index.html': dict(COMMON,
        title='Museum of Emotions', eyebrow='Studies & Experiments · Miami, Florida',
        intro='A museum you walk through as a sequence of feelings.',
        summary='Three versions of a museum in Miami, where light, sound, water and enclosure turn each room into a different emotional state.',
        interactive=dict(href='../../interactive/museum-of-emotions/index.html', img='../../interactive/museum-of-emotions/preview.webp'),
        concept=['Each room of the museum is built around one experience: a rain room, a sound chamber, a circular room open to the sky. '
                 'The project went through three versions, from a first plan and section study to a fully rendered scheme and a compact "Evo Cube".'],
        facts=[('Project type', 'Museum, design study'), ('Location', 'Miami, Florida'), ('Versions', 'Three design iterations'),
               ('Scope', 'Plans, sections, diagrams, renders and interactive studies')],
        narrative=[('Version 1', 'The first scheme sets out the site, the floor plan and the section, and tests how a visitor moves from room to room.'),
                   ('Version 2', 'The second version develops each room through diagrams of sound, rain and light, with rendered views of the experience.'),
                   ('Version 3', 'The "Evo Cube" condenses the program into a single cube, studied through axonometrics, a plan and section cuts.')],
        doc_names={'2 M of Emotions Board': 'Version 2 boards · 25 pages'},
        keep='.museum-new-studies'),

    'projects/winter-station-2027/index.html': dict(COMMON,
        title='A Moment in Monument', eyebrow='Winter Stations 2027 · Competition entry',
        intro='A monument shaped by presence, touch and change.',
        summary='Three perforated walls on the winter shoreline, filled with sliding tubes that visitors push to leave a temporary imprint of their bodies.',
        interactive=dict(href='../../interactive/winter-station-2027/index.html', img='../../interactive/winter-station-2027/preview.webp',
                         label='Explore the interactive wall', text='Push the tubes, leave an imprint, and watch the wall change as you touch it.'),
        concept=['What if a monument remembered everyone who touched it? Sliding tubes of different depths let visitors press a hand, '
                 'a shoulder or the outline of a body into the wall, creating a temporary impression that the next person can change. '
                 'Open corners frame views of the lake and invite people in from every side.'],
        facts=[('Project type', 'Winter Stations 2027 entry, individual'), ('Location', 'Winter shoreline, around an existing tower'),
               ('Materials', 'PVC tubes, timber, polypropylene skin, foam caps'), ('Size and budget', '3 walls, 6.1 m long, 2.3 m high · CAD $4,967 in materials')],
        doc_names={'Pres FIn Winter Station 2027': 'Competition boards · 2 pages'},
        pdf_links=[('Read the project PDF', '../../img/Winter-Station-2027/documents/a-moment-in-monument.pdf')]),

    'projects/computational-design-studies/index.html': dict(COMMON,
        title='Computational Design Studies', eyebrow='Course ARC556 · Parametric Tectonics',
        intro='Form found through rules.',
        summary='Exercises from a parametric tectonics course, where simple geometric operations are scripted, repeated and varied to generate form.',
        concept=['Each exercise starts from a basic shape and a short set of rules. Changing one parameter at a time shows how a cone, '
                 'a ring or a stack of sections can be divided, rotated and repeated into a new family of forms.'],
        facts=[('Project type', 'Course exercises'), ('Course', 'ARC556 Parametric Tectonics'), ('Tools', 'Parametric modeling'),
               ('Scope', 'Form-finding studies')],
        group_names={'Project material': 'Studies'}),
}
