import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
// theme.varsを型で読めるようにする。プロジェクトのどこか1つのファイルにあれば足りる
import type {} from '@mui/material/themeCssVarsAugmentation';

const TAGS = ['backend', 'frontend', 'docs', 'ci', 'design', 'release', 'bug', 'research'];

// 左はStackの既定（子のmarginで間をあける）、右はuseFlexGap（CSSのgapで間をあける）。
// 折り返したとき、左は2行めの先頭に左の余白が残り、行の間があかない
const CASES = [
  { label: '<Stack spacing={1}>', useFlexGap: false },
  { label: '<Stack spacing={1} useFlexGap>', useFlexGap: true },
];

// 折り返しが起きる幅
const TAG_BOX_WIDTH = 240;

const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// 列で比べているStackの書き方を見せるラベル
const CaseLabel = styled('code')(({ theme }) => ({
  ...theme.typography.body2,
  display: 'block',
  marginBottom: theme.spacing(1),
  fontFamily: 'monospace',
}));

// 比べるのはspacingとuseFlexGapなので、この2つはpropsで渡し、枠と折り返しだけをここに書く
const TagBox = styled(Stack)(({ theme }) => ({
  flexWrap: 'wrap',
  width: TAG_BOX_WIDTH,
  padding: theme.spacing(1),
  border: '1px solid',
  borderColor: theme.vars.palette.divider,
  borderRadius: theme.vars.shape.borderRadius,
}));

export default function FlexGapWrap() {
  return (
    <Columns>
      {CASES.map(({ label, useFlexGap }) => (
        <div key={label}>
          <CaseLabel>{label}</CaseLabel>
          <TagBox direction="row" spacing={1} useFlexGap={useFlexGap}>
            {TAGS.map((tag) => (
              <Chip key={tag} label={tag} size="small" />
            ))}
          </TagBox>
        </div>
      ))}
    </Columns>
  );
}
