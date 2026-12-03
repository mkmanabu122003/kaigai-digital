// 自動SEOレポートの集計と本文生成（純粋関数のみ。API呼び出しは scripts/seo-analysis.ts 側）
//
// レポートの読み手はサイトのオーナー。冒頭だけ読めば「数字がどう動いたか」と
// 「今週なにをやるか」が分かることを優先する。

export type GscPageRow = {
  page: string;
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
};

export type GscQueryRow = GscPageRow & { query: string };

export type Ga4Row = { dimension: string; count: number };
// 記事（article_slug）×位置（placement）ごとのCTA表示とクリック
export type Ga4BreakdownRow = { article: string; placement: string; views: number; clicks: number };

export type CoverageSnapshot = {
  date: string; // YYYY-MM-DD（ファイル名）
  total: number;
  distribution: Record<string, number>;
};

export type Period = { startDate: string; endDate: string };

export type ContentStats = {
  totalPublished: number;
  publishedLast28d: number;
  updatedLast28d: number;
  draftCount: number;
  stale: { page: string; daysSinceUpdate: number }[];
  orphanPages: string[];
};

export type Totals = {
  clicks: number;
  impressions: number;
  ctr: number;
  position: number; // 表示回数で重み付けした平均掲載順位
};

export type Action = {
  kind: "index" | "ctr" | "rank" | "drop";
  page?: string;
  title: string;
  detail: string;
  missedClicks: number; // 28日あたりの取りこぼし見積もり（index は 0）
};

export type ReportInput = {
  generatedAt: string; // YYYY-MM-DD
  current: Period;
  previous: Period;
  pages: GscPageRow[];
  prevPages: GscPageRow[];
  queries: GscQueryRow[];
  ga4Clicks: Ga4Row[];
  ga4Views: Ga4Row[];
  ga4ByArticle?: Ga4BreakdownRow[];
  coverage: CoverageSnapshot[]; // 古い順
  content: ContentStats;
  ga4Error?: string;
  gscError?: string;
};

export const INDEXED_STATE = "送信して登録されました";

// 掲載順位ごとのCTRの目安。業界の公開データをもとにした控えめな値で、
// 「どのページから手を付けるか」の順番づけにだけ使う（実績値ではない）。
const EXPECTED_CTR: number[] = [
  0, 0.28, 0.15, 0.1, 0.07, 0.05, 0.04, 0.03, 0.025, 0.02, 0.018,
];

export function expectedCtr(position: number): number {
  if (!Number.isFinite(position) || position <= 0) return 0;
  const p = Math.round(position);
  if (p <= 10) return EXPECTED_CTR[Math.max(1, p)];
  if (p <= 20) return 0.01;
  return 0.005;
}

export function normalizePage(page: string): string {
  return page === "" ? "/" : page;
}

export function totals(rows: GscPageRow[]): Totals {
  const clicks = rows.reduce((s, r) => s + r.clicks, 0);
  const impressions = rows.reduce((s, r) => s + r.impressions, 0);
  const weighted = rows.reduce((s, r) => s + r.position * r.impressions, 0);
  return {
    clicks,
    impressions,
    ctr: impressions > 0 ? clicks / impressions : 0,
    position: impressions > 0 ? weighted / impressions : 0,
  };
}

export type PageChange = {
  page: string;
  clicks: number;
  prevClicks: number;
  impressions: number;
  prevImpressions: number;
  clickDelta: number;
  impressionDelta: number;
};

export function pageChanges(cur: GscPageRow[], prev: GscPageRow[]): PageChange[] {
  const map = new Map<string, PageChange>();
  const get = (page: string): PageChange => {
    let c = map.get(page);
    if (!c) {
      c = {
        page,
        clicks: 0,
        prevClicks: 0,
        impressions: 0,
        prevImpressions: 0,
        clickDelta: 0,
        impressionDelta: 0,
      };
      map.set(page, c);
    }
    return c;
  };
  for (const r of cur) {
    const c = get(normalizePage(r.page));
    c.clicks += r.clicks;
    c.impressions += r.impressions;
  }
  for (const r of prev) {
    const c = get(normalizePage(r.page));
    c.prevClicks += r.clicks;
    c.prevImpressions += r.impressions;
  }
  for (const c of map.values()) {
    c.clickDelta = c.clicks - c.prevClicks;
    c.impressionDelta = c.impressions - c.prevImpressions;
  }
  return [...map.values()];
}

function byChange(a: PageChange, b: PageChange): number {
  return b.clickDelta - a.clickDelta || b.impressionDelta - a.impressionDelta;
}

