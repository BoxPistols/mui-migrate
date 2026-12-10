// プレビューの設定。ツールバーの3つ（言語、配色、テーマ）と、デモをMUIのテーマで包むdecoratorを置く
import * as React from "react";
import type { Decorator, Preview } from "@storybook/react-vite";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { DEFAULT_GLOBALS, normalizeGlobals, syncGlobals } from "../src/globals";
import { THEMES } from "../src/theme";
// MUIの既定のフォント（Roboto）。公式のインストールの手順と同じく @fontsourceから読む
import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";

// Docsの本文の部品にも、ツールバーの値を伝える（描いている最中に別の部品の状態を変えないよう、描いた後に伝える）
function SyncGlobals({ value }: { value: unknown }) {
  React.useEffect(() => syncGlobals(value), [value]);
  return null;
}

const withMuiTheme: Decorator = (Story, context) => {
  const globals = normalizeGlobals(context.globals);
  // 公式サイトがiframeで見せるデモの高さ（scripts/generate.mjsがparameters.muiFrameに書く）
  const frame = typeof context.parameters.muiFrame === "number" ? context.parameters.muiFrame : 0;
  // 配色とテーマを替えたら作り直す。ThemeProviderのdefaultModeは最初の1回しか読まれないため
  return (
    <ThemeProvider
      key={`${globals.theme}-${globals.scheme}`}
      theme={THEMES[globals.theme]}
      defaultMode={globals.scheme}
      storageManager={null}
      disableTransitionOnChange
    >
      <SyncGlobals value={context.globals} />
      <CssBaseline />
      {frame ? (
        // transformを付けた要素は、中のposition: fixedの基準になる。固定の要素が枠の外（Docsのページ）に出ない
        <div style={{ height: frame, overflow: "auto", transform: "translateZ(0)" }}>
          <Story />
        </div>
      ) : (
        <Story />
      )}
    </ThemeProvider>
  );
};

const preview: Preview = {
  globalTypes: {
    locale: {
      description: "Docsの本文の言語 / Language of the docs text",
      toolbar: {
        title: "言語 / Language",
        icon: "globe",
        items: [
          { value: "ja", title: "日本語", right: "ja" },
          { value: "en", title: "English", right: "en" },
        ],
        dynamicTitle: true,
      },
    },
    scheme: {
      description: "デモの配色 / Color scheme of the demos",
      toolbar: {
        title: "配色 / Color scheme",
        icon: "mirror",
        items: [
          { value: "light", title: "ライト / Light" },
          { value: "dark", title: "ダーク / Dark" },
        ],
        dynamicTitle: true,
      },
    },
    theme: {
      description: "デモのテーマ / Theme of the demos",
      toolbar: {
        title: "テーマ / Theme",
        icon: "paintbrush",
        items: [
          { value: "default", title: "既定 / Default" },
          { value: "reset", title: "リセット / Reset" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: DEFAULT_GLOBALS,
  decorators: [withMuiTheme],
  parameters: {
    layout: "padded",
    controls: { disable: true },
    docs: { codePanel: false },
  },
};

export default preview;
