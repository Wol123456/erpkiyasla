# ERPKıyasla — erpkiyasla.com

Türkiye'deki ERP, muhasebe, CRM, MRP ve işletme yazılımları için bağımsız keşif ve karşılaştırma rehberi. Sunucusu ve veritabanı yoktur (GitHub Pages).

## Güncelleme
1. Ürün ve kategori: `src/urunler.js` (eski doğrulanmış ERP kayıtları `erp-data.js` içinde kalır, `src/katalog.js` birleştirir) — blog: `src/blog/` — sayfalar: `src/build.js`
2. `node src/build.js` (HTML, `katalog.js`, sitemap ve robots.txt yeniden üretilir; elle düzenlemeyin)
3. `NODE_PATH=$(npm root -g) node test/test.js`

## Detay talep formu ve dış bağlantılar
- Sayfalarda site dışına bağlantı yoktur (test bunu denetler). Kaynak adresleri `src/` içinde tutulur.
- Form `src/form.js` içine servis adresi yazılınca açılır; boşken “Detay iste” düğmeleri üretilmez. Denemek için: `FORM_URL=/gonder node src/build.js && FORM_URL=/gonder node test/test.js`.

## Veri kuralları
- Kategori mimarisi A–K `src/urunler.js` içindedir; her ürünün tek bir ana kategorisi vardır.
- ✓ işareti yalnızca `src/kanit.json` içinde kaynak cümlesi varsa gösterilir. Yeni ✓ eklerken cümleyi ve adresi yazın. “—” sayfada belirtilmiyor demektir.
- Satış durumu: Aktif satışta / Aktif ürün, satış kanalı doğrulanmalı / Satış durumu doğrulanamadı / Satıştan kaldırılmış / Desteği sona ermiş.
- Veri güveni: yüksek (resmî sayfa okundu), orta (yalnızca resmî alan adından arama özeti; özellik verilmez), düşük.
- Üretilen veri dosyası: `veri/urunler.json`.
- Fiyat yayınlanmaz. Modül, ayrı ürün gibi listelenmez. Sponsorlu yerleşim yoktur.

Yazı tipi: Manrope (SIL OFL, `assets/fonts/LICENSE`). `assets/logos/` içindeki simgeler üreticilerin kendi sitelerinden alınmıştır; markalar sahiplerine aittir.
