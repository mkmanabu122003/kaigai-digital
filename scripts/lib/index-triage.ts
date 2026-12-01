// インデックス未登録URLの振り分け（S-2）
// 入力はすべてリポジトリ内の実測データ（URL検査の週次スナップショット・GSCの日次スナップショット・記事MDX）。
// ここは副作用のない関数だけを置き、ファイル読み込みは scripts/index-triage.ts が行う。

export const INDEXED = "送信して登録されました";

export type Action = "keep" | "recover" | "consolidate" | "noindex" | "expand";

export const ACTION_LABEL: Record<Action, string> = {
  keep: "維持（登録済み）",
  recover: "加筆・更新して再登録を狙う",
  consolidate: "統合（301）",
  noindex: "noindex候補",
  expand: "残して強化",
};

/** 1URLについて集めた事実 */
export type UrlFacts = {
  path: string;
  title: string;
  coverageState: string;
  lastCrawlTime: string | null;
  /** URL検査スナップショットで「登録」だった回数 / 取得回数 */
  indexedSnapshots: number;
  totalSnapshots: number;
  /** 直近90日分の日次スナップショット（各28日集計）の表示回数の最大値 */
  maxImpressions90d: number;
  /** 本文の文字数（空白除く、MDXタグ込み） */
  chars: number;
  /** 他の記事本文からのリンク元記事数（ナビ・関連記事枠は含まない） */
  inboundBodyLinks: number;
};

/** 同じ検索意図を持つ記事のまとまり。keeper に members を寄せる */
export type TopicGroup = {
  topic: string;
  keeper: string;
  members: string[];
  /** 重複と判断した根拠（タイトルの重なりなど） */
  evidence: string;
};

export type Thresholds = {
  /** これ以上の表示があれば需要ありとみなし、統合より再登録を優先 */
  demandImpressions: number;
  /** 登録履歴または表示がこれ以上なら「再登録を狙う」 */
  recoverImpressions: number;
  recoverIndexedSnapshots: number;
  /** これ未満の文字数で、需要・履歴・被リンクがなければ noindex 候補 */
  thinChars: number;
  /** これ以上の被リンクがある記事はハブとして noindex にしない */
  hubInboundLinks: number;
};

export const DEFAULT_THRESHOLDS: Thresholds = {
  demandImpressions: 30,
  recoverImpressions: 10,
  recoverIndexedSnapshots: 4,
  thinChars: 3000,
  hubInboundLinks: 10,
};

export type Triage = UrlFacts & {
  action: Action;
  reason: string;
  target?: string;
  /** 統合先のURL検査の状態 */
  targetState?: string;
};

export function isIndexed(f: Pick<UrlFacts, "coverageState">): boolean {
  return f.coverageState === INDEXED;
}

/**
 * グループ定義の矛盾を検出する。
 * - keeper が別グループの member になっている
 * - 同じURLが複数グループの member になっている
 * - keeper が自分の member に入っている
 */
export function validateGroups(groups: TopicGroup[]): string[] {
  const errors: string[] = [];
  const memberOf = new Map<string, string>();
  for (const g of groups) {
    if (g.members.includes(g.keeper)) errors.push(`${g.topic}: keeper ${g.keeper} が members に含まれている`);
    for (const m of g.members) {
      const prev = memberOf.get(m);
      if (prev) errors.push(`${m} が「${prev}」と「${g.topic}」の両方に入っている`);
      memberOf.set(m, g.topic);
    }
  }
  for (const g of groups) {
    const other = memberOf.get(g.keeper);
    if (other && other !== g.topic) errors.push(`${g.topic} の keeper ${g.keeper} が「${other}」の member になっている`);
  }
  return errors;
}

