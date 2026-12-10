import { Fragment, type CSSProperties } from 'react';
import { createTheme, styled } from '@mui/material/styles';
// theme.varsを型で読めるようにする。プロジェクトのどこか1つのファイルにあれば足りる
import type {} from '@mui/material/themeCssVarsAugmentation';

// Tailwind CSSの余白の数（1が4px）と、MUIの余白の数を、同じ長さで並べる
const muiDefault = createTheme();
const muiFour = createTheme({ spacing: 4 });

const STEPS = [1, 2, 3, 4, 6, 8, 12];

// 長さを見せる棒の太さ
const BAR_HEIGHT = 12;

// クラス、MUIの数（2通り）、長さの4列
const ScaleGrid = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'auto auto auto minmax(0, 1fr)',
  columnGap: theme.spacing(3),
  rowGap: theme.spacing(1),
  alignItems: 'center',
}));

// クラスや値をそのまま見せるセル。桁がそろうように等幅にする
const Cell = styled('span')(({ theme }) => ({
  ...theme.typography.body2,
  fontFamily: 'monospace',
  whiteSpace: 'nowrap',
}));

// 見出しと、棒の横の値
const MutedCell = styled(Cell)(({ theme }) => ({
  color: theme.vars.palette.text.secondary,
}));

const BarCell = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
}));

// 幅は行ごとに違うので、CSS変数で受け取る
const Bar = styled('div')(({ theme }) => ({
  width: 'var(--bar-width)',
  height: BAR_HEIGHT,
  backgroundColor: theme.vars.palette.primary.main,
  borderRadius: `calc(${theme.vars.shape.borderRadius} * 0.5)`,
}));

export default function SpacingScale() {
  return (
    <ScaleGrid>
      <MutedCell>Tailwind</MutedCell>
      <MutedCell>MUI (spacing: 8)</MutedCell>
      <MutedCell>MUI (spacing: 4)</MutedCell>
      <MutedCell>Length</MutedCell>
      {STEPS.map((step) => (
        <Fragment key={step}>
          <Cell>p-{step}</Cell>
          <Cell>theme.spacing({step / 2})</Cell>
          <Cell>theme.spacing({step})</Cell>
          <BarCell>
            {/* どちらのテーマでも同じ長さになることを、値で示す */}
            <Bar style={{ '--bar-width': muiFour.spacing(step) } as CSSProperties} />
            <MutedCell>{muiDefault.spacing(step / 2)}</MutedCell>
          </BarCell>
        </Fragment>
      ))}
    </ScaleGrid>
  );
}
