export type AffiliateCategory =
  | "vpn"
  | "esim"
  | "remittance"
  | "insurance"
  | "sim"
  | "wifi"
  | "credit-card";

export type AffiliateService = {
  id: string;
  name: string;
  url: string;
  logo: string;
  price: string;
  // 国別記事（/[country]/[slug]）で出す料金。キーは国のID（china・korea など）。
  // 公式ページで確かめた国だけ書く。無い国は price を出す（別の国の料金は書かない）
  priceByCountry?: Record<string, string>;
  features: string[];
  bestFor: string;
  category: AffiliateCategory;
  rank?: number;
  ctaText?: { top?: string; middle?: string; bottom?: string };
};

export const affiliateLinks: Record<string, AffiliateService> = {
  nordvpn: {
    id: "nordvpn",
    name: "NordVPN",
    url: "https://px.a8.net/svt/ejp?a8mat=3TF1IO+GGEFJU+3YFI+674EQ",
    logo: "/images/services/nordvpn.png",
    price: "月額$2.99〜",
    features: ["10台まで同時接続", "日本のサーバー200台以上（東京・大阪）", "30日間の返金保証"],
    bestFor: "日本のサーバーを東京・大阪から選びたい人に",
    category: "vpn",
    rank: 1,
    ctaText: {
      top: "NordVPNを30日間リスクなしで試す",
      middle: "30日以内なら全額返金で試す",
      bottom: "NordVPNを試す（30日以内全額返金）",
    },
  },
  surfshark: {
    id: "surfshark",
    name: "Surfshark",
    url: "https://get.surfshark.net/aff_c?offer_id=926&aff_id=45656",
    logo: "/images/services/surfshark.png",
    price: "月額$2.09〜",
    features: ["同時接続の台数が無制限", "100か国・4,500台以上のサーバー", "30日間の返金保証"],
    bestFor: "家族など端末が多い人に",
    category: "vpn",
    rank: 2,
    ctaText: {
      top: "Surfsharkを30日返金保証で試す（月額$2.09〜）",
      middle: "Surfsharkを月額$2.09〜で始める",
      bottom: "Surfsharkを30日返金保証で試す",
    },
  },
  kabeneko: {
    id: "kabeneko",
    name: "かべネコVPN",
    url: "https://kabeneko.biz/afsys/res.php?i=KA62&t=",
    logo: "/images/services/kabeneko.png",
    price: "月額¥480〜",
    features: ["4回線まで同時利用", "中国向けの接続方式を公式が案内", "日本語で問い合わせできる"],
    bestFor: "中国で使う人に。最長21日間の無料お試しあり",
    category: "vpn",
    rank: 3,
  },
  trifa: {
    id: "trifa",
    name: "トリファ",
    url: "https://px.a8.net/svt/ejp?a8mat=4B1ILK+ATZ1VE+5UDW+5ZMCH",
    logo: "/images/services/trifa.png",
    // トリファ公式の国別ページの料金表（2026-12-11確認、どの国も3日間1GB ¥790）
    // https://www.trifa.co/ja/countries/{china,korea,taiwan,thailand,viet_nam,united_arab_emirates}
    price: "国・日数で変わる（例：韓国3日1GB ¥790）",
    priceByCountry: {
      china: "中国3日1GB ¥790",
      korea: "韓国3日1GB ¥790",
      taiwan: "台湾3日1GB ¥790",
      thailand: "タイ3日1GB ¥790",
      vietnam: "ベトナム3日1GB ¥790",
      uae: "UAE 3日1GB ¥790",
    },
    features: ["200以上の国と地域に対応（料金は国・日数で変わる）", "日本語アプリで購入・設定", "24時間365日の日本語チャットサポート"],
    bestFor: "日本語のアプリとサポートで手続きしたい人に",
    category: "esim",
    rank: 1,
    ctaText: {
      top: "トリファで行き先のeSIMを見る（日本語サポート）",
      middle: "トリファのeSIMを購入する",
      bottom: "トリファの料金を行き先別に見る",
    },
  },
  epos: {
    id: "epos",
    name: "エポスカード",
    url: "https://px.a8.net/svt/ejp?a8mat=4B1ILK+5K1RWA+38L8+61C2P",
    logo: "/images/services/epos.png",
    price: "年会費永年無料",
    features: ["海外旅行傷害保険（利用付帯）", "疾病治療270万円・傷害治療200万円", "海外キャッシング対応", "最短で申込当日に店頭受取"],
    bestFor: "年会費無料で、海外旅行保険つきのカードがほしい人に",
    category: "credit-card",
    rank: 1,
  },
  wise: {
    id: "wise",
    name: "Wise",
    url: "https://wise.com/invite/dic/vsnmxhi",
    logo: "/images/services/wise.png",
    price: "手数料は送金前に表示",
    features: ["実際の為替レート（上乗せなし）", "40通貨以上を保有・利用", "日本で150万人以上が利用"],
    bestFor: "為替レートの上乗せなしで海外送金したい人に",
    category: "remittance",
    rank: 1,
    ctaText: {
      top: "Wiseに登録して手数料を確認する",
      middle: "Wiseを無料で始める",
      bottom: "Wise公式サイトで登録する",
    },
  },
};

