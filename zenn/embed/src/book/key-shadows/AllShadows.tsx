import { styled } from '@mui/material/styles';

// shadowsの25段を、同じ大きさの箱に順に当てる。sxのboxShadow: nも、同じtheme.shadows[n]になる
const LEVELS = Array.from({ length: 25 }, (_, index) => index);

const TILE_MIN_WIDTH = 64;
const TILE_HEIGHT = 56;

const ShadowGrid = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: `repeat(auto-fill, minmax(${TILE_MIN_WIDTH}px, 1fr))`,
  gap: theme.spacing(3),
  padding: theme.spacing(2),
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

const ShadowTile = styled('div', { shouldForwardProp: (prop) => prop !== 'level' })<{ level: number }>(({ theme }) => ({
  height: TILE_HEIGHT,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.paper,
  color: (theme.vars ?? theme).palette.text.primary,
  fontSize: 14,
  // 段ごとの影をvariantsにする。levelに合う1つだけが当たる
  variants: (theme.vars ?? theme).shadows.map((shadow, level) => ({ props: { level }, style: { boxShadow: shadow } })),
}));

export default function AllShadows() {
  return (
    <ShadowGrid>
      {LEVELS.map((level) => (
        <ShadowTile key={level} level={level}>
          {level}
        </ShadowTile>
      ))}
    </ShadowGrid>
  );
}
