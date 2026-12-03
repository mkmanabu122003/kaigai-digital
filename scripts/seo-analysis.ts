import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { config } from "dotenv";
import { google } from "googleapis";
import { BetaAnalyticsDataClient } from "@google-analytics/data";
import {
  type ContentStats,
  type CoverageSnapshot,
  type Ga4BreakdownRow,
  type Ga4Row,
  type GscPageRow,
  type GscQueryRow,
  type Period,
  type ReportInput,
  periods,
  renderReport,
  summaryNumbers,
} from "./lib/seo-report";

config({ path: path.join(process.cwd(), ".env.local") });

// ─── Config ───

const DRY_RUN = process.argv.includes("--dry-run");
const SITE_URL = "https://kaigai-digital.com";
const GSC_SITE_URL = "sc-domain:kaigai-digital.com";
const GA4_PROPERTY_ID = process.env.GA4_PROPERTY_ID || "529332559";
const CONTENT_DIR = path.join(process.cwd(), "src/content");
const REPORT_DIR = path.join(process.cwd(), "reports");
const DATA_DIR = path.join(REPORT_DIR, "data");
const COVERAGE_DIR = path.join(DATA_DIR, "coverage");
const PERIOD_DAYS = 28;

function ymd(d: Date): string {
  return d.toISOString().split("T")[0];
}

// ─── Auth ───

function getAuth() {
  const scopes = [
    "https://www.googleapis.com/auth/webmasters.readonly",
    "https://www.googleapis.com/auth/analytics.readonly",
  ];
  const keyEnv = process.env.GOOGLE_SERVICE_ACCOUNT_KEY_JSON;
  if (keyEnv) {
    return new google.auth.GoogleAuth({ credentials: JSON.parse(keyEnv), scopes });
  }

  const keyFile = (process.env.GOOGLE_SERVICE_ACCOUNT_KEY || "").replace(
    /^~/,
    process.env.HOME || ""
  );
  if (keyFile && fs.existsSync(keyFile)) {
    return new google.auth.GoogleAuth({ keyFile, scopes });
  }

  throw new Error(
    "No credentials found. Set GOOGLE_SERVICE_ACCOUNT_KEY_JSON or GOOGLE_SERVICE_ACCOUNT_KEY"
  );
}

type Auth = InstanceType<typeof google.auth.GoogleAuth>;

// ─── GSC Data ───

async function fetchGscPages(auth: Auth, period: Period): Promise<GscPageRow[]> {
  const searchconsole = google.searchconsole({ version: "v1", auth });
  const res = await searchconsole.searchanalytics.query({
    siteUrl: GSC_SITE_URL,
    requestBody: { ...period, dimensions: ["page"], rowLimit: 500 },
  });
  return (res.data.rows || []).map((row) => ({
    page: (row.keys?.[0] || "").replace(SITE_URL, ""),
    clicks: row.clicks || 0,
    impressions: row.impressions || 0,
    ctr: row.ctr || 0,
    position: row.position || 0,
  }));
}

async function fetchGscQueries(auth: Auth, period: Period): Promise<GscQueryRow[]> {
  const searchconsole = google.searchconsole({ version: "v1", auth });
  const res = await searchconsole.searchanalytics.query({
    siteUrl: GSC_SITE_URL,
    requestBody: { ...period, dimensions: ["query", "page"], rowLimit: 1000 },
  });
  return (res.data.rows || []).map((row) => ({
    query: row.keys?.[0] || "",
    page: (row.keys?.[1] || "").replace(SITE_URL, ""),
    clicks: row.clicks || 0,
    impressions: row.impressions || 0,
    ctr: row.ctr || 0,
    position: row.position || 0,
  }));
}

// ─── GA4 Data ───

