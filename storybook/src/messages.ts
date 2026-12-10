// Docsのページに出す、このStorybookの文言（本文の訳と原文ではないもの）。日本語と英語の両方を置く
import type { Locale } from "./globals";

export const MESSAGES = {
  ja: {
    source: "原文",
    officialPage: "公式サイトのページ",
    version: "対象のバージョン",
    showingJa: "日本語訳を表示しています。ツールバーの「言語 / Language」で英語の原文に切り替えられます。",
    showingEn: "Showing the original English text. Use “言語 / Language” in the toolbar to switch to the Japanese translation.",
    callout: { info: "情報", success: "ヒント", warning: "注意", error: "警告", annot: "この本の注釈" },
    demoExcluded: "このデモは描いていません",
    demoReason: "理由",
  },
  en: {
    source: "Source",
    officialPage: "Official page",
    version: "Version",
    showingJa: "日本語訳を表示しています。ツールバーの「言語 / Language」で英語の原文に切り替えられます。",
    showingEn: "Showing the original English text. Use “言語 / Language” in the toolbar to switch to the Japanese translation.",
    callout: { info: "Info", success: "Tip", warning: "Warning", error: "Caution", annot: "Note from the Japanese edition" },
    demoExcluded: "This demo is not rendered",
    demoReason: "Reason",
  },
} as const satisfies Record<Locale, unknown>;
