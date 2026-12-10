---
title: "部品：Table（4/7）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので7章に分けています（これは4章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Table](https://mui.com/material-ui/react-table/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

デモ「CustomPaginationActionsTable」（[公式サイトで動きを見る](https://mui.com/material-ui/react-table/#custom-pagination-actions)）

```html-embed
<div class="mui-demo"><div class="x2" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><table class="x3" aria-label="custom pagination table"><tbody class="x4"><tr class="x5"><th class="x6" scope="row">Frozen yoghurt</th><td class="x7" style="width: 160px;">159</td><td class="x7" style="width: 160px;">6</td></tr><tr class="x5"><th class="x6" scope="row">Ice cream sandwich</th><td class="x7" style="width: 160px;">237</td><td class="x7" style="width: 160px;">9</td></tr><tr class="x5"><th class="x6" scope="row">Eclair</th><td class="x7" style="width: 160px;">262</td><td class="x7" style="width: 160px;">16</td></tr><tr class="x5"><th class="x6" scope="row">Cupcake</th><td class="x7" style="width: 160px;">305</td><td class="x7" style="width: 160px;">3.7</td></tr><tr class="x5"><th class="x6" scope="row">Marshmallow</th><td class="x7" style="width: 160px;">318</td><td class="x7" style="width: 160px;">0</td></tr></tbody><tfoot class="x8"><tr class="x5"><td class="x9" colspan="3"><div class="xa"><div class="xb"></div><p id="_r_2_" class="xc">Rows per page:</p><div class="MuiInputBase-root MuiTablePagination-select xd"><span class="MuiTablePagination-select x0" aria-label="rows per page" id="_r_1_" style="white-space: nowrap; align-items: center; overflow: hidden;">5</span><svg class="xe" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></div><p class="xc">1–5 of 13</p><div class="xf"><span class="Mui-disabled Mui-disabled x1" aria-label="first page" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xg" aria-hidden="true" viewBox="0 0 24 24"><path d="M18.41 16.59 13.82 12l4.59-4.59L17 6l-6 6 6 6zM6 6h2v12H6z"></path></svg></span><span class="Mui-disabled Mui-disabled x1" aria-label="previous page" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xg" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 16.59 10.83 12l4.58-4.59L14 6l-6 6 6 6z"></path></svg></span><span class="x1" aria-label="next page" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xg" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.59 16.59 13.17 12 8.59 7.41 10 6l6 6-6 6z"></path></svg></span><span class="x1" aria-label="last page" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xg" aria-hidden="true" viewBox="0 0 24 24"><path d="M5.59 7.41 10.18 12l-4.59 4.59L7 18l6-6-6-6zM16 6h2v12h-2z"></path></svg></span></div></div></td></tr></tfoot></table></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-text-disabled:rgba(0,0,0,0.38);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-palette-TableCell-border:rgba(224,224,224,1);--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-text-disabled:rgba(255,255,255,0.5);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-palette-TableCell-border:rgba(81,81,81,1);--mui-opacity-inputPlaceholder:0.5;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051),rgba(255 255 255 / 0.051));color-scheme:dark}.MuiInputBase-root:has(> .x0){--_endAdornment:0px}.MuiInputBase-root:has(> .x0){--_caret:24px}.MuiInputBase-root:has(> .x0 ~ .MuiInputAdornment-root){--_endAdornment:28px}.x1{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0px;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;color:var(--mui-palette-action-active)}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);width:100%;overflow-x:auto}.x3{display:table;width:100%;border-collapse:collapse;border-spacing:0;min-width:500px}.x4{display:table-row-group}.x5{color:inherit;display:table-row;vertical-align:middle}.x6,.x7,.x9,.xc,.xd{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x6,.x7,.x9,.xc{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x6,.x7,.x9{display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px}.x6,.x7{color:var(--mui-palette-text-primary)}.x7{text-align:right;flex-direction:row-reverse}.x9{color:var(--mui-palette-text-secondary);line-height:1.3125rem;font-size:0.75rem;overflow:auto;color:var(--mui-palette-text-primary);font-size:0.875rem}.xc{flex-shrink:0}.xd{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;color:inherit;font-size:inherit;flex-shrink:0;margin-right:32px;margin-left:8px}.x8{display:table-footer-group}.xa{position:relative;display:flex;align-items:center;padding-left:calc(2 * var(--mui-spacing));padding-right:calc(2 * var(--mui-spacing));min-height:56px;min-height:52px;padding-right:2px}.xb{flex:1 1 100%}.x0{-moz-appearance:none;-webkit-appearance:none;border-radius:0;font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.xg,.xe{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.xe{position:absolute;right:0;top:calc(50% - .5em);color:var(--mui-palette-action-active)}.xf{flex-shrink:0;margin-left:calc(2.5 * var(--mui-spacing))}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x3 caption{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(2 * var(--mui-spacing));color:var(--mui-palette-text-secondary);text-align:left;caption-side:bottom}.x9:last-child{padding:0}@media (min-width:600px){.xa{padding-left:calc(3 * var(--mui-spacing));padding-right:calc(3 * var(--mui-spacing))}}@media (min-width:0px){@media (orientation: landscape){.xa{min-height:48px}}}@media (min-width:600px){.xa{min-height:64px}}@media (min-width:0px) and (orientation: landscape){.xa{min-height:52px}}@media (min-width:600px){.xa{min-height:52px;padding-right:2px}}.xd.Mui-disabled{color:var(--mui-palette-text-disabled)}.xd .MuiTablePagination-select{padding-left:8px;padding-right:24px;text-align:right;text-align-last:right}.x0[multiple]{height:auto}.x0:not([multiple]) option,.x0:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.x0.x0.x0{padding-right:calc(var(--_caret,24px) + var(--_endAdornment,0px));min-width:16px}.x0::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x0:invalid{box-shadow:none}.x0::-webkit-search-decoration{-webkit-appearance:none}.x0.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.x0:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xe.Mui-disabled{color:var(--mui-palette-action-disabled)}.x1.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}</style>
```

:::details CustomPaginationActionsTable.tsx（コード、177行）
```tsx:CustomPaginationActionsTable.tsx
import * as React from 'react';
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableFooter from '@mui/material/TableFooter';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import FirstPageIcon from '@mui/icons-material/FirstPage';
import KeyboardArrowLeft from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRight from '@mui/icons-material/KeyboardArrowRight';
import LastPageIcon from '@mui/icons-material/LastPage';

interface TablePaginationActionsProps {
  count: number;
  page: number;
  rowsPerPage: number;
  onPageChange: (
    event: React.MouseEvent<HTMLButtonElement>,
    newPage: number,
  ) => void;
}

function TablePaginationActions(props: TablePaginationActionsProps) {
  const theme = useTheme();
  const { count, page, rowsPerPage, onPageChange } = props;

  const handleFirstPageButtonClick = (
    event: React.MouseEvent<HTMLButtonElement>,
  ) => {
    onPageChange(event, 0);
  };

  const handleBackButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onPageChange(event, page - 1);
  };

  const handleNextButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onPageChange(event, page + 1);
  };

  const handleLastPageButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onPageChange(event, Math.max(0, Math.ceil(count / rowsPerPage) - 1));
  };

  return (
    <Box sx={{ flexShrink: 0, ml: 2.5 }}>
      <IconButton
        onClick={handleFirstPageButtonClick}
        disabled={page === 0}
        aria-label="first page"
      >
        {theme.direction === 'rtl' ? <LastPageIcon /> : <FirstPageIcon />}
      </IconButton>
      <IconButton
        onClick={handleBackButtonClick}
        disabled={page === 0}
        aria-label="previous page"
      >
        {theme.direction === 'rtl' ? <KeyboardArrowRight /> : <KeyboardArrowLeft />}
      </IconButton>
      <IconButton
        onClick={handleNextButtonClick}
        disabled={page >= Math.ceil(count / rowsPerPage) - 1}
        aria-label="next page"
      >
        {theme.direction === 'rtl' ? <KeyboardArrowLeft /> : <KeyboardArrowRight />}
      </IconButton>
      <IconButton
        onClick={handleLastPageButtonClick}
        disabled={page >= Math.ceil(count / rowsPerPage) - 1}
        aria-label="last page"
      >
        {theme.direction === 'rtl' ? <FirstPageIcon /> : <LastPageIcon />}
      </IconButton>
    </Box>
  );
}

function createData(name: string, calories: number, fat: number) {
  return { name, calories, fat };
}

const rows = [
  createData('Cupcake', 305, 3.7),
  createData('Donut', 452, 25.0),
  createData('Eclair', 262, 16.0),
  createData('Frozen yoghurt', 159, 6.0),
  createData('Gingerbread', 356, 16.0),
  createData('Honeycomb', 408, 3.2),
  createData('Ice cream sandwich', 237, 9.0),
  createData('Jelly Bean', 375, 0.0),
  createData('KitKat', 518, 26.0),
  createData('Lollipop', 392, 0.2),
  createData('Marshmallow', 318, 0),
  createData('Nougat', 360, 19.0),
  createData('Oreo', 437, 18.0),
].sort((a, b) => (a.calories < b.calories ? -1 : 1));

export default function CustomPaginationActionsTable() {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(5);

  // Avoid a layout jump when reaching the last page with empty rows.
  const emptyRows =
    page > 0 ? Math.max(0, (1 + page) * rowsPerPage - rows.length) : 0;

  const handleChangePage = (
    event: React.MouseEvent<HTMLButtonElement> | null,
    newPage: number,
  ) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 500 }} aria-label="custom pagination table">
        <TableBody>
          {(rowsPerPage > 0
            ? rows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
            : rows
          ).map((row) => (
            <TableRow key={row.name}>
              <TableCell component="th" scope="row">
                {row.name}
              </TableCell>
              <TableCell style={{ width: 160 }} align="right">
                {row.calories}
              </TableCell>
              <TableCell style={{ width: 160 }} align="right">
                {row.fat}
              </TableCell>
            </TableRow>
          ))}
          {emptyRows > 0 && (
            <TableRow style={{ height: 53 * emptyRows }}>
              <TableCell colSpan={6} />
            </TableRow>
          )}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TablePagination
              rowsPerPageOptions={[5, 10, 25, { label: 'All', value: -1 }]}
              colSpan={3}
              count={rows.length}
              rowsPerPage={rowsPerPage}
              page={page}
              slotProps={{
                select: {
                  inputProps: {
                    'aria-label': 'rows per page',
                  },
                  native: true,
                },
              }}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              ActionsComponent={TablePaginationActions}
            />
          </TableRow>
        </TableFooter>
      </Table>
    </TableContainer>
  );
}
```
:::

#### アクションのボタンを1つずつカスタマイズする（Customizing individual action buttons）

組み込みの`TablePaginationActions`を使ったままボタンを1つずつカスタマイズするには、`TablePagination`の`slots.actions`と`slotProps.actions`を使います。既定のボタンにはツールチップが付いています。`slots.actions`で`firstButton`、`previousButton`、`nextButton`、`lastButton`を差し替えると、独自のコンポーネントは`title`のpropを受け取り、ツールチップのレンダーを自分で受け持ちます。

ページ送りのpropsやアクションのスロットのpropsが変わって、フォーカスのあるアクションが無効になると、`TablePaginationActions`はフォーカスを、DOMの順で次にある有効なアクションへ動かします。後ろに無ければ、前へさかのぼって探します。`tabIndex={-1}`のアクションは飛ばされます。使えるアクションが無い場合や、アプリがすでにフォーカスを別の場所へ動かしている場合は、フォーカスはそのままです。

独自のボタンのスロットは、渡された`data-mui-pagination-action`のpropをフォーカスできる要素へ受け渡すことで、フォーカスの復元に加わります。`disabled`のpropは、ネイティブのボタンなら受け渡し、ほかの要素では`aria-disabled`を使います。refを受け渡す必要はありません。このdata属性を省いた独自のスロットも動きますが、フォーカスの復元には加わりません。独自のスロットが、`TablePaginationActions`を再レンダーせずに自分の状態で自分を無効にする場合は、フォーカスの復元を自分で扱う必要があります。

## 見出しを固定する（Sticky header）

行をスクロールでき、列の見出しが固定されたテーブルの例です。`stickyHeader`のpropを使っています。

デモ「StickyHeadTable」（[公式サイトで動きを見る](https://mui.com/material-ui/react-table/#sticky-header)）

```html-embed
<div class="mui-demo"><div class="x2" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><div class="x3"><table class="x4" aria-label="sticky table"><thead class="x5"><tr class="x6"><th class="x7" scope="col" style="min-width: 170px;">Name</th><th class="x7" scope="col" style="min-width: 100px;">ISO&nbsp;Code</th><th class="x8" scope="col" style="min-width: 170px;">Population</th><th class="x8" scope="col" style="min-width: 170px;">Size&nbsp;(km²)</th><th class="x8" scope="col" style="min-width: 170px;">Density</th></tr></thead><tbody class="x9"><tr class="x6"><th class="xa" scope="row">India</th><td class="xa">IN</td><td class="xb">1,324,171,354</td><td class="xb">3,287,263</td><td class="xb">402.82</td></tr><tr class="x6"><th class="xa" scope="row">China</th><td class="xa">CN</td><td class="xb">1,403,500,365</td><td class="xb">9,596,961</td><td class="xb">146.24</td></tr><tr class="x6"><th class="xa" scope="row">Italy</th><td class="xa">IT</td><td class="xb">60,483,973</td><td class="xb">301,340</td><td class="xb">200.72</td></tr><tr class="x6"><th class="xa" scope="row">United States</th><td class="xa">US</td><td class="xb">327,167,434</td><td class="xb">9,833,520</td><td class="xb">33.27</td></tr><tr class="x6"><th class="xa" scope="row">Canada</th><td class="xa">CA</td><td class="xb">37,602,103</td><td class="xb">9,984,670</td><td class="xb">3.77</td></tr><tr class="x6"><th class="xa" scope="row">Australia</th><td class="xa">AU</td><td class="xb">25,475,400</td><td class="xb">7,692,024</td><td class="xb">3.31</td></tr><tr class="x6"><th class="xa" scope="row">Germany</th><td class="xa">DE</td><td class="xb">83,019,200</td><td class="xb">357,578</td><td class="xb">232.17</td></tr><tr class="x6"><th class="xa" scope="row">Ireland</th><td class="xa">IE</td><td class="xb">4,857,000</td><td class="xb">70,273</td><td class="xb">69.12</td></tr><tr class="x6"><th class="xa" scope="row">Mexico</th><td class="xa">MX</td><td class="xb">126,577,691</td><td class="xb">1,972,550</td><td class="xb">64.17</td></tr><tr class="x6"><th class="xa" scope="row">Japan</th><td class="xa">JP</td><td class="xb">126,317,000</td><td class="xb">377,973</td><td class="xb">334.20</td></tr></tbody></table></div><div class="xc"><div class="xd"><div class="xe"></div><p id="_r_2_" class="xf">Rows per page:</p><div class="MuiInputBase-root MuiTablePagination-select xg"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="_r_2_" id="_r_1_" class="MuiSelect-select MuiTablePagination-select x0">10</div><svg class="xh" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></div><p class="xf">1–10 of 15</p><div class="MuiTablePagination-actions"><span class="Mui-disabled Mui-disabled x1" aria-label="Go to previous page" data-mui-pagination-action="previous" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xi" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"></path></svg></span><span class="x1" aria-label="Go to next page" data-mui-pagination-action="next" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xi" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"></path></svg></span></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-text-disabled:rgba(0,0,0,0.38);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-palette-TableCell-border:rgba(224,224,224,1);--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-text-disabled:rgba(255,255,255,0.5);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-palette-TableCell-border:rgba(81,81,81,1);--mui-opacity-inputPlaceholder:0.5;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051),rgba(255 255 255 / 0.051));color-scheme:dark}.MuiInputBase-root:has(> .x0){--_endAdornment:0px}.MuiInputBase-root:has(> .x0){--_caret:24px}.MuiInputBase-root:has(> .x0 ~ .MuiInputAdornment-root){--_endAdornment:28px}.x1{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0px;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;color:inherit}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);width:100%;overflow:hidden}.x3{width:100%;overflow-x:auto;max-height:440px}.x4{display:table;width:100%;border-collapse:collapse;border-spacing:0;border-collapse:separate}.x5{display:table-header-group}.x6{color:inherit;display:table-row;vertical-align:middle}.xa,.x7,.x8,.xb,.xf,.xg{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.xa,.x7,.x8,.xb,.xf{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.xa,.x7,.x8,.xb{display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary)}.x7,.x8{line-height:1.5rem;font-weight:500}.x7{position:sticky;top:0;z-index:2;background-color:var(--mui-palette-background-default)}.x8{text-align:right;flex-direction:row-reverse;position:sticky;top:0;z-index:2;background-color:var(--mui-palette-background-default)}.xb{text-align:right;flex-direction:row-reverse}.xf{flex-shrink:0}.xg{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;color:inherit;font-size:inherit;flex-shrink:0;margin-right:32px;margin-left:8px}.x9{display:table-row-group}.xc{overflow:auto;color:var(--mui-palette-text-primary);font-size:0.875rem}.xd{position:relative;display:flex;align-items:center;padding-left:calc(2 * var(--mui-spacing));padding-right:calc(2 * var(--mui-spacing));min-height:56px;min-height:52px;padding-right:2px}.xe{flex:1 1 100%}.x0{-moz-appearance:none;-webkit-appearance:none;border-radius:0;font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.xi,.xh{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.xh{position:absolute;right:0;top:calc(50% - .5em);color:var(--mui-palette-action-active)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x4 caption{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(2 * var(--mui-spacing));color:var(--mui-palette-text-secondary);text-align:left;caption-side:bottom}.xc:last-child{padding:0}@media (min-width:600px){.xd{padding-left:calc(3 * var(--mui-spacing));padding-right:calc(3 * var(--mui-spacing))}}@media (min-width:0px){@media (orientation: landscape){.xd{min-height:48px}}}@media (min-width:600px){.xd{min-height:64px}}@media (min-width:0px) and (orientation: landscape){.xd{min-height:52px}}@media (min-width:600px){.xd{min-height:52px;padding-right:2px}}.xd .MuiTablePagination-actions{flex-shrink:0;margin-left:20px}.xg.Mui-disabled{color:var(--mui-palette-text-disabled)}.xg .MuiTablePagination-select{padding-left:8px;padding-right:24px;text-align:right;text-align-last:right}.x0[multiple]{height:auto}.x0:not([multiple]) option,.x0:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.x0.x0.x0{padding-right:calc(var(--_caret,24px) + var(--_endAdornment,0px));min-width:16px}.x0.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.x0::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x0:invalid{box-shadow:none}.x0::-webkit-search-decoration{-webkit-appearance:none}.x0.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.x0:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xh.Mui-disabled{color:var(--mui-palette-action-disabled)}.x1.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}</style>
```

:::details StickyHeadTable.tsx（コード、149行）
```tsx:StickyHeadTable.tsx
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

const columns: readonly Column[] = [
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

export default function StickyHeadTable() {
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
    <Paper sx={{ width: '100%', overflow: 'hidden' }}>
      <TableContainer sx={{ maxHeight: 440 }}>
        <Table stickyHeader aria-label="sticky table">
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell
                  key={column.id}
                  align={column.align}
                  style={{ minWidth: column.minWidth }}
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

## 列をまとめる（Column grouping）

テーブルの見出しの中に複数の行をレンダーすると、列の見出しをまとめられます。

```jsx
<TableHead>
  <TableRow />
  <TableRow />
</TableHead>
```
