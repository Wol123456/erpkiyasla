// score.js — etiketler, kategoriye özel karşılaştırma ölçütleri ve şeffaf eşleşme puanı
(function (root) {
  // [anahtar, ad, grup] — kaynak: src/ozellik-listesi.js (build.js katalog.js içine yazar)
  const OZ = typeof module !== 'undefined' ? require('./src/ozellik-listesi.js').L.map(o => o.slice(0, 3)) : KATALOG.ozellikler;
  const GRUP = { fin: 'Muhasebe ve finans', satis: 'Satış ve CRM', stok: 'Stok ve depo', uretim: 'Üretim ve proje', ik: 'İK ve perakende', tek: 'Dijital ve teknik' };
  const ETIKET = Object.fromEntries(OZ.map(o => [o[0], o[1]]));
  const SEKTOR = { uretim: 'Üretim', perakende: 'Perakende', ticaret: 'Toptan / ticaret', hizmet: 'Hizmet', musavir: 'Mali müşavirlik' };
  const OLCEK = { mikro: 'Mikro işletme', kobi: 'KOBİ', kurumsal: 'Kurumsal' };
  const LISANS = { abonelik: 'Abonelik', lisans: 'Lisans satın alma', 'acik-kaynak': 'Açık kaynak' };
  const DAGITIM = { bulut: 'Bulut', yerinde: 'Yerinde kurulum' };
  // Her kategori kendi ölçütleriyle karşılaştırılır (her listede en az 30 özellik).
  const sec = (gruplar, ek = []) => OZ.filter(o => gruplar.includes(o[2]) || ek.includes(o[0])).map(o => o[0]);
  const OLCUT = {
    erp: sec(['fin', 'satis', 'stok', 'uretim', 'ik', 'tek']),
    muhasebe: sec(['fin', 'tek'], ['stok', 'teklif', 'siparis', 'eticaret', 'pos', 'bordro']),
    crm: sec(['satis', 'tek'], ['fatura', 'doviz', 'stok', 'proje']),
    uretim: sec(['uretim', 'stok', 'tek'], ['maliyet', 'satinalma', 'siparis']),
    genel: sec(['fin', 'satis', 'stok', 'uretim', 'ik', 'tek'])
  };
  const AGIRLIK = { modul: 80, sektor: 20 };
  const adaylar = list => list.filter(p => p.ozellikler && p.kategoriler.includes('erp'));

  function puanla(p, c) {
    const istenen = [...new Set(c.moduller || [])];
    const var_ = istenen.filter(m => p.ozellikler[m] === 'var');
    const yok = istenen.filter(m => p.ozellikler[m] === 'yok');
    const sor = istenen.filter(m => !p.ozellikler[m]);
    const kalem = [];
    if (istenen.length) kalem.push({ ad: `İhtiyaç eşleşmesi (${var_.length}/${istenen.length})`, agirlik: AGIRLIK.modul, alinan: AGIRLIK.modul * var_.length / istenen.length });
    const sektor = !!c.sektor && (p.sektorler || []).includes(c.sektor);
    if (c.sektor) kalem.push({ ad: 'Sektör', agirlik: AGIRLIK.sektor, alinan: sektor ? AGIRLIK.sektor : 0 });
    const toplam = kalem.reduce((t, k) => t + k.agirlik, 0);
    const alinan = kalem.reduce((t, k) => t + k.alinan, 0);
    return { urun: p, yuzde: toplam ? Math.round(100 * alinan / toplam) : 0, kalem, var: var_, yok, sor, sektor };
  }
  // Sıralama: puan, sonra ürün adı. Sponsorluk hiçbir yerde kullanılmaz.
  function oner(list, c, adet = 3) {
    return adaylar(list).map(p => puanla(p, c)).filter(x => x.yuzde > 0)
      .sort((a, b) => b.yuzde - a.yuzde || a.urun.ad.localeCompare(b.urun.ad, 'tr')).slice(0, adet);
  }
  const api = { GRUP, OZ, ETIKET, SEKTOR, OLCEK, LISANS, DAGITIM, OLCUT, AGIRLIK, adaylar, puanla, oner };
  if (typeof module !== 'undefined') module.exports = api; else root.Skor = api;
})(this);
