// Figmaのウェブ画面のページの中で動かし、プラグインを手で実行したのと同じ描き直しをする。
// Figmaは、編集できるファイルを開いた画面に、プラグインと同じAPI（window.figma）を出している。
// 使い方は patterns/CLAUDE.md。最後の値が結果の文になる
await (async () => {
  if (typeof figma === 'undefined') return '失敗: Figmaの編集画面ではありません（読み込みの途中か、ログインしていないか、閲覧だけのファイルです）';
  const res = await fetch(`https://raw.githubusercontent.com/BoxPistols/mui-migrate/figma-mirror/code.js?t=${Date.now()}`);
  if (!res.ok) return `失敗: code.jsを取得できません（HTTP ${res.status}）。ファイルは変えていません`;
  const code = await res.text();
  return new Promise((done) => {
    // figmaの項目は書き換えられないので、包んで closePlugin だけを差し替える
    const wrapped = new Proxy({}, { get: (_, k) => (k === 'closePlugin' ? done : typeof figma[k] === 'function' ? figma[k].bind(figma) : figma[k]) });
    new Function('figma', code)(wrapped);
  });
})();
