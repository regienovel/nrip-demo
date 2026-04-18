#!/usr/bin/env bash
# NRIP Investor Demo — push to GitHub and deploy to Vercel
#
# Usage:
#   ./deploy.sh                        # add as new folder to existing NRIP monorepo
#   ./deploy.sh --standalone <REPO>    # push to a new standalone repo
#
# Requirements: git, the gh CLI, and (optionally) vercel CLI
#   brew install gh vercel  # or equivalent for your OS

set -euo pipefail

cd "$(dirname "$0")"

mode="${1:-monorepo}"

if [[ "$mode" == "--standalone" ]]; then
  repo="${2:-}"
  if [[ -z "$repo" ]]; then
    echo "Usage: ./deploy.sh --standalone <owner/repo>"
    exit 1
  fi
  echo ">> Creating standalone GitHub repo $repo"
  gh repo create "$repo" --private --source=. --remote=origin --push
  echo ">> Standalone repo pushed. Go to https://vercel.com/new and import it."
  echo ">> Framework preset: Next.js. Leave root directory as default. Click Deploy."
else
  echo ">> Monorepo mode: add this as apps/investor-demo/ to regienovel/nrip-platform"
  echo ">> From this directory:"
  echo ""
  echo "   cd /path/to/your/clone/of/nrip-platform"
  echo "   mkdir -p apps/investor-demo"
  echo "   cp -R $(pwd)/. apps/investor-demo/"
  echo "   # Remove the .git directory inside apps/investor-demo so it's not a nested repo"
  echo "   rm -rf apps/investor-demo/.git"
  echo "   git add apps/investor-demo"
  echo "   git commit -m 'feat(investor-demo): investor-ready clickable demo'"
  echo "   git push origin <your-branch>"
  echo ""
  echo ">> Then on Vercel:"
  echo "   1. Import the regienovel/nrip-platform repo"
  echo "   2. Root Directory: apps/investor-demo"
  echo "   3. Framework: Next.js (auto-detected)"
  echo "   4. Deploy"
fi
