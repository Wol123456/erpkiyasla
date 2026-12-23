// Sayfa üreticisi:  node src/build.js   (çıktılar depo köküne yazılır, mevcut adresler korunur)
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const VENDORS = require('../erp-data.js');
const S = require('../score.js');
const ALL = S.urunler(VENDORS);
const SITE = 'https://erpkiyasla.com/';
const REPO_ISSUES = 'https://github.com/Wol123456/erpkiyasla/issues';
const TARIH = '2026-12-23';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const trDate = d => d ? d.split('-').reverse().join('.') : 'Doğrulanmadı';

const I = {
  logo: '<path d="M4 5h16M4 12h10M4 19h16"/><path d="m16 9 4 3-4 3"/>', menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  find: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>', compare: '<path d="M8 4v16M16 4v16M3 8h5M16 16h5"/>', price: '<path d="M4 7h16v11H4z"/><circle cx="12" cy="12.5" r="2.5"/>',
  uretim: '<path d="M3 21V9l6 4V9l6 4V4h5v17z"/>', ticaret: '<path d="M3 7h18l-2 13H5zM8 7a4 4 0 0 1 8 0"/>', perakende: '<path d="M4 9h16l-1-5H5zM5 9v11h14V9M10 20v-6h4v6"/>',
  'e-ticaret': '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l3 12h11l2-8H6"/>', 'restoran-otel': '<path d="M6 3v8a3 3 0 0 0 3 3v7M9 3v7M18 21V3c-3 2-4 5-4 9h4"/>',
  hizmet: '<path d="M4 8h16v12H4zM9 8V4h6v4M4 13h16"/>', 'savunma-havacilik': '<path d="M12 3 4 6v6c0 5 4 8 8 9 4-1 8-4 8-9V6z"/>', check: '<path d="M12 3 4 6v6c0 5 4 8 8 9 4-1 8-4 8-9V6zm-3 9 2 2 4-4"/>'
};
const icon = n => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const NAV = [['erp/index.html', 'ERP\'ler'], ['karsilastir.html', 'Karşılaştır'], ['fiyatlar.html', 'Fiyatlar'], ['blog.html', 'Rehberler'], ['metodoloji.html', 'Metodoloji']];

