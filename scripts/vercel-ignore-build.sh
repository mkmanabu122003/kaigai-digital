#!/usr/bin/env bash
# Vercel "Ignored Build Step" (vercel.json の ignoreCommand から実行)
#
# 終了コード 0 = ビルドをスキップ / 1 = ビルドする（Vercelの仕様）
#
# 前回デプロイ以降の変更が SKIP_PATHS 配下だけならビルドを省略する。
# GitHub Actions が毎日 main に push する reports/data/ のスナップショット
# （seo-data / coverage コミット）でサイトを再ビルドしないためのもの。
# 判定できないときは常にビルドする（安全側）。
set -u

SKIP_PATHS=("reports/")

build() { echo "[ignore-build] build: $1"; exit 1; }
skip()  { echo "[ignore-build] skip: $1"; exit 0; }

git rev-parse --is-inside-work-tree >/dev/null 2>&1 || build "not a git work tree"

prev="${VERCEL_GIT_PREVIOUS_SHA:-}"
if [ -n "$prev" ]; then
  # 前回成功デプロイのSHA。shallow clone で辿れなければ差分が分からないのでビルドする
  git cat-file -e "${prev}^{commit}" 2>/dev/null || build "previous deploy ${prev} not in clone"
  base="$prev"
else
  # このブランチで初めてのデプロイ：直前のコミットと比べる
  base="$(git rev-parse --verify --quiet 'HEAD^')" || build "no previous commit"
fi

changed="$(git diff --no-renames --name-only "$base" HEAD)" || build "git diff failed"
[ -n "$changed" ] || build "no file changes detected (manual redeploy?)"

while IFS= read -r f; do
  matched=0
  for p in "${SKIP_PATHS[@]}"; do
    case "$f" in "$p"*) matched=1 ;; esac
  done
  [ "$matched" -eq 1 ] || build "$f changed"
done <<< "$changed"

skip "only ${SKIP_PATHS[*]} changed since ${base:0:7}"
