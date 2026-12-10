---
title: "部品：Slider・Rating（5/5）カスタマイズ（Customization）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので5章に分けています（これは5章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Rating](https://mui.com/material-ui/react-rating/)
- [Rating API](https://mui.com/material-ui/api/rating/)
- [Slider API](https://mui.com/material-ui/api/slider/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## カスタマイズ（Customization）

コンポーネントをカスタマイズする例をいくつか示します。詳しくは、[上書きのドキュメントのページ](https://mui.com/material-ui/customization/how-to-customize/)を見てください。

デモ「CustomizedRating」（[公式サイトで動きを見る](https://mui.com/material-ui/react-rating/#customization)）

```html-embed
<div class="mui-demo"><div class="x0"><legend class="x1">Custom icon and color</legend><span class="x2"><span class="x3"><label for="customized-color-_r_2_" style="width: 0%; overflow: hidden; position: absolute;"><span class="MuiRating-iconFilled x4"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="m12 21.35-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54z"></path></svg></span><span class="MuiRating-visuallyHidden">0.5 Hearts</span></label><input class="MuiRating-visuallyHidden" id="customized-color-_r_2_" type="radio" style=""><label for="customized-color-_r_3_"><span class="MuiRating-iconFilled x4"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="m12 21.35-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54z"></path></svg></span><span class="MuiRating-visuallyHidden">1 Heart</span></label><input class="MuiRating-visuallyHidden" id="customized-color-_r_3_" type="radio" style=""></span><span class="x3"><label for="customized-color-_r_4_" style="width: 0%; overflow: hidden; position: absolute;"><span class="MuiRating-iconFilled x4"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="m12 21.35-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54z"></path></svg></span><span class="MuiRating-visuallyHidden">1.5 Hearts</span></label><input class="MuiRating-visuallyHidden" id="customized-color-_r_4_" type="radio" style=""><label for="customized-color-_r_5_"><span class="MuiRating-iconFilled x4"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="m12 21.35-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54z"></path></svg></span><span class="MuiRating-visuallyHidden">2 Hearts</span></label><input class="MuiRating-visuallyHidden" id="customized-color-_r_5_" type="radio" checked="" style=""></span><span class="x3"><label for="customized-color-_r_6_" style="width: 0%; overflow: hidden; position: absolute;"><span class="x6"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3m-4.4 15.55-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05"></path></svg></span><span class="MuiRating-visuallyHidden">2.5 Hearts</span></label><input class="MuiRating-visuallyHidden" id="customized-color-_r_6_" type="radio" style=""><label for="customized-color-_r_7_"><span class="x6"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3m-4.4 15.55-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05"></path></svg></span><span class="MuiRating-visuallyHidden">3 Hearts</span></label><input class="MuiRating-visuallyHidden" id="customized-color-_r_7_" type="radio" style=""></span><span class="x3"><label for="customized-color-_r_8_" style="width: 0%; overflow: hidden; position: absolute;"><span class="x6"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3m-4.4 15.55-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05"></path></svg></span><span class="MuiRating-visuallyHidden">3.5 Hearts</span></label><input class="MuiRating-visuallyHidden" id="customized-color-_r_8_" type="radio" style=""><label for="customized-color-_r_9_"><span class="x6"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3m-4.4 15.55-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05"></path></svg></span><span class="MuiRating-visuallyHidden">4 Hearts</span></label><input class="MuiRating-visuallyHidden" id="customized-color-_r_9_" type="radio" style=""></span><span class="x3"><label for="customized-color-_r_a_" style="width: 0%; overflow: hidden; position: absolute;"><span class="x6"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3m-4.4 15.55-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05"></path></svg></span><span class="MuiRating-visuallyHidden">4.5 Hearts</span></label><input class="MuiRating-visuallyHidden" id="customized-color-_r_a_" type="radio" style=""><label for="customized-color-_r_b_"><span class="x6"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3m-4.4 15.55-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05"></path></svg></span><span class="MuiRating-visuallyHidden">5 Hearts</span></label><input class="MuiRating-visuallyHidden" id="customized-color-_r_b_" type="radio" style=""></span><label><input class="MuiRating-visuallyHidden" id="customized-color-empty" type="radio" style=""><span class="MuiRating-visuallyHidden">Empty</span></label></span><legend class="x1">10 stars</legend><span class="x7"><label for="customized-10-_r_d_"><span class="MuiRating-iconFilled x4"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span><span class="MuiRating-visuallyHidden">1 Star</span></label><input class="MuiRating-visuallyHidden" id="customized-10-_r_d_" type="radio" style=""><label for="customized-10-_r_e_"><span class="MuiRating-iconFilled x4"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span><span class="MuiRating-visuallyHidden">2 Stars</span></label><input class="MuiRating-visuallyHidden" id="customized-10-_r_e_" type="radio" checked="" style=""><label for="customized-10-_r_f_"><span class="x6"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">3 Stars</span></label><input class="MuiRating-visuallyHidden" id="customized-10-_r_f_" type="radio" style=""><label for="customized-10-_r_g_"><span class="x6"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">4 Stars</span></label><input class="MuiRating-visuallyHidden" id="customized-10-_r_g_" type="radio" style=""><label for="customized-10-_r_h_"><span class="x6"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">5 Stars</span></label><input class="MuiRating-visuallyHidden" id="customized-10-_r_h_" type="radio" style=""><label for="customized-10-_r_i_"><span class="x6"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">6 Stars</span></label><input class="MuiRating-visuallyHidden" id="customized-10-_r_i_" type="radio" style=""><label for="customized-10-_r_j_"><span class="x6"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">7 Stars</span></label><input class="MuiRating-visuallyHidden" id="customized-10-_r_j_" type="radio" style=""><label for="customized-10-_r_k_"><span class="x6"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">8 Stars</span></label><input class="MuiRating-visuallyHidden" id="customized-10-_r_k_" type="radio" style=""><label for="customized-10-_r_l_"><span class="x6"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">9 Stars</span></label><input class="MuiRating-visuallyHidden" id="customized-10-_r_l_" type="radio" style=""><label for="customized-10-_r_m_"><span class="x6"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg></span><span class="MuiRating-visuallyHidden">10 Stars</span></label><input class="MuiRating-visuallyHidden" id="customized-10-_r_m_" type="radio" style=""><label><input class="MuiRating-visuallyHidden" id="customized-10-empty" type="radio" style=""><span class="MuiRating-visuallyHidden">Empty</span></label></span></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0,0,0,0.26);color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255,255,255,0.3);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x2,.x7{display:inline-flex;position:relative;font-size:1.5rem;color:#faaf00;text-align:left;width:min-content}.x3{position:relative}.x4,.x6{display:flex}.x6{color:var(--mui-palette-action-disabled)}.x5{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:inherit}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>legend{margin-top:calc(2 * var(--mui-spacing))}.x2 .MuiRating-visuallyHidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;white-space:nowrap;width:1px}.x2 .MuiRating-iconFilled{color:#ff6d75}.x7 .MuiRating-visuallyHidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;white-space:nowrap;width:1px}</style>
```

```tsx
<Typography component="legend">Custom icon and color</Typography>
<StyledRating
  name="customized-color"
  defaultValue={2}
  getLabelText={(value: number) => `${value} Heart${value !== 1 ? 's' : ''}`}
  precision={0.5}
  icon={<FavoriteIcon fontSize="inherit" />}
  emptyIcon={<FavoriteBorderIcon fontSize="inherit" />}
/>
<Typography component="legend">10 stars</Typography>
<Rating name="customized-10" defaultValue={2} max={10} />
```

:::details CustomizedRating.tsx（コードの全体、33行）
```tsx:CustomizedRating.tsx
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Rating from '@mui/material/Rating';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import Typography from '@mui/material/Typography';

const StyledRating = styled(Rating)({
  '& .MuiRating-iconFilled': {
    color: '#ff6d75',
  },
  '& .MuiRating-iconHover': {
    color: '#ff3d47',
  },
});

export default function CustomizedRating() {
  return (
    <Box sx={{ '& > legend': { mt: 2 } }}>
      <Typography component="legend">Custom icon and color</Typography>
      <StyledRating
        name="customized-color"
        defaultValue={2}
        getLabelText={(value: number) => `${value} Heart${value !== 1 ? 's' : ''}`}
        precision={0.5}
        icon={<FavoriteIcon fontSize="inherit" />}
        emptyIcon={<FavoriteBorderIcon fontSize="inherit" />}
      />
      <Typography component="legend">10 stars</Typography>
      <Rating name="customized-10" defaultValue={2} max={10} />
    </Box>
  );
}
```
:::

## ラジオグループ（Radio group）

評価はラジオグループで実装されています。ラジオグループ本来の動作に戻すには、`highlightSelectedOnly`を設定します。

デモ「RadioGroupRating」（[公式サイトで動きを見る](https://mui.com/material-ui/react-rating/#radio-group)）

```html-embed
<div class="mui-demo"><span class="x0"><label for="highlight-selected-only-_r_2_"><span class="MuiRating-iconEmpty x1"><svg class="MuiSvgIcon-root x2" aria-hidden="true" viewBox="0 0 24 24"><circle cx="15.5" cy="9.5" r="1.5"></circle><circle cx="8.5" cy="9.5" r="1.5"></circle><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2M12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8m0-6c-2.33 0-4.32 1.45-5.12 3.5h1.67c.69-1.19 1.97-2 3.45-2s2.75.81 3.45 2h1.67c-.8-2.05-2.79-3.5-5.12-3.5"></path></svg></span><span class="MuiRating-visuallyHidden">Very Dissatisfied</span></label><input class="MuiRating-visuallyHidden" id="highlight-selected-only-_r_2_" type="radio" style=""><label for="highlight-selected-only-_r_3_"><span class="x3"><svg class="MuiSvgIcon-root x2" aria-hidden="true" viewBox="0 0 24 24"><circle cx="15.5" cy="9.5" r="1.5"></circle><circle cx="8.5" cy="9.5" r="1.5"></circle><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2M12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8m0-3.5c.73 0 1.39.19 1.97.53.12-.14.86-.98 1.01-1.14-.85-.56-1.87-.89-2.98-.89s-2.13.33-2.99.88c.97 1.09.01.02 1.01 1.14.59-.33 1.25-.52 1.98-.52"></path></svg></span><span class="MuiRating-visuallyHidden">Dissatisfied</span></label><input class="MuiRating-visuallyHidden" id="highlight-selected-only-_r_3_" type="radio" checked="" style=""><label for="highlight-selected-only-_r_4_"><span class="MuiRating-iconEmpty x1"><svg class="MuiSvgIcon-root x4" aria-hidden="true" viewBox="0 0 24 24"><circle cx="15.5" cy="9.5" r="1.5"></circle><circle cx="8.5" cy="9.5" r="1.5"></circle><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2M12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8m0-4c-.73 0-1.38-.18-1.96-.52-.12.14-.86.98-1.01 1.15.86.55 1.87.87 2.97.87 1.11 0 2.12-.33 2.98-.88-.97-1.09-.01-.02-1.01-1.15-.59.35-1.24.53-1.97.53"></path></svg></span><span class="MuiRating-visuallyHidden">Neutral</span></label><input class="MuiRating-visuallyHidden" id="highlight-selected-only-_r_4_" type="radio" style=""><label for="highlight-selected-only-_r_5_"><span class="MuiRating-iconEmpty x1"><svg class="MuiSvgIcon-root x5" aria-hidden="true" viewBox="0 0 24 24"><circle cx="15.5" cy="9.5" r="1.5"></circle><circle cx="8.5" cy="9.5" r="1.5"></circle><path d="M12 16c-1.48 0-2.75-.81-3.45-2H6.88c.8 2.05 2.79 3.5 5.12 3.5s4.32-1.45 5.12-3.5h-1.67c-.69 1.19-1.97 2-3.45 2m-.01-14C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2M12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8"></path></svg></span><span class="MuiRating-visuallyHidden">Satisfied</span></label><input class="MuiRating-visuallyHidden" id="highlight-selected-only-_r_5_" type="radio" style=""><label for="highlight-selected-only-_r_6_"><span class="MuiRating-iconEmpty x1"><svg class="MuiSvgIcon-root x5" aria-hidden="true" viewBox="0 0 24 24"><circle cx="15.5" cy="9.5" r="1.5"></circle><circle cx="8.5" cy="9.5" r="1.5"></circle><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2M12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8m-5-6c.78 2.34 2.72 4 5 4s4.22-1.66 5-4z"></path></svg></span><span class="MuiRating-visuallyHidden">Very Satisfied</span></label><input class="MuiRating-visuallyHidden" id="highlight-selected-only-_r_6_" type="radio" style=""><label><input class="MuiRating-visuallyHidden" id="highlight-selected-only-empty" type="radio" style=""><span class="MuiRating-visuallyHidden">Empty</span></label></span></div><style>:root,[data-theme="light"]{--mui-palette-error-main:#d32f2f;--mui-palette-warning-main:#ed6c02;--mui-palette-success-main:#2e7d32;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0,0,0,0.26);color-scheme:light}[data-theme="dark"]{--mui-palette-error-main:#f44336;--mui-palette-warning-main:#ffa726;--mui-palette-success-main:#66bb6a;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255,255,255,0.3);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:inline-flex;position:relative;font-size:1.5rem;color:#faaf00;text-align:left;width:min-content}.x3,.x1{display:flex}.x1{color:var(--mui-palette-action-disabled)}.x2,.x4,.x5{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x2{color:var(--mui-palette-error-main)}.x4{color:var(--mui-palette-warning-main)}.x5{color:var(--mui-palette-success-main)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0 .MuiRating-visuallyHidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;white-space:nowrap;width:1px}.x0 .MuiRating-iconEmpty .MuiSvgIcon-root{color:var(--mui-palette-action-disabled)}</style>
```

```tsx
<StyledRating
  name="highlight-selected-only"
  defaultValue={2}
  getLabelText={(value: number) => customIcons[value].label}
  slotProps={{ icon: { component: IconContainer } }}
  highlightSelectedOnly
/>
```

:::details RadioGroupRating.tsx（コードの全体、60行）
```tsx:RadioGroupRating.tsx
import * as React from 'react';
import { styled } from '@mui/material/styles';
import type { IconContainerProps } from '@mui/material/Rating';
import Rating from '@mui/material/Rating';
import SentimentVeryDissatisfiedIcon from '@mui/icons-material/SentimentVeryDissatisfied';
import SentimentDissatisfiedIcon from '@mui/icons-material/SentimentDissatisfied';
import SentimentSatisfiedIcon from '@mui/icons-material/SentimentSatisfied';
import SentimentSatisfiedAltIcon from '@mui/icons-material/SentimentSatisfiedAltOutlined';
import SentimentVerySatisfiedIcon from '@mui/icons-material/SentimentVerySatisfied';

const StyledRating = styled(Rating)(({ theme }) => ({
  '& .MuiRating-iconEmpty .MuiSvgIcon-root': {
    color: (theme.vars || theme).palette.action.disabled,
  },
}));

const customIcons: {
  [index: string]: {
    icon: React.ReactElement<unknown>;
    label: string;
  };
} = {
  1: {
    icon: <SentimentVeryDissatisfiedIcon color="error" />,
    label: 'Very Dissatisfied',
  },
  2: {
    icon: <SentimentDissatisfiedIcon color="error" />,
    label: 'Dissatisfied',
  },
  3: {
    icon: <SentimentSatisfiedIcon color="warning" />,
    label: 'Neutral',
  },
  4: {
    icon: <SentimentSatisfiedAltIcon color="success" />,
    label: 'Satisfied',
  },
  5: {
    icon: <SentimentVerySatisfiedIcon color="success" />,
    label: 'Very Satisfied',
  },
};

function IconContainer(props: IconContainerProps) {
  const { value, ...other } = props;
  return <span {...other}>{customIcons[value].icon}</span>;
}

export default function RadioGroupRating() {
  return (
    <StyledRating
      name="highlight-selected-only"
      defaultValue={2}
      getLabelText={(value: number) => customIcons[value].label}
      slotProps={{ icon: { component: IconContainer } }}
      highlightSelectedOnly
    />
  );
}
```
:::

## アクセシビリティ（Accessibility）

（[WAIのチュートリアル](https://www.w3.org/WAI/tutorials/forms/custom-controls/#a-star-rating)）

このコンポーネントのアクセシビリティは、次のものに支えられています。

- 入力欄を見た目の上で隠したラジオグループ。星1つごとに1つと、既定で選ばれている星0のためのもう1つの、計6つのラジオボタンを含みます。`name` propには、親のフォームの中で一意な値を必ず渡してください。
- 実際のテキスト（"1 Star"、"2 Stars"、…）を含むラジオボタンのラベル。ページが英語以外の言語のときは、`getLabelText` propに適切な関数を必ず渡してください。[同梱のロケール](https://mui.com/material-ui/guides/localization/)を使うことも、自前のものを渡すこともできます。
- 見た目ではっきり区別できる評価のアイコン。既定では、評価のコンポーネントは色と形（塗りつぶしたアイコンと空のアイコン）の両方の違いで値を示します。色だけで値を示す場合は、このデモのように、情報をテキストでも表示するべきです。これは[WCAG 2.2の達成基準1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)を満たすのに重要です。

デモ「TextRating」（[公式サイトで動きを見る](https://mui.com/material-ui/react-rating/#accessibility)）

```html-embed
<div class="mui-demo"><div class="x0"><span role="img" aria-label="3.5 Stars" class="x1"><span class="x2"><span style="width: 0%; overflow: hidden; position: absolute;"><span class="x3"><svg class="x4" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span></span><span><span class="x3"><svg class="x4" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span></span></span><span class="x2"><span style="width: 0%; overflow: hidden; position: absolute;"><span class="x3"><svg class="x4" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span></span><span><span class="x3"><svg class="x4" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span></span></span><span class="x2"><span style="width: 0%; overflow: hidden; position: absolute;"><span class="x3"><svg class="x4" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span></span><span><span class="x3"><svg class="x4" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span></span></span><span class="x2"><span style="width: 50%; overflow: hidden; position: absolute;"><span class="x3"><svg class="x4" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span></span><span><span class="x5"><svg class="x4" aria-hidden="true" viewBox="0 0 24 24" style="opacity: 0.55;"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span></span></span><span class="x2"><span style="width: 0%; overflow: hidden; position: absolute;"><span class="x5"><svg class="x4" aria-hidden="true" viewBox="0 0 24 24" style="opacity: 0.55;"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span></span><span><span class="x5"><svg class="x4" aria-hidden="true" viewBox="0 0 24 24" style="opacity: 0.55;"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></span></span></span></span><div class="x6">Good</div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0,0,0,0.26);color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255,255,255,0.3);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:200px;display:flex;align-items:center}.x1{display:inline-flex;position:relative;font-size:1.5rem;color:#faaf00;text-align:left;width:min-content}.x2{position:relative}.x3,.x5{display:flex}.x5{color:var(--mui-palette-action-disabled)}.x4{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:inherit}.x6{margin-left:calc(2 * var(--mui-spacing))}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<Rating
  name="text-feedback"
  value={value}
  readOnly
  precision={0.5}
  emptyIcon={<StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />}
/>
<Box sx={{ ml: 2 }}>{labels[value]}</Box>
```

:::details TextRating.tsx（コードの全体、33行）
```tsx:TextRating.tsx
import Box from '@mui/material/Box';
import Rating from '@mui/material/Rating';
import StarIcon from '@mui/icons-material/Star';

const labels: { [index: string]: string } = {
  0.5: 'Useless',
  1: 'Useless+',
  1.5: 'Poor',
  2: 'Poor+',
  2.5: 'Ok',
  3: 'Ok+',
  3.5: 'Good',
  4: 'Good+',
  4.5: 'Excellent',
  5: 'Excellent+',
};

export default function TextRating() {
  const value = 3.5;

  return (
    <Box sx={{ width: 200, display: 'flex', alignItems: 'center' }}>
      <Rating
        name="text-feedback"
        value={value}
        readOnly
        precision={0.5}
        emptyIcon={<StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />}
      />
      <Box sx={{ ml: 2 }}>{labels[value]}</Box>
    </Box>
  );
}
```
:::

### ARIA

読み取り専用の評価は、ロール"img"と、表示している評価を説明するaria-labelを持ちます。

### キーボード（Keyboard）

評価のコンポーネントはラジオボタンを使うため、キーボードでの操作はブラウザー本来の動作に従います。Tabキーで現在の評価にフォーカスが移り、矢印キーで選ぶ評価を変えます。

読み取り専用の評価には、フォーカスが移りません。

## テスト（Testing）

jsdomを使うJestのような環境でRatingコンポーネントをテストすると、利用者の一部の操作、特にホバーに基づく操作が、期待どおりに動かないことがあります。これは、このコンポーネントが`getBoundingClientRect()`を使って各アイコンの位置を計算し、いまどのアイコンがホバーされているかを判断しているためです。jsdomでは、`getBoundingClientRect()`は既定で`0`の値を返すため、`onChange`ハンドラーに`NaN`が渡されるような誤った動作につながることがあります。

テストでこの問題を避けるには、次のようにします。

- クリックのイベントを再現するときは、`userEvent`より`fireEvent`を使う。
- 変更のきっかけをホバーの動作に頼らない。
- 必要なら、より高度な操作のために`getBoundingClientRect()`を手でモックする。

```tsx
// @vitest-environment jsdom

import { Rating } from '@mui/material';
import { render, fireEvent, screen } from '@testing-library/react';

import { describe, test, vi } from 'vitest';

describe('Rating', () => {
  test('should update rating on click', () => {
    const handleChange = vi.fn();
    render(<Rating onChange={(_, newValue) => handleChange(newValue)} />);

    fireEvent.click(screen.getByLabelText('2 Stars'));

    expect(handleChange).toHaveBeenCalledWith(2);
  });
});
```

# APIリファレンス

## Rating API

ReactのRatingコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Rating](https://mui.com/material-ui/react-rating/)

### インポート（Import）
```jsx
import Rating from '@mui/material/Rating';
// or
import { Rating } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| defaultValue | number | null | 既定値です。コンポーネントが制御されていないときに使います。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| emptyIcon | node | <StarBorder fontSize="inherit" /> | 空のときに表示するアイコンです。 |
| emptyLabelText | node | 'Empty' | 評価の入力が空のときに読み上げるラベルです。 |
| getLabelText | func\| function defaultLabelText(value) { return \`${value \| | '0'} Star${value !== 1 ? 's' : ''}\`; } | レーティングの現在の値について、利用者に分かりやすい名前を文字列で返す関数を受け取ります。スクリーンリーダーの利用者にとって重要です。多言語対応には、用意されている[翻訳](https://mui.com/material-ui/guides/localization/)を使えます。シグネチャ:function(value: number) => stringvalue: 書式を整えるレーティングのラベルの値です。 |
| highlightSelectedOnly | bool | false | trueの場合、選ばれたアイコンだけを強調します。 |
| icon | node | <Star fontSize="inherit" /> | 表示するアイコンです。 |
| max | number | 5 | レーティングの最大値です。 |
| name | string | \- | ラジオのinput要素のname属性です。この名前はページの中で一意にしてください。名前はIDを作るのに使われるので、フォームの中で一意なだけでは足りません。 |
| onChange | func | \- | 値が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.SyntheticEvent, value: number \| null) => voidevent: コールバックの元になったイベントです。value: 新しい値です。 |
| onChangeActive | func | \- | ホバーの状態が変わったときに呼ばれるコールバック関数です。シグネチャ:function(event: React.SyntheticEvent, value: number) => voidevent: コールバックの元になったイベントです。value: 新しい値です。 |
| precision | number | 1 | 値の変化として許される最小の増分です。 |
| readOnly | bool | false | ホバーの効果とポインターイベントをすべて取り除きます。 |
| size | 'small'\| 'medium'\| 'large'\| string | 'medium' | コンポーネントのサイズです。 |
| slotProps | { decimal?: func\| object, icon?: func\| object, label?: func\| object, root?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { decimal?: elementType, icon?: elementType, label?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| value | number | \- | 評価の値です。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiRating`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiRating-root | 'span' | rootスロットに使うコンポーネントです。 |
| label | .MuiRating-label | 'label' | labelスロットに使うコンポーネントです。 |
| icon | .MuiRating-icon | 'span' | iconスロットに使うコンポーネントです。 |
| decimal | .MuiRating-decimal | 'span' | decimalスロットに使うコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-focusVisible |  | キーボードでフォーカスされたときに、ルート要素に適用される状態のクラスです。 |
| .Mui-readOnly |  | readOnly={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiRating-iconActive | iconActive | アクティブなときに、アイコンを包む要素に適用されるスタイルです。 |
| .MuiRating-iconEmpty | iconEmpty | 空のときに、アイコンを包む要素に適用されるスタイルです。 |
| .MuiRating-iconFilled | iconFilled | 入力済みのとき、アイコンを囲む要素に適用されるスタイルです。 |
| .MuiRating-iconFocus | iconFocus | フォーカスがあるとき、アイコンを囲む要素に適用されるスタイルです。 |
| .MuiRating-iconHover | iconHover | ホバーしたとき、アイコンを囲む要素に適用されるスタイルです。 |
| .MuiRating-labelEmptyValueActive | labelEmptyValueActive | 「値なし」の入力がアクティブなときに、そのラベルに適用されるスタイルです。 |
| .MuiRating-sizeLarge | sizeLarge | size="large"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiRating-sizeMedium | sizeMedium | size="medium"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiRating-sizeSmall | sizeSmall | size="small"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiRating-visuallyHidden | visuallyHidden | 要素を見た目の上で隠します。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Rating/Rating.js)を見ることを検討してください。

## Slider API

ReactのSliderコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Slider](https://mui.com/material-ui/react-slider/)

### インポート（Import）
```jsx
import Slider from '@mui/material/Slider';
// or
import { Slider } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| aria-label | string | \- | スライダーのラベルです。 |
| aria-labelledby | string | \- | スライダーのラベルを含む要素のidです。 |
| aria-valuetext | string | \- | スライダーの現在の値に、利用者にわかりやすい名前を付ける文字列の値です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| color | 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'primary' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| defaultValue | Array<number>\| number | \- | 既定値です。コンポーネントが制御されていないときに使います。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| disableSwap | bool | false | trueの場合、あるつまみをドラッグしている間にポインターを別のつまみの上に動かしても、操作中のつまみが入れ替わりません。 |
| getAriaLabel | func | \- | スライダーのつまみのラベルについて、利用者に分かりやすい名前を文字列で返す関数を受け取ります。スクリーンリーダーの利用者にとって重要です。シグネチャ:function(index: number) => stringindex: 書式を整えるつまみのラベルのインデックスです。 |
| getAriaValueText | func | \- | スライダーの現在の値について、利用者に分かりやすい名前を文字列で返す関数を受け取ります。スクリーンリーダーの利用者にとって重要です。シグネチャ:function(value: number, index: number) => stringvalue: 書式を整えるつまみのラベルの値です。index: 書式を整えるつまみのラベルのインデックスです。 |
| marks | Array<{ label?: node, value: number }>\| bool | false | 目盛りは、利用者がスライダーを動かせるあらかじめ決めた値を示します。trueの場合、目盛りはstep propの値に従った間隔で並びます。配列の場合は、valueと任意のlabelのキーを持つオブジェクトを入れてください。 |
| max | number | 100 | スライダーで許される最大値です。minと同じにしないでください。 |
| min | number | 0 | スライダーで許される最小値です。maxと同じにしないでください。 |
| name | string | \- | 隠れたinput要素のname属性です。 |
| onChange | func | \- | スライダーの値が変わったときに呼ばれるコールバック関数です。シグネチャ:function(event: Event, value: Value, activeThumb: number) => voidevent: コールバックの元になったイベントです。新しい値はevent.target.value（any）で取り出せます。警告: これはchangeイベントではなく汎用のイベントです。value: 新しい値です。activeThumb: いま動かしているつまみのインデックスです。 |
| onChangeCommitted | func | \- | ポインターやタッチの操作が終わったときに呼ばれるコールバック関数です。シグネチャ:function(event: React.SyntheticEvent \| Event, value: Value) => voidevent: コールバックの元になったイベントです。警告: これはchangeイベントではなく汎用のイベントです。value: 新しい値です。 |
| orientation | 'horizontal'\| 'vertical' | 'horizontal' | コンポーネントの向きです。 |
| scale | func | function Identity(x) { return x; } | スライダーの目盛りを変える変換関数です。シグネチャ:function(x: any) => any |
| shiftStep | number | 10 | Page Up/Page DownまたはShift + Arrow Up/Arrow Downを使うときに、スライダーが値を進める刻みです。 |
| size | 'small'\| 'medium'\| string | 'medium' | スライダーのサイズです。 |
| slotProps | { input?: func\| object, mark?: func\| object, markLabel?: func\| object, rail?: func\| object, root?: func\| object, thumb?: func\| object, track?: func\| object, valueLabel?: func\| { children?: element, className?: string, open?: bool, style?: object, value?: node, valueLabelDisplay?: 'auto'\| 'off'\| 'on' } } | {} | 内部の各スロットに使うpropsです。 |
| slots | { input?: elementType, mark?: elementType, markLabel?: elementType, rail?: elementType, root?: elementType, thumb?: elementType, track?: elementType, valueLabel?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| step | number | 1 | スライダーが値を進める刻みです（「離散的な」スライダー）。有効な値の起点はmin propです。(max - min)がstepで割り切れるようにすることをお勧めします。stepがnullの場合、つまみはmarks propで渡したマークの位置にだけ動かせます。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| tabIndex | number | \- | 隠れたinput要素のtabindex属性です。 |
| track | 'inverted'\| 'normal'\| false | 'normal' | トラックの表示です。normalは、スライダーの値を表すバーを描画します。invertedは、スライダーの残りの値を表すバーを描画します。falseは、バーを描画しません。 |
| value | Array<number>\| number | \- | スライダーの値です。範囲を選ぶスライダーでは、2つの値の配列を渡します。 |
| valueLabelDisplay | 'auto'\| 'off'\| 'on' | 'off' | 値のラベルをいつ表示するかを決めます。autoはつまみにホバーまたはフォーカスしたときに表示します。onは常に表示します。offは表示しません。 |
| valueLabelFormat | func\| string | function Identity(x) { return x; } | 値のラベルの値を整える関数です。関数を渡す場合は、次のシグネチャにします。\- {number} value（整える、値のラベルの値） - {number} index（整える、値のラベルのインデックス） |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiSlider`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiSlider-root | 'span' | ルートをレンダーするコンポーネントです。 |
| track | .MuiSlider-track | 'span' | トラックを描画するコンポーネントです。 |
| rail | .MuiSlider-rail | 'span' | レールを描画するコンポーネントです。 |
| thumb | .MuiSlider-thumb | 'span' | つまみを描画するコンポーネントです。 |
| mark | .MuiSlider-mark | 'span' | マークを描画するコンポーネントです。 |
| markLabel | .MuiSlider-markLabel | 'span' | マークのラベルを描画するコンポーネントです。 |
| valueLabel | .MuiSlider-valueLabel | SliderValueLabel | 値のラベルを描画するコンポーネントです。 |
| input |  | 'input' | inputをレンダーするコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-active |  | つまみがアクティブなときに、つまみの要素に適用される状態のクラスです。 |
| .Mui-disabled |  | disabled={true}の場合に、ルートとつまみの要素に適用される状態のクラスです。 |
| .Mui-focusVisible |  | キーボードでフォーカスされているときに、つまみの要素に適用される状態のクラスです。 |
| .MuiSlider-colorError | colorError | color="error"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSlider-colorInfo | colorInfo | color="info"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSlider-colorPrimary | colorPrimary | color="primary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSlider-colorSecondary | colorSecondary | color="secondary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSlider-colorSuccess | colorSuccess | color="success"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSlider-colorWarning | colorWarning | color="warning"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSlider-dragging | dragging | つまみがドラッグされているときに、ルートに適用される状態のクラスです。 |
| .MuiSlider-markActive | markActive | （値に応じて）アクティブな場合に、マークの要素に適用されるスタイルです。 |
| .MuiSlider-marked | marked | ラベルを1つ以上持つmarksが渡された場合に、ルート要素に適用されるスタイルです。 |
| .MuiSlider-markLabelActive | markLabelActive | （値に応じて）アクティブな場合に、マークのラベルの要素に適用されるスタイルです。 |
| .MuiSlider-sizeSmall | sizeSmall | size="small"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSlider-trackFalse | trackFalse | track={false}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSlider-trackInverted | trackInverted | track="inverted"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSlider-valueLabelCircle | valueLabelCircle | つまみのラベルの円の要素に適用されるスタイルです。 |
| .MuiSlider-valueLabelLabel | valueLabelLabel | つまみのラベルの、ラベルの要素に適用されるスタイルです。 |
| .MuiSlider-valueLabelOpen | valueLabelOpen | 開いている場合に、つまみのラベルの要素に適用されるスタイルです。 |
| .MuiSlider-vertical | vertical | orientation="vertical"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Slider/Slider.js)を見ることを検討してください。
