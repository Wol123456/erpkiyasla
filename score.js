// score.js — etiketler, kategoriye özel karşılaştırma ölçütleri ve şeffaf eşleşme puanı
(function (root) {
  const ETIKET = { muhasebe: 'Muhasebe', finans: 'Finans', stok: 'Stok', depo: 'Depo', uretim: 'Üretim', crm: 'CRM', ik: 'İnsan kaynakları', eticaret: 'E-ticaret', edonusum: 'E-dönüşüm', mobil: 'Mobil uygulama', bulut: 'Bulut', yerinde: 'Yerinde kurulum', api: 'API', entegrasyon: 'Entegrasyon', raporlama: 'Raporlama', cokSirket: 'Çok şube / şirket',
    fatura: 'Fatura', cari: 'Cari hesap', banka: 'Kasa / banka', bordro: 'Bordro', satis: 'Satış fırsatı takibi', pazarlama: 'Pazarlama', musteri: 'Müşteri kayıtları', eposta: 'E-posta', whatsapp: 'WhatsApp', uretimPlan: 'Üretim planlama', mrp: 'Malzeme ihtiyaç planlama', urunAgaci: 'İzlenebilirlik', oee: 'OEE / makine izleme', kalite: 'Kalite yönetimi', bakim: 'Bakım yönetimi', proje: 'Proje yönetimi', pos: 'POS / kasa satışı', isakisi: 'İş akışı' };
  const SEKTOR = { uretim: 'Üretim', perakende: 'Perakende', ticaret: 'Toptan / ticaret', hizmet: 'Hizmet', musavir: 'Mali müşavirlik' };
  const OLCEK = { mikro: 'Mikro işletme', kobi: 'KOBİ', kurumsal: 'Kurumsal' };
  const LISANS = { abonelik: 'Abonelik', lisans: 'Lisans satın alma', 'acik-kaynak': 'Açık kaynak' };
  const DAGITIM = { bulut: 'Bulut', yerinde: 'Yerinde kurulum' };
  // Her kategori kendi ölçütleriyle karşılaştırılır; CRM, ERP ölçütleriyle değerlendirilmez.
  const OLCUT = {
    erp: ['muhasebe', 'finans', 'stok', 'depo', 'uretim', 'crm', 'ik', 'eticaret', 'edonusum', 'mobil', 'bulut', 'yerinde', 'api', 'entegrasyon', 'raporlama', 'cokSirket'],
    muhasebe: ['muhasebe', 'fatura', 'cari', 'banka', 'stok', 'edonusum', 'eticaret', 'raporlama', 'mobil', 'bulut', 'yerinde', 'api', 'entegrasyon'],
    crm: ['satis', 'musteri', 'pazarlama', 'eposta', 'whatsapp', 'raporlama', 'mobil', 'bulut', 'api', 'entegrasyon'],
    uretim: ['uretimPlan', 'mrp', 'uretim', 'urunAgaci', 'oee', 'kalite', 'bakim', 'stok', 'depo', 'mobil', 'entegrasyon', 'raporlama'],
    genel: ['ik', 'bordro', 'stok', 'depo', 'pos', 'proje', 'isakisi', 'edonusum', 'raporlama', 'mobil', 'bulut', 'entegrasyon', 'api']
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
  const api = { ETIKET, SEKTOR, OLCEK, LISANS, DAGITIM, OLCUT, AGIRLIK, adaylar, puanla, oner };
  if (typeof module !== 'undefined') module.exports = api; else root.Skor = api;
})(this);
