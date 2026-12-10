// Storybookの設定。ストーリーとDocsはscripts/generate.mjsがsrc/generatedに作る。
// サイドバーの順番は、読み込んだ順（ファイル名の先頭の番号が公式のナビの順）になる
import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
  stories: ["../src/pages/introduction.mdx", "../src/generated/pages/*.mdx", "../src/generated/pages/*.stories.tsx", "../src/pages/about.mdx"],
  addons: ["@storybook/addon-docs"],
  framework: { name: "@storybook/react-vite", options: {} },
  // デモのpropsの表は使わない（公式のAPIのページを訳と原文で載せる）。型の解析をしない分、ビルドが速くなる
  typescript: { reactDocgen: false },
  core: { disableTelemetry: true },
  viteFinal: async (viteConfig) => ({
    ...viteConfig,
    // テーマの設定（../modern/recipes.mjs）をこのフォルダの外から読む
    server: { ...viteConfig.server, fs: { ...viteConfig.server?.fs, allow: [".."] } },
    build: { ...viteConfig.build, chunkSizeWarningLimit: 8000 },
  }),
};

export default config;
