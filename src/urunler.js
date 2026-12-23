// Katalog kaynağı. build.js bunu erp-data.js ile birleştirip kök dizine katalog.js yazar.
// Kural: özellik (f) yalnızca üreticinin resmi sayfasından okunduysa yazılır. Sayfası açılamayan ürünlerde
// özellik yoktur ve durum "Satış durumu belirsiz"dir. Fiyat yalnızca resmi sayfada açıkça yayınlanmışsa yazılır.
const TARIH = '2026-12-23';
const A = 'Aktif satışta', B = 'Satış durumu belirsiz';

const KATEGORI = [
  // anahtar, ad, adres, karşılaştırma grubu, simge, tanım
  ['erp', 'ERP', 'erp-programlari', 'erp', 'layers', 'Muhasebe, stok, satış, satın alma ve üretimi tek veri tabanında birleştiren kurumsal kaynak planlama yazılımları.'],
  ['muhasebe', 'Genel muhasebe', 'muhasebe-programlari', 'muhasebe', 'calc', 'Yevmiye, mizan, beyanname ve mali tablo gibi genel muhasebe süreçlerini yürüten programlar.'],
  ['on-muhasebe', 'Ön muhasebe', 'on-muhasebe-programlari', 'muhasebe', 'receipt', 'Fatura, cari hesap, kasa, banka ve gelir–gider takibi yapan KOBİ programları.'],
  ['ticari', 'Ticari yazılımlar', 'ticari-programlar', 'muhasebe', 'briefcase', 'Alım-satım, stok, cari ve finans işlemlerini birlikte yürüten ticari paketler.'],
  ['mrp', 'MRP', 'mrp-programlari', 'uretim', 'boxes', 'Üretim için malzeme ihtiyacını, iş emirlerini ve tedarik zamanlamasını planlayan yazılımlar.'],
  ['uretim', 'Üretim yönetimi', 'uretim-yonetimi-yazilimlari', 'uretim', 'factory', 'Üretim planlama, iş emri, atölye takibi ve MES çözümleri.'],
  ['crm', 'CRM', 'crm-programlari', 'crm', 'users', 'Satış fırsatlarını, müşteri iletişimini ve satış ekibini yöneten CRM yazılımları.'],
  ['ik', 'İK ve bordro', 'ik-bordro-programlari', 'genel', 'badge', 'Personel, bordro, SGK ve performans süreçlerini yöneten yazılımlar.'],
  ['stok', 'Stok ve depo', 'stok-takip-programlari', 'genel', 'box', 'Stok giriş-çıkışı, sayım, barkod ve depo yönetimi yapan programlar.'],
  ['bi', 'İş zekâsı ve raporlama', 'is-zekasi-raporlama', 'genel', 'chart', 'İşletme verisini pano ve analizlere dönüştüren araçlar.'],
  ['proje', 'Proje yönetimi', 'proje-yonetimi-programlari', 'genel', 'kanban', 'Proje planı, kaynak ve maliyet takibi sunan yazılımlar.'],
  ['edonusum', 'e-Dönüşüm ve e-Belge', 'e-donusum-programlari', 'genel', 'doc', 'e-Fatura, e-Arşiv, e-Defter ve e-İrsaliye süreçlerini sunan yazılımlar.'],
  ['perakende', 'Perakende ve POS', 'perakende-pos-programlari', 'genel', 'store', 'Mağaza, kasa ve hızlı satış süreçlerini yöneten programlar.'],
  ['bulut', 'Bulut işletme yazılımları', 'bulut-isletme-yazilimlari', 'genel', 'cloud', 'Tarayıcıdan veya mobilden, abonelikle kullanılan işletme yazılımları.']
].map(([id, ad, slug, grup, simge, tanim]) => ({ id, ad, slug, grup, simge, tanim }));

