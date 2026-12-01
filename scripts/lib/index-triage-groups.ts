import type { TopicGroup } from "./index-triage";

/**
 * 同じ検索意図の記事のまとまり（2026-12-01、タイトルと本文の見出しを読んで判断）。
 * keeper は登録済み・登録履歴あり・本文が厚い順で選んだ。
 * ここを変えたら再実行して一覧を更新する。
 */
export const TOPIC_GROUPS: TopicGroup[] = [
  {
    topic: "中国で使えるVPNの選び方",
    keeper: "/china/vpn-comparison",
    members: ["/china/vpn-chiebukuro", "/china/vpn-free-trial"],
    evidence: "3本とも「中国で使えるVPNおすすめ」を比較。無料お試しは比較記事の1節で足りる",
  },
  {
    topic: "中国出張のネット準備",
    keeper: "/china/short-trip",
    members: ["/china/business-trip-chiebukuro"],
    evidence: "タイトルがどちらも「中国出張のネット準備」",
  },
  {
    topic: "中国赴任・駐在のネット環境",
    keeper: "/china/expat-net-chiebukuro",
    members: ["/china/expat-digital-prep"],
    evidence: "どちらも中国赴任者向けのネット・デジタル準備。keeper は登録履歴あり",
  },
  {
    topic: "中国で使えないアプリと代替手段",
    keeper: "/china/net-guide",
    members: [
      "/china/google-chiebukuro",
      "/china/map-apps",
      "/china/instagram-twitter-vpn",
      "/china/youtube-chiebukuro",
      "/china/chatgpt-vpn",
      "/china/zoom-teams",
    ],
    evidence: "ハブの「使えないアプリ一覧と対策」が各アプリを扱っている。各記事は2,100〜3,300字で一度も登録されていない",
  },
  {
    topic: "海外eSIMの選び方・設定",
    keeper: "/compare/best-esim",
    members: ["/china/esim-comparison", "/guide/esim-setup-chiebukuro"],
    evidence: "比較LP（登録済み）と同じeSIM比較・設定の話題。8月の統廃合案でも同じ判断",
  },
  {
    topic: "海外送金の手数料",
    keeper: "/compare/overseas-remittance",
    members: ["/guide/overseas-remittance-chiebukuro"],
    evidence: "どちらも海外送金の手数料比較。比較LPは登録済み",
  },
  {
    topic: "海外で使うクレジットカード",
    keeper: "/guide/travel-insurance-credit-card-chiebukuro",
    members: ["/guide/how-many-cards-chiebukuro", "/guide/expat-credit-card-chiebukuro"],
    evidence: "クレカの選び方・枚数・付帯保険が重なる。keeper は登録済みで表示が多い",
  },
  {
    topic: "海外のフリーWi-Fiの安全性",
    keeper: "/guide/hotel-wifi-safety",
    members: ["/china/free-wifi"],
    evidence: "どちらも空港・ホテルのフリーWi-Fiの危険性と対策",
  },
  {
    topic: "海外赴任前のスマホ・デジタル準備",
    keeper: "/guide/expat-checklist",
    members: ["/guide/smartphone-settings-before-travel"],
    evidence: "赴任・留学前にやるスマホ設定はチェックリストの一部",
  },
  {
    topic: "韓国でVPNは必要か",
    keeper: "/korea/net-guide",
    members: ["/korea/vpn-chiebukuro"],
    evidence: "ハブのタイトルが「VPNは必要？」を含む",
  },
  {
    topic: "タイでVPNは必要か",
    keeper: "/thailand/net-guide",
    members: ["/thailand/vpn-chiebukuro"],
    evidence: "ハブのタイトルが「VPNは必要？」を含む",
  },
  {
    topic: "ベトナムでVPNは必要か",
    keeper: "/vietnam/net-guide",
    members: ["/vietnam/vpn-chiebukuro"],
    evidence: "ハブのタイトルが「VPNは必要？」を含む",
  },
  {
    topic: "ベトナムのSIM・eSIM",
    keeper: "/vietnam/sim-chiebukuro",
    members: ["/vietnam/esim-comparison"],
    evidence: "どちらも「ベトナムのeSIMおすすめ」",
  },
  {
    topic: "UAEでLINE通話が使えない",
    keeper: "/uae/line-call-chiebukuro",
    members: ["/uae/whatsapp-line"],
    evidence: "どちらも「ドバイでLINE通話ができない理由と対策」",
  },
];
