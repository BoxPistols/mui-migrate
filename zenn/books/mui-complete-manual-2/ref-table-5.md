---
title: "部品：Table（5/7）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので7章に分けています（これは5章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Table](https://mui.com/material-ui/react-table/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

デモ「ColumnGroupingTable」（[公式サイトで動きを見る](https://mui.com/material-ui/react-table/#column-grouping)）

```html-embed
<div class="mui-demo"><div class="x2" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><div class="x3"><table class="x4" aria-label="sticky table"><thead class="x5"><tr class="x6"><th class="x7" scope="col" colspan="2">Country</th><th class="x7" scope="col" colspan="3">Details</th></tr><tr class="x6"><th class="x8" scope="col" style="top: 57px; min-width: 170px;">Name</th><th class="x8" scope="col" style="top: 57px; min-width: 100px;">ISO&nbsp;Code</th><th class="x9" scope="col" style="top: 57px; min-width: 170px;">Population</th><th class="x9" scope="col" style="top: 57px; min-width: 170px;">Size&nbsp;(km²)</th><th class="x9" scope="col" style="top: 57px; min-width: 170px;">Density</th></tr></thead><tbody class="xa"><tr class="x6"><th class="xb" scope="row">India</th><td class="xb">IN</td><td class="xc">1,324,171,354</td><td class="xc">3,287,263</td><td class="xc">402.82</td></tr><tr class="x6"><th class="xb" scope="row">China</th><td class="xb">CN</td><td class="xc">1,403,500,365</td><td class="xc">9,596,961</td><td class="xc">146.24</td></tr><tr class="x6"><th class="xb" scope="row">Italy</th><td class="xb">IT</td><td class="xc">60,483,973</td><td class="xc">301,340</td><td class="xc">200.72</td></tr><tr class="x6"><th class="xb" scope="row">United States</th><td class="xb">US</td><td class="xc">327,167,434</td><td class="xc">9,833,520</td><td class="xc">33.27</td></tr><tr class="x6"><th class="xb" scope="row">Canada</th><td class="xb">CA</td><td class="xc">37,602,103</td><td class="xc">9,984,670</td><td class="xc">3.77</td></tr><tr class="x6"><th class="xb" scope="row">Australia</th><td class="xb">AU</td><td class="xc">25,475,400</td><td class="xc">7,692,024</td><td class="xc">3.31</td></tr><tr class="x6"><th class="xb" scope="row">Germany</th><td class="xb">DE</td><td class="xc">83,019,200</td><td class="xc">357,578</td><td class="xc">232.17</td></tr><tr class="x6"><th class="xb" scope="row">Ireland</th><td class="xb">IE</td><td class="xc">4,857,000</td><td class="xc">70,273</td><td class="xc">69.12</td></tr><tr class="x6"><th class="xb" scope="row">Mexico</th><td class="xb">MX</td><td class="xc">126,577,691</td><td class="xc">1,972,550</td><td class="xc">64.17</td></tr><tr class="x6"><th class="xb" scope="row">Japan</th><td class="xb">JP</td><td class="xc">126,317,000</td><td class="xc">377,973</td><td class="xc">334.20</td></tr></tbody></table></div><div class="xd"><div class="xe"><div class="xf"></div><p id="_r_2_" class="xg">Rows per page:</p><div class="MuiInputBase-root MuiTablePagination-select xh"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="_r_2_" id="_r_1_" class="MuiSelect-select MuiTablePagination-select x0">10</div><svg class="xi" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></div><p class="xg">1–10 of 15</p><div class="MuiTablePagination-actions"><span class="Mui-disabled Mui-disabled x1" aria-label="Go to previous page" data-mui-pagination-action="previous" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xj" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"></path></svg></span><span class="x1" aria-label="Go to next page" data-mui-pagination-action="next" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xj" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"></path></svg></span></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-text-disabled:rgba(0,0,0,0.38);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-palette-TableCell-border:rgba(224,224,224,1);--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-text-disabled:rgba(255,255,255,0.5);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-palette-TableCell-border:rgba(81,81,81,1);--mui-opacity-inputPlaceholder:0.5;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051),rgba(255 255 255 / 0.051));color-scheme:dark}.MuiInputBase-root:has(> .x0){--_endAdornment:0px}.MuiInputBase-root:has(> .x0){--_caret:24px}.MuiInputBase-root:has(> .x0 ~ .MuiInputAdornment-root){--_endAdornment:28px}.x1{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0px;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;color:inherit}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);width:100%}.x3{width:100%;overflow-x:auto;max-height:440px}.x4{display:table;width:100%;border-collapse:collapse;border-spacing:0;border-collapse:separate}.x5{display:table-header-group}.x6{color:inherit;display:table-row;vertical-align:middle}.xb,.x7,.x8,.x9,.xc,.xg,.xh{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.xb,.x7,.x8,.x9,.xc,.xg{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.xb,.x7,.x8,.x9,.xc{display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary)}.x7,.x8,.x9{line-height:1.5rem;font-weight:500}.x7{text-align:center;position:sticky;top:0;z-index:2;background-color:var(--mui-palette-background-default)}.x8{position:sticky;top:0;z-index:2;background-color:var(--mui-palette-background-default)}.x9{text-align:right;flex-direction:row-reverse;position:sticky;top:0;z-index:2;background-color:var(--mui-palette-background-default)}.xc{text-align:right;flex-direction:row-reverse}.xg{flex-shrink:0}.xh{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;color:inherit;font-size:inherit;flex-shrink:0;margin-right:32px;margin-left:8px}.xa{display:table-row-group}.xd{overflow:auto;color:var(--mui-palette-text-primary);font-size:0.875rem}.xe{position:relative;display:flex;align-items:center;padding-left:calc(2 * var(--mui-spacing));padding-right:calc(2 * var(--mui-spacing));min-height:56px;min-height:52px;padding-right:2px}.xf{flex:1 1 100%}.x0{-moz-appearance:none;-webkit-appearance:none;border-radius:0;font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.xj,.xi{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.xi{position:absolute;right:0;top:calc(50% - .5em);color:var(--mui-palette-action-active)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x4 caption{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(2 * var(--mui-spacing));color:var(--mui-palette-text-secondary);text-align:left;caption-side:bottom}.xd:last-child{padding:0}@media (min-width:600px){.xe{padding-left:calc(3 * var(--mui-spacing));padding-right:calc(3 * var(--mui-spacing))}}@media (min-width:0px){@media (orientation: landscape){.xe{min-height:48px}}}@media (min-width:600px){.xe{min-height:64px}}@media (min-width:0px) and (orientation: landscape){.xe{min-height:52px}}@media (min-width:600px){.xe{min-height:52px;padding-right:2px}}.xe .MuiTablePagination-actions{flex-shrink:0;margin-left:20px}.xh.Mui-disabled{color:var(--mui-palette-text-disabled)}.xh .MuiTablePagination-select{padding-left:8px;padding-right:24px;text-align:right;text-align-last:right}.x0[multiple]{height:auto}.x0:not([multiple]) option,.x0:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.x0.x0.x0{padding-right:calc(var(--_caret,24px) + var(--_endAdornment,0px));min-width:16px}.x0.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.x0::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x0:invalid{box-shadow:none}.x0::-webkit-search-decoration{-webkit-appearance:none}.x0.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.x0:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xi.Mui-disabled{color:var(--mui-palette-action-disabled)}.x1.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}</style>
```

:::details ColumnGroupingTable.tsx（コード、157行）
```tsx:ColumnGroupingTable.tsx
import * as React from 'react';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';

interface Column {
  id: 'name' | 'code' | 'population' | 'size' | 'density';
  label: string;
  minWidth?: number;
  align?: 'right';
  format?: (value: number) => string;
}

const columns: Column[] = [
  { id: 'name', label: 'Name', minWidth: 170 },
  { id: 'code', label: 'ISO\u00a0Code', minWidth: 100 },
  {
    id: 'population',
    label: 'Population',
    minWidth: 170,
    align: 'right',
    format: (value: number) => value.toLocaleString('en-US'),
  },
  {
    id: 'size',
    label: 'Size\u00a0(km\u00b2)',
    minWidth: 170,
    align: 'right',
    format: (value: number) => value.toLocaleString('en-US'),
  },
  {
    id: 'density',
    label: 'Density',
    minWidth: 170,
    align: 'right',
    format: (value: number) => value.toFixed(2),
  },
];

interface Data {
  name: string;
  code: string;
  population: number;
  size: number;
  density: number;
}

function createData(
  name: string,
  code: string,
  population: number,
  size: number,
): Data {
  const density = population / size;
  return { name, code, population, size, density };
}

const rows = [
  createData('India', 'IN', 1324171354, 3287263),
  createData('China', 'CN', 1403500365, 9596961),
  createData('Italy', 'IT', 60483973, 301340),
  createData('United States', 'US', 327167434, 9833520),
  createData('Canada', 'CA', 37602103, 9984670),
  createData('Australia', 'AU', 25475400, 7692024),
  createData('Germany', 'DE', 83019200, 357578),
  createData('Ireland', 'IE', 4857000, 70273),
  createData('Mexico', 'MX', 126577691, 1972550),
  createData('Japan', 'JP', 126317000, 377973),
  createData('France', 'FR', 67022000, 640679),
  createData('United Kingdom', 'GB', 67545757, 242495),
  createData('Russia', 'RU', 146793744, 17098246),
  createData('Nigeria', 'NG', 200962417, 923768),
  createData('Brazil', 'BR', 210147125, 8515767),
];

export default function ColumnGroupingTable() {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  return (
    <Paper sx={{ width: '100%' }}>
      <TableContainer sx={{ maxHeight: 440 }}>
        <Table stickyHeader aria-label="sticky table">
          <TableHead>
            <TableRow>
              <TableCell align="center" colSpan={2}>
                Country
              </TableCell>
              <TableCell align="center" colSpan={3}>
                Details
              </TableCell>
            </TableRow>
            <TableRow>
              {columns.map((column) => (
                <TableCell
                  key={column.id}
                  align={column.align}
                  style={{ top: 57, minWidth: column.minWidth }}
                >
                  {column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row) => {
                return (
                  <TableRow hover key={row.code}>
                    {columns.map((column) => {
                      const value = row[column.id];
                      return (
                        <TableCell
                          key={column.id}
                          component={column.id === 'name' ? 'th' : 'td'}
                          scope={column.id === 'name' ? 'row' : undefined}
                          align={column.align}
                        >
                          {column.format && typeof value === 'number'
                            ? column.format(value)
                            : value}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                );
              })}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[10, 25, 100]}
        component="div"
        count={rows.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Paper>
  );
}
```
:::

## 折りたためるテーブル（Collapsible table）

行を広げて、より多くの情報を表示できるテーブルの例です。[`Collapse`](https://mui.com/material-ui/api/collapse/)コンポーネントを使っています。

デモ「CollapsibleTable」（[公式サイトで動きを見る](https://mui.com/material-ui/react-table/#collapsible-table)）

```html-embed
<div class="mui-demo"><div class="x1" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><table class="x2" aria-label="collapsible table"><thead class="x3"><tr class="x4"><th class="MuiTableCell-root x5" scope="col"></th><th class="MuiTableCell-root x5" scope="col">Dessert (100g serving)</th><th class="MuiTableCell-root x6" scope="col">Calories</th><th class="MuiTableCell-root x6" scope="col">Fat&nbsp;(g)</th><th class="MuiTableCell-root x6" scope="col">Carbs&nbsp;(g)</th><th class="MuiTableCell-root x6" scope="col">Protein&nbsp;(g)</th></tr></thead><tbody class="x7"><tr class="x8"><td class="MuiTableCell-root x9"><span class="x0" aria-label="expand row" aria-expanded="false" aria-controls="_r_1_" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xa" aria-hidden="true" viewBox="0 0 24 24"><path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z"></path></svg></span></td><th class="MuiTableCell-root x9" scope="row">Frozen yoghurt</th><td class="MuiTableCell-root xb">159</td><td class="MuiTableCell-root xb">6</td><td class="MuiTableCell-root xb">24</td><td class="MuiTableCell-root xb">4</td></tr><tr class="x4" id="_r_1_" aria-hidden="true"><td class="MuiTableCell-root x9" colspan="6" style="padding-bottom: 0px; padding-top: 0px;"></td></tr><tr class="x8"><td class="MuiTableCell-root x9"><span class="x0" aria-label="expand row" aria-expanded="false" aria-controls="_r_3_" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xa" aria-hidden="true" viewBox="0 0 24 24"><path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z"></path></svg></span></td><th class="MuiTableCell-root x9" scope="row">Ice cream sandwich</th><td class="MuiTableCell-root xb">237</td><td class="MuiTableCell-root xb">9</td><td class="MuiTableCell-root xb">37</td><td class="MuiTableCell-root xb">4.3</td></tr><tr class="x4" id="_r_3_" aria-hidden="true"><td class="MuiTableCell-root x9" colspan="6" style="padding-bottom: 0px; padding-top: 0px;"></td></tr><tr class="x8"><td class="MuiTableCell-root x9"><span class="x0" aria-label="expand row" aria-expanded="false" aria-controls="_r_5_" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xa" aria-hidden="true" viewBox="0 0 24 24"><path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z"></path></svg></span></td><th class="MuiTableCell-root x9" scope="row">Eclair</th><td class="MuiTableCell-root xb">262</td><td class="MuiTableCell-root xb">16</td><td class="MuiTableCell-root xb">24</td><td class="MuiTableCell-root xb">6</td></tr><tr class="x4" id="_r_5_" aria-hidden="true"><td class="MuiTableCell-root x9" colspan="6" style="padding-bottom: 0px; padding-top: 0px;"></td></tr><tr class="x8"><td class="MuiTableCell-root x9"><span class="x0" aria-label="expand row" aria-expanded="false" aria-controls="_r_7_" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xa" aria-hidden="true" viewBox="0 0 24 24"><path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z"></path></svg></span></td><th class="MuiTableCell-root x9" scope="row">Cupcake</th><td class="MuiTableCell-root xb">305</td><td class="MuiTableCell-root xb">3.7</td><td class="MuiTableCell-root xb">67</td><td class="MuiTableCell-root xb">4.3</td></tr><tr class="x4" id="_r_7_" aria-hidden="true"><td class="MuiTableCell-root x9" colspan="6" style="padding-bottom: 0px; padding-top: 0px;"></td></tr><tr class="x8"><td class="MuiTableCell-root x9"><span class="x0" aria-label="expand row" aria-expanded="false" aria-controls="_r_9_" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xa" aria-hidden="true" viewBox="0 0 24 24"><path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z"></path></svg></span></td><th class="MuiTableCell-root x9" scope="row">Gingerbread</th><td class="MuiTableCell-root xb">356</td><td class="MuiTableCell-root xb">16</td><td class="MuiTableCell-root xb">49</td><td class="MuiTableCell-root xb">3.9</td></tr><tr class="x4" id="_r_9_" aria-hidden="true"><td class="MuiTableCell-root x9" colspan="6" style="padding-bottom: 0px; padding-top: 0px;"></td></tr></tbody></table></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-TableCell-border:rgba(224,224,224,1);color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-TableCell-border:rgba(81,81,81,1);--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051),rgba(255 255 255 / 0.051));color-scheme:dark}.x0{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0px;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;border-radius:50%;color:var(--mui-palette-action-active);padding:5px;font-size:1.125rem}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);width:100%;overflow-x:auto}.x2{display:table;width:100%;border-collapse:collapse;border-spacing:0}.x3{display:table-header-group}.x4,.x8{color:inherit;display:table-row;vertical-align:middle}.x9,.x5,.x6,.xb{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary)}.x5,.x6{line-height:1.5rem;font-weight:500}.x6{text-align:right;flex-direction:row-reverse}.xb{text-align:right;flex-direction:row-reverse}.x7{display:table-row-group}.xa{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2 caption{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(2 * var(--mui-spacing));color:var(--mui-palette-text-secondary);text-align:left;caption-side:bottom}.x8>.MuiTableCell-root{border-bottom:unset}</style>
```

:::details CollapsibleTable.tsx（コード、140行）
```tsx:CollapsibleTable.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Collapse from '@mui/material/Collapse';
import IconButton from '@mui/material/IconButton';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';

function createData(
  name: string,
  calories: number,
  fat: number,
  carbs: number,
  protein: number,
  price: number,
) {
  return {
    name,
    calories,
    fat,
    carbs,
    protein,
    price,
    history: [
      {
        date: '2020-01-05',
        customerId: '11091700',
        amount: 3,
      },
      {
        date: '2020-01-02',
        customerId: 'Anonymous',
        amount: 1,
      },
    ],
  };
}

function Row(props: { row: ReturnType<typeof createData> }) {
  const { row } = props;
  const [open, setOpen] = React.useState(false);
  const detailsId = React.useId();

  return (
    <React.Fragment>
      <TableRow sx={{ '& > .MuiTableCell-root': { borderBottom: 'unset' } }}>
        <TableCell>
          <IconButton
            aria-label={open ? 'collapse row' : 'expand row'}
            aria-expanded={open}
            aria-controls={detailsId}
            size="small"
            onClick={() => setOpen(!open)}
          >
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>
        <TableCell component="th" scope="row">
          {row.name}
        </TableCell>
        <TableCell align="right">{row.calories}</TableCell>
        <TableCell align="right">{row.fat}</TableCell>
        <TableCell align="right">{row.carbs}</TableCell>
        <TableCell align="right">{row.protein}</TableCell>
      </TableRow>
      <TableRow id={detailsId} aria-hidden={!open ? true : undefined}>
        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box sx={{ margin: 1 }}>
              <Typography variant="h6" gutterBottom component="div">
                History
              </Typography>
              <Table size="small" aria-label="purchases">
                <TableHead>
                  <TableRow>
                    <TableCell>Date</TableCell>
                    <TableCell>Customer</TableCell>
                    <TableCell align="right">Amount</TableCell>
                    <TableCell align="right">Total price ($)</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {row.history.map((historyRow) => (
                    <TableRow key={historyRow.date}>
                      <TableCell component="th" scope="row">
                        {historyRow.date}
                      </TableCell>
                      <TableCell>{historyRow.customerId}</TableCell>
                      <TableCell align="right">{historyRow.amount}</TableCell>
                      <TableCell align="right">
                        {Math.round(historyRow.amount * row.price * 100) / 100}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </React.Fragment>
  );
}
const rows = [
  createData('Frozen yoghurt', 159, 6.0, 24, 4.0, 3.99),
  createData('Ice cream sandwich', 237, 9.0, 37, 4.3, 4.99),
  createData('Eclair', 262, 16.0, 24, 6.0, 3.79),
  createData('Cupcake', 305, 3.7, 67, 4.3, 2.5),
  createData('Gingerbread', 356, 16.0, 49, 3.9, 1.5),
];
export default function CollapsibleTable() {
  return (
    <TableContainer component={Paper}>
      <Table aria-label="collapsible table">
        <TableHead>
          <TableRow>
            <TableCell />
            <TableCell>Dessert (100g serving)</TableCell>
            <TableCell align="right">Calories</TableCell>
            <TableCell align="right">Fat&nbsp;(g)</TableCell>
            <TableCell align="right">Carbs&nbsp;(g)</TableCell>
            <TableCell align="right">Protein&nbsp;(g)</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <Row key={row.name} row={row} />
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
```
:::

## セルを結合したテーブル（Spanning table）

行と列をまたぐセルを持つ簡単な例です。

デモ「SpanningTable」（[公式サイトで動きを見る](https://mui.com/material-ui/react-table/#spanning-table)）

```html-embed
<div class="mui-demo"><div class="x0" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><table class="x1" aria-label="spanning table"><thead class="x2"><tr class="x3"><th class="x4" scope="col" colspan="3">Details</th><th class="x5" scope="col">Price</th></tr><tr class="x3"><th class="x6" scope="col">Desc</th><th class="x5" scope="col">Qty.</th><th class="x5" scope="col">Unit</th><th class="x5" scope="col">Sum</th></tr></thead><tbody class="x7"><tr class="x3"><th class="x8" scope="row">Paperclips (Box)</th><td class="x9">100</td><td class="x9">1.15</td><td class="x9">115.00</td></tr><tr class="x3"><th class="x8" scope="row">Paper (Case)</th><td class="x9">10</td><td class="x9">45.99</td><td class="x9">459.90</td></tr><tr class="x3"><th class="x8" scope="row">Waste Basket</th><td class="x9">2</td><td class="x9">17.99</td><td class="x9">35.98</td></tr><tr class="x3"><td class="x8" rowspan="3"></td><th class="x8" scope="row" colspan="2">Subtotal</th><td class="x9">610.88</td></tr><tr class="x3"><th class="x8" scope="row">Tax</th><td class="x9">7 %</td><td class="x9">42.76</td></tr><tr class="x3"><th class="x8" scope="row" colspan="2">Total</th><td class="x9">653.64</td></tr></tbody></table></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-TableCell-border:rgba(224,224,224,1);color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-TableCell-border:rgba(81,81,81,1);--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051),rgba(255 255 255 / 0.051));color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);width:100%;overflow-x:auto}.x1{display:table;width:100%;border-collapse:collapse;border-spacing:0;min-width:700px}.x2{display:table-header-group}.x3{color:inherit;display:table-row;vertical-align:middle}.x8,.x6,.x4,.x5,.x9{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary)}.x6,.x4,.x5{line-height:1.5rem;font-weight:500}.x4{text-align:center}.x5{text-align:right;flex-direction:row-reverse}.x9{text-align:right;flex-direction:row-reverse}.x7{display:table-row-group}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1 caption{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(2 * var(--mui-spacing));color:var(--mui-palette-text-secondary);text-align:left;caption-side:bottom}</style>
```

:::details SpanningTable.tsx（コード、98行）
```tsx:SpanningTable.tsx
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

const TAX_RATE = 0.07;

function ccyFormat(num: number) {
  return `${num.toFixed(2)}`;
}

function priceRow(qty: number, unit: number) {
  return qty * unit;
}

function createRow(desc: string, qty: number, unit: number) {
  const price = priceRow(qty, unit);
  return { desc, qty, unit, price };
}

interface Row {
  desc: string;
  qty: number;
  unit: number;
  price: number;
}

function subtotal(items: readonly Row[]) {
  return items.map(({ price }) => price).reduce((sum, i) => sum + i, 0);
}

const rows = [
  createRow('Paperclips (Box)', 100, 1.15),
  createRow('Paper (Case)', 10, 45.99),
  createRow('Waste Basket', 2, 17.99),
];

const invoiceSubtotal = subtotal(rows);
const invoiceTaxes = TAX_RATE * invoiceSubtotal;
const invoiceTotal = invoiceTaxes + invoiceSubtotal;

export default function SpanningTable() {
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 700 }} aria-label="spanning table">
        <TableHead>
          <TableRow>
            <TableCell align="center" colSpan={3}>
              Details
            </TableCell>
            <TableCell align="right">Price</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Desc</TableCell>
            <TableCell align="right">Qty.</TableCell>
            <TableCell align="right">Unit</TableCell>
            <TableCell align="right">Sum</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.desc}>
              <TableCell component="th" scope="row">
                {row.desc}
              </TableCell>
              <TableCell align="right">{row.qty}</TableCell>
              <TableCell align="right">{row.unit}</TableCell>
              <TableCell align="right">{ccyFormat(row.price)}</TableCell>
            </TableRow>
          ))}
          <TableRow>
            <TableCell rowSpan={3} />
            <TableCell component="th" scope="row" colSpan={2}>
              Subtotal
            </TableCell>
            <TableCell align="right">{ccyFormat(invoiceSubtotal)}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell component="th" scope="row">
              Tax
            </TableCell>
            <TableCell align="right">{`${(TAX_RATE * 100).toFixed(0)} %`}</TableCell>
            <TableCell align="right">{ccyFormat(invoiceTaxes)}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell component="th" scope="row" colSpan={2}>
              Total
            </TableCell>
            <TableCell align="right">{ccyFormat(invoiceTotal)}</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </TableContainer>
  );
}
```
:::

## 仮想化したテーブル（Virtualized table）

次の例では、[react-virtuoso](https://github.com/petyosi/react-virtuoso)を`Table`コンポーネントと組み合わせる方法を示します。200行をレンダーしていて、それ以上の行も楽に扱えます。仮想化は性能の問題の解決に役立ちます。
