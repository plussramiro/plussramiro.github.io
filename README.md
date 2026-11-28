# Ramiro Plüss: personal academic website

Live site: <https://plussramiro.github.io/>

Built with [Jekyll](https://jekyllrb.com/) on the [al-folio](https://github.com/alshedivat/al-folio)
theme, customized for research in computational neuroscience, connectomics, complex systems
and bioinspired robotics.

## Repository layout

```text
content/            What you edit: the text and data of the site
  _pages/           One file per page (about.md is the home page, cv.md, projects.md, ...)
  _projects/        Project entries
  _posts/           Blog posts
  _data/            cv.yml, affiliations.yml, socials.yml, coauthors.yml, ...
  _bibliography/    papers.bib (publications) and notes on its format
theme/              The design, inherited from al-folio (rarely touched)
  _layouts/         Page templates
  _includes/        Reusable template pieces (header, footer, ...)
  _sass/            Styles: colors in _variables.scss and _themes.scss
  _scripts/         JavaScript processed by Jekyll
  _plugins/         Ruby plugins
assets/             Static files: images, PDFs, fonts, CSS, JS
bin/                Local scripts (preview, build comparison, citation update)
docs/               The built site served by GitHub Pages. Generated, never edit
_config.yml         Site settings and the folder layout above
```

## Common edits

| What                 | Where                                                      |
| -------------------- | ---------------------------------------------------------- |
| Home page text       | `content/_pages/about.md`                                  |
| Menu order           | `nav: true` and `nav_order` in `content/_pages/*.md`       |
| A project            | `content/_projects/*.md`, images in `assets/img/projects/` |
| Publications         | `content/_bibliography/papers.bib`                         |
| CV                   | `content/_data/cv.yml`                                     |
| Affiliation logos    | `content/_data/affiliations.yml`, `assets/img/affiliations/` |
| Blog post            | `content/_posts/YYYY-MM-DD-title.md`                       |
| Colors               | `theme/_sass/_variables.scss`, `theme/_sass/_themes.scss`  |

## Local preview

Windows with Git Bash, no Docker. See `AGENTS.md` for first-time setup.

```bash
bin/serve.sh            # preview at http://localhost:4000 with live reload
bin/compare-build.sh    # build and diff the output against docs/ (the deployed site)
```

## Deployment

On every push to `main`, `.github/workflows/preview.yml` builds the site into `docs/` and
commits it. GitHub Pages serves `docs/`.

## Notes

- `google39d421654054dd71.html` at the root is the Google Search Console verification file.
- `LICENSE` is al-folio's MIT license, kept as the theme requires.
