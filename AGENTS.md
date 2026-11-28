# Agent guidelines

Personal academic website of Ramiro Plüss, built with Jekyll on the
[al-folio](https://github.com/alshedivat/al-folio) theme. For upstream theme
documentation, see the al-folio repository. `README.md` has the repository layout
and where to make common edits.

## Layout differs from upstream al-folio

The Jekyll folders are grouped instead of sitting at the repo root:

- `content/`: `_pages/`, `_projects/`, `_posts/`, `_data/`, `_bibliography/`
- `theme/`: `_layouts/`, `_includes/`, `_sass/`, `_scripts/`, `_plugins/`

`_config.yml` wires this up (`collections_dir`, `data_dir`, `layouts_dir`, `includes_dir`,
`plugins_dir`, `sass.sass_dir`, `scholar.source`). New collections go in `content/_<name>/`.
When porting files or instructions from upstream al-folio, translate the paths.

## How the site is built and deployed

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

## Rules

- Refactors must not change the rendered site: run `bin/compare-build.sh` before and after.
- Visual changes go one at a time, each in its own commit.
- Root `.md`/`.txt` files that are not website pages must be listed under `exclude:` in
  `_config.yml`, or Jekyll publishes them.
- Quote YAML strings that contain `:` or other special characters.
