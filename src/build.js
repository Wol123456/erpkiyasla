// Sayfa üreticisi:  node src/build.js   (çıktılar depo köküne yazılır, mevcut adresler korunur)
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const S = require('../score.js');
const { ALT, KATEGORI, urunler: ALL, BIRLESEN, KANIT, DURUM_BELIRSIZ, PLATFORM, BAGLANTI, EK } = require('./katalog.js');
const SITE = 'https://erpkiyasla.com/';
const FORM = require('./form.js');
const teklif = (up, p, cls = 'btn btn-primary btn-sm') => FORM.url ? `<a class="${cls}" href="${up}teklif.html${p ? '?urun=' + p.id : ''}">Detay iste</a>` : '';
// Özellik puanı: kaynağı doğrulanmış özellik sayısının tüm ölçütlere oranı. Kalite veya kullanıcı puanı değildir.
// Fiyatı olmayan ürünler: form açıksa bağlantı, kapalıysa düz metin
const sor = (up, p) => FORM.url ? `<a href="${up}teklif.html?urun=${p.id}">Fiyat için sorunuz</a>` : 'Fiyat için sorunuz';
const puan = p => p.ozellikler ? Math.round(100 * Object.values(p.ozellikler).filter(d => d === 'var').length / S.OZ.length) : null;
const { TARIH, DURUMLAR } = require('./urunler.js');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const trDate = d => d.split('-').reverse().join('.');
const KAT = new Map(KATEGORI.map(k => [k.id, k]));
const byId = new Map(ALL.map(p => [p.id, p]));
const icinde = k => ALL.filter(p => p.kategoriler.includes(k));
const URETICILER = [...new Set(ALL.map(p => p.uretici))].sort((a, b) => a.localeCompare(b, 'tr'));
// Katalog sırası: resmi sayfasından özelliği okunan ürünler önce; sonra ada göre. Sponsorluk yoktur.
const bilgi = p => p.ozellikler ? Object.values(p.ozellikler).filter(d => d === 'var').length : 0;
const sirala = list => [...list].sort((a, b) => (a.durum === DURUM_BELIRSIZ) - (b.durum === DURUM_BELIRSIZ) || bilgi(b) - bilgi(a) || a.ad.localeCompare(b.ad, 'tr'));

const I = {
  logo: '<path d="M4 5h16M4 12h10M4 19h16"/><path d="m16 9 4 3-4 3"/>', menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  find: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>', compare: '<path d="M8 4v16M16 4v16M3 8h5M16 16h5"/>', price: '<path d="M4 7h16v11H4z"/><circle cx="12" cy="12.5" r="2.5"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>', calc: '<path d="M6 3h12v18H6zM9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01"/>',
  receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"/>', briefcase: '<path d="M4 8h16v12H4zM9 8V4h6v4M4 13h16"/>',
  boxes: '<path d="M3 13h8v8H3zM13 13h8v8h-8zM8 3h8v8H8z"/>', factory: '<path d="M3 21V9l6 4V9l6 4V4h5v17z"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 4 6"/>',
  badge: '<path d="M4 6h16v14H4zM10 3h4v5h-4z"/><circle cx="9" cy="13" r="2"/><path d="M14 12h3M14 16h3"/>', box: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9"/>',
  chart: '<path d="M4 20h16M7 17v-6M12 17V5M17 17v-9"/>', kanban: '<path d="M4 4h16v16H4zM9 4v10M15 4v6"/>', doc: '<path d="M6 3h9l4 4v14H6zM15 3v4h4M9 13l2 2 4-4"/>',
  store: '<path d="M4 9h16l-1-5H5zM5 9v11h14V9M10 20v-6h4v6"/>', cloud: '<path d="M7 19a5 5 0 1 1 .8-9.9A6 6 0 0 1 19.5 11 4 4 0 0 1 18 19z"/>',
  check: '<path d="M12 3 4 6v6c0 5 4 8 8 9 4-1 8-4 8-9V6zm-3 9 2 2 4-4"/>', link: '<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>'
};
const icon = n => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const NAV = [['katalog.html', 'Katalog'], ['karsilastir.html', 'Karşılaştır'], ['fiyatlar.html', 'Fiyatlar'], ['blog.html', 'Rehberler'], ['metodoloji.html', 'Metodoloji']];

