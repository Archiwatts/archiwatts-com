# Project story pages

`transform.py` moves the project collection pages onto the Hive story layout
(eyebrow, intro, summary, section buttons, 3D card, concept + facts, PDF books, captioned renders).
The words live in `content.py`.

It only rebuilds `<main>` and adds the paper-book scripts, so after another branch changes the
sidebar or `<head>` on these pages, check out that version and run it again:

    git checkout <other-branch> -- projects/
    python3 tools/story-pages/transform.py
