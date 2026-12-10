// 公式のデモを1つだけ描く。?demo=components/buttons/BasicButtons のように指定する。
// 描いた結果は scripts/capture.mjs が読み取り、Zenn の html-embed に載せる HTML と CSS にする。
import * as React from "react";
import { createRoot } from "react-dom/client";
import createCache from "@emotion/cache";
import { CacheProvider } from "@emotion/react";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider, createTheme } from "@mui/material/styles";
// @ts-expect-error 型の宣言の無い.mjs（道具`mui-migrate modernize`のレシピ）
import { RECIPES } from "../../../modern/recipes.mjs";

type DemoModule = { default: React.ComponentType };
type DemoState = { status: "ok" | "error" | "missing"; message?: string };

declare global {
  interface Window {
    __demo?: DemoState;
  }
}

// upstream は公式のデモ、book はこの本で書いたデモ（id が book/ で始まる）
const modules = import.meta.glob<DemoModule>(["./upstream/**/*.tsx", "./book/**/*.tsx"]);

// Zenn の埋め込みは、ダークのときに <html data-theme="dark"> を付ける。
// テーマの色を CSS 変数で出し、同じ属性で切り替わるようにする
const base = {
  cssVariables: { colorSchemeSelector: "data-theme" },
  colorSchemes: { light: true, dark: true },
} as const;
const theme = createTheme(base);

// この本で書いたデモは、入力欄のラベルを枠の外の上に置くテーマで描く（`modern/recipes.mjs`のlabelのレシピ）。
// 公式のデモは、公式のページと同じ既定のテーマのまま描く。
// デモが自分のThemeProviderを持つときは、そのテーマだけが効く（ここの設定は届かない）
const labelRecipe = RECIPES.find((recipe: { id: string }) => recipe.id === "label");
const bookTheme = createTheme({ ...base, ...labelRecipe.build() });

// speedy: false にすると、Emotion は規則を1つずつ <style> の文字として書く。
// 取り出す側が、ブラウザが解釈し直した文字ではなく、書かれたとおりの CSS を読めるようにする
// （ブラウザが返す文字は、var() を含むまとめ書きの一部を落とすことがある）。
// 接頭辞を足す処理は外す。埋め込みの大きさ（1つ50KBまで）を抑えるため
const cache = createCache({ key: "css", speedy: false, stylisPlugins: [] });

class Boundary extends React.Component<{ children: React.ReactNode }, { message?: string }> {
  state: { message?: string } = {};

  static getDerivedStateFromError(error: unknown) {
    return { message: error instanceof Error ? error.message : String(error) };
  }

  componentDidCatch(error: unknown) {
    window.__demo = { status: "error", message: error instanceof Error ? error.message : String(error) };
  }

  render() {
    return this.state.message ? <pre>{this.state.message}</pre> : this.props.children;
  }
}

function Ready({ children }: { children: React.ReactNode }) {
  React.useEffect(() => {
    window.__demo ??= { status: "ok" };
  }, []);
  return children;
}

async function main() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("demo") ?? "";
  const load = modules[id.startsWith("book/") ? `./${id}.tsx` : `./upstream/${id}.tsx`];
  if (!load) {
    window.__demo = { status: "missing", message: id };
    return;
  }
  const mod = await load();
  const Demo = mod.default;
  const mode = params.get("mode") === "dark" ? "dark" : "light";
  createRoot(document.getElementById("root") as HTMLElement).render(
    <CacheProvider value={cache}>
      <ThemeProvider theme={id.startsWith("book/") ? bookTheme : theme} defaultMode={mode} storageManager={null} disableTransitionOnChange>
        <CssBaseline />
        <div className="mui-demo">
          <Boundary>
            <Ready>
              <Demo />
            </Ready>
          </Boundary>
        </div>
      </ThemeProvider>
    </CacheProvider>,
  );
}

main().catch((error: unknown) => {
  window.__demo = { status: "error", message: error instanceof Error ? error.message : String(error) };
});
