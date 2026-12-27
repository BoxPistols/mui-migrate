// READMEとPRに載せる画像を docs/ に撮る
import { serve, launch, open } from './serve.mjs'; import { mkdir } from 'node:fs/promises';
await mkdir('docs', { recursive: true }); const srv = await serve(), b = await launch(); const page = await b.newPage({ viewport: { width: 1760, height: 1000 } });
for (const id of ['user-list', 'edit-form', 'delete-dialog', 'dashboard']) { await open(page, srv.url, `pattern-${id}--matrix`); await page.screenshot({ path: `docs/${id}.png`, fullPage: true }); await page.locator(`section:has([data-frame="${id}/overflow/pc"])`).screenshot({ path: `docs/${id}-overflow.png` }); }
await open(page, srv.url, 'pattern-dashboard--matrix', 'dark'); await page.locator('section:has([data-frame="dashboard/error/pc"])').screenshot({ path: 'docs/dashboard-error-dark.png' });
await open(page, srv.url, 'guide-surface--surface'); await page.locator('.frame').screenshot({ path: 'docs/guide.png' });
await b.close(); srv.close();
