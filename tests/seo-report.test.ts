// 実行: npm run test:seo-report
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  type ReportInput,
  buildActions,
  expectedCtr,
  pageChanges,
  periods,
  renderReport,
  summaryNumbers,
  topMovers,
  totals,
} from "../scripts/lib/seo-report";

function page(p: string, clicks: number, impressions: number, position: number) {
  return { page: p, clicks, impressions, ctr: impressions ? clicks / impressions : 0, position };
}

function baseInput(over: Partial<ReportInput> = {}): ReportInput {
  return {
    generatedAt: "2026-12-01",
    current: { startDate: "2026-11-01", endDate: "2026-11-28" },
    previous: { startDate: "2026-10-04", endDate: "2026-10-31" },
    pages: [],
    prevPages: [],
    queries: [],
    ga4Clicks: [],
    ga4Views: [],
    coverage: [],
    content: {
      totalPublished: 0,
      publishedLast28d: 0,
      updatedLast28d: 0,
      draftCount: 0,
      stale: [],
      orphanPages: [],
    },
    ...over,
  };
}

test("periods: 3日前で区切り、前期間は直前の28日", () => {
  const { current, previous } = periods(new Date("2026-12-01T22:00:00Z"));
  assert.deepEqual(current, { startDate: "2026-11-01", endDate: "2026-11-28" });
  assert.deepEqual(previous, { startDate: "2026-10-04", endDate: "2026-10-31" });
});

test("totals: CTRと表示回数で重み付けした平均順位", () => {
  const t = totals([page("/a", 10, 100, 2), page("/b", 0, 300, 10)]);
  assert.equal(t.clicks, 10);
  assert.equal(t.impressions, 400);
  assert.equal(t.ctr, 0.025);
  assert.equal(t.position, 8);
});

test("totals: データなしは0", () => {
  assert.deepEqual(totals([]), { clicks: 0, impressions: 0, ctr: 0, position: 0 });
});

test("expectedCtr: 順位が下がるほど小さく、範囲外は0", () => {
  assert.ok(expectedCtr(1) > expectedCtr(3));
  assert.ok(expectedCtr(10) > expectedCtr(15));
  assert.ok(expectedCtr(15) > expectedCtr(40));
  assert.equal(expectedCtr(0), 0);
  assert.equal(expectedCtr(NaN), 0);
});

test("pageChanges/topMovers: 新規・消えたページも含めて増減を出す", () => {
  const changes = pageChanges(
    [page("/up", 10, 100, 5), page("/new", 3, 30, 9), page("", 1, 10, 3)],
    [page("/up", 2, 80, 6), page("/gone", 8, 50, 4), page("/", 1, 10, 3)]
  );
  const home = changes.find((c) => c.page === "/");
  assert.equal(home?.clickDelta, 0, "トップページの '' と '/' は同じページとして扱う");
  const { up, down } = topMovers(changes);
  assert.deepEqual(up.map((c) => c.page), ["/up", "/new"]);
  assert.deepEqual(down.map((c) => c.page), ["/gone"]);
});

test("buildActions: インデックス未登録が半分超なら最初に出す", () => {
  const input = baseInput({
    pages: [page("/low-ctr", 1, 400, 4)],
    coverage: [
      { date: "2026-11-30", total: 68, distribution: { 送信して登録されました: 17, "検出 - インデックス未登録": 36, "URL が Google に認識されていません": 15 } },
    ],
  });
  const actions = buildActions(input);
  assert.equal(actions[0].kind, "index");
  assert.match(actions[0].title, /51件/);
  assert.match(actions[0].detail, /検出 - インデックス未登録 36/);
  assert.equal(actions[1].kind, "ctr");
});

test("buildActions: 見積もりの大きい順、同じページは1回だけ", () => {
  const input = baseInput({
    pages: [
      page("/small", 0, 60, 6), // 60*0.04 = 2.4
      page("/big", 1, 500, 3), // 500*(0.10-0.002) ≈ 49
      page("/rank", 2, 200, 12), // CTR目安0.01 → ctr改善対象外、順位改善 7位→0.03
    ],
  });
  const actions = buildActions(input);
  assert.deepEqual(actions.map((a) => a.page), ["/big", "/rank", "/small"]);
  assert.equal(new Set(actions.map((a) => a.page)).size, actions.length);
});

test("buildActions: CTRが目安どおりなら出さない", () => {
  const input = baseInput({ pages: [page("/ok", 30, 300, 3)] });
  assert.deepEqual(buildActions(input), []);
});

test("buildActions: クリックが大きく落ちたページを出す", () => {
  const input = baseInput({
    pages: [page("/drop", 2, 40, 5)],
    prevPages: [page("/drop", 12, 60, 4)],
  });
  const actions = buildActions(input);
  assert.equal(actions[0].kind, "drop");
  assert.match(actions[0].detail, /12→2/);
});