// Dosya içeriği değişince adres de değişir; tarayıcı eski stil/betik kopyasını kullanamaz
const surum = f => f + '?v=' + require('crypto').createHash('sha1').update(fs.readFileSync(path.join(root, f))).digest('hex').slice(0, 8);
function page(file, { title, desc, body, ld = [], scripts = [], noindex, yonlendir, baglan }) {
  const up = file.includes('/') ? '../' : '';
  const base = file === '404.html' ? '/' : up;
  const adres = file.endsWith('/index.html') && file !== 'erp/index.html' ? file.slice(0, -10) : file;
    const url = SITE + (file === 'index.html' ? '' : adres);
  const crumb = file === 'index.html' ? [] : [{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: SITE }, { '@type': 'ListItem', position: 2, name: title.split(' | ')[0], item: url }] }];
  const bag = ([h, t]) => `<a href="${base}${h}"${h === file ? ' aria-current="page"' : ''}>${t}</a>`;
  const cozum = k => `<a href="${base}${k.slug}/index.html#urunler"${file === k.slug + '/index.html' ? ' aria-current="page"' : ''}>${k.ad}</a>`;
  const acilir = `<div class="drop"><button type="button" class="drop-btn" aria-expanded="false" aria-controls="cozumler">Çözümler <span aria-hidden="true">▾</span></button><div class="drop-menu" id="cozumler">${KATEGORI.slice(0, 11).map(cozum).join('')}<hr>${KATEGORI.slice(11).map(cozum).join('')}</div></div>`;
  const nav = bag(NAV[0]) + acilir + NAV.slice(1).map(bag).join('');
  const logo = `<a class="logo" href="${base}index.html">${icon('logo')}<span>ERP<span>Kıyasla</span></span></a>`;
  const html = `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; ${baglan && baglan !== new URL(SITE).origin ? `connect-src 'self' ${baglan}; ` : ''} base-uri 'self'; form-action 'self'">
${yonlendir ? `<meta http-equiv="refresh" content="0; url=${yonlendir}">\n` : ''}<meta name="referrer" content="strict-origin-when-cross-origin">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website"><meta property="og:locale" content="tr_TR"><meta property="og:site_name" content="ERPKıyasla">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${SITE}assets/og.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${base}assets/favicon.svg" type="image/svg+xml">
<link rel="preload" href="${base}assets/fonts/manrope-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${base}${surum('style.css')}">
${[...crumb, ...ld].map(o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`).join('\n')}
</head>
<body>
<a class="skip" href="#icerik">İçeriğe geç</a>
<header class="nav"><div class="wrap">${logo}
<button class="menu-btn" aria-label="Menü" aria-expanded="false" aria-controls="menu">${icon('menu')}</button>
<nav id="menu" aria-label="Ana menü">${nav}<a class="btn-primary" href="${base}kesif.html">ERP Bul</a></nav></div></header>
<main id="icerik">
${body}
</main>
<footer class="footer"><div class="wrap"><div class="cols">
<div>${logo}<p>Türkiye'de işletmeniz için aradığınız ERP, muhasebe, CRM, MRP veya üretim yazılımını tek platformda keşfedin ve karşılaştırın.</p></div>
<div><h2>Kategoriler</h2>${KATEGORI.slice(0, 7).map(k => `<a href="${base}${k.slug}/index.html">${k.ad}</a>`).join('')}</div>
<div><h2>Diğer kategoriler</h2>${KATEGORI.slice(7).map(k => `<a href="${base}${k.slug}/index.html">${k.ad}</a>`).join('')}<a href="${base}bulut-erp/index.html">Bulut ERP</a></div>
<div><h2>Araçlar ve güven</h2><a href="${base}katalog.html">Yazılım kataloğu</a><a href="${base}karsilastir.html">Karşılaştır</a><a href="${base}fiyatlar.html">Fiyatlar</a><a href="${base}kesif.html">ERP Bul</a><a href="${base}erp/index.html">Tüm ERP'ler</a><a href="${base}metodoloji.html">Metodoloji</a><a href="${base}yorumlar.html">Kullanıcı yorumları</a><a href="${base}gizlilik.html">Gizlilik</a><a href="${base}kullanim-sartlari.html">Kullanım şartları</a>${FORM.url ? `<a href="${base}teklif.html">Bize ulaşın</a><a href="${base}yazilim-ekle.html">Yazılım ekle</a>` : ''}</div>
</div><p class="legal">© 2026 erpkiyasla.com · Ürün adları ve markalar sahiplerine aittir. Bilgiler satın alma öncesinde firmadan teyit edilmelidir.</p></div></footer>
${[...scripts, 'app.js'].map(s => `<script src="${base}${surum(s)}" defer></script>`).join('\n')}
</body>
</html>
`;
  fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
  fs.writeFileSync(path.join(root, file), html);
}

const head = (crumb, h1, p, up = '', ek = '') => `<div class="hero page-head"><div class="wrap"><div class="crumbs"><a href="${up}index.html">Ana Sayfa</a> / ${crumb}</div><h1>${h1}</h1><p>${p}</p>${ek}</div></div>`;

// ── Ürün kartı ──
const renk = p => [...p.uretici].reduce((t, c) => t + c.charCodeAt(0), 0) % 6;
// Üretici simgesi: üreticinin kendi sitesinden alınan dosya; yoksa harf simgesi
const LOGO = Object.fromEntries(fs.readdirSync(path.join(root, 'assets/logos')).map(f => [f.split('.')[0], 'assets/logos/' + f]));
const mono = (p, up = '') => LOGO[p.ureticiKimlik] ? `<span class="mono logoimg" aria-hidden="true"><img src="${up}${LOGO[p.ureticiKimlik]}" alt="" width="32" height="32" loading="lazy"></span>` : `<span class="mono m${renk(p)}" aria-hidden="true">${esc(p.uretici.replace(/[^\p{L}\p{N} ]/gu, '').split(' ').slice(0, 2).map(w => w[0]).join('').toLocaleUpperCase('tr'))}</span>`;
const durumRozet = p => `<span class="dot${p.durum === 'Aktif satışta' ? ' acik' : ''}">${p.durum}</span>`;
const ozet = p => p.ozellikler ? Object.keys(p.ozellikler).filter(k => p.ozellikler[k] === 'var').slice(0, 4).map(k => `<span class="tag f">${S.ETIKET[k]}</span>`).join('') : '';
const alan = u => new URL(u).hostname.replace(/^www\./, '');
function kart(p, up = '') {
  const has = Object.keys(p.ozellikler || {}).filter(k => p.ozellikler[k] === 'var');
  const altlar = [p.ana, ...(p.ikincil || [])];
  const d = { ad: p.ad, uretici: p.uretici, search: [p.ad, p.uretici, p.aile, ...altlar.map(a => ALT[a]), ...(p.moduller || [])].join(' ').toLocaleLowerCase('tr'), kategori: [...p.kategoriler, ...altlar].join(' '), sektor: (p.sektorler || []).join(' '), olcek: (p.olcek || []).join(' '), dagitim: (p.dagitim || []).join(' '), platform: (p.platform || []).join(' '), fiyat: p.ucret ? p.ucret.ilkYil ?? '' : '', fiyatgrup: !p.ucret ? 'yok' : p.ucret.ilkYil === undefined ? 'doviz' : p.ucret.ilkYil < 10000 ? 'alt10' : p.ucret.ilkYil <= 20000 ? '10-20' : 'ust20', baglanti: (p.baglanti || []).join(' '), lisans: (p.lisans || []).join(' '), durum: DURUMLAR.indexOf(p.durum), deneme: p.deneme ? 1 : 0, ozellik: has.join(' '), puan: puan(p) ?? -1 };
  return `<article class="card pcard" ${Object.entries(d).map(([k, v]) => `data-${k}="${esc(v)}"`).join(' ')}>
<div class="phead">${mono(p, up)}<div><h3><a href="${up}${p.sayfa}">${esc(p.ad)}</a></h3><small>${esc(p.uretici)}</small></div></div>
<p>${esc(p.aciklama)}</p>
<div class="tags">${altlar.slice(0, 3).map((a, i) => `<span class="tag${i ? '' : ' ana'}">${ALT[a]}</span>`).join('')}</div>
${ozet(p) ? `<div class="tags">${ozet(p)}</div>` : ''}
<div class="meta">${durumRozet(p)}${puan(p) !== null ? `<span class="puan">Özellik puanı <b>${puan(p)}</b>/100</span>` : ''}</div>
${p.ucret ? `<p class="ucret"><b>${p.ucret.net}</b><small>${p.ucret.yil ? `ilk yıl ${p.ucret.yil}` : p.ucret.kdvAd}</small></p>` : `<p class="ucret"><b>${sor(up, p)}</b></p>`}<div class="pfoot"><a class="btn btn-light btn-sm" href="${up}${p.sayfa}">Ürün detayı</a>${p.ozellikler ? `<button type="button" class="btn btn-light btn-sm" data-ekle="${p.id}" aria-pressed="false">Karşılaştırmaya ekle</button>` : ''}${teklif(up, p)}</div></article>`;
}
const sepet = (up = '') => `<div id="sepet" data-hedef="${up}karsilastir.html" hidden><span></span><a class="btn btn-primary btn-sm" href="${up}karsilastir.html">Karşılaştır</a><button type="button" id="sepet-sil">Temizle</button></div>`;
const secenek = (o, bos = 'Tümü') => `<option value="">${bos}</option>` + Object.entries(o).map(([k, v]) => `<option value="${k}">${esc(v)}</option>`).join('');
const nesne = list => Object.fromEntries(list.map(x => [x, x]));
const kategoriSecenekleri = (bos = 'Tümü') => `<option value="">${bos}</option>` + KATEGORI.slice(0, 11).map(k => `<optgroup label="${k.ad}"><option value="${k.id}">${k.ad} (tümü)</option>${k.alt.filter(a => ALL.some(p => p.ana === a || (p.ikincil || []).includes(a))).map(a => `<option value="${a}">${ALT[a]}</option>`).join('')}</optgroup>`).join('') + KATEGORI.slice(11).map(k => `<option value="${k.id}">${k.ad}</option>`).join('');
const MODUL = ['muhasebe', 'finans', 'cari', 'stok', 'depo', 'satinalma', 'crm', 'uretim', 'mrp', 'kalite', 'bordro', 'ik', 'proje', 'pos', 'eticaret', 'efatura', 'raporlama', 'mobil'];
const katalogBolumu = (list, up = '', { kategoriFiltresi = true } = {}) => {
  const sektor = Object.fromEntries(Object.entries(S.SEKTOR).filter(([k]) => list.some(p => (p.sektorler || []).includes(k))));
  return `<div class="wrap catalog" id="urunler"><details class="filter-toggle card" open><summary>Filtreler</summary><form id="filtre" class="filters">
