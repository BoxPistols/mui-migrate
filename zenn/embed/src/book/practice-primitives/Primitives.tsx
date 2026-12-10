import type { CSSProperties, ElementType } from 'react';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack, { type StackOwnProps } from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import type { OverridableComponent, OverrideProps } from '@mui/material/OverridableComponent';
import { styled } from '@mui/material/styles';

// 並べ方の部品が受け取るprops。名前はTailwind CSSのクラスに寄せる（gap-2、items-center、justify-between、flex-wrap）
interface FlexOwnProps extends Omit<StackOwnProps, 'direction' | 'spacing'> {
  gap?: StackOwnProps['spacing'];
  align?: CSSProperties['alignItems'];
  justify?: CSSProperties['justifyContent'];
  wrap?: boolean;
}

interface FlexTypeMap<AdditionalProps = {}, RootComponent extends ElementType = 'div'> {
  props: AdditionalProps & FlexOwnProps;
  defaultComponent: RootComponent;
}

type FlexProps = OverrideProps<FlexTypeMap, 'div'> & { component?: ElementType };

// Stackを包み、向きと既定値だけを決める。component・ref・sxはStackへそのまま渡す
function createFlex(direction: 'row' | 'column', defaults: Partial<FlexOwnProps>) {
  function Flex({ gap = 1, align, justify, wrap = false, sx, ...other }: FlexProps) {
    return (
      <Stack
        direction={direction}
        spacing={gap}
        useFlexGap
        sx={[
          {
            alignItems: align ?? defaults.align,
            justifyContent: justify ?? defaults.justify,
            flexWrap: wrap || defaults.wrap ? 'wrap' : 'nowrap',
          },
          // 使う側のsxは、配列にして後ろへ足す（オブジェクト・関数・配列のどれでもよい）
          ...(Array.isArray(sx) ? sx : [sx]),
        ]}
        {...other}
      />
    );
  }
  return Flex as OverridableComponent<FlexTypeMap>;
}

const Row = createFlex('row', { align: 'center' });
const Column = createFlex('column', {});
const Cluster = createFlex('row', { align: 'center', wrap: true });

// 中身を縦横の中央に置く
const Center = styled('div')({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});

// Rowの中で残りの幅を埋め、後ろの要素を右端へ寄せる
const Spacer = styled('div')({ flex: '1 1 auto' });

const TASKS = [
  { title: 'Write tests', assignee: 'A', tags: ['backend', 'ci'] },
  { title: 'Review the release notes', assignee: 'S', tags: ['docs'] },
];

export default function Primitives() {
  return (
    <Column gap={2} sx={{ width: '100%', maxWidth: 560 }}>
      <Row>
        <Typography variant="h6" component="h2">
          Tasks
        </Typography>
        <Spacer />
        <Button variant="outlined" size="small">
          Filter
        </Button>
        <Button variant="contained" size="small">
          Add task
        </Button>
      </Row>
      <Column component="ul" gap={1} sx={{ m: 0, p: 0, listStyle: 'none' }}>
        {TASKS.map((task) => (
          <Row component="li" key={task.title} gap={1.5} sx={{ p: 1.5, border: 1, borderColor: 'divider', borderRadius: 1 }}>
            <Avatar sx={{ width: 28, height: 28, fontSize: 14 }}>{task.assignee}</Avatar>
            <Typography sx={{ minWidth: 0 }} noWrap>
              {task.title}
            </Typography>
            <Spacer />
            <Cluster gap={0.5}>
              {task.tags.map((tag) => (
                <Chip key={tag} label={tag} size="small" />
              ))}
            </Cluster>
          </Row>
        ))}
      </Column>
      <Center sx={{ height: 72, border: 1, borderStyle: 'dashed', borderColor: 'divider', borderRadius: 1 }}>
        <Box component="span" sx={{ color: 'text.secondary', fontSize: 14 }}>
          Drop files here
        </Box>
      </Center>
    </Column>
  );
}
