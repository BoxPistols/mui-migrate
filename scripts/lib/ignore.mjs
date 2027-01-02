// 調べる対象から外すフォルダ。入れた依存、組み立てた結果、道具の作業用のフォルダ、テストの入力と出力の見本。
// audit・similar・upgrade-check・変換の対象の一覧がこれを使う（mui-resetの調べるスクリプトは単体で配るので同じ並びを持ち、テストで一致を確かめる）
export const IGNORE_DIRS = new Set(["node_modules", "dist", "build", "out", "coverage", ".next", ".git", ".claude", "storybook-static", ".turbo", ".cache", "__testfixtures__", "__fixtures__", "__mocks__"]);
