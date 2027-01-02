# 引き継ぎ（2027-01-02 夕 時点）

## 日次作業の手順（2026-12-02〜、Issue #272）
この節はbotの設定にあたる。変えるときはオーナー確認が要る（`docs/ai/decision-policy.md`）。日々の更新は、この節より下だけを書き換える。

1. 最初に `docs/ai/decision-policy.md`（判断基準）と `docs/ai/bots.md`（各botの動き）を読む。続いてこのファイル、`BACKLOG.md`・`KPI.md`・`WORKLOG.md`・`decision-log.md`、最新の自動SEOレポートPR（`seo-analysis/report`）を読む
2. 1サイクル進める：Issue → ブランチ → PR。記事を変えるときは `docs/ai/CONTENT-FLOW.md` の手順で、素材は自動で集める（実機画面・速度測定・体験談は作らない。登録・課金・アカウント作成はしない）。ブログ村pingはマージ後の本番デプロイで GitHub Actions が自動で送る（`bots.md`）
3. レビュー：SEOレビュー、ファクトチェック、価値と読みやすさ を別々のサブエージェントで行い、指摘を直す（SEOだけの修正はSEOレビューのみ）
4. 経営判断：作業した本人とは別のサブエージェント（経営判断エージェント）に、`decision-policy.md`・PR・CI結果・レビュー結果・出典一覧を渡して判断させる
5. 判断が「マージ・公開する」なら通常のマージ。本番URLで表示を確認し、公開・更新したURLを オーナーのMacのChrome（Claude in Chrome）から Search Console で登録リクエストする。Chromeにつながらない（Macが起きていない・道具が無い）ときは送らず、送れなかったURLをレポートに書く。ブログ村pingの自動送信（Actions の「Blogmura ping」）が成功したかも確かめ、失敗していればレポートに書く
6. 判断が「オーナー確認」なら、マージせずプレビューのリンクと理由を日次レポートの「オーナー判断」欄に書く
7. すべての判断を `decision-log.md` に1行ずつ記録する。`WORKLOG.md` とこのファイルの下の節を更新する
8. 日次レポート（日本語、「Kaigai Digital 日次レポート:」で始める）：戦略／現状／やったこと／次の打ち手と判断基準／オーナー判断／**エージェントが決めたこと**（判断ログに足した行を、対象・判断・理由の1行ずつで。送れなかった登録リクエストもここに書く）

## オーナー承認待ち

- **先頭（誤った記載が残っている、12/30昼）**：`/china/business-trip-chiebukuro` の「VPNは必須」、中国ではアプリがブロックされるNordVPNをすすめる上部ボタン、出典のない記述を直した版が PR #504（4f7e97a）にある。価値チェックが「要改善」のままなのでマージしていない。①この版を先に公開する ②1/3の週次のあとに表・画像・titleも直し、価値チェックに合格してから公開する（おすすめ） ③`/china/short-trip` への統合を先に決める。①なら、料金と確認日を見直し、`updatedAt` を公開日にしてからマージする。②で合格すれば、エージェントの判断で公開できる
- 基準の追加の提案（12/30昼、経営判断エージェント）：「誤りの訂正で、今の版より明らかに良く、ファクトチェックのHigh・中が0なら、価値が要改善でも公開してよい」。オーナーが認めるまでは使わない
  - **（誤った記載が残っている、12/31夕）1/3の週次で、S-64の統合の返事とまとめてオーナーに聞く、範囲を狭めた案（12/31夕、経営判断エージェント）**：「公式と食い違う文の訂正・削除だけ（title・description・見出し・節・表・CTA・リンク・URLは変えず、1記事1〜2文まで）なら、ファクトチェックは変えた文と同じ話題の全箇所、SEOは差分、価値・読みやすさは『前より悪くならないか』だけを見て、ファクトチェックのHigh・中が0なら公開してよい」。この案で直せるのは、今のところ6本のうち `/vietnam/esim-comparison` の1本だけ。残り5本は description・見出し・表や記事の主題に誤りがあり、統合・noindex の返事が要る。価値チェックに通る見込みがなくて訂正が止まるのは #504 に続き2件目。認められるまでは使わない
- **先頭（誤った記載が残っている）**：トップページの中国の帯の「出発前にVPN準備が必須」と「LINEを使うVPN →」（`src/app/page.tsx`）を、「使う方法は2つ。VPN不要タイプのeSIMか、中国向けの方式を持つVPN」「LINEを使う方法 →」に直してよいか。おすすめは直す。前例が割れているため経営判断エージェントがオーナー確認に回した（12/27昼）。あわせて、トップの文の事実の誤りの訂正を今後エージェントが決めてよいか
- `/uae/whatsapp-line`（ヘッダーのUAEメニューのリンク先）：**「VPNで通話できる」の誤りは12/28朝 PR #489 で訂正済み**。TDRAの許可一覧（代わりに使えるアプリ）の記事になり、`/uae/line-call-chiebukuro` との重なりは減った。残る判断は、このまま残すか line-call へ301で統合するか（急がない。おすすめは、登録されるかを1月のカバレッジで見てから決める）と、ヘッダーのリンク先を `/uae/net-guide` にするか
- トップと国別トップの「ネット規制レベル」の星は自作の評価で、根拠を示していない（Freedom Houseではベトナム22点がUAEより厳しいのに、星はUAEのほうが多い）。星を外すか、Freedom Houseの点数に替えるか。おすすめは外す（12/7の星評価の撤去と同じ考え方）
- メニューの「海外おすすめVPN 3選」（`MobileNav.tsx`）・「NordVPN・Surfshark・かべネコを徹底比較」（`Header.tsx`）が、12/26に4社の比較にした `/compare/best-vpn` と合わない（S-53）。サイトデザインなので変えていない。おすすめは「海外で使うVPNの比較」。UAE・ベトナムのメニューの質問とまとめて答えればよい
- テスト `npm run test:indexable`・`test:affiliates`・`test:heading-ids` は CI（GitHub Actions）で動いていない。ワークフローに足すかはオーナー判断（botの設定ファイル）。12/22夕 PR #437 のSEOレビューで指摘
- 振り分けのうち統合（301＝URL変更）とnoindexの実行（`docs/ai/INDEX-TRIAGE.md`）。「再登録を狙う」記事の加筆はエージェントが判断して進める
- **（12/28昼：条件がそろった）`/china/net-guide` が登録された。次にオーナーのいる作業で、下の4本の301統合のPRを出す**
- 12/12 オーナー決定「インデックス後に統合」「Ok」：`/china/google-chiebukuro`・`/china/map-apps`・`/china/instagram-twitter-vpn`・`/china/youtube-chiebukuro` は、`/china/net-guide` がインデックスされたのを確かめてから net-guide へ301で統合する（承認済み。実行はインデックス確認後）。`/china/vpn-chiebukuro`・`/china/vpn-free-trial`（→ vpn-comparison へ301）と `/china/chatgpt-vpn`（noindex）は PR #353 で実施済み
- 12/17夕に誤って作ったブランチ `travel-insurance-rewrite-1217`（PR #406 と同じ中身、未マージのまま不要）の削除。この作業環境から削除できなかったため、GitHubの画面から削除する
- 12/19夕に誤って作ったブランチ `guide-wifi-rental-1219`（PR #425 の1回目のコミットと同じ中身、不要）と、マージ済みの中身だけの作業用ブランチ `claude/project-thread-wo8bkx` の削除。この作業環境から削除できなかったため、GitHubの画面から削除する
- 検証用に作った一時ブランチ2本の削除（`test/vercel-ignore-verify`、`seo-analysis/ignore-verify-tmp`）。この作業環境からはブランチ削除が許可されないため、GitHubの画面から削除する
- 古い Wave 2 中国記事のPR（#17〜#116、同じ内容で9本Open）の扱い。新規コンテンツ公開にあたるため手を付けていない
- （済）週次インデックス確認のワークフローの修正（BACKLOG D-7）：12/13 オーナー「修正して」で PR #371 をマージ。12/14分は実行され、`reports/data/coverage/2026-12-14.json` が main に保存された（12/15朝に確認）。手動実行の依頼は不要になった
- `/china/expat-digital-prep` を `/china/expat-net-chiebukuro` へ301で統合する件（INDEX-TRIAGE）。12/15 PR #382 で統合先の記事を書き直したので、統合元の中身（WeChatの準備など）を取り込むかを含め、オーナーの承認後に別PRで行う
- タイの統合候補 `/thailand/vpn-chiebukuro`（→ net-guide）と noindex 候補 `/thailand/netflix-vpn`（INDEX-TRIAGE）。12/14 PR #376 でハブからのリンクを外した（ページは残す）。netflix-vpn へのリンクは vpn-chiebukuro からの1本だけになった
- ヘッダーのUAEメニュー（`src/components/layout/Header.tsx` 60〜64行）のリンク先が `/uae/whatsapp-line`（VPNで通話の説明は12/28に訂正済み）で、説明文は「LINE通話・WhatsApp通話の規制と対策」。`/uae/net-guide` などへ差し替えるか。サイト全体のナビの変更はサイトデザインに当たる（12/11の前例）ため、12/13夕はエージェントでは変えていない

- `/guide/overseas-remittance-chiebukuro`（INDEX-TRIAGE の統合候補、未認識）を `/compare/overseas-remittance` へ301で統合するか。12/24 PR #449 で統合先を公式料金に書き直したので、この記事に残る「Wise約600円」「銀行の1/10以下」などの出典のない数字と食い違う。おすすめは統合
- ヘッダー（`Header.tsx`）の「Wise・PayPal・銀行送金を比較」とトップのカード「Wise vs PayPal vs 銀行」が、12/24に書き直した海外送金の記事と少しずれる。サイト共通の文言なので変えていない（変えるなら「銀行5行の手数料とWise・PayPalの比べ方」）

## Search Console 登録リクエスト未送信（次にMacのChromeにつながったとき送る）
- `https://kaigai-digital.com/thailand/sim-chiebukuro`・`/thailand/net-guide`（PR #514、1/2朝の数文の訂正。無人の作業のため送っていない）
- `https://kaigai-digital.com/taiwan/esim-chiebukuro`・`/taiwan/net-guide`・`/thailand/sim-chiebukuro`（PR #506、12/30夕の1〜2文の訂正。無人の作業のため送っていない）
- `https://kaigai-digital.com/china/free-wifi`（PR #502、12/30朝の訂正。12/28のカバレッジは「検出 - インデックス未登録」。無人の作業のため送っていない）。1文だけ直した `/guide/expat-credit-card-chiebukuro` は下の行の分とあわせて
- 優先：`https://kaigai-digital.com/china/kabeneko-vs-nordvpn`（PR #500、12/29夕の訂正。登録済みで、最終クロールは11/16＝12/7の版もまだ読まれていない。無人の作業のため送っていない）
- `https://kaigai-digital.com/guide/how-many-cards-chiebukuro`（PR #498、12/29昼の訂正。12/28のカバレッジは「検出 - インデックス未登録」。無人の作業のため送っていない）
- `https://kaigai-digital.com/guide/expat-credit-card-chiebukuro`（PR #496、12/29朝の訂正。12/28のカバレッジは「検出 - インデックス未登録」。無人の作業のため送っていない）
- PR #494（12/28夕、楽天・ahamoの条件の訂正）の5本：`https://kaigai-digital.com/compare/best-sim-number`・`/korea/sim-chiebukuro`・`/vietnam/net-guide`・`/vietnam/sim-chiebukuro`・`/uae/esim-chiebukuro`。無人の作業のため送っていない
- `https://kaigai-digital.com/guide/smartphone-settings-before-travel`（PR #491、12/28昼の訂正。12/28のカバレッジは「検出 - インデックス未登録」。無人の作業のため送っていない）。1か所だけ直した `/korea/sim-chiebukuro` もあわせて。`/china/net-guide`・`/compare/airalo-vs-trifa` は登録されたので、下の行の分は送らなくてよい
- `https://kaigai-digital.com/uae/whatsapp-line`（PR #489、12/28朝の訂正。12/21のカバレッジは「検出 - インデックス未登録」。無人の作業のため送っていない）。数文だけ直した `/uae/net-guide`・`/uae/line-call-chiebukuro`・`/uae` もあわせて
- 優先：`https://kaigai-digital.com/china/kabeneko-trouble`（PR #484・#486、12/27の更新。登録済みで、最終クロールは12/10。無人の作業のため送っていない）。OpenConnectの1〜2文だけ直した `/guide/kabeneko-review`・`/guide/kabeneko-setup`・`/china/kabeneko-vs-nordvpn` には送らなくてよい
- `https://kaigai-digital.com/china`・`/uae`・`/taiwan`・`/korea`・`/thailand`・`/vietnam`（PR #481、12/27昼の国別トップの説明の更新。無人の作業のため送っていない）
- 優先：`https://kaigai-digital.com/guide/travel-data-usage`（PR #478、12/27朝の新記事。無人の作業のため送っていない）。リンクを1本足した `/compare/airalo-vs-trifa`・`/taiwan/netflix-chiebukuro` には送らなくてよい
- `https://kaigai-digital.com/guide/surfshark-setup`（PR #474、12/26夕の書き直し。12/21のカバレッジは「URL が Google に認識されていません」。無人の作業のため送っていない）
- 優先：`https://kaigai-digital.com/compare/best-vpn`（PR #471、12/26昼の更新。登録済みで、最終クロールは12/10。無人の作業のため送っていない）。リンク文だけ直した11本には送らなくてよい
- 優先：`https://kaigai-digital.com/china/vpn-comparison`（PR #467、12/26朝の更新。登録済みで、最終クロールは11/23＝12/7・12/12の版もまだ読まれていない。無人の作業のため送っていない）
- 優先：`https://kaigai-digital.com/compare/rakuten-mobile-overseas`（PR #464、12/25夕の更新。登録済みで、最終クロールは11/24＝12/7の版もまだ読まれていない。無人の作業のため送っていない）
- 優先：`https://kaigai-digital.com/guide/paypay-overseas`（PR #461、12/25昼の更新。登録済みで、最終クロールは12/14。無人の作業のため送っていない）
- 優先：`https://kaigai-digital.com/thailand/sim-chiebukuro`・`https://kaigai-digital.com/thailand/net-guide`（PR #458、12/25朝の書き直しと料金の行の修正。sim-chiebukuro は登録済みで、最終クロールは11/18＝12/10の版もまだ読まれていない。無人の作業のため送っていない）
- 優先：`https://kaigai-digital.com/compare/best-esim`・`https://kaigai-digital.com/compare/airalo-vs-trifa`（PR #455、12/24夕の書き直しと料金の更新。best-esim は登録済みで、最終クロールは11/26＝12/11の版もまだ読まれていない。無人の作業のため送っていない）
- 優先：`https://kaigai-digital.com/taiwan/vpn-chiebukuro`（PR #452、12/24昼の書き直し。登録済みのページ。無人の作業のため送っていない）
- 優先：`https://kaigai-digital.com/compare/overseas-remittance`（PR #449、12/24朝の全面書き直し。登録済みのページ。無人の作業のため送っていない）
- 優先：`https://kaigai-digital.com/thailand/net-guide`・`https://kaigai-digital.com/china/banking-access`（PR #447、12/23夕に登録済みページからのリンクを足した。リンク元4本には送らなくてよい）
- 優先：`https://kaigai-digital.com/vietnam/net-guide`・`https://kaigai-digital.com/uae/net-guide`・`https://kaigai-digital.com/korea/net-guide`（PR #444、12/23昼に登録済みページからのリンクを足した。リンク元3本には送らなくてよい）
- `https://kaigai-digital.com/taiwan/net-guide`（PR #441、12/23朝。中華電信の支払いの誤りを削除、子記事との重複を整理しtitle変更。12/21のカバレッジは「検出 - インデックス未登録」）、あわせて身分証の行を直した `/taiwan/esim-chiebukuro`。無人の作業のため送っていない
- 優先：`https://kaigai-digital.com/china/short-trip`・`https://kaigai-digital.com/guide/hotel-wifi-safety`（PR #434 で登録済みページからのリンクを足した。リンク元5本には送らなくてよい）
- `https://kaigai-digital.com/guide/esim-setup-chiebukuro`（PR #431、12/22朝の全面書き直し。12/21のカバレッジは「検出 - インデックス未登録」）。無人の作業のため送っていない
- `https://kaigai-digital.com/guide/epos-overseas-cashing`（PR #428、12/21の全面書き直し。12/21のカバレッジは「URL が Google に認識されていません」）、あわせてリンク文を直した `/guide/paypay-overseas`・`/compare/overseas-remittance`。無人の作業のため送っていない
- `https://kaigai-digital.com/guide/wifi-rental-chiebukuro`（PR #425、12/19夕の全面書き直し。INDEX-TRIAGE で「検出 - 未登録」）。あわせてリンク文を直した `/compare/best-esim`・`/taiwan/esim-chiebukuro`・`/guide/hotel-wifi-safety`。無人の作業のため送っていない
- `https://kaigai-digital.com/vietnam/sim-chiebukuro`（PR #422、12/19昼の全面書き直し。INDEX-TRIAGE で「検出 - 未登録」）、あわせて段落とリンクを直した `/vietnam/net-guide`・リンク文を直した `/compare/best-esim`。無人の作業のため送っていない
- `https://kaigai-digital.com/vietnam/net-guide`（PR #419、12/19朝の全面書き直し。12/14のカバレッジは「検出 - インデックス未登録」）、あわせてリンクを直した `/vietnam/sim-chiebukuro`・`/vietnam/esim-comparison`。無人の作業のため送っていない
- `https://kaigai-digital.com/china/credit-card-chiebukuro`（PR #410、12/18朝の全面書き直し。12/14のカバレッジは登録済み、前回のクロール12/11）。無人の作業のため送っていない
- `https://kaigai-digital.com/guide/travel-insurance-credit-card-chiebukuro`（PR #406、12/17夕の全面書き直し）。無人の作業のため送っていない
- `https://kaigai-digital.com/china/banking-access`（PR #403、12/17昼の全面書き直し。INDEX-TRIAGE で未認識）。あわせてリンク文を直した `/china/short-trip`・`/china/credit-card-chiebukuro`・`/china/expat-net-chiebukuro`。無人の作業のため送っていない
- `https://kaigai-digital.com/compare/best-sim-number`（PR #400、12/17朝の全面書き直し。12/14のカバレッジは「検出 - インデックス未登録」）と `/china/map-apps`（1文の削除）。無人の作業のため送っていない
- `https://kaigai-digital.com/korea/sim-chiebukuro`（PR #397、12/16夕の全面書き直し）。あわせてリンク文を直した `/korea/net-guide`・`/compare/best-esim`・`/compare/airalo-vs-trifa`・`/compare/rakuten-mobile-overseas`・`/korea/netflix-chiebukuro`・`/korea/vpn-chiebukuro`。無人の作業のため送っていない
- `https://kaigai-digital.com/korea/net-guide`（PR #394、12/16昼の全面書き直し。12/14のカバレッジは「検出 - インデックス未登録」）。無人の作業のため送っていない。サイトマップと通常のクロールに任せる
- PR #388（12/15夕、中国のVPNの法的な扱いの訂正）：`https://kaigai-digital.com/china/line-vpn`・`/china/net-guide`・`/china/expat-net-chiebukuro`・`/china/vpn-legal-chiebukuro`・`/taiwan/vpn-chiebukuro`。無人の作業のため送っていない
- `https://kaigai-digital.com/china/vpn-legal-chiebukuro`（PR #385、12/15昼の全面書き直し。12/14のカバレッジは「クロール済み - インデックス未登録」、最終クロール 2026-09-10）。無人の作業のため送っていない
- `https://kaigai-digital.com/china/expat-net-chiebukuro`（PR #382、12/15朝の全面書き直し。12/14のカバレッジは「クロール済み - インデックス未登録」、最終クロール5/18）、あわせてリンク文を直した `/china/expat-digital-prep`・`/guide/expat-checklist`。無人の作業のため送っていない。サイトマップと通常のクロールに任せる
- `https://kaigai-digital.com/guide/nordvpn-setup`（PR #379、12/14夕。Step 4 にホテル・空港のログイン画面の公式手順を追加）。無人の作業のため送っていない
- `https://kaigai-digital.com/thailand/net-guide`（PR #376、12/14昼の全面書き直し）。無人の作業のため送っていない。11/30は「検出 - インデックス未登録」。サイトマップと通常のクロールに任せる
- `https://kaigai-digital.com/uae/net-guide`・`https://kaigai-digital.com/uae/esim-chiebukuro`（PR #373、12/14朝。eSIMの節の整理と入国条件の追加）。無人の作業のため送っていない
- `https://kaigai-digital.com/uae/esim-chiebukuro`（PR #368、12/13夕の全面書き直し。11/30は「送信して登録されました」）、あわせてリンク文を直した `/compare/best-vpn`・`/compare/best-esim`。無人の作業のため送っていない。通常のクロールで新しい内容に置き換わるのを待つ
- `https://kaigai-digital.com/uae/line-call-chiebukuro`（PR #365、12/13昼の全面書き直し）、あわせて1文を足した `/uae/net-guide`。無人の作業のため送っていない。11/30は「検出 - インデックス未登録」。サイトマップと通常のクロールに任せる
- `https://kaigai-digital.com/uae/net-guide`（PR #362、12/13朝の全面書き直し）。無人の作業のため送っていない。直近28日はGSCに表示なし。サイトマップと通常のクロールに任せる
- `https://kaigai-digital.com/guide/hotel-wifi-safety`（PR #359、12/12夕の全面書き直し）。無人の作業のため送っていない。11/30のカバレッジは未認識。サイトマップと通常のクロールに任せる
- `https://kaigai-digital.com/china/short-trip`（PR #356、12/12昼の全面書き直し）、あわせて4か所を直した `/china/net-guide`。無人の作業のため送っていない。サイトマップと通常のクロールに任せる
- `https://kaigai-digital.com/china/vpn-comparison`（PR #353、統合先。12/12朝）。無人の作業のため送っていない。統合元の2本と noindex の chatgpt-vpn には送らない
- `https://kaigai-digital.com/china/net-guide`（PR #350、12/12朝の書き直し）。無人の作業のため送っていない。11/30のカバレッジは「検出 - インデックス未登録」。サイトマップと通常のクロールに任せる
- `https://kaigai-digital.com/compare/best-esim`（PR #347、12/11夕の書き直し）。無人の作業のため送っていない。サイトマップと通常のクロールに任せる
- `https://kaigai-digital.com/compare/airalo-vs-trifa`（PR #344、12/11昼の書き直し）、あわせてトリファ料金の1行を直した `/korea/net-guide`。無人の作業のため送っていない。サイトマップと通常のクロールに任せる
- `https://kaigai-digital.com/china/line-vpn`（PR #338、12/11朝の書き直し）、あわせてリンク文を直した `/compare/best-esim`。無人の作業のため送っていない。11/30のURL検査は「検出 - インデックス未登録」（前回のクロールなし）。サイトマップと通常のクロールに任せる
- `https://kaigai-digital.com/thailand/sim-chiebukuro`（PR #335、12/10夕の書き直し）。登録済みのページ。無人の作業のため送っていない。サイトマップと通常のクロールに任せる
- `https://kaigai-digital.com/guide/expat-checklist`（PR #332、12/10昼の全面書き直し）。無人の作業のため送っていない。11/30のURL検査は「検出 - インデックス未登録」（前回のクロールなし）。サイトマップと通常のクロールに任せる
- `https://kaigai-digital.com/guide/nordvpn-setup`（PR #326、12/9夕の全面書き直し）。18:20ごろクラウドブラウザから送ったが同じ「送信中に問題が発生しました」で失敗。URL検査は「検出 - インデックス未登録」（前回のクロールなし、参照元はサイトマップだけ）。あわせてリンク文を直した `/compare/best-vpn`・`/china/kabeneko-vs-nordvpn` も未送信。サイトマップと通常のクロールに任せる
- `https://kaigai-digital.com/guide/japan-radio-abroad`（PR #323、12/9昼の全面書き直し）。13:17にクラウドブラウザから送ったが同じ「送信中に問題が発生しました」で失敗。URL検査は「検出 - インデックス未登録」（前回のクロールなし、参照元はサイトマップだけ）。あわせてリンクを足した `/compare/best-vpn`・`/compare/streaming-vpn`・`/taiwan/vpn-chiebukuro` も未送信。サイトマップと通常のクロールに任せる
- `https://kaigai-digital.com/compare/streaming-vpn`（PR #320、12/9朝の全面書き直し）。09:20ごろクラウドブラウザから送ったが同じ「送信中に問題が発生しました」で失敗。URL検査は「検出 - インデックス未登録」（前回のクロールなし、参照元は best-vpn・taiwan/vpn-chiebukuro・サイトマップ）。あわせて1文を直した `/guide/hotel-wifi-safety` も未送信。サイトマップと通常のクロールに任せる
- `https://kaigai-digital.com/guide/kabeneko-setup`（PR #317、12/8夕の書き直し）。18:16にクラウドブラウザから送ったが、同じ「送信中に問題が発生しました」で失敗。URL検査は「検出 - インデックス未登録」（前回のクロールなし）。サイトマップと通常のクロールに任せる
- `https://kaigai-digital.com/china/nordvpn-trouble`（PR #314、12/8昼の書き直し）、あわせてリンク・文を直した `/china/kabeneko-vs-nordvpn`・`/china/vpn-comparison`・`/guide/kabeneko-review`。無人の作業のため送っていない（サイトマップと通常のクロールに任せる）
- `https://kaigai-digital.com/taiwan/esim-chiebukuro`（PR #311、12/8朝のS-13の書き直し。無人の作業のためクラウドブラウザのGoogleサインインを使わず、送っていない。サイトマップと通常のクロールに任せる）
- 12/8 01:45、PR #308（S-19）の分を `/compare/best-esim` で試したが同じ「送信中に問題が発生しました」で送れず。未送信：`/compare/best-esim`・`/compare/airalo-vs-trifa`・`/compare/best-sim-number`・`/china/esim-comparison`・`/china/youtube-chiebukuro`・`/china/nordvpn-trouble`・`/china/vpn-chiebukuro`・`/china/credit-card-chiebukuro`・`/china/expat-digital-prep`・`/uae/esim-chiebukuro`・`/vietnam/sim-chiebukuro`・`/vietnam/esim-comparison`・`/taiwan/esim-chiebukuro`（共通の比較表は全ページに出るので、ほかはサイトマップと通常のクロールに任せる）
- 12/4 15:10 オーナー「Macを開かずに進めたい」を受け、クラウドブラウザで `/taiwan/net-guide` の登録リクエストを再度試したが、確認画面は表示されないまま同じ「送信中に問題が発生しました」で失敗（クラウドブラウザでは送れないと判断し、ほかのURLは試していない）。代わりに既存のサイトマップ `https://kaigai-digital.com/sitemap.xml` を再送信した（最終読み込みが11/25で古かったため。ステータスは「成功しました」・81ページ）。サイトマップの `lastmod` は記事の `updatedAt` なので、下のURLはGoogleの通常のクロールで拾われるのを待つ。URL検査で `/taiwan/net-guide` は「検出 - インデックス未登録」（前回のクロールなし）
- `https://kaigai-digital.com/taiwan/net-guide`（PR #285、12/4の大幅改訂。無人の日次作業ではクラウドブラウザのGoogleサインインもMacのChromeも使えないため未送信。オーナーがいる作業で送る）
- `https://kaigai-digital.com/taiwan/netflix-chiebukuro`、`https://kaigai-digital.com/taiwan/vpn-chiebukuro`（12/3の更新分。MacのChromeにつながらず送れなかった）
- かべネコ2記事（PR #269、12/1公開）も登録リクエストは未実施：`https://kaigai-digital.com/guide/kabeneko-review`、`https://kaigai-digital.com/china/kabeneko-trouble`
- PR #287（12/4、S-14）で改訂した4本：`https://kaigai-digital.com/korea/net-guide`、`https://kaigai-digital.com/thailand/net-guide`、`https://kaigai-digital.com/vietnam/net-guide`、`https://kaigai-digital.com/uae/net-guide`
- 12/4 09:20ごろ、オーナーの依頼（「登録リクエストも対応してほしい」）で作業スレッドのクラウドブラウザから2回試したが、12/3と同じ「送信中に問題が発生しました」で送れなかった（URL検査は使える）。MacのChromeは12/4の作業中ずっと未接続
- `https://kaigai-digital.com/compare/best-vpn`（PR #294、12/7の更新。無人の作業のため送っていない）
- `https://kaigai-digital.com/china/kabeneko-vs-nordvpn`（PR #297、12/7昼の更新。無人の作業のため送っていない）
- `https://kaigai-digital.com/china/vpn-comparison`（PR #300、12/7夕の書き直し。無人の作業のため送っていない）
- 8〜20位リフレッシュ（12/7）：`https://kaigai-digital.com/china/kabeneko-trouble`・`/guide/travel-insurance-credit-card-chiebukuro`・`/compare/overseas-remittance`・`/guide/kabeneko-review`（PR #303）、`/compare/rakuten-mobile-overseas`（PR #305）。kabeneko-trouble で1回試したが同じ送信エラー。サイトマップと通常のクロールに任せる
- `https://kaigai-digital.com/guide/paypay-overseas`（PR #291、12/6の全面書き直し）。12/6 20:20、クラウドブラウザから送ったが同じ「送信中に問題が発生しました」で失敗。URL検査では「URL は Google に登録されています」なので、通常のクロールで新しい内容に置き換わるのを待つ
- `https://kaigai-digital.com/guide/paypay-overseas`、`https://kaigai-digital.com/compare/rakuten-mobile-overseas`（PR #282、12/3の内部リンク追加分）。12/3 22:43、作業スレッドのクラウドブラウザがオーナーのGoogleアカウントでSearch Consoleに入れたが、「インデックス登録をリクエスト」で「送信中に問題が発生しました。しばらくしてからもう一度お試しください」と出て送れなかった。URL検査は使えるので、次はクラウドブラウザでも試す

