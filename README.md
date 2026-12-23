# ERPKıyasla — erpkiyasla.com

Türkiye'deki ERP yazılımları için bağımsız keşif ve karşılaştırma rehberi. Sunucusu ve veritabanı yoktur (GitHub Pages).

## Güncelleme
1. Ürün bilgisi: `erp-data.js` — blog metni: `src/blog/` — sayfa düzeni: `src/build.js`
2. `node src/build.js` (HTML, sitemap ve robots.txt yeniden üretilir; HTML dosyalarını elle düzenlemeyin)
3. `node test/test.js`

## Veri kuralları
- Yalnızca resmi sayfadan okunan bilgi yazılır (`var` / `yok`, kaynak ve tarih). Bilinmeyen alan eklenmez.
- `ozellikler` alanı olmayan ürün karşılaştırma ve öneriye girmez.
- `sponsorlu` alanı sıralamayı etkilemez; sponsorlu içerik açıkça etiketlenir.

Yazı tipi: Manrope (SIL OFL, `assets/fonts/LICENSE`).
