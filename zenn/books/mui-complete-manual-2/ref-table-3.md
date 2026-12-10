---
title: "部品：Table（3/7）詰めたテーブル（Dense table）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので7章に分けています（これは3章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Table](https://mui.com/material-ui/react-table/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## 詰めたテーブル（Dense table）

飾りのない、詰めたテーブルの簡単な例です。

デモ「DenseTable」（[公式サイトで動きを見る](https://mui.com/material-ui/react-table/#dense-table)）

```html-embed
<div class="mui-demo"><div class="x0" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><table class="x1" aria-label="a dense table"><thead class="x2"><tr class="x3"><th class="x4" scope="col">Dessert (100g serving)</th><th class="x5" scope="col">Calories</th><th class="x5" scope="col">Fat&nbsp;(g)</th><th class="x5" scope="col">Carbs&nbsp;(g)</th><th class="x5" scope="col">Protein&nbsp;(g)</th></tr></thead><tbody class="x6"><tr class="x7"><th class="x8" scope="row">Frozen yoghurt</th><td class="x9">159</td><td class="x9">6</td><td class="x9">24</td><td class="x9">4</td></tr><tr class="x7"><th class="x8" scope="row">Ice cream sandwich</th><td class="x9">237</td><td class="x9">9</td><td class="x9">37</td><td class="x9">4.3</td></tr><tr class="x7"><th class="x8" scope="row">Eclair</th><td class="x9">262</td><td class="x9">16</td><td class="x9">24</td><td class="x9">6</td></tr><tr class="x7"><th class="x8" scope="row">Cupcake</th><td class="x9">305</td><td class="x9">3.7</td><td class="x9">67</td><td class="x9">4.3</td></tr><tr class="x7"><th class="x8" scope="row">Gingerbread</th><td class="x9">356</td><td class="x9">16</td><td class="x9">49</td><td class="x9">3.9</td></tr></tbody></table></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-TableCell-border:rgba(224,224,224,1);color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-TableCell-border:rgba(81,81,81,1);--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051),rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);width:100%;overflow-x:auto}.x1{display:table;width:100%;border-collapse:collapse;border-spacing:0;min-width:650px}.x2{display:table-header-group}.x3,.x7{color:inherit;display:table-row;vertical-align:middle}.x4,.x5,.x8,.x9{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary)}.x4,.x5{line-height:1.5rem;font-weight:500;padding:6px 16px}.x5{text-align:right;flex-direction:row-reverse}.x8,.x9{padding:6px 16px}.x9{text-align:right;flex-direction:row-reverse}.x6{display:table-row-group}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1 caption{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(2 * var(--mui-spacing));color:var(--mui-palette-text-secondary);text-align:left;caption-side:bottom}.x7:last-child td,.x7:last-child th{border:0px solid}</style>
```

:::details DenseTable.tsx（コード、59行）
```tsx:DenseTable.tsx
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

function createData(
  name: string,
  calories: number,
  fat: number,
  carbs: number,
  protein: number,
) {
  return { name, calories, fat, carbs, protein };
}

const rows = [
  createData('Frozen yoghurt', 159, 6.0, 24, 4.0),
  createData('Ice cream sandwich', 237, 9.0, 37, 4.3),
  createData('Eclair', 262, 16.0, 24, 6.0),
  createData('Cupcake', 305, 3.7, 67, 4.3),
  createData('Gingerbread', 356, 16.0, 49, 3.9),
];

export default function DenseTable() {
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} size="small" aria-label="a dense table">
        <TableHead>
          <TableRow>
            <TableCell>Dessert (100g serving)</TableCell>
            <TableCell align="right">Calories</TableCell>
            <TableCell align="right">Fat&nbsp;(g)</TableCell>
            <TableCell align="right">Carbs&nbsp;(g)</TableCell>
            <TableCell align="right">Protein&nbsp;(g)</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow
              key={row.name}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {row.name}
              </TableCell>
              <TableCell align="right">{row.calories}</TableCell>
              <TableCell align="right">{row.fat}</TableCell>
              <TableCell align="right">{row.carbs}</TableCell>
              <TableCell align="right">{row.protein}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
```
:::

## 並べ替えと選択（Sorting & selecting）

この例は、カスタマイズした`Toolbar`とともに、選択に`Checkbox`とクリックできる行を使う方法を示します。列の見出しのスタイルには`TableSortLabel`コンポーネントを使っています。

横のスクロールを示すため、Tableには固定の幅を与えています。ページ送りの操作がスクロールしないように、TablePaginationコンポーネントはTableの外で使っています。（後の[「ページ送りのアクションを変える」の例](#%E3%83%9A%E3%83%BC%E3%82%B8%E9%80%81%E3%82%8A%E3%81%AE%E3%82%A2%E3%82%AF%E3%82%B7%E3%83%A7%E3%83%B3%E3%82%92%E5%A4%89%E3%81%88%E3%82%8B%EF%BC%88custom-pagination-actions%EF%BC%89)では、ページ送りをTableFooterの中に置いています。）

デモ「EnhancedTable」（[公式サイトで動きを見る](https://mui.com/material-ui/react-table/#sorting-selecting)）

```html-embed
<div class="mui-demo"><div class="x3"><div class="x4" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><div class="x5"><div class="x6" id="tableTitle">Nutrition</div><span class="x0" aria-label="Filter list" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x7" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 18h4v-2h-4zM3 6v2h18V6zm3 7h12v-2H6z"></path></svg></span></div><div class="x8"><table class="x9" aria-labelledby="tableTitle"><thead class="xa"><tr class="xb"><th class="xc" scope="col"><span class="xd"><input data-indeterminate="false" aria-label="select all desserts" class="xe" type="checkbox" style=""><svg class="x7" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"></path></svg></span></th><th class="xf" scope="col"><span class="xg" tabindex="0" role="button">Dessert&nbsp;(100g serving)<svg class="MuiTableSortLabel-icon xh" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 12l-1.41-1.41L13 16.17V4h-2v12.17l-5.58-5.59L4 12l8 8 8-8z"></path></svg></span></th><th class="xi" aria-sort="ascending" scope="col"><span class="Mui-active xg" tabindex="0" role="button">Calories<span class="xj">sorted ascending</span><svg class="MuiTableSortLabel-icon xh" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 12l-1.41-1.41L13 16.17V4h-2v12.17l-5.58-5.59L4 12l8 8 8-8z"></path></svg></span></th><th class="xi" scope="col"><span class="xg" tabindex="0" role="button">Fat&nbsp;(g)<svg class="MuiTableSortLabel-icon xh" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 12l-1.41-1.41L13 16.17V4h-2v12.17l-5.58-5.59L4 12l8 8 8-8z"></path></svg></span></th><th class="xi" scope="col"><span class="xg" tabindex="0" role="button">Carbs&nbsp;(g)<svg class="MuiTableSortLabel-icon xh" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 12l-1.41-1.41L13 16.17V4h-2v12.17l-5.58-5.59L4 12l8 8 8-8z"></path></svg></span></th><th class="xi" scope="col"><span class="xg" tabindex="0" role="button">Protein&nbsp;(g)<svg class="MuiTableSortLabel-icon xh" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 12l-1.41-1.41L13 16.17V4h-2v12.17l-5.58-5.59L4 12l8 8 8-8z"></path></svg></span></th></tr></thead><tbody class="xk"><tr class="xl" role="checkbox" aria-checked="false" tabindex="-1"><td class="xm"><span class="xd"><input data-indeterminate="false" aria-labelledby="enhanced-table-checkbox-0" class="xe" type="checkbox" style=""><svg class="x7" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"></path></svg></span></td><th class="xn" scope="row" id="enhanced-table-checkbox-0">Frozen yoghurt</th><td class="xo">159</td><td class="xo">6</td><td class="xo">24</td><td class="xo">4</td></tr><tr class="xl" role="checkbox" aria-checked="false" tabindex="-1"><td class="xm"><span class="xd"><input data-indeterminate="false" aria-labelledby="enhanced-table-checkbox-1" class="xe" type="checkbox" style=""><svg class="x7" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"></path></svg></span></td><th class="xn" scope="row" id="enhanced-table-checkbox-1">Ice cream sandwich</th><td class="xo">237</td><td class="xo">9</td><td class="xo">37</td><td class="xo">4.3</td></tr><tr class="xl" role="checkbox" aria-checked="false" tabindex="-1"><td class="xm"><span class="xd"><input data-indeterminate="false" aria-labelledby="enhanced-table-checkbox-2" class="xe" type="checkbox" style=""><svg class="x7" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"></path></svg></span></td><th class="xn" scope="row" id="enhanced-table-checkbox-2">Eclair</th><td class="xo">262</td><td class="xo">16</td><td class="xo">24</td><td class="xo">6</td></tr><tr class="xl" role="checkbox" aria-checked="false" tabindex="-1"><td class="xm"><span class="xd"><input data-indeterminate="false" aria-labelledby="enhanced-table-checkbox-3" class="xe" type="checkbox" style=""><svg class="x7" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"></path></svg></span></td><th class="xn" scope="row" id="enhanced-table-checkbox-3">Cupcake</th><td class="xo">305</td><td class="xo">3.7</td><td class="xo">67</td><td class="xo">4.3</td></tr><tr class="xl" role="checkbox" aria-checked="false" tabindex="-1"><td class="xm"><span class="xd"><input data-indeterminate="false" aria-labelledby="enhanced-table-checkbox-4" class="xe" type="checkbox" style=""><svg class="x7" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"></path></svg></span></td><th class="xn" scope="row" id="enhanced-table-checkbox-4">Marshmallow</th><td class="xo">318</td><td class="xo">0</td><td class="xo">81</td><td class="xo">2</td></tr></tbody></table></div><div class="xp"><div class="xq"><div class="xr"></div><p id="_r_4_" class="xs">Rows per page:</p><div class="MuiInputBase-root MuiTablePagination-select xt"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="_r_4_" id="_r_3_" class="MuiSelect-select MuiTablePagination-select x1">5</div><svg class="xu" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></div><p class="xs">1–5 of 13</p><div class="MuiTablePagination-actions"><span class="Mui-disabled Mui-disabled x2" aria-label="Go to previous page" data-mui-pagination-action="previous" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x7" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"></path></svg></span><span class="x2" aria-label="Go to next page" data-mui-pagination-action="next" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x7" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"></path></svg></span></div></div></div></div><label class="xv"><span class="xw"><span class="xx"><input role="switch" class="MuiSwitch-input xe" type="checkbox" style=""><span class="xy"></span></span><span class="MuiSwitch-track xz"></span></span><span class="MuiFormControlLabel-label x10">Dense padding</span></label></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-text-disabled:rgba(0,0,0,0.38);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-palette-Switch-defaultColor:var(--mui-palette-common-white,#fff);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-100,#f5f5f5);--mui-palette-TableCell-border:rgba(224,224,224,1);--mui-opacity-inputPlaceholder:0.42;--mui-opacity-switchTrackDisabled:0.12;--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-text-disabled:rgba(255,255,255,0.5);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300,#e0e0e0);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-600,#757575);--mui-palette-TableCell-border:rgba(81,81,81,1);--mui-opacity-inputPlaceholder:0.5;--mui-opacity-switchTrackDisabled:0.2;--mui-opacity-switchTrack:0.3;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051),rgba(255 255 255 / 0.051));color-scheme:dark}.x0,.x2,.xd,.xx,.xg,.xv,.xw{display:inline-flex}.x0,.x2,.xd,.xx,.xg,.xv{align-items:center}.x0,.x2,.xd,.xx,.xg{justify-content:center;position:relative;box-sizing:border-box;background-color:transparent}.x0,.x2{border:0px;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%}.x0{color:var(--mui-palette-action-active)}.x2{color:inherit}.xd,.xx,.xg{border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit}.xd,.xx{padding:9px;border-radius:50%}.xd{color:var(--mui-palette-text-secondary)}.xx{position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor)}.xg{display:inline-flex;justify-content:flex-start;flex-direction:inherit;align-items:center}.xv{vertical-align:middle;margin-left:-11px;margin-right:16px}.xw{width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}.mui-demo{justify-content:center;padding:24px;display:flex}.x3,.x8{width:100%}.x8{overflow-x:auto}.x4{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);width:100%;margin-bottom:calc(2 * var(--mui-spacing))}.x5,.xq{position:relative;display:flex;align-items:center;padding-left:calc(2 * var(--mui-spacing));padding-right:calc(2 * var(--mui-spacing));min-height:56px}.xq{min-height:52px;padding-right:2px}.x6,.x10{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif}.x6{font-weight:500;font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em;flex:1 1 100%}.x10{font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x7,.xh,.xu{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.xh{font-size:18px;margin-right:4px;margin-left:4px;opacity:0;transform:rotate(180deg)}.xu{position:absolute;right:0;top:calc(50% - .5em);color:var(--mui-palette-action-active)}.x9{display:table;width:100%;border-collapse:collapse;border-spacing:0;min-width:750px}.xa{display:table-header-group}.xb,.xl{color:inherit;display:table-row;vertical-align:middle}.xc,.xf,.xi,.xm,.xn,.xo,.xs,.xt{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.xc,.xf,.xi,.xm,.xn,.xo,.xs{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.xc,.xf,.xi,.xm,.xn,.xo{display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary)}.xc,.xf,.xi{line-height:1.5rem;font-weight:500}.xc{width:48px;padding:0 0 0 4px}.xf{padding:0;text-align:left}.xi{text-align:right;flex-direction:row-reverse}.xm{width:48px;padding:0 0 0 4px}.xn{padding:0}.xo{text-align:right;flex-direction:row-reverse}.xs{flex-shrink:0}.xt{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;color:inherit;font-size:inherit;flex-shrink:0;margin-right:32px;margin-left:8px}.xe{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.xj{border:0px solid;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;white-space:nowrap;width:1px}.xk{display:table-row-group}.xp{overflow:auto;color:var(--mui-palette-text-primary);font-size:0.875rem}.xr{flex:1 1 100%}.x1{-moz-appearance:none;-webkit-appearance:none;border-radius:0;font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.xy{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.xz{height:100%;width:100%;border-radius:7px;z-index:-1;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}.MuiInputBase-root:has(> .x1){--_endAdornment:0px}.MuiInputBase-root:has(> .x1){--_caret:24px}.MuiInputBase-root:has(> .x1 ~ .MuiInputAdornment-root){--_endAdornment:28px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (min-width:600px){.x5{padding-left:calc(3 * var(--mui-spacing));padding-right:calc(3 * var(--mui-spacing))}}@media (min-width:0px){@media (orientation: landscape){.x5{min-height:48px}}}@media (min-width:600px){.x5{min-height:64px}}@media (min-width:0px){.x5{padding-right:var(--mui-spacing)}}@media (min-width:600px){.x5{padding-left:calc(2 * var(--mui-spacing));padding-right:var(--mui-spacing)}}.x0.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.x9 caption{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(2 * var(--mui-spacing));color:var(--mui-palette-text-secondary);text-align:left;caption-side:bottom}.xd.Mui-disabled{color:var(--mui-palette-action-disabled)}.xg.Mui-active{color:var(--mui-palette-text-primary)}.xg.Mui-active .MuiTableSortLabel-icon{opacity:1;color:var(--mui-palette-text-secondary)}.xp:last-child{padding:0}@media (min-width:600px){.xq{padding-left:calc(3 * var(--mui-spacing));padding-right:calc(3 * var(--mui-spacing))}}@media (min-width:0px){@media (orientation: landscape){.xq{min-height:48px}}}@media (min-width:600px){.xq{min-height:64px}}@media (min-width:0px) and (orientation: landscape){.xq{min-height:52px}}@media (min-width:600px){.xq{min-height:52px;padding-right:2px}}.xq .MuiTablePagination-actions{flex-shrink:0;margin-left:20px}.xt.Mui-disabled{color:var(--mui-palette-text-disabled)}.xt .MuiTablePagination-select{padding-left:8px;padding-right:24px;text-align:right;text-align-last:right}.x1[multiple]{height:auto}.x1:not([multiple]) option,.x1:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.x1.x1.x1{padding-right:calc(var(--_caret,24px) + var(--_endAdornment,0px));min-width:16px}.x1.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.x1::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x1:invalid{box-shadow:none}.x1::-webkit-search-decoration{-webkit-appearance:none}.x1.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.x1:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xu.Mui-disabled{color:var(--mui-palette-action-disabled)}.x2.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.xv .MuiFormControlLabel-label.Mui-disabled{color:var(--mui-palette-text-disabled)}.xx.Mui-disabled{color:var(--mui-palette-Switch-defaultDisabledColor)}.xx.Mui-disabled+.MuiSwitch-track{opacity:var(--mui-opacity-switchTrackDisabled)}.xx .MuiSwitch-input{left:-100%;width:300%}@media (forced-colors: active){.xz{box-sizing:border-box;border:1px solid ButtonBorder}}</style>
```

コードは398行あるので載せていません。[EnhancedTable.tsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/table/EnhancedTable.tsx)

## カスタマイズ（Customization）

コンポーネントをカスタマイズする例を示します。詳しくは[上書きのドキュメントのページ](https://mui.com/material-ui/customization/how-to-customize/)を参照してください。

デモ「CustomizedTables」（[公式サイトで動きを見る](https://mui.com/material-ui/react-table/#customization)）

```html-embed
<div class="mui-demo"><div class="x0" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><table class="x1" aria-label="customized table"><thead class="x2"><tr class="x3"><th class="MuiTableCell-head x4" scope="col">Dessert (100g serving)</th><th class="MuiTableCell-head x5" scope="col">Calories</th><th class="MuiTableCell-head x5" scope="col">Fat&nbsp;(g)</th><th class="MuiTableCell-head x5" scope="col">Carbs&nbsp;(g)</th><th class="MuiTableCell-head x5" scope="col">Protein&nbsp;(g)</th></tr></thead><tbody class="x6"><tr class="x7"><th class="MuiTableCell-body x8" scope="row">Frozen yoghurt</th><td class="MuiTableCell-body x9">159</td><td class="MuiTableCell-body x9">6</td><td class="MuiTableCell-body x9">24</td><td class="MuiTableCell-body x9">4</td></tr><tr class="x7"><th class="MuiTableCell-body x8" scope="row">Ice cream sandwich</th><td class="MuiTableCell-body x9">237</td><td class="MuiTableCell-body x9">9</td><td class="MuiTableCell-body x9">37</td><td class="MuiTableCell-body x9">4.3</td></tr><tr class="x7"><th class="MuiTableCell-body x8" scope="row">Eclair</th><td class="MuiTableCell-body x9">262</td><td class="MuiTableCell-body x9">16</td><td class="MuiTableCell-body x9">24</td><td class="MuiTableCell-body x9">6</td></tr><tr class="x7"><th class="MuiTableCell-body x8" scope="row">Cupcake</th><td class="MuiTableCell-body x9">305</td><td class="MuiTableCell-body x9">3.7</td><td class="MuiTableCell-body x9">67</td><td class="MuiTableCell-body x9">4.3</td></tr><tr class="x7"><th class="MuiTableCell-body x8" scope="row">Gingerbread</th><td class="MuiTableCell-body x9">356</td><td class="MuiTableCell-body x9">16</td><td class="MuiTableCell-body x9">49</td><td class="MuiTableCell-body x9">3.9</td></tr></tbody></table></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-TableCell-border:rgba(224,224,224,1);color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-TableCell-border:rgba(81,81,81,1);--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051),rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);width:100%;overflow-x:auto}.x1{display:table;width:100%;border-collapse:collapse;border-spacing:0;min-width:700px}.x2{display:table-header-group}.x3,.x7{color:inherit;display:table-row;vertical-align:middle}.x8,.x4,.x5,.x9{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary)}.x4,.x5{line-height:1.5rem;font-weight:500}.x5{text-align:right;flex-direction:row-reverse}.x9{text-align:right;flex-direction:row-reverse}.x6{display:table-row-group}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1 caption{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(2 * var(--mui-spacing));color:var(--mui-palette-text-secondary);text-align:left;caption-side:bottom}.x4.MuiTableCell-head{background-color:#000;color:#fff}.x4.MuiTableCell-body{font-size:14px}.x5.MuiTableCell-head{background-color:#000;color:#fff}.x5.MuiTableCell-body{font-size:14px}.x7:nth-of-type(odd){background-color:rgba(0,0,0,0.04)}.x7:last-child td,.x7:last-child th{border:0}.x8.MuiTableCell-head{background-color:#000;color:#fff}.x8.MuiTableCell-body{font-size:14px}.x9.MuiTableCell-head{background-color:#000;color:#fff}.x9.MuiTableCell-body{font-size:14px}</style>
```

:::details CustomizedTables.tsx（コード、77行）
```tsx:CustomizedTables.tsx
import { styled } from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.common.black,
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  '&:nth-of-type(odd)': {
    backgroundColor: theme.palette.action.hover,
  },
  // hide last border
  '&:last-child td, &:last-child th': {
    border: 0,
  },
}));

function createData(
  name: string,
  calories: number,
  fat: number,
  carbs: number,
  protein: number,
) {
  return { name, calories, fat, carbs, protein };
}

const rows = [
  createData('Frozen yoghurt', 159, 6.0, 24, 4.0),
  createData('Ice cream sandwich', 237, 9.0, 37, 4.3),
  createData('Eclair', 262, 16.0, 24, 6.0),
  createData('Cupcake', 305, 3.7, 67, 4.3),
  createData('Gingerbread', 356, 16.0, 49, 3.9),
];

export default function CustomizedTables() {
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 700 }} aria-label="customized table">
        <TableHead>
          <TableRow>
            <StyledTableCell>Dessert (100g serving)</StyledTableCell>
            <StyledTableCell align="right">Calories</StyledTableCell>
            <StyledTableCell align="right">Fat&nbsp;(g)</StyledTableCell>
            <StyledTableCell align="right">Carbs&nbsp;(g)</StyledTableCell>
            <StyledTableCell align="right">Protein&nbsp;(g)</StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <StyledTableRow key={row.name}>
              <StyledTableCell component="th" scope="row">
                {row.name}
              </StyledTableCell>
              <StyledTableCell align="right">{row.calories}</StyledTableCell>
              <StyledTableCell align="right">{row.fat}</StyledTableCell>
              <StyledTableCell align="right">{row.carbs}</StyledTableCell>
              <StyledTableCell align="right">{row.protein}</StyledTableCell>
            </StyledTableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
```
:::

### ページ送りの選択肢を変える（Custom pagination options）

「Rows per page」の選択欄に表示される選択肢は、`rowsPerPageOptions`のpropでカスタマイズできます。次のどちらかの配列を渡します。

- 数の配列。それぞれの数が、選択肢のラベルと値に使われます。

  ```jsx
  <TablePagination rowsPerPageOptions={[10, 50]} />
  ```

- オブジェクトの配列。`value`と`label`のキーが、それぞれ選択肢の値とラベルに使われます（「All」のような言語ごとの文字列に便利です）。

  ```jsx
  <TablePagination rowsPerPageOptions={[10, 50, { value: -1, label: 'All' }]} />
  ```

### ページ送りのアクションを変える（Custom pagination actions）

`TablePagination`コンポーネントの`ActionsComponent`のpropを使うと、独自のアクションを実装できます。差し替えたアクションのコンポーネントは、組み込みの`TablePaginationActions`コンポーネントを組み込んで使う場合を除き、自分のツールチップとフォーカスの管理を自分で受け持ちます。