export function topMovers(changes: PageChange[], n = 5): { up: PageChange[]; down: PageChange[] } {
  const up = changes
    .filter((c) => c.clickDelta > 0 || (c.clickDelta === 0 && c.impressionDelta > 0))
    .sort(byChange)
    .slice(0, n);
  const down = changes
    .filter((c) => c.clickDelta < 0 || (c.clickDelta === 0 && c.impressionDelta < 0))
    .sort((a, b) => byChange(b, a))
    .slice(0, n);
  return { up, down };
}

export function coverageIndexed(s: CoverageSnapshot): number {
  return s.distribution[INDEXED_STATE] || 0;
}

export function buildActions(input: ReportInput, limit = 5): Action[] {
  const actions: Action[] = [];

  // 1) インデックス未登録が多いときは、個別ページの調整より先に効く
  const latest = input.coverage[input.coverage.length - 1];
  if (latest && latest.total > 0) {
    const indexed = coverageIndexed(latest);
    const notIndexed = latest.total - indexed;
    if (indexed / latest.total < 0.5) {
      const breakdown = Object.entries(latest.distribution)
        .filter(([state]) => state !== INDEXED_STATE)
        .sort((a, b) => b[1] - a[1])
        .map(([state, n]) => `${state} ${n}`)
        .join("、");
      actions.push({
        kind: "index",
        title: `インデックス未登録 ${notIndexed}件を整理する`,
        detail: `登録済みは ${indexed}/${latest.total}。内訳: ${breakdown}。統合・加筆・内部リンク追加・noindex の候補を決める。`,
        missedClicks: 0,
      });
    }
  }

  // 2) 表示は多いのにCTRが順位の目安を大きく下回るページ
  for (const p of input.pages) {
    if (p.impressions < 50) continue;
    const exp = expectedCtr(p.position);
    if (p.ctr >= exp * 0.5) continue;
    const missed = p.impressions * (exp - p.ctr);
    if (missed < 1) continue;
    actions.push({
      kind: "ctr",
      page: normalizePage(p.page),
      title: `${normalizePage(p.page)} のtitleとdescriptionを見直す`,
      detail: `${p.impressions}回表示・CTR ${pct(p.ctr)}（${p.position.toFixed(1)}位の目安は ${pct(exp)}）`,
      missedClicks: missed,
    });
  }

  // 3) 8〜50位で表示がある。上位に上がれば伸びるページ（目標は5つ上、ただし3〜10位）
  for (const p of input.pages) {
    if (p.position < 8 || p.position > 50 || p.impressions < 30) continue;
    const target = Math.min(10, Math.max(3, Math.round(p.position) - 5));
    const missed = p.impressions * Math.max(0, expectedCtr(target) - p.ctr);
    if (missed < 1) continue;
    actions.push({
      kind: "rank",
      page: normalizePage(p.page),
      title: `${normalizePage(p.page)} の本文を強化して順位を上げる`,
      detail: `平均${p.position.toFixed(1)}位・${p.impressions}回表示。${target}位まで上がれば月+${Math.round(missed)}クリックが目安`,
      missedClicks: missed,
    });
  }

  // 4) 前の期間よりクリックが大きく落ちたページ
  for (const c of pageChanges(input.pages, input.prevPages)) {
    if (c.prevClicks < 5) continue;
    if (c.clickDelta > -Math.max(3, c.prevClicks * 0.3)) continue;
    actions.push({
      kind: "drop",
      page: c.page,
      title: `${c.page} のクリック減少の原因を確認する`,
      detail: `クリック ${c.prevClicks}→${c.clicks}、表示 ${c.prevImpressions}→${c.impressions}`,
      missedClicks: -c.clickDelta,
    });
  }

  // 同じページは見積もりが大きい方だけ残す
  const seen = new Set<string>();
  const index = actions.filter((a) => a.kind === "index");
  const rest = actions
    .filter((a) => a.kind !== "index")
    .sort((a, b) => b.missedClicks - a.missedClicks)
    .filter((a) => {
      if (!a.page) return true;
      if (seen.has(a.page)) return false;
      seen.add(a.page);
      return true;
    });
  return [...index, ...rest].slice(0, limit);
}

export function pct(v: number): string {
  return `${(v * 100).toFixed(1)}%`;
}

export function signed(n: number, digits = 0): string {
  const s = n.toFixed(digits);
  return n > 0 ? `+${s}` : s;
}

