# 各botの動き

最終更新：2026-12-02（Issue #272、ブログ村pingは Issue #274）

Kaigai Digital の運営で今動いている仕組みの一覧。オーナーはここで「何が・いつ・何を見て・何をして・どこで止まるか」を確認する。
判断の基準は `docs/ai/decision-policy.md`、判断の記録は `docs/ai/decision-log.md`。
このファイルの変更はオーナー確認が必要。

「確認元」がリポジトリ外のものは、このリポジトリからは確かめられない。確かめられなかった項目は「要確認」と書き、推測では埋めない。

## 一覧

| 名前 | いつ | 何をするか | 確認元 |
|---|---|---|---|
| 日次作業の合図 | 毎朝 8:57 JST | 合図の投稿だけ | 定期実行 trig_01Jfv35dQ5W3fFRhooSu3VLd（2026-12-02 に設定を読んで確認） |
| 日次作業スレッド | 合図のあと | 1サイクルの改善作業と日次レポート | チャンネルのコーディネーター（リポジトリ外・要確認） |
| 自動SEOレポート | 毎朝 7:00 JST | GSC・GA4の取得、データ保存、レポートPRの更新 | `.github/workflows/seo-analysis.yml` |
| 週次インデックス確認 | 毎週月曜 8:00 JST | URL検査APIで登録状況を保存 | `.github/workflows/coverage-check.yml` |
| 記事の品質チェック（CI） | 記事を変えるPRごと | 品質チェックと内部リンクチェック | `.github/workflows/article-quality-check.yml` |
| SEOレポートのテスト（CI） | レポート関連のPRごと | テストと型チェック | `.github/workflows/seo-report-test.yml` |
| Vercelのビルド判定テスト（CI） | 判定スクリプトのPRごと | ビルドを飛ばす判定のテスト | `.github/workflows/vercel-ignore-test.yml` |
| ブログ村ping | 本番デプロイが成功するたび | 記事が変わっていればブログ村にpingを送る | `.github/workflows/blogmura-ping.yml` |
| Vercelのビルド判定 | すべてのブランチへのpushごと | データだけのコミットは本番ビルドを飛ばす | `vercel.json`・`scripts/vercel-ignore-build.sh` |
| SEOレビュー役 | PRごと（日次作業の中） | SEO観点のレビュー | `docs/ai/CONTENT-FLOW.md` |
| ファクトチェック役 | 記事を変えるPRごと | 事実の主張を出典と照合 | `docs/ai/CONTENT-FLOW.md` |
| 価値と読みやすさのレビュー役 | 記事を変えるPRごと | 競合との比較と読みやすさの判定 | `docs/ai/CONTENT-FLOW.md` |
| 経営判断エージェント | レビューが終わったPRごと | マージ・公開するかを決める | `docs/ai/decision-policy.md` |

## 詳細

### 日次作業の合図（定期実行）
- いつ：毎朝 8:57 JST（`57 8 * * *`、Asia/Tokyo）
- 入力：なし
- 出力：チャンネルに「Kaigai Digital 日次作業の開始時刻です（定期実行の合図）。」を1件投稿する
- 権限：投稿だけ。リポジトリは読まない。GitHubへの書き込みとスレッドの開始はできない
- 止まる条件：オーナーが止めるよう言ったとき
- 名前は「Kaigai Digital 日次運営レポート」（設定上の名前）

### 日次作業スレッド
- いつ：合図を受けて、チャンネルのコーディネーターが「Kaigai Digital 日次作業 M/D」のスレッドを開始する
- 入力：コーディネーターの指示文と、オーナーの指示メッセージ（SEO自動マージのルール、価値チェックの依頼、経営判断エージェントの依頼と基準）。リポジトリの `docs/ai/`（HANDOFF・BACKLOG・KPI・WORKLOG・decision-policy・bots）と、最新の自動SEOレポートPR
- 出力：Issue→ブランチ→PR→レビュー→経営判断→（条件を満たせば）マージ→本番確認→Search Consoleの登録リクエスト。`WORKLOG.md`・`HANDOFF.md`・`decision-log.md` の更新。日本語の日次レポート
- 権限：Issue・ブランチ・PRの作成とpush。マージは `decision-policy.md` の条件を満たすときだけ。オーナーのMacのChrome（Claude in Chrome）は、スレッドの道具にあるときだけ使える
- しないこと：強制push、チェックの迂回、秘密情報の扱い、有料契約、外部への連絡、記事の削除・noindex・URL変更、ドメイン・DNS・環境変数の変更、botの設定ファイルの変更のマージ（いずれもオーナー確認）
- 止まる条件：CIが失敗し直せないとき、レビューの判定が割れたとき、基準にない判断が要るとき、オーナー確認の対象に当たったとき。止まった理由は日次レポートに書く
- 日次レポートの構成：戦略・現状・やったこと・次の打ち手と判断基準・オーナー判断、**エージェントが決めたこと**（手順は `HANDOFF.md` の「日次作業の手順」）
- 要確認：指示文の全文はコーディネーターが持っていて、リポジトリには無い。スレッドが途中で止まったときの再開のしかたもリポジトリ外

