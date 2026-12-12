# バックログ（2026-12-01）

評価：インパクト・工数・緊急度・リスク・成功確度を 高/中/低 で記載。GitHub Issue が正。

## 開発・技術的負債
| ID | 優先 | 課題 | インパクト | 工数 | 緊急度 | リスク | 確度 | Issue/PR |
|---|---|---|---|---|---|---|---|---|
| D-1 | P0 | reports/ だけのコミットで本番ビルドが毎日走る（直近100デプロイ中3件の本番失敗もデータコミット） | 中 | 低 | 高 | 低 | 高 | #257 / PR #258（マージ済み） |
| D-2 | P0 | 過去の本番ビルド失敗3件の原因確認（Vercelログが必要） | 中 | 低 | 中 | 低 | 中 | 未（Vercelアクセス待ち。12/10 朝の docs だけの変更でも本番ビルドが失敗し、次のマージで回復） |
| D-3 | P3 | 自動SEOレポートPRが240件以上Openで溜まる。1本の固定PRを更新する方式に変更 | 中 | 低 | 中 | 低 | 高 | #263 / PR #264（マージ済み） |
| D-4 | P3 | lint エラー3件（setState in effect等）・警告7件 | 低 | 低 | 低 | 低 | 高 | 未 |
| D-5 | P3 | `tsx` が devDependencies に無く、CIが毎回 npx で取得 | 低 | 低 | 低 | 低 | 高 | 未 |
| D-6 | P3 | seo-analysis ワークフローが GITHUB_TOKEN で main に直接push | 低 | 中 | 低 | 中 | 中 | 未 |

