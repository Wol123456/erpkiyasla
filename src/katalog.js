// urunler.js + kanit.json (her ✓ için kaynak cümlesi) + erp-data.js (not ve lisans bilgisi) → ürün listesi
const VENDORS = require('../erp-data.js');
const { TARIH, A, Y, ALT, KATEGORI, URETICI, URUNLER, BIRLESEN } = require('./urunler.js');
const KANIT = require('./kanit.json');
const EK = require('./platform.json');
const FIYAT = require('./fiyat.json');
const tl = n => n.toLocaleString('tr-TR', { maximumFractionDigits: 2 });
const DONEM = { yil: '/ yıl', ay: '/ ay', ilk: 'ilk alım', 'kullanici-ay': '/ kullanıcı / ay' };
const KDV = { haric: '+ KDV', dahil: 'KDV dahil', yok: 'KDV belirtilmemiş' };
// net: firmanın yazdığı tutar. ilkYil: TL fiyatlarda ilk yıl ödenecek tutar (KDV hariç yazılmışsa %20 eklenir). Döviz çevrilmez.
function ucretYap(f) {
  if (!f) return undefined;
  const carp = f.donem === 'ay' ? 12 : 1;
  const ilkYil = f.para === 'TL' ? Math.round(f.tutar * carp * (f.kdv === 'haric' ? 1.2 : 1)) : undefined;
  const net = `${tl(f.tutar)} ${f.para === 'TL' ? '₺' : f.para}${f.kdv === 'haric' ? ' + KDV' : ''} ${DONEM[f.donem]}`;
  const yil = ilkYil === undefined ? undefined : `${f.donem === 'ay' ? '≈ ' : ''}${tl(ilkYil)} ₺${f.kdv === 'yok' ? ' (KDV belirtilmemiş)' : ' (KDV dahil)'}`;
  return { ...f, net, ilkYil, yil, kdvAd: KDV[f.kdv] };
}
const PLATFORM = { web: 'Web tarayıcısı', windows: 'Windows', macos: 'macOS', linux: 'Linux', ios: 'iOS', android: 'Android', mobil: 'Mobil uygulama' };
const BAGLANTI = { okc: 'Yazar kasa / ÖKC POS', trendyol: 'Trendyol', hepsiburada: 'Hepsiburada', whatsapp: 'WhatsApp' };
const eski = new Map(VENDORS.flatMap(v => v.urunler).map(p => [p.id, p]));
const H = { efatura: ['h1', 'h2'], eirsaliye: ['h3'], edefter: ['h4'], edonusum: ['h1'] };
const GRUP_SAYFA = Object.fromEntries(KATEGORI.slice(0, 11).flatMap(k => k.alt.map(a => [a, k.id])));

const urunler = URUNLER.map(([id, uk, ad, aile, ana, ikincil, aciklama, ek]) => {
  const e = eski.get(id) || {}, kanit = KANIT[id];
  const [uretici, ureticiUrl] = URETICI[uk];
  const durum = ek.d || A, guven = ek.g || 'yuksek';
  const ozellikler = kanit && durum !== Y ? Object.fromEntries(Object.keys(kanit.ozellik).map(k => [k, 'var'])) : undefined;
  if (id === 'mikro-jump') Object.assign(ozellikler, { crm: 'yok', ik: 'yok' });
  const url = durum === Y ? undefined : ek.u || e.resmiSite || ureticiUrl;
  const alt = [...new Set([ana, ...ikincil.split(' ').filter(Boolean), ...Object.keys(ozellikler || {}).flatMap(k => ozellikler[k] === 'var' && H[k] || [])])];
  const dagitim = ['bulut', 'yerinde'].filter(k => (ozellikler || {})[k] === 'var' || k === 'bulut' && alt.includes('a3'));
  const kategoriler = [...new Set([GRUP_SAYFA[ana], ...KATEGORI.filter(k => k.alt.some(a => alt.includes(a))).map(k => k.id), ...(dagitim.includes('bulut') ? ['bulut'] : [])])];
  const kaynaklar = url ? [...new Set([kanit && kanit.url, url, ...(guven === 'yuksek' ? (e.kaynaklar || []).map(k => k.url) : [])].filter(Boolean))].map(u => ({ url: u, tarih: TARIH })) : undefined;
  const p = {
    id, ureticiKimlik: uk, uretici, ureticiUrl, ad, aile, ana, ikincil: alt.slice(1), kategoriler, aciklama, durum, guven, url,
    kaynakTipi: durum === Y ? 'yok' : guven === 'orta' ? 'arama-ozeti' : id === 'mikro-jump' || id === 'mikro-run' || id === 'mikro-fly' ? 'karsilastirma-tablosu' : 'urun-sayfasi',
    olcek: ek.o, sektorler: [...new Set([...(e.sektorler || []), ...(ek.s || [])])],
    platform: durum === Y ? undefined : Object.keys((EK[id] || {}).platform || {}), baglanti: durum === Y ? undefined : Object.keys((EK[id] || {}).baglanti || {}),
    ucret: durum === Y ? undefined : ucretYap(FIYAT[id]),
    ozellikler, moduller: ek.m, dagitim, lisans: ek.lisans, lisansNot: e.lisans, deneme: ek.deneme,
    not: e.not, kaynaklar, sonDogrulama: kaynaklar ? TARIH : undefined,
    sayfa: (eski.has(id) ? 'erp/' : 'urun/') + id + '.html'
  };
  return JSON.parse(JSON.stringify(p, (k, v) => Array.isArray(v) && !v.length ? undefined : v));
});
for (const id of eski.keys()) if (!urunler.some(p => p.id === id) && !BIRLESEN.some(b => b.id === id)) throw new Error('katalogda eksik eski kayıt: ' + id);
for (const id of Object.keys(FIYAT)) if (!urunler.some(p => p.id === id)) throw new Error('fiyat.json: bilinmeyen ürün ' + id);
for (const id of Object.keys(EK)) if (!urunler.some(p => p.id === id)) throw new Error('platform.json: bilinmeyen ürün ' + id);
module.exports = { PLATFORM, BAGLANTI, EK, ALT, KATEGORI, urunler, BIRLESEN, KANIT, DURUM_BELIRSIZ: Y };