const URETICI = {
  logo: ['Logo Yazılım', 'https://www.logo.com.tr/'], akinsoft: ['AKINSOFT', 'https://www.akinsoft.com.tr/'], mikro: ['Mikro Yazılım', 'https://www.mikro.com.tr/'],
  nebim: ['Nebim', 'https://www.nebim.com.tr/'], uyumsoft: ['Uyumsoft', 'https://www.uyumsoft.com/'], dia: ['DİA Yazılım', 'https://www.dia.com.tr/'],
  ias: ['IAS', 'https://canias.com/'], workcube: ['Workcube', 'https://www.workcube.com/'], abas: ['Abas', 'https://abas-erp.com/'], erp12: ['ERP12', null],
  vega: ['Vega Yazılım', 'https://en.vegayazilim.com.tr/'], eta: ['ETA Bilgisayar', 'https://www.eta.com.tr/'], luca: ['Luca (TÜRMOB-TESMER)', 'https://www.luca.com.tr/'],
  orka: ['Orka Bilgisayar', 'https://orka.com.tr/'], parasut: ['Paraşüt', 'https://www.parasut.com/'], bizimhesap: ['BizimHesap', 'https://www.bizimhesap.com/'],
  kolaybi: ['KolayBi', 'https://www.kolaybi.com/'], bilsoft: ['Bilsoft', 'https://www.bilsoft.com/'], sentez: ['Sentez Yazılım', 'https://www.sentez.com/'],
  core: ['Core', 'https://www.core.gen.tr/'], teknopar: ['Teknopar', 'https://tia-platform.com/'], sap: ['SAP', 'https://www.sap.com/turkey/'],
  ms: ['Microsoft', 'https://www.microsoft.com/tr-tr/'], oracle: ['Oracle', 'https://www.oracle.com/tr/'], odoo: ['Odoo', 'https://www.odoo.com/tr_TR'],
  ifs: ['IFS', 'https://www.ifs.com/tr/'], frappe: ['Frappe', 'https://frappe.io/'], zoho: ['Zoho', 'https://www.zoho.com/'],
  salesforce: ['Salesforce', 'https://www.salesforce.com/'], hubspot: ['HubSpot', 'https://www.hubspot.com/'], pipedrive: ['Pipedrive', 'https://www.pipedrive.com/']
};

