// src の部品と packages/core の engine を1つの HTML に組み立てる。使い方: node build.mjs
import fs from "node:fs";
import { FAVICON_SVG, logoSvg } from "../brand/logo.mjs";
const read = (p) => fs.readFileSync(new URL(p, import.meta.url), "utf8");
let html = read("./src/shell.html");
html = html.replace("/*STYLE*/", read("./src/style.css"));
// 1つのHTMLだけで配れるよう、ファビコンもファイルにせずdata URIで埋め込む
html = html.replace("/*FAVICON*/", `data:image/svg+xml,${encodeURIComponent(FAVICON_SVG)}`);
html = html.replace("<!--LOGO-->", logoSvg());
html = html.replace("/*SAMPLE*/", JSON.stringify(read("../engine/test/fixtures/task-list.input.tsx")).replace(/<\//g, "<\\/"));
// 検査の画面と同じ色分けを使う。1つのHTMLに入れるためexportを外して置く
html = html.replace("/*HIGHLIGHT*/", () => read("./src/highlight.mjs").replace(/^export /gm, ""));
html = html.replace("/*ENGINE*/", read("../engine/engine.js"));
// 変換の処理の文言を英語で出すための表と、画面の言語の切り替え
html = html.replace("/*ENGINE_MESSAGES*/", () => read("./src/engine-messages.mjs").replace(/^export /gm, ""));
html = html.replace("/*I18N*/", () => read("./src/i18n.js"));
// AIの指示文は、Netlifyの窓口と同じものを使う
html = html.replace("/*AI_PROMPTS*/", () => read("./src/ai-prompts.mjs").replace(/^export /gm, ""));
html = html.replace("/*UI*/", read("./src/ui.js"));
fs.writeFileSync(new URL("./sx-to-styled-converter.html", import.meta.url), html);
console.log("sx-to-styled-converter.html を作りました");