### 自動SEOレポート（GitHub Actions）
- いつ：毎朝 7:00 JST（`0 22 * * *` UTC）と手動実行
- 入力：Search Console と GA4（リポジトリのシークレットのサービスアカウント）
- 出力：`reports/data/YYYY-MM-DD.json` を main に直接コミット。`seo-analysis/report` ブランチの `reports/seo-latest.md` を更新し、1本のレポートPRを上書きする（マージ不要）。Slackへの通知（Webhookが設定されているときだけ）
- 権限：`contents: write`、`pull-requests: write`
- 止まる条件：分析が失敗したとき。Search Consoleの取得に失敗した日はレポートPRを更新しない
- 要確認：Slackへの通知が実際に届いているか（Webhookの設定はリポジトリから見えない）

### 週次インデックス確認（GitHub Actions）
- いつ：毎週月曜 8:00 JST（`0 23 * * 0` UTC）と手動実行
- 入力：URL検査API
- 出力：`reports/data/coverage/` を main に直接コミット
- 権限：`contents: write`
- 止まる条件：取得が失敗したとき（変更が無ければコミットしない）

### ブログ村ping（GitHub Actions）
- いつ：Vercel の本番デプロイ（Production）が成功したとき（GitHub の deployment_status）。手動実行もできる
- 入力：今回の本番デプロイと、その前に成功した本番デプロイのコミットの差分（`src/content/countries|compare|guide`）。失敗・取り消しになったデプロイは比べる相手にしない
- 出力：記事が変わっていれば `scripts/ping-blogmura.ts` でサイトトップのpingを1回送る（ブログ村は1回のpingでサイトを読みに来る）。記事が変わっていなければ送らない
- 権限：`contents: read`、`deployments: read`
- 止まる条件：pingが失敗・拒否されたとき（ジョブが失敗になる。自動では再送しない。Actions の「Blogmura ping」を手動実行すると送り直せる）。日次作業スレッドがActionsの結果を見て、失敗していれば日次レポートに書く
- 根拠：オーナー 2026-12-02「pingも自動で送られるようにしたい」（Issue #274）
- 作業用のクラウド環境からは ping.blogmura.com に接続できない（2026-12-02 確認）ため、スレッドからではなくActionsから送る
- 要確認：Vercel が GitHub に送る本番デプロイの環境名が「Production」であること（2026-12-02 時点の履歴では「Production」）。変わるとpingが送られなくなる

### CI（GitHub Actions）
- 記事の品質チェック：`src/content/countries|compare|guide` を変えるPRで、`quality-check.ts` と `check-internal-links.ts` を実行
- SEOレポートのテスト：レポート・振り分けのスクリプトを変えるPRで、テストと型チェック
- Vercelのビルド判定テスト：判定スクリプトや `vercel.json` を変えるPRで実行
- 権限：SEOレポートのテストは読み取りだけ（`contents: read`）。記事の品質チェックとビルド判定テストは権限を指定しておらず、リポジトリ既定のトークン権限で動く（既定の設定はリポジトリから見えないため要確認）
- 止まる条件：テストの失敗。失敗したPRは経営判断エージェントがマージしない

### Vercelのビルド判定
- どのブランチへのpushでも判定が動く。`reports/` だけのコミットではビルドを飛ばす。判定できないときは必ずビルドする
- 要確認：Vercelのダッシュボード・ログはこの作業環境から見られない

### レビュー役（サブエージェント）
各レビューは、作業したセッションとは別のサブエージェントが行う。観点は `docs/ai/CONTENT-FLOW.md`。

| 役 | 入力 | 出力 | 止まる条件 |
|---|---|---|---|
| SEOレビュー | PRの差分、関連記事、サイトマップ・canonicalの実装 | 問題なし／指摘一覧 | 意図しないインデックス除外など、直せない指摘が残る |
| ファクトチェック | 記事の事実の主張と出典ページ | 主張ごとの一致／不一致 | 出典で確かめられない数字が残る（載せない） |
| 価値と読みやすさ | 記事と、主な検索語の上位競合記事（5本程度） | 価値・読みやすさそれぞれ合格／要改善と、直し方 | 要改善のまま（公開しない） |
| 経営判断エージェント | `decision-policy.md`、PR、CI結果、3つのレビュー結果、出典一覧 | マージ・公開する／しない／オーナー確認、理由 | 基準にない判断、判定が割れたとき（オーナー確認） |

権限：レビュー役は読むだけ。マージは経営判断エージェントの判断を受けて、日次作業スレッドが行う。

### 公開後の作業
- 本番URLでの表示確認：日次作業スレッドが行う
- Search Console の登録リクエスト：オーナーのMacのChrome（Claude in Chrome）から、日次作業スレッドが送る。Macが起きていない・つながらないときは送れなかったURLとして日次レポートに書き、次の日次作業で再度試す
- `scripts/request-indexing.ts`（Indexing API）：要確認。2026-12-02時点で、この作業環境ではキーが使えず、Chromeから送っている
- ブログ村ping：上の「ブログ村ping（GitHub Actions）」が自動で送る。`promote-draft.ts` はマージ前のブランチで動くため、pingは送らない（`--no-ping` は付けても付けなくても同じ）。日次作業スレッドは送れたかを確かめる