async function fetchGa4Events(
  auth: Auth,
  period: Period,
  eventName: string,
  dimension: string
): Promise<Ga4Row[]> {
  const credentials = auth.jsonContent || (await auth.getCredentials());
  const client = new BetaAnalyticsDataClient({
    credentials: credentials as { client_email: string; private_key: string },
  });

  const [response] = await client.runReport({
    property: `properties/${GA4_PROPERTY_ID}`,
    dateRanges: [period],
    dimensions: [{ name: dimension }],
    metrics: [{ name: "eventCount" }],
    dimensionFilter: {
      filter: {
        fieldName: "eventName",
        stringFilter: { matchType: "EXACT", value: eventName },
      },
    },
    orderBys: [{ metric: { metricName: "eventCount" }, desc: true }],
    limit: 50,
  });

  return (response.rows || []).map((row) => ({
    dimension: row.dimensionValues?.[0]?.value || "(not set)",
    count: parseInt(row.metricValues?.[0]?.value || "0", 10),
  }));
}

// 記事（article_slug）×位置（placement）ごとの affiliate_click と cta_view
async function fetchGa4ByArticle(auth: Auth, period: Period): Promise<Ga4BreakdownRow[]> {
  const credentials = auth.jsonContent || (await auth.getCredentials());
  const client = new BetaAnalyticsDataClient({
    credentials: credentials as { client_email: string; private_key: string },
  });

  const [response] = await client.runReport({
    property: `properties/${GA4_PROPERTY_ID}`,
    dateRanges: [period],
    dimensions: [
      { name: "customEvent:article_slug" },
      { name: "customEvent:placement" },
      { name: "eventName" },
    ],
    metrics: [{ name: "eventCount" }],
    dimensionFilter: {
      filter: {
        fieldName: "eventName",
        inListFilter: { values: ["affiliate_click", "cta_view"] },
      },
    },
    limit: 1000,
  });

  const map = new Map<string, Ga4BreakdownRow>();
  for (const row of response.rows || []) {
    const article = row.dimensionValues?.[0]?.value || "(not set)";
    const placement = row.dimensionValues?.[1]?.value || "(not set)";
    const event = row.dimensionValues?.[2]?.value;
    const count = parseInt(row.metricValues?.[0]?.value || "0", 10);
    const key = `${article}\u0000${placement}`;
    const r = map.get(key) || { article, placement, views: 0, clicks: 0 };
    if (event === "affiliate_click") r.clicks += count;
    else r.views += count;
    map.set(key, r);
  }
  return [...map.values()];
}

// ─── Issues（スナップショット保存用。従来と同じ形式） ───

type Issue = {
  type: "ctr_low" | "rank_opportunity" | "no_clicks" | "stale" | "cta_low";
  page: string;
  detail: string;
  severity: "high" | "medium" | "low";
  suggestion: string;
};

function analyzeGsc(pages: GscPageRow[]): Issue[] {
  const issues: Issue[] = [];
  for (const p of pages) {
    if (p.impressions >= 50 && p.ctr < 0.03) {
      issues.push({
        type: "ctr_low",
        page: p.page,
        detail: `CTR ${(p.ctr * 100).toFixed(1)}% (${p.clicks}clicks / ${p.impressions}imp)`,
        severity: p.impressions >= 200 ? "high" : "medium",
        suggestion: "title/descriptionの最適化でCTR改善余地あり",
      });
    }
    if (p.position >= 5 && p.position <= 20 && p.impressions >= 30) {
      issues.push({
        type: "rank_opportunity",
        page: p.page,
        detail: `平均順位 ${p.position.toFixed(1)}位 (${p.impressions}imp)`,
        severity: p.position <= 10 ? "high" : "medium",
        suggestion: "コンテンツ強化で上位表示の可能性",
      });
    }
    if (p.impressions >= 20 && p.clicks === 0) {
      issues.push({
        type: "no_clicks",
        page: p.page,
        detail: `${p.impressions}回表示、クリック0`,
        severity: "medium",
        suggestion: "titleの訴求力を改善",
      });
    }
  }
  return issues;
}

// ─── Content ───

function getAllMdxFiles(dir: string): string[] {
  const files: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...getAllMdxFiles(full));
    else if (entry.name.endsWith(".mdx")) files.push(full);
  }
  return files;
}

