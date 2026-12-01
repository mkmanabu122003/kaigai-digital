#!/usr/bin/env bash
# scripts/vercel-ignore-build.sh の判定テスト（一時gitリポジトリで各ケースを再現）
set -u
SCRIPT="$(cd "$(dirname "$0")/.." && pwd)/scripts/vercel-ignore-build.sh"
WORK="$(mktemp -d)"; trap 'rm -rf "$WORK"' EXIT
# 実行環境の git 設定（署名・フック等）に左右されないようにする
export GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_NOSYSTEM=1
fail=0; pass=0; n=0

new_repo() {
  n=$((n+1)); dir="$WORK/r$n"; mkdir -p "$dir"; cd "$dir" || exit 2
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
SEO=VERCEL_GIT_COMMIT_REF=seo-analysis/2026-12-01-123

# --- 前回デプロイあり（main の通常ケース）
new_repo; base=$(git rev-parse HEAD); commit reports/data/d2.json; commit reports/data/coverage/c.json
expect 0 "only data since previous deploy -> skip" VERCEL_GIT_PREVIOUS_SHA="$base"

new_repo; base=$(git rev-parse HEAD); commit src/page.tsx; commit reports/data/d2.json
expect 1 "code then data since previous deploy -> build" VERCEL_GIT_PREVIOUS_SHA="$base"

new_repo; base=$(git rev-parse HEAD); commit vercel.json
expect 1 "config change -> build" VERCEL_GIT_PREVIOUS_SHA="$base"

new_repo; base=$(git rev-parse HEAD); git rm -q src/page.tsx; git commit -qm rm
expect 1 "deleted source file -> build" VERCEL_GIT_PREVIOUS_SHA="$base"

new_repo; base=$(git rev-parse HEAD); git mv src/page.tsx reports/data/page.tsx; git commit -qm mv
expect 1 "file moved from src into reports -> build" VERCEL_GIT_PREVIOUS_SHA="$base"

new_repo; base=$(git rev-parse HEAD); commit "reports/data/日本 語.json"
expect 0 "non-ASCII filename under reports -> skip" VERCEL_GIT_PREVIOUS_SHA="$base"

new_repo; base=$(git rev-parse HEAD); commit reports-archive/x.md
expect 1 "path that only starts with 'reports' -> build" VERCEL_GIT_PREVIOUS_SHA="$base"

new_repo; base=$(git rev-parse HEAD)
expect 1 "no changes since previous deploy (redeploy) -> build" VERCEL_GIT_PREVIOUS_SHA="$base"

new_repo; commit reports/data/d2.json
expect 1 "previous sha unknown and not fetchable -> build" VERCEL_GIT_PREVIOUS_SHA=0123456789abcdef0123456789abcdef01234567

# --- shallow clone で前回デプロイが深さの外にある
new_repo; origin="$PWD"; base=$(git rev-parse HEAD)
for i in 1 2 3 4 5 6 7 8 9 10 11 12; do commit "reports/data/s$i.json"; done
cd "$WORK"; git clone -q --depth 3 "file://$origin" "shallow$n"; cd "shallow$n"
expect 0 "shallow clone, previous deploy fetched on demand -> skip" VERCEL_GIT_PREVIOUS_SHA="$base"

# --- 前回デプロイなし（新規ブランチ）
new_repo; commit reports/data/d2.json
expect 0 "seo-analysis branch first push, reports only -> skip" "$SEO"

new_repo; commit src/page.tsx; commit reports/data/d2.json
expect 1 "feature branch first push (code then data) -> build" VERCEL_GIT_COMMIT_REF=feature/x

new_repo; commit reports/data/d2.json
expect 1 "unknown branch, no previous deploy -> build"

new_repo; commit src/page.tsx
expect 1 "seo-analysis branch with code change -> build" "$SEO"

new_repo; git checkout -q --orphan solo; git commit -qm only --allow-empty
expect 1 "single commit, no parent -> build" "$SEO"

cd "$WORK"; mkdir notrepo; cd notrepo
expect 1 "not a git repo -> build"

echo "pass=$pass fail=$fail"
[ "$fail" -eq 0 ]
