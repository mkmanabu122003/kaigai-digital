export type Country = {
  id: string;
  name: string;
  nameEn: string;
  flag: string;
  region: string;
  internetRestriction: number; // 1-5 (5=最も厳しい)
  description: string;
  // description と notice の根拠。国別トップ（/[country]）に確認日つきで出す
  sources: { label: string; href: string }[];
  sourcesCheckedAt: string; // 出典を確かめた日（例：2026年12月27日）
  updatedAt: string; // 説明を直した日（YYYY-MM-DD）。サイトマップの lastmod に使う
  // 国別トップの注意書きの枠（通信の規制が強い国だけ）。ボタンは広告
  notice?: {
    heading: string;
    points: { label: string; text: string }[];
    note?: string;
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
      "LINEやGoogleは、中国本土の回線ではそのままでは使えない。VPN不要タイプのeSIMか、中国向けの方式を持つVPNを、日本にいるうちに準備する。香港・マカオは規制の対象外。",
    sources: [
      { label: "トリファ「中国のeSIM」", href: "https://www.trifa.co/ja/countries/china" },
      { label: "中国国務院の国際接続の規定（第6条・第14条）", href: "https://www.cac.gov.cn/1996-02/02/c_126468621.htm" },
    ],
    sourcesCheckedAt: "2026年12月27日",
    updatedAt: "2026-12-27",
    notice: {
      heading: "中国でLINE・Googleを使う方法は2つ",
      points: [
        {
          label: "VPN不要タイプのeSIM",
          text: "インターネットの出口が中国本土の外にある。トリファは、規制を避けるためのVPNを別に契約する必要はないと案内している。ホテルのWi-Fiにつないでいる間は、規制の影響を受ける。",
        },
        {
          label: "中国向けの方式を持つVPN",
          text: "ホテルのWi-Fiでも使えるが、接続がブロックされることがある。また、中国の規定は、国が認めた回線以外で海外につなぐことを個人にも禁じ、警告や罰金を定めている。使うかどうかは、下の「条文と処分の例」を読んでから決めてほしい。",
        },
      ],
      note: "どちらも日本にいるうちに準備する。中国での接続は、どの方法も保証されていない。",
      links: [
        { label: "中国でLINEを使う方法（eSIMとVPNの違い）", href: "/china/line-vpn" },
        { label: "中国でVPNは違法？条文と処分の例", href: "/china/vpn-legal-chiebukuro" },
      ],
      serviceId: "trifa",
      ctaText: "中国のeSIM料金を見る",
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
    updatedAt: "2026-12-27",
  },
  {
    id: "vietnam",
    name: "ベトナム",
    nameEn: "Vietnam",
    flag: "🇻🇳",
    region: "アジア",
    internetRestriction: 3,
    description:
      "LINEやGoogleは、遮断の報告が見つからず、VPNなしで使える前提でよい。ただし一部のサイトのブロックはあり、2025年5月には政府がTelegramの遮断を命じた。データ通信は、eSIMか日本の携帯のローミングで用意する。",
    sources: [
      { label: "Freedom House「Freedom on the Net 2025」ベトナム", href: "https://freedomhouse.org/country/vietnam/freedom-net/2025" },
    ],
    sourcesCheckedAt: "2026年12月27日",
    updatedAt: "2026-12-27",
  },
  {
    id: "korea",
    name: "韓国",
    nameEn: "South Korea",
    flag: "🇰🇷",
    region: "アジア",
    internetRestriction: 1,
    description:
      "LINE・Google・InstagramなどはVPNなしで使える。地図はNAVERマップを入れておく。データ通信はeSIMなどで用意する。一部のサイトはブロックされている。",
    sources: [
      { label: "Freedom House「Freedom on the Net 2025」韓国", href: "https://freedomhouse.org/country/south-korea/freedom-net/2025" },
    ],
    sourcesCheckedAt: "2026年12月27日",
    updatedAt: "2026-12-27",
  },
  {
    id: "taiwan",
    name: "台湾",
    nameEn: "Taiwan",
    flag: "🇹🇼",
    region: "アジア",
    internetRestriction: 1,
    description:
      "LINE・Google・YouTubeなどはVPNなしで使える。データ通信は、eSIMか空港の現地SIMで用意する。中国のSNS「小紅書」のブロックを、政府が命じた例はある。",
    sources: [
      { label: "Freedom House「Freedom on the Net 2026」台湾", href: "https://freedomhouse.org/country/taiwan/freedom-net/2026" },
    ],
    sourcesCheckedAt: "2026年12月27日",
    updatedAt: "2026-12-27",
  },
  {
    id: "uae",
    name: "UAE（ドバイ）",
    nameEn: "UAE",
    flag: "🇦🇪",
    region: "中東",
    internetRestriction: 4,
    description:
      "LINEなどの通話アプリに頼らない準備をする。規制当局は、許可のないアプリでの通話は違法の可能性が高いと案内している。日本との連絡は、メッセージを中心に考える。",
    sources: [
      { label: "UAEの規制当局TDRAのFAQ", href: "https://tdra.gov.ae/en/FAQs" },
      { label: "TDRA「許可された通話アプリの一覧」", href: "https://tdra.gov.ae/en/About/tdra-sectors/information-and-digital-government/departments/policy-and-programs-department/internet-guidelines#voice-over-ip" },
      { label: "トリファ「UAEのeSIM」", href: "https://www.trifa.co/ja/web/countries/ARE" },
    ],
    sourcesCheckedAt: "2026年12月28日",
    updatedAt: "2026-12-28",
    notice: {
      heading: "UAEではLINE・WhatsAppの通話に頼らない",
      points: [
        {
          label: "使わない",
          text: "LINE・WhatsApp・FaceTimeなどの通話。規制当局TDRAは、許可のないアプリでの通話は違法の可能性が高いとし、使わないよう求めている。",
        },
        {
          label: "代わりに使う",
          text: "メッセージと、TDRAの許可一覧にあるTeams・Zoom・Google Meet（会議のみ）など。LINE・WhatsApp・FaceTimeは一覧に入っていない。",
        },
        {
          label: "VPN経由の通話",
          text: "当サイトはおすすめしない。",
        },
        {
          label: "データ通信",
          text: "日本で設定できるeSIMで用意できる。eSIMを使っても、通話の決まりは変わらない。トリファのページにはLINEなどの通話をすすめる案内があるが、UAEでは当てはめない。",
        },
      ],
      links: [
        { label: "ドバイでLINE電話ができない理由と日本への連絡方法", href: "/uae/line-call-chiebukuro" },
      ],
      serviceId: "trifa",
      ctaText: "UAEのeSIM料金を見る",
    },
  },
];

export function getCountryById(id: string): Country | undefined {
  return countries.find((c) => c.id === id);
}

export function getCountriesByRegion(region: string): Country[] {
  return countries.filter((c) => c.region === region);
}