// countries/<国>/<slug>.mdx は /<国>/<slug>、compare・guide はディレクトリ名つき
function contentUrlPath(file: string): string {
  const rel = path.relative(CONTENT_DIR, file).replace(/\.mdx$/, "");
  return rel.startsWith("countries/") ? "/" + rel.replace(/^countries\//, "") : "/" + rel;
}

function computeContentStats(now: Date): ContentStats {
  const cutoff = new Date(now.getTime() - PERIOD_DAYS * 86400000);
  let totalPublished = 0;
  let publishedLast28d = 0;
  let updatedLast28d = 0;
  const stale: ContentStats["stale"] = [];
  const articlePaths: string[] = [];
  const incoming = new Map<string, number>();
  const bodies: string[] = [];

  for (const dir of ["countries", "compare", "guide"]) {
    const fullDir = path.join(CONTENT_DIR, dir);
    if (!fs.existsSync(fullDir)) continue;
    for (const file of getAllMdxFiles(fullDir)) {
      totalPublished++;
      const { data, content: body } = matter(fs.readFileSync(file, "utf-8"));
      const urlPath = contentUrlPath(file);
      if (data.publishedAt && new Date(data.publishedAt) >= cutoff) publishedLast28d++;
      if (data.updatedAt) {
        const u = new Date(data.updatedAt);
        if (u >= cutoff) updatedLast28d++;
        const days = Math.floor((now.getTime() - u.getTime()) / 86400000);
        if (days >= 90) stale.push({ page: urlPath, daysSinceUpdate: days });
      }
      articlePaths.push(urlPath);
      incoming.set(urlPath, 0);
      bodies.push(body);
    }
  }

  const linkRegex = /\]\((\/[^)]+)\)/g;
  for (const body of bodies) {
    let m: RegExpExecArray | null;
    while ((m = linkRegex.exec(body)) !== null) {
      const target = m[1].replace(/#.*$/, "").replace(/\/$/, "");
      if (incoming.has(target)) incoming.set(target, (incoming.get(target) || 0) + 1);
    }
  }

  const draftsDir = path.join(CONTENT_DIR, "drafts");
  return {
    totalPublished,
    publishedLast28d,
    updatedLast28d,
    draftCount: fs.existsSync(draftsDir) ? getAllMdxFiles(draftsDir).length : 0,
    stale,
    orphanPages: articlePaths.filter((p) => (incoming.get(p) || 0) === 0),
  };
}

function loadCoverage(): CoverageSnapshot[] {
  if (!fs.existsSync(COVERAGE_DIR)) return [];
  return fs
    .readdirSync(COVERAGE_DIR)
    .filter((f) => /^\d{4}-\d{2}-\d{2}\.json$/.test(f))
    .sort()
    .map((f) => {
      const d = JSON.parse(fs.readFileSync(path.join(COVERAGE_DIR, f), "utf-8"));
      return { date: f.replace(".json", ""), total: d.total || 0, distribution: d.distribution || {} };
    });
}

function sumCount(rows: Ga4Row[]): number {
  return rows.reduce((a, r) => a + r.count, 0);
}

function errorMessage(e: unknown): string {
  return e instanceof Error ? e.message : String(e);
}

// ─── Main ───

