// node test/test.js — veri, puanlama, bağlantı ve tarayıcı testleri
const fs = require('fs'), path = require('path'), http = require('http'), assert = require('assert');
const root = path.join(__dirname, '..');
const S = require('../score.js');
const { KATEGORI, urunler: ALL } = require('../src/katalog.js');

assert.strictEqual(new Set(ALL.map(p => p.id)).size, ALL.length, 'tekil kimlik');
assert.strictEqual(new Set(ALL.map(p => p.ad)).size, ALL.length, 'tekil ad');
const { DURUMLAR: DURUM, ALT } = require('../src/urunler.js');
const { KANIT, BIRLESEN } = require('../src/katalog.js');
const kats = new Set(KATEGORI.map(k => k.id));
for (const p of ALL) {
  assert(DURUM.includes(p.durum), p.id + ': durum');
  assert(p.kategoriler.length && p.kategoriler.every(k => kats.has(k)), p.id + ': kategori');
  if (p.durum === 'Satış durumu doğrulanamadı') assert(!p.ozellikler, p.id + ': teyitsiz üründe iddia');
  assert(ALT[p.ana] && (p.ikincil || []).every(a => ALT[a] && a !== p.ana), p.id + ': ana/ikincil kategori');
  assert(p.ad && ['yuksek', 'orta', 'dusuk'].includes(p.guven), p.id + ': güven');
  for (const k of Object.keys(p.ozellikler || {})) assert(KANIT[p.id].ozellik[k] || p.ozellikler[k] === 'yok', p.id + ': kaynak cümlesi yok ' + k);
  if (p.ozellikler) assert(p.kaynaklar && p.sonDogrulama && p.url, p.id + ': kaynak eksik');
  for (const [k, d] of Object.entries(p.ozellikler || {})) assert(S.ETIKET[k] && ['var', 'yok'].includes(d), p.id + ': ' + k);
  assert(!p.fiyat && !p.fiyatKaynagi, p.id + ': eski fiyat alanı yayında olmamalı');
  if (p.ucret) assert(p.ucret.tutar > 0 && p.ucret.kaynak && /^\d{4}-\d\d-\d\d$/.test(p.ucret.tarih) && (p.ucret.para === 'TL') === (p.ucret.ilkYil > 0), p.id + ': fiyat kaynağı/tarihi eksik');
}
for (const [g, l] of Object.entries(S.OLCUT)) assert(l.length >= 30 && new Set(l).size === l.length, g + ': en az 30 özellik ' + l.length);
for (const k of KATEGORI) assert(ALL.some(p => p.kategoriler.includes(k.id)), k.id + ': boş kategori');
const c = { sektor: 'uretim', moduller: ['muhasebe', 'crm', 'uretim'] };
const r = S.oner(ALL, c);
assert.strictEqual(r.length, 3);
r.forEach(x => assert(x.yuzde > 0 && x.yuzde <= 100 && x.urun.kategoriler.includes('erp')));
assert.deepStrictEqual(S.oner(ALL.map((p, i) => ({ ...p, sponsorlu: i % 2 === 0 })), c).map(x => x.urun.id), r.map(x => x.urun.id), 'sponsorluk sıralamayı etkilememeli');
console.log(`✓ veri: ${ALL.length} ürün, ${KATEGORI.length} kategori, puanlama`);

