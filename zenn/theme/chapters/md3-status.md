---
title: "Material Design 3とMUI：いまの対応と見通し"
---

GoogleのMaterial Designの最新はMaterial Design 3ですが、Material UI v9.6.0の部品はMaterial Design 2をもとにしています。この章では、MUIがMaterial Design 3への対応についてこれまで公表してきたことを、出どころと日付を付けて時系列で並べ、公式が書いている見通しと、書いていないことを分けて示します。読み終えると、Material Design 3を使いたいときに、Material UIのテーマで寄せるか、ほかのライブラリを使うか、待つかを、確かめるべき点を押さえて選べるようになります。

この章の内容は、2026年12月10日に確かめたものです。引用には英語の原文と和訳を並べ、出どころのURLを付けます。

## この章で使う言葉

| 言葉 | 意味 |
| --- | --- |
| Material Design 2（MD2） | Material Designの2つめの仕様。仕様のサイトは https://m2.material.io/ |
| Material Design 3（MD3） | その次の仕様。発表のときの名前がMaterial You。仕様のサイトは https://m3.material.io/ |
| Material 3 Expressive | 2025年5月13日に公表された、MD3の更新。部品の追加と変更、動きのばね、強調した文字のスタイルなどを足したもの |
| Material UI | MUI社が作るReactの部品のライブラリ（`@mui/material`） |

Material 3 Expressiveについて、Material Designの公式ブログは次のように書いています。

> And to be clear — M3 Expressive isn't a new version of the system. We're not deprecating M3, and this isn't "M4."
>
> はっきりさせておくと、M3 Expressiveはシステムの新しいバージョンではありません。M3を非推奨にはしておらず、これは「M4」ではありません。

出どころ: https://m3.material.io/blog/building-with-m3-expressive （2025年5月13日の記事。2026年12月10日に確認）

## Material UI v9.6.0の部品は、Material Design 2をもとにしている

### 公式のドキュメントの記述

Material UIの概要のページ（v9.6.0）は、次のように書いています。

> Material UI supports Material Design 2. You can follow this GitHub issue for future design-related updates.
>
> Material UIはMaterial Design 2に対応しています。デザインに関わる今後の更新は、このGitHubのissueで追えます。

出どころ: https://mui.com/material-ui/getting-started/overview/ （2026年12月10日に確認。ページの上に「v9.6.0」と出ている）

文中の「このGitHubのissue」は、https://github.com/mui/material-ui/issues/29345 です。概要のページの「Material Design」のリンク先も、MD2の仕様のサイト（https://m2.material.io/ ）です。色、パレット、Paper、ブレークポイントのページも、MD2の仕様のサイトにリンクしています。

### ソースに残っているMD2の形

v9.6.0のソースと既定のテーマにも、MD2の仕様をもとにした値が残っています。

| ところ | v9.6.0の値 | 確かめた場所 |
| --- | --- | --- |
| 主な色 | `palette.primary.main`は`#1976d2`（2014年のMaterial Designの色の`blue[700]`） | 既定のテーマの値 |
| 影 | `shadows`は25段。Paperの`elevation`の数で段を選ぶ | 既定のテーマの値、`Paper/Paper.js` |
| ダークの面 | `elevation`の段に応じて白の半透明の色を重ねる。計算の式のコメントに、MDCのiOSの実装を参考にしたとある | `styles/getOverlayAlpha.js` |
| ボタンの文字 | `typography.button.textTransform`が`uppercase` | 既定のテーマの値 |
| ボタンの形 | `variant`は`contained`、`outlined`、`text`の3つ。角は`shape.borderRadius`（4px） | `Button/Button.js` |
| Fab | 丸（`borderRadius: '50%'`） | `Fab/Fab.js` |

次の見本は、左が既定のテーマ、右が色・角・影・文字の形だけをMD3の基準の値に寄せたテーマです。右のテーマの書き方と、寄せたときに起きることは「Material Design 3とMUI：違いと、寄せるときに起きること」で説明します。

