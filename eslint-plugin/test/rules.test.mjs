// ESLint のルールを RuleTester で確かめる。実行: node --test eslint-plugin/test/
import { test } from "node:test";
import { RuleTester } from "eslint";
import tsParser from "@typescript-eslint/parser";
import plugin from "../index.js";

const tester = new RuleTester({
  languageOptions: { parser: tsParser, parserOptions: { ecmaFeatures: { jsx: true } } },
});

test("no-loop-sx", () => {
  tester.run("no-loop-sx", plugin.rules["no-loop-sx"], {
    valid: [
      "const A = () => <Box sx={{ p: 1 }} />;",
      "const A = () => items.map((i) => <Row key={i} />);",
      "const A = () => items.filter((i) => i).map((i) => <Row key={i} />);",
    ],
    invalid: [
      { code: "const A = () => items.map((i) => <Box key={i} sx={{ p: 1 }} />);", errors: [{ messageId: "loopSx" }] },
      { code: "const A = () => items.flatMap(function (i) { return <Box key={i} sx={{ p: 1 }} />; });", errors: [{ messageId: "loopSx" }] },
    ],
  });
});

test("no-raw-sx-values", () => {
  tester.run("no-raw-sx-values", plugin.rules["no-raw-sx-values"], {
    valid: [
      "const A = () => <Box sx={{ color: 'text.primary', p: 2, mt: 'auto' }} />;",
      "const A = () => <Box sx={{ '&:hover': { bgcolor: 'action.hover' } }} />;",
    ],
    invalid: [
      { code: "const A = () => <Box sx={{ color: '#333' }} />;", errors: [{ messageId: "rawColor" }] },
      { code: "const A = () => <Box sx={{ '&:hover': { bgcolor: 'rgba(0,0,0,.1)' } }} />;", errors: [{ messageId: "rawColor" }] },
      { code: "const A = () => <Box sx={{ mt: '13px' }} />;", errors: [{ messageId: "rawLength" }] },
      { code: "const A = () => <Box sx={[{ mt: '1rem' }, active && { p: 1 }]} />;", errors: [{ messageId: "rawLength" }] },
      { code: "const A = () => <Box sx={(t) => ({ color: '#fff' })} />;", errors: [{ messageId: "rawColor" }] },
    ],
  });
});