## SEO
| ID | 優先 | 課題 | インパクト | 工数 | 緊急度 | リスク | 確度 | Issue/PR |
|---|---|---|---|---|---|---|---|---|
| S-1 | P2 | og-default.png が404、トップにcanonical無し | 中 | 低 | 中 | 低 | 高 | #259 / PR #262（マージ済み） |
| S-2 | P1 | 68URL中17しかインデックスされていない。未登録51URLの棚卸しと対処案 | 高 | 中 | 高 | 中 | 中 | #266（振り分け一覧 `docs/ai/INDEX-TRIAGE.md`。統合・noindexの実行はオーナー確認後に別PR。再登録を狙う記事の加筆は経営判断エージェントが判断） |
| S-3 | P1 | `/guide/paypay-overseas` CTR 1.1%（9.5位・282表示）のtitle/description改善 | 中 | 低 | 中 | 低 | 中 | 未 |
| S-4 | P1 | `/guide/travel-insurance-credit-card-chiebukuro` 2.0%（294表示）のtitle改善と加筆 | 中 | 低 | 中 | 低 | 中 | 未 |
| S-5 | P2 | `/compare/best-esim` 39位・0クリック。ビッグKW依存からの切り替え | 中 | 中 | 中 | 低 | 低 | 未 |
| S-6 | P2 | 4月から未更新の記事 約40本の鮮度更新（事実確認つき） | 中 | 高 | 中 | 低 | 中 | 未 |
| S-8 | P1 | noindex にした記事がサイトマップに残り、follow も止まる（`src/lib/seo.ts`・`sitemap.xml/route.ts`）。S-2 の noindex 実行前に直す | 中 | 低 | 中 | 低 | 高 | 未 |
| S-7 | P2 | `docs/seo-work-queue.md` の残タスク（A-1〜A-8、B-1〜B-3）との統合 | 中 | 中 | 中 | 低 | 中 | 既存キュー |
| S-21 | P2 | **12/8 夕：`/guide/kabeneko-setup` は PR #317 で公式の手順どおりに書き直し済み（7日判定12/15）。残りは overseas-remittance と travel-insurance。** 8〜20位リフレッシュのレビューで出た本文の古い数字：`/compare/overseas-remittance`（2026年4月時点・出典なし。Wise公式は「0.23%〜」）、`/guide/travel-insurance-credit-card-chiebukuro`（比較表に出典・確認日なし。楽天カードの付帯条件は公式で「募集型企画旅行の代金をカードで払う」、携行品損害が「-」）、`/guide/kabeneko-setup`（「21日間」→公式は「最長21日間」、方式名 Shadowsocks/V2Ray→公式は OpenConnect/VLESS） | 中 | 中 | 中 | 低 | 高 | PR #303 のレビュー |
| S-22 | P2 | 楽天記事の周辺で未確認の数字：（`affiliates.ts` のトリファは PR #308 で公式の値に直した）best-sim-number の LIBMO 980円・povo「180日に220円〜」、korea/vpn-chiebukuro のトリファ「$4.50〜」・KT SIM「約2,800円」。公式で確かめて直す | 中 | 低 | 中 | 低 | 高 | PR #305 のレビュー |
| S-23 | P3 | 楽天記事の追加案（公式で確かめられたら）：10GBは暦の月で数えるか（月をまたぐ旅行）、海外での着信・SMS受信の扱い、Rakuten最強プランの段階料金の一言説明、公式の目安からの1日あたりの使用量の試算。別のアプリ「VPNねこ」（Maple Labs）とかべネコの違いをトラブル記事で触れるか | 低 | 低 | 低 | 低 | 中 | PR #303・#305 のレビュー |
| S-24 | P2 | 星評価の撤去（S-19、PR #308）のレビューで範囲外とした表現：手を付けていない記事の「最強」「最高水準」「圧倒的」（surfshark-setup・streaming-vpn・overseas-remittance・instagram-twitter-vpn・epos-overseas-cashing など）、◎○△の評価記号、記事内リンクの「ランキング」の文言（hotel-wifi-safety・smartphone-settings・各国 net-guide・short-trip・banking-access・zoom-teams・vpn-free-trial・map-apps・kabeneko-trouble など）、`/compare/best-vpn` の日本のサーバー「206台」（公式は11/30時点で205台）、uae/esim-chiebukuro のトリファ料金が3通り、vietnam/esim-comparison の「Viettelのカバー範囲が最も安心」、china/vpn-chiebukuro の「中国で最も安定する」（知恵袋の声の引用元なし）。1本ずつ公式で確かめて直す | 中 | 中 | 中 | 低 | 高 | PR #308 のレビュー |
| S-25 | P1 | `/china/nordvpn-trouble` は PR #308 で難読化サーバー（NordWhisper）と中国の手動IKEv2/IPsecの記述だけ直した。結論の「難読化とプロトコル変更で大半は復旧」、Surfshark「月額$1.99〜」、かべネコ「GFW強化時でも接続できる確率が高い」「最適」は残る（S-20 の後半でまとめて直す）。`/china/esim-comparison` の「VPN不要」と通常のeSIMの比べ方も見直す | 中 | 中 | 中 | 低 | 高 | nordvpn-trouble はPR #314（12/8）で完了。esim-comparison の見直しは未 |

