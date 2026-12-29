import { createTheme } from '@mui/material/styles';
import type { Shadows, ThemeOptions } from '@mui/material/styles';

// 1pxの輪郭と、ごく薄い落ち影を重ねる
function softShadows(): Shadows {
  const level = (i: number) => {
    const y = Math.round(i * 0.6) + 1;
    const blur = Math.round(i * 1.6) + 2;
    const alpha = Math.round((0.04 + i * 0.004) * 1000) / 1000;
    return `0 0 0 1px rgba(128, 128, 128, 0.2), 0 ${y}px ${blur}px rgba(0, 0, 0, ${alpha})`;
  };
  return ['none', ...Array.from({ length: 24 }, (_, i) => level(i + 1))] as Shadows;
}

const reset: ThemeOptions = {
  // 手順1：影を輪郭に替える
  shadows: softShadows(),
  // 手順5：リップルの代わりに、キーボードのフォーカスの輪郭を出す
  focusVisible: true,
  // 手順5：OSで動きを減らす設定にしている人には、動きを止める
  motion: { reducedMotion: 'system' },
  // 手順5：動きを短くする
  transitions: {
    duration: { shortest: 100, shorter: 120, short: 150, standard: 200, complex: 250, enteringScreen: 150, leavingScreen: 120 },
  },
  // 手順6：ボタンの大文字をやめる
  typography: {
    button: { textTransform: 'none', letterSpacing: 0 },
  },
  components: {
    // 手順1：影
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiCard: { defaultProps: { variant: 'outlined' } },
    MuiAppBar: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: ({ theme }) => ({ borderBottom: `1px solid ${(theme.vars || theme).palette.divider}` }),
      },
    },
    // 手順1（影）と手順3（大きさ）
    MuiButton: { defaultProps: { disableElevation: true, size: 'small' }, styleOverrides: { sizeSmall: { minHeight: 32 } } },
    // 手順2（角）と手順3（大きさ）
    MuiChip: {
      defaultProps: { size: 'small' },
      styleOverrides: {
        root: ({ theme }) => ({ borderRadius: (theme.vars || theme).shape.borderRadius }),
      },
    },
    // 手順3：大きさ
    MuiTextField: { defaultProps: { size: 'small' } },
    MuiCheckbox: { defaultProps: { size: 'small' } },
    MuiTable: { defaultProps: { size: 'small' } },
    MuiMenuItem: { defaultProps: { dense: true } },
    MuiToolbar: { defaultProps: { variant: 'dense' } },
    // 手順4：ラベル
    MuiInputLabel: {
      defaultProps: { shrink: true },
      styleOverrides: {
        root: ({ theme }) => ({
          position: 'relative',
          transform: 'none',
          maxWidth: '100%',
          marginBottom: 4,
          pointerEvents: 'auto',
          fontSize: theme.typography.pxToRem(14),
          lineHeight: 1.5,
        }),
      },
    },
    // 手順4：ラベルが枠の外に出たので、欄を32pxにする
    MuiOutlinedInput: {
      defaultProps: { notched: false },
      styleOverrides: { input: ({ ownerState }) => (!ownerState.multiline && ownerState.size === 'small' ? { paddingTop: 4.5, paddingBottom: 4.5 } : {}) },
    },
    // 手順5：リップルと動き
    MuiButtonBase: { defaultProps: { disableRipple: true } },
    MuiPopover: { defaultProps: { transitionDuration: { enter: 150, exit: 120 } } },
    MuiMenu: { defaultProps: { transitionDuration: { enter: 150, exit: 120 } } },
    // 手順6：文字と余白
    MuiTooltip: { styleOverrides: { tooltip: { fontSize: '0.75rem' } } },
    MuiCardContent: {
      styleOverrides: {
        root: ({ theme }) => ({ '&:last-child': { paddingBottom: theme.spacing(2) } }),
      },
    },
  },
};

export const theme = createTheme(reset);
