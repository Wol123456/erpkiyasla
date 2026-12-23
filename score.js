// score.js — şeffaf eşleşme puanı (tarayıcı ve testlerde ortak)
(function (root) {
  const ETIKET = { muhasebe: 'Muhasebe', finans: 'Finans', stok: 'Stok', depo: 'Depo', uretim: 'Üretim', crm: 'CRM', ik: 'İnsan kaynakları', eticaret: 'E-ticaret', edonusum: 'E-dönüşüm', mobil: 'Mobil uygulama', bulut: 'Bulut desteği', yerinde: 'Yerinde kurulum', api: 'API', entegrasyon: 'Entegrasyon', raporlama: 'Raporlama', cokSirket: 'Çok şube / şirket' };
  const SEKTOR = { uretim: 'Üretim', perakende: 'Perakende', ticaret: 'Toptan / Ticaret' };
  const AGIRLIK = { modul: 80, sektor: 20 };
  const tum = vendors => vendors.flatMap(v => v.urunler.map(p => ({ ...p, firma: v.firma })));
  const urunler = vendors => tum(vendors).filter(p => p.ozellikler);

  function puanla(p, c) {
    const istenen = [...new Set(c.moduller || [])];
    const var_ = istenen.filter(m => p.ozellikler[m] === 'var');
    const yok = istenen.filter(m => p.ozellikler[m] === 'yok');
    const sor = istenen.filter(m => !p.ozellikler[m]);
    const kalem = [];
    if (istenen.length) kalem.push({ ad: `İhtiyaç eşleşmesi (${var_.length}/${istenen.length})`, agirlik: AGIRLIK.modul, alinan: AGIRLIK.modul * var_.length / istenen.length });
    const sektor = !!c.sektor && p.sektorler.includes(c.sektor);
    if (c.sektor) kalem.push({ ad: 'Sektör', agirlik: AGIRLIK.sektor, alinan: sektor ? AGIRLIK.sektor : 0 });
    const toplam = kalem.reduce((t, k) => t + k.agirlik, 0);
    const alinan = kalem.reduce((t, k) => t + k.alinan, 0);
    return { urun: p, yuzde: toplam ? Math.round(100 * alinan / toplam) : 0, kalem, var: var_, yok, sor, sektor };
  }

  // Sıralama: puan, sonra ürün adı. Sponsorluk hiçbir yerde kullanılmaz.
  function oner(vendors, c, adet = 3) {
    return urunler(vendors).map(p => puanla(p, c)).filter(x => x.yuzde > 0)
      .sort((a, b) => b.yuzde - a.yuzde || a.urun.ad.localeCompare(b.urun.ad, 'tr')).slice(0, adet);
  }

  const api = { ETIKET, SEKTOR, AGIRLIK, tum, urunler, puanla, oner };
  if (typeof module !== 'undefined') module.exports = api; else root.Skor = api;
})(this);
