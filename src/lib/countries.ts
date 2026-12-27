export type Country = {
  id: string;
  name: string;
  nameEn: string;
  flag: string;
  region: string;
  internetRestriction: number; // 1-5 (5=最も厳しい)
  description: string;
  // description と vpnNotice の根拠。国別トップ（/[country]）に確認日つきで出す
  sources: { label: string; href: string }[];
  sourcesCheckedAt: string; // 出典を確かめた日（例：2026年12月27日）
  vpnNotice?: {
    heading: string;
    body: string;
    links?: { label: string; href: string }[]; // サイト内の詳しい記事
    serviceId: string;
    ctaText?: string;
  };
};

export const countries: Country[] = [
  {
    id: "china",
    name: "中国",
    nameEn: "China",
    flag: "🇨🇳",
    region: "アジア",
    internetRestriction: 5,
    description:
      "中国本土の回線では、LINE・Google・YouTubeなどがそのままでは使えない。VPN不要タイプのeSIMか、中国向けの方式を持つVPNを、日本にいるうちに準備する。",
    sources: [
      { label: "トリファ「中国のeSIM」", href: "https://www.trifa.co/ja/countries/china" },
      { label: "中国国務院の国際接続の規定（第6条・第14条）", href: "https://www.cac.gov.cn/1996-02/02/c_126468621.htm" },
      { label: "かべネコVPN公式", href: "https://kabeneko.biz/" },
    ],
    sourcesCheckedAt: "2026年12月27日",
    vpnNotice: {
      heading: "中国でLINE・Googleを使う方法は2つ",
      body: "1つは、インターネットの出口が中国本土の外にあるeSIM。トリファは、規制を避けるためのVPNを別に契約する必要はないと案内している。もう1つは、中国向けの方式を持つVPN。ただし中国の規定は、国が認めた回線以外で海外につなぐことを個人にも禁じ、警告や罰金を定めている。条文と処分の例を読んでから、使うかどうかを決めてほしい。どの方法も、中国での接続は保証されていない。VPNを選ぶなら、かべネコVPNは最長21日間、無料で試せる（クレカ不要・自動課金なし）。",
      links: [
        { label: "中国でLINEを使う方法（eSIMとVPNの違い）", href: "/china/line-vpn" },
        { label: "中国でVPNは違法？条文と処分の例", href: "/china/vpn-legal-chiebukuro" },
      ],
      serviceId: "kabeneko",
      ctaText: "かべネコVPNを21日間無料で試す（クレカ不要）",
    },
  },
  {
    id: "thailand",
    name: "タイ",
    nameEn: "Thailand",
    flag: "🇹🇭",
    region: "アジア",
    internetRestriction: 2,
    description:
      "LINE・Google・InstagramなどはVPNなしで使える。政府の命令でブロックされているサイトはある。データ通信は、日本で買うeSIMか空港の現地SIMで用意する。",
    sources: [
      { label: "Freedom House「Freedom on the Net 2025」タイ", href: "https://freedomhouse.org/country/thailand/freedom-net/2025" },
    ],
    sourcesCheckedAt: "2026年12月27日",
  },
  {
    id: "vietnam",
    name: "ベトナム",
    nameEn: "Vietnam",
    flag: "🇻🇳",
    region: "アジア",
    internetRestriction: 3,
    description:
      "LINEやGoogleが遮断されたという報告は見つかっていない。一方で、2025年5月に政府がTelegramの遮断を命じた。データ通信は、eSIMか日本の携帯のローミングで用意する。",
    sources: [
      { label: "Freedom House「Freedom on the Net 2025」ベトナム", href: "https://freedomhouse.org/country/vietnam/freedom-net/2025" },
    ],
    sourcesCheckedAt: "2026年12月27日",
  },
  {
    id: "korea",
    name: "韓国",
    nameEn: "South Korea",
    flag: "🇰🇷",
    region: "アジア",
    internetRestriction: 1,
    description:
      "LINE・Google・InstagramなどはVPNなしで使える。ブロックされているサイトは一部ある。データ通信はeSIMなどで用意し、地図はNAVERマップを入れておく。",
    sources: [
      { label: "Freedom House「Freedom on the Net 2025」韓国", href: "https://freedomhouse.org/country/south-korea/freedom-net/2025" },
    ],
    sourcesCheckedAt: "2026年12月27日",
  },
  {
    id: "taiwan",
    name: "台湾",
    nameEn: "Taiwan",
    flag: "🇹🇼",
    region: "アジア",
    internetRestriction: 1,
    description:
      "LINE・Google・YouTubeなどはVPNなしで使える。中国のSNS「小紅書」のブロックを政府が命じた例はある。データ通信は、eSIMか空港の現地SIMで用意する。",
    sources: [
      { label: "Freedom House「Freedom on the Net 2026」台湾", href: "https://freedomhouse.org/country/taiwan/freedom-net/2026" },
    ],
    sourcesCheckedAt: "2026年12月27日",
  },
  {
    id: "uae",
    name: "UAE（ドバイ）",
    nameEn: "UAE",
    flag: "🇦🇪",
    region: "中東",
    internetRestriction: 4,
    description:
      "許可のないアプリでの音声・ビデオ通話は、違法の可能性が高いと規制当局が案内している。日本との連絡は、メッセージやTeams・Zoomを中心に考える。",
    sources: [
      { label: "UAEの規制当局TDRAのFAQ", href: "https://tdra.gov.ae/en/FAQs" },
      { label: "TDRA「遠隔学習のための追加アプリ」（2020年3月）", href: "https://tdra.gov.ae/en/media/tdra-statements/additional-apps-for-distance-learning" },
    ],
    sourcesCheckedAt: "2026年12月27日",
    vpnNotice: {
      heading: "UAEでは通話アプリに注意",
      body: "UAEの規制当局TDRAは、許可や承認のないアプリで音声・ビデオ通話をすることは違法の可能性が高いとし、使わないよう求めている。2020年に例外として認めたTeams・Zoomなどに、LINE・WhatsApp・FaceTimeの通話は入っていない。VPNを通して通話する方法も、当サイトはおすすめしない。データ通信は、日本で設定できるeSIMで用意できる。",
      links: [
        { label: "ドバイでLINE電話ができない理由と日本への連絡方法", href: "/uae/line-call-chiebukuro" },
      ],
      serviceId: "trifa",
      ctaText: "トリファのUAEプランの料金を見る",
    },
  },
];

export function getCountryById(id: string): Country | undefined {
  return countries.find((c) => c.id === id);
}

export function getCountriesByRegion(region: string): Country[] {
  return countries.filter((c) => c.region === region);
}
