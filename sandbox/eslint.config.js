// sandbox 用。リポジトリ内のプラグインを相対パスで読み込む（配布時は Release の tarball を依存に書く）
import tsParser from "@typescript-eslint/parser";
import muiMigrate from "../eslint-plugin/index.js";

export default [
  {
    files: ["src/**/*.{ts,tsx}"],
    languageOptions: { parser: tsParser, parserOptions: { ecmaFeatures: { jsx: true } } },
    ...muiMigrate.configs.recommended,
  },
];