<label>Ara<input type="search" name="q" placeholder="Ürün, firma…"></label>
${kategoriFiltresi ? `<label>Kategori<select name="kategori">${kategoriSecenekleri()}</select></label>` : ''}
<label>Üretici<select name="uretici">${secenek(nesne(URETICILER.filter(u => list.some(p => p.uretici === u))))}</select></label>
<label>Fiyat (ilk yıl)<select name="fiyatgrup">${secenek({ alt10: '10.000 ₺ altı', '10-20': '10.000 – 20.000 ₺', ust20: '20.000 ₺ üstü', doviz: 'Döviz fiyatlı', yok: 'Fiyat için sorunuz' })}</select></label>
<label>Sektör<select name="sektor">${secenek(sektor)}</select></label>
<label>İşletme ölçeği<select name="olcek">${secenek(S.OLCEK)}</select></label>
<label>Çalıştığı yer<select name="platform">${secenek(Object.fromEntries(Object.entries(PLATFORM).filter(([k]) => list.some(p => (p.platform || []).includes(k)))))}</select></label>
<label>Bağlandığı hizmet<select name="baglanti">${secenek(Object.fromEntries(Object.entries(BAGLANTI).filter(([k]) => list.some(p => (p.baglanti || []).includes(k)))))}</select></label>
<label>Bulut desteği<select name="dagitim">${secenek(S.DAGITIM)}</select></label>
<label>Lisans modeli<select name="lisans">${secenek(S.LISANS)}</select></label>
<label>Satış durumu<select name="durum">${secenek(Object.fromEntries(DURUMLAR.map((d, i) => [i, d]).filter(([i]) => list.some(p => p.durum === DURUMLAR[i]))))}</select></label>
<label>Özellik puanı<select name="puan">${secenek({ 25: '25 ve üzeri', 50: '50 ve üzeri', 75: '75 ve üzeri' })}</select></label>
<fieldset><legend>Modüller</legend><label class="check"><input type="checkbox" name="deneme" value="1">Ücretsiz deneme</label>${MODUL.filter(m => list.some(p => (p.ozellikler || {})[m] === 'var')).map(v => `<label class="check"><input type="checkbox" name="ozellik" value="${v}">${S.ETIKET[v]}</label>`).join('')}</fieldset>
<p class="muted" style="font-size:.78rem">Bir filtre, yalnızca o bilgiyi resmi kaynağında gördüğümüz ürünleri gösterir.</p>
<button type="reset" class="btn btn-light btn-sm">Filtreleri temizle</button></form></details>
<div><div class="results-head"><b id="sayi" aria-live="polite">${list.length} ürün</b><div class="sirala" role="radiogroup" aria-label="Sırala"><span>Sırala:</span>${[['onerilen', 'Özellik puanı'], ['ad', 'Ürün adı (A–Z)'], ['uretici', 'Üretici (A–Z)'], ['ucuz', 'İlk yıl: ucuzdan pahalıya'], ['pahali', 'İlk yıl: pahalıdan ucuza']].map(([v, t], i) => `<label><input type="radio" name="sirala" value="${v}" form="filtre"${i ? '' : ' checked'}><span>${t}</span></label>`).join('')}</div></div>
<p class="muted" style="font-size:.8rem;margin:-6px 0 14px">Özellik puanı, ${S.OZ.length} ölçütten kaçının üreticinin sayfasında doğrulandığını gösterir; kalite veya kullanıcı puanı değildir. Özellik listesi yayınlamadığımız ürünlerin puanı yoktur ve sonda listelenir.</p>
<p id="arama-bos" class="note" hidden>Bu filtrelerle eşleşen ürün yok. Filtrelerden birini kaldırın.</p>
<div class="grid" id="liste">${sirala(list).map((p, i) => kart(p, up).replace('data-ad=', `data-sira="${i}" data-ad=`)).join('')}</div></div></div>${sepet(up)}`;
};
const itemList = list => ({ '@context': 'https://schema.org', '@type': 'ItemList', numberOfItems: list.length, itemListElement: sirala(list).map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.ad, url: SITE + p.sayfa })) });

const yazilar = [
  ['art1', 'Rehber', "KOBİ'ler İçin ERP Seçim Rehberi", "KOBİ'ler ERP seçerken nelere bakmalı, nasıl karar vermeli?", '2025-06-01'],
  ['art2', 'Bulut ERP', 'Bulut ERP mi, On-Premise mi? Hangisi Size Uygun?', 'İki kurulum modelinin güçlü ve zayıf yönleri.', '2025-05-01'],
  ['art3', 'İpuçları', 'ERP Seçiminde Yapılan 7 Kritik Hata', 'ERP projelerini zora sokan stratejik hatalar ve önlemleri.', '2025-05-01']
];
const yaziKart = () => yazilar.map(([id, kat, b, o]) => `<a class="card vs reveal" href="blog.html#${id}"><p class="eyebrow">${kat}</p><h3>${b}</h3><p class="muted">${o}</p></a>`).join('');

fs.writeFileSync(path.join(root, 'katalog.js'), `// Üretilen dosya (node src/build.js). Kaynak: src/urunler.js, src/kanit.json ve erp-data.js\nconst KATALOG = ${JSON.stringify({ kategoriler: KATEGORI, ozellikler: S.OZ, platform: PLATFORM, baglanti: BAGLANTI, urunler: ALL })};\n`);

// ── Ana sayfa ──
const one = ['logo-tiger3-ent', 'nebim-v3', 'canias', 'dynamics-bc', 'odoo', 'parasut', 'logo-isbasi', 'pipedrive', 'mikro-jump'].map(id => byId.get(id));
const vitrin = p => `<article class="spot reveal">${mono(p)}<div><h3><a href="${p.sayfa}">${esc(p.ad)}</a></h3><small>${esc(p.uretici)} · ${ALT[p.ana]}</small><p>${esc(p.aciklama)}</p></div><button type="button" class="btn btn-light btn-sm" data-ekle="${p.id}" aria-pressed="false">Karşılaştırmaya ekle</button></article>`;
const vsler = [['erp', 'canias', 'nebim-v3'], ['crm', 'pipedrive', 'hubspot-crm'], ['muhasebe', 'parasut', 'kolaybi']];
const vsKart = ([k, a, b]) => {
  const [x, y] = [byId.get(a), byId.get(b)];
  const ol = S.OLCUT[KAT.get(k).grup].filter(o => x.ozellikler[o] === 'var' || y.ozellikler[o] === 'var').sort((m, n) => (x.ozellikler[m] === y.ozellikler[m]) - (x.ozellikler[n] === y.ozellikler[n])).slice(0, 6);
  return `<a class="card vs reveal" href="karsilastir.html?kategori=${k}&urunler=${a},${b}"><p class="eyebrow">${KAT.get(k).ad}</p><div class="vs-names">${esc(x.ad)} <em>vs</em> ${esc(y.ad)}</div><div class="matrix" aria-hidden="true">${ol.map(o => `<div><span>${S.ETIKET[o]}</span>${[x, y].map(p => p.ozellikler[o] === 'var' ? '<span class="ok">✓</span>' : '<span class="yok">—</span>').join('')}</div>`).join('')}</div><b>Karşılaştırmayı aç →</b></a>`;
};
const sektorler = Object.entries(S.SEKTOR).map(([k, v]) => [k, v, ALL.filter(p => (p.sektorler || []).includes(k))]).filter(x => x[2].length);
const sektorIkon = { uretim: 'factory', perakende: 'store', ticaret: 'box', hizmet: 'briefcase', musavir: 'calc' };

const onizleme = (() => {
  const ps = ['pipedrive', 'hubspot-crm'].map(id => byId.get(id));
  const olcutler = ['satis', 'teklif', 'whatsapp', 'pazarlama', 'destek', 'api'];
  return `<a class="preview" href="karsilastir.html?kategori=crm&urunler=pipedrive,hubspot-crm" aria-label="Örnek karşılaştırma: ${ps.map(p => p.ad).join(' ve ')}">
<div class="pv-top"><span>Örnek karşılaştırma · CRM</span><b>Aç →</b></div>
<div class="pv-row pv-head"><span></span>${ps.map(p => `<span>${mono(p)}<b>${esc(p.ad)}</b></span>`).join('')}</div>
${olcutler.map(o => `<div class="pv-row"><span>${S.ETIKET[o]}</span>${ps.map(p => p.ozellikler[o] === 'var' ? '<span class="yes">✓</span>' : '<span class="no">—</span>').join('')}</div>`).join('')}
<p>✓ resmi sayfada geçiyor · — belirtilmiyor</p></a>`;
})();