export function classify(
  facts: UrlFacts[],
  groups: TopicGroup[],
  t: Thresholds = DEFAULT_THRESHOLDS
): Triage[] {
  const errors = validateGroups(groups);
  if (errors.length) throw new Error(`トピックグループの定義が不正です:\n${errors.join("\n")}`);

  const byPath = new Map(facts.map((f) => [f.path, f]));
  const groupOf = new Map<string, TopicGroup>();
  const keepers = new Set<string>();
  for (const g of groups) {
    keepers.add(g.keeper);
    for (const m of g.members) groupOf.set(m, g);
  }

  return facts.map((f): Triage => {
    if (isIndexed(f)) return { ...f, action: "keep", reason: "登録済み" };

    const history = `登録 ${f.indexedSnapshots}/${f.totalSnapshots}回`;
    const g = groupOf.get(f.path);
    if (g) {
      if (f.maxImpressions90d >= t.demandImpressions) {
        return {
          ...f,
          action: "recover",
          reason: `「${g.topic}」で ${g.keeper} と重複するが、直近90日に最大${f.maxImpressions90d}表示の需要があるため統合より再登録を優先`,
        };
      }
      const keeper = byPath.get(g.keeper);
      if (!keeper) {
        return { ...f, action: "expand", reason: `統合先 ${g.keeper} が記事一覧に無いため保留（定義を見直す）` };
      }
      const notes = [`「${g.topic}」が重複（${g.evidence}）`, `直近90日の表示は最大${f.maxImpressions90d}`];
      if (f.indexedSnapshots > 0) notes.push(`過去に登録あり（${history}）。統合で評価を統合先へ寄せる`);
      if (!isIndexed(keeper)) notes.push("統合先も未登録のため、統合先の強化とセットで行う");
      return {
        ...f,
        action: "consolidate",
        target: g.keeper,
        targetState: keeper.coverageState,
        reason: notes.join("。"),
      };
    }

    if (f.indexedSnapshots >= t.recoverIndexedSnapshots || f.maxImpressions90d >= t.recoverImpressions) {
      const why: string[] = [];
      if (f.indexedSnapshots >= t.recoverIndexedSnapshots) why.push(`過去に登録されていた（${history}）`);
      if (f.maxImpressions90d >= t.recoverImpressions) why.push(`直近90日に最大${f.maxImpressions90d}表示`);
      return { ...f, action: "recover", reason: why.join("、") };
    }

    const isHub = keepers.has(f.path) || f.inboundBodyLinks >= t.hubInboundLinks;
    if (!isHub && f.indexedSnapshots === 0 && f.maxImpressions90d === 0 && f.chars < t.thinChars) {
      return {
        ...f,
        action: "noindex",
        reason: `一度も登録されず表示0、本文${f.chars}字（${t.thinChars}字未満）で、統合先にもハブにもなっていない`,
      };
    }

    const why: string[] = [];
    if (f.inboundBodyLinks >= t.hubInboundLinks) why.push(`本文から${f.inboundBodyLinks}記事がリンク`);
    if (f.chars >= t.thinChars) why.push(`本文${f.chars}字`);
    if (f.indexedSnapshots > 0) why.push(history);
    const head = keepers.has(f.path) ? "重複記事の統合先（ハブ）" : "重複が無い単独トピック";
    return { ...f, action: "expand", reason: why.length ? `${head}。${why.join("、")}` : head };
  });
}

export function countBy(rows: Triage[]): Record<Action, number> {
  const out: Record<Action, number> = { keep: 0, recover: 0, consolidate: 0, noindex: 0, expand: 0 };
  for (const r of rows) out[r.action]++;
  return out;
}

