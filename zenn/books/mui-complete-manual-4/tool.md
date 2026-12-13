---
title: "mui-migrateで直す"
---

:::message
道具mui-migrateのリポジトリは、この章を書いた時点（2026年12月）ではまだ公開していません。この章のコマンドの`<owner>`は、公開したときに実際の場所に書き換えます。それまでは、道具が何を検査してどう直すかを知るための資料として読んでください。
:::

## 道具を入れる

mui-migrateはnpmのレジストリには公開していません。GitHubのリポジトリとリリースから入れます。

Claude Codeのプラグインとして入れるときは、Claude Codeの中で次の2行を実行します。

```
/plugin marketplace add BoxPistols/mui-migrate@plugin
/plugin install mui-migrate@mui-migrate
```

続けて、リポジトリの`docs/CLAUDE.md.append`の数行を、自分のプロジェクトの`CLAUDE.md`に足します。AIがスタイルを書く前に決まりを読むようになります。

CLIは入れずに試せます。自分のプロジェクトの一番上のフォルダで次を実行すると、一覧が出ます。ファイルは変わりません。

```bash
npx github:BoxPistols/mui-migrate audit src
```

続けて使うときは、リリースのファイルをプロジェクトに入れます。CLIとESLintのプラグインが一緒に入ります。

```bash
npm i -D https://github.com/BoxPistols/mui-migrate/releases/download/v0.3.1/mui-migrate-0.3.1.tgz
```

CLIは、対象のプロジェクトに入っている`typescript`（5か6）でコードを読みます。入っていないときや対応していないときは、同梱の`typescript`を使います。

自分のプロジェクトの一番上のフォルダで`init`を1回実行すると、設定のファイル（`.claude/mui-migrate/config.json`）ができ、ESLintとコミット前の検査に足す行が、そのまま貼れる形で表示されます。

```bash
npx mui-migrate init
```

表示されたとおりに`eslint.config.js`へ2行を足すと、ESLintが検知し、`eslint --fix`（エディタの保存時の修正でも同じ）が直します。直すのは、同じ見た目のまま移せるものだけです。ループの中の`sx`は`styled`の部品になり、設定の`tokens`に対応を書いた色と余白はテーマの値になります。ループの変数を参照する`sx`のように人が決める箇所は、直さずに知らせます。

## 実行する

自分のプロジェクトの一番上のフォルダ（`package.json`のある場所）で実行します。

まず一覧を出します。ファイルは変わりません。

```bash
npx mui-migrate audit src
```

一覧で`HIGH`の付いたファイルを1つ選び、書き換えの差分を見ます。これもファイルは変わりません。

```bash
npx mui-migrate convert src/components/TaskList.tsx
```

差分を読んで問題が無ければ、`--write`を付けて書き換えます。1つのファイルを書き換えたら、画面で見た目を確かめてからコミットし、次のファイルに進みます。機能の変更と同じコミットに混ぜないでください。

```bash
npx mui-migrate convert src/components/TaskList.tsx --write
```

自分の変更した行だけを検査するときは`check`を使います。問題が無ければ何も出ません。

```bash
npx mui-migrate check
```

![見本「Workflow」の画面](/images/mui-complete-manual/book/rule-start/Workflow.png =700x)

:::details Workflow.tsx（コード、67行）
```tsx:Workflow.tsx
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

// 1つのファイルずつ、一覧→差分→書き換え→確かめる、を繰り返す。ファイルが変わるのは3つめだけ
type Step = { command: string; what: string; writes: boolean };

const steps: Step[] = [
  { command: 'npx mui-migrate audit src', what: 'sxの一覧を出し、HIGHのファイルを1つ選ぶ', writes: false },
  { command: 'npx mui-migrate convert <ファイル>', what: '書き換えの差分を読む', writes: false },
  { command: 'npx mui-migrate convert <ファイル> --write', what: '書き換える', writes: true },
  { command: '画面をライトとダークで開く', what: '見た目が変わっていないか確かめ、コミットする', writes: false },
];

const Flow = styled('ol')(({ theme }) => ({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  display: 'grid',
  gridTemplateColumns: 'repeat(4, 1fr)',
  gap: theme.spacing(1),
  width: '100%',
}));

const StepCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(1.25),
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(0.75),
}));

const StepNumber = styled(Typography)(({ theme }) => ({ fontSize: 12, fontWeight: 700, color: theme.palette.text.secondary }));

const Command = styled('code')({ fontFamily: 'monospace', fontSize: 12, overflowWrap: 'anywhere' });

const What = styled(Typography)({ fontSize: 13, lineHeight: 1.5 });

const Loop = styled(Typography)(({ theme }) => ({ fontSize: 12, color: theme.palette.text.secondary, marginTop: theme.spacing(1.25) }));

function StepItem({ step, index }: { step: Step; index: number }) {
  return (
    <li>
      <StepCard variant="outlined">
        <StepNumber>{index + 1}</StepNumber>
        <Command>{step.command}</Command>
        <What>{step.what}</What>
        {step.writes ? <Chip label="ファイルが変わる" size="small" color="primary" /> : <Chip label="ファイルは変わらない" size="small" variant="outlined" />}
      </StepCard>
    </li>
  );
}

export default function Workflow() {
  return (
    <Box sx={{ width: '100%' }}>
      <Flow>
        {steps.map((step, index) => (
          <StepItem key={step.command} step={step} index={index} />
        ))}
      </Flow>
      <Loop>1つのファイルを書き換えたら1に戻り、次のファイルに進む。機能の変更と同じコミットに混ぜない</Loop>
    </Box>
  );
}
```
:::