page('index.html', {
  title: "ERPKıyasla | ERP, CRM ve muhasebe yazılımı karşılaştırma",
  desc: "Türkiye'de işletmeniz için aradığınız ERP, muhasebe, CRM, MRP veya üretim yazılımını tek platformda keşfedin ve karşılaştırın.",
  ld: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'ERPKıyasla', url: SITE, inLanguage: 'tr', potentialAction: { '@type': 'SearchAction', target: SITE + 'katalog.html?q={q}', 'query-input': 'required name=q' } }, { '@context': 'https://schema.org', '@type': 'Organization', name: 'ERPKıyasla', url: SITE, logo: SITE + 'assets/og.png' }],
  body: `<div class="hero"><div class="wrap hero-grid"><div><p class="eyebrow">İşletme yazılımı keşif platformu</p><h1>Doğru yazılımı bulun, <em>yan yana</em> karşılaştırın</h1>
<p>Türkiye'de işletmeniz için aradığınız ERP, muhasebe, CRM, MRP veya üretim yazılımını tek platformda keşfedin ve karşılaştırın.</p>
<div class="actions"><a class="btn btn-primary" href="katalog.html">${icon('find')}Kataloğu keşfet</a><a class="btn btn-ghost" href="kesif.html">${icon('check')}Bana uygun ERP'yi bul</a></div>
<div class="facts"><div><b>${ALL.length}</b><span>yazılım ürünü</span></div><div><b>${URETICILER.length}</b><span>üretici</span></div><div><b>${KATEGORI.length}</b><span>kategori</span></div></div></div>
${onizleme}</div></div>
<div class="wrap"><div class="searchbox"><form action="katalog.html" role="search"><input name="q" type="search" aria-label="Yazılım ara" placeholder="Ürün veya firma adı: Logo, Odoo, Paraşüt…"><select name="kategori" aria-label="Kategori">${kategoriSecenekleri('Tüm kategoriler')}</select><select name="olcek" aria-label="İşletme ölçeği">${secenek(S.OLCEK, 'Her ölçek')}</select><button class="btn btn-primary">${icon('find')}Ara</button></form>
<div class="quick">Hızlı bakış:${[['erp', 'ERP'], ['on-muhasebe', 'Ön muhasebe'], ['crm', 'CRM'], ['mrp', 'MRP']].map(([k, t]) => `<a class="chip" href="katalog.html?kategori=${k}">${t}</a>`).join('')}</div></div></div>
<section><div class="wrap"><div class="head"><div><p class="eyebrow">Kategoriler</p><h2>İhtiyacınızdan başlayın</h2><p>Bir ürün birden fazla kategoride yer alabilir.</p></div><a href="katalog.html">Tüm katalog →</a></div>
<div class="cats-main">${['erp', 'muhasebe', 'crm', 'uretim'].map(id => KAT.get(id)).map((k, i) => `<a class="tile t${i} reveal" href="${k.slug}/index.html"><span class="badge-ic">${icon(k.simge)}</span><h3>${k.ad}</h3><small>${k.tanim}</small><b>${icinde(k.id).length} ürün →</b></a>`).join('')}</div>
<div class="cats">${KATEGORI.filter(k => !['erp', 'muhasebe', 'crm', 'uretim'].includes(k.id)).map(k => `<a class="cat reveal" href="${k.slug}/index.html"><span class="badge-ic">${icon(k.simge)}</span><h3>${k.ad}</h3><span class="n">${icinde(k.id).length}</span></a>`).join('')}</div></div></section>
<section class="white"><div class="wrap"><div class="head"><div><p class="eyebrow">Öne çıkanlar</p><h2>Öne çıkan yazılımlar</h2><p>Editör seçkisidir; popülerlik ölçümü veya ücretli yerleşim değildir.</p></div></div><div class="spots">${one.map(vitrin).join('')}</div></div></section>
<section><div class="wrap"><div class="head"><div><p class="eyebrow">Karşılaştırmalar</p><h2>Öne çıkan eşleşmeler</h2><p>✓ üreticinin resmi sayfasında geçiyor, — belirtilmiyor.</p></div><a href="karsilastir.html">Kendi karşılaştırmanı yap →</a></div><div class="split">${vsler.map(vsKart).join('')}</div></div></section>
<section class="white"><div class="wrap"><div class="head"><div><p class="eyebrow">Sektöre göre</p><h2>Sektörünüze yönelik çözümler</h2><p>Üreticinin o sektörü açıkça hedeflediği ürünler.</p></div></div><div class="sectors">${sektorler.map(([k, v, l]) => `<a class="sector reveal" href="katalog.html?sektor=${k}"><span class="badge-ic">${icon(sektorIkon[k])}</span><div><h3>${v}</h3><p>${sirala(l).slice(0, 2).map(p => esc(p.ad)).join(' · ')}</p></div><b>${l.length}</b></a>`).join('')}</div></div></section>
<section class="dark"><div class="wrap"><div class="head"><div><p class="eyebrow">Akıllı ERP bulucu</p><h2>Üç adımda kısa liste</h2><p>Sektörünüzü ve ihtiyaçlarınızı seçin; eşleşme oranının nasıl hesaplandığını görün.</p></div><a class="btn btn-primary" href="kesif.html">Bulucuyu başlat</a></div><div class="steps">${[['briefcase', 'Sektörünüz', 'Üretim, perakende, ticaret ve diğerleri.'], ['check', 'İhtiyaçlarınız', 'Muhasebe, stok, üretim, CRM gibi modülleri işaretleyin.'], ['compare', 'Kısa liste', 'En yakın üç ürünü tek tıkla karşılaştırın.']].map(([i, b, t]) => `<div class="reveal"><span class="badge-ic">${icon(i)}</span><h3>${b}</h3><p>${t}</p></div>`).join('')}</div></div></section>
<section class="white"><div class="wrap"><div class="head"><div><p class="eyebrow">Uzman değerlendirmeleri</p><h2>Satın almadan önce okuyun</h2><p>Ürün puanlamıyoruz; doğru soruları sormanız için seçim rehberleri yazıyoruz.</p></div><a href="blog.html">Tüm rehberler →</a></div><div class="split">${yaziKart()}</div></div></section>
<section class="dark"><div class="wrap"><div class="head"><div><p class="eyebrow">Güven ve metodoloji</p><h2>Bilgiyi nasıl topluyoruz?</h2></div><a class="btn btn-ghost" href="metodoloji.html">Metodolojiyi okuyun</a></div><div class="steps">${[['link', 'Resmi kaynak', 'Özellikler üreticinin kendi sayfasından okunur; dayanak cümlesi ürün sayfasında gösterilir.'], ['check', 'Uydurma yok', 'Kaynağı olmayan puan, yorum veya istatistik yayınlamıyoruz.'], ['compare', 'Sıralama satılmaz', 'Sponsorlu yerleşim yoktur. İleride olursa etiketlenir ve sıralamayı etkilemez.']].map(([i, b, t]) => `<div><span class="badge-ic">${icon(i)}</span><h3>${b}</h3><p>${t}</p></div>`).join('')}</div></div></section>${sepet()}`
});

page('katalog.html', {
  title: 'Yazılım Kataloğu: ERP, Muhasebe, CRM, MRP | ERPKıyasla', desc: `${ALL.length} işletme yazılımını kategori, üretici, sektör, ölçek ve kurulum modeline göre arayın, filtreleyin ve karşılaştırın.`,
  ld: [itemList(ALL)],
  body: head('Katalog', 'Yazılım kataloğu', `${URETICILER.length} üreticiden ${ALL.length} ürün. Arayın, filtreleyin, en fazla 4 ürünü karşılaştırmaya ekleyin.`) + katalogBolumu(ALL)
});

