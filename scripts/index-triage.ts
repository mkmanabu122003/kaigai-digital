// インデックス未登録URLを 統合／noindex候補／再登録／強化 に振り分け、docs/ai/INDEX-TRIAGE.md を書き出す。
// 実行: npx tsx scripts/index-triage.ts            （書き出し）
//       npx tsx scripts/index-triage.ts --stdout   （標準出力のみ）
// 何も公開・リダイレクトしない。結果は提案の一覧。
import fs from "fs";
import path from "path";
import { TOPIC_GROUPS } from "./lib/index-triage-groups";
import {
  type UrlFacts,
  INDEXED,
  classify,
  inboundCounts,
  renderTriage,
} from "./lib/index-triage";

const ROOT = process.cwd();
const SITE = "https://kaigai-digital.com";
const CONTENT = path.join(ROOT, "src/content");
const COVERAGE_DIR = path.join(ROOT, "reports/data/coverage");
const DAILY_DIR = path.join(ROOT, "reports/data");
const OUT = path.join(ROOT, "docs/ai/INDEX-TRIAGE.md");

type CoverageRow = { url: string; coverageState: string; lastCrawlTime: string | null };
type CoverageFile = { fetchedAt: string; total: number; rows: CoverageRow[] };

function toPath(url: string): string {
  let p = url;
  try {
    p = new URL(url, SITE).pathname;
  } catch {
    // URLとして読めなければそのまま扱う
  }
  return p.replace(/\/+$/, "") || "/";
}

function listJson(dir: string): string[] {
  return fs
    .readdirSync(dir)
    .filter((f) => /^\d{4}-\d{2}-\d{2}\.json$/.test(f))
    .sort();
}

function walk(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) return e.name === "drafts" ? [] : walk(full);
    return e.name.endsWith(".mdx") ? [full] : [];
  });
}

function loadArticles(): Map<string, { title: string; body: string }> {
  const out = new Map<string, { title: string; body: string }>();
  for (const file of walk(CONTENT)) {
    const rel = path.relative(CONTENT, file).replace(/\.mdx$/, "").split(path.sep).join("/");
    const urlPath = "/" + rel.replace(/^countries\//, "");
    const text = fs.readFileSync(file, "utf-8");
    const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
    const fm = m ? m[1] : "";
    const body = m ? m[2] : text;
    const title = (fm.match(/^title:\s*["']?(.*?)["']?\s*$/m)?.[1] ?? "").trim();
    out.set(urlPath, { title, body });
  }
  return out;
}

function main() {
  const coverageFiles = listJson(COVERAGE_DIR);
  if (!coverageFiles.length) throw new Error("reports/data/coverage にスナップショットがありません");
  const latestName = coverageFiles[coverageFiles.length - 1];
  const snapshots = coverageFiles.map((f) => ({
    date: f.replace(".json", ""),
    data: JSON.parse(fs.readFileSync(path.join(COVERAGE_DIR, f), "utf-8")) as CoverageFile,
  }));
  const latest = snapshots[snapshots.length - 1].data;

  const history = new Map<string, { indexed: number; total: number }>();
  for (const s of snapshots) {
    for (const r of s.data.rows) {
      const p = toPath(r.url);
      const h = history.get(p) ?? { indexed: 0, total: 0 };
      h.total++;
      if (r.coverageState === INDEXED) h.indexed++;
      history.set(p, h);
    }
  }

  const dailyFiles = listJson(DAILY_DIR);
  if (!dailyFiles.length) throw new Error("reports/data に日次スナップショットがありません");
  const latestDaily = dailyFiles[dailyFiles.length - 1];
  const cutoff = new Date(new Date(latestDaily.replace(".json", "")).getTime() - 90 * 86400000)
    .toISOString()
    .slice(0, 10);
  const recent = dailyFiles.filter((f) => f.replace(".json", "") > cutoff);
  const maxImp = new Map<string, number>();
  for (const f of recent) {
    const d = JSON.parse(fs.readFileSync(path.join(DAILY_DIR, f), "utf-8"));
    const pages: { page: string; impressions: number }[] = d?.gsc?.pages ?? [];
    const snap = new Map<string, number>();
    for (const p of pages) {
      const key = p.page.replace(/\/+$/, "") || "/";
      snap.set(key, (snap.get(key) ?? 0) + p.impressions);
    }
    for (const [k, v] of snap) maxImp.set(k, Math.max(maxImp.get(k) ?? 0, v));
  }

  const articles = loadArticles();
  const bodies = new Map([...articles].map(([p, a]) => [p, a.body]));
  const inbound = inboundCounts(bodies);

  const coverageByPath = new Map(latest.rows.map((r) => [toPath(r.url), r]));
  const facts: UrlFacts[] = [];
  for (const [p, a] of articles) {
    const cov = coverageByPath.get(p);
    if (!cov) continue;
    const h = history.get(p) ?? { indexed: 0, total: 0 };
    facts.push({
      path: p,
      title: a.title,
      coverageState: cov.coverageState,
      lastCrawlTime: cov.lastCrawlTime,
      indexedSnapshots: h.indexed,
      totalSnapshots: h.total,
      maxImpressions90d: maxImp.get(p) ?? 0,
      chars: a.body.replace(/\s/g, "").length,
      inboundBodyLinks: inbound.get(p) ?? 0,
    });
  }

  const missingFromCoverage = [
    ...[...articles.keys()].filter((p) => !coverageByPath.has(p)).map((p) => `${p}（記事のみ）`),
    ...[...coverageByPath.keys()]
      .filter((p) => !articles.has(p) && p !== "/" && p !== "/articles")
      .map((p) => `${p}（URL検査のみ）`),
  ];
  const nonArticle = [...coverageByPath.entries()]
    .filter(([p]) => !articles.has(p))
    .map(([p, r]) => ({ path: p, coverageState: r.coverageState }));

  const md = renderTriage({
    generatedAt: new Date().toISOString().slice(0, 10),
    coverageFile: `reports/data/coverage/${latestName}`,
    coverageFetchedAt: latest.fetchedAt,
    gscFrom: recent[0]?.replace(".json", "") ?? "-",
    gscTo: latestDaily.replace(".json", ""),
    nonArticle,
    missingFromCoverage,
    rows: classify(facts, TOPIC_GROUPS),
    groups: TOPIC_GROUPS,
    indexTrend: snapshots.map((s) => ({
      date: s.date,
      indexed: s.data.rows.filter((r) => r.coverageState === INDEXED).length,
      total: s.data.total,
    })),
  });

  if (process.argv.includes("--stdout")) {
    process.stdout.write(md);
    return;
  }
  fs.writeFileSync(OUT, md);
  console.log(`書き出し: ${path.relative(ROOT, OUT)}`);
}

main();
