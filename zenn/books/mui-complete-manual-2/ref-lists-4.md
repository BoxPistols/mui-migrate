---
title: "部品：List・Transfer List（4/5）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので5章に分けています（これは4章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Transfer List](https://mui.com/material-ui/react-transfer-list/)
- [List API](https://mui.com/material-ui/api/list/)
- [ListItem API](https://mui.com/material-ui/api/list-item/)
- [ListItemAvatar API](https://mui.com/material-ui/api/list-item-avatar/)
- [ListItemButton API](https://mui.com/material-ui/api/list-item-button/)
- [ListItemIcon API](https://mui.com/material-ui/api/list-item-icon/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

デモ「TransferList」（[公式サイトで動きを見る](https://mui.com/material-ui/react-transfer-list/#basic-transfer-list)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x2" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><div class="x3" role="listbox" tabindex="-1" aria-label="choices" aria-multiselectable="true"><div class="x4" tabindex="0" role="option" aria-selected="false" aria-labelledby="transfer-list-item-0-label"><div class="MuiListItemIcon-root x5"><svg class="x6" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5zm0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2"></path></svg></div><div id="transfer-list-item-0-label" class="MuiListItemText-root x7"><span class="MuiTypography-root MuiListItemText-primary x8">List item 1</span></div></div><div class="x4" tabindex="-1" role="option" aria-selected="false" aria-labelledby="transfer-list-item-1-label"><div class="MuiListItemIcon-root x5"><svg class="x6" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5zm0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2"></path></svg></div><div id="transfer-list-item-1-label" class="MuiListItemText-root x7"><span class="MuiTypography-root MuiListItemText-primary x8">List item 2</span></div></div><div class="x4" tabindex="-1" role="option" aria-selected="false" aria-labelledby="transfer-list-item-2-label"><div class="MuiListItemIcon-root x5"><svg class="x6" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5zm0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2"></path></svg></div><div id="transfer-list-item-2-label" class="MuiListItemText-root x7"><span class="MuiTypography-root MuiListItemText-primary x8">List item 3</span></div></div><div class="x4" tabindex="-1" role="option" aria-selected="false" aria-labelledby="transfer-list-item-3-label"><div class="MuiListItemIcon-root x5"><svg class="x6" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5zm0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2"></path></svg></div><div id="transfer-list-item-3-label" class="MuiListItemText-root x7"><span class="MuiTypography-root MuiListItemText-primary x8">List item 4</span></div></div></div></div><div class="x9"><span class="x1" aria-label="move all right" role="button" style="text-align: center;">≫</span><span class="Mui-disabled x1" aria-label="move selected right" role="button" style="text-align: center;">&gt;</span><span class="Mui-disabled x1" aria-label="move selected left" role="button" style="text-align: center;">&lt;</span><span class="x1" aria-label="move all left" role="button" style="text-align: center;">≪</span></div><div class="x2" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><div class="x3" role="listbox" tabindex="-1" aria-label="chosen" aria-multiselectable="true"><div class="x4" tabindex="0" role="option" aria-selected="false" aria-labelledby="transfer-list-item-4-label"><div class="MuiListItemIcon-root x5"><svg class="x6" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5zm0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2"></path></svg></div><div id="transfer-list-item-4-label" class="MuiListItemText-root x7"><span class="MuiTypography-root MuiListItemText-primary x8">List item 5</span></div></div><div class="x4" tabindex="-1" role="option" aria-selected="false" aria-labelledby="transfer-list-item-5-label"><div class="MuiListItemIcon-root x5"><svg class="x6" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5zm0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2"></path></svg></div><div id="transfer-list-item-5-label" class="MuiListItemText-root x7"><span class="MuiTypography-root MuiListItemText-primary x8">List item 6</span></div></div><div class="x4" tabindex="-1" role="option" aria-selected="false" aria-labelledby="transfer-list-item-6-label"><div class="MuiListItemIcon-root x5"><svg class="x6" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5zm0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2"></path></svg></div><div id="transfer-list-item-6-label" class="MuiListItemText-root x7"><span class="MuiTypography-root MuiListItemText-primary x8">List item 7</span></div></div><div class="x4" tabindex="-1" role="option" aria-selected="false" aria-labelledby="transfer-list-item-7-label"><div class="MuiListItemIcon-root x5"><svg class="x6" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5zm0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2"></path></svg></div><div id="transfer-list-item-7-label" class="MuiListItemText-root x7"><span class="MuiTypography-root MuiListItemText-primary x8">List item 8</span></div></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-palette-action-disabledBackground:rgba(0,0,0,0.12);--mui-palette-action-disabledOpacity:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-palette-action-disabledBackground:rgba(255,255,255,0.12);--mui-palette-action-disabledOpacity:0.38;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051),rgba(255 255 255 / 0.051));color-scheme:dark}.x0{--Grid-columnSpacing:calc(2 * var(--mui-spacing));--Grid-rowSpacing:calc(2 * var(--mui-spacing));flex-flow:wrap;min-width:0px;box-sizing:border-box;display:flex;gap:var(--Grid-rowSpacing) var(--Grid-columnSpacing);justify-content:center;align-items:center}.x1{--variant-outlinedColor:var(--mui-palette-primary-main);--variant-outlinedBorder:rgba(var(--mui-palette-primary-mainChannel) / 0.5);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin-right:0px;margin-left:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:var(--mui-shape-borderRadius);border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor);padding:3px 9px;font-size:0.8125rem;margin-top:calc(0.5 * var(--mui-spacing));margin-bottom:calc(0.5 * var(--mui-spacing))}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);width:200px;height:230px;overflow:auto}.x3{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px}.x4{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;display:flex;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-height:48px;padding-top:6px;padding-bottom:6px;box-sizing:border-box;white-space:nowrap;padding-left:16px;padding-right:16px;min-height:32px;padding-top:4px;padding-bottom:4px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x5{min-width:calc(4.5 * var(--mui-spacing));color:var(--mui-palette-action-active);flex-shrink:0;display:inline-flex}.x6{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;color:var(--mui-palette-text-secondary);padding:9px;box-sizing:content-box}.x7{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px}.x8{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x9{display:flex;flex-direction:column}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x4.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.x4 .MuiListItemText-root{margin-top:0;margin-bottom:0}.x4 .MuiListItemIcon-root{min-width:36px}.x4 .MuiListItemIcon-root svg{font-size:1.25rem}.MuiTypography-root:where(.x7 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.x7 .MuiListItemText-secondary){display:block}.x1.Mui-disabled{color:var(--mui-palette-action-disabled)}.x1.Mui-disabled{border:1px solid var(--mui-palette-action-disabledBackground)}</style>
```

:::details TransferList.tsx（コード、192行）
```tsx:TransferList.tsx
import * as React from 'react';
import Grid from '@mui/material/Grid';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';

function not(a: readonly number[], b: readonly number[]) {
  return a.filter((value) => !b.includes(value));
}

function intersection(a: readonly number[], b: readonly number[]) {
  return a.filter((value) => b.includes(value));
}

type CustomListProps = {
  'aria-label': string;
  items: readonly number[];
  selected: readonly number[];
  handleToggle: (value: number) => () => void;
};

const CustomList = React.forwardRef(function CustomList(
  props: CustomListProps,
  ref: React.Ref<HTMLDivElement & { focus: () => void }>,
) {
  const { 'aria-label': ariaLabel, items, selected, handleToggle } = props;

  return (
    <Paper sx={{ width: 200, height: 230, overflow: 'auto' }}>
      <MenuList
        aria-label={ariaLabel}
        aria-multiselectable="true"
        role="listbox"
        dense
        component="div"
        ref={ref}
      >
        {items.map((value: number) => {
          const labelId = `transfer-list-item-${value}-label`;
          const isSelected = selected.includes(value);
          const SelectionIcon = isSelected ? CheckBoxIcon : CheckBoxOutlineBlankIcon;

          return (
            <MenuItem
              component="div"
              key={value}
              role="option"
              aria-selected={isSelected}
              aria-labelledby={labelId}
              onClick={handleToggle(value)}
            >
              <ListItemIcon>
                <SelectionIcon
                  sx={{
                    color: isSelected ? 'primary.main' : 'text.secondary',
                    padding: '9px',
                    boxSizing: 'content-box',
                  }}
                />
              </ListItemIcon>
              <ListItemText id={labelId} primary={`List item ${value + 1}`} />
            </MenuItem>
          );
        })}
      </MenuList>
    </Paper>
  );
});

export default function TransferList() {
  const [selected, setSelected] = React.useState<readonly number[]>([]);
  const [left, setLeft] = React.useState<readonly number[]>([0, 1, 2, 3]);
  const [right, setRight] = React.useState<readonly number[]>([4, 5, 6, 7]);

  const leftSelected = intersection(selected, left);
  const rightSelected = intersection(selected, right);

  const leftListRef = React.useRef<HTMLDivElement & { focus: () => void }>(null);
  const rightListRef = React.useRef<HTMLDivElement & { focus: () => void }>(null);

  const handleToggle = (value: number) => () => {
    const currentIndex = selected.indexOf(value);
    const newSelected = [...selected];

    if (currentIndex === -1) {
      newSelected.push(value);
    } else {
      newSelected.splice(currentIndex, 1);
    }

    setSelected(newSelected);
  };

  const handleAllRight = () => {
    setRight(right.concat(left));
    setLeft([]);
    setSelected(not(selected, left));
    rightListRef.current?.focus();
  };

  const handleSelectedRight = () => {
    setRight(right.concat(leftSelected));
    setLeft(not(left, leftSelected));
    setSelected(not(selected, leftSelected));
    rightListRef.current?.focus();
  };

  const handleSelectedLeft = () => {
    setLeft(left.concat(rightSelected));
    setRight(not(right, rightSelected));
    setSelected(not(selected, rightSelected));
    leftListRef.current?.focus();
  };

  const handleAllLeft = () => {
    setLeft(left.concat(right));
    setRight([]);
    setSelected(not(selected, right));
    leftListRef.current?.focus();
  };

  return (
    <Grid
      container
      spacing={2}
      sx={{ justifyContent: 'center', alignItems: 'center' }}
    >
      <CustomList
        aria-label="choices"
        ref={leftListRef}
        items={left}
        selected={selected}
        handleToggle={handleToggle}
      />
      <Stack>
        <Button
          sx={{ my: 0.5 }}
          variant="outlined"
          size="small"
          onClick={handleAllRight}
          disabled={left.length === 0}
          aria-label="move all right"
        >
          ≫
        </Button>
        <Button
          sx={{ my: 0.5 }}
          variant="outlined"
          size="small"
          onClick={handleSelectedRight}
          disabled={leftSelected.length === 0}
          aria-label="move selected right"
        >
          &gt;
        </Button>
        <Button
          sx={{ my: 0.5 }}
          variant="outlined"
          size="small"
          onClick={handleSelectedLeft}
          disabled={rightSelected.length === 0}
          aria-label="move selected left"
        >
          &lt;
        </Button>
        <Button
          sx={{ my: 0.5 }}
          variant="outlined"
          size="small"
          onClick={handleAllLeft}
          disabled={right.length === 0}
          aria-label="move all left"
        >
          ≪
        </Button>
      </Stack>
      <CustomList
        aria-label="chosen"
        ref={rightListRef}
        items={right}
        selected={selected}
        handleToggle={handleToggle}
      />
    </Grid>
  );
}
```
:::

## 機能を足したトランスファーリスト（Enhanced transfer list）

この例では、「すべて移す」ボタンの代わりに「すべて選ぶ／すべて外す」のチェックボックスを置き、数を表示する部分を足しています。

デモ「SelectAllTransferList」（[公式サイトで動きを見る](https://mui.com/material-ui/react-transfer-list/#enhanced-transfer-list)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x2" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><div class="x3"><div class="x4"><span class="x5"><input data-indeterminate="false" aria-label="Select all Choices" class="x6" type="checkbox" style=""><svg class="x7" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"></path></svg></span></div><div class="x8"><span class="MuiTypography-root MuiCardHeader-title x9">Choices</span><span class="MuiTypography-root MuiCardHeader-subheader xa">0/4 selected</span></div></div><hr class="MuiDivider-root xb"><div class="xc" role="listbox" tabindex="-1" aria-label="Choices" aria-multiselectable="true"><div class="xd" tabindex="0" role="option" aria-selected="false" aria-labelledby="transfer-list-all-item-0-label"><div class="MuiListItemIcon-root xe"><svg class="xf" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5zm0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2"></path></svg></div><div id="transfer-list-all-item-0-label" class="MuiListItemText-root xg"><span class="MuiTypography-root MuiListItemText-primary x9">List item 1</span></div></div><div class="xd" tabindex="-1" role="option" aria-selected="false" aria-labelledby="transfer-list-all-item-1-label"><div class="MuiListItemIcon-root xe"><svg class="xf" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5zm0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2"></path></svg></div><div id="transfer-list-all-item-1-label" class="MuiListItemText-root xg"><span class="MuiTypography-root MuiListItemText-primary x9">List item 2</span></div></div><div class="xd" tabindex="-1" role="option" aria-selected="false" aria-labelledby="transfer-list-all-item-2-label"><div class="MuiListItemIcon-root xe"><svg class="xf" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5zm0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2"></path></svg></div><div id="transfer-list-all-item-2-label" class="MuiListItemText-root xg"><span class="MuiTypography-root MuiListItemText-primary x9">List item 3</span></div></div><div class="xd" tabindex="-1" role="option" aria-selected="false" aria-labelledby="transfer-list-all-item-3-label"><div class="MuiListItemIcon-root xe"><svg class="xf" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5zm0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2"></path></svg></div><div id="transfer-list-all-item-3-label" class="MuiListItemText-root xg"><span class="MuiTypography-root MuiListItemText-primary x9">List item 4</span></div></div></div></div><div class="xh"><span class="Mui-disabled x1" aria-label="move selected right" role="button" style="text-align: center;">&gt;</span><span class="Mui-disabled x1" aria-label="move selected left" role="button" style="text-align: center;">&lt;</span></div><div class="x2" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><div class="x3"><div class="x4"><span class="x5"><input data-indeterminate="false" aria-label="Select all Chosen" class="x6" type="checkbox" style=""><svg class="x7" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"></path></svg></span></div><div class="x8"><span class="MuiTypography-root MuiCardHeader-title x9">Chosen</span><span class="MuiTypography-root MuiCardHeader-subheader xa">0/4 selected</span></div></div><hr class="MuiDivider-root xb"><div class="xc" role="listbox" tabindex="-1" aria-label="Chosen" aria-multiselectable="true"><div class="xd" tabindex="0" role="option" aria-selected="false" aria-labelledby="transfer-list-all-item-4-label"><div class="MuiListItemIcon-root xe"><svg class="xf" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5zm0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2"></path></svg></div><div id="transfer-list-all-item-4-label" class="MuiListItemText-root xg"><span class="MuiTypography-root MuiListItemText-primary x9">List item 5</span></div></div><div class="xd" tabindex="-1" role="option" aria-selected="false" aria-labelledby="transfer-list-all-item-5-label"><div class="MuiListItemIcon-root xe"><svg class="xf" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5zm0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2"></path></svg></div><div id="transfer-list-all-item-5-label" class="MuiListItemText-root xg"><span class="MuiTypography-root MuiListItemText-primary x9">List item 6</span></div></div><div class="xd" tabindex="-1" role="option" aria-selected="false" aria-labelledby="transfer-list-all-item-6-label"><div class="MuiListItemIcon-root xe"><svg class="xf" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5zm0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2"></path></svg></div><div id="transfer-list-all-item-6-label" class="MuiListItemText-root xg"><span class="MuiTypography-root MuiListItemText-primary x9">List item 7</span></div></div><div class="xd" tabindex="-1" role="option" aria-selected="false" aria-labelledby="transfer-list-all-item-7-label"><div class="MuiListItemIcon-root xe"><svg class="xf" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 5v14H5V5zm0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2"></path></svg></div><div id="transfer-list-all-item-7-label" class="MuiListItemText-root xg"><span class="MuiTypography-root MuiListItemText-primary x9">List item 8</span></div></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-palette-action-disabledBackground:rgba(0,0,0,0.12);--mui-palette-action-disabledOpacity:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-palette-action-disabledBackground:rgba(255,255,255,0.12);--mui-palette-action-disabledOpacity:0.38;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051),rgba(255 255 255 / 0.051));color-scheme:dark}.x0{--Grid-columnSpacing:calc(2 * var(--mui-spacing));--Grid-rowSpacing:calc(2 * var(--mui-spacing));flex-flow:wrap;min-width:0px;box-sizing:border-box;display:flex;gap:var(--Grid-rowSpacing) var(--Grid-columnSpacing);justify-content:center;align-items:center}.x1{--variant-outlinedColor:var(--mui-palette-primary-main);--variant-outlinedBorder:rgba(var(--mui-palette-primary-mainChannel) / 0.5);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin-right:0px;margin-left:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:var(--mui-shape-borderRadius);border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor);padding:3px 9px;font-size:0.8125rem;margin-top:calc(0.5 * var(--mui-spacing));margin-bottom:calc(0.5 * var(--mui-spacing))}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);overflow:hidden}.x3,.x4,.xh{display:flex}.x3{align-items:center;padding:16px;padding-left:calc(2 * var(--mui-spacing));padding-right:calc(2 * var(--mui-spacing));padding-top:calc(0.5 * var(--mui-spacing));padding-bottom:calc(0.5 * var(--mui-spacing))}.x4{flex:0 0 auto;margin-right:16px}.xh{flex-direction:column}.x5,.xd{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit}.x5{padding:9px;border-radius:50%;color:var(--mui-palette-text-secondary)}.xd{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;display:flex;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-height:48px;padding-top:6px;padding-bottom:6px;box-sizing:border-box;white-space:nowrap;padding-left:16px;padding-right:16px;min-height:32px;padding-top:4px;padding-bottom:4px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x6{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.x7,.xf{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor}.x7{font-size:1.25rem}.xf{font-size:1.5rem;color:var(--mui-palette-text-secondary);padding:9px;box-sizing:content-box}.x8,.xg{flex:1 1 auto}.xg{min-width:0;margin-top:4px;margin-bottom:4px}.x9,.xa,.xb{margin:0}.x9,.xa{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.xa{color:var(--mui-palette-text-secondary)}.xb{flex-shrink:0;border-width:0;border-style:solid;border-color:var(--mui-palette-divider);border-bottom-width:thin}.xc{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px;width:200px;height:230px;background-color:var(--mui-palette-background-paper);overflow:auto}.xe{min-width:calc(4.5 * var(--mui-spacing));color:var(--mui-palette-action-active);flex-shrink:0;display:inline-flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x5.Mui-disabled{color:var(--mui-palette-action-disabled)}.MuiTypography-root:where(.x8 .MuiCardHeader-title){display:block}.MuiTypography-root:where(.x8 .MuiCardHeader-subheader){display:block}.xd.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.xd+.MuiDivider-root{margin-top:var(--mui-spacing);margin-bottom:var(--mui-spacing)}.xd .MuiListItemText-root{margin-top:0;margin-bottom:0}.xd .MuiListItemIcon-root{min-width:36px}.xd .MuiListItemIcon-root svg{font-size:1.25rem}.MuiTypography-root:where(.xg .MuiListItemText-primary){display:block}.MuiTypography-root:where(.xg .MuiListItemText-secondary){display:block}.x1.Mui-disabled{color:var(--mui-palette-action-disabled)}.x1.Mui-disabled{border:1px solid var(--mui-palette-action-disabledBackground)}</style>
```

コードは211行あるので載せていません。[SelectAllTransferList.tsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/transfer-list/SelectAllTransferList.tsx)

## 制限（Limitations）

これらのデモがうまく動くのはデスクトップだけです。選ぶ選択肢の数が限られているときは、[Autocomplete](https://mui.com/material-ui/react-autocomplete/#multiple-values)コンポーネントを使うほうがよいでしょう。モバイルへの対応が重要な場合は、[#27579](https://github.com/mui/material-ui/issues/27579)を見てください。

## アクセシビリティ（Accessibility）

これらのデモは、複数選択の[ARIA Listboxes with Rearrangeable Options example](https://www.w3.org/WAI/ARIA/apg/patterns/listbox/examples/listbox-rearrangeable/)に部分的に従っています。リストボックスで`aria-activedescendant`を使う代わりに、一覧の項目に直接フォーカスを移します。

トランスファーリストを組み立てるときは、次のようにします。

- 各一覧に、見えるラベルを参照する`aria-labelledby`か、`aria-label`で、アクセシブルな名前を付けます。
- 項目を移すボタンには分かりやすいラベルを付け、項目を移したあとも（一覧が空になったときも含めて）フォーカスの行き先が予測できるようにします。
- フォーカスのあるボタンが無効になったときは、キーボードの利用者が操作を続けられるように、筋の通った移り先へフォーカスを明示的に移します。

# APIリファレンス

## List API

ReactのListコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Lists](https://mui.com/material-ui/react-list/)
- [Menubar](https://mui.com/material-ui/react-menubar/)

### インポート（Import）
```jsx
import List from '@mui/material/List';
// or
import { List } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| dense | bool | false | trueの場合、キーボードとマウスでの入力向けに詰めた縦のpaddingを、リストとリストの項目に使います。このpropは、子孫のコンポーネントからdenseコンテキストとして使えます。 |
| disablePadding | bool | false | trueの場合、リストの縦のpaddingを取り除きます。 |
| subheader | node | \- | サブヘッダーの内容です。ふつうはListSubheaderです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiList`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiList-dense | dense | denseの場合に、ルート要素に適用されるスタイルです。 |
| .MuiList-padding | padding | disablePadding={true}でない場合に、ルート要素に適用されるスタイルです。 |
| .MuiList-root | root | ルート要素に適用されるスタイルです。 |
| .MuiList-subheader | subheader | サブヘッダーを指定した場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/List/List.js)を見ることを検討してください。

## ListItem API

ReactのListItemコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Lists](https://mui.com/material-ui/react-list/)

### インポート（Import）
```jsx
import ListItem from '@mui/material/ListItem';
// or
import { ListItem } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| alignItems | 'center'\| 'flex-start' | 'center' | align-itemsのスタイルのプロパティを定めます。 |
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| dense | bool | false | trueの場合、キーボードとマウスの入力向けに詰めた縦のパディングを使います。このpropの既定値は、親のListコンポーネントから受け継いだ値です。 |
| disableGutters | bool | false | trueの場合、左右のパディングが取り除かれます。 |
| disablePadding | bool | false | trueの場合、すべてのpaddingを取り除きます。 |
| divider | bool | false | trueの場合、リストの項目の下に1pxの明るい境界線を足します。 |
| secondaryAction | node | \- | ListItemの末尾に表示する要素です。 |
| slotProps | { root?: func\| object, secondaryAction?: func\| object } | {} | スロットのコンポーネントに渡す追加のpropsです。既存のpropsを上書きすることも、新しいpropsを足すこともできます。 |
| slots | { root?: elementType, secondaryAction?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiListItem`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiListItem-alignItemsFlexStart | alignItemsFlexStart | alignItems="flex-start"の場合に、コンポーネントの要素に適用されるスタイルです。 |
| .MuiListItem-dense | dense | denseの場合に、コンポーネントの要素に適用されるスタイルです。 |
| .MuiListItem-divider | divider | divider={true}の場合に、内側のコンポーネントの要素に適用されるスタイルです。 |
| .MuiListItem-gutters | gutters | disableGutters={true}でない場合に、内側のコンポーネントの要素に適用されるスタイルです。 |
| .MuiListItem-padding | padding | disablePadding={true}でない場合に、ルート要素に適用されるスタイルです。 |
| .MuiListItem-root | root | ルート要素に適用されるスタイルです。 |
| .MuiListItem-secondaryAction | secondaryAction | 副次的なアクションの要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/ListItem/ListItem.js)を見ることを検討してください。

## ListItemAvatar API

ReactのListItemAvatarコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Lists](https://mui.com/material-ui/react-list/)

### インポート（Import）
```jsx
import ListItemAvatar from '@mui/material/ListItemAvatar';
// or
import { ListItemAvatar } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

`Avatar`に`List`のスタイルを適用する単純なラッパーです。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの内容です。ふつうはAvatarです。 |
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-2)を参照してください。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiListItemAvatar`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiListItemAvatar-alignItemsFlexStart | alignItemsFlexStart | 親のListItemがalignItems="flex-start"を使う場合に、ルート要素に適用されるスタイルです。 |
| .MuiListItemAvatar-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/ListItemAvatar/ListItemAvatar.js)を見ることを検討してください。

## ListItemButton API

ReactのListItemButtonコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Lists](https://mui.com/material-ui/react-list/)
- [Menubar](https://mui.com/material-ui/react-menubar/)

### インポート（Import）
```jsx
import ListItemButton from '@mui/material/ListItemButton';
// or
import { ListItemButton } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[ButtonBase](https://mui.com/material-ui/api/button-base/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| alignItems | 'center'\| 'flex-start' | 'center' | align-itemsのスタイルのプロパティを定めます。 |
| autoFocus | bool | false | trueの場合、最初のマウントのときにリストの項目にフォーカスします。値がfalseからtrueに変わったときにもフォーカスします。 |
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-3)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| dense | bool | false | trueの場合、キーボードとマウスの入力向けに詰めた縦のパディングを使います。このpropの既定値は、親のListコンポーネントから受け継いだ値です。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| disableGutters | bool | false | trueの場合、左右のパディングが取り除かれます。 |
| divider | bool | false | trueの場合、リストの項目の下に1pxの明るい境界線を足します。 |
| focusVisibleClassName | string | \- | このpropは、キーボードのフォーカスがどの要素にあるかを見分けやすくします。要素がキーボードの操作でフォーカスを得たときに、このクラス名が適用されます。[CSSの:focus-visibleセレクター](https://drafts.csswg.org/selectors-4/#the-focus-visible-pseudo)のポリフィルです。この機能を使う理由は[こちらで説明しています](https://github.com/WICG/focus-visible/blob/HEAD/explainer.md)。必要なら、[ポリフィルを使って](https://github.com/WICG/focus-visible)ほかのコンポーネントにfocus-visibleクラスを適用できます。 |
| href | string | \- | ボタンを押したときのリンク先のURLです。指定すると、ルートのノードにa要素を使います。 |
| selected | bool | false | 選択されたときのスタイルを当てるのに使います。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、ListItemButtonでも[ButtonBase](https://mui.com/material-ui/api/button-base/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiListItemButton`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、内側のコンポーネントの要素に適用される状態のクラスです。 |
| .Mui-focusVisible |  | コンポーネントのfocusVisibleClassName propに適用される状態のクラスです。 |
| .Mui-selected |  | selected={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiListItemButton-alignItemsFlexStart | alignItemsFlexStart | alignItems="flex-start"の場合に、コンポーネントの要素に適用されるスタイルです。 |
| .MuiListItemButton-dense | dense | denseの場合に、コンポーネントの要素に適用されるスタイルです。 |
| .MuiListItemButton-divider | divider | divider={true}の場合に、内側のコンポーネントの要素に適用されるスタイルです。 |
| .MuiListItemButton-gutters | gutters | disableGutters={true}でない場合に、内側のコンポーネントの要素に適用されるスタイルです。 |
| .MuiListItemButton-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/ListItemButton/ListItemButton.js)を見ることを検討してください。

## ListItemIcon API

ReactのListItemIconコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Lists](https://mui.com/material-ui/react-list/)
- [Menubar](https://mui.com/material-ui/react-menubar/)
- [Transfer List](https://mui.com/material-ui/react-transfer-list/)

### インポート（Import）
```jsx
import ListItemIcon from '@mui/material/ListItemIcon';
// or
import { ListItemIcon } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

`Icon`または`SvgIcon`に`List`のスタイルを適用する単純なラッパーです。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの内容です。ふつうはIcon、SvgIcon、または@mui/icons-materialのSVGアイコンの要素です。 |
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-4)を参照してください。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiListItemIcon`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiListItemIcon-alignItemsFlexStart | alignItemsFlexStart | 親のListItemがalignItems="flex-start"を使う場合に、ルート要素に適用されるスタイルです。 |
| .MuiListItemIcon-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/ListItemIcon/ListItemIcon.js)を見ることを検討してください。
