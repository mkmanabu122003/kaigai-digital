// 記事本文のHTMLの見出し（h2・h3）に id を付ける。
// 目次（TableOfContents）は見出しの id でリンクを作るため、id が無いと
// リンクが「#」になって飛ばない（Issue #328）。
// remark-html の出力（属性の無い <h2>・<h3>）を対象にする。新しいパッケージは使わない。

const NAMED_ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
};

// remark-html は「&」を「&#x26;」、「<」を「&#x3C;」のように数値で書き出すので、数値の形も戻す
function decodeEntities(text: string): string {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, body: string) => {
    if (body[0] === "#") {
      const code =
        body[1] === "x" || body[1] === "X"
          ? parseInt(body.slice(2), 16)
          : parseInt(body.slice(1), 10);
      return Number.isFinite(code) && code <= 0x10ffff ? String.fromCodePoint(code) : m;
    }
    return NAMED_ENTITIES[body.toLowerCase()] ?? m;
  });
}

const SYMBOLS =
  /[!-,./:-@[-^`{-~\u00a0-\u00bf\u00d7\u00f7\u2000-\u2bff\u3001-\u3004\u3008-\u303f\u30fb\ufe00-\ufe0f\ufe30-\ufe4f\uff01-\uff0f\uff1a-\uff20\uff3b-\uff40\uff5b-\uff65]/g;

/** 見出しの文字から id の元になる文字列を作る（GitHubの見出しリンクに近い規則）。 */
export function slugifyHeading(text: string): string {
  return decodeEntities(text.replace(/<[^>]*>/g, ""))
    .trim()
    .toLowerCase()
    // 記号（半角・全角・和文の約物）を外す。文字・数字・空白・_・- は残す。
    // tsconfig の target（ES2017）では \p{...} が使えないため、記号の範囲を並べる
    .replace(SYMBOLS, "")
    .replace(/\s+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** HTMLの属性の無い <h2>・<h3> に、重複しない id を付ける。 */
export function addHeadingIds(html: string): string {
  const used = new Set<string>();

  return html.replace(
    /<h([23])>([\s\S]*?)<\/h\1>/g,
    (_match, level: string, inner: string) => {
      const base = slugifyHeading(inner) || "section";
      let id = base;
      for (let n = 1; used.has(id); n++) id = `${base}-${n}`;
      used.add(id);
      return `<h${level} id="${id}">${inner}</h${level}>`;
    }
  );
}
