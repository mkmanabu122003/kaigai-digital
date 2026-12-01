# 引き継ぎ（2026-12-01 夜時点）

## オーナー承認待ち
- かべネコVPN 2記事の加筆PR（Issue #268）：プレビュー確認後に公開OKをもらう。記事加筆の自動公開は未承認
- PR（Issue #266）：未登録51URLの振り分け一覧とスクリプトのマージ（一覧を作るだけで、サイトは変わらない）
- 振り分けの実行順（`docs/ai/INDEX-TRIAGE.md` の「実行の順番と判断基準」）。推奨は「再登録を狙う4本」から。特に `/taiwan/vpn-chiebukuro` は直近90日に最大125表示あり、11/16のクロール後に登録から外れた
- 検証用に作った一時ブランチ2本の削除（`test/vercel-ignore-verify`、`seo-analysis/ignore-verify-tmp`）。この作業環境からはブランチ削除が許可されないため、GitHubの画面から削除する
- 古い Wave 2 中国記事のPR（#17〜#116、同じ内容で9本Open）の扱い。新規コンテンツ公開にあたるため手を付けていない

## 完了（2026-12-01）
- PR #258・#262・#261・#264 をマージ済み（#264は自動SEOレポートの1本化）。本番デプロイは11/28〜12/1の8件に失敗なし。12/1のデータだけのコミットは本番デプロイがスキップされた
- 未登録51URLの振り分け：統合16／noindex候補10／再登録4／強化21（#266、PR #267）

## 次にやること（優先順）
1. S-2 の実行（承認後）：再登録4本 → 統合（トピック単位）→ S-8 を直してから noindex
2. S-3 / S-4：低CTR記事のtitle/description改善PR（登録数が22以上になったら主軸にする）
3. R-1：CTAクリック計測の点検
4. D-4 / D-5：lintエラー解消、tsxのdevDependencies化

## S-2 実行PRのチェックリスト（SEOレビューの指摘）
- 統合は、統合先が登録済みの3本（`/china/vpn-chiebukuro`・`/china/vpn-free-trial` → `/china/vpn-comparison`、`/guide/overseas-remittance-chiebukuro` → `/compare/overseas-remittance`）から始める
- 統合元のMDXを外してサイトマップから消す。本文・関連記事枠・ハブページ・フロントマターの `related:` など、旧URLへのリンクをすべて張り替える。統合先のcanonicalが自分自身を指すことを確認する
- `/china/free-wifi`（中国固有）と `/china/vpn-free-trial`（無料お試しの検索意図）は、統合するなら該当の節を丸ごと移す
- noindex候補のうち `/korea/netflix-chiebukuro`・`/thailand/netflix-vpn` は `/compare/streaming-vpn` へ、`/china/nordvpn-trouble` は `/guide/nordvpn-setup` への統合も検討する（noindexより内部リンクの評価が残る）

## 判断の前提（S-2）
- 登録数は8月以降16〜20で横ばい。8月に統合先にした記事も一度も登録されていない
- 本文からの被リンクが10以上ある記事（`/china/net-guide` 28、`/guide/kabeneko-setup` 23など）も未登録で、「被リンク3本以上で登録される」という8月の仮説だけでは説明できない
- noindex候補10本は「薄い・一度もクロールされていない」だけで決めている。検索需要のデータは無い。各国のNetflix記事（韓国・タイ）は台湾のNetflix記事に表示実績があるので、残す判断もありうる
- 統合16本のうち多くは統合先自体も未登録（`/china/net-guide` など）。統合は統合先の強化とセットで行う

## 制約・メモ
- かべネコの公式料金表（kabeneko.biz/price_table/ のリンク先）はこの環境から取得できず、1年プラン（月480円）以外のプラン別料金は未確認。`/guide/kabeneko-setup` と `/china/kabeneko-vs-nordvpn` にも同じ未確認の料金表が残っている（次の加筆対象）
- Vercelのダッシュボード・ログにはアクセスできない（過去の失敗3件の原因は未確認）。Preview URLはVercel認証で保護されている
- 本番サイトはこの作業環境のプロキシから直接取得できない
- この作業環境では npm の依存をインストールしていない（プロジェクトの依存のインストールはオーナー確認が要る）。テストは Node 22 の型除去で実行し、型チェックはCIに任せている
- 定期実行の日次ルーチンは、1つ前のセッションではGitHubへの書き込みが403で失敗していた。今回のセッションではIssue作成・push・PR作成ができた