{{demo md3-status/Overview}}

## MUIがこれまでに公表してきたこと

MUIの公式ブログ、ドキュメント、GitHubのissue（MUIの社員の書き込み）、npmの記録から、MD3に関わるものを古い順に並べました。日付は、それぞれのページに出ている日付か、GitHubの記録の日付（協定世界時）です。

### 2021年から2022年：実験用のパッケージで試す

| 日付 | 出来事 | 出どころ |
| --- | --- | --- |
| 2021年10月27日 | 利用者がissue #29345「Adopt material design 3 specs」を立てる。2022年1月12日に「Adopt Material Design 3 / Material You」に改名 | https://github.com/mui/material-ui/issues/29345 |
| 2022年1月11日 | MUIのメンバーが、MD3への変更は互換性を壊す変更なので`@mui/material`の部品は変えられず、実験用のパッケージ`@mui/material-next`で試すのがよいと書く | https://github.com/mui/material-ui/issues/29345#issuecomment-1009742112 |
| 2022年1月12日 | 別のメンバーが、`@mui/material-next`は実験用で、予告なく互換性を壊す変更を入れるため、本番で頼るのは安全でないと書く | https://github.com/mui/material-ui/issues/29345#issuecomment-1010827474 |
| 2022年8月23日 | メンバーが、MD3はまだ成熟していないので、Material UIが近いうちに大きく作り直されることはないだろうと書く。同じ書き込みで、Material UI v5のテーマのカスタマイズでMD3に似せたテーマは作れると書く | https://github.com/mui/material-ui/issues/29345#issuecomment-1223655334 |
| 2022年10月12日 | 実装の方針を話し合うディスカッション「[RFC] Material You support implementation strategy in Material UI」が立つ。条件として、互換性を壊さないこと（選んで使う形）と、少しずつ移れることを挙げる | https://github.com/mui/material-ui/discussions/34738 |
| 2022年11月23日 | MD3の最初の部品を`@mui/material-next`で公開したと告知 | https://github.com/mui/material-ui/issues/29345#issuecomment-1325182323 |

2022年1月11日の書き込みの一部です。

> It is a breaking change, so I am not sure that we can start with it right away (at least we cannot update the components which are part of `@mui/material`).
>
> これは互換性を壊す変更なので、すぐに始められるかはわかりません（少なくとも、`@mui/material`に含まれる部品は変えられません）。

### 2023年：v7でMD3に対応すると告知する

| 日付 | 出来事 | 出どころ |
| --- | --- | --- |
| 2023年3月29日 | メンバーが「MD3の採用はロードマップに入っている」と書き、`@mui/material-next`をBase UIとMD3で進め、v6の土台にする案を、推測の時期つきで示す | https://github.com/mui/material-ui/issues/29345#issuecomment-1489370246 |
| 2023年7月3日 | MD3への対応の作業を始めたと告知。issueの本文に、部品ごとの進み具合の一覧が載る（いまの本文では、Badge、Chip、Button、Divider、Progress、Sliderが完了の欄にある） | https://github.com/mui/material-ui/issues/29345#issuecomment-1618880220 |
| 2023年12月23日 | 公式ブログの記事「The road to Material UI v6 and beyond」が、MD3への対応はv7で行い、v7は2024年の第4四半期の予定と書く | https://mui.com/blog/2023-material-ui-v6-and-beyond/ |
| 2023年12月26日 | issueを「Material UI: v7」のマイルストーンに移す。MD3の部品は引き続き`@mui/material-next`で使えると書く | https://github.com/mui/material-ui/issues/29345#issuecomment-1869726633 |

2023年12月23日の記事の一部です。

> Material UI v7 is where you can expect to see native support for Material Design 3
>
> Material Design 3への標準の対応は、Material UI v7で見込めます

### 2024年：実験用のパッケージをやめ、時期を延ばす

