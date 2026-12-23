# ERPKıyasla — erpkiyasla.com

Türkiye'deki ERP, muhasebe, CRM, MRP ve işletme yazılımları için bağımsız keşif ve karşılaştırma rehberi. Sunucusu ve veritabanı yoktur (GitHub Pages).

## Güncelleme
1. Ürün ve kategori: `src/urunler.js` (eski doğrulanmış ERP kayıtları `erp-data.js` içinde kalır, `src/katalog.js` ikisini birleştirir) — blog: `src/blog/` — sayfalar: `src/build.js`
2. `node src/build.js` (HTML, `katalog.js`, sitemap ve robots.txt yeniden üretilir; elle düzenlemeyin)
3. `NODE_PATH=$(npm root -g) node test/test.js`

## Veri kuralları
- Özellik listesi `src/ozellik-listesi.js`; ürün eşleşmeleri `src/ozellikler.json` (resmi sayfa metninde anahtar kelime taraması). “—” sayfada belirtilmiyor demektir.
- Fiyat yayınlanmaz.
- Resmi sayfası teyit edilemeyen ürün “Satış durumu belirsiz” olur; özellik taşımaz.
- Her ürün ayrı kayıttır; üretici adı ürün adından ayrı tutulur.
- Sponsorlu yerleşim yoktur.

Yazı tipi: Manrope (SIL OFL, `assets/fonts/LICENSE`).
