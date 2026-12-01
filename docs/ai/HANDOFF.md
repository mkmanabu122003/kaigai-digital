# 引き継ぎ（2026-12-01 時点）

## オーナー承認待ち
- PR #258（不要なVercelビルドの停止）のマージ
- PR #262（OGP画像・トップcanonical、Issue #259）のマージ
- PR #261（docs/ai 管理ファイル）のマージ
- 自動SEOレポートPRの運用変更（毎日PR → 1本のIssue更新）と、溜まった60件超のレポートPRを閉じるかどうか
- 検証用に作った一時ブランチ2本の削除（`test/vercel-ignore-verify`、`seo-analysis/ignore-verify-tmp`。このセッションからはブランチ削除が許可されなかった）

## 次にやること（優先順）
1. S-2：インデックス未登録51URLの棚卸し（統合・noindex・加筆の振り分け案。実行は承認後）
2. S-3 / S-4：低CTR記事のtitle/description改善PR
3. R-1：CTAクリック計測の点検
4. D-4 / D-5：lintエラー解消、tsxのdevDependencies化

## 制約・メモ
- Vercelのダッシュボード・ログにはアクセスできない（失敗3件の原因は未確認）。Preview URLはVercel認証で保護されている
- 本番サイトはこの作業環境のプロキシから直接取得できないため、ブラウザかローカル `next start` で確認する
- 定期実行（毎日・毎週・毎月のサイクル）は未設定。設定はオーナーと相談のうえで行う
