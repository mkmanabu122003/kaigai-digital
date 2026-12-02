<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# AI開発・運営ルール（Kaigai Digital）

AIエージェント（Claude等）がこのリポジトリで自律的に作業するときのルール。記事の書き方は `CLAUDE.md` に従う。

## 毎回の開始・終了
- 開始時：`docs/ai/decision-policy.md`（判断基準）→ `docs/ai/HANDOFF.md` → `docs/ai/BACKLOG.md` → Open Issue/PR の順に読み、重複作業を避ける
- 終了時：`docs/ai/WORKLOG.md` に1行追記し、`docs/ai/HANDOFF.md` を更新する
- 正式な作業管理は GitHub Issue / PR。`docs/ai/` はその要約と判断記録で、Issueと矛盾させない

## 進め方
- 1Issue = 1ブランチ = 1PR。ブランチ名は `fix/` `feature/` `seo/` `refactor/` `docs/` + `issue-<番号>-<要約>`
- `main` への直接コミット・push、force push は禁止（GitHub Actions のデータ自動コミットを除く）
- PR前に必ず実行：`npm run build`、`npx tsc --noEmit`、変更ファイルの `npx eslint`、記事変更時は `npx tsx scripts/quality-check.ts` と `npx tsx scripts/check-internal-links.ts`
- 実行していないテストを「通過」と書かない。数値は実測か推定かを明記する
- レビューは実装者と別のエージェントが行い、Critical/High/Medium/Low で分類する。別エージェントが使えないときはセルフレビューであることを明記する

## マージ・公開の判断（2026-12-02〜）
mainへのマージと本番公開は、作業した本人とは別の経営判断エージェントが `docs/ai/decision-policy.md` の条件で判断し、`docs/ai/decision-log.md` に記録する。

## オーナー確認が必要（承認待ちとして記録し、他の作業へ進む）
`docs/ai/decision-policy.md` の「オーナーに確認するもの」に従う：有料契約、ASP提携申請、外部への連絡、記事の削除・noindex・URL変更、ドメイン・DNS・環境変数、サイト全体のデザイン、botの設定ファイルや記事生成の指示ファイルの変更、レビューの判定が割れたもの、基準にない判断。
広告出稿、データの削除、権限・ブランチ保護の変更、大規模なアーキテクチャ変更は、判断基準に書かれていない「基準にない判断」として、オーナーに確認する。

## 禁止
シークレットの公開・コミット、テスト結果やKPIの捏造、実績・口コミ・体験談の捏造、低品質記事の大量公開、レビュー・CIの回避

## 優先順位
P0 障害・セキュリティ・ビルド失敗 → P1 売上・CVに直結 → P2 SEO・集客・UX → P3 機能拡張・技術的負債 → P4 実験
