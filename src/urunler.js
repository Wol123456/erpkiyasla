// Katalog kaynağı. build.js bunu erp-data.js ve kanit.json ile birleştirip katalog.js ve veri/urunler.json yazar.
// Kural: özellik ✓ işareti yalnızca src/kanit.json içinde kaynak cümlesi varsa gösterilir. Fiyat yayınlanmaz.
const TARIH = '2026-12-24';
const A = 'Aktif satışta', K = 'Aktif ürün, satış kanalı doğrulanmalı', Y = 'Satış durumu doğrulanamadı';
const DURUMLAR = [A, K, Y, 'Satıştan kaldırılmış', 'Desteği sona ermiş'];

// Kategori mimarisi (A–K): alt kategori kimliği → ad
const ALT = {
  a1: 'Kurumsal ERP', a2: 'KOBİ ERP', a3: 'Bulut ERP', a4: 'Ticari ERP', a5: 'Sektörel ERP',
  b1: 'Genel muhasebe', b2: 'Ön muhasebe', b3: 'Ticari muhasebe', b4: 'Finans yönetimi', b5: 'Bordro ve mali müşavirlik',
  c1: 'MRP', c2: 'Üretim yönetimi', c3: 'MES', c4: 'APS / üretim çizelgeleme', c5: 'Ürün reçetesi ve maliyet', c6: 'Kalite yönetimi',
  d1: 'CRM', d2: 'Satış otomasyonu', d3: 'Pazarlama otomasyonu', d4: 'Müşteri hizmetleri', d5: 'Çağrı merkezi',
  e1: 'Stok yönetimi', e2: 'WMS (depo)', e3: 'Satın alma', e4: 'Tedarik zinciri', e5: 'Lojistik ve dağıtım',
  f1: 'HRM', f2: 'Bordro', f3: 'PDKS', f4: 'İşe alım ve performans',
  g1: 'POS', g2: 'Mağazacılık', g3: 'Omnichannel', g4: 'E-ticaret yönetimi', g5: 'B2B / B2C ticaret',
  h1: 'e-Fatura', h2: 'e-Arşiv', h3: 'e-İrsaliye', h4: 'e-Defter', h5: 'e-Mutabakat',
  i1: 'BI', i2: 'Raporlama', i3: 'Veri analizi', i4: 'Yönetim panelleri',
  j1: 'Proje yönetimi', j2: 'Servis yönetimi', j3: 'İş akışı ve BPM', j4: 'Görev ve süreç yönetimi',
  k1: 'Otel', k2: 'Restoran', k3: 'Sağlık', k4: 'Eğitim', k5: 'İnşaat', k6: 'Üretim sektörü', k7: 'Perakende sektörü', k8: 'Lojistik sektörü'
};
const harf = (...h) => Object.keys(ALT).filter(k => h.includes(k[0]));

