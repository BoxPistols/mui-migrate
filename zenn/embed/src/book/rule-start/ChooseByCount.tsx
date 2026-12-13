import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

// 「使い分けの表」と「迷ったときの既定の手」を1枚にした図。
// 横の軸は同じ見た目が使われる回数（1か所 → 1つのファイルで2回以上 → 2つ以上の画面）。
// 行のデータで見た目が変わるときの書き方は、件数ぶん並ぶ要素の下に分けて置く
type Column = { count: string; place: string; how: string; example: string; varies?: { how: string; example: string } };

const columns: Column[] = [
  { count: '1か所', place: 'その要素だけ', how: 'sxのまま', example: '見出しの下だけ余白を広げる' },
  {
    count: '1つのファイルで2回以上',
    place: '.map()で件数ぶん並ぶ要素など',
    how: 'styledで名前を付けた部品',
    example: 'タスク一覧の各行',
    varies: { how: '状態はpropsとvariants、連続した値はCSS変数', example: '進み具合で色が変わるChip、割合で幅が変わるバー' },
  },
  { count: '2つ以上の画面', place: 'アプリ全体', how: 'テーマのstyleOverridesかvariants', example: 'どの画面でも同じ角の丸さのChip' },
];

const Frame = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gap: theme.spacing(1.5),
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 回数の軸。左から右へ、使う回数が増える
const Axis = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  color: (theme.vars ?? theme).palette.text.secondary,
  fontSize: 13,
  '&::after': {
    content: '""',
    flex: 1,
    height: 1,
    backgroundColor: (theme.vars ?? theme).palette.divider,
  },
}));

const Columns = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
  gap: theme.spacing(1.5),
}));

const Card = styled('div')(({ theme }) => ({
  display: 'grid',
  alignContent: 'start',
  gap: theme.spacing(1),
  padding: theme.spacing(1.5),
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
  borderRadius: theme.shape.borderRadius,
}));

const Count = styled(Chip)({ justifySelf: 'start', fontWeight: 600 });

const Place = styled(Typography)(({ theme }) => ({
  color: (theme.vars ?? theme).palette.text.secondary,
}));

const How = styled(Typography)({ fontWeight: 600 });

const Example = styled(Typography)(({ theme }) => ({
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 行のデータで見た目が変わるとき。親のカードの中で、面の色を変えて分ける
const Varies = styled('div')(({ theme }) => ({
  display: 'grid',
  gap: theme.spacing(0.5),
  padding: theme.spacing(1),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.action.hover,
}));

const Note = styled(Typography)(({ theme }) => ({
  color: (theme.vars ?? theme).palette.text.secondary,
}));

export default function ChooseByCount() {
  return (
    <Frame>
      <Axis>同じ見た目が使われる回数</Axis>
      <Columns>
        {columns.map((column) => (
          <Card key={column.count}>
            <Count label={column.count} size="small" color="primary" variant="outlined" />
            <Place variant="caption">{column.place}</Place>
            <How variant="body2">{column.how}</How>
            <Example variant="caption">例：{column.example}</Example>
            {column.varies && (
              <Varies>
                <Place variant="caption">行のデータで見た目が変わるとき</Place>
                <How variant="body2">{column.varies.how}</How>
                <Example variant="caption">例：{column.varies.example}</Example>
              </Varies>
            )}
          </Card>
        ))}
      </Columns>
      <Note variant="caption">どちらとも言えないときはsxのまま残します。sxからstyledやテーマへは後から移せます。</Note>
    </Frame>
  );
}