// [id, üretici, tam ad, aile, kategoriler (ilki ana), açıklama, ek alanlar]
// ek: f özellik listesi, o ölçek, s sektör, d durum, u resmi ürün adresi, k ek kaynaklar, fiyat, fu fiyat sayfası, lisans, deneme
const L = 'https://www.logo.com.tr/urun/';
const URUNLER = [
  // Logo
  ['logo-tiger', 'logo', 'Logo Edge T-Series', 'Logo Edge', ['erp','muhasebe','uretim','stok','edonusum'], 'Muhasebe, finans, stok ve üretimi birleştiren modüler ERP.', { o: ['kobi','kurumsal'] }],
  ['logo-netsis', 'logo', 'Logo Edge N-Series', 'Logo Edge', ['erp','uretim','stok','edonusum'], 'Finans, stok ve üretim odaklı modüler ERP.', { o: ['kobi','kurumsal'] }],
  ['logo-edge-j', 'logo', 'Logo Edge J-Series', 'Logo Edge', ['erp'], 'Tarayıcıdan kullanılan, modüler ve entegre ERP.', { f: ['mobil','entegrasyon','raporlama','yerinde'], u: L+'logo-edge-j-series' }],
  ['logo-jplatform', 'logo', 'Logo j-Platform', 'Logo j-Platform', ['erp','muhasebe','ik'], 'Büyük ve çok şirketli yapılar için ERP platformu.', { o: ['kurumsal'] }],
  ['logo-tiger3-ent', 'logo', 'Logo Tiger 3 Enterprise', 'Logo Tiger', ['erp','muhasebe','uretim','stok'], 'Üretimden finansa, tedarikten sabit kıymete süreçleri yöneten ERP.', { f: ['muhasebe','finans','stok','uretim','cokSirket','yerinde'], u: L+'logo-tiger-3-enterprise' }],
  ['logo-netsis3-ent', 'logo', 'Logo Netsis 3 Enterprise', 'Logo Netsis', ['erp','uretim','stok'], 'Büyük işletmeler, holdingler ve ayrıntılı üretim planlaması yapan sanayi için ERP.', { f: ['finans','stok','uretim','cokSirket','entegrasyon','yerinde'], o: ['kurumsal'], s: ['uretim','ticaret'], u: L+'logo-netsis-3-enterprise' }],
  ['logo-tiger-wings-ent', 'logo', 'Logo Tiger Wings Enterprise', 'Logo Tiger', ['erp','uretim','stok'], 'Üretim, stok, finans ve dış ticaret süreçlerini yöneten ERP.', { f: ['finans','stok','uretim','yerinde'], u: L+'logo-tiger-wings-enterprise' }],
  ['logo-netsis-wings-ent', 'logo', 'Logo Netsis Wings Enterprise', 'Logo Netsis', ['erp','uretim','stok'], 'Merkezî yönetim, maliyet kontrolü ve ileri üretim planlama sunan ERP.', { f: ['finans','stok','uretim','cokSirket','yerinde'], u: L+'logo-netsis-wings-enterprise' }],
  ['logo-start3', 'logo', 'Logo Start 3', 'Logo Start', ['on-muhasebe','ticari','stok','edonusum'], 'Mikro ve küçük işletmeler için ön muhasebe ve stok programı.', { f: ['cari','stok','banka','edonusum','raporlama','yerinde'], o: ['mikro','kobi'], u: L+'logo-start-3' }],
  ['logo-isbasi', 'logo', 'Logo İşbaşı', 'Logo İşbaşı', ['on-muhasebe','edonusum','bulut','stok'], 'Mikro işletmeler için online ön muhasebe ve e-Fatura programı.', { f: ['fatura','cari','stok','banka','edonusum','mobil','bulut','raporlama'], o: ['mikro','kobi'], u: 'https://isbasi.com/', deneme: '14 gün', lisans: ['abonelik'], fiyat: 'Ön Muhasebe paketi 463 ₺ + KDV/ay (yıllık 5.550 ₺ + KDV)', fu: 'https://isbasi.com/' }],
  ['logo-edge-crm', 'logo', 'Logo Edge CRM', 'Logo Edge', ['crm'], 'Satış öncesi, satış ve satış sonrası süreçleri yöneten, Logo ERP ile entegre CRM.', { f: ['satis','pazarlama','musteri','mobil','entegrasyon'], o: ['kobi','kurumsal'], u: L+'logo-edge-crm' }],
  ['logo-edge-hr', 'logo', 'Logo Edge HR', 'Logo Edge', ['ik'], 'Performans, kariyer, eğitim ve bordro süreçleri için İK yazılımı.', { f: ['ik','bordro'], u: L+'logo-edge-hr' }],
  ['logo-bordro-plus', 'logo', 'Logo Bordro Plus', 'Logo Bordro', ['ik'], 'SGK süreçleri ve mevzuata uygun bordro programı.', { f: ['ik','bordro'], u: L+'logo-bordro-plus' }],
  ['logo-bi-navigator', 'logo', 'Logo Edge BI Navigator', 'Logo Edge', ['bi'], 'ERP ve farklı veri kaynaklarıyla çalışan iş analitiği ve pano yazılımı.', { f: ['raporlama','entegrasyon','mobil'], u: L+'logo-edge-bi-navigator' }],
  ['logo-wms', 'logo', 'Logo Edge WMS Platform', 'Logo Edge', ['stok'], 'Barkod, el terminali ve mobil kullanım destekli depo yönetimi.', { f: ['depo','stok','mobil','entegrasyon'], u: L+'logo-edge-wms-platform' }],
  ['logo-flow', 'logo', 'Logo Edge Flow', 'Logo Edge', ['proje'], 'İş akışlarını ve formları elektronik ortama taşıyan süreç yönetimi yazılımı.', { f: ['isakisi'], u: L+'logo-edge-flow' }],
  ['logo-diva-retail', 'logo', 'Logo Diva RETAIL', 'Logo Diva', ['perakende'], 'Mağazacılık, kampanya, mobil satış ve self check-out destekli perakende programı.', { f: ['pos','mobil'], s: ['perakende'], u: L+'logo-diva-retail' }],
  ['logo-mali-musavir', 'logo', 'Logo Mali Müşavir 3', 'Logo Mali Müşavir', ['muhasebe','ik'], 'Mali müşavirler için merkezî muhasebe, bordro ve iş takibi programı.', { f: ['muhasebe','bordro','raporlama','entegrasyon'], s: ['musavir'], u: L+'logo-mali-musavir-3' }],
  ['logo-go', 'logo', 'Logo GO', 'Logo GO', ['muhasebe','ticari'], 'Logo’nun güncel ürün listesinde bu ad yer almıyor.', { d: B }],
  ['logo-wings', 'logo', 'Logo Wings ERP', 'Logo Wings', ['erp'], 'Güncel Logo listesinde Tiger Wings ve Netsis Wings Enterprise adları yer alıyor.', { d: B }],
  // AKINSOFT
  ['wolvox', 'akinsoft', 'AKINSOFT WOLVOX ERP', 'WOLVOX', ['erp'], 'AKINSOFT’un ERP yazılımı.', { d: B }],
  ['wolvox-mrp', 'akinsoft', 'AKINSOFT WOLVOX MRP', 'WOLVOX', ['mrp','uretim'], 'AKINSOFT’un üretim planlama (MRP) yazılımı.', { d: B }],
  ['wolvox-crm', 'akinsoft', 'AKINSOFT WOLVOX CRM', 'WOLVOX', ['crm'], 'AKINSOFT’un müşteri ilişkileri yazılımı.', { d: B }],
  ['octoplus', 'akinsoft', 'OctoPlus ERP', 'OctoPlus', ['erp'], 'AKINSOFT ürün ailesindeki ERP yazılımı.', { d: B }],
  ['octocloud', 'akinsoft', 'AKINSOFT OctoCloud', 'OctoCloud', ['bulut'], 'AKINSOFT’un bulut tabanlı işletme yazılımı.', { d: B }],
  // Mikro
  ['mikro-run', 'mikro', 'Mikro Run', 'Mikro', ['erp'], 'Mikro’nun ürün karşılaştırma tablosunda yer alan ERP ürünü.', { u: 'https://www.mikro.com.tr/urun-karsilastirma/' }],
  ['mikro-jump', 'mikro', 'Mikro Jump', 'Mikro', ['erp','muhasebe','uretim','stok','edonusum'], 'Muhasebe, stok, üretim ve e-dönüşümü kapsayan ERP paketi.', { o: ['kobi'] }],
  ['mikro-fly', 'mikro', 'Mikro Fly', 'Mikro', ['erp'], 'Mikro’nun ürün karşılaştırma tablosunda yer alan ürün.', { u: 'https://www.mikro.com.tr/urun-karsilastirma/' }],
  // Diğer yerli ERP
  ['nebim-v3', 'nebim', 'Nebim V3', 'Nebim V3', ['erp','perakende','uretim','crm','ik'], 'Perakende, toptan ve üretim firmaları için modüler ERP.', { o: ['kobi','kurumsal'] }],
  ['liox', 'uyumsoft', 'Uyumsoft LioX ERP', 'Uyumsoft', ['erp','uretim','crm','ik','stok'], 'Finans, stok, üretim, CRM ve İK modülleri olan ERP.', {}],
  ['uyum-erp', 'uyumsoft', 'UyumERP', 'Uyumsoft', ['erp'], 'Uyumsoft’un ERP ürünü; güncel tanıtım LioX ERP adıyla yapılıyor.', { d: 'Aktif kullanımda, yeni satış durumu doğrulanmalı', u: 'https://www.uyumsoft.com/erp-programi' }],
  ['canias', 'ias', 'caniasERP', 'caniasERP', ['erp','uretim','mrp','crm','ik'], 'Üretim odaklı, API ve entegrasyon destekli kurumsal ERP.', { o: ['kurumsal'] }],
  ['sentez-live', 'sentez', 'Sentez Live ERP', 'Sentez Live', ['erp','crm','uretim','perakende'], 'CRM, üretim, tekstil, perakende ve otel-restoran çözümleri olan ERP; bulut ve mobil erişim.', { f: ['uretim','crm','ik','bulut','mobil'], s: ['uretim','perakende','hizmet'], u: 'https://www.sentez.com/' }],
  ['dia', 'dia', 'DİA Bulut ERP', 'DİA', ['erp','bulut'], 'DİA’nın bulut tabanlı ERP yazılımı.', { d: B }],
  ['workcube', 'workcube', 'Workcube ERP', 'Workcube', ['erp','crm','ik'], 'Workcube’ün ERP, CRM ve İK platformu.', { d: B }],
  ['abas', 'abas', 'abas ERP', 'abas', ['erp','uretim'], 'Üretim firmaları için ERP; bulut ve yerinde kurulum.', { o: ['kobi'] }],
  ['erp12', 'erp12', 'ERP12', 'ERP12', ['erp'], 'ERP yazılımı.', { d: B }],
  ['vega', 'vega', 'Vega ERP', 'Vega', ['erp'], 'Vega Yazılım’ın ERP ürünü.', { d: B }],
  // Muhasebe / ticari
  ['eta-sql', 'eta', 'ETA:SQL', 'ETA', ['muhasebe','ticari'], 'ETA’nın SQL tabanlı muhasebe ve ticari yazılımı.', { d: B }],
  ['eta-v8', 'eta', 'ETA:V8-SQL', 'ETA', ['muhasebe','ticari'], 'ETA’nın V8 serisi muhasebe ve ticari yazılımı.', { d: B }],
  ['luca-mmp', 'luca', 'Luca Mali Müşavir Paketi', 'Luca', ['muhasebe','bulut'], 'Meslek mensupları için web tabanlı merkezi muhasebe sistemi.', { f: ['muhasebe','bulut'], s: ['musavir'], u: 'https://www.luca.com.tr/Products/Index/5' }],
  ['luca-net', 'luca', 'Luca Net Ticari Yazılım', 'Luca', ['ticari','on-muhasebe','bulut'], 'Fatura, cari, stok, çek-senet ve banka ekstresi işlemlerini kapsayan ticari yazılım.', { f: ['fatura','cari','stok','banka','bulut','entegrasyon'], o: ['mikro','kobi'], u: 'https://www.luca.com.tr/Products/Index/6' }],
  ['luca-koza', 'luca', 'Luca Koza', 'Luca', ['ticari','erp'], 'Satın alma, satış, finans ve ithalat süreçlerine yönelik kurumsal ticari çözüm.', { f: ['fatura','finans','api','entegrasyon'], o: ['kobi','kurumsal'], u: 'https://www.luca.com.tr/Products/Index/7' }],
  ['orka-muhasebe', 'orka', 'Orka Muhasebe', 'Orka', ['muhasebe','edonusum'], 'Banka entegrasyonu ve e-Defter destekli muhasebe programı.', { f: ['muhasebe','banka','edonusum','entegrasyon'], s: ['musavir'], u: 'https://orka.com.tr/muhasebe-programi/' }],
  ['orka-iceberg', 'orka', 'Orka İceberg Ticari', 'Orka İceberg', ['ticari','edonusum'], 'Departmanlar arasında veri paylaşımı sağlayan entegre ticari yazılım.', { f: ['cari','stok','edonusum'], o: ['kobi'], u: 'https://orka.com.tr/orka-sql-ticari/', k: ['https://orka.com.tr/'] }],
  ['parasut', 'parasut', 'Paraşüt', 'Paraşüt', ['on-muhasebe','bulut','edonusum','stok'], 'Küçük işletmeler için fatura, cari, stok ve gelir-gider takibi.', { f: ['fatura','cari','stok','banka','edonusum','mobil','bulut','api','entegrasyon'], o: ['mikro','kobi'], u: 'https://www.parasut.com/on-muhasebe-programi', deneme: '14 gün', lisans: ['abonelik'], fu: 'https://www.parasut.com/on-muhasebe-fiyatlari' }],
  ['bizimhesap', 'bizimhesap', 'BizimHesap', 'BizimHesap', ['on-muhasebe','bulut'], 'Online ön muhasebe programı.', { d: B }],
  ['kolaybi', 'kolaybi', 'KolayBi Ofis', 'KolayBi', ['on-muhasebe','bulut','edonusum','stok'], 'Fatura, cari, stok, sipariş ve proje takibi yapan online ön muhasebe.', { f: ['fatura','cari','stok','banka','edonusum','mobil','bulut','raporlama','eticaret','entegrasyon'], o: ['mikro','kobi'], u: 'https://www.kolaybi.com/', deneme: '14 gün', lisans: ['abonelik'] }],
  ['bilsoft-bulut', 'bilsoft', 'Bilsoft Bulut Ön Muhasebe', 'Bilsoft', ['on-muhasebe','bulut','edonusum','stok'], 'Cari, stok, kasa-banka ve e-Fatura sunan bulut ön muhasebe.', { f: ['fatura','cari','stok','banka','edonusum','mobil','bulut'], o: ['mikro','kobi'], u: 'https://www.bilsoft.com/tr/urunler/bulut-muhasebe-programi', k: ['https://www.bilsoft.com/tr'], lisans: ['abonelik'], fiyat: '10.450 ₺/yıl (kampanyalı)', fu: 'https://www.bilsoft.com/tr' }],
  // CRM ve üretim (yerli)
  ['core-crm', 'core', 'Core CRM', 'Core', ['crm'], 'Satış, e-posta, müşteri portalı ve KVKK araçları içeren CRM.', { f: ['satis','pazarlama','musteri','eposta','bulut'], u: 'https://www.core.gen.tr/en/products/crm' }],
  ['tia-mes', 'teknopar', 'TIA MES', 'TIA Platform', ['uretim','bi'], 'Makine izleme, OEE, üretim planlama, kalite ve bakım modülleri olan MES.', { f: ['uretimPlan','oee','kalite','bakim','entegrasyon','raporlama'], s: ['uretim'], u: 'https://tia-platform.com/tr' }],
  // Uluslararası
  ['sap-b1', 'sap', 'SAP Business One', 'SAP', ['erp'], 'SAP’nin küçük ve orta ölçekli işletmelere yönelik ERP yazılımı.', { d: B, o: ['kobi'], u: 'https://www.sap.com/turkey/products/erp/business-one.html' }],
  ['sap-s4hana', 'sap', 'SAP S/4HANA', 'SAP', ['erp'], 'SAP’nin büyük kurumlara yönelik ERP yazılımı.', { d: B, o: ['kurumsal'], u: 'https://www.sap.com/turkey/products/erp/s4hana.html' }],
  ['dynamics-bc', 'ms', 'Microsoft Dynamics 365 Business Central', 'Dynamics 365', ['erp','uretim','stok','crm','proje'], 'Küçük ve orta ölçekli işletmeler için finans, satış, tedarik, üretim ve proje yönetimi.', { f: ['muhasebe','finans','stok','depo','uretim','crm','mobil','bulut','yerinde','raporlama'], o: ['kobi'], u: 'https://www.microsoft.com/tr-tr/dynamics-365/products/business-central', deneme: 'var', lisans: ['abonelik'], fiyat: 'Essentials 80 USD, Premium 110 USD (kullanıcı/ay, yıllık ödeme, vergi hariç)', fu: 'https://www.microsoft.com/tr-tr/dynamics-365/products/business-central/pricing' }],
  ['dynamics-finance', 'ms', 'Microsoft Dynamics 365 Finance', 'Dynamics 365', ['erp','muhasebe','bi'], 'Finansal yönetim, raporlama ve vergi süreçleri için kurumsal finans yazılımı.', { f: ['muhasebe','finans','raporlama','bulut'], o: ['kurumsal'], u: 'https://www.microsoft.com/tr-tr/dynamics-365/products/finance', deneme: 'var' }],
  ['dynamics-sales', 'ms', 'Microsoft Dynamics 365 Sales', 'Dynamics 365', ['crm'], 'Fırsat yönetimi, satış tahmini ve yapay zekâ destekli satış CRM’i.', { f: ['satis','musteri','mobil','raporlama','bulut'], o: ['kobi','kurumsal'], u: 'https://www.microsoft.com/tr-tr/dynamics-365/products/sales', deneme: 'var', lisans: ['abonelik'], fiyat: 'Professional 65 USD, Enterprise 105 USD, Premium 150 USD (kullanıcı/ay, yıllık ödeme, vergi hariç)', fu: 'https://www.microsoft.com/tr-tr/dynamics-365/products/sales/pricing' }],
  ['netsuite', 'oracle', 'Oracle NetSuite', 'NetSuite', ['erp','bulut'], 'Oracle’ın büyüyen işletmelere yönelik bulut ERP’si.', { d: B, u: 'https://www.netsuite.com/' }],
  ['oracle-fusion', 'oracle', 'Oracle Fusion Cloud ERP', 'Oracle Fusion', ['erp','muhasebe','proje'], 'Finans, satın alma, proje ve performans yönetimini kapsayan kurumsal bulut ERP.', { f: ['muhasebe','finans','bulut','raporlama'], o: ['kurumsal'], u: 'https://www.oracle.com/tr/erp/' }],
  ['odoo', 'odoo', 'Odoo ERP', 'Odoo', ['erp','muhasebe','crm','uretim','stok'], 'Uygulama uygulama kurulabilen açık kaynak ERP; bulutta veya indirilerek kullanılır.', { f: ['muhasebe','stok','uretim','crm','ik','eticaret','bulut','yerinde','api','cokSirket'], o: ['mikro','kobi','kurumsal'], deneme: 'var', lisans: ['abonelik','acik-kaynak'], fu: 'https://www.odoo.com/tr_TR/pricing' }],
  ['odoo-mrp', 'odoo', 'Odoo Üretim (MRP)', 'Odoo', ['mrp','uretim'], 'Ana üretim çizelgesi, iş emri, izlenebilirlik ve IoT destekli MRP uygulaması.', { f: ['mrp','uretimPlan','urunAgaci','entegrasyon','bulut'], s: ['uretim'], u: 'https://www.odoo.com/tr_TR/app/manufacturing', deneme: 'var', fu: 'https://www.odoo.com/tr_TR/pricing' }],
  ['odoo-crm', 'odoo', 'Odoo CRM', 'Odoo', ['crm'], 'Satış hunisi, müşteri adayı puanlama ve raporlama sunan açık kaynak CRM.', { f: ['satis','musteri','raporlama','entegrasyon','bulut'], u: 'https://www.odoo.com/tr_TR/app/crm', deneme: 'var', fu: 'https://www.odoo.com/tr_TR/pricing' }],
  ['ifs-cloud', 'ifs', 'IFS Cloud', 'IFS', ['erp','uretim'], 'IFS’in kurumsal ERP ve üretim platformu.', { d: B, o: ['kurumsal'] }],
  ['erpnext', 'frappe', 'ERPNext', 'ERPNext', ['erp','muhasebe','uretim','crm','stok','ik','proje','perakende'], 'Açık kaynak ERP: muhasebe, stok, üretim, CRM, İK, proje ve POS.', { f: ['muhasebe','stok','uretim','crm','ik','proje','pos','kalite','api','bulut'], u: 'https://frappe.io/erpnext', deneme: 'var', lisans: ['acik-kaynak'] }],
  ['zoho-books', 'zoho', 'Zoho Books', 'Zoho', ['muhasebe','bulut'], 'Alacak-borç, stok, proje ve raporlama sunan bulut muhasebe (İngilizce).', { f: ['muhasebe','fatura','stok','banka','proje','raporlama','mobil','bulut','api'], o: ['mikro','kobi'], u: 'https://www.zoho.com/books/', deneme: 'var', lisans: ['abonelik'] }],
  ['zoho-crm', 'zoho', 'Zoho CRM', 'Zoho', ['crm'], 'Satış operasyonlarını ve fırsatları yöneten bulut CRM.', { f: ['satis','musteri','mobil','bulut','entegrasyon'], u: 'https://www.zoho.com/crm/', deneme: 'var', lisans: ['abonelik'] }],
  ['salesforce-sales', 'salesforce', 'Salesforce Sales Cloud', 'Salesforce', ['crm'], 'Fırsat, satış tahmini ve gelir süreçleri için bulut satış CRM’i.', { f: ['satis','musteri','bulut'], u: 'https://www.salesforce.com/eu/sales/' }],
  ['hubspot-crm', 'hubspot', 'HubSpot CRM', 'HubSpot', ['crm'], 'Kişi, fırsat ve satış hattı yönetimi; ücretsiz başlangıç sürümü var.', { f: ['satis','musteri','eposta','mobil','raporlama','entegrasyon','bulut'], o: ['mikro','kobi'], u: 'https://www.hubspot.com/products/crm', deneme: 'Ücretsiz sürüm', lisans: ['abonelik'] }],
  ['pipedrive', 'pipedrive', 'Pipedrive', 'Pipedrive', ['crm'], 'Satış hattı odaklı CRM; Türkçe arayüzlü sitesi var.', { f: ['satis','musteri','eposta','whatsapp','mobil','api','bulut','raporlama'], o: ['mikro','kobi'], u: 'https://www.pipedrive.com/tr', deneme: '14 gün', lisans: ['abonelik'], fiyat: 'Lite 14, sonraki paketler 39, 59 ve 79 USD (kullanıcı/ay, yıllık ödeme)', fu: 'https://www.pipedrive.com/tr/pricing' }]
];
module.exports = { TARIH, A, B, KATEGORI, URETICI, URUNLER };