export function getServicesByCategory(
  category: AffiliateCategory
): AffiliateService[] {
  return Object.values(affiliateLinks)
    .filter((s) => s.category === category)
    .sort((a, b) => (a.rank ?? 99) - (b.rank ?? 99));
}

// 国別記事ではその国の料金を、無ければ共通の price を返す
export function getPriceForCountry(service: AffiliateService, country?: string): string {
  if (country && service.priceByCountry?.[country]) return service.priceByCountry[country];
  return service.price;
}

// 記事の右側の枠などに出す見出し。ボタンのサービスの種類に合わせる（VPN以外のボタンに「おすすめVPN」と出さない）
const recommendHeadingByCategory: Record<AffiliateCategory, string> = {
  vpn: "おすすめVPN",
  esim: "おすすめeSIM",
  "credit-card": "おすすめクレジットカード",
  remittance: "おすすめ海外送金サービス",
  insurance: "おすすめ海外旅行保険",
  sim: "おすすめSIM",
  wifi: "おすすめWi-Fi",
};

export function getRecommendHeading(service: AffiliateService): string {
  return recommendHeadingByCategory[service.category] ?? "おすすめサービス";
}

export function getServiceById(id: string): AffiliateService | undefined {
  return affiliateLinks[id];
}

// 記事別・位置別に成果を分けるため、ASPが公式に用意しているパラメータをリンクに足す。
// - A8.net: id1〜id5（半角英数字のみ・各50byteまで）。結果はA8管理画面の「パラメータ計測レポート」
//   https://support.a8.net/a8/as/faq/manual/a8-parameter-guide.php
// - TUNE（Surfshark の aff_c リンク）: aff_sub〜aff_sub5（URLエンコード・500文字まで）
//   https://support.tune.com/hc/en-us/articles/1500008230302
// 仕様を確かめられないASP（かべネコ、Wise招待リンク）はそのまま返す。
const A8_MAX = 50;
function a8Value(v: string): string {
  return v.replace(/[^A-Za-z0-9]/g, "").slice(0, A8_MAX);
}

export function getTrackedUrl(service: AffiliateService, articleSlug: string, placement: string): string {
  let url: URL;
  try {
    url = new URL(service.url);
  } catch {
    return service.url;
  }
  if (url.hostname === "px.a8.net" && url.searchParams.has("a8mat")) {
    const article = a8Value(articleSlug);
    const pos = a8Value(placement);
    // a8mat の "+" を崩さないよう、元のURLに文字列で足す
    let out = service.url;
    if (article) out += `&id1=${article}`;
    if (pos) out += `&id2=${pos}`;
    return out;
  }
  if (url.pathname === "/aff_c" && url.searchParams.has("offer_id") && url.searchParams.has("aff_id")) {
    let out = service.url;
    if (articleSlug) out += `&aff_sub=${encodeURIComponent(articleSlug.slice(0, 200))}`;
    if (placement) out += `&aff_sub2=${encodeURIComponent(placement.slice(0, 50))}`;
    return out;
  }
  return service.url;
}
