// node test/test.js — veri, puanlama, bağlantı ve tarayıcı testleri
const fs = require('fs'), path = require('path'), http = require('http'), assert = require('assert');
const root = path.join(__dirname, '..');
const V = require('../erp-data.js'), S = require('../score.js');
const ALL = S.urunler(V);

assert.strictEqual(new Set(ALL.map(p => p.id)).size, ALL.length, 'tekil kimlik');
for (const p of ALL) {
  if (p.fiyat) assert(p.fiyatKaynagi && p.sonDogrulama, p.id + ': kaynaksız fiyat');
  for (const d of Object.values(p.ozellikler)) assert(['kaynakli', 'yok', 'dogrulanmadi', 'bilinmiyor'].includes(d));
  if (Object.values(p.ozellikler).includes('kaynakli')) assert(p.kaynaklar.length && p.sonDogrulama, p.id + ': kaynak eksik');
}
const c = { sektor: 'uretim', calisan: 60, moduller: ['muhasebe', 'crm'], uretim: true, kurulum: 'bulut', sube: 3, butce: 100000, kullanici: 20 };
const r = S.oner(V, c);
assert.strictEqual(r.length, 3);
r.forEach(x => assert(x.yuzde >= 0 && x.yuzde <= 100));
const sponsorlu = JSON.parse(JSON.stringify(V));
sponsorlu.at(-1).urunler[0].sponsorlu = true;
assert.deepStrictEqual(S.oner(sponsorlu, c).map(x => x.urun.id), r.map(x => x.urun.id), 'sponsorluk sıralamayı etkilememeli');
console.log('✓ veri ve puanlama');

const pages = [...fs.readdirSync(root), ...fs.readdirSync(path.join(root, 'erp')).map(f => 'erp/' + f)].filter(f => f.endsWith('.html'));
let links = 0;
for (const f of pages) {
  const h = fs.readFileSync(path.join(root, f), 'utf8');
  for (const [, u] of h.matchAll(/(?:href|src|action)="([^"]*)"/g)) {
    if (/^(https?:|data:)/.test(u)) continue;
    const [target, hash] = u.split(/[?#]/)[0] === '' ? [f, u.split('#')[1]] : [path.posix.join(u.startsWith('/') ? '' : path.posix.dirname(f), u.split(/[?#]/)[0]), u.split('#')[1]];
    const file = path.join(root, target);
    assert(fs.existsSync(file), `${f} -> ${u}`);
    if (hash) assert(fs.readFileSync(file, 'utf8').includes(`id="${hash}"`), `${f} -> #${hash}`);
    links++;
  }
  assert(/<title>.+<\/title>/.test(h) && /name="description"/.test(h) && (h.match(/<h1/g) || []).length === 1, f + ': başlık yapısı');
}
console.log(`✓ ${pages.length} sayfa, ${links} iç bağlantı`);

(async () => {
  const { chromium } = require('playwright');
  const types = { html: 'text/html', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', woff2: 'font/woff2', png: 'image/png' };
  const srv = http.createServer((q, s) => {
    let f = path.join(root, decodeURIComponent(q.url.split('?')[0]));
    if (f.endsWith('/')) f += 'index.html';
    fs.readFile(f, (e, d) => { s.writeHead(e ? 404 : 200, { 'content-type': types[f.split('.').pop()] || 'text/plain' }); s.end(e ? '' : d); });
  }).listen(0);
  const base = `http://localhost:${srv.address().port}/`;
  const b = await chromium.launch(), errors = [];
  for (const w of [360, 768, 1280]) {
    const p = await b.newPage({ viewport: { width: w, height: 800 } });
    p.on('pageerror', e => errors.push(e.message));
    p.on('console', m => m.type() === 'error' && errors.push(p.url() + ' ' + m.text()));
    for (const f of pages) {
      await p.goto(base + f);
      const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      assert(over <= 0, `${f} @${w}: yatay taşma ${over}px`);
    }
    await p.goto(base + 'karsilastir.html?urunler=mikro-jump,canias,nebim-v3,<x>');
    assert.strictEqual(await p.locator('#tablo thead th').count(), 4);
    assert.strictEqual(await p.locator('#tablo tbody tr').count(), 19);
    await p.check('#fark');
    assert(await p.locator('#tablo tbody tr').count() < 19);
    await p.click('[data-id="dia"]'); await p.click('[data-id="wolvox"]');
    assert((await p.textContent('#durum')).includes('En fazla 4'));
    const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    assert(over <= 0, 'karşılaştırma taşması ' + over);
    await p.goto(base + 'kesif.html');
    await p.selectOption('[name=sektor]', 'uretim');
    await p.fill('[name=calisan]', '80');
    await p.check('[value=muhasebe]');
    await p.click('#kesif button');
    assert.strictEqual(await p.locator('.result').count(), 3);
    await p.goto(base + 'index.html');
    if (w < 860) { await p.click('.menu-btn'); assert(await p.isVisible('#menu a[href="fiyatlar.html"]')); }
    await p.fill('[name=q]', 'logo'); await p.click('.search button');
    assert.strictEqual(await p.locator('[data-search]:visible').count(), 5);
    await p.close();
  }
  assert.deepStrictEqual(errors, []);
  console.log('✓ tarayıcı: 360 / 768 / 1280 px, karşılaştırma, keşif, arama, menü');
  await b.close(); srv.close();
})().catch(e => { console.error(e.message); process.exit(1); });