## 完了（2027-01-02）
- 夕：公開した変更はなし。昼のあとの新しいPR・記事の変更はなく、昼の記録（PR #515）のあとの本番ビルドとブログ村pingは成功、本番の表示も正常
- 夕：**1/3の週次振り返りの材料を `KPI.md`「1/3 週次振り返りの材料」にまとめた**：途中の数字（4週間前との差は表示+1・クリック−7で、前の週の増えは続いていない）、28日の期限が1/4〜1/11に続く14本、書き直しの停止を解くかの3案、S-64の6本をどうするかのオーナーへの質問の文の案
- 夕：Airaloのタイ・アメリカも公式で確かめ、タイ7日3GBとアメリカ7日無制限も50円ずつ上がっていた（BACKLOG S-66）。`/compare/airalo-vs-trifa` を直すパッチを用意（判定のあとに使う）
- 昼：公開した変更はなし。1/2のSEOレポート（12/3〜12/30）は11:18に到着。表示1,282・クリック16・平均21.9位、CTA表示139・アフィリエイトクリック1。**1/2の判定（#441・#444・#447）は、すべて保留**（数字は `KPI.md`「1/2 の判定」）。ほとんどが未クロールで1/4のカバレッジへ。読まれている `/compare/overseas-remittance` はクロール後10日待ちで1/3のレポートへ（途中の値では表示・順位とも落ちていない）
- 昼：**PR #514 の本番確認済み**（1/2 9:12ごろに朝の回が500px幅の表・FAQ・広告表記を確認。13:00ごろにも、2本とも最終更新 2027-01-02・Nomadの半額・Trueの「2027年1月までの特典」・広告表記が本番に出ているのを確認。Vercel・ブログ村ping成功は朝の回の記録より）
- 昼：明日判定する2本の料金を公式で確かめ直した。`/compare/overseas-remittance` の5行は、確かめた項目がすべて同じ。`/compare/airalo-vs-trifa` はAiraloの2つのプランが50円ずつ上がっていた（結論は変わらない。日付つきの料金なので、直すのは1/3の判定のあと。BACKLOG S-66）
- 昼：`/china/youtube-chiebukuro`（net-guide への統合が承認済みの4本の1つ）に初めて検索の表示が出た（2表示）。1/4のカバレッジで登録を確かめる
- 朝：**`/thailand/sim-chiebukuro` と `/thailand/net-guide` の、期限に関わる文を直した（Issue #513、PR #514）**
  - Nomadの15日・通話付きの半額：期限の過ぎた「12月31日までは」を、1/2に公式で見た表示（4,857円→2,428円）に替えた。プランの詳細で、通話付きは本人確認（eKYC）が必要なことも確かめた
  - Trueの10日・データ専用SIM：使い放題は2027年1月までの特典で、通常は50GB。ファクトチェックで見つかった書き漏れで、2本に条件を足した
  - Nomadの回線：「AISかTrue」を公式の表記どおり「AISかdtac」に（公式ページは「AIS / DTAC」、3GBのプランはAIS、15日・通話付きはDTAC）
  - title・description・見出し・CTA・URLは同じ
- 朝：1/2のSEOレポートは9時の時点で未着（最新は1/1分）。**1/2の判定（#441・#444・#447）は昼の回へ**。比べる値は `KPI.md`「1/2 の判定の準備」