// ── Kategori sayfaları ──
const kategoriSayfasi = (slug, baslik, tanim, list, k) => page(`${slug}/index.html`, {
  title: `${baslik} (${list.length} ürün) | ERPKıyasla`, desc: tanim, ld: [itemList(list)],
  body: head(`<a href="../katalog.html">Katalog</a> / ${baslik}`, baslik, tanim, '../', `<div class="actions"><a class="btn btn-primary" href="../karsilastir.html?kategori=${k}">${icon('compare')}Bu kategoride karşılaştır</a></div>`)
    + katalogBolumu(list, '../', { kategoriFiltresi: false })
    + `<section class="white"><div class="wrap prose"><h2>Karşılaştırırken neye bakılır?</h2><p>${baslik} değerlendirirken şu ölçütleri kullanıyoruz: ${S.OLCUT[KAT.get(k).grup].map(o => S.ETIKET[o].toLocaleLowerCase('tr')).join(', ')}.</p><h2>İlgili kategoriler</h2><div class="chips">${KATEGORI.filter(x => x.id !== k && list.some(p => p.kategoriler.includes(x.id))).slice(0, 6).map(x => `<a class="chip" href="../${x.slug}/index.html">${x.ad}</a>`).join('')}</div></div></section>`
});
const BASLIK = { sektorel: 'Sektörel yazılımlar', erp: 'ERP programları', muhasebe: 'Muhasebe programları', 'on-muhasebe': 'Ön muhasebe programları', ticari: 'Ticari programlar', mrp: 'MRP programları', uretim: 'Üretim yönetimi yazılımları', crm: 'CRM programları', ik: 'İK ve bordro programları', stok: 'Stok takip programları', bi: 'İş zekâsı ve raporlama yazılımları', proje: 'Proje yönetimi yazılımları', edonusum: 'e-Dönüşüm ve e-Belge programları', perakende: 'Perakende ve POS programları', bulut: 'Bulut işletme yazılımları' };
for (const k of KATEGORI) kategoriSayfasi(k.slug, BASLIK[k.id], k.tanim, icinde(k.id), k.id);
const bulutErp = icinde('erp').filter(p => (p.dagitim || []).includes('bulut') || p.kategoriler.includes('bulut'));
kategoriSayfasi('bulut-erp', 'Bulut ERP programları', 'Tarayıcı üzerinden, sunucu kurmadan kullanılabilen ERP yazılımları.', bulutErp, 'erp');

page('erp/index.html', {
  title: 'Tüm ERP Yazılımları | ERPKıyasla', desc: "Türkiye'de kullanılan ERP yazılımlarını ad, üretici ve sektöre göre arayın.",
  body: head("ERP'ler", 'ERP yazılımları', 'Ürün veya firma adıyla arayın, ölçeğe ve kurulum modeline göre süzün.', '../') + katalogBolumu(icinde('erp'), '../', { kategoriFiltresi: false })
});

