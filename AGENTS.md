# Agent guidelines

Personal academic website of Ramiro Plüss, built with Jekyll on the
[al-folio](https://github.com/alshedivat/al-folio) theme. For upstream theme
documentation, see the al-folio repository.

## How the site is built and deployed

- Source lives at the repo root (`_pages/`, `_projects/`, `_posts/`, `_sass/`, ...).
- On every push to `main`, `.github/workflows/preview.yml` runs `jekyll build --destination docs`
  and commits the result. GitHub Pages serves `docs/`.
- **Never edit `docs/` by hand**: it is regenerated on every push.
- Pull before starting work: the CI pushes "Build site" commits to `main`.

## Local commands (Windows, Git Bash)

```bash
bin/serve.sh            # preview at http://localhost:4000 with live reload
bin/compare-build.sh    # build and diff the output against docs/ (the deployed site)
```

Toolchain paths live in `bin/env.sh` (Ruby 3.2 + DevKit, Node.js, `.venv` with jupyter).
First-time setup in a new clone: `bundle config set --local path vendor/bundle && bundle install`
and `python -m venv .venv && .venv/Scripts/python -m pip install jupyter nbconvert`.

## Where things are

| What                       | Where                                                |
| -------------------------- | ---------------------------------------------------- |
| Home page text             | `_pages/about.md`                                    |
| Navigation order           | `nav: true` + `nav_order` in `_pages/*.md`           |
| Projects                   | `_projects/*.md`, images in `assets/img/projects/`   |
| Publications               | `_bibliography/papers.bib`                           |
| CV                         | `_data/cv.yml`                                       |
| Affiliation logos          | `_data/affiliations.yml`, `assets/img/affiliations/` |
| Blog posts                 | `_posts/`                                            |
| Colors and theme variables | `_sass/_variables.scss`, `_sass/_themes.scss`        |
| Site settings, fonts       | `_config.yml`                                        |

## Rules

- Refactors must not change the rendered site: run `bin/compare-build.sh` before and after.
- Visual changes go one at a time, each in its own commit.
- Root `.md`/`.txt` files that are not website pages must be listed under `exclude:` in
  `_config.yml`, or Jekyll publishes them.
- Quote YAML strings that contain `:` or other special characters.