| 日付 | 出来事 | 出どころ |
| --- | --- | --- |
| 2024年1月2日 | MD2のスタイルに頼っている利用者のために、MD2からMD3へ無理なく移る道を用意することは必須の条件だと書く | https://github.com/mui/material-ui/issues/29345#issuecomment-1874380799 |
| 2024年1月10日 | ガイド「Material 3 components」を公開したと告知。このページは2026年12月10日の時点で404 | https://github.com/mui/material-ui/issues/29345#issuecomment-1885186735 、https://mui.com/material-ui/guides/material-3-components/ |
| 2024年3月12日〜13日 | MD2をこの先どう扱うかは未定と書く。MD2用の別のパッケージを残す案に触れる | https://github.com/mui/material-ui/issues/29345#issuecomment-1991576675 |
| 2024年3月18日 | `@mui/material-next`をやめるプルリクエスト#41544がマージされる。最後のバージョンは2024年3月13日の`6.0.0-alpha.126`。npmでは非推奨の印が付いている | https://github.com/mui/material-ui/pull/41544 |
| 2024年4月24日 | ガイドを下げたと告知。理由は、互換性を保ってMD3の部品を届ける最善の方法を決めている間だから | https://github.com/mui/material-ui/issues/29345#issuecomment-2075675227 |
| 2024年8月26日 | Material UI v6を公開。告知の記事にMD3への言及は無い | https://mui.com/blog/material-ui-v6-is-out/ |
| 2024年9月29日 | issueのマイルストーンを「Material UI: v7 (draft)」から「Material UI v8 (draft)」に移す | issue #29345の履歴 |
| 2024年10月2日 | v6を出したので、MD3の作業は進行中だと書く | https://github.com/mui/material-ui/issues/29345#issuecomment-2388745292 |
| 2024年12月11日 | 公式ブログの記事「Material UI 2024 end-of-year updates」が、2024年中には届けられなかったと書く。2025年の最優先事項の1つとし、2025年前半のv7には見た目の変更を入れないと書く | https://mui.com/blog/material-ui-2024-updates/ |
| 2024年12月17日 | 2025年前半にも出ないと書く。理由は、2024年後半にv6への移行の支援とReact 19への対応に力を割いたため | https://github.com/mui/material-ui/issues/29345#issuecomment-2549302843 |

`@mui/material-next`をやめた理由として、プルリクエスト#41544は次のように書いています。

> We don't have the bandwidth to focus on both versions at the same time, and it is a maintenance burden to keep the package alive.
>
> 2つのバージョンに同時に力を注ぐ余力が無く、このパッケージを生かしておくことは保守の負担になります。

npmの`@mui/material-next`の非推奨の文言は「The work on this npm package has stopped.」（このnpmのパッケージの作業は止まりました）です（2026年12月10日に`npm view`で確認）。

2024年12月11日の記事の一部です。

> A year ago, we shared that we expected to have a Material Design 3 implementation ready by the end of 2024.
>
> 1年前、2024年末までにMaterial Design 3の実装を用意できる見込みだとお伝えしました。

> Due to the more pressing efforts mentioned above, we have not been able to deliver on this yet.
>
> 上に書いた、より差し迫った作業のため、まだ届けられていません。

> This is one of our top priorities for 2025,
>
> これは2025年の最優先事項の1つです。

> While v7 won't contain visual updates since its sole focus is fixing bugs,
>
> v7は不具合の修正だけに集中するので見た目の変更は含みませんが、

### 2025年から2026年：告知の記事からMD3が消える

