import type { Credential, ProcessStep, WorkExample } from "@/types";

export const workExamples: WorkExample[] = [
  {
    task: "営業先リストの確認",
    ai: "候補の会社を公開情報と照らし合わせ、条件に合うかどうかの案を根拠のURL付きで出す",
    human: "根拠を見て、載せるか外すかを決める",
  },
  {
    task: "週報や月報の集計",
    ai: "活動記録を集計し、前の週から大きく変わった数字と、確認が必要な行を示す",
    human: "変化の理由を確かめ、報告の文面を仕上げる",
  },
  {
    task: "商談後の引き継ぎ",
    ai: "商談メモから、約束したこと、期日、担当者を抜き出して一覧にする",
    human: "抜けや誤りを直し、次の連絡をする",
  },
];

export const processSteps: ProcessStep[] = [
  {
    title: "話を伺う",
    description:
      "オンラインで30分ほど、最近の作業を一つ選んで、誰が何を見て何を作っているかを教えていただきます。AIを使わずに手順の見直しで済みそうなら、そうお伝えします。",
    outcome: "最初に手をつける作業の候補",
  },
  {
    title: "小さく試す",
    description:
      "一つの作業に絞って試作し、今のやり方と同じ材料で比べます。かかる時間と間違いの数を測り、続ける価値があるかを一緒に判断します。",
    outcome: "今のやり方と比べた結果",
  },
  {
    title: "現場に入れて直す",
    description:
      "普段お使いのツールにつなぎ、実際に使う方の声を聞きながら直します。人が確認する箇所と、うまく動かないときの対処も決めておきます。",
    outcome: "現場で使い続けられる仕組み",
  },
];

export const credentials: Credential[] = [
  {
    title: "商品画像の分類とデータ分析",
    description:
      "ZOZOで、商品画像の背景をAIで自動分類し、背景の有無とクリック率の関係を統計的に調べました。進め方と結果を会社の技術ブログで公開しています。",
    link: {
      label: "ZOZO TECH BLOGで読む",
      href: "https://techblog.zozo.com/entry/background-ctr-analysis",
    },
  },
  {
    title: "企業でのAI開発",
    description:
      "複数の企業のインターンで、行動ログから日記を作るAIの試作版や画像解析AIを開発しました。データエンジニアとしての業務も経験しています。",
    link: { label: "経歴を見る", href: "/#experience" },
  },
  {
    title: "オープンソースの共同開発",
    description:
      "数学の研究者がAIの学習を試しやすくするライブラリ「CALT」を共同で開発し、公開しています。データの準備から学習までをまとめて扱えます。",
    link: { label: "GitHubで見る", href: "https://github.com/HiroshiKERA/calt" },
  },
  {
    title: "AIの推論についての研究",
    description:
      "AIに計算の途中経過を書かせるとき、どの順番なら学びやすいかを調べ、ICML 2025のワークショップで発表しました。",
    link: { label: "論文を読む", href: "https://arxiv.org/abs/2506.23875" },
  },
];

/**
 * 内容が決まるまでの仮置き。本番環境では表示されない。
 * 決まった項目は credentials に移す。
 */
export const draftCredentials: Credential[] = [
  {
    title: "現在の仕事での経験",
    description: "担当してきた開発の内容を、2〜3行で載せる場所です。",
  },
  {
    title: "業務改善の事例",
    description:
      "困っていたこと、変えたこと、作業時間の前後の数字を載せる場所です。",
  },
];

export const showDrafts = process.env.VERCEL_ENV !== "production";

const inquirySubject = "業務改善の相談";
const inquiryBody = [
  "会社名とお名前：",
  "時間がかかっている作業：",
  "その作業の頻度と、1回にかかる時間：",
  "使っているツール：",
  "話しやすい日時：",
].join("\r\n");

export function inquiryMailto(email: string) {
  return `mailto:${email}?subject=${encodeURIComponent(inquirySubject)}&body=${encodeURIComponent(inquiryBody)}`;
}