function page(file, { title, desc, body, ld = [], scripts = [], noindex }) {
  const up = file.includes('/') ? '../' : '';
  const base = file === '404.html' ? '/' : up;
  const url = SITE + (file === 'index.html' ? '' : file);
  const crumb = file === 'index.html' ? [] : [{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: SITE }, { '@type': 'ListItem', position: 2, name: title.split(' | ')[0], item: url }] }];
  const nav = NAV.map(([h, t]) => `<a href="${base}${h}"${h === file ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  const logo = `<a class="logo" href="${base}index.html">${icon('logo')}<span>ERP<span>Kıyasla</span></span></a>`;
  const html = `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; base-uri 'self'; form-action 'self'">
<meta name="referrer" content="strict-origin-when-cross-origin">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website"><meta property="og:locale" content="tr_TR"><meta property="og:site_name" content="ERPKıyasla">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${SITE}assets/og.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${base}assets/favicon.svg" type="image/svg+xml">
<link rel="preload" href="${base}assets/fonts/manrope-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${base}style.css">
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
<div>${logo}<p>Türkiye'deki işletmeler için bağımsız ERP keşif ve karşılaştırma rehberi.</p></div>
<div><h2>Araçlar</h2><a href="${base}kesif.html">ERP Bul</a><a href="${base}karsilastir.html">ERP Karşılaştır</a><a href="${base}fiyatlar.html">Fiyat Rehberi</a></div>
<div><h2>Keşfet</h2><a href="${base}erp/index.html">Tüm ERP'ler</a><a href="${base}blog.html">Uzman Rehberleri</a><a href="${base}yorumlar.html">Kullanıcı Yorumları</a></div>
<div><h2>Güven</h2><a href="${base}metodoloji.html">Metodoloji</a><a href="${base}gizlilik.html">Gizlilik</a><a href="${base}kullanim-sartlari.html">Kullanım Şartları</a><a href="${REPO_ISSUES}" rel="noopener">Hata / düzeltme bildir</a></div>
</div><p class="legal">© 2026 erpkiyasla.com · Ürün adları ve markalar sahiplerine aittir. Bilgiler satın alma öncesinde firmadan teyit edilmelidir.</p></div></footer>
${[...scripts, 'app.js'].map(s => `<script src="${base}${s}" defer></script>`).join('\n')}
</body>
</html>
`;
  fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
  fs.writeFileSync(path.join(root, file), html);
}

const head = (crumb, h1, p, up = '') => `<div class="page-head wrap"><div class="crumb"><a href="${up}index.html">Ana Sayfa</a> / ${crumb}</div><h1>${h1}</h1><p>${p}</p></div>`;
const sayi = p => Object.values(p.ozellikler).filter(d => d === 'kaynakli').length;
const kart = (p, up = '') => `<a class="card" href="${up}erp/${p.id}.html" data-search="${esc(p.ad + ' ' + p.firma)}" data-sectors="${p.sektorler.join(' ')}"><span class="mark">${esc(p.kisa)}</span><h3>${esc(p.ad)}</h3><p>${esc(p.firma)} · ${esc(p.kurulum)}</p><div class="tags">${p.sektorler.map(s => `<span class="tag">${S.SEKTOR[s]}</span>`).join('')}<span class="tag">${sayi(p)} kaynaklı bilgi</span></div></a>`;
const sektorSec = `<select name="sektor"><option value="">Seçin</option>${Object.entries(S.SEKTOR).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select>`;
const yazilar = [
  ['art1', 'Rehber', "KOBİ'ler İçin ERP Seçim Rehberi", "KOBİ'ler ERP seçerken nelere bakmalı, hangi ürünler değerlendirilebilir?", '2025-06-01'],
  ['art2', 'Bulut ERP', 'Bulut ERP mi, On-Premise mi? Hangisi Size Uygun?', 'İki kurulum modelinin güçlü ve zayıf yönleri.', '2025-05-01'],
  ['art3', 'İpuçları', 'ERP Seçiminde Yapılan 7 Kritik Hata', 'ERP projelerini zora sokan stratejik hatalar ve önlemleri.', '2025-05-01']
];
const yaziKart = () => yazilar.map(([id, kat, b, o]) => `<a class="card" href="blog.html#${id}"><p class="eyebrow">${kat}</p><h3>${b}</h3><p>${o}</p></a>`).join('');

// ANA SAYFA — "Popüler" yerine ölçülebilir ölçüt: en çok kaynaklı bilgisi olan ürünler
const one = [...ALL].sort((a, b) => sayi(b) - sayi(a) || a.ad.localeCompare(b.ad, 'tr')).slice(0, 8);
page('index.html', {
  title: "ERPKıyasla | Türkiye'nin bağımsız ERP karşılaştırma rehberi",
  desc: "Türkiye'deki ERP yazılımlarını arayın, işletmenize uygun olanları bulun, yan yana karşılaştırın ve fiyat bilgisine resmi kaynaktan ulaşın.",
  ld: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'ERPKıyasla', url: SITE, inLanguage: 'tr' }, { '@context': 'https://schema.org', '@type': 'Organization', name: 'ERPKıyasla', url: SITE, logo: SITE + 'assets/og.png' }],
  body: `<div class="hero"><div class="wrap"><p class="eyebrow">Bağımsız ERP keşif platformu</p><h1>ERP kararınızı <em>kanıta dayalı</em> verin</h1>
<p>${ALL.length} ERP ürününü tek yerde inceleyin. Neyi doğruladığımızı ve neyi bilmediğimizi açıkça gösteriyoruz.</p>
<div class="actions"><a class="btn btn-primary" href="kesif.html">${icon('find')}ERP bul</a><a class="btn btn-light" href="karsilastir.html">${icon('compare')}ERP karşılaştır</a><a class="btn btn-light" href="fiyatlar.html">${icon('price')}Fiyatları incele</a></div></div></div>
<div class="wrap"><form class="search" action="erp/index.html" role="search"><input name="q" type="search" aria-label="ERP ara" placeholder="ERP veya firma adı arayın: Logo, DİA, Workcube…"><button class="btn btn-primary">Ara</button></form></div>
<section><div class="wrap"><div class="head"><div><p class="eyebrow">Akıllı keşif</p><h2>Sektörünüzle başlayın</h2><p>Ayrıntılı formda modül, şube, kullanıcı ve bütçe de sorulur.</p></div></div>
<form class="card form-grid" action="kesif.html"><label class="field">Sektör ${sektorSec}</label><div class="actions"><button class="btn btn-primary">Ayrıntılı keşfe geç</button></div></form></div></section>
<section class="alt"><div class="wrap"><div class="head"><div><p class="eyebrow">Popüler ERP'ler</p><h2>Öne çıkan yazılımlar</h2><p>Popülerlik verisi toplamıyoruz; burada resmi kaynaklı bilgisi en fazla olan ürünler listelenir. Sponsorlu yerleşim yoktur.</p></div><a href="erp/index.html">Tümünü gör →</a></div><div class="grid">${one.map(p => kart(p)).join('')}</div></div></section>
<section><div class="wrap"><div class="head"><div><p class="eyebrow">Karşılaştırma</p><h2>2–4 ERP'yi yan yana koyun</h2><p>17 kriter, farkları vurgulama, paylaşılabilir bağlantı ve yazdırılabilir rapor.</p></div></div>
<div class="grid">${[['logo-tiger,logo-netsis', 'Logo Edge T-Series · N-Series'], ['canias,nebim-v3,liox', 'caniasERP · Nebim V3 · LioX'], ['mikro-jump,logo-tiger', 'Mikro Jump · Logo Edge T']].map(([u, t]) => `<a class="card" href="karsilastir.html?urunler=${u}">${icon('compare')}<h3>${t}</h3><p>Karşılaştırmayı aç →</p></a>`).join('')}</div></div></section>
<section class="alt"><div class="wrap"><div class="head"><div><p class="eyebrow">Sektörel keşif</p><h2>Sektörünüze göre bakın</h2></div></div><div class="grid">${Object.entries(S.SEKTOR).map(([k, v]) => `<a class="card" href="erp/index.html?sektor=${k}">${icon(k)}<h3>${v}</h3><p>${ALL.filter(p => p.sektorler.includes(k)).length} ürün</p></a>`).join('')}</div></div></section>
<section><div class="wrap grid two"><div class="card">${icon('price')}<h2>Fiyat rehberi</h2><p>Teyit edemediğimiz hiçbir fiyatı yazmıyoruz. Lisans modeli ve resmi fiyat bağlantılarına bakın.</p><p><a class="btn btn-ghost" href="fiyatlar.html">ERP fiyatlarını incele</a></p></div>
<div class="card">${icon('check')}<h2>Değerlendirme metodolojisi</h2><p>Modül %55, sektör %15, ölçek %15, kurulum %10, şube %5. Doğrulanmamış bilgi daha az, bilinmeyen bilgi sıfır puan alır.</p><p><a class="btn btn-ghost" href="metodoloji.html">Nasıl puanlıyoruz?</a></p></div></div></section>
<section class="alt"><div class="wrap"><div class="head"><div><p class="eyebrow">Uzman rehberleri</p><h2>Satın almadan önce okuyun</h2></div><a href="blog.html">Tüm rehberler →</a></div><div class="grid">${yaziKart()}</div></div></section>
<section><div class="wrap"><div class="head"><div><p class="eyebrow">Güven</p><h2>Neden güvenebilirsiniz?</h2></div></div><div class="grid">${[['check', 'Uydurma puan ve yorum yok', 'Kaynağı olmayan puan, yorum veya istatistik yayınlamıyoruz.'], ['find', 'Her bilginin durumu görünür', 'Kaynaklı, doğrulanmadı veya bilinmiyor.'], ['compare', 'Sıralama satın alınamaz', 'Sponsorlu içerik olursa açıkça etiketlenir; puanı etkilemez.']].map(([i, b, t]) => `<div class="card">${icon(i)}<h3>${b}</h3><p>${t}</p></div>`).join('')}</div></div></section>`
});

page('erp/index.html', {
  title: "Tüm ERP Yazılımları | ERPKıyasla", desc: "Türkiye'de kullanılan ERP yazılımlarını ad, firma ve sektöre göre arayın.",
  body: head("ERP'ler", 'ERP yazılımları', 'Ürün veya firma adıyla arayın, sektöre göre süzün. Sıralama alfabetiktir.', '../') + `<section><div class="wrap"><div class="form-grid"><label class="field">Ara <input type="search" data-filter></label><label class="field">Sektör <select data-sector><option value="">Tümü</option>${Object.entries(S.SEKTOR).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></label></div><p id="arama-bos" class="note" hidden>Eşleşen ürün bulunamadı.</p><div class="grid toolbar-gap" style="margin-top:22px">${[...ALL].sort((a, b) => a.ad.localeCompare(b.ad, 'tr')).map(p => kart(p, '../')).join('')}</div></div></section>`
});

const durum = d => d === 'yok' ? '<span class="st st-y">✗ Yok · kaynaklı</span>' : d === 'kaynakli' ? '<span class="st st-k">✓ Var · kaynaklı</span>' : d === 'dogrulanmadi' ? '<span class="st st-d">Var · doğrulanmadı</span>' : '<span class="st st-b">Bilinmiyor</span>';
const dis = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${t}</a>`;
const BILIN = '<span class="st st-b">Bilinmiyor</span>';
for (const p of ALL) {
  const benzer = ALL.filter(x => x.id !== p.id && x.olcek.some(o => p.olcek.includes(o))).sort((a, b) => sayi(b) - sayi(a) || a.ad.localeCompare(b.ad, 'tr')).slice(0, 3);
  page(`erp/${p.id}.html`, {
    title: `${p.ad}: özellikler, modüller, fiyat bilgisi | ERPKıyasla`, desc: `${p.ad} (${p.firma}) için modüller, kurulum seçenekleri, fiyat bilgisi, resmi kaynak ve doğrulama durumu.`,
    ld: [{ '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: p.ad, applicationCategory: 'BusinessApplication', publisher: { '@type': 'Organization', name: p.firma } }],
    body: head(`<a href="index.html">ERP'ler</a> / ${esc(p.ad)}`, esc(p.ad), `${esc(p.firma)} · ${esc(p.kurulum)} (kurulum bilgisi teyit edilmeli) · Son doğrulama: ${trDate(p.sonDogrulama)}`, '../') + `<section><div class="wrap">
${p.not ? `<p class="note">${esc(p.not)}</p>` : ''}
<div class="actions"><a class="btn btn-primary" href="../karsilastir.html?urunler=${p.id},${benzer[0].id}">Karşılaştır</a>${p.resmiSite ? `<a class="btn btn-ghost" href="${esc(p.resmiSite)}" target="_blank" rel="noopener">Firmanın sitesi</a>` : ''}</div>
<h2 style="margin:32px 0 14px">Özellikler</h2><div class="table-wrap"><table><tbody>${Object.entries(S.ETIKET).map(([k, v]) => `<tr><th scope="row">${v}</th><td>${durum(p.ozellikler[k])}</td></tr>`).join('')}<tr><th scope="row">Lisans</th><td>${p.lisans ? esc(p.lisans) : BILIN}</td></tr><tr><th scope="row">Fiyat</th><td>${p.fiyat ? esc(p.fiyat) + '<br>' : ''}${p.fiyatKaynagi ? dis(p.fiyatKaynagi, 'Resmi fiyat sayfası') : BILIN}</td></tr><tr><th scope="row">Teknik destek</th><td>${BILIN}</td></tr></tbody></table></div>
${p.digerModuller.length ? `<h2 style="margin:32px 0 14px">Diğer kayıtlı özellikler</h2><p class="muted">Eski kayıtlarımızdan; henüz doğrulanmadı.</p><div class="tags">${p.digerModuller.map(m => `<span class="tag">${esc(m)}</span>`).join('')}</div>` : ''}
<h2 style="margin:32px 0 14px">Kaynaklar</h2>${p.kaynaklar.length ? p.kaynaklar.map(k => `<p>${dis(k.url, esc(new URL(k.url).hostname))} · erişim kaydı ${trDate(k.tarih)}</p>`).join('') : '<p class="muted">Bu ürün için henüz kaynak kaydedilmedi.</p>'}
<h2 style="margin:32px 0 14px">Benzer ölçekteki ürünler</h2><div class="grid">${benzer.map(x => kart(x, '../')).join('')}</div></div></section>`
  });
}

page('karsilastir.html', {
  title: 'ERP Karşılaştırma | ERPKıyasla', desc: '2, 3 veya 4 ERP yazılımını 17 kriterde yan yana karşılaştırın; bağlantı paylaşın veya yazdırın.',
  scripts: ['erp-data.js', 'score.js', 'compare.js'],
  body: head('Karşılaştır', 'ERP karşılaştırma', 'En az 2, en fazla 4 ürün seçin. Farklı olan satırlar turkuaz çizgiyle işaretlenir.') + `<section><div class="wrap"><div class="picker">${VENDORS.map(v => `<div class="vendor"><strong>${esc(v.firma)}</strong><div class="chips">${v.urunler.map(p => `<button type="button" class="chip" data-id="${p.id}" aria-pressed="false">${esc(p.ad)}</button>`).join('')}</div></div>`).join('')}</div>
<div class="toolbar"><strong id="sayac">0 / 4 seçildi</strong><label><input type="checkbox" id="fark"> Yalnızca farklar</label><button class="btn btn-ghost" id="paylas" type="button">Bağlantıyı kopyala</button><button class="btn btn-ghost" id="yazdir" type="button">Yazdır / PDF</button><span id="durum" role="status" class="muted"></span></div>
<p id="bos" class="note">Karşılaştırma için en az 2 ürün seçin.</p><div id="sonuc" hidden><div class="table-wrap"><table id="tablo"></table></div><p class="muted">“Doğrulanmadı” bilgileri satın alma öncesinde firmadan teyit edin. Kaynak: erpkiyasla.com</p></div></div></section>`
});

page('kesif.html', {
  title: 'Akıllı ERP Keşif Aracı | ERPKıyasla', desc: 'Sektör, ölçek, modül ve kurulum tercihinize göre en uygun 3 ERP önerisini açıklamalı puanla görün.',
  scripts: ['erp-data.js', 'score.js', 'finder.js'],
  body: head('ERP Bul', 'İşletmenize uygun ERP', 'Yanıtlarınız tarayıcınızda işlenir; hiçbir yere gönderilmez veya kaydedilmez.') + `<section><div class="wrap"><form id="kesif" class="card"><div class="form-grid">
<label class="field">Sektör ${sektorSec}</label><label class="field">Çalışan sayısı <input name="calisan" type="number" min="1"></label><label class="field">ERP kullanacak kişi <input name="kullanici" type="number" min="1"></label>
<label class="field">Üretim yapıyor musunuz? <select name="uretim"><option value="hayir">Hayır</option><option value="evet">Evet</option></select></label><label class="field">Şube sayısı <input name="sube" type="number" min="1"></label><label class="field">Yıllık bütçe (₺) <input name="butce" type="number" min="0"></label>
<label class="field">Kurulum tercihi <select name="kurulum"><option value="">Farketmez</option><option value="bulut">Bulut</option><option value="yerinde">Kendi sunucumuzda</option></select></label></div>
<fieldset><legend>İhtiyaç duyduğunuz modüller</legend><div class="checks">${Object.entries(S.ETIKET).filter(([k]) => k !== 'bulut' && k !== 'uretim').map(([k, v]) => `<label><input type="checkbox" name="modul" value="${k}">${v}</label>`).join('')}</div></fieldset>
<button class="btn btn-primary">En uygun 3 ERP'yi göster</button></form><div id="oneriler" aria-live="polite" style="margin-top:36px"></div></div></section>`
});

page('fiyatlar.html', {
  title: 'ERP Fiyat Rehberi | ERPKıyasla', desc: 'ERP lisans modelleri, maliyet kalemleri ve firmaların resmi fiyat sayfaları.',
  body: head('Fiyatlar', 'ERP fiyat rehberi', 'Yalnızca firmanın resmi sayfasında okuyabildiğimiz rakamları yazıyoruz. Güncel ve bağlayıcı fiyatı firmadan alın.') + `<section><div class="wrap"><div class="table-wrap"><table><thead><tr><th>Ürün</th><th>Lisans modeli</th><th>Fiyat</th></tr></thead><tbody>${[...ALL].sort((a, b) => a.ad.localeCompare(b.ad, 'tr')).map(p => `<tr><th scope="row"><a href="erp/${p.id}.html">${esc(p.ad)}</a></th><td>${p.lisans ? esc(p.lisans) : BILIN}</td><td>${p.fiyat ? esc(p.fiyat) + '<br>' : ''}${p.fiyatKaynagi ? dis(p.fiyatKaynagi, 'Resmi fiyat sayfası') : p.resmiSite ? dis(p.resmiSite, 'Firmadan teklif alın') : BILIN}</td></tr>`).join('')}</tbody></table></div>
<h2 style="margin:36px 0 14px">Teklif isterken sorun</h2><div class="grid">${[['Lisans', 'Tek seferlik mi, yıllık mı? Kullanıcı başına mı?'], ['Güncelleme', 'Yıllık bakım ve mevzuat güncellemesi dahil mi?'], ['Kurulum ve eğitim', 'Kaç gün, hangi ücretle?'], ['Ek modüller', 'e-Dönüşüm, API ve entegrasyon ayrıca ücretli mi?']].map(([a, b]) => `<div class="card"><h3>${a}</h3><p>${b}</p></div>`).join('')}</div></div></section>`
});

page('blog.html', {
  title: 'ERP Rehberleri | ERPKıyasla', desc: 'ERP seçimi, bulut ve yerinde kurulum, sık yapılan hatalar üzerine rehberler.',
  ld: yazilar.map(([id, , b, o, d]) => ({ '@context': 'https://schema.org', '@type': 'Article', headline: b, description: o, datePublished: d, dateModified: TARIH, url: SITE + 'blog.html#' + id, author: { '@type': 'Organization', name: 'ERPKıyasla' } })),
  body: head('Rehberler', 'Uzman rehberleri', 'Ürün bilgisi için ürün sayfalarındaki doğrulama durumuna bakın.') + `<section><div class="wrap"><div class="grid">${yaziKart()}</div></div></section>` + yazilar.map(([id, kat, b]) => `<section class="alt" id="${id}"><article class="wrap article"><p class="eyebrow">${kat}</p><h2>${b}</h2>${fs.readFileSync(path.join(__dirname, 'blog', id + '.html'), 'utf8')}<p><a href="kesif.html">İşletmenize uygun ERP'yi bulun →</a></p></article></section>`).join('')
});

const metin = (file, crumb, h1, p, inner, extra = {}) => page(file, { title: `${h1} | ERPKıyasla`, desc: p, body: head(crumb, h1, p) + `<section><div class="wrap article">${inner}</div></section>`, ...extra });
metin('metodoloji.html', 'Metodoloji', 'Değerlendirme metodolojisi', 'Verileri nasıl sınıflandırdığımız ve uygunluk yüzdesini nasıl hesapladığımız.',
  `<h2>Bilgi durumları</h2><p>${durum('kaynakli')} Firmanın resmi sayfası açılıp okundu (${trDate(TARIH)}). Bir modülün bulunması, her pakete dahil olduğu anlamına gelmez.</p><p>${durum('yok')} Firma kendi sayfasında bulunmadığını belirtiyor.</p><p>${durum('dogrulanmadi')} Önceki kayıtlarımızda var, henüz teyit edilmedi.</p><p>${durum('bilinmiyor')} Elimizde bilgi yok. “Yok” anlamına gelmez.</p>
<h2>Uygunluk yüzdesi</h2><p>Yalnızca yanıtladığınız ölçütler hesaba katılır: modül uyumu ${S.AGIRLIK.modul}, sektör ${S.AGIRLIK.sektor}, ölçek ${S.AGIRLIK.olcek}, kurulum ${S.AGIRLIK.kurulum}, şube ${S.AGIRLIK.sube} ağırlık. Kaynaklı bilgi tam, doğrulanmamış bilgi %70, bilinmeyen bilgi %0 sayılır. Sektör ve ölçek bilgileri henüz doğrulanmadığı için en fazla %70 alır.</p><p>Bütçe, doğrulanmış fiyat olmadığından puana katılmaz. Eşitlikte kaynaklı özellik sayısı, sonra ürün adı belirler.</p>
<h2>Bağımsızlık</h2><p>Şu anda sponsorlu ürün veya ücretli yerleşim yoktur. İleride olursa “Sponsorlu” diye etiketlenir ve puanlama ile organik sıralamayı etkilemez.</p><h2>Düzeltme</h2><p>Hatalı bilgi gördüyseniz resmi kaynak bağlantısıyla <a href="${REPO_ISSUES}" rel="noopener">bildirin</a>.</p>`);
metin('yorumlar.html', 'Yorumlar', 'Kullanıcı yorumları', 'Henüz doğrulanmış kullanıcı yorumu yayınlamıyoruz.',
  `<p>Bu sayfada daha önce yer alan özet yorum ve puanların kime ait olduğunu doğrulayamadığımız için hepsini kaldırdık.</p><p>Yorumlar, yazanın ürünü gerçekten kullandığını kontrol edebildiğimiz bir süreç kurulduğunda açılacaktır.</p><p><a class="btn btn-primary" href="karsilastir.html">ERP'leri karşılaştır</a></p>`, { noindex: true });
metin('gizlilik.html', 'Gizlilik', 'Gizlilik', 'Bu sitenin hangi verileri işlediği.',
  `<p>ERPKıyasla üyelik istemez, çerez yerleştirmez ve analiz aracı kullanmaz. Keşif formuna yazdıklarınız tarayıcınızda kalır.</p><p>Site GitHub Pages üzerinde barındırılır; barındırma sağlayıcısı IP adresi gibi teknik erişim kayıtlarını kendi politikasına göre işleyebilir.</p>`);
metin('kullanim-sartlari.html', 'Kullanım Şartları', 'Kullanım şartları', 'Sitedeki bilgilerin kullanımına ilişkin temel şartlar.',
  `<p>İçerik bilgilendirme amaçlıdır; satın alma, hukuk veya mali danışmanlık değildir. Özellik ve fiyatları karar öncesinde firmadan teyit edin.</p><p>Ürün adları ve markalar sahiplerine aittir. Listelenmek, firmayla ticari ilişki olduğu anlamına gelmez.</p>`);
page('404.html', { title: 'Sayfa bulunamadı | ERPKıyasla', desc: 'Aradığınız sayfa bulunamadı.', noindex: true, body: head('404', 'Sayfa bulunamadı', 'Adres değişmiş veya hatalı olabilir.').replace(/href="index.html"/, 'href="/index.html"') + '<section><div class="wrap"><a class="btn btn-primary" href="/index.html">Ana sayfaya dön</a></div></section>' });

const urls = ['', 'erp/index.html', 'karsilastir.html', 'kesif.html', 'fiyatlar.html', 'blog.html', 'metodoloji.html', 'gizlilik.html', 'kullanim-sartlari.html', ...ALL.map(p => `erp/${p.id}.html`)];
fs.writeFileSync(path.join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `<url><loc>${SITE}${u}</loc><lastmod>${TARIH}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(root, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`);
fs.writeFileSync(path.join(root, 'assets/favicon.svg'), '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#0b1f3a"/><path d="M8 10h16M8 16h9M8 22h16" stroke="#35d0b5" stroke-width="3" stroke-linecap="round"/></svg>\n');
console.log(`${urls.length} indekslenebilir sayfa üretildi.`);