/** 本文中の内部リンク先（/始まり、#・?・末尾/を除去）を重複なしで返す */
export function internalLinks(body: string): string[] {
  const out = new Set<string>();
  const re = /\]\((\/[^)\s]*)\)|href=["'](\/[^"']*)["']/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(body)) !== null) {
    const raw = (m[1] ?? m[2]).replace(/[?#].*$/, "").replace(/\/+$/, "");
    if (raw) out.add(raw);
  }
  return [...out];
}

/** 記事ごとの「リンク元記事数」（自己リンクは数えない） */
export function inboundCounts(bodies: Map<string, string>): Map<string, number> {
  const counts = new Map<string, number>();
  for (const p of bodies.keys()) counts.set(p, 0);
  for (const [from, body] of bodies) {
    for (const to of internalLinks(body)) {
      if (to !== from && counts.has(to)) counts.set(to, counts.get(to)! + 1);
    }
  }
  return counts;
}

const STATE_SHORT: Record<string, string> = {
  [INDEXED]: "登録",
  "検出 - インデックス未登録": "検出-未登録",
  "クロール済み - インデックス未登録": "クロール済-未登録",
  "URL が Google に認識されていません": "未認識",
};

function shortState(s: string): string {
  return STATE_SHORT[s] ?? s;
}

function cell(s: string): string {
  return s.replace(/\|/g, "／");
}

function row(r: Triage, withTarget: boolean): string {
  const cells = [
    `\`${r.path}\``,
    shortState(r.coverageState),
    `${r.indexedSnapshots}/${r.totalSnapshots}`,
    String(r.maxImpressions90d),
    String(r.chars),
    String(r.inboundBodyLinks),
  ];
  if (withTarget) {
    cells.push(r.target ? `\`${r.target}\`` : "—");
    cells.push(r.targetState ? shortState(r.targetState) : "—");
  }
  cells.push(cell(r.reason));
  return `| ${cells.join(" | ")} |`;
}

export type RenderInput = {
  generatedAt: string;
  coverageFile: string;
  coverageFetchedAt: string;
  gscFrom: string;
  gscTo: string;
  /** URL検査に含まれるが記事ではないURL（トップ・一覧など）の状態 */
  nonArticle: { path: string; coverageState: string }[];
  /** URL検査に無い記事、記事に無いURL検査行 */
  missingFromCoverage: string[];
  rows: Triage[];
  groups: TopicGroup[];
  indexTrend: { date: string; indexed: number; total: number }[];
};

export function renderTriage(input: RenderInput): string {
  const rows = [...input.rows].sort((a, b) => a.path.localeCompare(b.path));
  const notIndexed = rows.filter((r) => r.action !== "keep");
  const c = countBy(rows);
  const nonArticleUnindexed = input.nonArticle.filter((n) => n.coverageState !== INDEXED);
  const header = "| URL | 状態 | 登録履歴 | 90日最大表示 | 文字数 | 被リンク | 理由 |\n|---|---|---|---|---|---|---|";
  const headerT = "| URL | 状態 | 登録履歴 | 90日最大表示 | 文字数 | 被リンク | 統合先 | 統合先の状態 | 理由 |\n|---|---|---|---|---|---|---|---|---|";
  const section = (a: Action) => {
    const list = notIndexed.filter((r) => r.action === a);
    if (!list.length) return "（該当なし）";
    return [a === "consolidate" ? headerT : header, ...list.map((r) => row(r, a === "consolidate"))].join("\n");
  };
  const trend = input.indexTrend.slice(-8).map((p) => `${p.date}: ${p.indexed}/${p.total}`).join("、");

  return `# インデックス未登録URLの振り分け（S-2）

自動生成：\`npx tsx scripts/index-triage.ts\`（${input.generatedAt}）。手で編集しない。区分のルールは \`scripts/lib/index-triage.ts\`、重複トピックの定義は \`scripts/lib/index-triage-groups.ts\`。

**これは提案の一覧で、まだ何も実行していない。** 301・noindex・記事の書き換えはオーナー承認後に別PRで行う。

## 結論
- 記事 ${rows.length}本のうち登録 ${c.keep}本、未登録 ${notIndexed.length}本${nonArticleUnindexed.length ? `（ほかに記事以外の未登録URL ${nonArticleUnindexed.length}件）` : ""}
- 未登録の振り分け：統合 ${c.consolidate}本／noindex候補 ${c.noindex}本／加筆して再登録を狙う ${c.recover}本／残して強化 ${c.expand}本
- 登録数の推移（URL検査）：${trend}

## データ
- URL検査：\`${input.coverageFile}\`（取得 ${input.coverageFetchedAt}）と、それ以前の全スナップショット（登録履歴）
- 表示回数：GSC日次スナップショット ${input.gscFrom}〜${input.gscTo}（直近90日分）の各28日集計の最大値。実測だが28日窓の最大なので合計値ではなく、対象期間は実質 約118日
- 登録履歴：URL検査スナップショットで「登録」だった回数／取得回数。8月初旬は数日おきに取得しているため、回数＝週数ではない
- 文字数：MDX本文の空白を除いた文字数（コンポーネントのタグも含む）
- 被リンク：他の記事の**本文**からリンクしている記事の数。ヘッダー・関連記事枠・国別ハブページからのリンクは含まない
${input.missingFromCoverage.length ? `- URL検査と記事が一致しないURL：${input.missingFromCoverage.map((p) => `\`${p}\``).join("、")}\n` : ""}
## 区分のルール（上から順に判定）
1. 登録済み → 維持
2. 重複トピックの統合元 → 統合（301）。ただし直近90日に30表示以上あれば需要ありとして「加筆・更新して再登録」
3. 過去に4回以上登録されていた、または直近90日に10表示以上 → 加筆・更新して再登録を狙う
4. 一度も登録されず、表示0、本文3,000字未満、統合先でもハブ（本文被リンク10記事以上）でもない → noindex候補
5. それ以外 → 残して強化（内部リンク・更新）

## 統合（301）
${section("consolidate")}

## noindex候補
${section("noindex")}

## 加筆・更新して再登録を狙う
${section("recover")}

## 残して強化
${section("expand")}

## 実行の順番と判断基準（提案）
各段階はオーナー承認後に別PRで行い、毎週月曜のURL検査スナップショットで効果を見る。
1. **再登録を狙う**（${c.recover}本）：内容の更新と、登録済み記事の本文からの内部リンク追加、インデックス登録リクエスト。表示実績の大きい順に着手する
2. **統合**（${c.consolidate}本）：統合元の有用な節を統合先へ移し、301を追加し、内部リンクを統合先に張り替える。トピック単位で分けて出す
3. **noindex候補**（${c.noindex}本）：先に、noindex記事をサイトマップから外す修正と、noindex時もリンクはたどらせる（follow）修正が要る。現状は noindex にするとサイトマップに残り、follow も止まる
4. **残して強化**（${c.expand}本）：登録済み記事からの内部リンクを優先して足す。本文の加筆は1〜3の効果を見てから

次に進む条件：登録数（記事以外も含むURL検査の「登録」件数）が22以上になったら、低CTR記事のタイトル改善（S-3/S-4）に重点を移す。統合を出してから4週間たっても登録数が増えない場合は、統合の追加を止めて、残す記事の加筆と外部リンク獲得の検討に切り替える。

## 重複トピックの定義
| トピック | 残す記事 | 寄せる記事 | 根拠 |
|---|---|---|---|
${input.groups.map((g) => `| ${cell(g.topic)} | \`${g.keeper}\` | ${g.members.map((m) => `\`${m}\``).join("<br>")} | ${cell(g.evidence)} |`).join("\n")}
${nonArticleUnindexed.length ? `\n## 記事以外の未登録URL\n${nonArticleUnindexed.map((n) => `- \`${n.path}\`：${n.coverageState}`).join("\n")}\n` : ""}`;
}