// Kategori sayfaları (mevcut adresler korunur). alt: sayfaya giren alt kategoriler
const KATEGORI = [
  ['erp', 'ERP ve kurumsal yönetim', 'erp-programlari', 'erp', 'layers', harf('a'), 'Kurumsal, KOBİ, bulut, ticari ve sektörel ERP yazılımları.'],
  ['muhasebe', 'Muhasebe ve finans', 'muhasebe-programlari', 'muhasebe', 'calc', harf('b'), 'Genel, ön ve ticari muhasebe, finans, bordro ve mali müşavirlik çözümleri.'],
  ['uretim', 'Üretim ve planlama', 'uretim-yonetimi-yazilimlari', 'uretim', 'factory', harf('c'), 'MRP, üretim yönetimi, MES, çizelgeleme, reçete, maliyet ve kalite.'],
  ['crm', 'CRM ve müşteri yönetimi', 'crm-programlari', 'crm', 'users', harf('d'), 'CRM, satış ve pazarlama otomasyonu, müşteri hizmetleri.'],
  ['stok', 'Stok, depo ve tedarik', 'stok-takip-programlari', 'genel', 'box', harf('e'), 'Stok, WMS, satın alma, tedarik zinciri, lojistik ve dağıtım.'],
  ['ik', 'İnsan kaynakları', 'ik-bordro-programlari', 'genel', 'badge', harf('f'), 'HRM, bordro, PDKS, işe alım ve performans yönetimi.'],
  ['perakende', 'Perakende ve ticaret', 'perakende-pos-programlari', 'genel', 'store', harf('g'), 'POS, mağazacılık, omnichannel, e-ticaret ve B2B/B2C.'],
  ['edonusum', 'e-Dönüşüm', 'e-donusum-programlari', 'genel', 'doc', harf('h'), 'e-Fatura, e-Arşiv, e-İrsaliye, e-Defter ve e-Mutabakat.'],
  ['bi', 'İş zekâsı ve analitik', 'is-zekasi-raporlama', 'genel', 'chart', harf('i'), 'BI, raporlama, veri analizi ve yönetim panelleri.'],
  ['proje', 'Proje ve hizmet yönetimi', 'proje-yonetimi-programlari', 'genel', 'kanban', harf('j'), 'Proje, servis, iş akışı (BPM), görev ve süreç yönetimi.'],
  ['sektorel', 'Sektörel yazılımlar', 'sektorel-yazilimlar', 'genel', 'briefcase', harf('k'), 'Otel, restoran, sağlık, eğitim, inşaat, üretim, perakende ve lojistik için yazılımlar.'],
  ['on-muhasebe', 'Ön muhasebe', 'on-muhasebe-programlari', 'muhasebe', 'receipt', ['b2'], 'Fatura, cari, kasa, banka ve gelir–gider takibi yapan programlar.'],
  ['ticari', 'Ticari yazılımlar', 'ticari-programlar', 'muhasebe', 'briefcase', ['a4', 'b3'], 'Alım-satım, stok, cari ve finansı birlikte yürüten ticari paketler.'],
  ['mrp', 'MRP', 'mrp-programlari', 'uretim', 'boxes', ['c1'], 'Malzeme ihtiyaç ve üretim kaynak planlaması yapan yazılımlar.'],
  ['bulut', 'Bulut işletme yazılımları', 'bulut-isletme-yazilimlari', 'genel', 'cloud', ['a3'], 'Tarayıcıdan veya buluttan kullanılan işletme yazılımları.']
].map(([id, ad, slug, grup, simge, alt, tanim]) => ({ id, ad, slug, grup, simge, alt, tanim }));

// anahtar → [ad, resmî site]
const URETICI = {
  logo: ['Logo Yazılım', 'https://www.logo.com.tr/'], akinsoft: ['AKINSOFT', 'https://www.akinsoft.com.tr/'], mikro: ['Mikro Yazılım', 'https://www.mikro.com.tr/'],
  nebim: ['Nebim', 'https://www.nebim.com.tr/'], uyumsoft: ['Uyumsoft', 'https://www.uyumsoft.com/'], dia: ['DİA Yazılım', 'https://www.dia.com.tr/'],
  ias: ['IAS', 'https://canias.com/tr/'], workcube: ['Workcube', 'https://www.workcube.com/tr'], abas: ['Abas', 'https://abas-erp.com/'], erp12: ['ERP12', null],
  vega: ['Vega Yazılım', 'https://vegayazilim.com.tr/'], eta: ['ETA Bilgisayar', 'https://www.eta.com.tr/'], qbs: ['QBS', 'https://www.qbs.com.tr/'],
  zirve: ['Zirve Yazılım', 'https://www.zirveyazilim.net/'], luca: ['Luca (TÜRMOB-TESMER)', 'https://www.luca.com.tr/'],
  orka: ['Orka Bilgisayar', 'https://orka.com.tr/'], parasut: ['Paraşüt', 'https://www.parasut.com/'], bizimhesap: ['BizimHesap', 'https://bizimhesap.com/'],
  kolaybi: ['KolayBi', 'https://www.kolaybi.com/'], bilsoft: ['Bilsoft', 'https://www.bilsoft.com/'], sentez: ['Sentez Yazılım', 'https://www.sentez.com/'],
  core: ['Core', 'https://www.core.gen.tr/'], teknopar: ['Teknopar', 'https://tia-platform.com/'], sap: ['SAP', 'https://www.sap.com/turkey/'],
  ms: ['Microsoft', 'https://www.microsoft.com/tr-tr/dynamics-365/'], oracle: ['Oracle', 'https://www.oracle.com/tr/'], odoo: ['Odoo', 'https://www.odoo.com/tr_TR'],
  ifs: ['IFS', 'https://www.ifs.com/tr/'], frappe: ['Frappe', 'https://frappe.io/'], zoho: ['Zoho', 'https://www.zoho.com/'],
  salesforce: ['Salesforce', 'https://www.salesforce.com/'], hubspot: ['HubSpot', 'https://www.hubspot.com/'], pipedrive: ['Pipedrive', 'https://www.pipedrive.com/']
};