const tara = d => fs.readdirSync(path.join(root, d), { withFileTypes: true }).flatMap(e => e.isDirectory() ? (['.git', 'node_modules', 'src', 'test', 'assets'].includes(e.name) ? [] : tara(path.join(d, e.name))) : e.name.endsWith('.html') ? [path.posix.join(d, e.name)] : []);
const pages = tara('.');
let links = 0;
for (const f of pages) {
  const h = fs.readFileSync(path.join(root, f), 'utf8');
  for (const [, u] of h.matchAll(/(?:href|src|action)="([^"]*)"/g)) {
    if (/^(https?:|data:)/.test(u) || u === require('../src/form.js').url) continue;
    const [target, hash] = u.split(/[?#]/)[0] === '' ? [f, u.split('#')[1]] : [path.posix.join(u.startsWith('/') ? '' : path.posix.dirname(f), u.split(/[?#]/)[0]), u.split('#')[1]];
    const file = path.join(root, target);
    assert(fs.existsSync(file), `${f} -> ${u}`);
    if (hash) assert(fs.readFileSync(file, 'utf8').includes(`id="${hash}"`), `${f} -> #${hash}`);
    links++;
  }
  assert(/<title>.+<\/title>/.test(h) && /name="description"/.test(h) && (h.match(/<h1/g) || []).length === 1, f + ': başlık yapısı');
}
for (const f of pages) assert(!/<a\b[^>]*href="(https?:)?\/\//i.test(fs.readFileSync(path.join(root, f), 'utf8')), f + ': site dışına bağlantı');
for (const f of pages) assert(!/doğrulanmadı|doğrulanamadı|bilinmiyor/i.test(fs.readFileSync(path.join(root, f), 'utf8').replace(/Satış durumu doğrulanamadı/g, '')), f + ': belirsiz alan');
console.log(`✓ ${pages.length} sayfa, ${links} iç bağlantı`);

(async () => {
  const { chromium } = require('playwright');
  const types = { html: 'text/html', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', woff2: 'font/woff2', png: 'image/png' };
  const srv = http.createServer((q, s) => {
    if (q.method === 'POST') { q.resume(); s.writeHead(200, { 'content-type': 'application/json' }); return s.end('{"success":true}'); }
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
    for (const f of pages.filter(f => !BIRLESEN.some(b => b.sayfa === f))) {
      await p.goto(base + f);
      const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      assert(over <= 0, `${f} @${w}: yatay taşma ${over}px`);
    }
    await p.goto(base + 'karsilastir.html?kategori=erp&urunler=mikro-jump,canias,nebim-v3,<x>');
    assert.strictEqual(await p.locator('#tablo thead th').count(), 4);
    const satir = await p.locator('#tablo tbody tr').count();
    assert(satir >= 40, 'satır ' + satir);
    assert(await p.locator('#tablo .ok').count() && await p.locator('#tablo .yok').count());
    await p.check('#fark');
    assert(await p.locator('#tablo tbody tr').count() < satir);
    await p.click('[data-id="abas"]'); await p.click('[data-id="liox"]');
    assert((await p.textContent('#durum')).includes('En fazla 4'));
    await p.selectOption('#kategori', 'crm');
    assert(await p.isHidden('[data-id="abas"]'));
    await p.goto(base + 'karsilastir.html?urunler=pipedrive,hubspot-crm');
    const crm = await p.textContent('#tablo');
    assert(crm.includes('Satış fırsatı takibi') && !crm.includes('Ürün ağacı'), 'CRM ölçütleri');
    assert(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 0, 'karşılaştırma taşması');
    await p.goto(base + 'kesif.html');
    await p.selectOption('[name=sektor]', 'uretim');
    await p.check('[value=muhasebe]');
    await p.click('#kesif button');
    assert.strictEqual(await p.locator('.result').count(), 3);
    for (const b of BIRLESEN) { await p.goto(base + b.sayfa); await p.waitForURL(u => !u.pathname.endsWith(b.sayfa)); }
    await p.goto(base + 'index.html');
    if (w < 860) { await p.click('.menu-btn'); await p.click('.drop-btn'); } else await p.hover('.drop');
    assert.strictEqual(await p.locator('#cozumler a:visible').count(), KATEGORI.length, 'çözümler menüsü');
    await p.click('#cozumler a[href^="crm-programlari/"]');
    await p.waitForURL(/crm-programlari\/index\.html#urunler/);
    await p.goto(base + 'index.html');
    if (w < 860) { await p.click('.menu-btn'); assert(await p.isVisible('#menu a[href="metodoloji.html"]')); }
    await p.fill('.searchbox [name=q]', 'logo'); await p.click('.searchbox button');
    await p.waitForURL(/katalog\.html\?q=logo/);
    const logo = ALL.filter(x => x.uretici === 'Logo Yazılım').length;
    const gorunen = () => p.locator('#liste > article:visible').count();
    assert.strictEqual(await gorunen(), logo, 'arama');
    assert.strictEqual(await p.locator('.filter-toggle').getAttribute('open') !== null, w > 980, w + ' filtre paneli');
    if (w <= 980) await p.click('.filter-toggle > summary');
    await p.click('#filtre button[type=reset]');
    await p.waitForFunction(n => document.querySelectorAll('#liste > article:not([hidden])').length === n, ALL.length);
    await p.selectOption('[name=kategori]', 'd1');
    assert.strictEqual(await gorunen(), ALL.filter(x => x.ana === 'd1' || (x.ikincil || []).includes('d1')).length, 'alt kategori filtresi');
    await p.selectOption('[name=kategori]', 'crm');
    assert.strictEqual(await gorunen(), ALL.filter(x => x.kategoriler.includes('crm')).length, 'kategori filtresi');
    await p.check('[name=deneme]');
    assert.strictEqual(await gorunen(), ALL.filter(x => x.kategoriler.includes('crm') && x.deneme).length, 'deneme filtresi');
    await p.check('[name=sirala][value=ad]', { force: true });
    const adlar = await p.locator('#liste > article:visible h3').allTextContents();
    assert.deepStrictEqual(adlar, [...adlar].sort((a, b) => a.localeCompare(b, 'tr')), 'sıralama');
    if (require('../src/form.js').url) {
      await p.goto(base + 'teklif.html?urun=canias');
      assert.strictEqual(await p.inputValue('[name=urun]'), 'caniasERP');
      await p.fill('[name=ad]', 'Deneme'); await p.fill('[name=telefon]', '5550000000'); await p.fill('[name=email]', 'deneme@example.com');
      await p.check('[name=onay]'); await p.click('#teklif button');
      await p.waitForFunction(() => document.getElementById('teklif-durum').textContent.includes('alındı'));
      await p.goto(base + 'katalog.html?kategori=crm&deneme=1');
    }
    await p.click('#liste > article:visible [data-ekle] >> nth=0'); await p.click('#liste > article:visible [data-ekle] >> nth=1');
    await p.click('#sepet a');
    assert.strictEqual(await p.locator('#tablo thead th').count(), 3, 'sepetten karşılaştırma');
    await p.close();
  }
  assert.deepStrictEqual(errors, []);
  console.log('✓ tarayıcı: 360 / 768 / 1280 px, karşılaştırma, keşif, arama, filtre, sıralama, menü');
  await b.close(); srv.close();
})().catch(e => { console.error(e.message); process.exit(1); });
