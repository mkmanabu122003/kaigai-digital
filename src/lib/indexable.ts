// noindex の記事を、サイトマップ・RSS・関連記事などの「Googleに案内する一覧」から外すための判定。
// ページ自体は残し、robots は noindex, follow のまま（src/lib/seo.ts）。

export type IndexableFrontmatter = {
  seo?: {
    noindex?: boolean;
  };
};

export function isIndexable(frontmatter: IndexableFrontmatter | undefined): boolean {
  return frontmatter?.seo?.noindex !== true;
}

export function filterIndexable<T extends { frontmatter: IndexableFrontmatter }>(
  articles: T[]
): T[] {
  return articles.filter((a) => isIndexable(a.frontmatter));
}
