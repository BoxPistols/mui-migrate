// 「状態の一覧」を、スタイル込みの1枚のHTMLにする（Figmaの html_to_figma へ渡す）
import { serve, launch, open } from './serve.mjs'; import { mkdir, writeFile } from 'node:fs/promises';
await mkdir('figma-html', { recursive: true }); const srv = await serve(), b = await launch(); const page = await b.newPage({ viewport: { width: 1760, height: 1000 } });
for (const id of ['guide-surface--surface', 'pattern-user-list--matrix', 'pattern-edit-form--matrix', 'pattern-delete-dialog--matrix', 'pattern-dashboard--matrix']) {
  await open(page, srv.url, id); await page.screenshot({ path: `figma-html/${id}.png`, fullPage: true });
  const { html, n } = await page.evaluate(() => {
    document.querySelectorAll('textarea').forEach((t) => { if (t.getAttribute('aria-hidden')) t.remove(); else t.textContent = t.value; });
    document.querySelectorAll('.MuiInputLabel-shrink').forEach((l) => { let p = l.parentElement; while (p && /rgba\(0, 0, 0, 0\)|transparent/.test(getComputedStyle(p).backgroundColor)) p = p.parentElement; l.style.background = p ? getComputedStyle(p).backgroundColor : '#fff'; });
    const css = [...document.styleSheets].map((s) => { try { return [...s.cssRules].filter((r) => !r.cssText.startsWith('@font-face')).map((r) => r.cssText).join('\n'); } catch { return ''; } }).join('\n').replace(/<\/style/gi, '');
    const fr = [...document.querySelectorAll('.frame')];
    fr.forEach((f) => f.setAttribute('aria-label', f.dataset.frame));
    const h = document.documentElement;
    return { n: fr.length, html: `<!doctype html><html lang="ja" class="${h.className}"><head><meta charset="utf-8"><style>${css}\nbody{display:flex;flex-direction:column;gap:40px;padding:40px;overflow:visible!important}#storybook-root,.sb-show-main{padding:0}</style></head><body>${fr.map((f) => f.outerHTML).join('\n')}</body></html>` };
  });
  await writeFile(`figma-html/${id}.html`, html); console.log(id, n, Math.round(html.length / 1024) + 'KB');
}
await b.close(); srv.close();
