import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { createTheme, styled } from '@mui/material/styles';

const plain = createTheme();
// 数値はshape.borderRadiusの倍数、文字はそのままのCSSの値になる
const VALUES: (number | string)[] = [0, 1, 2, 3, 4, '4px', '50%'];

const SWATCH_SIZE = 64;
const COLUMN_WIDTH = 76;

const ValueColumn = styled(Stack)({
  alignItems: 'center',
  width: COLUMN_WIDTH,
});

const Swatch = styled('div')(({ theme }) => ({
  width: SWATCH_SIZE,
  height: SWATCH_SIZE,
  backgroundColor: (theme.vars ?? theme).palette.primary.main,
}));

// 書いた値と結果は等幅で見せる。等幅の12pxに当たるvariantが無いので、大きさをここで決める
const ValueLabel = styled(Typography)({
  fontFamily: 'monospace',
  fontSize: 12,
  textAlign: 'center',
}) as typeof Typography;

// sxのborderRadiusの読み替えを見せるデモなので、角の丸さだけはsxで書く。ループの中のJSXには書かず、この部品の1か所にまとめる
function RadiusSwatch({ radius }: { radius: number | string }) {
  return <Swatch sx={{ borderRadius: radius }} />;
}

export default function SxMultiples() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
      {VALUES.map((value) => {
        const css = plain.unstable_sx({ borderRadius: value }) as { borderRadius?: number | string };
        return (
          <ValueColumn key={String(value)} spacing={0.5}>
            <RadiusSwatch radius={value} />
            <ValueLabel component="code">
              {typeof value === 'string' ? `'${value}'` : value}
              <br />= {typeof css.borderRadius === 'number' ? `${css.borderRadius}px` : css.borderRadius}
            </ValueLabel>
          </ValueColumn>
        );
      })}
    </Stack>
  );
}