## 完了（2027-01-01）
- 夕：公開した変更はなし。新しく判定できるものもなし（1/1のレポートの判定は昼に済み）
- 夕：**Nomadの半額は、18:00ごろ（日本時間）もまだ公式に出ていた**。[タイのページ](https://www.nomadesim.com/thailand-eSIM)の帯は「Until 31 Dec: 50% off 15D and 30D data + calls plans」のまま、15日・通話付きは30ドルが15ドル、30日は44ドルが22ドル。米国太平洋時間の12/31が終わる17:00を過ぎても残っているので、帯の期限どおりには切り替わっていない。記事は変えず、1/2朝の回へ（手順は「次にやること」の先頭）。ほかのドルの料金（3GB 5ドル、10GB 9ドルなど）も見たが、円表示は3日の1,295円と5日の1,619円だけを画面で確かめた（記事の5日は1,617円。差は換算の動きとみられる）
- 夕：1/3と1/4に見るものの比べる値を `KPI.md`「1/3・1/4 の判定の準備」に用意した。1/3に実際に判定できそうなのは `/compare/overseas-remittance` と `/compare/airalo-vs-trifa` の2本だけで、ほかは12/28のカバレッジの時点で変更後のクロールがない
- 夕：1月のコアアップデートは、[Googleの状況ページ](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history)（1/1 15:51時点の写し）でまだ予告（情報）の扱い
- 昼：公開した変更はなし。1/1のSEOレポート（12/2〜12/29）は11:16に到着。表示1,296・クリック18・平均22.0位、CTA表示128・アフィリエイトクリック1。**1/1の判定2件はどちらも保留**（数字は `KPI.md`「1/1 の判定」）
  - `/guide/esim-setup-chiebukuro`（#431）：未クロール。1/4のカバレッジへ
  - #434 の内部リンク：リンク先2本とリンク元4本は、リンクを足したあとのクロールなし（1/4のカバレッジへ）。`/china/vpn-comparison` は順位が同じ（33.2→32.9位）、表示は119→79（減りの多くはクロール前）で、1/6のレポートで #467 と一緒に見る
- 昼：**Nomadの半額は、13:00ごろ（日本時間）もまだ公式に出ていた**。[タイのページ](https://www.nomadesim.com/thailand-eSIM)の帯は「Until 31 Dec」のまま、15日・通話付きは4,857円が2,428円（ドル表示は30→15ドル）。記事の4,851円・2,426円との差は円の換算の動きとみられる。半額が終わったあと、ドルの通常価格が30ドルのままなら、4,851円は直さなくてよい。**夕の回（17:57〜）でもう一度見る**
- 昼：1/2に見るもの（#441・#444・#447）の比べる値を `KPI.md`「1/2 の判定の準備」に用意した。見通しはほとんどが保留（未クロール）
- 昼：1月のコアアップデートは、13時すぎもまだ予告（情報）の扱い（[Googleの状況ページ](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history)）
- 朝：公開した変更はなし。1/1のSEOレポートは9時時点で未着（最新は12/31分）。1/1の判定2件（#434 のリンク元5本、`/guide/esim-setup-chiebukuro` #431）は、届いたあとの昼の回で行う。見る値と見通しは `KPI.md`「1/1 の判定の準備」
- 朝：**Nomadの半額は、8:58（日本時間）の時点では公式にまだ出ていた**。[タイのページ](https://www.nomadesim.com/thailand-eSIM)の帯は「Until 31 Dec: 50% off 15D and 30D data + calls plans」のままで、15日は30ドルが15ドル。どの国の時刻で終わるかは書かれていない。協定世界時なら1/1 9:00、米国太平洋時間なら1/1 17:00（日本時間）に12/31が終わるので、**昼の回で残っていたら、夕の回でもう一度見る**（終わる時刻は推測）
- 朝：**NordVPNとSurfsharkの料金を公式で確かめた。直すものはなし**。[NordVPN](https://nordvpn.com/ja/pricing/)のベーシック2年は月$2.99・最初の27か月$80.73・更新は年$139.08、[Surfshark](https://surfshark.com/pricing)のStarter 2年は月$2.09・最初の27か月$56.43で、`src/lib/affiliates.ts` と記事の2年プランの値と同じ（1年・1か月プランとSurfsharkの更新料金は、今回は確かめていない）
- 朝：**ただし、どちらも期間限定の値段として出ている**。Surfsharkは残り時間の表示から計算して**1/4 17:00ごろ（日本時間）**まで。NordVPNは「ホリデーセール」とあるだけで、終わる日は見つからなかった。終わったあとに値段が変わるか、同じ値段の別のセールになるかは分からない。変わると料金を書いた記事と共通の比較表がまとめて古くなるので、確かめる日と直す場所を「次にやること」に書いた
- 朝：ソフトバンク「海外パケットし放題」は、[公式ページ](https://www.softbank.jp/mobile/service/global/overseas/packet-flat-rate/)がまだ「2026年12月以降の別途案内する日」のまま。記事の文は今も正しい（S-59②）
- 朝：1月のコアアップデートは、[Googleの状況ページ](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history)でまだ予告（情報）の扱い

## 完了（2026-12-31）
- 夕：公開した変更はなし。新しく判定できるものもなし（12/31のレポートの判定は昼に済み）
- 夕：S-64①の `/vietnam/esim-comparison` のFAQ1文の訂正は**見送り**（経営判断エージェントの事前確認）。1文の訂正は1/3までの決まりの内だが、記事全体が価値チェックに通る見込みがなく、「変えた1文だけを見る」という基準がまだない。誤りは公開中のまま残る。TVer（日本国内限定、VPNはサポート対象外。2026年5月26日更新）とABEMA（一部の地域を除き利用可、VPNは推奨環境外。2026年3月27日更新）の公式ヘルプは12/31に読み直し、`/vietnam/net-guide`・`/compare/streaming-vpn` の記述と同じだった
- 夕：同じ誤りが `/vietnam/vpn-chiebukuro`・`/korea/netflix-chiebukuro` にもあるので、S-64①に足した（4本→6本）。直す行の控えも書いた。6本とも INDEX-TRIAGE の統合・noindex 候補で、オーナーの返事待ち
- 夕：**年が変わる前に、入国の決まりを確かめた。直すものはなし**。中国のビザ免除と韓国のK-ETA免除は、どちらも以前の期限が2026年12月31日だった
  - 中国：外交部が12/1に2028年12月31日まで延長を通知（[外交部](https://www.mfa.gov.cn/wjbzwfwpt/kzx/tzgg/202612/t20261201_12070696.html)、[在日中国大使館の日本語のお知らせ](https://jp.china-embassy.gov.cn/jpn/lszc/hzqzyw/202612/t20261203_12072708.htm)）。`/china/short-trip` の記述と同じ。外務省の海外安全ホームページは、今回読めた版（2025年4月23日更新）が古い期限（2025年12月31日）のままなので、中国のビザの出典には使わない
  - 韓国：2027年12月31日まで（[外務省](https://www.anzen.mofa.go.jp/info/pcsafetymeasure_003.html)、12/14更新）。`/korea/net-guide` と同じ
  - タイ：30日（[外務省](https://www.anzen.mofa.go.jp/info/pcsafetymeasure_007.html)、11/2更新）、ベトナム：45日（[外務省](https://www.anzen.mofa.go.jp/info/pcsafetymeasure_015.html)、3/13更新）。どちらも記事と同じ
  - 確かめ方は公式ページの取得（一部は12/30〜31に保存された写し）。画面の撮影はしていない
- 夕：次の回の準備。①1/1昼のNomadのパッチは、今の main にそのまま当たるのを確かめた ②1/4の paypay のリンク戻しと、short-trip のビザの出典の差し替えは、パッチを用意した（下の「次にやること」）
- 昼：公開した変更はなし。12/31のSEOレポート（12/1〜12/28）は11:00に到着。表示1,282・クリック16・平均22.0位、CTA表示128・アフィリエイトクリック1。**判定3件**（数字は `KPI.md`「12/31 の判定」）
  - `/taiwan/esim-chiebukuro`（#311）：続ける。本文・titleは変えない（主な検索語が4表示・1クリック・5.0位）。根拠が弱いので1/10のレポートでもう一度見る
  - #282 の内部リンク：増えていないので置き場所を見直す。調べたら3本のうち paypay-overseas の1本が12/6の書き直し（#291）で消えていて、rakuten は未クロール。読まれたと確かめられるのは1本だけだった
  - `/guide/epos-overseas-cashing`（#428）：未クロールで保留。1/4のカバレッジへ
- 昼：#413・#434・#444・#447 で足した内部リンクは、いまの本文にすべて残っているのを確かめた（消えていたのは #282 の1本だけ）
- 昼：小さな訂正の候補として `/china/esim-comparison`（noindex候補）と `/vietnam/esim-comparison`（統合候補）を読んだ。どちらも出典のない数字や説明が多く、1〜2文の訂正では済まないので見送り（S-64）
- 朝：公開した変更はなし。12/31のSEOレポートは9時台で未着（最新は12/30）。`/taiwan/esim-chiebukuro`・#282・#428（`/guide/epos-overseas-cashing`）の判定は昼の回で、届いたレポートの数字を使って行う
- 朝：#506 の本番確認済み（12/30 18時台。500px幅の表・本文・広告表記・ボタン、Vercel・ブログ村ping成功。12/30夕の回の記録より）。`/taiwan/esim-chiebukuro` は12/31朝にも、直した文と表の行・広告表記が本番に出ているのを見た
- 朝：**年末・年始で切れる表記を公開記事ぜんぶで探した**（日付・「キャンペーン」「割引」「年内」などの語で検索）。日付の決まったもので、今日で切れるのは `/thailand/sim-chiebukuro` のNomadの半額だけ、1月上旬はUbigiの15%引きだけで、どちらも直す日が決まっている（下の「次にやること」の先頭）。終了日が未定のものは `/guide/smartphone-settings-before-travel` のソフトバンク「海外パケットし放題」（S-59②）で、[公式ページ](https://www.softbank.jp/mobile/service/global/overseas/packet-flat-rate/)は12/31も「2026年12月以降の別途案内する日」に終了と書いたまま。日付は出ておらず、記事の文は今も正しい。2月1日のau・LINEMOの改定は、料金を書いている記事には日付つきで書いてある
- 朝：トリファの公式ページ（12/31確認）は、韓国7日（10GB 3,820円・25%OFF、3GB 1,960円、無制限5,990円）、14日（20GB 4,680円・30%OFF、3GB 2,310円、無制限11,190円）、中国の料金表とも、円で料金を書いた記事と同じ。割引は続いている（S-54②。次は1/4）。古いドル表記は2本に残る：`/korea/vpn-chiebukuro` の「3日1GB $4.50〜」（公式は790円。統合候補でオーナー待ち、S-22）と `/china/business-trip-chiebukuro`（PR #504 で扱い中）
- 朝：**かべネコの料金表（wallcats.net）が開けない理由の候補が見つかった**。公式の「[お申し込み前にご留意ください](https://kabeneko.biz/befor-order/)」が、iCloudプライベートリレー、ブラックリストに載っているVPNのIPアドレス、匿名ネットワークからはプラン一覧が出ないことがあると案内している（12/31確認）。作業用ブラウザの回線も同じ扱いかもしれない（推測。こちらの症状は接続の時間切れで、案内の内容と同じとは限らない）。サイトが止まっている証拠はなく、公式トップ（kabeneko.biz）は開けて「年間プランは月480円」「最長21日間無料」「4アカウント」が記事と合う。**wallcats.net を毎回試すのはやめる。** 公式トップで確かめられるのは月480円・最長21日間・4アカウントだけ。1・3・6・12か月の料金表とポイントは12/1の確認のままなので、確認日は更新しない。wallcats.net は、かべネコの記事の料金を直すときと月1回の鮮度チェックのときだけ試す（S-60④）
- 朝の残り：読者にも同じことが起きうるので、かべネコの記事に「料金表が出ないときは iCloudプライベートリレーやVPNを切る」を足す案を S-63 に（1/6の判定のあと）。`/china/expat-digital-prep` の「ネットバンキングにはVPNが必要」（S-45②）は、ほかにも出典のない文が多く、1〜2文の訂正では済まないので見送り

## 完了（2026-12-30）
- 夕：PR #506（Issue #505、S-49①の残り）：楽天モバイルの海外10GBを「通常は月2GB、キャンペーン中だけ10GB」と読める文が残っていた `/taiwan/esim-chiebukuro`・`/taiwan/net-guide`・`/thailand/sim-chiebukuro` を、公式どおり「月10GBまで。最初の2GBは国内分に足して数えるので、合計が3GBか20GBを超えるとその月は1,100円上がる。2GBを超えた分は今のキャンペーン中（終了日未定）は足されない」に直した（公式ページの画面を12/30に確認）。文・表の行・FAQ1問の答えだけで、title・見出し・CTA・URLは同じ。**判定日の前に出した理由**：12/31のレポートは12/28までの数字なので今日の変更は混ざらない。判定の日付は動かさない
- 夕：**12/31の判定の準備**（`KPI.md` の「12/31の判定の準備」）。台湾eSIMの記事の料金を公式ページで読み直し、トリファ（3・5・7・15日の3GBと無制限）、遠傳電信、中華電信、ahamoはどれも記事と同じだった
- 夕：**期限つきの直しの日時を確かめた**：Nomadの半額は公式の帯に「Until 31 Dec」（時刻の書き方はない）。Ubigiの15%引きは残り時間の表示（12/30 18:00ごろに「残り5日13時間59分」）から計算して1/5 8:00ごろ（日本時間）まで。直すのは、Nomadが1/1の昼の回（`/thailand/sim-chiebukuro` のFAQ1問目と料金表。半額の表示が残っていたら次の回にまた見る）、Ubigiが1/5の昼の回（同じ記事の「15%引きのコード」の項目と、`/compare/best-esim` の「割引前の値だ」の段落）
- 夕の残り：S-49③のタイの記事から `/compare/rakuten-mobile-overseas` へのリンク（1/4の判定のあと）。1/3以降の候補（価値レビュー）：`/taiwan/net-guide` は本文の画像が0枚なので、撮影済みのトリファの画面か早見表を足す。台湾eSIM・タイの記事に、楽天で料金が上がる人の小さな表と、10GBを超えると最大128kbpsになることを足す
- 昼：12/30のSEOレポート（11/30〜12/27）は11:19に取得済みで、昼に確認。表示1,287・クリック18・平均22.3位、CTA表示134・アフィリエイトクリック3で、12/29（1,286・19・22.5位、117・3）とほぼ同じ。この日に新しく判定できるものはなし。次は12/31の `/taiwan/esim-chiebukuro`（参考：表示38→39、29.3→30.2位、クリック1）
- 昼：PR #504（Issue #503、S-61⑤の1本目）：`/china/business-trip-chiebukuro` の誤りを直した版を作ったが、**マージしていない（オーナー確認）**。3レビューの中・必須の指摘は反映済み。経営判断エージェントは、価値「要改善」のままの訂正は基準でオーナー確認と決まっていること、量も書き直し並みで1/3までの決まりの外であることから、週次のあとに回した。title の「知恵袋でよくある質問と必須VPN設定」は本文と合わないので、次の版で同時に直す
- 昼：#502 の本番確認済み（12/30 9時台。500px幅の表・ボタン3か所・広告表記・FAQ、Vercel・ブログ村ping成功。朝の回の記録より）
- 昼の残り：`/china/zoom-teams`（S-62）は記事の結論そのものに裏づけがない。文の直しだけでは済まないので、1/3の週次のあと
- 朝：新しく判定できるものはなし。12/30のSEOレポートは9時台で未着（最新は12/29）。12/30が7日目の #441（`/taiwan/net-guide`）・#444（ベトナム・UAE・韓国のハブへのリンク）・#447 は、`KPI.md` のとおり1/2のレポートで見る。次は12/31の `/taiwan/esim-chiebukuro`
- 朝：PR #502（Issue #501、S-55③の一部）：`/china/free-wifi`（4/11から未更新、未登録、INDEX-TRIAGE の統合候補でオーナー待ち）の誤りを訂正。「北京首都空港は中国の電話番号がないと接続できない」→3空港（上海浦東・北京首都・北京大興）はパスポートで認証できる（市・空港の案内、12/30確認）。「中国の番号が付くeSIMでWi-Fi認証」「VPNが必須」を直し、引用元の記録がない「駐在者の口コミ」と、出典のない速度・時間制限・高速鉄道のFAQを削除。3空港の箇条書きは表に置き換え、本文と逆だった上部CTAを NordVPN→トリファに。title・見出し・節の構成・URL・canonical・noindex は同じ。**1/3までの決まり（節・表の追加はしない）を、箇条書き→表の1か所で超えた。本文の大半の段落も替わり、量は書き直し並み**（#498 に続き2回目。経営判断エージェントは、読みやすさの合格に必要だったとして認め、1/3までは同じ例外を認めないと決めた。表や段落の入れ替えが要る記事は、誤りの文を消すだけにするか週次のあとに回す。週次では「書き直し」1本に数え、「新しい書き直し0件」の目安は未達と報告する）
- 朝：同じPRで `/guide/expat-credit-card-chiebukuro` の緊急カードの1文を直した（三井住友は2023年1月のお知らせに11,000円。NLの名指しはなく、今の額は確かめられなかった）
- 朝：#500 の本番確認済み（12/29 18時台。500px幅の比較表・画像・ボタン・広告表記・FAQ、Vercel・ブログ村ping成功。12/29夕の回の記録より）
- 朝：かべネコの wallcats.net は、12/30朝も作業用ブラウザから接続の時間切れで開けなかった（S-60④）
- 朝の残り：BACKLOG S-61（free-wifi の title・画像・ほかの空港、`/china/business-trip-chiebukuro`・`/china/zoom-teams` に残る誤り）

## 完了（2026-12-29）
- 夕：新しく判定できるものはなし（次は12/31の `/taiwan/esim-chiebukuro`）。12/29のSEOレポートは昼に確認済み
- 夕：**`/china/kabeneko-vs-nordvpn`（#297）を保留に戻した**。12/17に「続ける」としたが、カバレッジの最終クロールは11/16のままで、12/7の更新はまだ読まれていなかった。1/4のカバレッジで確かめる（`KPI.md`）
- 夕：PR #500（Issue #499、S-50①）：同じ記事のNordVPNの「6,797台」を公式の今の表記「150か国・225か所に数千台」に。手動接続を「済ませておくと安心」と書いていた2か所に、公式ブログの「安定性は保証されず、接続成功率は限定的」（12/29確認）を足し、先払いの説明を「Basicは」に絞った（上位プランには7日間の無料体験があるが、日本で使えるかは公式の案内が食い違うので書いていない）。変更は文と表の行だけで、title・見出し・CTA・URLは同じ
- 夕：#498 の本番確認済み（12/29 13時台。500px幅の表・画像・ボタン3か所・広告表記、Vercel・ブログ村ping成功。昼の回の記録より）
- 夕の残り：BACKLOG S-60（vpn-comparison の台数は1/6の判定のあと、など）
- 昼：12/29のSEOレポート（11/29〜12/26）は13:03に到着。表示1,286・クリック19・平均22.5位、CTA表示117・アフィリエイトクリック3で、12/28とほぼ同じ。この日に新しく判定できるものはなし。次は12/31の `/taiwan/esim-chiebukuro`（参考：表示40→38、27.4→29.3位、クリック1）
- 昼：PR #498（Issue #497、S-55⑤の2本目）：`/guide/how-many-cards-chiebukuro` の誤りを訂正。「中国はVisaがほぼ使えない」→マークのある店で使える、「3枚が最適解」→ブランドの違う2枚が基本（三井住友カード・三菱UFJニコスの案内）、「270万円は最高水準」と集計の記録がない「知恵袋の声」を削除、サインレスの古い説明を訂正。地域別の事情は公的な統計（ECB・米連銀・豪中銀）とタイ国政府観光庁・JCBの案内に。Wiseのデビットカードは、手数料を確かめられなかったと明記した。節の並び・URL・canonical・noindex は変えていない（INDEX-TRIAGE の noindex 候補のまま、オーナー待ち。候補の理由「3,000字未満」は当てはまらなくなった）。量は書き直し並みで、朝の決定の範囲を超えた（表2つとH3を1つ追加）。1/3の週次までは、訂正は誤りのある文と表の行の直しと削除だけにし、節・表の追加とtitleの変更はしない
- 昼：#496 の本番確認済み（12/29 9時台。500px幅の比較表・画像・ボタン3か所・広告表記、Vercel・ブログ村ping成功）
- 昼の残り：`/guide/expat-credit-card-chiebukuro` 68行の「三井住友の緊急カードの手数料は確かめられなかった」は、公式のお知らせ（cardinfo4010523、2022年）に11,000円とある。今も同じ額かを確かめて次に触るときに直す。あわせて how-many-cards へのリンクを足す
- 朝：期日の来た判定で、新しく判定できるものはなし。12/29のSEOレポートは9時台で未着（最近は10〜11時ごろ着）。12/29のレポートで見るはずだった `/vietnam/net-guide`（#419）は1/3のレポートと1/4のカバレッジへ、`/vietnam/sim-chiebukuro`（#422）・`/guide/wifi-rental-chiebukuro`（#425）は12/28のカバレッジで未クロールのため保留（12/28昼に決めたとおり）
- 朝：PR #496（Issue #495、S-55⑤の1本目）：`/guide/expat-credit-card-chiebukuro` の誤りを公式情報で訂正。楽天カードの疾病治療「なし」→200万円（パックツアー代の支払いが条件）、緊急カード「非対応」→Visa・JCBは対応、付帯保険の期限（90日・3か月）、更新カードの受け取り、認証コードの届き先。出典のない「先輩駐在員の声」を削除し、title・description も中身に合わせた。URL・canonical・noindex は変えていない（INDEX-TRIAGE の noindex 候補のまま、オーナー待ち。候補の理由「3,000字未満」は当てはまらなくなった）
- 朝：`/guide/travel-insurance-credit-card-chiebukuro`（判定待ち、1/14）は、上の記事へのリンク文を1か所だけ新しい内容に合わせた。本文・title・CTAは同じで、判定の日付は動かさない
- 朝：12/28夕の PR #494 は本番確認済み（12/28 18時台。5ページ・ブログ村ping・Vercel成功）
- 朝の残り：S-55⑤の2本目 `/guide/how-many-cards-chiebukuro`（「疾病治療270万円は年会費無料カードで最高水準」「中国はVisaがほぼ使えない」、記録のない体験談。Wiseデビットをすすめているが手数料の出典がない）。1/3の週次までは誤りの訂正と削除にとどめ、構成は変えない（経営判断エージェント）。`/guide/expat-checklist`・`/guide/epos-overseas-cashing` から今回の記事へのリンクは、判定が終わってから足す

## 完了（2026-12-28）
- 夕：PR #494（Issue #493、S-49①の5本と②③のUAE）：楽天モバイルの海外10GBを「キャンペーン中だけ」と書いていた5記事を、公式どおり「毎月10GB。最初の2GBは国内分と合わせて数え、残り8GBは今のキャンペーン中（終了日未定）は数えない」に訂正。ahamoは国内との合計が40GBを超えたときの扱いを追記。出典は楽天モバイル・ahamoの公式ページ（12/28に作業用ブラウザで表示を確認）
- 夕の残り：同じ誤りが `/taiwan/esim-chiebukuro`（50・54行、12/31の判定のあと）と `/thailand/sim-chiebukuro`（130行、1/4の判定のあと）にある。`/taiwan/net-guide` 104行「うち8GBはキャンペーン扱い」もあいまい（1/2の判定のあと）。楽天のキャンペーンが終わったら、7記事と `/compare/rakuten-mobile-overseas` を見直す（終了後の扱いは公式に書かれていない）
- 夕：#492 の本番確認済み（12/28昼。ブログ村ping・Vercel成功、500px幅で②の表が読める）
- 昼：**12/28期日の判定が終わった（夕の回で繰り返さなくてよい）**。12/28のレポートとカバレッジは11時台までに届いていた。登録17→19、書き直した未登録23本のうち3本が前進したので「待つ」。`/china/net-guide` が登録され、統合4本の条件がそろった（無人のため実行していない）。判定と次の日付は `KPI.md` の「12/28 カバレッジ」
- 昼：PR #491（Issue #490、S-58）：`/guide/smartphone-settings-before-travel` の誤りを訂正。出典は総務省・ドコモ・au・ソフトバンク・Apple・Google・NordVPN・IIJmio・mineoの公式ページ（12/28確認）。`/korea/sim-chiebukuro` のドコモ MAXの海外データを30GB→40GBに（12/1から）
- 昼：#491 のマージ13:20、本番確認済み（title・画像・CTA3か所・①の表・ブログ村ping・Vercel成功、500px幅）。②の料金の表は「注意」の列がスマホで細くなって読みにくかったので、注意と「1日」の数え方を表の下の箇条書きに、少ない日の上限を別の列にした（料金と条件は同じ。PR #492）
- 昼：#489 の本番確認済み（09:19、ブログ村ping・Vercel成功）
- 次の候補（夕）：事実の誤りの確認を1件。候補は BACKLOG S-55⑥（サイトマップの lastmod）、`/china/google-chiebukuro` などは統合予定なので触らない。12/29期日のうち vietnam/net-guide は12/24にクロール済み・未登録（1/3のレポートと1/4のカバレッジで判定）。vietnam/sim・wifi-rental・esim-setup と、#434 のリンク先2本は、変更後にまだクロールされていないので判定は保留。BACKLOG S-59 の③④は誤りの訂正ではないので、1/3の週次まで手をつけない
- 朝：**12/28期日の判定は昼か夕の回へ送った**。12/28のSEOレポートとカバレッジが9:15時点で未着（最近のレポートは10〜11時ごろ、カバレッジは月曜の11〜19時半ごろに届いている）。次の回で：①カバレッジで書き直した未登録23本をまとめて見る（登録・クロールが3本以上なら待つ、2本以下ならリンク先を5本までに絞る）②`/china/net-guide` が登録されていれば報告する（統合は12/12に了承済み。無人の回では実行せず報告に書く）③#410・#413・#350/#356/#359・#320/#323/#326/#379・#376・#394/#397・#400・UAEの記事。基準は `KPI.md`
- 朝：PR #489（Issue #488）：`/uae/whatsapp-line` の「VPNで通話できる」という誤りを訂正。12/13に404だったTDRAの一覧が、`…/information-and-digital-government/departments/policy-and-programs-department/internet-guidelines#voice-over-ip`（途中に departments が入った）で読めることを作業用ブラウザで確認した。FAQの原文「TDRA urges you not to use such software」も確認し、「使わないよう求めている」の表現はそのままでよい（S-38）
- 朝の残り：(1) duの公式ページに通話パックの終了とBOTIMの扱いが書かれているが、WebFetchが robots で断られるので出典に使っていない (2) `/guide/smartphone-settings-before-travel` の「中国やUAEではVPNの公式サイトにアクセスできない」に出典がない（BACKLOG S-58） (3) `articles-data/batch-1.csv` 15行に旧titleとVPNの指定が残る（記事生成のデータなので触っていない。S-31と同じ扱い） (4) INDEX-TRIAGE の「重複」の理由は今回の訂正で古くなった。作り直すときに見直す

## 完了（2026-12-27）
- 夜：週次振り返り（12/14〜12/27。12/20の回は動かなかったので2週間分）。#382 expat-net-chiebukuro・#385 vpn-legal-chiebukuro は続ける（未クロールのため保留）。検索の減りの切り分け、数字が動いた変更、**判定待ちの一覧**は `KPI.md`。来週の重点は下の「次にやること」の先頭
- 夕：PR #486 の本番確認（18:21ごろ）：title、画像、早見表のリンクの飛び先、表（500px幅ではみ出しなし）、CTA 3か所、ほかのかべネコ3記事の追記、Vercel・ブログ村ping成功。`/uae` のボタンも500px幅で1行（昼の持ち越し分）。375px幅の実際の表示だけ未確認
- 夕：PR #486（Issue #485）：オーナーの指示で独立レビュー前に公開した `/china/kabeneko-trouble`（PR #484）に、SEO・ファクトチェック・価値の3レビューを事後に行い、指摘を直した。titleに「かべねこ・kabeneko」と前半の「中国で」を戻す、手順を前に出す（回線とサーバー→Karing→方式→期限・ユーザー名・アプリ→問い合わせ）、早見表をページ内リンクに、公式の画面2枚、10〜12月の公式レビュー欄の投稿23件の集計（19・3・1・0）、4〜6月の67件の内訳、iPhoneの再設定。かべネコのほか3記事（review・setup・vs-nordvpn）のOpenConnectの説明も、4月以降の報告に触れる形にそろえた（S-50②完了）。**判定2027-01-03（01-06のレポート）**
- 夕：PR #482 の本番確認（昼13:25ごろ、Vercel・ブログ村ping成功、早見表の幅は約329px、中国のボタンは1行）。UAEのボタンは夕方に確認済み（上の行）
- 夕の残り：(1) `/guide/kabeneko-setup`「接続中のユーザー名では、ほかの端末からつなげない」と trouble「同じユーザー名で同じサーバーは1回線」は、公式の2ページの書き方の違い。どちらも「端末ごとに先頭の文字を変える」で解決するので急がない (2) 公式の料金表（wallcats.net/price_table）はこの作業環境から開けず、1日10ポイントは12/1の確認のまま (3) 23件の集計は時間がたつと古くなる。鮮度チェックで数え直すか、期間を書いたまま残すかを決める (4) 4/12の告知の内容をまとめた比較記事 `/china/vpn-comparison` にも、10〜12月の23件を足す案（判定2027-01-02のあと）
- 昼：12/27のレポート（11/27〜12/24）は10時に届いていた。サイト全体は表示1,275・クリック21、CTA表示117・アフィリエイトクリック3（2.6%）。**#406・#403 を判定：どちらも続ける（判定は保留）**。書き直し版がまだクロールされていないため。次の判定日と目安は `KPI.md`。夕方の回はこの2本の判定を繰り返さなくてよい
- 昼：PR #481（Issue #480）：国別トップ6ページとトップの国別カードの説明（`src/lib/countries.ts`、4月のまま）を公式情報に合わせた。UAE「VPNで回避可能」＋NordVPNボタン、中国「VPN必須」、台湾「ネット規制なし」などを訂正。出典と確認日・広告表記・net-guide へのリンクを追加、中国とUAEのボタンはトリファに。トップの中国の帯はオーナー確認へ。マージ13:14、本番の表示（トップの国別カード、中国・UAE・ベトナム・台湾）・サイトマップの lastmod・ブログ村ping成功。**判定2027-01-03（01-06のレポート）**。#441・#444・#447 の net-guide の判定では、12/27に国別トップの上部からもリンクが入ったことを頭に入れる
- 昼：朝の新記事 `/guide/travel-data-usage` の早見表は、本番で測ると幅400pxで、375px幅のスマホ（本文343px）では右端の「2週間」がはみ出す。セルの「GB」を外し、単位を表の上に書いて収めた。`/china`・`/uae` のボタンの文言は、スマホで2行になるので「中国のeSIM料金を見る」などに短くした（PR #482）。375pxの実機では見ていない
- 昼の残り：(1) ほかの記事に残る食い違いは BACKLOG S-55 (2) 国の説明の出典は、鮮度チェックのたびに `countries.ts` の `sourcesCheckedAt`・`updatedAt` と一緒に直す。TDRAの承認アプリの最新一覧は404 (3) Freedom Houseの2026年版は台湾・中国だけ読めた。タイ・ベトナム・韓国は2025年版 (4) quality-check は記事ファイルの変更がないと動かない
- 朝：**#403（banking-access）・#406（travel-insurance）の判定は夕方以降へ送った**。12/27のレポートが未着（普段は18:20〜20:45に届く）で、最新の12/26のレポートは12/23まで（変更後6日分）。参考の途中経過：travel-insurance は72表示・26.7位（基準 89表示・29.5位）、banking-access は表示なし
- 朝：PR #478（Issue #477）：新記事 `/guide/travel-data-usage`（海外旅行に必要なギガ数）。4/13以来の新記事。使い方4タイプ×日数の早見表、アプリ別の通信量、韓国7日のeSIM4社の料金差、画質を下げたときの差額、楽天モバイル・ahamoで足りる日数、自作グラフ（SVG）とトリファの公式画面。CTAはトリファ3か所。マージ09:16、本番の表示・サイトマップ・ブログ村ping成功。**判定：登録は1/4・1/11のカバレッジ、表示とCTAは1/24のレポート**
- 朝の残り：(1) 登録済み記事からのリンク（BACKLOG S-54①、判定が終わった記事から1本ずつ） (2) トリファの割引が終わったら料金・差額・画像を直す（S-54②） (3) 次の新記事は1週間以上あけ、この記事が登録されるかを見てから決める (4) トップの「準備・ノウハウガイド」（新しい順に6本）から `/guide/kabeneko-review` が、「最新記事」から `/taiwan/netflix-chiebukuro` が外れた。#413 の判定（12/28）で考慮する (5) #455・#464 の記事（best-esim・rakuten）に新記事からのリンクが1本ずつ増えた。新記事は未クロールなので判定への影響はほぼない
- 朝のメモ：ahamo のデータ量のコラム（ahamo.com/column/column75）は404。mineo の検証は WebFetch では空になるが、作業用ブラウザなら読める。トリファの料金は `…/web/countries/KOR?period=7&gigabyte=unlimited` のように日数を変えて見られる
- 次の候補：12/28に多数（#394・#397 の最終判定、#410、#413 ほか）。改善は S-54①、S-49、S-50②、かべネコ2記事の検索語の割れ（いずれも12/28の判定のあと）

## 完了（2026-12-26）
- 夕：期限の来た7日判定はなし（次は12/27のレポートで #403・#406）。最新のデータは昼と同じ12/26のレポート
- 夕：PR #474（Issue #473、S-52）：`/guide/surfshark-setup` を12/26の公式情報で書き直し。昼に更新した `/compare/best-vpn` がこの記事へ案内しているのに、古い料金と「日本のNetflixが見られる」という誤りが残っていたため。URL・canonical・noindex は変えていない（noindex の可否は INDEX-TRIAGE のオーナー待ちのまま）。title・description変更、CTAは3か所のまま。マージ18:12、本番のビルド・表示・ブログ村ping成功。**判定2027-01-02（01-05のレポート）と12/28・1/4のカバレッジ**
- 夕の残り：(1) 登録済み記事からのリンクは best-vpn と china/vpn-comparison の2本だけ。`/guide/hotel-wifi-safety`（149行付近、Surfsharkを勧めながらNordVPNの設定手順だけにリンク）と `/guide/nordvpn-setup` から1本ずつ足す案は、2本の判定（12/28）のあと (2) `articles-data/batch-2.csv` 12行に旧titleと旧い狙いが残る（記事生成のデータなので触っていない。S-31 と同じ扱い） (3) Surfsharkの料金はセール価格。鮮度チェックのたびに best-vpn・china/vpn-comparison・hotel-wifi-safety と一緒に見る (4) 本文は表込みで約5,700字。次に触るときは足さずに削る (5) 中盤CTA（「合計額を見る」）はホテルWi-Fiの節の直後にある。クリックのデータを見てから位置を考える
- 夕のメモ：surfshark.com の料金・更新料金の表は、WebFetch だと10月の古い写しか空になる。作業用ブラウザで見る。ヘルプの iOS 設定のページに日本語版はない
- 昼：**#394・#397 を12/26のレポート（12/23まで、変更後7日分）で確認**。2本とも表示0、12/21のカバレッジは「検出 - インデックス未登録」。元に戻さず、12/28のカバレッジで最終判定する
- 昼：PR #471（Issue #470）：`/compare/best-vpn` を12/26の公式情報で更新（1週間〜2年の税込の合計、更新料金、VPNがいらない人、MillenVPNの買い切り、公式画面1枚）。title・description変更、URLは同じ、CTAは5か所のまま（上・下をSurfsharkに）。#434・#444・#447 で測定中のリンクはすべて残した。ほかの記事11本のリンク文「3選」を直し（updatedAt は据え置き）、`/china/vpn-comparison` には更新料金と税抜の注記だけ足した（#467 の判定はそのまま1/2）。マージ13:19、本番のビルド・表示・ブログ村ping成功。**判定2027-01-02（01-05のレポート）、クロール前なら1/9**
- 昼の残り：(1) かべネコの料金表（wallcats.net）は今日も開けず12/1の確認分 (2) 日本から買うときの円の料金は、公式で確かめられる環境がない（ドルを1ドル161.93円で換算し、消費税10%を足した目安） (3) `/compare/best-vpn` は約5,600字。次に触るときは足さずに削る (4) トリファのVPN機能は S-47（12/31の判定のあと） (5) 次の改善は S-52（surfshark-setup の古い料金）か S-50①（kabeneko-vs-nordvpn のサーバー数、#413 の判定12/28のあと）
- 朝：**#394・#397 の7日判定は昼へ送った**。12/26のレポートが未着で、最新の12/25のレポートは12/22まで（変更後6日分）。2本ともGSCの表示なし、12/21のカバレッジは「検出 - インデックス未登録」。昼に12/26のレポートで見て、まだ未登録なら12/28のカバレッジで最終判定する。表示0だけを理由に元へ戻さない
- 朝：PR #467（Issue #466）：`/china/vpn-comparison` を12/26の公式情報で更新。Surfsharkの1か月料金の誤り（「表示なし」→$18.95）を直し、7日間の無料体験、滞在期間別の費用の表、VPNがいらない人・必要な人の表、かべネコ公式の告知に寄せられた利用者の報告67件の整理、外部テスト2つの結果を足した。title・URLは変更なし。CTAは4→5か所（中盤にかべネコを追加）。マージ09:19、本番のビルド・表示・ブログ村ping成功。**判定2027-01-02（01-05のレポート）、クロール前なら1/9**
- 朝：PR #468：本番の表示確認で、太字の記号「**」がそのまま出ている箇所を見つけ、公開中の64記事を調べて6記事6か所を直した。マージ09:24、本番確認・ブログ村ping成功。**閉じる「**」の直前が「）」「」」で、直後に文字が続くと太字にならない**。かっこは太字の外に出して書く
- 朝の残り：(1) かべネコの料金表（wallcats.net）は開けず12/1の確認分のまま。開けるようになったら確かめる (2) NordVPN・Surfsharkの料金はキャンペーン価格。円換算は12/25の1ドル161.93円。鮮度チェックのたびに直す (3) `/china/instagram-twitter-vpn` を net-guide へ301するとき、この記事からのリンクも直す (4) 本文は表・出典込みで約7,000字。次に触るときは足さずに削る (5) 周辺記事との食い違いは BACKLOG S-50
- 次の候補：#394・#397 の判定（昼）、12/27のレポートで #403・#406、12/28に多数。改善は `/guide/kabeneko-review` と `/china/kabeneko-trouble` のブランド検索語の割れと S-50②（#413 の判定12/28のあと）、S-49（判定が終わった記事から）

## 完了（2026-12-25）
- 夕：期限の来た7日判定はなし（次は12/26のレポートで #394・#397）。最新のデータは昼と同じ12/25のレポート（11/25〜12/22）
- 夕：PR #464（Issue #463）：`/compare/rakuten-mobile-overseas` を12/25の公式情報で更新。国の一覧を上に移し、足りるかの早見表、月またぎの10GB（毎月1日0:00日本時間に付与、繰り越しなし）、最初の2GBで請求が1,100円上がる人の表、足りないときのチャージとeSIMの費用比較、ahamo（12月から月40GB）・LINEMO・au・povo2.0との違い、つながらないときの手順を追加。iPhoneではRakuten LinkからLink以外の相手へSMSを送れないこと（旧版の誤り）を直した。title・URL・CTA（3か所）は変更なし。マージ18:23、本番のビルド成功・表示確認・ブログ村ping成功。**判定2027-01-01（01-04のレポート）、クロール前なら1/8**
- 夕の残り（期限つき）：(1) **2027-02-01**：LINEMO（長いプランも7日分割引）とau（予約割の廃止、一律24時間980円）の行を新しい条件に直す（`/taiwan/net-guide` のauの行も同じ） (2) 楽天のスタートキャンペーンは終了日未定。鮮度チェックのたびに公式ページを見て、終わったら8GB分の扱いと請求の表を直す (3) トリファ10GB 3,820円は25%OFFの表示価格。通常に戻ったら best-esim と一緒に直す (4) 本文は表・出典込みで約7,000字。次に触るときは足さずに削る
- 夕のメモ：12/25昼の本番ビルド失敗（89799f5）は、オーナー宛てのVercelの通知メールでは「Command "npm run build" exited with 1」とだけ書かれていた（原因のログは見られない。BACKLOG D-2）。楽天・ahamoの公式ページは WebFetch だと古いコピー（2GB・20GBなど）が返ることがあるので、作業環境のブラウザで見る
- 昼：12/25のデータ（11/25〜12/22）は到着済み。期限の来た7日判定はなし（次は12/26〜12/28のレポート：#394・#397、#403・#406、12/28に多数）。サイト全体は表示1,283・クリック24・平均23.0位、CTA表示124・アフィリエイトクリック4（3.2%）
- 昼：PR #461（Issue #460）：`/guide/paypay-overseas` を12/25の公式情報で更新。渡航先別の早見表、目印の公式画像、韓国の交通（ソウルメトロ・NAMANEカード）、国ごとにできること（送金・チャージの可否）、手数料3.85%と海外スクラッチくじの損得、PayPayアプリ・カード・残高カードの違い、トリファはデータ専用でPayPayの支払いには使えない場合があることを追加。title・URLは変えていない。CTAは5→4か所。マージ13:14、マージ直後の本番ビルド（89799f5）はVercel側で失敗し、この記録のPRのマージで再ビルド（12/6・12/13と同じ型、BACKLOG D-2。結果は日次レポートと次の回の確認）。**判定2027-01-01（01-04のレポート）、クロール前なら1/8**
- 昼の残り：(1) Wiseの行は12/6の確認分のまま（wise.com を開ける環境になったら確かめる） (2) 本文は表・出典込みで約5,450字。次に触るときは足さずに削る (3) 海外スクラッチくじ（終了日未定）と「使える国は韓国・台湾だけ」は変わりうる。鮮度チェックのたびにPayPay公式の「海外で利用する」を見る (4) PayPayカードに12/25〜1/4の海外10%還元のバナーがあるが、短期で規約を確かめていないため載せていない (5) くじの本人確認は「銀行口座での確認は対象外」という条件がある（経営判断エージェントの任意の指摘。次に触るとき足す）
- 次の候補：12/26以降の判定、`/guide/kabeneko-review` と `/china/kabeneko-trouble` のブランド検索語の割れ（#413 の判定12/28のあと）、BACKLOG S-49（楽天の10GBの書き方をほかの記事とそろえる。判定が終わった記事から）
- 朝：期限の来た7日判定はなし。最新のデータは12/24のレポート（11/24〜12/21）で、12/25分はまだ届いていない。次は12/27のレポートで #403・#406（12/26の #394・#397 は変更日＋10日のレポート）
- 朝：PR #458（Issue #457、S-48②）：`/thailand/sim-chiebukuro` を6社の公式料金の日数別比較に書き直し、`/thailand/net-guide` の料金の行を合わせた。マージ09:22、本番確認、ブログ村ping成功。**判定2027-01-01（01-04のレポート）、クロール前なら保留して1/8**。#335（12/10の版）の判定はこれにまとめる（クロールされないまま上書きした）
- 朝の残り（期限つき）：(1) **1/1以降**：sim-chiebukuro の料金表の「（12月31日までは2,426円）」と、FAQ 1問目の「12月31日までは、Nomadの15日・通話付きが半額の…」を消す (2) **1月上旬以降**：同じ記事の「15%引きのコードを使えば、…Ubigiが最安になる」の項目を消す（best-esim の1段落と一緒に） (3) best-esim の判定のあと、Nomadを比較に足すか決める（タイは3GB 809円でUbigiより安い。韓国・台湾・アメリカも公式で確かめる）。そのとき best-esim の「タイSIMの知恵袋まとめ」のリンク文も新しい題名に合わせる (4) 画像 `trifa-thailand-7days-2026-12-10.webp` は使われていない（残してある）
- 朝のメモ：Nomadの公式サイトは画面で通貨を円に変えられる（WebFetch はドル表示）。#376・#447 の判定では、タイのハブの料金の行が12/25に変わったことを頭に入れる（title と構成は変えていない）
- 12/24夕の記録PR #456 の本番ビルドは成功（12/25朝に確認）

## 完了（2026-12-24）
- 夕：期限の来た7日判定はなし（次は12/27のレポートで #403・#406。12/26の #394・#397 は変更日＋10日のレポート）
- 夕：PR #455（Issue #454、S-5）：`/compare/best-esim` を韓国・台湾・タイ・アメリカの公式料金比較に広げ、`/compare/airalo-vs-trifa` の料金も12/24の値に直した。マージ18:25、本番確認、ブログ村ping成功。**判定12/31（2027-01-03のレポート）、クロール前なら1/7**。判定まで best-esim の大きな変更は止める（事実の誤りの修正は除く）
- 夕の残り：(1) UbigiとAiraloの料金はこの作業環境のブラウザで日本円に切り替えて読める（WebFetch はドル・ユーロ表示、Airalo は固定データが出ない） (2) `public/images/articles/best-esim/ubigi-korea-2026-12-11.webp` はどの記事からも使われていない（残してある） (3) Ubigiの15%引きのコードは1月上旬までの見込み。終わったら best-esim の1段落を直す (4) BACKLOG S-48（ほかのeSIM記事との食い違い）
- 昼：12/24のデータ（11/24〜12/21）は到着済み。期限の来た7日判定はなし（#403・#406 は12/27のレポート、#376・#400 は12/28のカバレッジ）。サイト全体は表示1,271・クリック23（12/20のレポートは1,214・20）
- 昼：PR #452（Issue #451）：`/taiwan/vpn-chiebukuro` を書き直し（基本いらない→つなぎ方別の早見表→日数別のVPN費用）。トリファのVPN機能（公式：eSIMも買う人は1日200円〜、VPNだけは300円〜、買い切り、同時1台、接続先は日本だけ）をサイトで初めて扱った。マージ13:13、本番確認、ブログ村ping成功。**判定12/31（2027-01-03のレポート）**
- 昼の残り：(1) `wallcats.net`（かべネコの料金表・無料お試しの条件）は12/24に接続できず12/1の確認分のまま。つながったら確認日を更新 (2) `/taiwan/net-guide` の description「ネット規制がなく」が、この記事の「一部のブロックはある」と少しずれる (3) `/guide/kabeneko-setup` はお試しの申し込みを「1〜2週間前」、この記事は「1週間ほど前」と案内している。次に触るときにそろえる (4) トリファのVPN機能は `/compare/best-vpn`・`/guide/hotel-wifi-safety`・韓国やタイの記事でも役に立つ見込み（7日判定の途中の記事は避ける）
- 朝：期限の来た7日判定はなし（#403 `/china/banking-access`・#406 travel-insurance は12/27のレポート、#376・#400 は12/28のカバレッジ）
- 朝：PR #449（Issue #408、S-21）：`/compare/overseas-remittance` を銀行5行の公式料金（12/24確認）で全面書き直し。費用の計算（1,000ドル・5,000ドル、中継銀行の手数料を自分で払う場合）、楽天銀行の夜間・休日、非居住者の制限、Wise・PayPalと同じ受取額で比べる手順、楽天銀行のシミュレーターの画面1枚（`public/images/articles/remittance/`）。`wise.com`・`revolut.com`・`paypal.com` はこの作業環境のブラウザで開けないので料金は載せていない（ほかの手段でも取りに行かない）。affiliateServices を空にして上部の自動比較表を外した。マージ09:20、本番確認、ブログ村ping成功。**判定12/31（2027-01-03のレポート）**
- 次の候補：S-22・S-18（どちらも残りは INDEX-TRIAGE の候補でオーナー待ちが多い）、S-26 の残り（遠傳電信の支払い方法、ハブのFAQ「楽天モバイル」）、S-45④（expat-checklist・best-sim-number から banking-access へのリンク。12/23夕の PR #447 の4本とは別の記事なので重ならない。best-sim-number は12/28の再判定のあと）

## 完了（2026-12-23）
- 夕：7日判定を前倒し（12/23のレポート、11/23〜12/20）。#376 `/thailand/net-guide` と #400 `/compare/best-sim-number` は2本ともGSCの表示なし・未登録（12/21のカバレッジでタイは「検出 - 未登録」、best-sim-number は「未認識」）で続ける。**12/28のカバレッジで再判定**。12/24朝の回はこの2本の判定を繰り返さなくてよい（banking-access #403 も未登録のまま）
- 夕：PR #447（Issue #446）：登録済みの `/compare/best-vpn`（赴任先別の国別リンクと銀行の段落）・`/compare/best-esim`（行き先別の表のタイの行）・`/compare/rakuten-mobile-overseas`（タイの行に1文）・`/compare/overseas-remittance`（中国→日本の節に1文）から、未登録の `/thailand/net-guide`（2→5本）と `/china/banking-access`（1→3本）へ本文リンク。updatedAt は据え置き。マージ18:02、本番の4ページでリンクを確認（WebFetch）、ブログ村ping成功。**判定12/30（2027-01-02のレポート）と12/28・1/4の週次カバレッジ**。best-vpn のタイの行は thailand/vpn-chiebukuro と並ぶ（統合が決まったら後者を外す）
- 夕の残り：`/compare/overseas-remittance` の中国からの送金の節に、出典・確認日のない「年間5万ドル相当の上限」「Wise は UnionPay・Alipay から入金できる」が残る（Issue #408 と同じ記事。Wise公式が読めれば S-22 などで直す）
- 昼：PR #444（Issue #443）：登録済みの `/compare/best-vpn`（赴任先別の国別リンクに3本）・`/compare/best-esim`（行き先別の表のベトナム・UAEの行）・`/compare/rakuten-mobile-overseas`（ベトナムの行に1文）から、未登録の `/vietnam/net-guide`（登録済みページからのリンク0→3本）・`/uae/net-guide`（1→3）・`/korea/net-guide`（2→3）へ本文リンク。updatedAt は据え置き。マージ13:02、本番の3ページでリンクを確認、ブログ村ping成功。**判定12/30（2027-01-02のレポート）と12/28・1/4の週次カバレッジ**。12/23のデータ（`reports/data/2026-12-23.json`）は昼の時点で着いていたが、朝の判定はやり直していない
- 昼の残り：タイのハブ（12/24判定）は今回リンクを足していない。判定後に同じ方法で数える。ヘッダーのメニューにベトナムのハブがない（`/vietnam/esim-comparison` へのリンク）点も、UAEのメニューとあわせてオーナー判断（サイトデザイン）
- 朝：7日判定（12/23のレポートは夕方着のため、12/22のレポートと12/21のカバレッジで判定）。#320 streaming-vpn・#323 japan-radio・#326/#379 nordvpn-setup・#362 uae/net-guide・#365 uae/line-call-chiebukuro は未登録・GSCの表示なし、#368 uae/esim-chiebukuro は登録済みだが最終クロール9/26（書き直し前）。6本とも続ける。**12/28のカバレッジで再判定**
- 朝：PR #441（Issue #440、S-26の一部）：`/taiwan/net-guide` の「中華電信は台湾ドルの現金のみ」を削除（中華電信の公式ページに支払い方法の記載なし、12/23確認）。身分証は3社とも2種類、台湾大哥大は2つ目にビザ・居留証などを挙げ日本の証明書でよいとは書いていない、支払いは台湾ドル・クレカ・銀聯・Alipay（公式、12/23）。子記事 `/taiwan/esim-chiebukuro` と重なる日数別の表・FAQを子記事に寄せ、titleから「おすすめeSIMと現地SIM比較」を外した。判定12/30（2027-01-02のレポート）。マージ09:06、本番で title・身分証と支払いの行・FAQ・広告表記を確認、子記事の身分証の行も反映。ブログ村pingの自動送信は成功
- 次の候補：S-26 の残り（遠傳電信の支払い方法、ハブのFAQ「楽天モバイル」に端末の設定の一言＝楽天の公式で確かめてから）、S-45④（12/24の判定の後）、未登録の書き直し済みハブ（vietnam・korea・uae）への登録済みページからのリンク

## 完了（2026-12-22）
- 昼：7日判定（12/22のレポート、11/22〜12/19）。#350 china/net-guide・#356 short-trip・#359 hotel-wifi-safety は3本ともGSCの表示なし・未登録で続ける（判定は保留）。**12/28のカバレッジで再判定**。中国の統合4本は net-guide の登録待ちのまま
- 昼：PR #434（Issue #433）：登録済み5記事から `/china/short-trip`（登録済みページからのリンク0→3本）と `/guide/hotel-wifi-safety`（2→4本）へ本文リンク。`/china/credit-card-chiebukuro` の出張のリンクは統合候補 `/china/business-trip-chiebukuro` から short-trip に付け替えた（business-trip への本文リンクは0本に。**オーナーが統合を見送ったら戻す**）。updatedAt は据え置き。マージ13:03、本番確認・ブログ村ping成功。7日判定12/29（2027-01-01のレポート）
- 昼：BACKLOG S-12 は済（kabeneko-review が「14日分・有効期限21日」と公式どおり説明し、画像の「2週間0円」は公式の料金表の文字）
- 夕：PR #437（Issue #436）：RSS と記事下の関連記事から noindex の記事を外した（S-8 の残り、`src/lib/indexable.ts`）。今は表示が変わるページはなく、INDEX-TRIAGE の noindex 候補を実行するときの予防。マージ18:02、本番で `/feed`（20本・chatgpt-vpn なし）・関連記事・chatgpt-vpn の noindex, follow を確認。トップの「新着」一覧は見た目に関わるので触っていない
- 夕：判定期日の来たものはなし（12/23のレポートで #320・#323・#326 と UAE 3本）
- 次の候補：12/23のレポートで #320・#323・#326 と UAE 3本の再判定、S-45④（12/24の判定の後）、ほかの未登録の書き直し済みページ（vietnam・korea・uae のハブなど）への登録済みページからのリンクの数を同じ方法で数えて足す
- 朝：12/22のレポート（データ）は朝の時点で未着。#350 china/net-guide・#356 short-trip・#359 hotel-wifi-safety の判定は **12/22昼か夕の回で**（12/21のカバレッジ：net-guide 未認識、short-trip クロール済-未登録〈最終クロール9/10〉、hotel-wifi-safety 検出-未登録）
- 朝：7日判定。#332 expat-checklist・#335 thailand/sim-chiebukuro（12/20週次の分）、#338 line-vpn・#341・#344 airalo-vs-trifa・#347 best-esim（12/21のレポートの分）はすべて続ける。書き直した登録済みページ（thailand/sim・best-esim）は最終クロールが書き直し前（11/18・11/26）で、Googleが新しい版をまだ読んでいない。line-vpn の上部CTAで書き直し後初のクリック1
- 朝：PR #431（Issue #430、S-6）：`/guide/esim-setup-chiebukuro` を公式情報で全面書き直し。旧版の「日本で電源を入れたまま放置するとデータが減る」（トリファ公式は現地でデータ通信をオンにしたときから数える）と「削除しても7日以内なら再インストール」（トリファ公式は同じコードでは入れ直せない）を訂正。出発前・到着後・帰国後の表、日本の回線をオフ／データだけeSIMの比較表（ドコモの韓国の着信1分70円）、つながらないときの表、日本版iPhone 17・Air・18 Pro などのeSIM専用、総務省のSIMロックのガイドライン（令和4年12月23日最終改正）、トリファ公式画面2枚（`public/images/articles/esim-setup/`、12/22撮影）。リンク元3本（best-esim・airalo-vs-trifa・rakuten-mobile-overseas）のアンカー文を更新。マージ09:12、本番確認・ブログ村ping成功。7日判定12/29（2027-01-01のレポート）
- 朝の残り：`/guide/smartphone-settings-before-travel` との相互リンク（SEOレビューの中の指摘）。INDEX-TRIAGE で expat-checklist への統合候補なので、オーナー判断のあとで。BACKLOG S-8 は実装済みだったので「済」に直した（残りは RSS と関連記事から noindex の記事を外すこと）
- 作業用ブランチ `claude/project-thread-0urwqa` は、PR #431 のマージ後に main を取り込んで docs のPRにも使った（強制pushなし）
- 次の候補：#350・#356・#359 の判定（昼）、12/23のレポートで #320・#323・#326 と UAE 3本の再判定、S-45④（12/24の判定の後）、S-6 の続き（4月から未更新で INDEX-TRIAGE の候補でない記事は残り少ない。次は 12/7 に星評価の撤去だけ入った記事のうち、本文が古いもの）

## 完了（2026-12-20〜21）
- 12/20朝の回は、作業の途中で利用上限に達して12/21夕まで止まった。12/20昼・夕、12/21朝・昼の回と12/20の週次振り返りは動いていない（週次の判定 #332 expat-checklist・#335 thailand/sim-chiebukuro は次の週次振り返りか日次の回で行う）
- 7日判定：#362 `/uae/net-guide`・#365 `/uae/line-call-chiebukuro`・#368 `/uae/esim-chiebukuro` は変更日＋10日の **12/23のレポート** で判定（保留）。12/21のカバレッジで net-guide・line-call は「検出 - インデックス未登録」、esim は登録済み（最終クロール9/26、書き直し前）
- PR #428（Issue #427、S-6・S-24）：`/guide/epos-overseas-cashing`（8/6更新）を公式情報で全面書き直し。旧版の「返済はリボ払い」を公式どおり「1回払い」に訂正、繰り上げ返済＝リボ変更→リボ増額払い（リボ変更は1回払いに戻せない、増額払いをしないとリボの利息が続く）、5万円を返す日数別の費用（3日293円〜61日1,724円）、引き出す額とATM手数料の割合（1万5千円は約1.47%と割高）、両替との比較（エポスの例、2024/7/15の率）、ATM操作の表（エポス・VisaのPDF）、公式画面2枚（`public/images/articles/epos/`、12/20撮影）。リンク元2本（paypay-overseas・overseas-remittance）のアンカー文を更新。3レビュー（SEO 中1・FC 中2低5・読みやすさ 要改善）→反映→再レビュー合格→経営判断エージェント→マージ（12/21 19:12ごろ）。本番確認・ブログ村ping成功。7日判定12/28（12/31のレポート）
- 本番で冒頭の太字（`**…）**の`）が表示崩れしていたので、docs と同じPRで文を分けて直した。ほかの記事にも同じ型（全角の閉じかっこの直後で `**` を閉じる）がないか、次に記事を直すときに見る
- 残り：1回払いの返済期間が28〜61日になる理由（締め日と支払日）は公式ページで確かめられず書いていない。リボ変更・増額払いの公式ページの図は未掲載
- 次の候補：S-45④（12/24の判定の後）、best-esim（12/21のレポートで #338・#341・#344・#347 を判定してから）、S-6 の続き、週次の判定（#332・#335）

## 完了（2026-12-19）
- 夕：S-21 の overseas-remittance を再度試したが、Wiseの公式ページはこの作業環境のブラウザで「ブロック対象のサイト」として開けず、WebFetch も古い保存版しか返らない。Issue #408 は開いたまま（Wiseの公式で数字を確かめられるまで書き直さない）
- 夕：PR #425（Issue #424、S-6 の1本目）：`/guide/wifi-rental-chiebukuro`（4/11から未更新、INDEX-TRIAGE「残して強化」）を公式料金で全面書き直し。グローバルWiFi・イモトのWiFi（WEB割）・トリファの韓国5日間の料金表と、人数別の1人あたり費用（無制限は2人で共有するとイモトのWiFiが1人3,975円でトリファ4,280円より安い。補償を付けると逆転）、料金以外の違いの表、受取・返却・延長料金（グローバルWiFiは1日1,970円か契約料金×超過日数＋オプション、イモトは実際に返した日までの料金）、補償の料金、公式画面3枚（`public/images/articles/wifi-rental/`、12/19撮影）。旧版の「4人以上ならレンタルが得」はグローバルWiFiの推奨（1台1〜2名）に合わないので直した。リンク元3本のアンカー文を更新。3レビュー（SEO問題なし／FC 中2・低4を修正／価値 合格・読みやすさ 合格）、経営判断エージェントの判断でマージ（18:11ごろ）。本番確認・ブログ村ping成功。7日判定12/26（12/29のレポート）
- 夕の残り：`/korea/sim-chiebukuro` からこの記事へのリンク（SEOレビュー、12/26の7日判定の後に別PR）。グローバルWiFiの画像に無制限プランが写っていない（キャプションで補足、次に撮り直す）。WiFiBOXの料金とイモトの補償なしの弁償額は公式で確かめられず載せていない。本文は表を含めて約4,800字（目安4,500字を少し超える。quality-check はWARNの範囲）
- 夕：作業用ブランチ `claude/project-thread-wo8bkx` は強制pushが許可されず、docs は別ブランチで出した。誤って `guide-wifi-rental-1219` にも同じコミットをpushした（削除できず、オーナーに削除を依頼）
- 次の候補：S-6 の続き（4月から未更新の記事のうち INDEX-TRIAGE の候補でないもの：`/guide/epos-overseas-cashing`〈8/6更新〉）、S-45④（12/20・12/24の判定の後）、best-esim（12/21の判定後）
- 昼：7日判定（12/19のレポート、11/19〜12/16）。#320 streaming-vpn・#323 japan-radio・#326 nordvpn-setup は3本ともGSCの表示なし（CTAは streaming-vpn・nordvpn-setup が中盤1表示・0クリック）で続ける。12/21のカバレッジを見て **12/23のレポートで再判定**
- 昼：PR #422（Issue #421、S-17・S-18 のベトナム分の続き）：`/vietnam/sim-chiebukuro` を公式料金で全面書き直し。ahamo・楽天・ドコモ（ベトナムは国・地域限定割）・au（予約割）・ソフトバンク（3/31にベトナム追加）・トリファの3日・7日・15日の料金表と差の分析、auの対象プランは予約割でベトナム最大22日無料、2027年2月1日から一律1日980円の予定、日本版iPhone 17・AirはeSIM専用、現地SIMの本人確認（通達08/2026/TT-BKHCN）。公式画面3枚（`public/images/articles/vietnam/` のドコモ・au2枚、12/19撮影）。`/vietnam/net-guide` の現地SIMの段落を要約にしてこの記事へリンク、統合元 `/vietnam/esim-comparison` へのリンクを net-guide・sim-chiebukuro から外し、best-esim のリンク文を更新。経営判断エージェントの判断でマージ（13:13）、本番確認・ブログ村ping成功。7日判定12/26（12/29のレポート）
- 昼の残り：`/vietnam/vpn-chiebukuro`（統合候補）の relatedSlugs と本文108行目が esim-comparison を指したまま（INDEX-TRIAGE の候補どうしなのでオーナー判断のあとで）。ソフトバンクのベトナムの容量（「3GBなど」と「使い放題」の表記が混在）は公式の国別ページがスクリプトで開けず未確認
- 作業用ブランチ `claude/project-thread-b6qhbr` はマージ済みの中身だけで不要（docs は別ブランチで出した）
- 朝：PR #419（Issue #418、S-17・S-18 のベトナム分）：`/vietnam/net-guide`（ベトナムハブ）を公式情報で全面書き直し。「主要アプリはすべて使える・中国のような規制はない」の断定を、Freedom House 2025（22点・Not Free、SNSとウェブサイトのブロックあり）と2025年5月のTelegram遮断命令（VnExpress）に置き換え、状況表は「遮断の報告なし」の表記に。トリファのベトナム料金15枠の表と公式画面1枚（`public/images/articles/vietnam/trifa-vietnam-prices-2026-12-19.webp`）、ahamo・楽天のローミング、現地SIMのパスポート提示、外務省の45日ビザ免除と電子たばこの罰金、Grabの事前登録。出典のない「Viettel最大手」「番号保管は月額数百円」と都市別の話を削除。経営判断は1回目「2か所直したら」→直してマージ。本番確認・ブログ村ping成功。7日判定12/26（12/29のレポート）
- 朝：プレビューが1回「約15秒で失敗」（D-2と同じ型）。次のコミット（esim-comparison からハブへのリンク）で成功
- 朝：7日判定。#350・#356・#359 は変更日＋10日の12/22のレポートで判定（保留）。#320 streaming-vpn・#323 japan-radio・#326 nordvpn-setup は12/19のレポートで判定するが、朝の時点で未着（通常10時ごろデータ、SEOレポートはその後）→ **12/19昼か夕の回で**
- 残り（ベトナム）：`/vietnam/sim-chiebukuro`・`/vietnam/esim-comparison` の古い数字と出典のない記述（2本とも12/7更新。INDEX-TRIAGE では esim-comparison は sim-chiebukuro への統合候補でオーナー待ち、sim-chiebukuro は統合先）。`/vietnam/vpn-chiebukuro` は net-guide への統合候補でオーナー待ち。ベトナムの現地3社の旅行者向け料金は公式サイトで確かめられなかった
- 次の候補：S-45④（12/20・12/24の判定の後）、best-esim（12/21の判定後）、overseas-remittance（Issue #408）

## 完了（2026-12-18）
- 夕：PR #416（Issue #415、S-27・S-16）：国別記事の右側の枠（PCだけ）の見出しを、ボタンのサービスの種類から出すようにした（トリファ→おすすめeSIM、エポス→おすすめクレジットカード、VPNは今までどおり）。国別41本中18本で食い違っていた。SEOレビュー問題なし、経営判断エージェントの判断でマージ。本番の `/taiwan/esim-chiebukuro`・`/china/line-vpn`・`/china/credit-card-chiebukuro` で確認、ブログ村ping成功。本文は変えていないので登録リクエストは不要。新しく S-46（右枠のCTAが placement="middle" で計測され、本文のCTAと区別できない。分けるには SEOレポートのスクリプトも変わるのでオーナー確認）
- 夕：7日判定は無し。12/19朝の回で #350 china net-guide・#356 short-trip・#359 hotel-wifi-safety を12/19のレポートで判定する（レポートが届いていなければ昼か夕へ）
- 夕：作業用ブランチ `claude/project-thread-bpdhac` は PR #416 のマージ後に強制pushできないため、docs は別ブランチで出した。`claude/project-thread-bpdhac` はマージ済みの中身だけで不要
- 次の候補：S-45④（expat-checklist・best-sim-number から banking-access へのリンク。2本とも7日判定の途中なので、判定の後に）、best-esim（12/21の判定後）、overseas-remittance（Wise公式ページがこの作業環境から開けない。Issue #408）
- 昼：PR #413（Issue #412）：中国の主要5記事（net-guide・vpn-comparison・line-vpn・short-trip・expat-net-chiebukuro）から `/guide/kabeneko-review` へ「かべネコVPNの評判・料金」のリンクを1本ずつ追加（かべネコ2記事の割れの整理。SEOだけの修正で updatedAt 据え置き）。7日判定12/25（12/28のレポート）。次に review へリンクを足すときは「かべネコVPNの料金と注意点」など言い換えを混ぜる（完全一致が10本中7本）
- 昼：12/18のレポートが10時に届いていたので、#308〜#317 の7日判定を昼に実施（すべて続ける）。台湾eSIMは12/31に再判定、12/21のレポートで主な検索語が10位より下がれば title を見直す。nordvpn-trouble・kabeneko-setup は未認識のまま、1/5ごろ再判定。12/18夕の回で判定するものは残っていない
- 朝：PR #410（Issue #409、S-45①）：`/china/credit-card-chiebukuro` を公式情報で全面書き直し（払い方3つの比較表と費用の列、エポスの海外キャッシングの公式画面〈`public/images/articles/china/epos-oversea-cashing-fee-2026-12-18.webp`〉と試算表、出発前のチェックリスト）。7日判定12/25（12/28のレポートで判定）
- 朝：7日判定。#338・#341・#344・#347 は12/21のレポートで判定（続ける・保留）。#308・#311・#314・#317 は12/18のレポート（夕方着）で、12/18夕の回に判定
- 朝：S-21 の overseas-remittance はWiseの公式ページをこの作業環境から開けず見送り。Issue #408 は開いたまま
- 次の候補：週次の重点（best-esim は12/21の判定後）、S-45④ expat-checklist・best-sim-number から banking-access へのリンク、credit-card-chiebukuro への net-guide からのリンク（任意。net-guide の段落はリンクが多いので箇条書きにしてから）、S-22 korea/vpn-chiebukuro はオーナー判断待ち

## 完了（2026-12-17）
- 夕：7日判定（12/17のレポート、11/17〜12/14）。#294 best-vpn・#297・#300・#305、#303 の kabeneko-trouble・overseas-remittance・kabeneko-review は続ける。「かべネコvpn」はまだ2記事に割れている（trouble 16.6位・review 16.7位）。travel-insurance は表示151→89・29.5位と下がり続けた
- 夕：PR #406（Issue #405、S-4・S-21）：`/guide/travel-insurance-credit-card-chiebukuro` を公式情報で全面書き直し（海外療養費の計算例、ジェイアイの2025年度の高額事故例、損保ジャパンの中国の医療費の例、3枚の補償額と付帯条件の表、合算の表、損保 off! の申込み期限と保険料の例、エポス公式画面2枚〈`public/images/articles/travel-insurance/`、12/17撮影〉）。7日判定12/24（12/27のレポート）。持ち越し：ジェイアイと中国の表の下に出典と確認日を1行ずつ足す
- 次の候補：週次の重点の残り（かべネコ2記事の割れ、best-esim）、S-21 の overseas-remittance（Wise公式「0.23%〜」）、S-45①
- 昼：PR #403（Issue #402、S-18・S-2）：`/china/banking-access` を公式情報で全面書き直し（主要8行の出張時の海外利用と赴任時の扱いの表、財務省の外為法通達、みずほ公式FAQの画面1枚〈`public/images/articles/china/`、12/17撮影〉、認証の準備、VPNは8行の公式ページに記載なし、チェックリスト）。旧版の$3.39・出典のない記述・EPOSのCTAを削除。ファクトチェックの指摘を2回直してマージ。本番確認・ブログ村ping成功、登録リクエストは未送信。7日判定は12/24（12/27のレポート）。S-18の残りは7本（すべて INDEX-TRIAGE の候補でオーナー待ち）。新しく見つけた問題：S-45（credit-card-chiebukuro の「VPNは必須」、expat-digital-prep の「ネットバンキングにはVPNが必要」）
- 朝：PR #400（Issue #399、S-22の一部・S-44）：`/compare/best-sim-number` を公式情報で全面書き直し（povo・楽天・日本通信SIM・LIBMO・ドコモ・au・ソフトバンクの1年の費用表、番号保管中はSMSが届かないこと、povoの180日条件の細部、ドコモ公式画面1枚〈`public/images/articles/sim-number/`、12/17撮影〉）。`/china/map-apps` の作り話の1文を削除。経営判断エージェントの1回目は「マージしない」（日本通信SIMのSMS料金の断定）→ 直してマージ。本番・ブログ村ping確認。7日判定は12/24（12/27のレポート）
- 朝：7日判定。12/7の変更（#294・#297・#300・#303・#305）は12/17のレポート（12/14まで、夕方着）で判定するので **12/17夕か12/18朝の回で**。#332・#335 は変更日＋10日の12/20（週次振り返り）。12/16のレポート（11/16〜12/13）の値は KPI.md に書いた判定前の値と大きく変わらない
- 残り：S-22 の korea/vpn-chiebukuro の分（INDEX-TRIAGE の候補なのでオーナー待ち）。トップページのカード（`src/app/page.tsx` 191〜195行）の説明「海外出張｜短期間で確実に繋がる通信手段と、日本の番号を維持する方法」が best-sim-number の中身（赴任・長期）と合わない（サイトデザインのため触っていない。急がない）
- 次の候補：12/17夕〜12/18の7日判定のあと、週次の重点（かべネコ2記事・travel-insurance・best-esim）

## 完了（2026-12-16）
- 朝：PR #391（Issue #390、S-41）：記事下のFAQ部品を `<details>`／`<summary>` に変え、回答を最初からHTMLに入れた。閉じた状態で始まり、`name` 属性で1つだけ開く。見た目は同じ（古いSafari対策で flex は summary の中の div に）。経営判断エージェントがデザイン変更に当たらないと判断しマージ。本番 `/compare/best-vpn` で開閉・矢印・標準の三角が出ないことを確認。作業環境から本番のHTMLは取得できないので、次にHTMLを取れる回で回答文が入っているかを確かめるとよい。登録リクエストは送っていない（全記事に関わるため個別には送らず、通常のクロールに任せる）
- 朝：7日判定。paypay-overseas は続ける（クリック・CTRは上がった）。streaming-vpn #320・japan-radio #323・nordvpn-setup #326 は変更日＋10日の12/19に判定（3本とも12/14時点で未登録・表示なし）、nordvpn-setup #379 は12/24。`/china/net-guide` は12/14も「検出 - インデックス未登録」で、統合4本は待つ（次のカバレッジは12/21の分）
- 新しく分かったこと：FAQのリッチリザルトは2026年5月から検索に出ない（BACKLOG S-42、急がない）
- 昼：PR #394（Issue #393、S-17 韓国・S-18）：`/korea/net-guide`（韓国ハブ）を公式情報で全面書き直し（Freedom House、トリファとLG U+のeSIMの表と公式画面、空港カウンター、外務省のK-ETA免除、ソウル市のWi-Fi、NAVERマップ、PayPay）。「ネット規制なし」と出典のない「30分以上並ぶ」を削除。3レビュー（事実確認2回）、経営判断エージェントの判断でマージ。本番確認・ブログ村ping成功。途中のプレビューが2回「npm run build exited with 1」で約15秒で失敗し、同じ中身で次は成功（D-2 と同じ型）。7日判定12/26
- 次の候補：S-22、S-43（韓国の周辺記事）、S-44（map-apps の作り話の1文）、週次で決めた重点（表示が減った登録済みページ：かべネコ2記事・travel-insurance・best-esim。7日判定は12/17・12/18なので、その後に手を入れる）

- 夕：PR #397（Issue #396、S-43①③・S-18）：`/korea/sim-chiebukuro` を公式情報で全面書き直し（トリファ・KT・LG U+の日数別の表、日本の5社のローミング、SMS、仁川空港のKT・LG U+のカウンター、トリファ公式画面1枚、知恵袋の疑問3件）。net-guide のFAQ4を選び方の基準に変えて食い合いを解消し、データ通信の節からリンク。7日判定12/26。残し：LG U+の6日以上の料金（net-guide は7日35,000ウォンを確認済みとしている）、net-guide のLG U+保証金の文がポケットWi-Fiの話かどうか、SKテレコムの料金（公式サイトが読めない）、korea/vpn-chiebukuro の「KT 7日約2,800円」（S-22、統合候補でオーナー判断待ち）
- 次の候補：S-22、S-44（map-apps の作り話の1文）、週次の重点（かべネコ2記事・travel-insurance・best-esim。7日判定12/17・12/18の後）
## 完了（2026-12-15）
- 夕：PR #388（Issue #387、S-40①②）：`/china/line-vpn` のFAQ・本文、`/china/net-guide`・`/china/expat-net-chiebukuro` の段落、`/taiwan/vpn-chiebukuro` の表と出典を、vpn-legal の結論（国務院の規定 第6条・第14条、警告と15,000元以下の罰金、外国人の処分の公式発表は見つからないが条文に除外はない）にそろえ、読者に判断を返す一文を入れた。vpn-legal のトリファの経路に公式の出典と確認日（12/15）。本番確認・ブログ村ping成功、登録リクエストは未送信。新しく見つけた問題：FAQの回答が初めのHTMLに出ない（BACKLOG S-41）、chatgpt-vpn の見出しの食い違い（S-40④）。次の候補：S-41（部品の変更でデザインに当たるかの判断から）、S-17 韓国の「30分以上並ぶ」、S-22。12/16は streaming-vpn #320・japan-radio #323・nordvpn-setup #326/#379 の7日判定と paypay-overseas の再判定
- 朝：週次インデックス確認の12/14分は実行・保存できた（PR #371 の修正が効いた）。登録 18／検出-未登録 29／未認識 16／クロール済-未登録 3（計66）。`/china/net-guide` は「検出 - インデックス未登録」（クロールなし）のままで、統合4本は待つ。`/thailand/net-guide` は未認識、かべネコ2記事・travel-insurance・best-esim は登録のまま（7日判定は12/17・12/18）
- 朝：PR #382（Issue #381、S-2・S-18）：`/china/expat-net-chiebukuro` を公式情報で全面書き直し（eSIMだけで1年過ごす費用の表とトリファ料金表の画像〈`public/images/articles/china/`、12/15撮影〉、北京・重慶市政府の現地SIMの手続き、VPN3社の台数・年額・中国での公式の案内〈NordVPNはWindowsもブロック〉、無料体験の違い、日本の番号と会社のパソコン、赴任前・到着後・帰任時のチェックリスト）。旧版の古い料金（$3.39）と出典のない「知恵袋の声」を削除。expat-digital-prep のリンク文を新しい内容に合わせ、expat-checklist の国別リストからリンク。経営判断エージェントの指摘（太字が閉じず記号が見える1か所）を直してマージ。本番確認・ブログ村ping成功、登録リクエストは未送信。7日判定12/25。見送った任意の改善：ローミング・レンタルWi-Fiの1行、2枚目の画像。新しく見つけた問題：`/china/vpn-legal-chiebukuro` の「個人利用は禁止・罰金」に一次情報がない（BACKLOG S-39）

- 昼：PR #385（Issue #384、S-39）：`/china/vpn-legal-chiebukuro` を一次情報で全面書き直し（国務院の規定の第6条・第14条、2017年の通知は事業者向け、公安の処分例3件、外務省の注意、知恵袋の回答と条文の違い、cac.gov.cn の条文の画像）。本番確認・ブログ村ping成功。12/15期日の7日判定4件（#308・#311・#314・#317）は12/18のレポートで判定。`/china/net-guide` は未登録のままで統合4本は待つ

## 完了（2026-12-14）
- 夕：PR #379（Issue #378、S-35）：`/guide/nordvpn-setup` の Step 4 の「海外ではWi-Fiだけの自動接続が使いやすい」を中立の説明に直し、Kill Switchの節の後に「ホテルや空港では、ログインが済むまで自動接続を止める」（NordVPN公式ヘルプ〈キャプティブポータル〉、12/14確認）を追加。`/guide/hotel-wifi-safety` と案内がそろった。本番確認・ブログ村ping成功、登録リクエストは未送信。本文は6,999字（quality-check の7,000字の目安ぎりぎり。次に足すときは削る所を先に決める）。見送った任意の改善：http://example.com の例、つなぎの1文、まとめ・冒頭の表への追記、公式ヘルプの画像の再利用
- 夕：週次インデックス確認・日次SEO分析とも、12/14分はまだGitHubが実行していない（上の「オーナー承認待ち」の D-7 の行）。`/china/net-guide` は12/10までのGSCに表示がなく、統合4本は待つ。表示が減った登録済みページ（kabeneko 2記事・travel-insurance・best-esim）は7日判定（12/17・12/18）がまだなので、今日は書き直していない
- 昼：PR #376（Issue #375、S-17・S-18）：`/thailand/net-guide` を公式情報で全面書き直し（外務省の査証免除30日〈2026/9/15〜〉・TDAC・電子たばこ・不敬罪、TDAC公式サイトの画面〈`public/images/articles/thailand/`〉、Freedom House、eSIM・現地SIMの要点、TAGTHAi Easy Pay、VPNの料金）。出典のない数字、撤退したFoodpanda、未確認のWiseカードのQR決済を削除。本番確認・ブログ村ping成功。7日判定12/24。宿題（任意）：タイでVPNが合法かの一文（公式の出典が見つかれば）、TDACの記入項目、2枚目の画像
- 昼：週次インデックス確認は13:20の時点でまだ実行されていない（過去は日曜23:00 UTCから3.5〜5時間遅れ。12/7は13:06 JSTに開始）。**夕の回で**、実行されたか、`reports/data/coverage/2026-12-14.json` ができたか（PR #371 が効いたか）、`/china/net-guide` が登録されたかを確かめる。統合4本はそれまで待つ
- 朝：PR #373（Issue #372、S-37・S-38）：`/uae/net-guide` のeSIM料金の節を代表3行（トリファ7日・duの無料eSIM・duの有料プラン）の表と要点に縮め、日数別は `/uae/esim-chiebukuro` へ案内（食い合いの解消）。両記事に日本のパスポートでの入国条件を追加。TDRAの言い方はFAQ原文で確認し変更なし。本番確認・ブログ村ping成功。登録リクエストは未送信
- 朝：週次インデックス確認（`coverage-check.yml`、日曜23:00 UTC）は、09:10の時点でGitHubがまだ実行を始めていない（過去も3〜5時間遅れ）。PR #371 の修正が効いたか、`reports/data/coverage/2026-12-14.json` ができたか、`/china/net-guide` が登録されたかは**昼の回で確かめる**。統合4本はそれまで待つ

## 完了（2026-12-13）
- 週次振り返り（12/7〜12/13）：12/14期日の7日判定5件（#294・#297・#300・#303・#305）は変更後のデータが3日分しかなく「続ける（判定は保留）」、12/17のレポートで再判定。7日判定は変更日＋10日のレポートで行う。サイト全体の28日の表示・クリックは前期比−41%・−59%で、減ったのは登録済みの5ページ（数字は KPI.md「週ごとの推移」）。12/7の週次インデックス確認は保存に失敗していたので、実行ログから結果（18/68）を書き写した
- 夕：PR #368（Issue #367、S-37・S-24）：`/uae/esim-chiebukuro` を公式情報で全面書き直し（トリファ・du・e&を必要なデータ量でそろえた日数別の表と無制限の表、AEDは12/11のTTSで円換算、ahamo・楽天、公式画面2枚）。旧版の「VPNで通話」と出典のない声・料金を削除。best-vpn のUAEのリンクを line-call に差し替え、関連3記事のリンク文を新タイトルに。マージ直後の本番デプロイはVercel側で失敗し、記録のPRのマージで再ビルド（結果は WORKLOG と日次レポート）。7日判定はなし。`/china/net-guide` のインデックスはまだ確かめられず、統合4本は待つ
- 昼：PR #365（Issue #364、S-37）：`/uae/line-call-chiebukuro` をTDRAの立場で全面書き直し（機能ごとの表、ドコモの通話料の表と画面1枚、ロコタビ32件の集計、承認アプリは12/13に一覧が開けず載せない）。net-guide から line-call へのリンクを戻した。本番確認・ブログ村ping成功。`/china/net-guide` のインデックスはまだ確かめられず、統合4本は待つ
- 朝：PR #362（Issue #361、S-17・S-18）：`/uae/net-guide` を公式情報で全面書き直し（TDRAのFAQ・2020年の例外・2016年のVPN声明、連邦法令2021年第34号 第10条、トリファ・duの料金、VPN2社の料金、総領事館のSNS注意、画像2枚）。旧版の「VPNでLINE通話」を削除。本番確認・ブログ村ping成功
- paypay-overseas の7日判定：続ける。最新データ（11/12〜12/9）は書き直し後3日分しかないので、12/16以降に再判定
- `/china/net-guide` のインデックス：カバレッジのデータが11/30のままで、無人の作業ではSearch Consoleも開けず確認できない。統合4本は待つ

## 完了（2026-12-12）
- 夕：PR #359（Issue #358、S-18・S-24）：`/guide/hotel-wifi-safety` を公式情報で全面書き直し（Wi-Fiの種類ごとの表、総務省の3つのポイントの画像、ログイン画面とVPNの順番のNordVPNヘルプ画像、iPhone・Androidの自動接続の止め方、公式料金の表）。旧料金・出典のない「知恵袋・接続直後の数十秒」の節・「ランキング」のリンク文を削除。本番確認・ブログ村ping成功。net-guide の統合4本は、カバレッジが11/30のままでインデックスを確かめられず見送り
- 昼：PR #356（Issue #355、S-18・S-24）：`/china/short-trip` を公式情報で全面書き直し（3日出張の使い方別のeSIM費用、トリファ料金表の画像、会社のメール・Teams・SMSの確認、VPNは予備、チェックリスト、ビザ免除の延長）。`/china/net-guide` の4か所を事実に合わせた（NordVPN・Surfshark とも27か月分、支払い方法の登録なしで試せるのはかべネコVPNだけ）。本番確認・ブログ村ping成功、登録リクエストは未送信。7日判定12/19。net-guide のインデックスはまだ確かめられず（最新のカバレッジデータが11/30のまま）、統合4本は待ち
- 朝：PR #350（Issue #349、S-18・S-24）：中国ハブ `/china/net-guide` を公式情報で書き直し。使えないアプリ・使えるアプリの状況表（規制・提供なしを分け、出典つき）、回線ごとの早見表、使えないアプリの代わりに日本でしておくこと、WeChat Pay・Alipayに日本のカードを登録する手順と手数料・上限（WeChatヘルプの画面1枚、12/12撮影）、VPN3社の中国向け方式と料金、香港・マカオ・台湾は対象外、滞在の長さ別の準備。統合・noindex 候補（google-chiebukuro・map-apps・instagram-twitter-vpn・chatgpt-vpn・vpn-free-trial・vpn-chiebukuro・zoom-teams・free-wifi・business-trip-chiebukuro・expat-digital-prep）へのハブからのリンクは外した（各記事は他の記事から1本以上リンクが残る）。本番確認済み・ブログ村ping成功。7日判定12/19
- PR #353：`/china/vpn-chiebukuro`・`/china/vpn-free-trial` を `/china/vpn-comparison` へ301、`/china/chatgpt-vpn` を noindex（オーナー承認 12/12）。noindex の記事をサイトマップから外し、noindex でも follow に、compare・guide でも noindex が効くようにした。本番で転送・robots・サイトマップを確認、ブログ村ping成功
- paypay-overseas の7日判定（12/13）の材料：12/11の日次SEOデータ（11/11〜12/8）でページ全体 表示222・クリック2・CTR0.9%・平均15.3位（前の期間 表示290・クリック4・9.5位）、「paypay 使える国」27表示・10.2位、「paypay使える国」7表示・9.9位、CTA表示 上部3・中盤3・下部1、クリック0。期間の大半が12/6の書き直しより前なので、12/13は12/6以降の数字が入った最新の日次SEOデータで基準値（表示258・クリック2・CTR0.8%・12.5位、「paypay 使える国」9.7位・43表示）と比べる

## 完了（2026-12-11）
- 夕：PR #347（Issue #346、S-34）：`/compare/best-esim` を5社の公式ページ（12/11確認）で書き直し。韓国7日の料金表（Ubigiは日本円表示の値）、サポート・テザリング表、行き先別の選び方、公式画面3枚。結論は「3GBはAiraloとUbigiが同額、10GBはUbigi、無制限はAiraloが最安。日本語で相談するならトリファ」。本番確認・ブログ村ping成功、登録リクエストは未送信。7日判定12/18
- 昼：PR #344（Issue #343、S-9）：`/compare/airalo-vs-trifa` を両社の公式料金（12/11確認）で書き直し。韓国・台湾の3日・7日は比べたプランすべてAiraloが安いと明記し、トリファを選ぶ理由は日本語チャットと1日単位の日数に絞った。両社の公式画面2枚（`public/images/articles/airalo-trifa/`）。`/korea/net-guide` のトリファ料金1行も修正。本番確認・ブログ村ping成功、登録リクエストは未送信。7日判定12/18。次の候補：S-34（best-esim のAiralo記述と◎○△）
- 朝：PR #338（Issue #337、S-18・S-20・S-24）：`/china/line-vpn` を公式情報で書き直し。トリファ（VPN不要タイプのeSIM）とVPN3社の比較表、トリファ公式画面、料金表とデータ量の目安、日本で済ませる準備チェックリスト。NordVPNの旧価格・誤った手順、日本のLINE Pay、出典のない口コミを削除。`/compare/best-esim` のリンク文も更新。本番確認・ブログ村ping成功、登録リクエストは未送信。7日判定12/18

## 完了（2026-12-10）
- 夕：PR #335（Issue #334）：`/thailand/sim-chiebukuro` を公式料金で書き直し。トリファ・AIS・True の日数別比較表（12/10 TTS 1バーツ=4.83円）、結論表、空港購入の注意、ahamo・楽天のローミング、トリファ公式画面1枚（`public/images/articles/thailand-sim/`）。出典のない料金・知恵袋の声を削除し、統合候補へのリンクを外した。本番確認・ブログ村ping成功。7日判定12/17（`KPI.md`）。S-30 の残り3本（korea/vpn-chiebukuro・uae/whatsapp-line・guide/surfshark-setup）はINDEX-TRIAGEの統合・noindex候補なので触っていない。Trueの8日Infiniteは料金カード499バーツ、FAQ 449バーツと公式ページ内で食い違う（本文に注記）
- 昼：12/10 朝の docs だけの変更（4003f37、PR #330）で本番ビルドが失敗。同じ中身のプレビューは成功、サイトのコードは成功した 9f26033 と同じで、本番は 9f26033 のまま（PR #329 は出ている）。Vercel側の失敗で、ログが見られず原因は不明（12/6・12/7に続く。BACKLOG D-2）。次のマージ（d6c40d0、13:10）の本番ビルドは成功。docs/ai だけの変更でも本番ビルドが走るのは `scripts/vercel-ignore-build.sh` の SKIP_PATHS が reports/ だけのため。docs/ai/ を足すかはbot設定の変更なのでオーナー判断
- 昼：PR #332（Issue #331、S-30）：`/guide/expat-checklist` を公式情報で全面書き直し。時期別の早見表、中国本土のeSIM対応iPhone 5機種（Appleサポート）、エポス付帯保険（最長90日・利用付帯・本人のみ）と「3か月を超える赴任は途中から補償がなくなる」整理、動画4社（TVer・Netflix・U-NEXT・ABEMA）の公式の扱い、スクショ2枚（`public/images/articles/expat/`）。作り話の相談エピソード・最上級表現・Wiseの数字を削除し、統合元 `/uae/whatsapp-line` へのリンクを `/uae/line-call-chiebukuro` に張り替え。本番確認・ブログ村ping成功。7日判定12/17（`KPI.md`）。宿題：統合元 `/guide/smartphone-settings-before-travel` を301で統合する前に、その記事のSIMロック解除・オフライン地図などを取り込む／12/15の nordvpn-trouble 判定でnoindex・統合になったら、この記事のリンクも `/guide/nordvpn-setup` に張り替える／価値レビューの中の改善案（海外転出届のあとの影響、番号を残す方法の箇条書き、節の並べ替え）は字数の上限と合わせて次の見直しで
- 朝：PR #329（Issue #328、S-33）：記事の見出し h2・h3 に id が無く、サイドバー・スマホの目次のリンクが全記事で `#` になって飛ばなかったのを修正。`src/lib/heading-ids.ts`（見出しの文字から id を作る。記号を外し、空白は `-`、同じ見出しは連番）を `src/lib/mdx.ts` の `markdownToHtml` から呼び、`globals.css` で固定ヘッダーの下に隠れないよう scroll-margin-top 80px。テストは `npm run test:heading-ids`（CIでは動かない）。経営判断エージェントの判断でマージ（09:06）。本番で `/guide/nordvpn-setup`・`/taiwan/esim-chiebukuro` の目次から見出しへ飛ぶことを確認。記事の内容は変わらないので登録リクエストは送っていない。残り：package.json の未使用の rehype-slug・rehype-autolink-headings を外す（別PR、低）

## 完了（2026-12-09）
- 夕：PR #326（Issue #325、S-30 の2本目・S-18）：`/guide/nordvpn-setup` を全面書き直し。公式の料金と返金条件、旅行の長さ別の試算、自動更新の止め方、端末別のアプリ・自動接続・Kill Switch・プロトコル、中国は手動IKEv2/IPsec、公式ヘルプの画面3枚（`public/images/articles/nordvpn/`、12/9撮影）。best-vpn・kabeneko-vs-nordvpn からリンク。本番確認済み・ブログ村ping成功。7日判定12/16（`KPI.md`）。S-30 の次は thailand/netflix-vpn・korea/netflix-chiebukuro だが、2本とも INDEX-TRIAGE の noindex 候補でオーナー判断待ちのため、先に uae/whatsapp-line・korea/vpn-chiebukuro・surfshark-setup・expat-checklist を進める。新しく見つけた全記事の問題：見出しにidが付かず目次・ページ内リンクが飛ばない（BACKLOG S-33）
- 昼：PR #323（Issue #322、S-30 の1本目・#279 の残り）：`/guide/japan-radio-abroad` を全面書き直し。radiko・らじるらじるは公式に日本国内限定、帰国後の聴き直し早見表（1週間以内／8〜29日／30日以上）、ラジコプレミアムの料金表（Web登録：エリアフリー385円・タイムフリー30 480円・ダブル865円、12/9確認）、「いま海外にいて聴けないとき」、出発前のポッドキャストの準備、公式画面3枚（`public/images/articles/radio/`）。best-vpn からもリンクを足した（被リンク3本）。本番確認済み・ブログ村ping成功。7日判定12/16（`KPI.md`）。生成用の `articles-data/batch-2.csv` 14行目に旧title「VPN設定で日本のラジオが復活」と旧KWが残る（再生成すると古い内容に戻るおそれ。batch-generate を使う前に直す）
- 朝：PR #320（Issue #319、#279 の一部）：`/compare/streaming-vpn` を全面書き直し。日本の動画・ラジオ11サービスの公式の案内（12/9確認）を一覧表にし、海外で見られるか・保存した作品・VPNの扱い、出発前のチェックリスト、Netflixのデータ量と7日分の試算、Prime Videoヘルプの画面（12/9撮影）、NHK WORLD-JAPAN。VPNは公共Wi-Fiの安全対策に絞り、affiliateServices はトリファのみ。`/guide/hotel-wifi-safety` の誤った1文を直し（updatedAt 12/9）、`/taiwan/netflix-chiebukuro` からリンク。本番確認済み・ブログ村ping成功。7日判定12/16（`KPI.md`）。続きは BACKLOG S-30〜S-32

## 完了（2026-12-08）
- 夕：PR #317（Issue #316、S-21の1本目）：`/guide/kabeneko-setup` を公式の設定手順で書き直し（方式の比較表、端末別のアプリ、ユーザー名の決まり、Karingの「CN China」「Rule」、公式画面2枚）。本番確認済み・ブログ村ping成功。7日判定12/15（`KPI.md`）。S-21の残りは overseas-remittance と travel-insurance。`/china/kabeneko-trouble` の同時接続の書き方（「同じサーバー」）は公式iPhoneガイド（「同一VPNユーザー名で接続中の端末があると接続できない」）と食い違う可能性があり、次に trouble を触るときに確かめる
- 昼：PR #314（Issue #313、S-20後半・S-25）：`/china/nordvpn-trouble` を公式の中国向け手順（手動IKEv2/IPsec、端末別）で書き直し。vpn-comparison からのリンクを戻し、kabeneko-vs-nordvpn・kabeneko-review のリンク文と接続方式の一覧を修正。本番確認済み・ブログ村ping成功。7日判定12/15（`KPI.md`）。続きは BACKLOG S-29
- 朝：PR #311（Issue #310、S-13）：`/taiwan/esim-chiebukuro` を各社の公式料金（12/8確認）で書き直し。日数別の比較表、3GBの目安、空港での準備、実名認証、ローミング、App Storeの評価、料金画面2枚。本番確認済み・ブログ村ping成功。7日判定12/15（`KPI.md`）。続きは BACKLOG S-26〜S-28

## 完了（2026-12-07）
- 12/8：PR #308（S-19、オーナー「星を外して」）：比較表・サービスカードの星・評価の行・おすすめバッジ・「総合力No.1」と、自作の評価データを削除し、公式の事実に置き換えた（記事13本も）。7日判定は12/15。範囲外は S-24・S-25
- 8〜20位リフレッシュ（オーナー依頼・Doc）：PR #303 で4ページのtitle・description・内部リンク、PR #305 で `/compare/rakuten-mobile-overseas` を公式どおりに書き直し（107の国と地域・12/1からの毎月10GB）と他4記事の楽天の数字。7日判定 12/14
- 本番の楽天記事の上部比較表・サービスカードには `affiliates.ts` のトリファ「1GB ¥390〜」「世界200カ国対応」「総合力No.1」★4.7が出る（未確認の値。S-19・S-22）→ 12/8 PR #308 で公式の値に直した
- 夕：PR #300（Issue #299、S-20の前半・S-18の2本目）：`/china/vpn-comparison` を3社の公式情報（12/1〜7確認）で書き直し。NordVPN（中国ではスマホ・Macのアプリがブロック、手動IKEv2/IPsec。Windowsは手動接続もブロック）、Surfshark（アプリで繋がらなければ手動のWireGuardを強く推奨。公式ヘルプを撮影して `public/images/articles/surfshark/`）、かべネコ（中国国内向けにOpenConnect・VLESS+vision）を比較表と節で整理。料金・サーバー数を更新し、星評価・「1位」・productReview・KabenekoHero を削除。タイトルに「おすすめ」を入れた（クリックのあった検索語「中国 vpn おすすめ」）。経営判断エージェントの判断でマージ（18:10）。本番（18:11デプロイ）で表示を確認、ブログ村pingも成功。7日判定は12/14
- 本番の比較表とサービスカードには `affiliates.ts` の星評価と「総合力No.1」がまだ出る（S-19、オーナー判断待ち）→ 12/8 PR #308 で削除
- Surfsharkの公式ヘルプ（中国からの接続）は端末別ガイドを shark-china.com という別ドメインに置いている。記事では support.surfshark.com のiOSガイドにだけリンクした
- 昼：PR #297（Issue #296、S-18の1本目）：`/china/kabeneko-vs-nordvpn` を公式情報（12/1〜7確認）で更新。NordVPN公式ヘルプの「中国ではiOS・macOS・Androidアプリが完全にブロック（手動IKEv2/IPsec）、Windowsは手動接続もブロック」を日本語版ヘルプのスクショ（`public/images/articles/nordvpn/`）と端末別の表で示した。新料金・返金条件（初回購入から30日以内、App StoreはApple）・試す費用の表を追加し、出典のない星評価・傾向表・速度比較・自作の productReview を削除。経営判断エージェントの判断でマージ（13:11）。7日判定は12/14（基準値は `KPI.md`）
- wallcats.net（かべネコの料金表・お試しページ）は12/7にWebFetchで開けなかった。12/1撮影の画像と `/guide/kabeneko-review` の確認内容で照合した
- PR #294（Issue #279 の一部）：`/compare/best-vpn` を公式情報（12/6確認）で更新し、「VPNで日本の動画が見られる」趣旨を削除。NordVPN・Surfshark の料金が古かったので `src/lib/affiliates.ts`（比較表・サービスカード・SurfsharkのCTA文言）も更新。`KabenekoHero` の「中国でも繋がる」を「中国向けの接続方式を案内する」に。経営判断エージェントの判断でマージ（09:12）。本番（09:13デプロイ）で新しいタイトル・最終更新 2026-12-07・新しい料金表示を確認。ブログ村pingの自動送信も成功。7日判定は12/14（基準値は `KPI.md`）
- NordVPNの料金ページはクラウドブラウザでロボット確認が出たため撮影していない（無人の作業なので確認には触れていない）。料金は WebFetch で確認した
- 記事下の関連記事カードに `/compare/streaming-vpn` の古い説明文（「TVer・ABEMA・Netflix対応VPN」）が出る → 12/9 PR #320 で直した

## 完了（2026-12-06）
- 12/5・12/6の定期実行が動かなかったため、オーナーの指示で手動実行
- PDCAの回し方（12/4 オーナー「この形で設定して」：1日3回、各施策は7日後にGSCの表示・平均掲載順位・CTAの表示→クリック率で判定、アフィリエイトのクリックは月単位）を `KPI.md` に記録
- PR #291（Issue #290、S-11）：`/guide/paypay-overseas` を公式情報で全面書き直し。経営判断エージェントの判断でマージ（20:13）。7日後の判定は12/13（基準値は `KPI.md`）
- マージ直後の本番デプロイ（b7b1e76、20:13）はVercel側で失敗し、本番は旧記事のまま（最終更新 2026-12-03）。Vercelのログは見られない。プレビュー（同じ中身の bceda97）は成功しているので、記事の中身ではなくVercel側の一時的な失敗と見ている。記録のPR #292 のマージで本番ビルドがもう一度走り、20:19に成功。本番で新しいタイトル・最終更新 2026-12-06・公式ページの画像を確認。ブログ村pingの自動送信も成功

## 完了（2026-12-04）
- PR #287（S-14）：状況表の注記を「△は条件つきで使えるサービスです。条件は「利用可否」の欄と本文で確認してください」に変更し、韓国・タイ・ベトナム・UAEの `net-guide` の日本の動画とPayPayの記述を公式情報（12/4確認）に合わせた。12/4 オーナー「次から判断は任せます」により、経営判断エージェントの判断でマージ（09:36）。本番（09:37デプロイ）で4ページとも新しい注記・状況表・最終更新 2026-12-04 を確認。ブログ村pingの自動送信も成功。タイの記事下の関連記事カードは `/thailand/netflix-vpn` の古い説明文（「VPNで日本サーバーに接続すればTVer・ABEMAも視聴可能」）のまま出ている → #279 で直す
- PR #285（Issue #279）：`/taiwan/net-guide` を公式情報で改訂し、経営判断エージェントの判断でマージ（12/4 09:17）。台湾の3記事（net-guide・netflix-chiebukuro・vpn-chiebukuro）で動画とVPNの説明がそろった。本番（09:18デプロイ）で最終更新 2026-12-04、新しい表・プロモーション表記・CTA 4本を確認。ブログ村pingの自動送信も成功
- 12/4の日次SEOレポート（PR #276）に記事別・位置別のCTA表示とクリックが出ることを確認。28日（11/3〜11/30）でクリック4・表示157。位置別は中盤3/82・上部1/63・下部0/12
- 楽天モバイル記事のかべネコの料金表記（月額¥480〜）は `src/lib/affiliates.ts` の値で、12ヶ月5,760円＝月480円と公式どおり。修正不要（S-10）

## 完了（2026-12-03）
- オーナー了承（「全て進めて」）の計測改善3件：①日次SEOレポートに記事別・位置別のCTA表示とクリック（PR #283）②アフィリエイトリンクに記事・位置の識別子（A8: `id1`=記事スラッグの英数字、`id2`=位置。A8管理画面の「パラメータ計測レポート」に成果単位で出る／Surfshark: `aff_sub`=記事、`aff_sub2`=位置。`src/lib/affiliates.ts` の `getTrackedUrl`）③GA4で `affiliate_click` をキーイベントに登録（12/3 22:55、登録日以降の集計に反映）。かべネコ（`t=`）とWise招待リンクは公式の仕様が確かめられないため変えていない。12/3 にクラウドブラウザでA8（NordVPN）とSurfsharkのリンクに識別子を付けて開き、広告主のページへ正しく移ることを確認（Surfsharkは着地URLに aff_sub が残った）。PR #283 は12/3 22:53にマージし、本番のボタンのリンクに識別子が付いたことを確認。比較表とサイドバーのボタンも位置 `middle` として数えられるので、位置別の数字を読むときは注意
- PR #282（Issue #281）：台湾eSIM記事への内部リンク3本をマージ。本番で3ページともリンクを確認（paypay-overseas・rakuten-mobile-overseas は最終更新 2026-12-03、airalo-vs-trifa は 2026-04-11 のまま）。効果測定の基準は `KPI.md`
- PR #278（Issue #277）：`/taiwan/netflix-chiebukuro` を公式ヘルプどおりに全面書き直し、`/taiwan/vpn-chiebukuro` のABEMAの記述を最新ヘルプに合わせた。経営判断エージェントの判断でマージ（`decision-log.md`）
- 12/3 09:18 の本番デプロイ後、ブログ村pingが自動で送られ受け付けられた（サイト全体へのping）。12/2に未送信だったかべネコ2記事の分の手動実行は不要
- ABEMAのヘルプは、新しいページが「一部の地域を除き、各国でABEMAをご利用いただけます（VPNは推奨環境外）」、古いページが「海外IP・VPNでは視聴不可」と分かれている（12/3確認）。記事では両方を書き、台湾で見られるかは現地で確かめるよう案内している

## 完了（2026-12-02）
- PR #273（判断基準・bot一覧・判断ログ、CLAUDE.md・AGENTS.md・記事生成の指示の修正）をオーナーOKでマージ。以後は `docs/ai/decision-policy.md` で判断する
- PR #275（ブログ村pingの自動送信）をオーナーOKでマージ
- PR #271（台湾VPN記事の書き直し）はオーナーOKでマージ・本番反映済み。Search Console の登録リクエストはオーナーのMacのChromeから送信済み
- PR #267（未登録51URLの振り分け一覧）はマージ済み
- PR #269（かべネコ2記事）は12/1夜にオーナーの「公開だけして」でマージ・本番反映済み（ブログ村ping・インデックス依頼は未実施）

## 完了（2026-12-01）
- PR #258・#262・#261・#264 をマージ済み（#264は自動SEOレポートの1本化）。本番デプロイは11/28〜12/1の8件に失敗なし。12/1のデータだけのコミットは本番デプロイがスキップされた
- 未登録51URLの振り分け：統合16／noindex候補10／再登録4／強化21（#266、PR #267）

## エージェントが判断する持ち越し（2026-12-02〜）
- 動画記事の主張の見直し（Issue #279）：`/taiwan/net-guide`（FAQ・状況表・「VPNが必要な場面」・まとめ）、`/korea/netflix-chiebukuro`、`/thailand/netflix-vpn`、`/compare/best-vpn`、`/guide/japan-radio-abroad` に「VPNで日本の動画・radikoが使える」趣旨が残る。台湾の3記事と、韓国・タイ・ベトナム・UAEの `net-guide` は12/4に直した。`/korea/vpn-chiebukuro`・`/thailand/vpn-chiebukuro` の description にも「日本のNetflix・TVer視聴にはVPNが有効」が残る（12/4のレビューで発見）。比較LP `/compare/streaming-vpn` は12/9に「公式の案内の一覧」へ作り直した（PR #320、判断ログに記録）
- かべネコ記事の素材：オーナーの指示（12/2）で素材は自動で集める。登録後の画面・アプリ画面・日本からの速度測定は扱わない

## 次にやること（優先順）
- **1/3：週次振り返りは `KPI.md`「1/3 週次振り返りの材料」から始める**（1/3のレポートで数字を入れ直す）。`/compare/airalo-vs-trifa` の判定を1/3のレポートで済ませたら、Airaloの値上がりを直すパッチ `/mnt/project-files/.task-notes/cmsg_01YUDsD5EGtgdBMkZVTxgG1qS1iNwD4qJRWy2ZzLQWfFf5/after-0103-airalo-trifa-price.patch` を使う（料金の確認日は1/2。使う日に両社の公式をもう一度見て、変わっていれば日付と数字を直す。`updatedAt` も直す。titleの「2026年12月」はS-57の考え方で「2027年1月」にするかをSEOレビューで決める。3レビューと経営判断エージェントを通す）
- **期限つきの直し（日付が来たら、その回の判定の次に必ず行う）**：①（1/2朝に直した、PR #514）`/thailand/sim-chiebukuro` のNomadの半額。1/2 9:00ごろも公式は半額のまま（15日・通話付き 4,857円→2,428円、帯は「Until 31 Dec」のまま）だったので、「12月31日まで」を外し、1/2の時点の表示として書いた。**1/5昼の回で [公式](https://www.nomadesim.com/thailand-eSIM) をもう一度見る。** 通常価格に戻っていれば、FAQ1問目の「11〜15日の旅なら」から「いつ終わるかは分かりません」までと、料金表の15日の行のかっこの中を消し、料金表の下の注とFAQの確認日も合わせる。まだ半額なら日付だけ1/5に直す ②1/5昼 Ubigiの15%引き（同じ記事の「15%引きのコード」の項目と、`/compare/best-esim` の「割引前の値だ」の段落）。**同じ回で、この2本のAiraloの値上がり（BACKLOG S-66①）も直す**。
- **1/31夕か2/1朝（1/5昼にも一度見る）：Trueの10日・データ専用SIM（349バーツ）の使い放題が終わっていないかを見る**。[公式](https://www.true.th/prepaid/sim/tourist)は「50GB（取り消し線）Unlimited、Special Upgrade speed until Jan 2027」（1/2確認）。1月の何日までかは書かれていない。終わっていれば、次の場所を「50GBまで」に直す：`/thailand/sim-chiebukuro`（description の「最高速度の使い放題は現地SIMが約1,690円から」、FAQ1問目、結論の見出しと表、日数別の表と下の注、「表から分かること」の約230円の比較と「11日以上になると約3,380円」、6社の表と出典の確認日、知恵袋の節、まとめ）と `/thailand/net-guide`（手順2の文、データ通信の表と確認日、出典の節、まとめ）。10日以内の使い放題でいちばん安いものが変わる（8日499バーツのAIS・True、NomadのeSIMと比べ直す）
- **1/5昼（Ubigiと同じ回）：NordVPN・Surfsharkの料金が変わっていないかを公式で見る**。Surfsharkの期間限定の残り時間が、表示どおりなら1/4 17:00ごろに終わる（延長や次のセールもありうる）。2年・1年・1か月の3つとも見る。変わっていたら、次の場所を公式の値と確認日に直す：
  - 共通の比較表・ボタン：`src/lib/affiliates.ts`（NordVPN「月額$2.99〜」、Surfshark「月額$2.09〜」と、ボタンの文2つ）
  - ドルの料金が本文にある記事14本：`/china/` line-vpn・net-guide・short-trip・vpn-comparison・youtube-chiebukuro・nordvpn-trouble（Surfsharkだけ）・kabeneko-vs-nordvpn（NordVPNだけ）・expat-net-chiebukuro（「2.99ドル」の書き方なので `$` の検索では出ない。54行の1年あたり約35.88ドルも計算し直す）、`/thailand/net-guide`、`/uae/net-guide`、`/guide/` hotel-wifi-safety・kabeneko-review・surfshark-setup・nordvpn-setup（NordVPNだけ）
  - 円の合計を計算している記事：`/compare/best-vpn`（71行からの期間別の表と、その下の説明）、`/china/vpn-comparison`（期間別の表）、`/guide/surfshark-setup`
  - 更新料金（NordVPN 年$139.08、Surfshark 年$79）も一緒に見る
  - 1か月プランだけを書いている記事：`/taiwan/vpn-chiebukuro`（NordVPN 14.99ドルと、円に直した約2,420円）
  - 計算で出した文も古くなる：`/compare/best-vpn` の「年$60ほど安い」、`/guide/nordvpn-setup` の「$5.88高いだけ」、`/guide/surfshark-setup` の「合計$123.85」、`/china/kabeneko-vs-nordvpn` の「約$59.88」
  - 判定待ちの記事が多く含まれるが、期限つきの料金の訂正なので判定を待たない。ただし事実の変更なので、3つのレビューと経営判断エージェントは通す（title・見出し・CTAの位置は変えない）。古い料金のまま残っている統合・noindex 候補（月$3.39・$1.99 など、S-18）はこの確認の対象外
- **1/4の `/guide/paypay-overseas` の判定のあと**：#282 で消えていた `/taiwan/esim-chiebukuro` へのリンクを、eSIMの案内の段落に1本戻す。1/4が「未クロール」で保留になっても、その回でリンクだけは戻す（title・見出し・CTAは変えない。SEOだけの修正。`KPI.md`「12/31 の判定」）。パッチは12/31夕に用意：`/mnt/project-files/.task-notes/cmsg_01YUDsD5EGtgdBMkZVTxgG1qDhWjoz3eES4ZuwffibwFnj/2027-01-04-paypay-taiwan-link.patch`（1文の追加。リンクだけなので `updatedAt` は変えない）
- **1/10のレポート（週次の日）**：`/taiwan/esim-chiebukuro` をもう一度見る。12/10のクリックが集計から外れたあとの数字で確かめる（基準は `KPI.md`「12/31 の判定」）。それまで本文・title・CTAは変えない（S-48②・S-54①の台湾の分もそのあと）
- **記事を書き直すときは、効果を測っている内部リンク（`KPI.md` の表にあるもの）が残っているかを、差分で確かめる**。#291 で #282 のリンクが消え、12/31まで気づかなかった
- 判定日は `KPI.md` の「判定待ちの記事」の一覧が正。この節の下のほうに残る12月の判定の行は、日付が過ぎたもの
- **来週（12/28〜1/3）の重点（12/27 週次振り返りで決定。数字と理由は `KPI.md`）**
  1. **判定待ちを減らす。新しい書き直しは止める**：登録済み14本は、判定日が来るまで本文・title・CTAを変えない。未登録の記事の全面書き直しと新記事も、次の週次（1/3）まで出さない。変えてよいのは、事実の誤り、期限つきの直し（1/1以降のNomadの半額、1月上旬以降のUbigiの15%引き）、表示崩れ、判定の結果で決まった見直し、オーナーの指示。日次の3回は「判定→期限つきの直し→事実の誤りの確認」の順に使う。1日3回・1回1サイクルは変えない。公開記事を変える必要が無い回は、判定か事実確認を1件以上進め、その記録（docs/ai）をその回のサイクルとする。目安：1/3の週次までに新しい書き直しと新記事が0件で、判定日の来たものがすべて判定か「未クロール・クロール後10日待ち」で保留になっている
  2. **12/28のカバレッジで、書き直した未登録23本がクロール・登録されたかをまとめて見る**（`/china/net-guide` が登録されていれば、承認済みの4本の301統合を出す）。3本以上でクロールか登録が進んでいれば、そのまま待って読まれたものから判定する。2本以下なら、本文には手を入れず、判定の終わった登録済み記事からのリンクを足す先を5本までに絞り、1/3の週次で決める
  3. （12/31昼に判定済み：変えない。次は1/10）**`/taiwan/esim-chiebukuro` を12/31のレポートで判定する**（11月に広告の成果が出た記事。28日クリック9→1）。「台湾 esim おすすめ 知恵袋」が6位以内で、28日クリックが1以上なら触らない。6位より下、またはクリック0なら、titleと冒頭を見直す（旧titleの「体験談」には戻さない）。検索語の表示が5回未満のときは順位だけで決めず、クリックとほかの検索語も見る。`KPI.md` の #282 の基準（表示が直前4週間より増えなければリンクの置き場所を見直す）は、サイト全体の減りと重なるので、リンクの見直しだけに使い、本文とtitleはこの基準で決める。主な検索語が6位以内で、表示が5回未満・クリック0のときは、1/7のレポートまで待つ。titleを変えたら、1/1の#434と1/2の#441の判定に「title変更あり」と印をつける
- 1月のコアアップデートが始まったら（[Google Search Status Dashboard](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history)）、始まった日を `KPI.md` に書き、その期間にかかる判定に印をつける
- 年明けの title の「2026年」（50本）は、一斉には変えない。2027年に公式情報を確かめ直した記事から変える（BACKLOG S-57）
- 12/17夕か12/18朝：12/7の変更（#294・#297・#300・#303・#305）の7日判定（12/17のレポート）。そのあと S-45①（credit-card-chiebukuro のVPNの記述）か、週次の重点（かべネコ2記事・travel-insurance・best-esim）
- 12/24：`/china/banking-access`（PR #403）の7日判定。インデックスされたか、「中国 ネットバンキング」「中国赴任 銀行口座」系の表示、CTA（かべネコ上・下、NordVPN中）の表示→クリック。12/27のレポートで判定（`KPI.md`）
- 12/28：`/korea/net-guide`（PR #394）・`/korea/sim-chiebukuro`（PR #397）の最終判定（12/26昼は表示0・未登録）。インデックスされたか、「韓国 ネット環境」「韓国 vpn」「韓国 esim」系の表示、CTA（トリファ上・中・下、NordVPN中）の表示→クリック（`KPI.md`）
- 12/16以降：`/guide/paypay-overseas` の再判定（書き直し後7日分以上の日次データで、表示・「paypay 使える国」の順位・CTAクリックを判定前の値と比べる。`KPI.md`）
- 12/20：`/uae/net-guide`（PR #362）の7日判定。インデックスと新しい内容のクロール、表示、CTA（トリファ上下・NordVPN中）の表示とクリック（`KPI.md`）
- 12/20：`/uae/esim-chiebukuro`（PR #368）の7日判定。基準：11/30「送信して登録されました」（前回クロール9/26）、12/2のデータで表示2〜5。新しい内容がクロールされたか、表示・「ドバイ eSIM」系の順位、トリファCTA3つの表示とクリック（`KPI.md`）
- 12/20：`/uae/line-call-chiebukuro`（PR #365）の7日判定。基準：11/30「検出 - インデックス未登録」、GSC表示なし。インデックスされたか、表示、トリファCTA3つの表示とクリック（`KPI.md`）
- S-37の残り：(1) ヘッダーのUAEメニューはオーナー確認待ち（上の「オーナー承認待ち」） (2) `/uae/net-guide` のeSIM料金の節が esim-chiebukuro と重なるので、要点と esim-chiebukuro へのリンクに縮める（12/13夕のSEOレビュー）。あわせてVPNの節を短くする (3) TDRAのFAQの「使わないよう求めている」という言い方が、12/13夕のファクトチェックでは読めた範囲（8割強）に見つからなかった。net-guide・line-call の同じ表現をFAQ全文で確かめ、無ければ「違法の可能性が高いとしている」に弱める（S-38）
- （終了。いまの重点はこの節の先頭）12/13 週次振り返りで決めた重点：①12/14 8:00の週次インデックス確認が成功したか（`reports/data/coverage/2026-12-14.json` があるか）を朝の作業で確かめ、`/china/net-guide` が登録されていれば承認済みの4本の301統合を出す。失敗していればオーナー判断欄に再掲 ②12/17のレポートで12/7グループを再判定 ③書き直しは、表示が大きく減った登録済みページ（`/china/kabeneko-trouble` と `/guide/kabeneko-review` の「かべネコvpn」の割れ、`/guide/travel-insurance-credit-card-chiebukuro`、`/compare/best-esim`）を、7日判定が終わったものから優先する。表示ゼロの未登録ページの書き直しは1日1本まで
- 12/19：`/guide/hotel-wifi-safety`（PR #359）の7日判定。インデックスされたか（基準：11/30 未認識、GSC表示なし）、「ホテル wifi 危険」系の表示、CTA（NordVPN上部・下部、Surfshark中盤）。続き：S-35（nordvpn-setup の Step 4 の食い違い）、S-36（追記候補）
- 12/19：`/china/short-trip`（PR #356）の7日判定。インデックスされたか（基準：INDEX-TRIAGE で未登録・表示5）、「中国 出張 ネット」系の表示、CTA（トリファ上部・下部、かべネコ中盤）の表示→クリック（`KPI.md`）
- short-trip の持ち越し：(1) タイトルの【2026年】を1月に更新 (2) サイドバーの見出し「おすすめVPN」の下にトリファ（eSIM）が出る（テンプレートの問題、サイト全体デザインに当たるかを確かめてから） (3) `/china/business-trip-chiebukuro` を統合するときは、つながらないときの対処と滞在日数の節を short-trip に移す (4) **（12/31夕に公式ページを見つけた。1/3の週次のあと、パッチ `/mnt/project-files/.task-notes/cmsg_01YUDsD5EGtgdBMkZVTxgG1qDhWjoz3eES4ZuwffibwFnj/after-0103-short-trip-visa-source.patch` で、出典を外交部の通知〈12/1〉と在日中国大使館のお知らせ〈日本が対象〉の2つに替える。3レビューを通し、`updatedAt` も直す）** ビザの一次出典を外交部の公式サイトに差し替える（今は光明網に転載された外交部領事司の通知）
- 毎回の日次作業：`/china/net-guide` がインデックスされたかを確かめる（日次SEOデータの表示・URL検査）。インデックスされたら、`/china/google-chiebukuro`・`/china/map-apps`・`/china/instagram-twitter-vpn`・`/china/youtube-chiebukuro` を net-guide へ301で統合するPRを出す（12/12 オーナー承認済み。統合元の有用な節を移し、301を足し、内部リンクを張り替える。3つのレビューと経営判断エージェントを通す）。それまでは統合しない
- PR #353 の持ち越し：(1) `/china/chatgpt-vpn` の本文（「VPNがあれば使える」）が net-guide・vpn-comparison の案内と食い違う。noindex でも一覧・RSS・関連記事から開ける。本文を直すか、削除・301か（削除・301はオーナー確認） (2) RSS・関連記事・`scripts/request-indexing.ts --since` で noindex の記事を外す（request-indexing は運用スクリプト） (3) `scripts/lib/index-triage-groups.ts` から削除した2本を消す（INDEX-TRIAGE を作り直すとき） (4) short-trip の「21日無料」の表現と古い料金（S-18）
- 12/19：`/china/net-guide`（PR #350）の7日判定。インデックスされたか、「中国 ネット環境」「中国 使えないアプリ」「中国 LINE 使えない」などの表示、CTA（トリファ上部、かべネコ中盤・下部）の表示→クリック（`KPI.md`）
- net-guide の続き：(1) 「中国の+86の番号は要らない（日本の番号でよい）」の出典を、WeChat・Alipayの公式で確かめる（WeChatヘルプの画面には書かれていない） (2) `/china/banking-access`（INDEX-TRIAGE で「残して強化」）へのリンクを支払いの節から戻すか決める (3) 価値レビューの任意の提案：回線ごとの経路図（自作の図） (4) 本文は6,973字で警告の7,000字の手前。足すときはどこかを削る
- 12/18：`/compare/airalo-vs-trifa`（PR #344）の7日判定。インデックスされたか、「airalo トリファ」系の表示、CTA（トリファ3か所）の表示→クリック（`KPI.md`）
- 12/18：`/compare/best-esim`（PR #347）の7日判定。「海外 esim おすすめ」「esim 比較」などの表示・順位、CTA（トリファ3か所）の表示→クリック（`KPI.md`）
- best-esim の続き（任意）：トリファの画像を韓国7日の画面に替える、選び方の表の「無制限を安く→Airalo」に「1日3GBを超えると1Mbps」を添える、Ubigiの「7通貨」の出典を書く。本文は4,492字で上限まで8字なので、足すときはどこかを削る。比較LPのテンプレートが記事上部に出す表は提携先（トリファ）だけで、5社比較と見え方がずれる（サイトデザイン→オーナー判断の候補）
- 12/18：`/china/line-vpn`（PR #338）の7日判定。インデックスされたか、「中国 LINE」系の表示、CTA（トリファ上部、かべネコ中盤・下部）の表示→クリック（`KPI.md`）
- line-vpn の続き：(1) 日本のキャリアの国際ローミング（ahamo など）の行を、キャリア公式の中国の料金・条件を確かめてから比較表に足す (2) ~~記事下の共通比較表のトリファ料金~~ → 12/11 PR #341 で国別に出し分け済み（オーナーOK）。新しい国を足すときは `src/lib/affiliates.ts` の `priceByCountry` に公式料金を足す （本番で中国・韓国・台湾・比較LPを確認済み。気づいた点：`/korea/net-guide` 本文の「韓国プランは1GB / 7日〜」と、`/compare/airalo-vs-trifa` の料金比較表（2026年4月時点、韓国7日1GB ¥790 など）は、公式の今の料金表（3日1GB ¥790 など）と合わないので、次にどちらかの記事を直すときに公式で確かめて直す） (3) トップページの「LINEを使うVPN →」のリンク文（サイトデザイン）
- S-18 の残り14本は多くが INDEX-TRIAGE の統合・noindex 候補。統合・noindex 候補でないのは「強化」の `/china/net-guide`・`/uae/net-guide`・`/china/banking-access`・`/guide/hotel-wifi-safety` と、「再登録を狙う」の `/china/short-trip`・`/china/expat-net-chiebukuro`。次はこの6本から、リンクの多い `/china/net-guide`（S-26 と合わせて）か、クロール済みの `/china/short-trip` を選ぶ
- S-30 の残り（`/uae/whatsapp-line`・`/korea/vpn-chiebukuro` は統合候補）は、INDEX-TRIAGE のオーナー判断が出るまで触らない（12/10夕に確認）。`/guide/surfshark-setup` は12/26 PR #474 で書き直し済み（noindex の可否はオーナー待ちのまま）。それまでは、登録済みで出典のない数字が残る記事を公式情報で直す（候補：BACKLOG S-17 の UAE・タイ・韓国 net-guide、S-18 の旧価格、S-21 の残り）
- 12/17：`/thailand/sim-chiebukuro`（PR #335）の7日判定。表示・平均順位（基準 表示28・27.4位、「タイ esim 現地」16位・「タイ sim おすすめ」65位）、CTA表示→クリック（`KPI.md`）
- 12/17：`/guide/expat-checklist`（PR #332）の7日判定。インデックスされたか、「海外赴任 準備 チェックリスト」などの表示、CTA表示→クリック（`KPI.md`）
- S-30（P1）：`/compare/streaming-vpn` にリンクしている約16記事の「VPNで日本の動画・radikoが見られる」趣旨と古いリンク文を直す。`/guide/japan-radio-abroad` は12/9昼に完了（PR #323）。次は `/thailand/netflix-vpn`・`/korea/netflix-chiebukuro`（#279 の残りで、韓国・タイの net-guide から直接リンクされている）、続いて `/guide/nordvpn-setup`・korea/thailand の vpn-chiebukuro
- 12/16：`/guide/japan-radio-abroad`（PR #323）の7日判定。インデックスされたか、「radiko 海外」「らじるらじる 海外」の表示、CTA表示→クリック（`KPI.md`）
- 12/16：`/compare/streaming-vpn`（PR #320）の7日判定。インデックスされたか、「海外 tver」などの表示、「vpn 動画」系の表示が落ちていないか、CTA表示→クリック（`KPI.md`）
- 12/15：`/guide/kabeneko-setup`（PR #317）の7日判定。インデックスされたか、「かべネコ 使い方」「かべネコ 設定」の順位、trouble記事と検索語が割れていないか（`KPI.md`）
- S-21 の残り：`/compare/overseas-remittance`（Wise公式「0.23%〜」）と `/guide/travel-insurance-credit-card-chiebukuro`（比較表に出典・確認日）
- S-18 の `/china/vpn-free-trial`・`/china/vpn-chiebukuro` は INDEX-TRIAGE で vpn-comparison への統合案があり、オーナー判断待ち。書き直す前に統合の答えを待つ
- 12/15：`/china/nordvpn-trouble`（PR #314）の7日判定。GSCの表示が出始めるか、CTA（かべネコ上部・中盤）の表示とクリック（`KPI.md`）
- 12/15：`/taiwan/esim-chiebukuro`（PR #311）の7日判定。上部CTAのクリックと「台湾 esim おすすめ 知恵袋」の順位を見る（`KPI.md`）
- 12/15：S-19（PR #308、星評価の撤去）の7日判定。`KPI.md` の基準値と比べる
- 12/17：12/7グループの再判定（`/compare/best-vpn` #294、`/china/kabeneko-vs-nordvpn` #297、`/china/vpn-comparison` #300、8〜20位リフレッシュ #303、`/compare/rakuten-mobile-overseas` #305）。12/17のレポート（12/14まで）で変更前の基準値（`KPI.md`）と比べる。12/13は変更後3日分のデータで「続ける（判定は保留）」
- S-18 の残り20本（`/china/vpn-free-trial`・`/china/vpn-chiebukuro` が先。直したら vpn-comparison からのリンクを戻す）
- 12/13：`/guide/paypay-overseas`（PR #291）の7日判定。`KPI.md` の基準値と比べ、続けるか戻すかを判断ログに書く
0. アフィリエイトCTR施策（12/3、オーナー「ネクストアクションを実施、運用、改善」）：`KPI.md` の「施策と効果測定の基準」の表に従う。測る日が来た施策の数字を取って表に書く（台湾eSIMの内部リンクは12/31に判定済み：置き場所を見直す）。次の一手は R-2（かべネコ不具合記事のCTA）。GA4のページ表示回数はオーナーがいる作業で取る
1. S-2 の実行：再登録4本の残り1本（`/china/vpn-legal-chiebukuro`、S-39。short-trip は12/12、expat-net-chiebukuro は12/15に完了）→ 統合（トピック単位）→ S-8 を直してから noindex
2. S-13 は12/8に完了（PR #311）。続きは S-26（net-guide の整理と「中華電信は現金のみ」の確かめ直し）
2b. Issue #279 の残り：`/korea/netflix-chiebukuro`・`/thailand/netflix-vpn`・`/korea/vpn-chiebukuro`・`/thailand/vpn-chiebukuro`（台湾の3記事と4か国の net-guide は12/4、`/compare/best-vpn` は12/7、`/compare/streaming-vpn` と `/guide/japan-radio-abroad` は12/9で完了）。韓国・タイの net-guide から直接リンクしている streaming-vpn・thailand/netflix-vpn・korea/netflix-chiebukuro が先。続いて S-17（出典のない数字）
3. S-3 / S-4：低CTR記事のtitle/description改善PR（登録数が22以上になったら主軸にする）
4. R-1：CTAクリック計測の点検
5. D-4 / D-5：lintエラー解消、tsxのdevDependencies化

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
- 記事の作成・加筆は `docs/ai/CONTENT-FLOW.md` の手順と3つのレビュー（SEO・ファクトチェック・価値と読みやすさ）で進める
- かべネコの公式料金表（wallcats.net/price_table/）は12/1にクラウドのブラウザで確認できた（1ヶ月880円・3ヶ月2,340円・6ヶ月3,480円・12ヶ月5,760円、税込）。`/guide/kabeneko-setup` と `/china/kabeneko-vs-nordvpn` の料金表もこの価格と一致。出典と確認日はまだ書かれていない
- この作業環境から help.tver.jp・help.abema.tv・help.hulu.jp は WebFetch で読めないことがある。クラウドのブラウザなら読める（12/3）。Amazonのヘルプはクラウドのブラウザでも開けない
- Vercelのダッシュボード・ログにはアクセスできない（過去の失敗3件の原因は未確認）。Preview URLはVercel認証で保護されている
- 本番サイトはこの作業環境のプロキシから直接取得できない
- この作業環境では npm の依存をインストールしていない（プロジェクトの依存のインストールはオーナー確認が要る）。テストは Node 22 の型除去で実行し、型チェックはCIに任せている
- 定期実行の日次ルーチンは、1つ前のセッションではGitHubへの書き込みが403で失敗していた。今回のセッションではIssue作成・push・PR作成ができた
