---
title: "MUIのModel Context Protocol（Model Context Protocol (MCP) for MUI）"
original: "Model Context Protocol (MCP) for MUI"
---

# MUIのModel Context Protocol（Model Context Protocol (MCP) for MUI）

<p class="description">AIのクライアントから、Material UIの公式のドキュメントとコードの例を参照できます。</p>

:::annot
このページの要点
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

:::info
同じ文を、ほかのIDEのルールとしても使えます。ただし、ルールを置く場所はIDEによって違うことがあります。
:::

## トラブルシューティング（Troubleshooting）

MCPは別のパッケージとして提供され、手元で動き、`stdio`のトランスポートでAIのクライアントとやり取りします。[MCP inspector](https://modelcontextprotocol.io/docs/tools/inspector)でMCPを試すには、次のコマンドを使います。

```bash
npx -y @mui/mcp@latest
```