| 日付 | 出来事 | 出どころ |
| --- | --- | --- |
| 2025年3月26日 | Material UI v7を公開。告知の記事にMD3への言及は無い | https://mui.com/blog/material-ui-v7-is-here/ |
| 2025年5月13日 | Googleが、Material 3 Expressiveを公表 | https://m3.material.io/blog/building-with-m3-expressive |
| 2025年8月29日〜9月8日 | 公式ブログの下書きのプルリクエスト#46842「[blog] Blog next Material UI」が立ち、マージされずに閉じられる。記事は公開されていない | https://github.com/mui/material-ui/pull/46842 |
| 2026年1月1日 | 公式ブログの記事「MUI Update: What we've been working on (and why)」が、次のメジャーバージョン（v8）の機能を固めているところと書く。MD3への言及は無い | https://mui.com/blog/2026-and-beyond/ |
| 2026年1月12日 | issueを「Material UI v8 (draft)」のマイルストーンから外す。どのマイルストーンにも入っていない状態になる | issue #29345の履歴 |
| 2026年4月8日 | Material UI v9を公開。v8は飛ばした（マイルストーンの説明は「We skip v8 to align with MUI X next major version」、MUI Xの次のメジャーバージョンに番号を合わせるためv8を飛ばす）。告知の記事にMD3への言及は無い | https://mui.com/blog/introducing-mui-v9/ 、https://github.com/mui/material-ui/milestone/52 |
| 2026年5月5日 | マイルストーン「v10 (Material UI)」が作られる。2026年12月10日の時点で入っている6件に、MD3のissueは無い | https://github.com/mui/material-ui/milestone/55 |

下書きのプルリクエスト#46842は公開されなかった記事なので、この章では中身を公式の見通しとして扱いません。

## いまの状態（2026年12月10日）

- 概要のページは「Material UIはMaterial Design 2に対応しています」と書いている
- issue #29345は開いたままで、ラベルは`on hold`（保留）、`breaking change`、`design: material you`など。マイルストーンには入っていない。MUIのメンバーの最後の書き込みは2024年12月17日
- 実験用のパッケージ`@mui/material-next`は2024年3月に作業が止まり、npmで非推奨になっている
- ロードマップのページ（https://mui.com/material-ui/discover-more/roadmap/ ）にMD3の記述は無い。進行中の作業はGitHubのプロジェクトボードとマイルストーンで追うように書いている
- 2025年以降の公式ブログのMaterial UIの記事（v7、2026年1月の近況、v9）に、MD3への言及は無い

## 今後の見通し

### 公式が書いていること

v9の告知の記事は、次のメジャーバージョンでスタイルの層とテーマの重ね方を作り直すことを探ると書き、その目標の1つを次のように書いています。

> Support for using Material Design or bringing your own brand theme without having to override every class.
>
> Material Designを使うことも、すべてのクラスを上書きせずに自社のブランドのテーマを持ち込むこともできるようにする。

出どころ: https://mui.com/blog/introducing-mui-v9/ （2026年4月8日の記事。2026年12月10日に確認）

この文は「Material Design」とだけ書いていて、MD2とMD3のどちらを指すかは書いていません。

2026年1月1日の記事は、次のメジャーバージョンについて「While it's still early to share specifics, this work is under way and will be communicated as it solidifies.」（具体的に伝えるにはまだ早いものの、作業は進んでいて、固まったら伝える）と書いています（https://mui.com/blog/2026-and-beyond/ ）。

### 公表されていないこと

2026年12月10日の時点で、次のことは公表されていません。

- Material UIがMD3に対応するかどうかの、2024年12月より後の判断
- 対応する場合の時期と、メジャーバージョンの番号
- 対応したときに、MD2の見た目を残すか（別のパッケージ、テーマの選択など）
- Material 3 Expressiveを扱うかどうか
- v6で安定したCSSテーマ変数（`--mui-palette-primary-main`など）が、MD3への対応の準備にあたるかどうか

最後の点について、事実だけを書いておきます。やめた`@mui/material-next`のテーマは、MD3のトークンの構造に沿っていて、`--md-sys-color-primary`のような名前のCSS変数を使っていました（https://github.com/mui/material-ui/issues/29345#issuecomment-1872247166 、2023年12月29日）。一方、`@mui/material`のCSSテーマ変数は、`--mui-palette-…`のようにMUIのテーマのキーの構造をそのまま名前にしたもので、MD3のトークンの名前ではありません。この2つの関係をMUIが説明した文章は見つかりませんでした。