## 収益化・CRO
| ID | 優先 | 課題 | インパクト | 工数 | 緊急度 | リスク | 確度 | Issue/PR |
|---|---|---|---|---|---|---|---|---|
| R-1 | P1 | アフィリエイトクリック28日4件。CTA表示とクリックの計測精度を点検。`scripts/seo-analysis.ts` の `counts.ga4AffiliateClicks` がクリック数でなくサービス数を数えている不具合も含む（この不具合は12/3に修正、12/4以降の日次JSONから回数の合計） | 高 | 低 | 高 | 低 | 中 | 未 |
| R-2 | P1 | かべネコ関連記事（流入1位）のCTA配置・文言の改善。`/china/kabeneko-trouble` は90日で表示51・クリック1（12/3分析）。上部がNordVPN、中盤がかべネコ。測り方は `KPI.md` | 高 | 低 | 中 | 低 | 中 | 未 |
| R-3 | P4 | 渡航先×日数×用途の準備診断ツール | 中 | 高 | 低 | 中 | 低 | 未 |
| R-4 | P1 | 押されやすい台湾eSIM記事への内部リンクを増やす（12/3分析）。`/compare/best-vpn` は既に61記事からリンク済みなので対象外 | 中 | 低 | 中 | 低 | 中 | #281 / PR #282 |
| R-5 | P2 | GA4の数え漏れの疑い（travel-insurance記事：11月のGSCクリック6に対しGA4の表示は90日で2）。`layout.tsx` では gtag を beforeInteractive で定義していて、12/3に読んだ範囲では取りこぼす経路は見つからなかった。記事別にGSCとGA4を並べて調べる | 中 | 中 | 中 | 低 | 中 | 未 |
| R-6 | P3 | 内部リンクのクリックを数えるイベント `internal_link_click` が `src/lib/ga.ts` に定義だけあり、どこからも送られていない。送るようにすれば内部リンク施策の効果を直接測れる（サイトのコードの変更。GA4の設定は変えない） | 中 | 低 | 低 | 低 | 高 | 未 |
| R-7 | — | 12/3 オーナーが3件とも了承（「全て進めて」）。①日報の記事別・位置別：12/3 実装（`seo-analysis.ts`、`seo-report.ts`）②ASP側の記事別計測：12/3 実装（A8は id1=記事・id2=位置、Surfshark は aff_sub・aff_sub2。かべネコ・Wiseは公式の仕様が確かめられず対象外）③GA4キーイベント：12/3 affiliate_click を登録済み。元の内容：日次SEOレポートに記事別・位置別のクリックを足す（`scripts/seo-analysis.ts` はbotの設定ファイル）／ASP側で記事別に成果を分ける／GA4で affiliate_click をキーイベントにする | 中 | 低 | — | 低 | — | 未 |
| S-9 | P3 | `/compare/airalo-vs-trifa` の価格比較が「2026年4月時点」のまま。PR #282 では内部リンクだけ足し、鮮度チェックから外れないよう updatedAt は据え置いた。価格を公式で確かめ直す。あわせて「内部リンクの追加だけなら updatedAt を変えない」ルールの是非（`CLAUDE.md` の変更なのでオーナー確認） | 低 | 低 | 低 | 低 | 高 | #343 / PR #344（12/11 料金は公式で確かめ直し済み。updatedAt のルールはオーナー確認のまま） |
| S-10 | P2 | `/compare/rakuten-mobile-overseas` の比較ウィジェットで、かべネコVPNが「月額¥480〜」と出ている。HANDOFF の記録では公式の1か月プランは880円。12/3の本番確認で気づいた。公式で確かめてウィジェットのデータを直す（どのファイルから出ているか要確認） | 中 | 低 | 中 | 低 | 中 | 確認済み・修正不要（12/4）：表示は `src/lib/affiliates.ts` の `price`。公式料金表（12/1確認）の12ヶ月5,760円＝月480円で、「〜」つきの最安の月あたり額として正しい |
| S-11 | P1 | `/guide/paypay-overseas` が台湾を「Alipay+加盟店」で使えると書いているが、PayPay公式（「海外で利用する」・ヘルプ「海外支払いモードについて」、12/4確認）では台湾は**TWQR加盟店**が対象。海外事務手数料3.85％、日本国内での本人確認が必要、台湾のMRT・バスは不可、対象は韓国と台湾の2か所だけと読める（「10か国」の記述も要確認）。12/4追記：タイトル「対応10か国」・descriptionの「タイなど10か国」・表のタイ○も公式（韓国・台湾のみ）と食い違う。PR #287 で韓国・タイの net-guide は公式どおりに直したので、この記事だけが食い違っている。表示の多い記事なので事実確認つきで直す（3レビュー） | 高 | 中 | 中 | 低 | 高 | 完了（12/6、PR #291） |
| S-12 | P3 | かべネコの無料期間：CTAとヒーローは「21日間無料」、`/guide/kabeneko-review` の料金表の画像の説明は「2週間0円」。公式で確かめてそろえる | 中 | 低 | 低 | 低 | 中 | 未 |
| S-13 | P1 | `/taiwan/esim-chiebukuro`（台湾で検索3位前後・アフィリエイト成果の出た記事）の空港SIMの料金・FAQ・トリファの料金表記（ドル建て）を、PR #285 で `/taiwan/net-guide` に載せた公式情報（12/4確認：遠傳電信3日300・5日300・7日450・15日700台湾ドル、中華電信3日300・5日300・7日500・15日700、身分証2つ、中華電信は現金のみ、トリファの日数別料金）とそろえる。SEOレビューの提案：子記事に円換算の詳しい表を置き、ハブ（net-guide）の比較表は後で縮める。ハブのタイトルを広げるかも検討。net-guide は表を含めて約5,600字（SAT除く）で CLAUDE.md の4,500字を超えるが、独自の比較表が大半なので残した（ハブ記事の字数の例外を基準に書くかはオーナー確認）。3レビュー | 高 | 低 | 高 | 低 | 高 | 完了（12/8、PR #311） |
| S-26 | P2 | `/taiwan/net-guide` の整理（PR #311 のレビュー）：子記事と重なる料金表・FAQを縮める、133行目のリンク文言「台湾eSIMのおすすめと料金比較」を新しいタイトルに合わせる、身分証の説明に台湾大哥大を足す、「中華電信は台湾ドルの現金のみ」を公式で確かめ直す（今回の調べでは中華電信・遠傳電信の支払い方法を公式ページで確かめられなかった） | 中 | 低 | 中 | 低 | 高 | 未 |
| S-27 | P2 | 記事のサイドバーの見出しが、トリファのCTAの上でも「おすすめVPN」と出る（本番の `/taiwan/esim-chiebukuro` で確認、12/8）。サービスの種類に合った見出しにする（サイト全体の部品なので変更前にオーナー確認が要るか判断する） | 中 | 低 | 中 | 低 | 高 | 未 |
| S-28 | P3 | `/taiwan/esim-chiebukuro` の追加案：トリファ以外のeSIM（Airaloなど）の台湾の公式料金を同じ表に足す、heroImage、トリファの実名認証が済まないときの扱い（公式に記載があれば） | 低 | 低 | 中 | 低 | 中 | 未 |
| S-29 | P3 | `/china/nordvpn-trouble` の追加案（PR #314 の経営判断）：中国にすでにいて手動接続を作っていない人向けの節（公式で確かめられる範囲で）、NordVPNのブログ（難読化を勧める）とヘルプ（中国は手動IKEv2/IPsec）の食い違いの扱い、`/china/kabeneko-vs-nordvpn` との重なりの整理。かべネコの料金表ページ（wallcats.net/price_table/）が12/8にアクセス制限の表示 → 次の鮮度チェックで確かめ直す | 中 | 中 | 低 | 低 | 中 | 未 |
| S-30 | P1 | `/compare/streaming-vpn` へリンクしている約16記事に「VPNで日本の動画・radikoが見られる」趣旨の文や古いリンク文（「TVer・ABEMA・Netflix対応VPN」など）が残り、リンク先と逆のことを言っている（PR #320 のSEOレビュー・経営判断、12/9）。`/guide/japan-radio-abroad` を先に、続いて `/guide/nordvpn-setup`・`/thailand/netflix-vpn`・`/uae/whatsapp-line`・`/korea/vpn-chiebukuro`・`/korea/netflix-chiebukuro`・`/guide/surfshark-setup`・`/guide/expat-checklist`・各国の net-guide・`/taiwan/vpn-chiebukuro`・`/china/youtube-chiebukuro` を公式の案内に合わせる | 高 | 中 | 高 | 低 | 高 | 進行中（12/9 japan-radio-abroad 完了・PR #323、12/9夕 nordvpn-setup 完了・PR #326、12/10昼 expat-checklist 完了・PR #332。次は thailand/netflix-vpn・korea/netflix-chiebukuro だが2本とも INDEX-TRIAGE の noindex 候補でオーナー判断待ちなので、先に uae/whatsapp-line・korea/vpn-chiebukuro・guide/surfshark-setup・guide/expat-checklist など。12/10夕に確認：残りの uae/whatsapp-line・korea/vpn-chiebukuro は統合候補、guide/surfshark-setup は noindex 候補で、どれも INDEX-TRIAGE のオーナー判断待ち。判断が出るまで止める） |
| S-31 | P2 | 記事データの食い違い（PR #320、12/9）：`articles-data/batch-1.csv` の guide/japan-streaming-abroad は書き直した `/compare/streaming-vpn` と検索意図がかぶる。`batch-1.csv`・`article-list.md` の streaming-vpn の説明も古い（VPN推し）。記事生成のデータなので、直す・生成から外すはオーナー確認が要るか判断してから。`/taiwan/netflix-chiebukuro` の affiliateServices が nordvpn のまま（本文はVPNで動画を見ることを勧めていない）も見直す | 中 | 低 | 中 | 低 | 中 | 未 |
| S-32 | P3 | `/compare/streaming-vpn` の出典の鮮度（PR #320 の経営判断）：DAZN公式サイトの2記事は掲載年が書かれていない、Prime Videoのヘルプはファクトチェック側の取得が robots で止まり画面撮影で確認、radiko の2つ目のヘルプはURLなし（題名のみ）、Huluの英語ヘルプは2回目に開けなかった。次の鮮度チェックで読み直す。本文は表を含めて目安の4,500字を少し超えている可能性がある（quality-check は WARN の範囲、前例 #285・#317） | 低 | 低 | 中 | 低 | 中 | 未 |
| S-33 | P1 | 見出しにidが付かない（PR #326 のSEOレビュー、12/9）：`src/lib/mdx.ts` は rehype-slug を import しているが処理に使っていないため、記事の見出しに id が無い。サイドバーの目次（リンク先が `#`）と本文のページ内リンクが全記事で飛ばない。直すと全記事のHTMLが変わるので、単独のPRでSEOレビューを通し、目次の動作を本番で確かめる | 中 | 中 | 中 | 低 | 中 | 完了（12/10、Issue #328・PR #329）。本文中のページ内リンクは0件だった。残り：package.json の未使用の rehype-slug・rehype-autolink-headings を外す（別PR） |
| S-34 | P2 | `/compare/best-esim` がAiraloを「$3.50〜」「米ドル建てのため為替変動」と書き、表に◎○△が残る。12/11の `/compare/airalo-vs-trifa`（日本円を含む16通貨に対応、公式ヘルプ）と食い違う。Airaloの行を公式（12/11）に直し、記号を事実に置き換える。best-esim から airalo-vs-trifa へのアンカー「徹底比較」も新titleに合わせる | 中 | 低 | 中 | 低 | 高 | 済（12/11 PR #347） |
| S-14 | P1 | 状況表の部品（`src/components/article/ServiceAvailabilityTable.tsx`）が、△の行があると「△のサービスはVPNを使えば日本と同じように利用できます」と必ず表示する。12/4の本番の `/taiwan/net-guide` では△がABEMA・Netflix（公式はVPN経由は不可・制限あり）とPayPay（TWQR加盟店のみ）で、記事の本文と食い違う。全ての国別記事に出る定型文なので、直すかはオーナー確認（サイトの設計に当たるか） | 高 | 低 | 高 | 低 | 高 | 完了（12/4、PR #287）：オーナーの「正しい情報になるように進めて」で実施。注記を「△は条件つきで使えるサービス」に変え、韓国・タイ・ベトナム・UAEの△を公式情報に合わせた |
| S-15 | P2 | トリファのCTAの定型文「1GB ¥390〜」（`src/lib/affiliates.ts` の price と top・bottom の文言）。台湾のプランは公式で1日間1GB 690円から（12/4確認）なので、台湾の記事では本文と金額が合わない。国により最安が違うため、記事ごとに `text` を指定するか、定型文を「料金は国・日数による」にするかを決める | 中 | 低 | 中 | 低 | 中 | 未 |
| S-17 | P2 | 出典・確認日のない数字や断定（PR #287 のレビューで範囲外として指摘、12/4）：UAE `net-guide` の「VPNを使えばLINE通話・WhatsApp通話が使える場合がある」「LINE通話をする場合はVPNが必要」（UAEのVPN・VoIP規制を公式情報で確認）、タイ `net-guide` の銀行の海外送金「1回3,000〜5,000円」・Wise「0.5%〜」、韓国 `net-guide` の空港SIMカウンター「混雑時は30分以上並ぶ」。公式で確かめて出典を付けるか削る（3レビュー） | 中 | 低 | 中 | 低 | 高 | 未 |
| S-16 | P3 | 記事ページの右側の枠の見出しが「おすすめVPN」のまま、トリファ（eSIM）のボタンを出している（12/4、`/taiwan/net-guide` の本番で確認） | 低 | 低 | 低 | 低 | 低 | 未 |
| S-18 | P1 | NordVPN・Surfsharkの料金が古い（公式、12/6確認：NordVPN 2年Basic 月$2.99・1か月$14.99、Surfshark 2年Starter 月$2.09。サーバー6,700台以上）。本文に「$3.39」「$1.99」が残る記事が22本。PR #294 で best-vpn と `affiliates.ts`（比較表・サービスカード・SurfsharkのCTA文言）は直したので、22本の本文はボタンと金額が食い違っている。1本ずつ公式の確認日つきで直す（機械的な置換はしない）。12/7昼：`/china/kabeneko-vs-nordvpn` を完了（PR #297）。12/7夕：`/china/vpn-comparison` を完了（PR #300）。12/9夕：`/guide/nordvpn-setup` を完了（PR #326）。12/9時点で本文に「$3.39」「$1.99」が残る公開記事は15本。12/11朝：`/china/line-vpn` を完了（PR #338）。12/12朝：`/china/net-guide` を完了（PR #350）。残り13本（hotel-wifi-safety・surfshark-setup・uae/whatsapp-line・uae/net-guide・vietnam/vpn-chiebukuro・china の instagram-twitter-vpn・expat-net-chiebukuro・chatgpt-vpn（12/12 noindex）・zoom-teams・vpn-free-trial（12/12 vpn-comparison へ301で削除）・banking-access・short-trip、thailand/netflix-vpn。INDEX-TRIAGE の統合・noindex 候補が多い） | 中 | 中 | 高 | 低 | 高 | 進行中 |
| S-19 | P2 | 比較ページ・記事の比較表とサービスカードが `affiliates.ts` の rating（4.8・4.6・4.3）を星で、bestFor（「総合力No.1」「コスパ最強」）を表示している。根拠のない自作の評価（PR #294 のSEOレビュー、中）。出さない・公式の事実に置き換えるかは、サイト全体の表示の変更なのでオーナー確認 | 中 | 低 | 中 | 低 | 高 | 未 |
| S-20 | P1 | NordVPN公式ヘルプ（12/6〜7確認）は「中国では iOS・macOS・Android アプリが完全にブロック、手動IKEv2/IPsecで接続」「Windowsはアプリと手動接続の設定がブロック」と案内している。`/china/nordvpn-trouble`（「難読化サーバーとプロトコル変更で大半は復旧」）と `/china/vpn-comparison`（「111カ国・7,000台以上」「難読化で安定」、自作の productReview 評価）がこれと食い違う。`/guide/kabeneko-review` からのリンクの文言（「中国での安定性・速度・使い分け」）も新しい `/china/kabeneko-vs-nordvpn` に合わない（PR #297 のレビュー）。12/7夕：`/china/vpn-comparison` を完了（PR #300）。残りは `/china/nordvpn-trouble` と kabeneko-review のリンク文言。PR #300 では古い記述が残る `/china/nordvpn-trouble`・`/china/vpn-free-trial`・`/china/vpn-chiebukuro` への内部リンクを外したので、それぞれを直したら vpn-comparison から戻す（nordvpn-trouble → NordVPNの節、vpn-free-trial → 出発前の準備3、vpn-chiebukuro → 無料VPNのFAQ付近） | 中 | 中 | 高 | 低 | 高 | 後半はPR #314（12/8）で完了。残りは vpn-free-trial・vpn-chiebukuro を直したら vpn-comparison からリンクを戻すこと（S-18） |
