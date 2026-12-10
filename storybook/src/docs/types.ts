// scripts/generate.mjsが書く、ページの中身（src/generated/content/*.json）の形
export type CalloutKind = "info" | "success" | "warning" | "error" | "annot";

// 外したデモの理由（日本語と英語）
export type Reason = { ja: string; en: string };

export type Segment =
  | { t: "md"; text: string }
  | { t: "callout"; kind: CalloutKind; children: Segment[] }
  | { t: "demo"; key: string; story: string | null; reason: Reason | null; codeOpen: boolean };

export type LocalizedContent = {
  segments: Segment[];
  // 見出しの行の文字と、公式サイトと同じid
  headings: [string, string][];
};

export type PageContent = {
  id: string;
  title: string;
  url: string;
  version: string;
  ja: LocalizedContent;
  en: LocalizedContent;
};
