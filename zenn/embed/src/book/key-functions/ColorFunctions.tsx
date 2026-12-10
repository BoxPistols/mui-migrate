import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { createTheme, styled } from '@mui/material/styles';
import type { CSSProperties } from 'react';

// 色の文字は、CSSテーマ変数を使わない既定のテーマで計算する
const plain = createTheme();
const BASE = plain.palette.primary.main;

const ROWS = [
  { name: 'alpha', coefficients: [0.08, 0.38, 0.6, 1], apply: (c: number) => plain.alpha(BASE, c) },
  { name: 'lighten', coefficients: [0.2, 0.4, 0.62, 0.88], apply: (c: number) => plain.lighten(BASE, c) },
  { name: 'darken', coefficients: [0.2, 0.4, 0.5, 0.68], apply: (c: number) => plain.darken(BASE, c) },
];

const SWATCH_WIDTH = 140;
const SWATCH_HEIGHT = 40;

// 関数の呼び方と結果は等幅で見せる。等幅の13pxと12pxに当たるvariantが無いので、大きさをここで決める
const FunctionCall = styled(Typography)(({ theme }) => ({
  display: 'block',
  marginBottom: theme.spacing(1),
  fontFamily: 'monospace',
  fontSize: 13,
})) as typeof Typography;

const ResultValue = styled(Typography)({
  fontFamily: 'monospace',
  fontSize: 12,
}) as typeof Typography;

const SwatchRow = styled(Stack)({
  flexWrap: 'wrap',
});

const SwatchColumn = styled(Stack)({
  width: SWATCH_WIDTH,
});

// alphaの透け具合が分かるように、白と黒の縞の上に塗る。塗る色（--result）は係数ごとに違うので、CSS変数で受け取る
const ColorSwatch = styled('div')(({ theme }) => ({
  height: SWATCH_HEIGHT,
  borderRadius: theme.shape.borderRadius,
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
  backgroundImage: `linear-gradient(var(--result), var(--result)), linear-gradient(90deg, ${(theme.vars ?? theme).palette.common.white} 50%, ${(theme.vars ?? theme).palette.common.black} 50%)`,
}));

export default function ColorFunctions() {
  return (
    <Stack spacing={2}>
      {ROWS.map((row) => (
        <div key={row.name}>
          <FunctionCall component="code">
            theme.{row.name}(&apos;{BASE}&apos;, n)
          </FunctionCall>
          <SwatchRow direction="row" spacing={1} useFlexGap>
            {row.coefficients.map((coefficient) => {
              const color = row.apply(coefficient);
              return (
                <SwatchColumn key={coefficient} spacing={0.5}>
                  <ColorSwatch style={{ '--result': color } as CSSProperties} />
                  <ResultValue component="code">
                    n = {coefficient}
                    <br />
                    {color}
                  </ResultValue>
                </SwatchColumn>
              );
            })}
          </SwatchRow>
        </div>
      ))}
    </Stack>
  );
}
