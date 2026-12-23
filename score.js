// score.js — şeffaf uygunluk puanı (tarayıcı ve testlerde ortak)
(function (root) {
  const ETIKET = { muhasebe: 'Muhasebe', finans: 'Finans', stok: 'Stok', depo: 'Depo', uretim: 'Üretim', crm: 'CRM', ik: 'İnsan kaynakları', eticaret: 'E-ticaret', edonusum: 'E-dönüşüm', mobil: 'Mobil', bulut: 'Bulut', api: 'API', entegrasyon: 'Entegrasyon', raporlama: 'Raporlama' };
  const SEKTOR = { uretim: 'Üretim', ticaret: 'Toptan / Ticaret', perakende: 'Perakende', 'e-ticaret': 'E-ticaret', 'restoran-otel': 'Restoran / Otel', hizmet: 'Hizmet', 'savunma-havacilik': 'Savunma / Havacılık' };
  const OLCEK = { mikro: '1–9 çalışan', kucuk: '10–49 çalışan', orta: '50–249 çalışan', buyuk: '250+ çalışan' };
  const DEGER = { kaynakli: 1, dogrulanmadi: 0.7, bilinmiyor: 0 };
  const AGIRLIK = { modul: 55, sektor: 15, olcek: 15, kurulum: 10, sube: 5 };
  const band = n => n < 10 ? 'mikro' : n < 50 ? 'kucuk' : n < 250 ? 'orta' : 'buyuk';
  const urunler = vendors => vendors.flatMap(v => v.urunler.map(p => ({ ...p, firma: v.firma, renk: v.renk })));

  function puanla(p, c) {
    const moduller = [...new Set([...(c.moduller || []), ...(c.uretim ? ['uretim'] : [])])];
    const kalem = [];
    const art = [], eksi = [], eksik = [];
    const ekle = (ad, agirlik, oran) => kalem.push({ ad, agirlik, alinan: agirlik * oran });
    if (moduller.length) {
      ekle('Modül uyumu', AGIRLIK.modul, moduller.reduce((t, m) => t + DEGER[p.ozellikler[m]], 0) / moduller.length);
      for (const m of moduller) {
        const d = p.ozellikler[m];
        if (d === 'kaynakli') art.push(`${ETIKET[m]}: resmi kaynakta görüldü`);
        else if (d === 'dogrulanmadi') art.push(`${ETIKET[m]}: kayıtlarımızda var (doğrulanmadı)`);
        else eksik.push(ETIKET[m]);
      }
    }
    if (c.sektor) {
      const ok = p.sektorler.includes(c.sektor);
      ekle('Sektör uyumu', AGIRLIK.sektor, ok ? 0.7 : 0);
      (ok ? art : eksi).push(ok ? `${SEKTOR[c.sektor]} sektörü hedefleniyor (doğrulanmadı)` : `${SEKTOR[c.sektor]} sektörüne özel bilgi yok`);
    }
    if (c.calisan > 0) {
      const b = band(c.calisan), ok = p.olcek.includes(b);
      ekle('Ölçek uyumu', AGIRLIK.olcek, ok ? 0.7 : 0);
      (ok ? art : eksi).push(ok ? `${OLCEK[b]} ölçeğine hitap ediyor (doğrulanmadı)` : `${OLCEK[b]} ölçeği hedef kitlesinde görünmüyor`);
    }
    if (c.kurulum === 'bulut' || c.kurulum === 'yerinde') {
      const d = p.ozellikler[c.kurulum], ad = c.kurulum === 'bulut' ? 'Bulut' : 'Yerinde kurulum';
      ekle('Kurulum tercihi', AGIRLIK.kurulum, DEGER[d]);
      if (d === 'bilinmiyor') eksi.push(`${ad} seçeneği bilinmiyor`);
    }
    if (c.sube > 1) {
      const d = p.ozellikler.cokSirket;
      ekle('Çok şube / şirket', AGIRLIK.sube, DEGER[d]);
      if (d === 'bilinmiyor') eksi.push('Çok şube / şirket desteği bilinmiyor');
    }
    const toplam = kalem.reduce((t, k) => t + k.agirlik, 0);
    const alinan = kalem.reduce((t, k) => t + k.alinan, 0);
    if (c.butce > 0) eksi.push('Bütçe uyumu hesaplanamadı: doğrulanmış fiyat yok');
    if (c.kullanici >= 25 && p.id === 'workcube') art.push('Sunucu bazlı sınırsız kullanıcı lisansı (resmi kaynak)');
    else if (c.kullanici > 0) eksi.push(`${c.kullanici} kullanıcı için lisans koşulu bilinmiyor`);
    const kaynakli = moduller.filter(m => p.ozellikler[m] === 'kaynakli').length;
    return { urun: p, yuzde: toplam ? Math.round(100 * alinan / toplam) : 0, kalem, art, eksi, eksik, kaynakli };
  }

  // Sıralama: puan, sonra kaynaklı özellik sayısı, sonra ad. Sponsorluk hiçbir yerde kullanılmaz.
  function oner(vendors, c, adet = 3) {
    return urunler(vendors).map(p => puanla(p, c))
      .sort((a, b) => b.yuzde - a.yuzde || b.kaynakli - a.kaynakli || a.urun.ad.localeCompare(b.urun.ad, 'tr'))
      .slice(0, adet);
  }

  const api = { ETIKET, SEKTOR, OLCEK, AGIRLIK, urunler, puanla, oner };
  if (typeof module !== 'undefined') module.exports = api; else root.Skor = api;
})(this);