// [id, üretici, resmî ürün adı, aile, ana kategori, ikincil kategoriler, açıklama, ek]
// ek: d satış durumu, g veri güveni ('orta': resmî alan adından arama özeti; 'dusuk'), u resmî ürün adresi, o ölçek, s sektör, m modüller
const L = 'https://www.logo.com.tr/urun/', AK = 'https://www.akinsoft.com.tr/programlar/detay/', Z = 'https://www.zirveyazilim.net/', Q = 'https://www.qbs.com.tr/urunler/';
const O = { g: 'orta' };
const URUNLER = [
  ['logo-tiger', 'logo', 'Logo Edge T-Series', 'Logo Edge', 'a2', 'b1 c2 e1', 'Muhasebe, finans, stok ve üretimi birleştiren modüler ERP.', { o: ['kobi', 'kurumsal'], u: 'https://www.logo.com.tr/urun/logo-edge-t-series' }],
  ['logo-netsis', 'logo', 'Logo Edge N-Series', 'Logo Edge', 'a2', 'c1 c2 e1', 'Finans, stok ve üretim odaklı modüler ERP.', { o: ['kobi', 'kurumsal'] }],
  ['logo-edge-j', 'logo', 'Logo Edge J-Series', 'Logo Edge', 'a2', 'b1 f1 j1', 'Tarayıcıdan kullanılan, modüler ve entegre ERP.', { u: L + 'logo-edge-j-series' }],
  ['logo-jplatform', 'logo', 'Logo j-Platform', 'Logo j-Platform', 'a1', 'b1 f1 j1', 'Büyük ve çok şirketli yapılar için ERP platformu.', { o: ['kurumsal'] }],
  ['logo-tiger3-ent', 'logo', 'Logo Tiger 3 Enterprise', 'Logo Tiger', 'a1', 'b1 c2 e1', 'Üretimden finansa, tedarikten sabit kıymete süreçleri yöneten ERP.', { u: L + 'logo-tiger-3-enterprise' }],
  ['logo-netsis3-ent', 'logo', 'Logo Netsis 3 Enterprise', 'Logo Netsis', 'a1', 'c1 c2 e2', 'Büyük işletmeler, holdingler ve ayrıntılı üretim planlaması yapan sanayi için ERP.', { o: ['kurumsal'], s: ['uretim', 'ticaret'], u: L + 'logo-netsis-3-enterprise' }],
  ['logo-tiger-wings-ent', 'logo', 'Logo Tiger Wings Enterprise', 'Logo Tiger', 'a1', 'c2 e1', 'Üretim, stok, finans ve dış ticaret süreçlerini yöneten ERP.', { u: L + 'logo-tiger-wings-enterprise' }],
  ['logo-netsis-wings-ent', 'logo', 'Logo Netsis Wings Enterprise', 'Logo Netsis', 'a1', 'c1 c2 e2', 'Merkezî yönetim, maliyet kontrolü ve ileri üretim planlama sunan ERP.', { u: L + 'logo-netsis-wings-enterprise' }],
  ['logo-start3', 'logo', 'Logo Start 3', 'Logo Start', 'b2', 'b3 e1', 'Mikro ve küçük işletmeler için ön muhasebe ve stok programı.', { o: ['mikro', 'kobi'], u: L + 'logo-start-3' }],
  ['logo-isbasi', 'logo', 'Logo İşbaşı', 'Logo İşbaşı', 'b2', 'e1', 'Mikro işletmeler için online ön muhasebe ve e-Fatura programı.', { o: ['mikro', 'kobi'], u: 'https://isbasi.com/', deneme: '14 gün', lisans: ['abonelik'] }],
  ['logo-edge-crm', 'logo', 'Logo Edge CRM', 'Logo Edge', 'd1', 'd2 d3', 'Satış öncesi, satış ve satış sonrası süreçleri yöneten, Logo ERP ile entegre CRM.', { o: ['kobi', 'kurumsal'], u: L + 'logo-edge-crm' }],
  ['logo-edge-hr', 'logo', 'Logo Edge HR', 'Logo Edge', 'f1', 'f2 f4', 'Performans, kariyer, eğitim ve bordro süreçleri için İK yazılımı.', { u: L + 'logo-edge-hr' }],
  ['logo-bordro-plus', 'logo', 'Logo Bordro Plus', 'Logo Bordro', 'f2', '', 'SGK süreçleri ve mevzuata uygun bordro programı.', { u: L + 'logo-bordro-plus' }],
  ['logo-bi-navigator', 'logo', 'Logo Edge BI Navigator', 'Logo Edge', 'i1', 'i2 i4', 'ERP ve farklı veri kaynaklarıyla çalışan iş analitiği ve pano yazılımı.', { u: L + 'logo-edge-bi-navigator' }],
  ['logo-wms', 'logo', 'Logo Edge WMS Platform', 'Logo Edge', 'e2', 'e1 e5', 'Barkod, el terminali ve mobil kullanım destekli depo yönetimi.', { u: L + 'logo-edge-wms-platform' }],
  ['logo-flow', 'logo', 'Logo Edge Flow', 'Logo Edge', 'j3', 'j4', 'İş akışlarını ve formları elektronik ortama taşıyan süreç yönetimi yazılımı.', { u: L + 'logo-edge-flow' }],
  ['logo-diva-retail', 'logo', 'Logo Diva RETAIL', 'Logo Diva', 'g2', 'g1 k7', 'Mağazacılık, kampanya ve self check-out destekli perakende programı.', { s: ['perakende'], u: L + 'logo-diva-retail' }],
  ['logo-mali-musavir', 'logo', 'Logo Mali Müşavir 3', 'Logo Mali Müşavir', 'b5', 'b1 f2', 'Mali müşavirler için merkezî muhasebe, bordro ve iş takibi programı.', { s: ['musavir'], u: L + 'logo-mali-musavir-3' }],
  ['logo-go', 'logo', 'Logo GO', 'Logo GO', 'b3', '', 'Logo’nun güncel ürün listesinde bu ad yer almıyor.', { d: Y, g: 'dusuk' }],
  ['logo-wings', 'logo', 'Logo Wings ERP', 'Logo Wings', 'a2', '', 'Güncel Logo listesinde Tiger Wings ve Netsis Wings Enterprise adları yer alıyor.', { d: Y, g: 'dusuk' }],

  ['wolvox', 'akinsoft', 'AKINSOFT WOLVOX ERP', 'WOLVOX', 'a4', 'a2 c1 d1 e1 f1', 'Ön muhasebe, stok, üretim (MRP II) ve CRM modülleri olan ERP.', { g: 'orta', u: AK + 'wolvox-erp-programi-erp-mrp-on-muhasebe--woo9', m: ['Cari, kasa, banka', 'Stok', 'Fatura ve irsaliye', 'Çek / senet', 'MRP II (üretim)', 'CRM', 'İnsan kaynakları'] }],
  ['wolvox-crm', 'akinsoft', 'AKINSOFT WOLVOX CRM', 'WOLVOX', 'd1', '', 'Müşteri takibi ve müşteri memnuniyeti için CRM programı.', { g: 'orta', u: AK + 'wolvox-crm-programi--vcm9' }],
  ['wolvox-muhasebe', 'akinsoft', 'AKINSOFT WOLVOX Genel Muhasebe', 'WOLVOX', 'b1', '', 'Bilanço esasına göre defter tutan işletmeler için genel muhasebe programı.', { g: 'orta', u: AK + 'wolvox-genel-muhasebe-programi--wog9', m: ['Hesap planı', 'Fiş işlemleri', 'Defterler', 'Mizan ve raporlar', 'Mali tablolar', 'Bütçe'] }],
  ['octoplus', 'akinsoft', 'AKINSOFT OctoPlus', 'OctoPlus', 'b2', '', 'Küçük işletmeler için ön muhasebe programı.', { g: 'orta', u: AK + 'octoplus-on-muhasebe--wpl7' }],
  ['octocloud', 'akinsoft', 'AKINSOFT OctoCloud', 'OctoCloud', 'b2', 'a3 e1', 'Tarayıcıdan kullanılan, abonelikli online ön muhasebe programı.', { g: 'orta', u: AK + 'octocloud--ioc1', lisans: ['abonelik'] }],

  ['mikro-run', 'mikro', 'Mikro Run', 'Mikro', 'a2', '', 'Mikro’nun ürün karşılaştırma tablosunda yer alan ERP ürünü.', { u: 'https://www.mikro.com.tr/urun-karsilastirma/' }],
  ['mikro-jump', 'mikro', 'Mikro Jump', 'Mikro', 'a2', 'b1 c2 e1', 'Muhasebe, stok, üretim ve e-dönüşümü kapsayan ERP paketi.', { o: ['kobi'] }],
  ['mikro-fly', 'mikro', 'Mikro Fly', 'Mikro', 'a1', '', 'Mikro’nun ürün karşılaştırma tablosunda yer alan ERP ürünü.', { u: 'https://www.mikro.com.tr/urun-karsilastirma/' }],

  ['nebim-v3', 'nebim', 'Nebim V3 ERP', 'Nebim V3', 'a5', 'g2 c2 d1 f1 k7', 'Perakende, toptan ve üretim firmaları için modüler ERP.', { o: ['kobi', 'kurumsal'] }],
  ['liox', 'uyumsoft', 'Uyumsoft LioX ERP', 'Uyumsoft', 'a1', 'c2 c6 d1 e2 f1', 'Finans, stok, üretim, CRM ve İK modülleri olan ERP.', {}],
  ['canias', 'ias', 'caniasERP', 'caniasERP', 'a1', 'c1 c2 d1 f1', 'Üretim odaklı, API ve entegrasyon destekli kurumsal ERP.', { o: ['kurumsal'] }],
  ['sentez-live', 'sentez', 'Sentez Live ERP', 'Sentez Live', 'a5', 'd1 c2 g2 k1 k2', 'Tekstil, perakende, üretim ve otel-restoran çözümleri olan ERP.', { s: ['uretim', 'perakende', 'hizmet'], u: 'https://www.sentez.com/' }],
  ['dia', 'dia', 'DİA ERP', 'DİA', 'a3', 'a2 c2 e1 f2', 'Ön muhasebe, stok, genel muhasebe, bordro ve proje modülleri olan bulut ERP.', { g: 'orta', u: 'https://www.dia.com.tr/erp-programi/', m: ['Ön muhasebe', 'Stok ve depo', 'Genel muhasebe', 'Personel ve bordro', 'Demirbaş', 'Talep', 'Proje', 'Dış ticaret'] }],
  ['dia-on-muhasebe', 'dia', 'DİA Ön Muhasebe', 'DİA', 'b2', 'e1', 'Stok, cari, kasa-banka ve çek-senet takibi yapan bulut ön muhasebe.', { g: 'orta', u: 'https://www.dia.com.tr/cozum/on-muhasebe-programi/', lisans: ['abonelik'] }],
  ['workcube', 'workcube', 'Workcube ERP', 'Workcube', 'a1', 'd1 f1 j1', 'Web tabanlı ERP, CRM ve İK platformu.', { g: 'orta', u: 'https://www.workcube.com/tr/demo-workshop' }],
  ['watom', 'workcube', 'Workcube Watom', 'Workcube', 'a3', '', 'Workcube’ün küçük işletmeler için bulut ürünü.', { d: K, g: 'orta', u: 'https://www.workcube.com/tr' }],
  ['abas', 'abas', 'abas ERP', 'abas', 'a5', 'c2 k6', 'Üretim firmaları için ERP; bulut ve yerinde kurulum.', { o: ['kobi'] }],
  ['erp12', 'erp12', 'ERP12', 'ERP12', 'a2', '', 'Resmî üretici sitesi bulunamadı.', { d: Y, g: 'dusuk' }],
  ['vega', 'vega', 'VegaWin A5', 'Vega', 'a4', 'c2 e1', 'Üretim, satış, muhasebe ve stok yönetimini kapsayan ERP.', { d: K, g: 'orta', u: 'https://vegayazilim.com.tr/yazilimlar/vega-win/' }],
  ['vega-arctos', 'vega', 'Vega Arctos', 'Vega', 'a5', 'e4', 'Toptan, üretim, e-ticaret ve perakende sektörlerine yönelik ERP.', { d: K, g: 'orta', u: 'https://vegayazilim.com.tr/' }],
  ['vega-sefim', 'vega', 'Vega Şefim', 'Vega', 'k2', 'g1', 'Restoran, kafe ve bar işletmeleri için program.', { d: K, g: 'orta', u: 'https://vegayazilim.com.tr/yazilimlar/vega-sefim/' }],

  ['eta-sql', 'eta', 'ETA V.11 PRO', 'ETA', 'b3', 'b1 a4', 'ETA’nın SQL tabanlı üst sürüm ticari ve muhasebe programı (eski adıyla ETA:SQL serisi).', { g: 'orta', u: 'https://www.eta.com.tr/urunler/v11-pro/tanitim' }],
  ['eta-v8', 'eta', 'ETA V.11', 'ETA', 'b3', 'b1', 'ETA’nın ticari ve muhasebe programı (V.8-SQL’in devamı).', { g: 'orta', u: 'https://www.eta.com.tr/urunler/fiyat-listesi/v11/2026' }],
  ['qbs-one', 'qbs', 'QBS ONE', 'QBS ONE', 'a2', 'a3 c1 d1 e2 f2', 'Stok, cari, finans, CRM, İK, üretim ve lojistiği tek programda sunan ERP.', { o: ['kobi'], u: Q + 'qbs-one/', lisans: ['abonelik'] }],
  ['qbs-neo', 'qbs', 'QBS NEO', 'QBS NEO', 'b2', 'b3 e1', 'Esnaf, KOBİ ve mali müşavirler için muhasebe ve ticari program.', { o: ['mikro', 'kobi'], s: ['musavir'], u: Q + 'qbs-neo/' }],
  ['qshop', 'qbs', 'QBS QShop', 'QShop', 'g2', 'g1 k7', 'Mağazalar için barkodlu hızlı satış, stok, kasa ve iade programı.', { s: ['perakende'], u: Q + 'qshop/' }],
  ['qadisyon', 'qbs', 'QBS QAdisyon', 'QAdisyon', 'k2', 'g1', 'Restoran ve kafeler için masa, sipariş, mutfak, paket servis ve kasa programı.', { s: ['hizmet'], u: Q + 'qadisyon/' }],
  ['zirve-muhasebe', 'zirve', 'Zirve Muhasebe', 'Zirve', 'b1', 'e1', 'Muhasebe kayıtları, stok takibi, beyanname ve rapor hazırlayan genel muhasebe programı.', { g: 'orta', u: Z + 'muhasebe/' }],
  ['zirve-ticari', 'zirve', 'Zirve Ticari', 'Zirve', 'b2', 'b3 e1', 'Sipariş, irsaliye, fatura, banka, kasa ve stok takibi yapan KOBİ programı.', { g: 'orta', u: 'https://www-c.zirveyazilim.net/ticari/', o: ['kobi'] }],
  ['zirve-finansman', 'zirve', 'Zirve Finansman', 'Zirve', 'b4', 'b1 b2', 'Genel muhasebe ve ön muhasebe süreçlerini birlikte yöneten program.', { g: 'orta', u: Z + 'kobi-urunleri/' }],
  ['zirve-musavir', 'zirve', 'Zirve Müşavir', 'Zirve', 'b5', 'f2', 'Mali müşavirler için mükellef bazında muhasebe, bordro ve personel takibi.', { g: 'orta', u: Z + 'musavir/', s: ['musavir'] }],
  ['zirve-bordro', 'zirve', 'Zirve Bordro', 'Zirve', 'f2', 'b5', 'Bordro, personel kaydı, işe giriş-çıkış ve bildirge programı.', { g: 'orta', u: Z + 'satis-fiyat-listeleri/' }],
  ['zirve-nova', 'zirve', 'Zirve Nova 2.0', 'Zirve', 'b5', '', 'Online mali müşavir programı.', { g: 'orta', u: Z + 'mali-musavir-urunleri/', s: ['musavir'] }],
  ['zirve-musavir-bulut', 'zirve', 'Zirve Müşavir Bulut', 'Zirve', 'b5', '', 'Mali müşavirler için bulut ürünü.', { g: 'orta', u: Z + 'mali-musavir-urunleri/', s: ['musavir'] }],
  ['zirve-uretim', 'zirve', 'Zirve Üretim', 'Zirve', 'c2', '', 'Zirve’nin üretim programı.', { g: 'orta', u: Z + 'urun-bulucu/' }],

  ['luca-mmp', 'luca', 'Luca Mali Müşavir Paketi', 'Luca', 'b5', 'b1', 'Meslek mensupları için web tabanlı merkezî muhasebe sistemi.', { s: ['musavir'], u: 'https://www.luca.com.tr/Products/Index/5' }],
  ['luca-net', 'luca', 'Luca Net Ticari Yazılım', 'Luca', 'b3', 'b2 e1', 'Fatura, cari, stok, çek-senet ve banka ekstresi işlemlerini kapsayan ticari yazılım.', { o: ['mikro', 'kobi'], u: 'https://www.luca.com.tr/Products/Index/6' }],
  ['luca-koza', 'luca', 'Luca Koza', 'Luca', 'a4', 'b4 e3', 'Satın alma, satış, finans ve ithalat süreçlerine yönelik kurumsal ticari çözüm.', { o: ['kobi', 'kurumsal'], u: 'https://www.luca.com.tr/Products/Index/7' }],
  ['orka-muhasebe', 'orka', 'Orka Muhasebe', 'Orka', 'b1', '', 'Finansal kayıt, fatura, beyanname ve gelir-gider takibi için muhasebe programı.', { s: ['musavir'], u: 'https://orka.com.tr/muhasebe-programi/' }],
  ['orka-iceberg', 'orka', 'Orka İceberg Ticari', 'Orka İceberg', 'b3', 'b2 e1 j1', 'Muhasebe, stok, cari, banka, bütçe ve proje takibini birleştiren ticari program.', { o: ['kobi'], u: 'https://orka.com.tr/orka-sql-ticari/' }],
  ['parasut', 'parasut', 'Paraşüt', 'Paraşüt', 'b2', 'e1', 'Küçük işletmeler için fatura, cari, stok ve gelir-gider takibi.', { o: ['mikro', 'kobi'], u: 'https://www.parasut.com/on-muhasebe-programi', deneme: '14 gün', lisans: ['abonelik'] }],
  ['bizimhesap', 'bizimhesap', 'BizimHesap', 'BizimHesap', 'b2', 'g4', 'Online ön muhasebe programı; e-ticaret paketi de sunuluyor.', { g: 'orta', u: 'https://bizimhesap.com/on-muhasebe-programi', deneme: '14 gün', lisans: ['abonelik'] }],
  ['kolaybi', 'kolaybi', 'KolayBi Ofis', 'KolayBi', 'b2', 'e1', 'Fatura, cari, stok, sipariş ve proje takibi yapan online ön muhasebe.', { o: ['mikro', 'kobi'], u: 'https://www.kolaybi.com/', deneme: '14 gün', lisans: ['abonelik'] }],
  ['bilsoft-bulut', 'bilsoft', 'Bilsoft Bulut Ön Muhasebe', 'Bilsoft', 'b2', 'e1', 'Cari, stok, kasa-banka ve e-Fatura sunan bulut ön muhasebe.', { o: ['mikro', 'kobi'], u: 'https://www.bilsoft.com/tr/urunler/bulut-muhasebe-programi', lisans: ['abonelik'] }],
  ['core-crm', 'core', 'Core CRM', 'Core', 'd1', 'd2 d3', 'Satış, e-posta, müşteri portalı ve KVKK araçları içeren CRM.', { u: 'https://www.core.gen.tr/en/products/crm' }],
  ['tia-mes', 'teknopar', 'TIA MES', 'TIA Platform', 'c3', 'c2 c6 i2 k6', 'Makine izleme, OEE, üretim planlama, kalite ve bakım modülleri olan MES.', { s: ['uretim'], u: 'https://tia-platform.com/tr' }],

  ['sap-b1', 'sap', 'SAP Business One', 'SAP', 'a2', '', 'SAP’nin küçük ve orta ölçekli işletmelere yönelik ERP yazılımı.', { d: K, g: 'orta', o: ['kobi'], u: 'https://help.sap.com/doc/1660bf9ea40a46e1916736665d024dc6/10.0/en-US/B1_Demo_Databases_Overview.pdf' }],
  ['sap-s4hana', 'sap', 'SAP S/4HANA Cloud', 'SAP', 'a1', 'a3', 'SAP’nin büyük kurumlara yönelik bulut ERP yazılımı.', { g: 'orta', o: ['kurumsal'], u: 'https://www.sap.com/turkey/products/erp/s4hana.html', deneme: '30 gün' }],
  ['dynamics-bc', 'ms', 'Microsoft Dynamics 365 Business Central', 'Dynamics 365', 'a2', 'a3 c2 e1 j1', 'Küçük ve orta ölçekli işletmeler için finans, satış, tedarik, üretim ve proje yönetimi.', { o: ['kobi'], u: 'https://www.microsoft.com/tr-tr/dynamics-365/products/business-central', deneme: 'var', lisans: ['abonelik'] }],
  ['dynamics-finance', 'ms', 'Microsoft Dynamics 365 Finance', 'Dynamics 365', 'b4', 'a1 b1 i2', 'Finansal yönetim, raporlama ve vergi süreçleri için kurumsal finans yazılımı.', { o: ['kurumsal'], u: 'https://www.microsoft.com/tr-tr/dynamics-365/products/finance', deneme: 'var' }],
  ['dynamics-sales', 'ms', 'Microsoft Dynamics 365 Sales', 'Dynamics 365', 'd1', 'd2', 'Fırsat yönetimi ve yapay zekâ destekli satış CRM’i.', { o: ['kobi', 'kurumsal'], u: 'https://www.microsoft.com/tr-tr/dynamics-365/products/sales', deneme: 'var', lisans: ['abonelik'] }],
  ['netsuite', 'oracle', 'Oracle NetSuite', 'NetSuite', 'a3', 'b4', 'Oracle’ın büyüyen işletmelere yönelik bulut ERP’si.', { d: K, g: 'orta', u: 'https://www.netsuite.com/portal/products/erp.shtml' }],
  ['oracle-fusion', 'oracle', 'Oracle Fusion Cloud ERP', 'Oracle Fusion', 'a3', 'a1 b4 j1', 'Finans, satın alma, proje ve performans yönetimini kapsayan kurumsal bulut ERP.', { o: ['kurumsal'], u: 'https://www.oracle.com/tr/erp/' }],
  ['odoo', 'odoo', 'Odoo ERP', 'Odoo', 'a2', 'a3 b1 c1 d1 e1', 'Uygulama uygulama kurulabilen açık kaynak ERP.', { o: ['mikro', 'kobi', 'kurumsal'], deneme: 'var', lisans: ['abonelik', 'acik-kaynak'] }],
  ['odoo-mrp', 'odoo', 'Odoo Üretim (MRP)', 'Odoo', 'c1', 'c2 c5', 'Ana üretim çizelgesi, iş emri, izlenebilirlik ve IoT destekli MRP uygulaması.', { s: ['uretim'], u: 'https://www.odoo.com/tr_TR/app/manufacturing', deneme: 'var' }],
  ['odoo-crm', 'odoo', 'Odoo CRM', 'Odoo', 'd1', 'd2', 'Satış hunisi, müşteri adayı puanlama ve raporlama sunan açık kaynak CRM.', { u: 'https://www.odoo.com/tr_TR/app/crm', deneme: 'var' }],
  ['ifs-cloud', 'ifs', 'IFS Cloud', 'IFS', 'a1', 'c2 j2', 'IFS’in endüstriyel firmalara yönelik kurumsal ERP platformu.', { g: 'orta', o: ['kurumsal'], u: 'https://www.ifs.com/tr/solutions/enterprise-resource-planning' }],
  ['erpnext', 'frappe', 'ERPNext', 'ERPNext', 'a2', 'a3 b1 c1 d1 e1 f1 j1', 'Açık kaynak ERP: muhasebe, stok, üretim, CRM, İK, proje ve POS.', { u: 'https://frappe.io/erpnext', deneme: 'var', lisans: ['acik-kaynak'] }],
  ['zoho-books', 'zoho', 'Zoho Books', 'Zoho', 'b1', 'b2', 'Alacak-borç, stok, proje ve raporlama sunan bulut muhasebe (İngilizce).', { o: ['mikro', 'kobi'], u: 'https://www.zoho.com/books/', deneme: 'var', lisans: ['abonelik'] }],
  ['zoho-crm', 'zoho', 'Zoho CRM', 'Zoho', 'd1', 'd2', 'Satış operasyonlarını ve fırsatları yöneten bulut CRM.', { u: 'https://www.zoho.com/crm/', deneme: 'var', lisans: ['abonelik'] }],
  ['salesforce-sales', 'salesforce', 'Salesforce Sales Cloud', 'Salesforce', 'd1', 'd2', 'Fırsat, satış tahmini ve gelir süreçleri için bulut satış CRM’i.', { u: 'https://www.salesforce.com/eu/sales/' }],
  ['hubspot-crm', 'hubspot', 'HubSpot CRM', 'HubSpot', 'd1', 'd2 d3', 'Kişi, fırsat ve satış hattı yönetimi; ücretsiz başlangıç sürümü var.', { o: ['mikro', 'kobi'], u: 'https://www.hubspot.com/products/crm', deneme: 'Ücretsiz sürüm', lisans: ['abonelik'] }],
  ['pipedrive', 'pipedrive', 'Pipedrive', 'Pipedrive', 'd1', 'd2', 'Satış hattı odaklı CRM; Türkçe arayüzlü sitesi var.', { o: ['mikro', 'kobi'], u: 'https://www.pipedrive.com/tr', deneme: '14 gün', lisans: ['abonelik'] }]
];
// Birleştirilen kayıtlar: eski adres yeni kayda yönlendirilir
const BIRLESEN = [
  { id: 'wolvox-mrp', sayfa: 'urun/wolvox-mrp.html', hedef: 'wolvox', ad: 'AKINSOFT WOLVOX MRP', neden: 'MRP II, ayrı ürün değil WOLVOX ERP’nin modülüdür.' },
  { id: 'uyum-erp', sayfa: 'erp/uyum-erp.html', hedef: 'liox', ad: 'UyumERP', neden: 'Güncel ürün Uyumsoft LioX ERP adıyla sunuluyor.' }
];
module.exports = { TARIH, A, K, Y, DURUMLAR, ALT, KATEGORI, URETICI, URUNLER, BIRLESEN };
