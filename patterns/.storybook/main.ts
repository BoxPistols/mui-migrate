import type { StorybookConfig } from '@storybook/react-vite';
const config: StorybookConfig = { stories: ['../src/**/*.stories.tsx'], addons: ['@storybook/addon-docs'], framework: '@storybook/react-vite', core: { disableTelemetry: true },
  // ../sandbox のテーマも、このフォルダのMUIを使う
  viteFinal: (c) => ({ ...c, resolve: { ...c.resolve, dedupe: ['@mui/material', 'react', 'react-dom'] } }) };
export default config;
