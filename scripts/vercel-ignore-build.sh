#!/usr/bin/env bash
# Vercel "Ignored Build Step"（vercel.json の ignoreCommand から実行）
#
# 終了コード 0 = ビルドをスキップ / 1 = ビルドする（Vercelの仕様）
#
# 前回の成功デプロイ以降の変更が SKIP_PATHS 配下だけならビルドを省略する。
# GitHub Actions が push する reports/ 配下のファイル
# （main への seo-data / coverage スナップショット、seo-analysis/* ブランチのレポート）で
# サイトを再ビルドしないためのもの。サイトのビルドは reports/ を読まない。
# 判定できないときは常にビルドする（安全側）。
#
# 前提：Vercel の Root Directory はリポジトリ直下（このパスは相対指定）。
set -u

SKIP_PATHS=("reports/")
# 前回デプロイの記録がないブランチで、直前コミットとの比較だけでスキップしてよいブランチ
FIRST_PUSH_SKIP_BRANCHES="seo-analysis/*"

build() { echo "[ignore-build] build: $1"; exit 1; }
skip()  { echo "[ignore-build] skip: $1"; exit 0; }

git rev-parse --is-inside-work-tree >/dev/null 2>&1 || build "not a git work tree"

prev="${VERCEL_GIT_PREVIOUS_SHA:-}"
if [ -n "$prev" ]; then
  # 前回成功デプロイのSHA。shallow clone（既定10コミット）に無ければ取りに行き、
  # それでも無ければ差分が分からないのでビルドする
  if ! git cat-file -e "${prev}^{commit}" 2>/dev/null; then
    git fetch -q --depth=1 origin "$prev" >/dev/null 2>&1 || true
    git cat-file -e "${prev}^{commit}" 2>/dev/null || build "previous deploy ${prev} not available"
  fi
  base="$prev"
else
  # このブランチで成功デプロイがまだない（新規ブランチなど）。
  # 自動レポート用ブランチだけ直前コミットと比べ、それ以外は必ずビルドする
  ref="${VERCEL_GIT_COMMIT_REF:-}"
  # shellcheck disable=SC2254
  case "$ref" in
    $FIRST_PUSH_SKIP_BRANCHES) ;;
    *) build "no previous deployment for branch '${ref:-unknown}'" ;;
  esac
  base="$(git rev-parse --verify --quiet 'HEAD^')" || build "no previous commit"
fi

changed="$(git -c core.quotePath=false diff --no-renames --name-only "$base" HEAD)" || build "git diff failed"
[ -n "$changed" ] || build "no file changes detected (manual redeploy?)"

while IFS= read -r f; do
  matched=0
  for p in "${SKIP_PATHS[@]}"; do
    case "$f" in "$p"*) matched=1 ;; esac
  done
  [ "$matched" -eq 1 ] || build "$f changed"
done <<< "$changed"

skip "only ${SKIP_PATHS[*]} changed since ${base:0:7}"
