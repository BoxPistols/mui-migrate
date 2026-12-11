---
title: "Material Design 3とMUI：いまの対応と見通し（2/2）2. ほかのライブラリを使う"
---

### 2. ほかのライブラリを使う

Google自身のWeb向けのMD3の実装はMaterial Web（`@material/web`、https://material-web.dev/ ）です。Web Componentsで作られていて、Reactを含む多くのフレームワークで動くと書かれています（https://material-web.dev/about/intro/ ）。npmの最新は2.5.0です（2026年7月15日の公開。2026年12月10日に`npm view`で確認）。ただし、上のとおり保守のみの状態で、Material 3 Expressiveは実装されていません。

MD3の配色（トーンのパレットと色の役割）を作る計算は、Googleの`@material/material-color-utilities`（https://github.com/material-foundation/material-color-utilities ）で行えます。部品のライブラリではありませんが、Material UIのテーマにMD3の色を入れるときに使えます。

Googleの公式でない、Reactや素のWeb向けのMD3の部品のライブラリもあります。この章では、公式サイトで現状を確かめられたものだけを挙げる方針なので、名前は挙げません。選ぶときは次を確かめます。

確かめること:

- MD3のどこまで（Material 3 Expressiveを含むか）を実装しているか
- 保守が続いているか（最後のリリースの日、issueへの反応）
- サーバーでの描画（SSR）に対応しているか。Web Componentsのライブラリでは特に確かめる
- Material UIからの移行の量。部品の名前とpropが違うので、画面のコードを書き換えることになる
- Material UIと並べて使う場合、2つのスタイルの仕組みと2つのテーマを保つことになる

### 3. 待つ

MUIは2024年12月より後、MD3への対応の時期を公表していません。待つ場合は、次のところを見ておくと変化に気づけます。

- issue #29345（https://github.com/mui/material-ui/issues/29345 ）。マイルストーンとラベルの変化
- マイルストーンの一覧（https://github.com/mui/material-ui/milestones/ ）。いまは「v10 (Material UI)」がある
- 公式ブログ（https://mui.com/blog/ ）のメジャーバージョンの告知
- 概要のページの「Material UI supports Material Design 2.」の文

確かめること:

- 待つ間に作る画面が、MD2の見た目のままで困らないか
- 待つ間にテーマで寄せた場合、MUIが対応したときに、そのテーマを外す手間がどれくらいか

### 選び方の目安

| 状況 | 向いている選択肢 |
| --- | --- |
| 既にMaterial UIで作った画面があり、色と形がMD3に近ければよい | テーマで寄せる |
| MD3の部品の構造（Navigation rail、Search、Split buttonなど）が多く要る | ほかのライブラリか、自分で部品を作る。ほかのライブラリは上の確かめることを見る |
| Material UIのData GridなどMUI Xの部品を使う | テーマで寄せる。Data Gridは、Material UIのテーマの`palette`（`background.paper`、`text.primary`、`primary.main`など）から色を決める（`@mui/x-data-grid/material/variables.js`） |
| 見た目を急いで変える必要がない | 待つ。ただし時期は公表されていない |
