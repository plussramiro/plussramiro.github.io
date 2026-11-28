#!/usr/bin/env bash
# Local toolchain for building the site on this Windows machine (Git Bash).
# Sourced by bin/serve.sh and bin/compare-build.sh. Override any path with an env var.

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
RUBY_BIN="${RUBY_BIN:-/c/Users/rpluss/Ruby32-x64/bin}"   # Ruby 3.2 + DevKit (same version as CI)
NODE_DIR="${NODE_DIR:-/c/Users/rpluss/.node-env}"        # Node.js, used by the JS minifier
VENV_BIN="${VENV_BIN:-$REPO_ROOT/.venv/Scripts}"         # jupyter nbconvert

export PATH="$RUBY_BIN:$NODE_DIR:$VENV_BIN:$PATH"
export EXECJS_RUNTIME=Node
export TZ=UTC   # CI builds in UTC; keeps dates identical to the deployed site

cd "$REPO_ROOT" || exit 1