function changeRate(cur: number, prev: number): string {
  if (prev === 0) return cur === 0 ? "±0%" : "新規";
  return `${signed(((cur - prev) / prev) * 100)}%`;
}

function cell(s: string): string {
  return s.replace(/\|/g, "\\|").replace(/[\r\n]+/g, " ");
}

// 検索クエリは外部の文字列。@や#でGitHubのメンション・Issueリンクにならないようコード表記にする
function code(s: string): string {
  return "`" + cell(s).replace(/`/g, "'") + "`";
}

export type SummaryNumbers = {
  gscOk: boolean;
  clicks: number;
  clicksDelta: string; // 符号つき（例 "+3"）
  impressions: number;
  impressionsDelta: string;
  ctr: string;
  indexed: string; // 例 "17/68"（データなしは "N/A"）
  topAction: string;
};

export function summaryNumbers(input: ReportInput): SummaryNumbers {
  const cur = totals(input.pages);
  const prev = totals(input.prevPages);
  const latest = input.coverage[input.coverage.length - 1];
  const actions = buildActions(input, 1);
  const gscOk = !input.gscError;
  return {
    gscOk,
    clicks: cur.clicks,
    clicksDelta: gscOk ? signed(cur.clicks - prev.clicks) : "N/A",
    impressions: cur.impressions,
    impressionsDelta: gscOk ? signed(cur.impressions - prev.impressions) : "N/A",
    ctr: gscOk ? pct(cur.ctr) : "N/A",
    indexed: latest && latest.total > 0 ? `${coverageIndexed(latest)}/${latest.total}` : "N/A",
    topAction: actions[0]?.title || "なし",
  };
}

export function renderReport(input: ReportInput): string {
  const cur = totals(input.pages);
  const prev = totals(input.prevPages);
  const actions = buildActions(input);
  const movers = topMovers(pageChanges(input.pages, input.prevPages));
  const latestCov = input.coverage[input.coverage.length - 1];
  const prevCov = input.coverage[input.coverage.length - 2];

  let md = `# SEO分析レポート — ${input.generatedAt}\n\n`;
  md += `対象: ${input.current.startDate}〜${input.current.endDate}（28日間）。比較: ${input.previous.startDate}〜${input.previous.endDate}。\n\n`;

  if (input.gscError) {
    md += `> ⚠️ Search Consoleのデータ取得に失敗したため、検索の数字は空です（${cell(input.gscError)}）。\n\n`;
  }

  // ── 結論 ──
  md += `## 結論\n\n`;
  md += `- **検索クリック:** ${cur.clicks}（前期間 ${prev.clicks}、${changeRate(cur.clicks, prev.clicks)}）。表示 ${cur.impressions}（${changeRate(cur.impressions, prev.impressions)}）、CTR ${pct(cur.ctr)}。\n`;
  if (latestCov && latestCov.total > 0) {
    const idx = coverageIndexed(latestCov);
    const delta = prevCov ? `、前回比 ${signed(idx - coverageIndexed(prevCov))}` : "";
    md += `- **インデックス登録:** ${idx}/${latestCov.total}（${pct(idx / latestCov.total)}${delta}、${latestCov.date}時点）。\n`;
  } else {
    md += `- **インデックス登録:** 週次スナップショットがまだありません。\n`;
  }
  md += `- **今週の最優先:** ${actions[0]?.title || "大きな課題は見つかりませんでした"}。\n\n`;

  // ── 今週やること ──
  md += `## 今週やること\n\n`;
  if (actions.length === 0) {
    md += `優先度の高い対応はありません。\n\n`;
  } else {
    actions.forEach((a, i) => {
      const est =
        a.kind === "drop"
          ? `（前期間より −${Math.round(a.missedClicks)}クリック）`
          : a.missedClicks >= 1
            ? `（見積もり 月+${Math.round(a.missedClicks)}クリック）`
            : "";
      md += `${i + 1}. **${a.title}**${est}：${a.detail}\n`;
    });
    md += `\nクリックの見積もりは掲載順位ごとの一般的なCTRをもとにした目安で、順番づけのためのものです。\n\n`;
  }

  // ── 主要指標 ──
  md += `## 主要指標（前の28日間との比較）\n\n`;
  md += `| 指標 | 今期 | 前期 | 増減 |\n|------|------|------|------|\n`;
  md += `| 総クリック数 | ${cur.clicks} | ${prev.clicks} | ${signed(cur.clicks - prev.clicks)} |\n`;
  md += `| 総表示回数 | ${cur.impressions} | ${prev.impressions} | ${signed(cur.impressions - prev.impressions)} |\n`;
  md += `| 平均CTR | ${pct(cur.ctr)} | ${pct(prev.ctr)} | ${signed((cur.ctr - prev.ctr) * 100, 1)}pt |\n`;
  md += `| 平均掲載順位 | ${cur.position.toFixed(1)} | ${prev.position.toFixed(1)} | ${signed(cur.position - prev.position, 1)} |\n\n`;

  // ── インデックス推移 ──
  md += `## インデックス登録の推移（週次）\n\n`;
  if (input.coverage.length === 0) {
    md += `データなし（Weekly Index Coverage Check の実行待ち）。\n\n`;
  } else {
    md += `| 日付 | 登録済み | 対象URL | 登録率 | 未登録の内訳 |\n|------|---------|--------|-------|-------------|\n`;
    for (const s of input.coverage.slice(-8).reverse()) {
      const idx = coverageIndexed(s);
      const other = Object.entries(s.distribution)
        .filter(([state]) => state !== INDEXED_STATE)
        .sort((a, b) => b[1] - a[1])
        .map(([state, n]) => `${state} ${n}`)
        .join(" / ");
      md += `| ${s.date} | ${idx} | ${s.total} | ${s.total > 0 ? pct(idx / s.total) : "-"} | ${cell(other)} |\n`;
    }
    md += `\n`;
  }

  // ── 伸びた／落ちたページ ──
  md += `## 伸びたページ・落ちたページ\n\n`;
  if (movers.up.length === 0 && movers.down.length === 0) {
    md += `大きな変化はありません。\n\n`;
  } else {
    md += `| | ページ | クリック | 表示 |\n|---|--------|---------|------|\n`;
    for (const c of movers.up) {
      md += `| ↑ | ${cell(c.page)} | ${c.prevClicks}→${c.clicks} | ${c.prevImpressions}→${c.impressions} |\n`;
    }
    for (const c of movers.down) {
      md += `| ↓ | ${cell(c.page)} | ${c.prevClicks}→${c.clicks} | ${c.prevImpressions}→${c.impressions} |\n`;
    }
    md += `\n`;
  }

  // ── 検索クエリ ──
  md += `## 検索クエリ TOP10（表示回数順）\n\n`;
  const topQueries = [...input.queries].sort((a, b) => b.impressions - a.impressions).slice(0, 10);
  if (topQueries.length === 0) {
    md += `データなし。\n\n`;
  } else {
    md += `| クエリ | ページ | クリック | 表示 | CTR | 順位 |\n|--------|--------|---------|------|-----|------|\n`;
    for (const q of topQueries) {
      md += `| ${code(q.query)} | ${cell(normalizePage(q.page))} | ${q.clicks} | ${q.impressions} | ${pct(q.ctr)} | ${q.position.toFixed(1)} |\n`;
    }
    md += `\n`;
  }

  // ── ページ ──
  md += `## ページ TOP10（クリック順）\n\n`;
  const topPages = [...input.pages]
    .sort((a, b) => b.clicks - a.clicks || b.impressions - a.impressions)
    .slice(0, 10);
  if (topPages.length === 0) {
    md += `データなし。\n\n`;
  } else {
    md += `| ページ | クリック | 表示 | CTR | 順位 |\n|--------|---------|------|-----|------|\n`;
    for (const p of topPages) {
      md += `| ${cell(normalizePage(p.page))} | ${p.clicks} | ${p.impressions} | ${pct(p.ctr)} | ${p.position.toFixed(1)} |\n`;
    }
    md += `\n`;
  }

  // ── アフィリエイト ──
  md += `## アフィリエイト導線（GA4）\n\n`;
  if (input.ga4Error) {
    md += `GA4のデータ取得に失敗しました（${cell(input.ga4Error)}）。\n\n`;
  } else if (input.ga4Clicks.length === 0 && input.ga4Views.length === 0) {
    md += `CTAの表示・クリックの記録がありません。計測が動いているか確認が必要です。\n\n`;
  } else {
    const services = new Set([...input.ga4Views, ...input.ga4Clicks].map((r) => r.dimension));
    const rows = [...services].map((s) => {
      const views = input.ga4Views.find((r) => r.dimension === s)?.count || 0;
      const clicks = input.ga4Clicks.find((r) => r.dimension === s)?.count || 0;
      return { s, views, clicks };
    });
    rows.sort((a, b) => b.clicks - a.clicks || b.views - a.views);
    md += `| サービス | CTA表示 | クリック | クリック率 |\n|----------|--------|---------|-----------|\n`;
    for (const r of rows) {
      md += `| ${cell(r.s)} | ${r.views} | ${r.clicks} | ${r.views > 0 ? pct(r.clicks / r.views) : "-"} |\n`;
    }
    const totalViews = rows.reduce((a, r) => a + r.views, 0);
    const totalClicks = rows.reduce((a, r) => a + r.clicks, 0);
    md += `| **合計** | ${totalViews} | ${totalClicks} | ${totalViews > 0 ? pct(totalClicks / totalViews) : "-"} |\n`;
    md += `\n`;
    md += renderArticleBreakdown(input.ga4ByArticle || []);
  }

  // ── 記事の運用 ──
  const c = input.content;
  md += `## 記事の運用\n\n`;
  md += `- 公開記事 ${c.totalPublished}本、過去28日の新規 ${c.publishedLast28d}本・更新 ${c.updatedLast28d}本、下書き ${c.draftCount}本。\n`;
  md += `- 90日以上更新していない記事: ${c.stale.length}本`;
  if (c.stale.length > 0) {
    const oldest = [...c.stale].sort((a, b) => b.daysSinceUpdate - a.daysSinceUpdate).slice(0, 5);
    md += `（古い順: ${oldest.map((s) => `${s.page} ${s.daysSinceUpdate}日`).join("、")}）`;
  }
  md += `。\n`;
  md += `- 本文から内部リンクがない記事: ${c.orphanPages.length}本`;
  if (c.orphanPages.length > 0) md += `（${c.orphanPages.slice(0, 5).join("、")}${c.orphanPages.length > 5 ? " ほか" : ""}）`;
  md += `。\n\n`;

  md += `---\n`;
  md += `Search Consoleは直近2〜3日のデータが確定しないため、集計は${input.current.endDate}までです。このPRはレポートの置き場で、マージは不要です。毎日上書きされます。\n`;

  return md;
}

// ─── 集計期間 ───

function ymd(d: Date): string {
  return d.toISOString().split("T")[0];
}

function addDays(d: Date, n: number): Date {
  const r = new Date(d);
  r.setUTCDate(r.getUTCDate() + n);
  return r;
}

// Search Console の直近2〜3日は確定前なので、集計の終わりを lagDays 日前にする。
// 前期間は今期の直前の同じ日数。
export function periods(
  now: Date,
  days = 28,
  lagDays = 3
): { current: Period; previous: Period } {
  const end = addDays(now, -lagDays);
  const start = addDays(end, -(days - 1));
  const prevEnd = addDays(start, -1);
  const prevStart = addDays(prevEnd, -(days - 1));
  return {
    current: { startDate: ymd(start), endDate: ymd(end) },
    previous: { startDate: ymd(prevStart), endDate: ymd(prevEnd) },
  };
}

// 記事別・位置別の表。クリックの多い順、同数なら表示の多い順に上位 ARTICLE_ROWS 行。
// 位置ごとの合計も添える（どの位置のボタンが押されているかを見るため）。
const ARTICLE_ROWS = 15;
export function renderArticleBreakdown(rows: Ga4BreakdownRow[]): string {
  if (rows.length === 0) return "";
  let md = `### 記事別・位置別\n\n`;
  const sorted = [...rows].sort((a, b) => b.clicks - a.clicks || b.views - a.views);
  md += `| 記事 | 位置 | CTA表示 | クリック | クリック率 |\n|------|------|--------|---------|-----------|\n`;
  for (const r of sorted.slice(0, ARTICLE_ROWS)) {
    md += `| ${cell(r.article)} | ${cell(r.placement)} | ${r.views} | ${r.clicks} | ${r.views > 0 ? pct(r.clicks / r.views) : "-"} |\n`;
  }
  if (sorted.length > ARTICLE_ROWS) md += `\nほか${sorted.length - ARTICLE_ROWS}行は日次JSONの \`ga4.byArticle\` にある。\n`;
  const byPlacement = new Map<string, { views: number; clicks: number }>();
  for (const r of rows) {
    const t = byPlacement.get(r.placement) || { views: 0, clicks: 0 };
    t.views += r.views;
    t.clicks += r.clicks;
    byPlacement.set(r.placement, t);
  }
  const placements = [...byPlacement.entries()].sort((a, b) => b[1].views - a[1].views);
  md += `\n位置ごとの合計: ${placements
    .map(([p, t]) => `${p} ${t.clicks}/${t.views}（${t.views > 0 ? pct(t.clicks / t.views) : "-"}）`)
    .join("、")}\n\n`;
  return md;
}
