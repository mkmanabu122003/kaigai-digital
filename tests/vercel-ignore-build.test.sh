#!/usr/bin/env bash
# scripts/vercel-ignore-build.sh の判定テスト（一時gitリポジトリで各ケースを再現）
set -u
SCRIPT="$(cd "$(dirname "$0")/.." && pwd)/scripts/vercel-ignore-build.sh"
fail=0; pass=0

new_repo() {
  dir="$(mktemp -d)"; cd "$dir" || exit 2
  git init -q -b main
  git config user.email t@example.com; git config user.name t
  mkdir -p src reports/data
  echo a > src/page.tsx; echo '{}' > reports/data/d1.json
  git add -A; git commit -qm init
}
commit() { mkdir -p "$(dirname "$1")"; echo "$RANDOM" >> "$1"; git add -A; git commit -qm "$1"; }

expect() { # expect <0|1> <name> [env...]
  want="$1"; name="$2"; shift 2
  out="$(env "$@" bash "$SCRIPT" 2>&1)"; got=$?
  if [ "$got" = "$want" ]; then pass=$((pass+1)); echo "ok   - $name"
  else fail=$((fail+1)); echo "FAIL - $name (want $want, got $got): $out"; fi
}

new_repo; commit reports/data/d2.json
expect 0 "reports-only commit, no previous sha -> skip"

new_repo; commit src/page.tsx
expect 1 "src commit, no previous sha -> build"

new_repo; base=$(git rev-parse HEAD); commit src/page.tsx; commit reports/data/d2.json
expect 1 "code then data since previous deploy -> build" VERCEL_GIT_PREVIOUS_SHA="$base"

new_repo; base=$(git rev-parse HEAD); commit reports/data/d2.json; commit reports/data/coverage/c.json
expect 0 "only data since previous deploy -> skip" VERCEL_GIT_PREVIOUS_SHA="$base"

new_repo; commit reports/data/d2.json
expect 1 "previous sha not in clone -> build" VERCEL_GIT_PREVIOUS_SHA=0123456789abcdef0123456789abcdef01234567

new_repo; base=$(git rev-parse HEAD)
expect 1 "no changes since previous deploy (redeploy) -> build" VERCEL_GIT_PREVIOUS_SHA="$base"

new_repo; commit vercel.json
expect 1 "config change -> build"

new_repo; commit reports-archive/x.md
expect 1 "path that only starts with 'reports' -> build"

new_repo; git checkout -q --orphan solo; git commit -qm only --allow-empty
expect 1 "single commit, no parent -> build"

new_repo; git mv src/page.tsx reports/data/page.tsx; git commit -qm mv
expect 1 "file moved from src into reports -> build"

d="$(mktemp -d)"; cd "$d"
expect 1 "not a git repo -> build"

echo "pass=$pass fail=$fail"
[ "$fail" -eq 0 ]
