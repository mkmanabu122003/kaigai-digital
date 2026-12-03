import { test } from "node:test";
import assert from "node:assert/strict";
import { affiliateLinks, getTrackedUrl } from "../src/lib/affiliates";

test("A8: a8mat を崩さず id1=記事・id2=位置を英数字だけで足す", () => {
  const url = getTrackedUrl(affiliateLinks.trifa, "taiwan/esim-chiebukuro", "top");
  assert.equal(url, affiliateLinks.trifa.url + "&id1=taiwanesimchiebukuro&id2=top");
  assert.ok(url.includes("a8mat=4B1ILK+ATZ1VE+5UDW+5ZMCH&"), "a8mat の + はそのまま");
});

test("A8: id は50byteまで", () => {
  const url = getTrackedUrl(affiliateLinks.nordvpn, "x".repeat(80), "middle");
  const id1 = new URL(url).searchParams.get("id1") || "";
  assert.equal(id1.length, 50);
});

test("Surfshark(TUNE): aff_sub=記事・aff_sub2=位置", () => {
  const url = getTrackedUrl(affiliateLinks.surfshark, "compare/best-vpn", "bottom");
  assert.equal(url, affiliateLinks.surfshark.url + "&aff_sub=compare%2Fbest-vpn&aff_sub2=bottom");
});

test("仕様を確かめていないリンクは変えない", () => {
  assert.equal(getTrackedUrl(affiliateLinks.kabeneko, "china/net-guide", "top"), affiliateLinks.kabeneko.url);
  assert.equal(getTrackedUrl(affiliateLinks.wise, "guide/wise", "top"), affiliateLinks.wise.url);
});