test("renderReport: 冒頭に結論、主要指標と推移の表がある", () => {
  const input = baseInput({
    pages: [page("/a", 6, 300, 8), page("", 2, 50, 3)],
    prevPages: [page("/a", 3, 200, 9)],
    queries: [{ query: "vpn | 中国", page: "/a", clicks: 1, impressions: 90, ctr: 0.011, position: 8 }],
    ga4Views: [{ dimension: "かべネコVPN", count: 10 }],
    ga4Clicks: [{ dimension: "かべネコVPN", count: 1 }],
    coverage: [
      { date: "2026-11-23", total: 68, distribution: { 送信して登録されました: 16 } },
      { date: "2026-11-30", total: 68, distribution: { 送信して登録されました: 17 } },
    ],
  });
  const md = renderReport(input);
  const lines = md.split("\n");
  assert.equal(lines[0], "# SEO分析レポート — 2026-12-01");
  assert.ok(md.indexOf("## 結論") < md.indexOf("## 今週やること"));
  assert.match(md, /検索クリック:\*\* 8（前期間 3、\+167%）/);
  assert.match(md, /インデックス登録:\*\* 17\/68（25\.0%、前回比 \+1、2026-11-30時点）/);
  assert.match(md, /\| 総クリック数 \| 8 \| 3 \| \+5 \|/);
  assert.match(md, /\| 2026-11-30 \| 17 \| 68 \| 25\.0% \|/);
  assert.match(md, /`vpn \\\| 中国`/, "クエリはコード表記にし、表の中の | はエスケープする");
  assert.match(md, /\| かべネコVPN \| 10 \| 1 \| 10\.0% \|/);
  assert.ok(md.indexOf("2026-11-30 | 17") < md.indexOf("2026-11-23 | 16"), "推移は新しい順");
});

test("renderReport: 記事別・位置別の表と合計行", () => {
  const md = renderReport(
    baseInput({
      ga4Views: [{ dimension: "トリファ", count: 20 }, { dimension: "NordVPN", count: 10 }],
      ga4Clicks: [{ dimension: "トリファ", count: 2 }],
      ga4ByArticle: [
        { article: "taiwan/esim-chiebukuro", placement: "top", views: 12, clicks: 2 },
        { article: "taiwan/esim-chiebukuro", placement: "bottom", views: 8, clicks: 0 },
        { article: "china/net-guide", placement: "top", views: 10, clicks: 0 },
      ],
    })
  );
  assert.match(md, /\| \*\*合計\*\* \| 30 \| 2 \| 6\.7% \|/);
  assert.match(md, /### 記事別・位置別/);
  assert.match(md, /\| taiwan\/esim-chiebukuro \| top \| 12 \| 2 \| 16\.7% \|/);
  assert.ok(md.indexOf("| top | 12") < md.indexOf("| china/net-guide"), "クリックの多い順");
  assert.match(md, /位置ごとの合計: top 2\/22（9\.1%）、bottom 0\/8（0\.0%）/);
});

test("renderReport: データ取得失敗とデータなしでも落ちない", () => {
  const md = renderReport(baseInput({ gscError: "quota", ga4Error: "denied" }));
  assert.match(md, /Search Consoleのデータ取得に失敗/);
  assert.match(md, /GA4のデータ取得に失敗しました（denied）/);
  assert.match(md, /週次スナップショットがまだありません/);
  assert.match(md, /優先度の高い対応はありません/);
});

test("summaryNumbers: Slack通知用の値", () => {
  const s = summaryNumbers(
    baseInput({
      pages: [page("/a", 5, 100, 3)],
      prevPages: [page("/a", 7, 80, 3)],
      coverage: [{ date: "2026-11-30", total: 68, distribution: { 送信して登録されました: 17 } }],
    })
  );
  assert.equal(s.clicks, 5);
  assert.equal(s.gscOk, true);
  assert.equal(s.clicksDelta, "-2");
  assert.equal(s.impressionsDelta, "+20");
  assert.equal(s.ctr, "5.0%");
  assert.equal(s.indexed, "17/68");
  assert.match(s.topAction, /インデックス未登録 51件/);
});

test("buildActions: 20位より下でも表示が多ければ10位を目標に出す", () => {
  const actions = buildActions(baseInput({ pages: [page("/far", 0, 250, 38.9)] }));
  assert.equal(actions.length, 1);
  assert.equal(actions[0].kind, "rank");
  assert.match(actions[0].detail, /10位まで上がれば月\+5クリック/);
});

test("renderReport: 下落は見積もりではなく実際の減少として書く", () => {
  const md = renderReport(
    baseInput({ pages: [page("/drop", 8, 240, 9)], prevPages: [page("/drop", 29, 304, 8)] })
  );
  assert.match(md, /\/drop のクリック減少の原因を確認する\*\*（前期間より −21クリック）/);
});

test("summaryNumbers: GSC取得失敗はN/Aにして0と区別する", () => {
  const s = summaryNumbers(baseInput({ gscError: "quota" }));
  assert.equal(s.gscOk, false);
  assert.equal(s.clicksDelta, "N/A");
  assert.equal(s.ctr, "N/A");
});

test("インデックスの対象URLが0件でもNaNを出さない", () => {
  const input = baseInput({ coverage: [{ date: "2026-11-30", total: 0, distribution: {} }] });
  assert.doesNotMatch(renderReport(input), /NaN/);
  assert.equal(summaryNumbers(input).indexed, "N/A");
});

test("renderReport: クエリの改行・@・#・バッククォートで表やGitHubの表示が崩れない", () => {
  const md = renderReport(
    baseInput({ queries: [{ query: "a\nb @user #12 `x`", page: "/a", clicks: 0, impressions: 5, ctr: 0, position: 3 }] })
  );
  assert.match(md, /\| `a b @user #12 'x'` \|/);
});

test("topMovers: 上位5件までに絞る", () => {
  const cur = Array.from({ length: 8 }, (_, i) => page(`/p${i}`, i + 1, 10, 5));
  const { up } = topMovers(pageChanges(cur, []));
  assert.equal(up.length, 5);
  assert.equal(up[0].page, "/p7");
});

test("buildActions: 順位が低いページほど見積もりが大きくなることはない", () => {
  const est = (pos: number) =>
    buildActions(baseInput({ pages: [page("/x", 0, 300, pos)] })).find((a) => a.kind === "rank")?.missedClicks ?? 0;
  for (let pos = 8; pos < 50; pos += 0.5) {
    assert.ok(est(pos) + 1e-9 >= est(pos + 0.5), `${pos}位 < ${pos + 0.5}位`);
  }
});
