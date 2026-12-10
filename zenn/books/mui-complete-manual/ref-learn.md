---
title: "入門：学習の資料・MCP・サンプル・テンプレート"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Learning resources](https://mui.com/material-ui/getting-started/learn/)
- [Model Context Protocol (MCP) for MUI](https://mui.com/material-ui/getting-started/mcp/)
- [Example projects](https://mui.com/material-ui/getting-started/example-projects/)
- [React templates](https://mui.com/material-ui/getting-started/templates/)
- [Blog template](https://mui.com/material-ui/getting-started/templates/blog/)
- [Checkout template](https://mui.com/material-ui/getting-started/templates/checkout/)
- [CRUD dashboard template](https://mui.com/material-ui/getting-started/templates/crud-dashboard/)
- [Dashboard template](https://mui.com/material-ui/getting-started/templates/dashboard/)
- [Marketing page template](https://mui.com/material-ui/getting-started/templates/marketing-page/)
- [Sign-in template](https://mui.com/material-ui/getting-started/templates/sign-in/)
- [Sign-in side template](https://mui.com/material-ui/getting-started/templates/sign-in-side/)
- [Sign-up template](https://mui.com/material-ui/getting-started/templates/sign-up/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# 学習の資料（Learning resources）

Material UIを初めて使う方へ。厳選した学習の資料で、すばやく使えるようになりましょう。

:::message
【この本の注釈】このページの要点
- 最初のデモは、`<Button>`コンポーネントを1つ置いた基本のアプリです
- ほかのライブラリやフレームワークとの組み合わせ方は、サンプルプロジェクトのページにあります
- 公式のドキュメントのほかに、コミュニティが作った無料の動画の講座が紹介されています
:::

## 最初のコンポーネント（Your first component）

次のデモは、`<Button>`コンポーネントを使った基本のMaterial UIのアプリです。[Button](https://mui.com/material-ui/react-button/)の`variant`を`outlined`に変えて、スタイルがどう変わるかを試してください。

デモ「ButtonUsage」（[公式サイトで動きを見る](https://mui.com/material-ui/getting-started/learn/#your-first-component)）

```html-embed
<div class="mui-demo"><span class="x0" role="button" style="text-align: center;">Hello world</span></div><style>:root{--mui-shape-borderRadius:4px;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<Button variant="contained">Hello world</Button>
```

:::details ButtonUsage.tsx（コードの全体、5行）
```tsx:ButtonUsage.tsx
import Button from '@mui/material/Button';

export default function ButtonUsage() {
  return <Button variant="contained">Hello world</Button>;
}
```
:::

## サンプルプロジェクト（Example projects）

[サンプルプロジェクト](#%E3%82%B5%E3%83%B3%E3%83%97%E3%83%AB%E3%83%97%E3%83%AD%E3%82%B8%E3%82%A7%E3%82%AF%E3%83%88%EF%BC%88example-projects%EF%BC%89-1)のページでは、Next.jsやViteなど、さまざまなReactのライブラリやフレームワークでMaterial UIを使うときの推奨の方法を紹介しています。

## テンプレート（Templates）

[基本のテンプレートの一覧](#react%E3%81%AE%E3%83%86%E3%83%B3%E3%83%97%E3%83%AC%E3%83%BC%E3%83%88%EF%BC%88react-templates%EF%BC%89)を使うと、次のアプリを作り始めるまでの時間を短くできます。

## おすすめの資料（Recommended resources）

公式のドキュメントのほかにも、コミュニティの多くの人が、Material UIを使うためのチュートリアルやガイドを作っています。

以下は、MUIが見つけたサードパーティの資料のうち、このライブラリのコンポーネントでアプリを作る方法を学ぶのに特によいものを選んだ一覧です。

### 無料（Free）

- [Material UI v7 Complete Course](https://www.youtube.com/watch?v=XQVcsGbMBCM)（Code Genix）：最新のバージョンのMaterial UIで作るのに必要なことを一通り扱う講座です。

- [React + Material UI - From Zero to Hero](https://www.youtube.com/playlist?list=PLDxCaNaYIuUlG5ZqoQzFE27CUOoQvOqnQ)（The Atypical Developerによる動画のシリーズ）：基本のインストールから高度なコンポーネントの実装まで、手を動かしながら進める詳しいシリーズです。

- [Material UI v5 Crash Course + Intro to React (2022 Edition)](https://www.youtube.com/watch?v=_W3uuxDnySQ)（Anthony Sistilli）：Material UIの使い方と使う理由に加え、テーマの設定とスタイルのカスタマイズの手引きもあります。

- [Material UI v5 Tutorial Playlist](https://www.youtube.com/playlist?list=PLlR2O33QQkfXnZMMZC0y22gLayBbB1UQd)（Nikhil Thadani、Indian Coders）：Create React Appを使い、Material UIのほとんどすべてのコンポーネントを扱う詳しい再生リストです。

- [The Clever Dev](https://www.youtube.com/channel/UCb6AZy0_D1y661PMZck3jOw)（Jon M）：Material UIの細かな仕組みを深く掘り下げる、質の高い動画が数十本あります。

:::message
【この本の注釈】補足：v7やv5の講座は、このドキュメントのバージョン（v9）より前のバージョンを扱っています。バージョンの間の違いは、公式の移行ガイドで確かめられます（根拠：公式のUpgrade to v7とUpgrade to v9のページ）。
:::

# MUIのModel Context Protocol（Model Context Protocol (MCP) for MUI）

AIのクライアントから、Material UIの公式のドキュメントとコードの例を参照できます。

:::message
【この本の注釈】このページの要点
- MUIのMCPサーバー（`@mui/mcp`）を使うと、AIのアシスタントが公式のドキュメントを引用して答えるようになります
- VS Code・Cursor・Windsurf、JetBrainsのIDE、Zed、Claude Codeでの設定の方法があります
- 接続できないときはMCP inspectorで確かめ、質問に使われないときはAIのクライアントにルールを書きます
:::

## MCPとは（What is MCP?）

Model Context Protocol（MCP）は、AIのアシスタントを、信頼できる実際のドキュメントとコードの情報源につなぐためのオープンな標準です。Material UIの利用者にとっては、正確で新しく、公式のドキュメントを直接参照した答えが得られるということです。

MCPについて詳しくは、[公式のドキュメント](https://modelcontextprotocol.io/docs/getting-started/intro)を見てください。

## MCPを使う理由（Why use MCP?）

広く使われているAIのコーディングアシスタントは、答えを出すのが得意で、単純な質問には特によく答えます。しかし、ドキュメントの複数の箇所の考え方を理解する必要がある、深く複雑な質問になると、存在しないリンクを作り出したり、無いドキュメントを引用したり、確かめにくい答えを返したりすることがよくあります。MCPは次のようにしてこれらの問題を解決します。

- 答えの中で、実際の情報源を直接引用する
- 実在するドキュメントにリンクする。404になる架空のリンクは出さない
- 公式に公開されたレジストリのコンポーネントのコードを使う

## インストールと設定（Installation and setup）

以下の節では、広く使われているエージェント型のコーディング環境で、Material UIのMCPを設定する方法を説明します。

### VS Code, Cursor, Windsurf

MCPの設定（「Settings」→「MCP」→「Add Server」）を開き、次の内容を加えます。

```json
"mcpServers": {
  "mui-mcp": {
    "type": "stdio",
    "command": "npx",
    "args": ["-y", "@mui/mcp@latest"]
  }
}
```

VS Codeの場合は、（Copilot Chatの）Agentモードも有効にし、`settings.json`に次の内容を加える必要があります。

```json
  "chat.mcp.enabled": true,
  "chat.mcp.discovery.enabled": true
```

### JetBrainsのIDE（JetBrains IDEs）

MCPの設定（「Settings」→「Tools」→「AI Assistant」→「Model Context Protocol (MCP)」）を開き、次の内容を加えます。

- Name：MUI MCP
- Command：`npx`
- Arguments：`-y @mui/mcp@latest`

「OK」と「Apply」を押します。

### Zed

Material UIのMCPサーバーは、拡張機能としても、独自のサーバーとしてもZedに加えられます。

#### 拡張機能として加える（As an extension）

キーの組み合わせ`cmd-shift-x`/`ctrl-shift-x`（macOS/Linux）か、コマンドパレットで`zed: extensions`を検索して、拡張機能のページを開きます。

「MUI MCP」を検索して、拡張機能をインストールします。追加の設定は要りませんが、必要なら`preferred_theme`と`component_filter`の項目を加えられます。

#### 独自のサーバーとして加える（As a custom server）

コマンドパレットで`agent: add context server`を検索し、次の内容を加えます。

```json
{
  "mui-mcp-server": {
    "command": {
      "path": "npx",
      "args": ["-y", "@mui/mcp@latest"],
      "env": {}
    }
  }
}
```

### Claude Code

Claude Codeは、ターミナルで動くAnthropicのエージェント型のコーディングツールです。

Material UIのMCPサーバーは、コマンドラインからClaude Codeに加えられます。

```bash
claude mcp add mui-mcp -- npx -y @mui/mcp@latest
```

既定では、作業中のプロジェクトのlocalスコープにMCPサーバーがインストールされます。

そのマシンのすべてのプロジェクトでMCPサーバーをいつも使えるようにしたい場合は、userスコープにインストールします。

```bash
claude mcp add mui-mcp -s user -- npx -y @mui/mcp@latest
```

Claude CodeでのMCPサーバーのスコープの階層と優先順位について詳しくは、Claude Codeの[公式のドキュメント](https://code.claude.com/docs/en/mcp#mcp-installation-scopes)を見てください。

## よくある問題（Common issues）

### MCPをインストールしたが、接続でエラーが出る（I've installed the MCP but there are errors in connection）

MCP inspectorを使って接続を調べてみてください。次のコマンドを実行します。

```bash
 npx @modelcontextprotocol/inspector
```

ターミナルに「🔍 MCP Inspector is up and running at http://127.0.0.1:6274」と表示されるまで待ちます。ブラウザでこのURLを開き、次の値を設定します。

- Transport type：Stdio
- Command：`npx`
- Arguments：`-y @mui/mcp@latest`

「Connect」を押し、接続されるまで待ちます。

接続されると、使えるツールの一覧が表示されます。接続できない場合は、MCP inspectorを実行したターミナルのログで詳しい内容を確かめてください。

### MCPをインストールしたが、質問しても使われない（I've installed the MCP but it's not being used when I ask questions）

MCPをインストールし、必要な設定をすべて有効にしたのに、質問したときに使われない場合は、MCPを使うよう指示するルールをAIのクライアントに与える必要があるかもしれません。

ほとんどのエディターでは、AIのアシスタントが従うルールを指定できます。たとえばVS Codeでは、`.github/instructions/mui.md`に新しいルールを作り、次の内容を加えます。

```text
## Use the mui-mcp server to answer any MUI questions --

- 1. call the "useMuiDocs" tool to fetch the docs of the package relevant in the question
- 2. call the "fetchDocs" tool to fetch any additional docs if needed using ONLY the URLs present in the returned content.
- 3. repeat steps 1-2 until you have fetched all relevant docs for the given question
- 4. use the fetched content to answer the question
```

:::message
同じ文を、ほかのIDEのルールとしても使えます。ただし、ルールを置く場所はIDEによって違うことがあります。
:::

## トラブルシューティング（Troubleshooting）

MCPは別のパッケージとして提供され、手元で動き、`stdio`のトランスポートでAIのクライアントとやり取りします。[MCP inspector](https://modelcontextprotocol.io/docs/tools/inspector)でMCPを試すには、次のコマンドを使います。

```bash
npx -y @mui/mcp@latest
```

# サンプルプロジェクト（Example projects）

Material UIを広く使われているライブラリやフレームワークと組み合わせた、サンプルとひな形の一覧です。

:::message
【この本の注釈】このページの要点
- Material UIのGitHubのリポジトリの`/examples`フォルダに、ほかのライブラリやフレームワークと組み合わせたサンプルがあります
- サーバーサイドレンダリングが要るならNext.js、軽いシングルページアプリならViteが推奨されています
- ひな形を選んだあとは、無料のテンプレートや、MUI Storeの有料のテーマとテンプレートも使えます
:::

## 公式の組み合わせ（Official integrations）

次の組み合わせのサンプルは、Material UIのGitHubのリポジトリの[`/examples`](https://github.com/mui/material-ui/tree/v9.x/examples)フォルダにあります。これらのサンプルは、Material UIをほかの広く使われているReactのライブラリやフレームワークと組み合わせたものです。最初の準備の手順を飛ばして、すぐに作り始められます。

:::message
どれを選べばよいか迷ったら、サーバーサイドレンダリングと、方針の決まったフレームワークの機能が欲しい場合はNext.jsを、軽いシングルページアプリ（SPA）ならViteをおすすめします。選べるものについて詳しくは、Reactの公式のドキュメントの[Creating a React App](https://react.dev/learn/creating-a-react-app)を見てください。
:::

<br />

## 無料のテンプレート（Free templates）

上のひな形から好きなものを選んだら、次は[無料のテンプレート](#react%E3%81%AE%E3%83%86%E3%83%B3%E3%83%97%E3%83%AC%E3%83%BC%E3%83%88%EF%BC%88react-templates%EF%BC%89)の一覧に進み、できあがったユーザーインターフェースを導入すると、さらに早く始められます。

## 有料のテーマとテンプレート（Premium themes and templates）

もっと複雑な、作り込まれたUIが欲しい場合は、MUI Storeの[有料のテーマとテンプレート](https://mui.com/store/?utm_source=docs&utm_medium=referral&utm_campaign=example-projects-store)を見てください。

# Reactのテンプレート（React templates）

Material UIでアプリを作り始めるための、無料のReactのテンプレートの一覧です。Reactのダッシュボード、Reactのマーケティングページなどがあります。

:::message
【この本の注釈】このページの要点
- 無料のテンプレートには、ダッシュボード、マーケティングページ、チェックアウトの流れ、サインインとサインアップのページ、ブログがあります
- どのテンプレートも独自のテーマとMaterial Design 2の既定のテーマを持ち、両方にライトとダークのモードがあります
- ページの一部を取り出してほかのページで使えるよう、区切りをコメントか別のファイルで示しています
- サンプルのプロジェクトと組み合わせると、すぐに始められるアプリになります
:::

## 無料のテンプレート（Free templates）

厳選した無料のMaterial UIのテンプレートには、ダッシュボード、マーケティングページ、チェックアウトの流れ、サインインとサインアップのページ、ブログがあります。それぞれ、ソースコードから直接、またはCodeSandboxかStackBlitzからダウンロードできます。

どのテンプレートにも独自のテーマとMaterial Design 2の既定のテーマがあり、どちらにもライトとダークのモードがあります。これらのスタイルは、ライブプレビューの右上で切り替えられます。

各レイアウトの区切りは、コメントか別のファイルで示しています。そのため、ページの一部（ヒーローの部分やフッターなど）を取り出して、ほかのページで使えます。これらのテンプレートを[サンプルのプロジェクト](#%E3%82%B5%E3%83%B3%E3%83%97%E3%83%AB%E3%83%97%E3%83%AD%E3%82%B8%E3%82%A7%E3%82%AF%E3%83%88%EF%BC%88example-projects%EF%BC%89-1)のどれかと組み合わせると、すぐに始められる完全なアプリになります。

:::message
改善できる点があれば、GitHubで[issue](https://github.com/mui/material-ui/issues/new/choose)か[プルリクエスト](https://github.com/mui/material-ui/pulls)を気軽に出してください。
:::

## 有料のテンプレート（Premium templates）

ほかのものを探していますか。下に示すような完全なテンプレートやテーマは、MUI Storeの[有料のテンプレートの区画](https://mui.com/store/?utm_source=docs&utm_medium=referral&utm_campaign=templates-store)にあります。

[![The MUI Store includes several carefully curated React templates using Material UI](https://mui.com/static/images/themes-display-light.png)](https://mui.com/store/?utm_source=docs&utm_medium=referral&utm_campaign=templates-store)

# ブログのテンプレート（Blog template）

:::message
【この本の注釈】このページの要点
- `blog`のフォルダと、共通のテーマを入れた`shared-theme`のフォルダを、自分のプロジェクトに写して使います
- 必要な依存パッケージは5つで、プロジェクトに入っているかを確かめます
- 写したあとは、`Blog`コンポーネントを読み込んで使います
:::

## 使い方（Usage）

1. 2つのフォルダ（`blog`と`shared-theme`）を、自分のプロジェクトか、[サンプルのプロジェクト](https://github.com/mui/material-ui/tree/v9.x/examples)のどれかに写します。
2. 必要な依存パッケージ（@mui/material, @mui/icons-material, @emotion/styled, @emotion/react, markdown-to-jsx）がプロジェクトに入っているかを確かめます。
3. `Blog`コンポーネントを読み込んで使います。

## デモ（Demo）

デモは https://mui.com/material-ui/getting-started/templates/blog/ で見られます。

# チェックアウトのテンプレート（Checkout template）

:::message
【この本の注釈】このページの要点
- `checkout`のフォルダと、共通のテーマを入れた`shared-theme`のフォルダを、自分のプロジェクトに写して使います
- 必要な依存パッケージは3つで、プロジェクトに入っているかを確かめます
- 写したあとは、`Checkout`コンポーネントを読み込んで使います
:::

## 使い方（Usage）

1. 2つのフォルダ（`checkout`と`shared-theme`）を、自分のプロジェクトか、[サンプルのプロジェクト](https://github.com/mui/material-ui/tree/v9.x/examples)のどれかに写します。
2. 必要な依存パッケージ（@mui/material, @emotion/styled, @emotion/react）がプロジェクトに入っているかを確かめます。
3. `Checkout`コンポーネントを読み込んで使います。

## デモ（Demo）

デモは https://mui.com/material-ui/getting-started/templates/checkout/ で見られます。

# CRUDダッシュボードのテンプレート（CRUD dashboard template）

:::message
【この本の注釈】このページの要点
- `crud-dashboard`のフォルダを自分のプロジェクトに写して使います
- 必要な依存パッケージは5つで、プロジェクトに入っているかを確かめます
- 写したあとは、`CrudDashboard`コンポーネントを読み込んで使います
:::

## 使い方（Usage）

1. フォルダ（`crud-dashboard`）を、自分のプロジェクトか、[サンプルのプロジェクト](https://github.com/mui/material-ui/tree/v9.x/examples)のどれかに写します。
2. 必要な依存パッケージ（@mui/material, @mui/icons-material, @emotion/styled, @emotion/react, react-router）がプロジェクトに入っているかを確かめます。
3. `CrudDashboard`コンポーネントを読み込んで使います。

## デモ（Demo）

デモは https://mui.com/material-ui/getting-started/templates/crud-dashboard/ で見られます。

# ダッシュボードのテンプレート（Dashboard template）

:::message
【この本の注釈】このページの要点
- `dashboard`のフォルダと、共通のテーマを入れた`shared-theme`のフォルダを、自分のプロジェクトに写して使います
- 必要な依存パッケージは9つで、プロジェクトに入っているかを確かめます
- 写したあとは、`Dashboard`コンポーネントを読み込んで使います
:::

## 使い方（Usage）

1. 2つのフォルダ（`dashboard`と`shared-theme`）を、自分のプロジェクトか、[サンプルのプロジェクト](https://github.com/mui/material-ui/tree/v9.x/examples)のどれかに写します。
2. 必要な依存パッケージ（@mui/material, @mui/icons-material, @emotion/styled, @emotion/react, @mui/x-charts, @mui/x-date-pickers, @mui/x-data-grid, @mui/x-tree-view, dayjs）がプロジェクトに入っているかを確かめます。
3. `Dashboard`コンポーネントを読み込んで使います。

## デモ（Demo）

デモは https://mui.com/material-ui/getting-started/templates/dashboard/ で見られます。

# マーケティングページのテンプレート（Marketing page template）

:::message
【この本の注釈】このページの要点
- `marketing-page`のフォルダと、共通のテーマを入れた`shared-theme`のフォルダを、自分のプロジェクトに写して使います
- 必要な依存パッケージは4つで、プロジェクトに入っているかを確かめます
- 写したあとは、`MarketingPage`コンポーネントを読み込んで使います
:::

## 使い方（Usage）

1. 2つのフォルダ（`marketing-page`と`shared-theme`）を、自分のプロジェクトか、[サンプルのプロジェクト](https://github.com/mui/material-ui/tree/v9.x/examples)のどれかに写します。
2. 必要な依存パッケージ（@mui/material, @mui/icons-material, @emotion/styled, @emotion/react）がプロジェクトに入っているかを確かめます。
3. `MarketingPage`コンポーネントを読み込んで使います。

## デモ（Demo）

デモは https://mui.com/material-ui/getting-started/templates/marketing-page/ で見られます。

# サインインのテンプレート（Sign-in template）

:::message
【この本の注釈】このページの要点
- `sign-in`のフォルダと、共通のテーマを入れた`shared-theme`のフォルダを、自分のプロジェクトに写して使います
- 必要な依存パッケージは4つで、プロジェクトに入っているかを確かめます
- 写したあとは、`SignIn`コンポーネントを読み込んで使います
:::

## 使い方（Usage）

1. 2つのフォルダ（`sign-in`と`shared-theme`）を、自分のプロジェクトか、[サンプルのプロジェクト](https://github.com/mui/material-ui/tree/v9.x/examples)のどれかに写します。
2. 必要な依存パッケージ（@mui/material, @mui/icons-material, @emotion/styled, @emotion/react）がプロジェクトに入っているかを確かめます。
3. `SignIn`コンポーネントを読み込んで使います。

## デモ（Demo）

デモは https://mui.com/material-ui/getting-started/templates/sign-in/ で見られます。

# 横に並べたサインインのテンプレート（Sign-in side template）

:::message
【この本の注釈】このページの要点
- `sign-in-side`のフォルダと、共通のテーマを入れた`shared-theme`のフォルダを、自分のプロジェクトに写して使います
- 必要な依存パッケージは4つで、プロジェクトに入っているかを確かめます
- 写したあとは、`SignInSide`コンポーネントを読み込んで使います
:::

## 使い方（Usage）

1. 2つのフォルダ（`sign-in-side`と`shared-theme`）を、自分のプロジェクトか、[サンプルのプロジェクト](https://github.com/mui/material-ui/tree/v9.x/examples)のどれかに写します。
2. 必要な依存パッケージ（@mui/material, @mui/icons-material, @emotion/styled, @emotion/react）がプロジェクトに入っているかを確かめます。
3. `SignInSide`コンポーネントを読み込んで使います。

## デモ（Demo）

デモは https://mui.com/material-ui/getting-started/templates/sign-in-side/ で見られます。

# サインアップのテンプレート（Sign-up template）

:::message
【この本の注釈】このページの要点
- `sign-up`のフォルダと、共通のテーマを入れた`shared-theme`のフォルダを、自分のプロジェクトに写して使います
- 必要な依存パッケージは4つで、プロジェクトに入っているかを確かめます
- 写したあとは、`SignUp`コンポーネントを読み込んで使います
:::

## 使い方（Usage）

1. 2つのフォルダ（`sign-up`と`shared-theme`）を、自分のプロジェクトか、[サンプルのプロジェクト](https://github.com/mui/material-ui/tree/v9.x/examples)のどれかに写します。
2. 必要な依存パッケージ（@mui/material, @mui/icons-material, @emotion/styled, @emotion/react）がプロジェクトに入っているかを確かめます。
3. `SignUp`コンポーネントを読み込んで使います。

## デモ（Demo）

デモは https://mui.com/material-ui/getting-started/templates/sign-up/ で見られます。
