import { test } from "node:test";
import assert from "node:assert/strict";
import { filterIndexable, isIndexable } from "../src/lib/indexable";

test("seo.noindex が true の記事だけ外す", () => {
  assert.equal(isIndexable({ seo: { noindex: true } }), false);
  assert.equal(isIndexable({ seo: { noindex: false } }), true);
  assert.equal(isIndexable({ seo: {} }), true);
  assert.equal(isIndexable({}), true);
  assert.equal(isIndexable(undefined), true);
});

test("一覧から noindex の記事を除き、順番は変えない", () => {
  const articles = [
    { slug: "a", frontmatter: {} },
    { slug: "b", frontmatter: { seo: { noindex: true } } },
    { slug: "c", frontmatter: { seo: { canonical: "x", noindex: false } } },
  ];
  assert.deepEqual(
    filterIndexable(articles).map((a) => a.slug),
    ["a", "c"]
  );
});
