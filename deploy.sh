#!/bin/bash
# Rebuild and publish to GitHub Pages (gh-pages branch)
set -e
npm run build
cd dist
git init -q
git checkout -q -b gh-pages
git add -A
git commit -qm "deploy $(date +%Y-%m-%d_%H%M)"
git push -f "https://github.com/brunarodrigues-boop/jacob-g5-science-study-guide.git" gh-pages
cd .. && rm -rf dist/.git
echo "Deployed."
