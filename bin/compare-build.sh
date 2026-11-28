#!/usr/bin/env bash
# Build the current source and list every output file that differs from the
# deployed site in docs/. Use it to prove a refactor changes nothing visible.
# Ignores line endings, whitespace and build timestamps.
source "$(dirname "${BASH_SOURCE[0]}")/env.sh"

OUT="${1:-$REPO_ROOT/_site}"
rm -rf "$OUT"
bundle exec jekyll build --destination "$OUT" 2>&1 | grep -iE "error|done in"

diff -rq --strip-trailing-cr -w -B -I '[?]v=[0-9]\{14\}' -I '<lastmod>' -I '<updated>' \
  -x .nojekyll "$OUT" docs \
  && echo "Same output as docs/ (the deployed site)."
