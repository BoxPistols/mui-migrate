import type { Preview } from '@storybook/react-vite';
import '@fontsource/ibm-plex-sans-jp/400.css';
import '@fontsource/ibm-plex-sans-jp/500.css';
import '@fontsource/ibm-plex-sans-jp/600.css';
import '@fontsource/ibm-plex-mono/400.css';
import { CssBaseline, ThemeProvider } from '@mui/material';
import { theme } from '../src/theme';

const preview: Preview = {
  globalTypes: { scheme: { description: '配色', toolbar: { icon: 'contrast', title: '配色', dynamicTitle: true, items: [{ value: 'light', title: 'ライト' }, { value: 'dark', title: 'ダーク' }] } } },
  initialGlobals: { scheme: 'light' },
  parameters: {
    layout: 'fullscreen',
    options: { storySort: { order: ['はじめに', '画面の型'] } },
    viewport: { options: { w320: { name: '320 小さいスマホ', styles: { width: '320px', height: '720px' } }, w375: { name: '375 スマホ', styles: { width: '375px', height: '812px' } }, w768: { name: '768 タブレット', styles: { width: '768px', height: '1024px' } }, w1280: { name: '1280 PC', styles: { width: '1280px', height: '800px' } } } },
  },
  decorators: [(Story, { globals }) => (
    <ThemeProvider theme={theme} defaultMode={globals.scheme} key={globals.scheme} storageManager={null}><CssBaseline /><Story /></ThemeProvider>
  )],
};
export default preview;