// ── Ürün sayfaları ──
const KAYNAK_TIPI = { 'urun-sayfasi': 'Resmî ürün sayfası', 'karsilastirma-tablosu': 'Resmî karşılaştırma tablosu', 'arama-ozeti': 'Resmî siteden arama özeti' };
const GUVEN = { yuksek: 'Yüksek', orta: 'Orta', dusuk: 'Düşük' };
for (const p of ALL) {
  const up = '../', ana = KAT.get(p.kategoriler[0]);
  const benzer = sirala(ALL.filter(x => x.id !== p.id && x.kategoriler.includes(ana.id) && x.ozellikler)).sort((a, b) => (b.uretici !== p.uretici) - (a.uretici !== p.uretici)).slice(0, 3);
  const satir = (t, v) => v ? `<dt>${t}</dt><dd>${v}</dd>` : '';
  const olcut = p.ozellikler ? S.OLCUT[ana.grup] : [];
  const kanit = (KANIT[p.id] || {}).ozellik || {};
  const olanak = p.ozellikler ? Object.entries(S.GRUP).map(([g, ad]) => {
    const l = S.OZ.filter(o => o[2] === g && olcut.includes(o[0]));
    return l.length ? `<div class="fgrup"><h3>${ad}</h3><ul>${l.map(([k, t]) => p.ozellikler[k] === 'var' ? `<li class="on" title="${esc(kanit[k] || '')}"><span class="ok">✓</span>${t}</li>` : `<li><span class="yok">—</span>${t}</li>`).join('')}</ul></div>` : '';
  }).join('') : '';
  page(p.sayfa, {
    title: `${p.ad}: özellikleri | ERPKıyasla`, desc: `${p.ad} (${p.uretici}): ${p.aciklama}`,
    ld: [{ '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: p.ad, description: p.aciklama, applicationCategory: 'BusinessApplication', publisher: { '@type': 'Organization', name: p.uretici } }],
    body: head(`<a href="${up}${ana.slug}/index.html">${ana.ad}</a> / ${esc(p.ad)}`, esc(p.ad), `${esc(p.uretici)} · ${esc(p.aciklama)}`, up,
      `<div class="actions">${p.ozellikler ? `<button type="button" class="btn btn-primary" data-ekle="${p.id}" aria-pressed="false">Karşılaştırmaya ekle</button>` : ''}${p.ozellikler && benzer[0] ? `<a class="btn btn-ghost" href="${up}karsilastir.html?kategori=${ana.id}&urunler=${p.id},${benzer[0].id}">${esc(benzer[0].ad)} ile karşılaştır</a>` : ''}${teklif(up, p, 'btn btn-ghost')}</div>`)
      + `<section><div class="wrap">${p.not ? `<p class="note" style="margin-bottom:22px">${esc(p.not)}</p>` : ''}<div class="detail"><div class="rows">
${olanak ? `<div class="card"><h2>Özellikler <small class="muted">${olcut.filter(k => p.ozellikler[k] === 'var').length} / ${olcut.length}</small></h2><div class="fgrid">${olanak}</div><p class="muted" style="margin-top:14px;font-size:.83rem">✓ resmi sayfada geçiyor · — incelenen sayfada belirtilmiyor. Bir modül her pakete dahil olmayabilir.</p>
<details class="kanit"><summary>Her ✓ işaretinin kaynak cümlesi</summary><dl>${olcut.filter(k => p.ozellikler[k] === 'var').map(k => `<dt>${S.ETIKET[k]}</dt><dd>“${esc(kanit[k] || '')}”</dd>`).join('')}</dl></details></div>` : `<div class="card"><h2>Özellikler</h2><p class="muted">Bu ürün için özellik listesi, resmî sayfası okunup cümle cümle kontrol edilmeden yayınlanmaz. Güncel özellikleri üreticiden öğrenin.</p></div>`}
${p.ucret ? `<div class="card"><h2>Fiyat</h2><p class="eyebrow">${esc(p.ucret.paket)}</p><p class="ucret buyuk"><b>${p.ucret.net}</b>${p.ucret.yil ? `<small>İlk yıl: ${p.ucret.yil}</small>` : `<small>${p.ucret.kdvAd}; döviz tutarı TL'ye çevrilmez</small>`}</p>${p.ucret.ek ? `<p>${esc(p.ucret.ek)}</p>` : ''}<p class="muted" style="font-size:.83rem">Kaynak: ${p.ucret.kaynak} · ${trDate(p.ucret.tarih)}. Fiyat değişebilir; satın almadan önce üreticiden doğrulayın.</p></div>` : `<div class="card"><h2>Fiyat</h2><p class="ucret buyuk"><b>${sor(up, p)}</b></p></div>`}
${p.platform || p.baglanti ? `<div class="card"><h2>Çalıştığı yer ve bağlantılar</h2><div class="chips">${[...(p.platform || []).map(k => PLATFORM[k]), ...(p.baglanti || []).map(k => BAGLANTI[k])].map(t => `<span class="tag">${t}</span>`).join('')}</div><details class="kanit"><summary>Kaynak cümleleri</summary><dl>${[...(p.platform || []).map(k => [PLATFORM[k], EK[p.id].platform[k]]), ...(p.baglanti || []).map(k => [BAGLANTI[k], EK[p.id].baglanti[k]])].map(([t, c]) => `<dt>${t}</dt><dd>“… ${esc(c)} …”</dd>`).join('')}</dl></details></div>` : ''}
${p.moduller ? `<div class="card"><h2>Üreticinin saydığı modüller</h2><div class="chips">${p.moduller.map(m => `<span class="tag">${esc(m)}</span>`).join('')}</div></div>` : ''}
${p.kaynaklar ? `<div class="card"><h2>Bilginin kaynağı</h2><p class="muted">Üreticinin sitesi: ${[...new Set(p.kaynaklar.map(k => esc(alan(k.url))))].join(', ')}</p></div>` : ''}</div>
<aside class="card"><h2>Ürün bilgileri</h2><dl class="spec">${satir('Üretici', esc(p.uretici))}${satir('Özellik puanı', puan(p) !== null && puan(p) + ' / 100')}${satir('Ürün ailesi', esc(p.aile))}${satir('Ana kategori', `<a href="${up}${ana.slug}/index.html">${ALT[p.ana]}</a>`)}${satir('Diğer kategoriler', p.ikincil && p.ikincil.map(a => ALT[a]).join(', '))}${satir('Hedef ölçek', p.olcek && p.olcek.map(o => S.OLCEK[o]).join(', '))}${satir('Sektörler', p.sektorler && p.sektorler.map(s => S.SEKTOR[s]).join(', '))}${satir('Kurulum', p.dagitim && p.dagitim.map(d => S.DAGITIM[d]).join(', '))}${satir('Çalıştığı yer', p.platform && p.platform.map(k => PLATFORM[k]).join(', '))}${satir('Bağlandığı hizmetler', p.baglanti && p.baglanti.map(k => BAGLANTI[k]).join(', '))}${satir('Lisans', p.lisansNot ? esc(p.lisansNot) : p.lisans && p.lisans.map(l => S.LISANS[l]).join(', '))}${satir('Ücretsiz deneme', p.deneme && (p.deneme === 'var' ? 'Var' : p.deneme))}${satir('Satış durumu', durumRozet(p))}${satir('Son doğrulama', p.sonDogrulama && trDate(p.sonDogrulama))}${satir('Bilginin dayanağı', KAYNAK_TIPI[p.kaynakTipi])}${satir('Veri güveni', GUVEN[p.guven])}</dl></aside></div>
${benzer.length ? `<h2 style="margin:40px 0 16px">Benzer ürünler</h2><div class="grid">${benzer.map(x => kart(x, up)).join('')}</div>` : ''}</div></section>${sepet(up)}`
  });
}

page('karsilastir.html', {
  title: 'Yazılım Karşılaştırma: ERP, CRM, Muhasebe, MRP | ERPKıyasla', desc: '2, 3 veya 4 yazılımı kendi kategorisinin ölçütleriyle yan yana karşılaştırın; bağlantı paylaşın veya yazdırın.',
  scripts: ['katalog.js', 'score.js', 'compare.js'],
  body: head('Karşılaştır', 'Yazılım karşılaştırma', 'Kategori seçin, 2–4 ürün işaretleyin; 30’dan fazla özellikte farkları görün.') + `<section><div class="wrap"><div class="picker card"><div class="toolbar" style="margin-top:0"><label for="kategori">Kategori</label><select id="kategori">${KATEGORI.map(k => `<option value="${k.id}">${k.ad}</option>`).join('')}</select></div><div class="chips">${ALL.filter(p => p.ozellikler).sort((a, b) => a.ad.localeCompare(b.ad, 'tr')).map(p => `<button type="button" class="chip" data-id="${p.id}" data-kats="${p.kategoriler.join(' ')}" aria-pressed="false">${esc(p.ad)}</button>`).join('')}</div></div>
<div class="toolbar"><strong id="sayac">0 / 4 seçildi</strong><label><input type="checkbox" id="fark"> Yalnızca farklar</label><button class="btn btn-light btn-sm" id="paylas" type="button">Bağlantıyı kopyala</button><button class="btn btn-light btn-sm" id="yazdir" type="button">Yazdır / PDF</button><span id="durum" role="status" class="muted"></span></div>
<p id="bos" class="note">Karşılaştırma için en az 2 ürün seçin.</p><div id="sonuc" hidden><div id="fark-ozet" class="grid fark-ozet"></div><div class="table-wrap"><table id="tablo"${FORM.url ? ' data-teklif="teklif.html"' : ''}></table></div><p class="muted" style="margin-top:12px;font-size:.85rem">✓ üreticinin resmi sayfasında geçiyor · — incelenen sayfada belirtilmiyor (ürünün sunmadığı kesin değildir). Kaynak: erpkiyasla.com</p></div></div></section>`
});

if (FORM.url) page('teklif.html', {
  title: 'Detay ve teklif talebi | ERPKıyasla', desc: 'İlgilendiğiniz yazılım için detay isteyin; size dönüş yapalım.', scripts: ['teklif.js'], baglan: new URL(FORM.url, SITE).origin,
  body: head('Detay iste', 'Detay ve teklif talebi', 'İlgilendiğiniz yazılımı seçin, size dönüş yapalım.') + `<section><div class="wrap"><form id="teklif" class="card form teklif" action="${esc(FORM.url)}" method="post">
${FORM.anahtar ? `<input type="hidden" name="access_key" value="${esc(FORM.anahtar)}">` : ''}
<label>Ürün<select name="urun"><option value="Henüz karar vermedim">Henüz karar vermedim</option>${[...ALL].sort((a, b) => a.ad.localeCompare(b.ad, 'tr')).map(p => `<option data-id="${p.id}">${esc(p.ad)}</option>`).join('')}</select></label>
<label>Ad soyad<input name="ad" autocomplete="name" required maxlength="100"></label>
<label>Firma<input name="firma" autocomplete="organization" maxlength="120"></label>
<label>Telefon<input name="telefon" type="tel" autocomplete="tel" required maxlength="30"></label>
<label>E-posta (isteğe bağlı)<input name="email" type="email" autocomplete="email" maxlength="120"></label>
<label>Şehir<input name="sehir" maxlength="60"></label>
<label>İşletme türü<select name="isletme_turu">${secenek(nesne(['Üretim', 'Perakende ve mağaza', 'Toptan ve dağıtım', 'Muhasebeci ve mali müşavir', 'Restoran ve kafe', 'Otel ve konaklama', 'E-ticaret', 'Hizmet', 'Diğer']), 'Seçin')}</select></label>
<label>Kaç kişi kullanacak?<select name="kullanici_sayisi">${secenek(nesne(['1 kişi', '2–5 kişi', '6–20 kişi', '21–50 kişi', '50 kişiden fazla']), 'Seçin')}</select></label>
<label>Kaç şubeniz var?<select name="sube_sayisi">${secenek(nesne(['1 şube', '2–5 şube', '6 ve üzeri']), 'Seçin')}</select></label>
<label>Notunuz<textarea name="mesaj" rows="4" maxlength="1500"></textarea></label>
<input name="botcheck" class="bot" tabindex="-1" autocomplete="off" aria-hidden="true">
<label class="check"><input type="checkbox" name="onay" value="evet" required><span>Bilgilerimin talebime dönüş yapılması için işlenmesini kabul ediyorum (<a href="gizlilik.html">Gizlilik</a>).</span></label>
<button class="btn btn-primary">Gönder</button></form><p id="teklif-durum" role="status" class="note" style="margin-top:18px"></p></div></section>`
});
else fs.rmSync(path.join(root, 'teklif.html'), { force: true });

if (FORM.url) page('yazilim-ekle.html', {
  title: 'Yazılımınızı ekleyin | ERPKıyasla', desc: 'Yazılımınızı kataloğa ücretsiz eklemek için bilgilerinizi gönderin.', scripts: ['teklif.js'], baglan: new URL(FORM.url, SITE).origin,
  body: head('Yazılım ekle', 'Yazılımınızı ücretsiz ekleyin', 'Bilgileri resmî sitenizle karşılaştırıp yayınlarız. Listelenmek ücretsizdir ve sıralamayı etkilemez.') + `<section><div class="wrap"><form id="teklif" class="card form teklif" action="${esc(FORM.url)}" method="post">
${FORM.anahtar ? `<input type="hidden" name="access_key" value="${esc(FORM.anahtar)}">` : ''}<input type="hidden" name="konu" value="Yazılım ekleme">
<label>Yazılımın adı<input name="yazilim" required maxlength="100"></label>
<label>Firma ünvanı<input name="firma" autocomplete="organization" required maxlength="160"></label>
<label>Web sitesi<input name="web_adresi" maxlength="160" required></label>
<label>Adınız soyadınız<input name="ad" autocomplete="name" required maxlength="100"></label>
<label>İş e-postanız<input name="email" type="email" autocomplete="email" required maxlength="120"></label>
<label>Paketler, özellikler, çalıştığı yerler<textarea name="mesaj" rows="6" maxlength="3000" required></textarea></label>
<input name="botcheck" class="bot" tabindex="-1" autocomplete="off" aria-hidden="true">
<label class="check"><input type="checkbox" name="onay" value="evet" required><span>Bilgilerimin başvuruma dönüş yapılması için işlenmesini kabul ediyorum (<a href="gizlilik.html">Gizlilik</a>).</span></label>
<button class="btn btn-primary">Gönder</button></form><p id="teklif-durum" role="status" class="note" style="margin-top:18px"></p></div></section>`
});
else fs.rmSync(path.join(root, 'yazilim-ekle.html'), { force: true });

const sektorSec = `<select name="sektor" aria-label="Sektör">${secenek(S.SEKTOR, 'Seçin')}</select>`;
page('kesif.html', {
  title: 'ERP Bul | ERPKıyasla', desc: 'Sektörünüze ve ihtiyaçlarınıza göre en uygun ERP önerilerini açıklamalı eşleşme oranıyla görün.',
  scripts: ['katalog.js', 'score.js', 'finder.js'],
  body: head('ERP Bul', 'İşletmenize uygun ERP', 'Yanıtlarınız tarayıcınızda işlenir; hiçbir yere gönderilmez veya kaydedilmez.') + `<section><div class="wrap"><form id="kesif" class="card form"><fieldset><legend>Sektör</legend>${sektorSec}</fieldset>
<fieldset><legend>İhtiyaç duyduklarınız</legend><div class="checks">${S.OLCUT.erp.filter(k => S.adaylar(ALL).filter(p => p.ozellikler[k] === 'var').length >= 2).map(k => `<label><input type="checkbox" name="modul" value="${k}">${S.ETIKET[k]}</label>`).join('')}</div></fieldset>
<div><button class="btn btn-primary">ERP öner</button></div></form><div id="oneriler"${FORM.url ? ' data-teklif="teklif.html"' : ''} aria-live="polite" style="margin-top:36px"></div></div></section>`
});

const fiyatli = ALL.filter(p => p.ucret).sort((a, b) => (a.ucret.ilkYil ?? Infinity) - (b.ucret.ilkYil ?? Infinity) || a.ad.localeCompare(b.ad, 'tr'));
page('fiyatlar.html', {
  title: 'Yazılım fiyatları: ERP, ön muhasebe, CRM | ERPKıyasla', desc: 'Üreticilerin kendi sitelerinde yayınladığı yazılım fiyatları; KDV durumu, ilk yıl tutarı ve kontrol tarihiyle.',
  body: head('Fiyatlar', 'Yazılım fiyatları', `Yalnızca üreticinin kendi sitesinde yayınladığı fiyatlar: ${fiyatli.length} ürün; diğerleri için sorunuz. Paketler farklı kapsamdadır; tutarları kapsamıyla birlikte değerlendirin.`)
    + `<section><div class="wrap"><div class="table-wrap fiyat-tablo"><table><thead><tr><th>Ürün</th><th>Paket</th><th>Yazılan fiyat</th><th>İlk yıl</th><th>Kontrol</th></tr></thead><tbody>${fiyatli.map(p => `<tr><th scope="row"><a href="${p.sayfa}">${esc(p.ad)}</a></th><td data-ad="Paket">${esc(p.ucret.paket)}</td><td data-ad="Fiyat">${p.ucret.net}${p.ucret.kdv === 'haric' ? '' : `<br><small>${p.ucret.kdvAd}</small>`}</td><td data-ad="İlk yıl">${p.ucret.yil || '—'}</td><td data-ad="Kontrol">${trDate(p.ucret.tarih)}<br><small>${p.ucret.kaynak}</small></td></tr>`).join('')}${ALL.filter(p => !p.ucret).sort((a, b) => a.ad.localeCompare(b.ad, 'tr')).map(p => `<tr><th scope="row"><a href="${p.sayfa}">${esc(p.ad)}</a></th><td data-ad="Paket">—</td><td data-ad="Fiyat">${sor('', p)}</td><td data-ad="İlk yıl">—</td><td data-ad="Kontrol">—</td></tr>`).join('')}</tbody></table></div><p class="muted" style="margin-top:14px;font-size:.85rem">İlk yıl tutarı: aylık pakette aylık × 12; “+ KDV” yazan fiyata %20 eklenir. Döviz fiyatları TL'ye çevrilmez. </p></div></section>`
});

page('blog.html', {
  title: 'ERP Rehberleri | ERPKıyasla', desc: 'ERP seçimi, bulut ve yerinde kurulum, sık yapılan hatalar üzerine rehberler.',
  ld: yazilar.map(([id, , b, o, d]) => ({ '@context': 'https://schema.org', '@type': 'Article', headline: b, description: o, datePublished: d, dateModified: TARIH, url: SITE + 'blog.html#' + id, author: { '@type': 'Organization', name: 'ERPKıyasla' } })),
  body: head('Rehberler', 'Uzman rehberleri', 'Satın alma öncesi bilmeniz gerekenler.') + `<section><div class="wrap"><div class="split">${yaziKart()}</div></div></section>` + yazilar.map(([id, kat, b]) => `<section class="white" id="${id}"><article class="wrap prose"><p class="eyebrow">${kat}</p><h2>${b}</h2>${fs.readFileSync(path.join(__dirname, 'blog', id + '.html'), 'utf8')}<p><a href="kesif.html">İşletmenize uygun ERP'yi bulun →</a></p></article></section>`).join('')
});

const metin = (file, crumb, h1, p, inner, extra = {}) => page(file, { title: `${h1} | ERPKıyasla`, desc: p, body: head(crumb, h1, p) + `<section><div class="wrap prose">${inner}</div></section>`, ...extra });
metin('metodoloji.html', 'Metodoloji', 'Değerlendirme metodolojisi', 'Hangi bilgiyi yayınladığımız ve eşleşme oranını nasıl hesapladığımız.',
  `<h2>Hangi bilgiyi yayınlıyoruz?</h2><p>Özellikleri üreticinin resmi sayfasından okuyoruz. ✓ işareti o özelliğin sayfada geçtiğini, — işareti incelediğimiz sayfada belirtilmediğini gösterir; — ürünün o özelliği kesin olarak sunmadığı anlamına gelmez. Bayi veya üçüncü taraf bilgisini resmi bilgi gibi göstermiyoruz. Bir özellik bir üründe listelenmiyorsa, o konuda bir şey iddia etmiyoruz.</p>
<h2>Satış durumu</h2><ul><li><b>Aktif satışta:</b> Üreticinin resmî sitesinde güncel ürün sunumu, demo, teklif veya satın alma yönlendirmesi var.</li><li><b>Aktif ürün, satış kanalı doğrulanmalı:</b> Ürün resmî sitede yer alıyor, ancak Türkiye satış kanalını veya güncel satış yönlendirmesini göremedik.</li><li><b>Satış durumu doğrulanamadı:</b> Resmî kaynaktan teyit edemedik. Bu ürünler için özellik yayınlamıyoruz.</li><li><b>Satıştan kaldırılmış / Desteği sona ermiş:</b> Yalnızca üretici açıkça duyurduysa kullanılır.</li></ul>
<h2>Kaynak ve güven</h2><p><b>Yüksek:</b> ürünün resmî sayfasını okuduk. <b>Orta:</b> site otomatik okumaya kapalı; bilgi, arama motorunun yalnızca resmî alan adından döndürdüğü özetten alındı ve özellik işareti verilmedi. <b>Düşük:</b> resmî kaynak bulunamadı. Her ✓ işaretinin dayandığı cümle ürün sayfasında gösterilir.</p>
<h2>Kategoriye özel karşılaştırma</h2><p>ERP, muhasebe, CRM ve üretim yazılımları ayrı ölçütlerle karşılaştırılır.</p>
<h2>Eşleşme oranı</h2><p>ERP bulucuda ihtiyaç eşleşmesi ${S.AGIRLIK.modul}, sektör ${S.AGIRLIK.sektor} ağırlık taşır. Eşitlikte ürün adı belirler. Bu bir kalite puanı değildir.</p>
<h2>İşaretler ne demek?</h2><ul><li><b>✓ / Var:</b> Üreticinin resmî sayfasında bu özelliğin bulunduğu yazıyor; kaynak cümlesi ürün sayfasındadır.</li><li><b>— / Belirtilmiyor:</b> İncelediğimiz sayfada açık bilgi yok. Özellik olabilir; üreticiye sorun.</li><li><b>Çalıştığı yer ve bağlandığı hizmetler:</b> Yalnızca kaynak sayfada açıkça yazıyorsa gösterilir; her ürün için doldurulmuş değildir.</li></ul><h2>Fiyatlar</h2><ul><li>Yalnızca üreticinin kendi sitesinde yayınlanan tutar gösterilir; tahmin yürütülmez.</li><li>“Yazılan fiyat” firmanın yazdığı tutardır. “İlk yıl” aylık ücretin 12 katı, KDV hariç yazılmışsa %20 eklenmiş halidir.</li><li>KDV durumu yazmıyorsa “KDV belirtilmemiş” denir. Döviz TL'ye çevrilmez.</li><li>Kampanya fiyatı ise liste tutarı ayrıca not edilir.</li></ul><h2>Bağımsızlık</h2><p>Sponsorlu ürün veya ücretli yerleşim yoktur. İleride olursa “Sponsorlu” diye etiketlenir ve sıralamayı etkilemez.</p>${FORM.url ? `<h2>Düzeltme</h2><p>Hatalı bilgi gördüyseniz <a href="teklif.html">bize yazın</a>.</p>` : ''}`);
metin('yorumlar.html', 'Yorumlar', 'Kullanıcı yorumları', 'Henüz doğrulanmış kullanıcı yorumu yayınlamıyoruz.',
  `<p>Bu sayfada daha önce yer alan özet yorum ve puanların kime ait olduğunu doğrulayamadığımız için hepsini kaldırdık.</p><p>Yorumlar, yazanın ürünü gerçekten kullandığını kontrol edebildiğimiz bir süreç kurulduğunda açılacaktır.</p><p><a class="btn btn-primary" href="karsilastir.html">Yazılımları karşılaştır</a></p>`, { noindex: true });
metin('gizlilik.html', 'Gizlilik', 'Gizlilik', 'Bu sitenin hangi verileri işlediği.',
  `<p>ERPKıyasla üyelik istemez, çerez yerleştirmez ve analiz aracı kullanmaz. Keşif formuna yazdıklarınız tarayıcınızda kalır.</p>${FORM.url ? `<h2>Detay talep formu</h2><p>Forma yazdığınız ad, firma, telefon, e-posta ve not yalnızca talebinize dönüş yapmak için işlenir. Gönderim, form hizmeti sağlayıcısı (${esc(new URL(FORM.url, SITE).hostname)}) üzerinden iletilir; sağlayıcının sunucuları yurt dışında olabilir. Bilgilerinizin silinmesini aynı formdan isteyebilirsiniz.</p>` : ''}<p>Site GitHub Pages üzerinde barındırılır; barındırma sağlayıcısı IP adresi gibi teknik erişim kayıtlarını kendi politikasına göre işleyebilir.</p>`);
metin('kullanim-sartlari.html', 'Kullanım Şartları', 'Kullanım şartları', 'Sitedeki bilgilerin kullanımına ilişkin temel şartlar.',
  `<p>İçerik bilgilendirme amaçlıdır; satın alma, hukuk veya mali danışmanlık değildir. Özellikleri karar öncesinde firmadan teyit edin.</p><p>Ürün adları ve markalar sahiplerine aittir. Listelenmek, firmayla ticari ilişki olduğu anlamına gelmez.</p>`);
page('404.html', { title: 'Sayfa bulunamadı | ERPKıyasla', desc: 'Aradığınız sayfa bulunamadı.', noindex: true, body: head('404', 'Sayfa bulunamadı', 'Adres değişmiş veya hatalı olabilir.').replace(/href="index.html"/, 'href="/index.html"') + '<section><div class="wrap"><a class="btn btn-primary" href="/index.html">Ana sayfaya dön</a></div></section>' });

// Birleştirilen kayıtların eski adresleri yeni sayfaya yönlenir
for (const b of BIRLESEN) {
  const h = byId.get(b.hedef), up = '../';
  page(b.sayfa, { title: `${b.ad} → ${h.ad} | ERPKıyasla`, desc: b.neden, noindex: true, yonlendir: up + h.sayfa, body: head('Yönlendirme', esc(b.ad), esc(b.neden), up, `<div class="actions"><a class="btn btn-primary" href="${up}${h.sayfa}">${esc(h.ad)} sayfasına git</a></div>`) });
}

// ── Veri dışa aktarımı ──
fs.mkdirSync(path.join(root, 'veri'), { recursive: true });
fs.writeFileSync(path.join(root, 'veri/urunler.json'), JSON.stringify(ALL.map(p => ({
  product_id: p.id, manufacturer_id: p.ureticiKimlik, manufacturer_name: p.uretici, official_product_name: p.ad, product_family: p.aile,
  primary_category: ALT[p.ana], secondary_categories: (p.ikincil || []).map(a => ALT[a]), product_description: p.aciklama,
  features: Object.entries(p.ozellikler || {}).map(([k, v]) => ({ name: S.ETIKET[k], available: v === 'var', source_url: KANIT[p.id].url, evidence: KANIT[p.id].ozellik[k] })),
  modules: p.moduller || [], industries: (p.sektorler || []).map(x => S.SEKTOR[x]), business_size: (p.olcek || []).map(x => S.OLCEK[x]),
  deployment_type: (p.dagitim || []).map(x => S.DAGITIM[x]), licensing_model: (p.lisans || []).map(x => S.LISANS[x]), sales_status: p.durum,
  official_product_url: p.url || null, manufacturer_official_url: p.ureticiUrl, source_url: (p.kaynaklar || []).map(k => k.url), source_type: p.kaynakTipi,
  verification_date: p.sonDogrulama || null, data_confidence: p.guven
})), null, 1) + '\n');

const urls = ['', ...(FORM.url ? ['teklif.html', 'yazilim-ekle.html'] : []), 'katalog.html', 'erp/index.html', 'karsilastir.html', 'fiyatlar.html', 'kesif.html', 'blog.html', 'metodoloji.html', 'gizlilik.html', 'kullanim-sartlari.html', ...KATEGORI.map(k => k.slug + '/'), 'bulut-erp/', ...ALL.map(p => p.sayfa)];
fs.writeFileSync(path.join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `<url><loc>${SITE}${u}</loc><lastmod>${TARIH}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(root, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`);
console.log(`${urls.length} indekslenebilir sayfa üretildi.`);
