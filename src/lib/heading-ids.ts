// 記事本文のHTMLの見出し（h2・h3）に id を付ける。
// 目次（TableOfContents）は見出しの id でリンクを作るため、id が無いと
// リンクが「#」になって飛ばない（Issue #328）。
// remark-html の出力（属性の無い <h2>・<h3>）を対象にする。新しいパッケージは使わない。

const ENTITY_MAP: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
  "&#x27;": "'",
};

function decodeEntities(text: string): string {
  return text.replace(/&(?:amp|lt|gt|quot|#39|#x27);/g, (m) => ENTITY_MAP[m] ?? m);
}

const SYMBOLS =
  /[!-,./:-@[-^`{-~\u00a0-\u00bf\u00d7\u00f7\u2000-\u2bff\u3001-\u3004\u3008-\u303f\u30fb\ufe30-\ufe4f\uff01-\uff0f\uff1a-\uff20\uff3b-\uff40\uff5b-\uff65]/g;

/** 見出しの文字から id の元になる文字列を作る（GitHubの見出しリンクに近い規則）。 */
export function slugifyHeading(text: string): string {
  return decodeEntities(text.replace(/<[^>]*>/g, ""))
    .trim()
    .toLowerCase()
    // 記号（半角・全角・和文の約物）を外す。文字・数字・空白・_・- は残す。
    // tsconfig の target（ES2017）では \p{...} が使えないため、記号の範囲を並べる
    .replace(SYMBOLS, "")
    .replace(/\s+/g, "-");
}

/** HTMLの属性の無い <h2>・<h3> に、重複しない id を付ける。 */
export function addHeadingIds(html: string): string {
  const used = new Map<string, number>();

  return html.replace(
    /<h([23])>([\s\S]*?)<\/h\1>/g,
    (_match, level: string, inner: string) => {
      const base = slugifyHeading(inner) || "section";
      const count = used.get(base) ?? 0;
      used.set(base, count + 1);
      const id = count === 0 ? base : `${base}-${count}`;
      return `<h${level} id="${id}">${inner}</h${level}>`;
    }
  );
}
