# patterns/で作業するときの手順

## 画面・テーマ・レシピを変えたとき
Figmaに写すデータ（`figma-plugin/mirror.json`）は、作り直しもコミットもしません。PRで`figma-mirror`のワークフローが作れることを確かめ、`main`に入るとブランチ`figma-mirror`へ置き直します。

## Figmaに写す（Claudeが行う。利用者にFigmaの操作を頼まない）
`main`で`figma-mirror`のワークフローが成功したあとに行います。

1. 写す先のファイルは、利用者が了承したファイルだけにします。このリポジトリは公開なので、ファイルのURLはここに書きません。分からなければ利用者に聞きます
2. Claude in Chromeで、そのファイル（名前が「MUI Theme Catalog」で始まる）を新しいタブで開きます。ログインの画面が出たら止めて、利用者に知らせます
3. `scripts/figma-run.js`の中身を、そのページのJavaScriptとして実行します。10秒ほどで結果の文が返ります
4. 結果の文の「原本」の値が、`https://raw.githubusercontent.com/BoxPistols/mui-migrate/figma-mirror/mirror.json`の`source`と同じことを確かめ、画面を1枚見てからタブを閉じます

「失敗」か「中止」と返ったときは、理由を直してからもう一度実行します。途中で止まっていても、次の実行で元の形に戻ります。

Figmaの連携（MCP）の`use_figma`は使いません。無料プランでは月の回数に上限があり、データを取りに行く通信もできないためです。
