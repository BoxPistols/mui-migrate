// ESLint の flat config 用プラグイン。npm には出さず、GitHub Release の tarball か、リポジトリから直接 import して使う。
import noLoopSx from "./rules/no-loop-sx.js";
import noRawSxValues from "./rules/no-raw-sx-values.js";

const plugin = {
  meta: { name: "eslint-plugin-mui-migrate", version: "0.1.0" },
  rules: { "no-loop-sx": noLoopSx, "no-raw-sx-values": noRawSxValues },
  configs: {},
};

plugin.configs.recommended = {
  name: "mui-migrate/recommended",
  plugins: { "mui-migrate": plugin },
  rules: {
    "mui-migrate/no-loop-sx": "error",
    "mui-migrate/no-raw-sx-values": "warn",
  },
};

export default plugin;