async function main() {
  console.log("🔍 SEO分析を開始...\n");

  const now = new Date();
  const { current, previous } = periods(now, PERIOD_DAYS);
  const auth = getAuth();

  console.log(`📊 GSC 取得中（${current.startDate}〜${current.endDate} と前期間）...`);
  let pages: GscPageRow[] = [];
  let prevPages: GscPageRow[] = [];
  let queries: GscQueryRow[] = [];
  let gscError: string | undefined;
  try {
    [pages, prevPages, queries] = await Promise.all([
      fetchGscPages(auth, current),
      fetchGscPages(auth, previous),
      fetchGscQueries(auth, current),
    ]);
    console.log(`  ✅ ${pages.length}ページ（前期間 ${prevPages.length}）, ${queries.length}クエリ`);
  } catch (e) {
    gscError = errorMessage(e);
    console.error(`  ❌ GSCデータ取得失敗: ${gscError}`);
  }

  console.log("📊 GA4 アフィリエイトデータ取得中...");
  let ga4Clicks: Ga4Row[] = [];
  let ga4Views: Ga4Row[] = [];
  let ga4ByArticle: Ga4BreakdownRow[] = [];
  let ga4Error: string | undefined;
  try {
    ga4Clicks = await fetchGa4Events(auth, current, "affiliate_click", "customEvent:service_name");
    ga4Views = await fetchGa4Events(auth, current, "cta_view", "customEvent:service_name");
    ga4ByArticle = await fetchGa4ByArticle(auth, current);
    console.log(
      `  ✅ クリック${sumCount(ga4Clicks)}回, 表示${sumCount(ga4Views)}回（${ga4Clicks.length}サービス、記事×位置 ${ga4ByArticle.length}行）`
    );
  } catch (e) {
    ga4Error = errorMessage(e);
    console.error(`  ❌ GA4データ取得失敗: ${ga4Error}`);
  }

  const content = computeContentStats(now);
  const input: ReportInput = {
    generatedAt: ymd(now),
    current,
    previous,
    pages,
    prevPages,
    queries,
    ga4Clicks,
    ga4Views,
    ga4ByArticle,
    coverage: loadCoverage(),
    content,
    gscError,
    ga4Error,
  };

  const report = renderReport(input);
  const issues: Issue[] = [
    ...analyzeGsc(pages),
    ...content.stale.map(
      (s): Issue => ({
        type: "stale",
        page: s.page,
        detail: `${s.daysSinceUpdate}日前に更新`,
        severity: s.daysSinceUpdate >= 180 ? "high" : "medium",
        suggestion: "updatedAt更新 + コンテンツ鮮度チェック",
      })
    ),
  ];

  fs.mkdirSync(DATA_DIR, { recursive: true });
  const today = ymd(now);
  const reportPath = path.join(REPORT_DIR, `seo-${today}.md`);
  fs.writeFileSync(reportPath, report);
  console.log(`\n📄 レポート出力: ${reportPath}`);

  // 時系列分析用の生データ（従来の項目に previousPeriod と prevPages を追加）
  const snapshot = {
    fetchedAt: now.toISOString(),
    period: { days: PERIOD_DAYS, ...current },
    previousPeriod: previous,
    counts: {
      gscPages: pages.length,
      gscQueries: queries.length,
      // 2026-12-04 から回数の合計（それまではサービスの数を入れていた）
      ga4AffiliateClicks: sumCount(ga4Clicks),
      ga4CtaViews: sumCount(ga4Views),
      issues: issues.length,
    },
    gsc: { pages, queries, prevPages },
    ga4: { affiliateClicks: ga4Clicks, ctaViews: ga4Views, byArticle: ga4ByArticle },
    issues,
  };
  // GSCが取れなかった日は空のデータで時系列を汚さないよう保存しない
  if (gscError) {
    console.error("⚠️  GSCデータ取得に失敗したため、マスタデータは保存しません");
  } else {
    const dataPath = path.join(DATA_DIR, `${today}.json`);
    fs.writeFileSync(dataPath, JSON.stringify(snapshot, null, 2));
    console.log(`🗄️  マスタデータ保存: ${dataPath}`);
  }

  if (DRY_RUN) {
    console.log("\n[DRY RUN] レポートのみ出力。");
    console.log(report);
    return;
  }

  if (process.env.GITHUB_OUTPUT) {
    const s = summaryNumbers(input);
    const lines = [
      `report_path=${reportPath}`,
      `gsc_ok=${s.gscOk}`,
      `clicks=${s.clicks}`,
      `clicks_delta=${s.clicksDelta}`,
      `impressions=${s.impressions}`,
      `impressions_delta=${s.impressionsDelta}`,
      `ctr=${s.ctr}`,
      `indexed=${s.indexed}`,
      `top_action=${s.topAction.replace(/[\r\n]/g, " ")}`,
    ];
    fs.appendFileSync(process.env.GITHUB_OUTPUT, lines.join("\n") + "\n");
  }

  console.log("\n✅ 分析完了");
}

main().catch((e) => {
  console.error("Fatal error:", e);
  process.exit(1);
});
