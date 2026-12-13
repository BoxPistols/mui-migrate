---
title: "言葉の意味"
---

- 見本：mui-migrateに同梱した`sandbox/src/components`の3つのファイルです。`TaskList.tsx`はループの中の`sx`、`StatusPanel.tsx`は`palette.mode`の分岐、`SummaryCard.tsx`は`Box`に色と余白を直書きした`sx`の例です。自分のプロジェクトを触らずに試すためのものです。画面に出る文字は英語で書いています
- 画面：比較の画面（`visual-test`。公開サイトは https://mui-migrate.netlify.app/ 、手元では http://localhost:5180/ ）です。「MUIリセット」「変換の過程」「解説とQ&A」「速さの測定」のページがあります
- トークン：テーマに登録した値の名前です（`text.primary`、`divider`など）。直書きの値の代わりに使います
- variant（Typographyの属性）：文字の大きさと太さの組を選ぶ属性です（`<Typography variant="h6">`）
- variants（styledの中）：propsの値に応じて見た目を切り替える設定です（`variants: [{ props: { status: 'late' }, style: { ... } }]`）
- variants（テーマの中）：部品に名前の付いた見た目を登録する設定です（`components.MuiChip.variants`に登録し、`<Chip variant="status">`で選ぶ）