## 出力の読み方

`audit`は、`sx`の場所を優先度の順に表にします。同梱の見本に実行すると、先頭は次のようになります。

```
sx: 22 か所（3 ファイル） HIGH 9 / MEDIUM 6 / LOW 7
直書きの色 7 / 直書きの長さ 9
```

続けて、次の表が出ます。端末には`|`で区切った文字として出ます。

| 優先度 | 場所 | 要素 | ループ | キー数 | 直書き |
|---|---|---|---|---|---|
| HIGH | sandbox/src/components/TaskList.tsx:13 | ListItem | 1 | 5 | 1 |
| MEDIUM | sandbox/src/components/StatusPanel.tsx:6 | Paper | 0 | 3 | 1 |
| LOW | sandbox/src/components/TaskList.tsx:7 | Box | 0 | 4 | 0 |

- 優先度：`HIGH`はループの中の`sx`で、`styled`にする対象です。`MEDIUM`はループの外で、直書きの値があるか、指定が5つ以上あるものです。`LOW`はそのままでよいことが多いものです
- 場所：ファイルと行の番号です
- ループ：`.map()`の何重目の中にあるかです。0はループの外です
- キー数：`sx`に書かれた指定（`p`、`color`など）の数です
- 直書き：テーマの値を使っていない色や長さの数です

`convert`は、変換前と変換後を`-`と`+`の行で並べ、最後にまとめと解説の場所を出します。

```
TaskList.tsx: styledにした2か所、sxのまま直した1か所（ドライラン。書き込むには --write）
  sxのまま8行目 <Typography>: typography: 'h6' → variant="h6"
  残した24行目 <Chip>: 変数 t を参照しています（props で受け取る形に直す必要があります）
  解説: ループの中のsxは、名前の付いたstyledの部品にする（…/rules/loop-sx-to-styled.md）  公式: https://mui.com/…
```

- 「styledにした」：ループの中の`sx`を、ファイルの末尾に作った`styled`の部品に移した数です。部品の名前（`TaskListListItem`など）は機械的に付くので、役割の名前に変えてください
- 「sxのまま直した」：`sx`は残し、値だけをテーマの書き方に直した箇所です
- 「残した」：自動では直せないので、人が決める箇所です。理由が1行で付きます。理由が「変数 … を参照しています」の箇所は、`convert`に`--props`を付けると移せるものがあります（条件で切り替わる値はpropsと`variants`に、文字列の値はCSS変数に移します）。移せる形と移せない形は、「ループの変数で変わる見た目は、propsかCSS変数で渡す」の章にあります
- 「解説」：その直しに当たるページの場所と、根拠にしたMUI公式のページです

## 見た目が変わっていないか確かめる

自分のプロジェクトでは、書き換えたファイルを使っている画面を開き、ライトとダークの両方で、変換前と同じに見えるかを確かめます。マウスを載せたときの色（`&:hover`）も見ます。

同梱の見本で、変換の手順ごとに見た目が変わらないことを確かめた結果は、公開サイトの https://mui-migrate.netlify.app/#process で見られます。手元で撮り直すときは、リポジトリを`git clone https://github.com/BoxPistols/mui-migrate.git`で手元に置き、そのフォルダで次を実行して、http://localhost:5180/#process を開きます。

```bash
cd visual-test
npm ci
npx playwright install chromium
npm run compare
npm run dev
```

`npm run compare`は、見本を手順ごとにライト・ダーク、幅375pxと1280px、通常とマウスを載せた状態で撮り、1つ前の手順と画素単位で比べます。画面の上部の「直すつもりのない見た目の変化」が0件なら、意図しない変化はありません。直すつもりで変えた手順（ダークの色を直したときなど）は、変換前と変換後を並べて表示します。

## AIへの頼み方

プラグインを入れているときは、次のように頼めます。

- 自分の変更した行だけを直してもらう：`/mui-migrate:sx-fix`
- 既存のファイルを1つずつ移してもらう：`/mui-migrate:sx-migrate 1`（数は一度に移すファイルの数）。進み具合は`/mui-migrate:sx-migrate status`で見られます
- 直した理由を聞く：「このsxをstyledにしたのはなぜ？」「このコードの何が問題？」と聞くと、`sx-explain`のスキルが解説を読んで答えます

プラグインを入れていないときは、解説のファイルを読むよう指示してから頼みます。

```
mui-migrateのrules/start.mdの「使い分けの表」と、当たるrules/*.mdを読んでから、
src/components/TaskList.tsxのsxを直してください。
ループの中のsxはstyledに、1か所だけのsxはsxのまま残し、色と余白はテーマの値にしてください。
直した箇所ごとに、どの解説に当たるかと、MUI公式のURLを添えてください。
自動で決められない箇所（色をどのテーマの色にするかなど）は直さずに一覧にしてください。
```

AIの答えを受け取ったら、差分の行数が想定より多くないか（頼んでいない箇所まで変えていないか）と、ライトとダークで見た目が変わっていないかを確かめます。
