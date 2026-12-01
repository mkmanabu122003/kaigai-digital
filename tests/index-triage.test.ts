// 実行: npm run test:index-triage
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "fs";
import path from "path";
import {
  type TopicGroup,
  type UrlFacts,
  INDEXED,
  classify,
  countBy,
  inboundCounts,
  internalLinks,
  renderTriage,
  validateGroups,
} from "../scripts/lib/index-triage";
import { TOPIC_GROUPS } from "../scripts/lib/index-triage-groups";

const DETECTED = "検出 - インデックス未登録";

function facts(p: string, over: Partial<UrlFacts> = {}): UrlFacts {
  return {
    path: p,
    title: p,
    coverageState: DETECTED,
    lastCrawlTime: null,
    indexedSnapshots: 0,
    totalSnapshots: 10,
    maxImpressions90d: 0,
    chars: 3500,
    inboundBodyLinks: 3,
    ...over,
  };
}

const group: TopicGroup = { topic: "T", keeper: "/k", members: ["/m"], evidence: "同じ話題" };

function actionOf(rows: ReturnType<typeof classify>, p: string) {
  return rows.find((r) => r.path === p)?.action;
}

test("登録済みは維持", () => {
  const rows = classify([facts("/a", { coverageState: INDEXED })], []);
  assert.equal(rows[0].action, "keep");
});

test("重複グループの統合元は統合、統合先を持つ", () => {
  const rows = classify([facts("/k"), facts("/m", { chars: 1000 })], [group]);
  const m = rows.find((r) => r.path === "/m")!;
  assert.equal(m.action, "consolidate");
  assert.equal(m.target, "/k");
  assert.equal(actionOf(rows, "/k"), "expand", "統合先はnoindexにしない");
  assert.match(m.reason, /統合先も未登録/);
  assert.match(rows.find((r) => r.path === "/k")!.reason, /^重複記事の統合先/);
});

test("統合先が登録済みなら未登録の注記を付けない", () => {
  const rows = classify([facts("/k", { coverageState: INDEXED }), facts("/m")], [group]);
  const m = rows.find((r) => r.path === "/m")!;
  assert.equal(m.targetState, INDEXED);
  assert.doesNotMatch(m.reason, /統合先も未登録/);
});

test("統合元でも30表示以上あれば再登録を優先", () => {
  const rows = classify([facts("/k"), facts("/m", { maxImpressions90d: 30 })], [group]);
  assert.equal(actionOf(rows, "/m"), "recover");
});

test("統合先が記事一覧に無ければ統合しない", () => {
  const rows = classify([facts("/m")], [group]);
  assert.equal(actionOf(rows, "/m"), "expand");
});

test("登録履歴4回以上、または10表示以上で再登録", () => {
  const rows = classify(
    [facts("/h", { indexedSnapshots: 4 }), facts("/i", { maxImpressions90d: 10 }), facts("/j", { indexedSnapshots: 3, maxImpressions90d: 9 })],
    []
  );
  assert.equal(actionOf(rows, "/h"), "recover");
  assert.equal(actionOf(rows, "/i"), "recover");
  assert.notEqual(actionOf(rows, "/j"), "recover");
});

test("薄く、履歴・表示・ハブ性が無い記事だけnoindex候補", () => {
  const rows = classify(
    [
      facts("/thin", { chars: 2999 }),
      facts("/thick", { chars: 3000 }),
      facts("/hub", { chars: 2000, inboundBodyLinks: 10 }),
      facts("/k", { chars: 2000 }),
      facts("/once", { chars: 2000, indexedSnapshots: 1 }),
    ],
    [{ ...group, members: [] }]
  );
  assert.equal(actionOf(rows, "/thin"), "noindex");
  assert.equal(actionOf(rows, "/thick"), "expand");
  assert.equal(actionOf(rows, "/hub"), "expand");
  assert.equal(actionOf(rows, "/k"), "expand");
  assert.equal(actionOf(rows, "/once"), "expand");
});

test("validateGroups: 重複所属・keeperの入れ子を検出し、classifyは例外を出す", () => {
  const bad: TopicGroup[] = [
    { topic: "A", keeper: "/a", members: ["/x", "/a"], evidence: "" },
    { topic: "B", keeper: "/x", members: ["/x2"], evidence: "" },
    { topic: "C", keeper: "/c", members: ["/x2"], evidence: "" },
  ];
  const errors = validateGroups(bad);
  assert.equal(errors.length, 3);
  assert.throws(() => classify([], bad));
});

test("internalLinks: Markdownリンクとhrefを拾い、#・?・末尾/を除く", () => {
  const body = "[a](/china/net-guide#x) [b](/compare/best-vpn/) <a href=\"/guide/x?y=1\">c</a> [ext](https://e.com/a) [a2](/china/net-guide)";
  assert.deepEqual(internalLinks(body).sort(), ["/china/net-guide", "/compare/best-vpn", "/guide/x"]);
});

test("inboundCounts: リンク元記事数を数え、自己リンクと重複リンクは数えない", () => {
  const counts = inboundCounts(
    new Map([
      ["/a", "[x](/b) [y](/b) [self](/a)"],
      ["/b", "[x](/a)"],
      ["/c", "[x](/b) [n](/none)"],
    ])
  );
  assert.equal(counts.get("/a"), 1);
  assert.equal(counts.get("/b"), 2);
  assert.equal(counts.get("/c"), 0);
});

test("renderTriage: 件数と各区分の見出し、統合先、未実行の明記", () => {
  const rows = classify(
    [facts("/k"), facts("/m"), facts("/ok", { coverageState: INDEXED }), facts("/thin", { chars: 100 })],
    [group]
  );
  const md = renderTriage({
    generatedAt: "2026-12-01",
    coverageFile: "reports/data/coverage/2026-11-30.json",
    coverageFetchedAt: "2026-11-30T04:10:59Z",
    gscFrom: "2026-09-02",
    gscTo: "2026-12-01",
    nonArticle: [{ path: "/", coverageState: INDEXED }],
    missingFromCoverage: [],
    rows,
    groups: [group],
    indexTrend: [{ date: "2026-11-30", indexed: 1, total: 4 }],
  });
  assert.match(md, /記事 4本のうち登録 1本、未登録 3本/);
  assert.match(md, /統合 1本／noindex候補 1本／加筆して再登録を狙う 0本／残して強化 1本/);
  assert.match(md, /まだ何も実行していない/);
  assert.match(md, /\| `\/m` \| 検出-未登録 \| 0\/10 \| 0 \| 3500 \| 3 \| `\/k` \| 検出-未登録 \|/);
  assert.deepEqual(countBy(rows), { keep: 1, recover: 0, consolidate: 1, noindex: 1, expand: 1 });
});

test("TOPIC_GROUPS: 定義が矛盾せず、すべて公開済みの記事を指す", () => {
  assert.deepEqual(validateGroups(TOPIC_GROUPS), []);
  const content = path.join(process.cwd(), "src/content");
  const exists = (p: string) => {
    const seg = p.split("/").filter(Boolean);
    const rel = seg[0] === "compare" || seg[0] === "guide" ? seg.join("/") : ["countries", ...seg].join("/");
    return fs.existsSync(path.join(content, `${rel}.mdx`));
  };
  for (const g of TOPIC_GROUPS) {
    for (const p of [g.keeper, ...g.members]) assert.ok(exists(p), `${g.topic}: ${p} の記事が無い`);
  }
});
