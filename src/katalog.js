// erp-data.js (mevcut doğrulanmış kayıtlar) + urunler.js → düz ürün listesi
const VENDORS = require('../erp-data.js');
const { TARIH, A, B, KATEGORI, URETICI, URUNLER } = require('./urunler.js');
const eski = new Map(VENDORS.flatMap(v => v.urunler).map(p => [p.id, p]));

const urunler = URUNLER.map(([id, uk, ad, aile, kategoriler, aciklama, ek]) => {
  const e = eski.get(id) || {};
  const [uretici, ureticiUrl] = URETICI[uk];
  const ozellikler = e.ozellikler ? { ...e.ozellikler } : ek.f ? Object.fromEntries(ek.f.map(k => [k, 'var'])) : undefined;
  const url = ek.u || e.resmiSite || ureticiUrl;
  const durum = ek.d || A;
  const kaynaklar = e.kaynaklar || (durum !== B && url ? [url, ...(ek.k || [])].map(u => ({ url: u, tarih: TARIH })) : undefined);
  const dagitim = ozellikler ? ['bulut', 'yerinde'].filter(k => ozellikler[k] === 'var') : [];
  const p = {
    id, uretici, ureticiUrl, ad, aile, kategoriler, aciklama, durum, url,
    olcek: ek.o, sektorler: [...new Set([...(e.sektorler || []), ...(ek.s || [])])],
    ozellikler, dagitim, lisans: ek.lisans, lisansNot: e.lisans, deneme: ek.deneme,
    fiyat: ek.fiyat || e.fiyat, fiyatKaynagi: ek.fu || e.fiyatKaynagi, not: e.not, kaynaklar,
    sonDogrulama: kaynaklar ? e.sonDogrulama || TARIH : undefined,
    sayfa: (eski.has(id) ? 'erp/' : 'urun/') + id + '.html'
  };
  return JSON.parse(JSON.stringify(p, (k, v) => Array.isArray(v) && !v.length ? undefined : v));
});
for (const id of eski.keys()) if (!urunler.some(p => p.id === id)) throw new Error('katalogda eksik eski kayıt: ' + id);
module.exports = { KATEGORI, urunler, DURUM_BELIRSIZ: B };