### こちらの解釈

ここからは、上の事実をもとにしたこの本の解釈です。公式の見通しではありません。

- 2023年に公表した時期（v7、2024年の第4四半期）は守られず、2024年12月には2025年前半にも出ないと書かれました。その後は時期が示されず、2025年以降の告知の記事ではMD3に触れなくなっています。issueがマイルストーンから外れ、`on hold`のラベルが付いていることからも、近いメジャーバージョンでMD3の部品が出ることを前提に計画を立てるのは避けたほうがよいと考えます
- v9の記事の「Material Designを使うことも、自社のテーマを持ち込むこともできるようにする」という目標は、見た目をテーマとして切り替えられる形にする方向に読めます。そうなれば、MD3はその上の1つのテーマとして扱われる可能性がありますが、MUIはそう書いていません

## Google側の実装の状況

MD3を使う方法を選ぶときは、Google自身のWeb向けの実装の状況も前提になります。m3.material.ioの開発者向けのページは、次のように書いています。

> Material Web Components are currently in maintenance mode. No updates are currently being made to this library. Material 3 Expressive is not implemented on Web.
>
> Material Web Componentsは現在、保守のみの状態です。このライブラリは現在更新されていません。Material 3 ExpressiveはWebには実装されていません。

出どころ: https://m3.material.io/develop/web （2026年12月10日に確認）

同じサイトの開発のページ（https://m3.material.io/develop ）は、Googleが社内で作り最新の更新を最初に受けるのはJetpack Compose（Android）のライブラリで、FlutterのライブラリはFlutterのチームが保守していると書いています。Webについては、上のとおり保守のみです。

## MD3を使いたいときの選択肢

### 1. Material UIのテーマで寄せる

色、角、文字、影の消し方は、`createTheme()`のパレット、`shape`、`typography`、`components`で寄せられます。部品の構造（MD3にしかない部品、Navigation barの選択中の印、Switchの形など）は、スタイルの上書きで近づけるか、自分で部品を作ることになります。

次の見本は、MD3のButtonの5つの色の形（elevated、filled、tonal、outlined、text）を、Material UIの3つの`variant`と、`styled`で作った部品で描いたものです。Material UIの`variant`にtonalとelevatedは無いので、色はテーマか`styled`の部品で当てます。見本では、MD3の色の値を1つの定数にまとめ、`styled`の`variants`で5つの形を切り替えています。どの画面でも使う形なら、テーマに`variant`を足します（書き方は「Material Design 3とMUI：違いと、寄せるときに起きること」）。

{{demo md3-status/ButtonStyles}}

MD3にあってMaterial UIに無い形は、部品のスタイルを上書きして近づけます。次の見本は、BottomNavigationをMD3のNavigation barの寸法（高さ80px、選択中のアイコンの後ろに64×32pxの丸い印）に寄せたものです。寸法は、Googleの実装Material Webのトークン（`_md-comp-navigation-bar.scss`）の値です。

{{demo md3-status/NavigationBar}}

この見本は、アイコン（`.MuiSvgIcon-root`）に余白と地の色を付けて印にしています。BottomNavigationActionには印のための要素（slot）が無いので、アイコンを`Icon`のような別の部品に変えると、このスタイルは当たらなくなります。

確かめること:

- どこまで寄せるか（色と形だけか、部品の構造までか）を先に決める。寄せ方とそれぞれで起きることは「Material Design 3とMUI：違いと、寄せるときに起きること」にまとめた
- テーマで変えた値が、MUIの更新で効かなくなっていないか。上書きはクラス名（`.MuiSvgIcon-root`、`.Mui-selected`など）に頼るので、メジャーバージョンを上げたら見本と見比べる
- 将来MUIがMD3に対応したときに戻しやすいよう、MD3の値をテーマの1か所に集めておく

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
