#!/usr/bin/env bash
# Preview the site at http://localhost:4000 with live reload. Ctrl+C to stop.
source "$(dirname "${BASH_SOURCE[0]}")/env.sh"
bundle exec jekyll serve --livereload "$@"
