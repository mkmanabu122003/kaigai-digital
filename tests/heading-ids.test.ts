import { test } from "node:test";
import assert from "node:assert/strict";
import { addHeadingIds, slugifyHeading } from "../src/lib/heading-ids";

test("日本語の見出しに id が付く", () => {
  assert.equal(
    addHeadingIds("<h2>中国でVPNは使える？</h2>"),
    '<h2 id="中国でvpnは使える">中国でVPNは使える？</h2>'
  );
});

test("h3 と、タグ・記号を含む見出し", () => {
  assert.equal(
    addHeadingIds("<h3>手順1：<code>IKEv2</code> &#x26; 設定</h3>"),
    '<h3 id="手順1ikev2-設定">手順1：<code>IKEv2</code> &#x26; 設定</h3>'
  );
});

test("同じ見出しは番号を付けて重複させない", () => {
  const html = addHeadingIds("<h2>まとめ</h2><p>x</p><h3>まとめ</h3><h2>まとめ</h2>");
  assert.equal(
    html,
    '<h2 id="まとめ">まとめ</h2><p>x</p><h3 id="まとめ-1">まとめ</h3><h2 id="まとめ-2">まとめ</h2>'
  );
});

test("h1・h4 と、属性つきの見出しは変えない", () => {
  const html = '<h1>a</h1><h4>b</h4><h2 class="x">c</h2>';
  assert.equal(addHeadingIds(html), html);
});

test("記号だけの見出しは section になる", () => {
  assert.equal(slugifyHeading("！？"), "");
  assert.equal(addHeadingIds("<h2>！？</h2>"), '<h2 id="section">！？</h2>');
});

test("絵文字の見えない文字や前後の - は残さない", () => {
  assert.equal(slugifyHeading("\u26a0\ufe0f UAE法に関する注意"), "uae法に関する注意");
});

test("連番が既存の見出しとぶつからない", () => {
  assert.equal(
    addHeadingIds("<h2>まとめ-1</h2><h2>まとめ</h2><h2>まとめ</h2>"),
    '<h2 id="まとめ-1">まとめ-1</h2><h2 id="まとめ">まとめ</h2><h2 id="まとめ-2">まとめ</h2>'
  );
});
