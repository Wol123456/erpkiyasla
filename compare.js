// compare.js — kategoriye özel 2–4 ürün karşılaştırma
(function () {
  const { ETIKET, OLCEK, LISANS, DAGITIM, OLCUT } = Skor;
  const byId = new Map(KATALOG.urunler.map(p => [p.id, p])), kat = new Map(KATALOG.kategoriler.map(k => [k.id, k]));
  const $ = s => document.querySelector(s);
  const q = new URLSearchParams(location.search);
  let secili = [...new Set((q.get('urunler') || '').split(',').filter(id => byId.has(id)))].slice(0, 4);
  // Kategori: adresten, yoksa seçili ürünlerin ortak kategorisinden, yoksa ERP
  const ortak = () => secili.length ? [...kat.keys()].find(k => secili.every(id => byId.get(id).kategoriler.includes(k))) : null;
  let kategori = kat.has(q.get('kategori')) ? q.get('kategori') : ortak() || (secili.length ? byId.get(secili[0]).kategoriler[0] : 'erp');
  secili = secili.filter(id => byId.get(id).kategoriler.includes(kategori));
  const link = (u, t) => `<a href="${u}" rel="noopener" target="_blank">${t}</a>`;
  const durum = d => d === 'var' ? '<span class="st st-k">✓ Var</span>' : '<span class="st st-y">✗ Yok</span>';

  // Bir satır yalnızca seçili ürünlerin hepsinde bilgi varsa gösterilir
  function satirlar(ps) {
    const rows = [['Üretici', p => p.uretici], ['Satış durumu', p => p.durum]];
    const ekle = (ad, al) => { if (ps.every(p => al(p))) rows.push([ad, al]); };
    ekle('Hedef ölçek', p => p.olcek && p.olcek.map(o => OLCEK[o]).join(', '));
    ekle('Kullanım', p => p.dagitim && p.dagitim.map(d => DAGITIM[d]).join(', '));
    ekle('Lisans', p => p.lisansNot || (p.lisans && p.lisans.map(l => LISANS[l]).join(', ')));
    ekle('Ücretsiz deneme', p => p.deneme && (p.deneme === 'var' ? 'Var' : p.deneme));
    for (const k of OLCUT[kat.get(kategori).grup]) if (ps.every(p => p.ozellikler && p.ozellikler[k])) rows.push([ETIKET[k], p => durum(p.ozellikler[k])]);
    rows.push(['Fiyat', p => p.fiyat ? `${p.fiyat}. ${link(p.fiyatKaynagi, 'Resmi fiyat sayfası')}` : p.fiyatKaynagi ? link(p.fiyatKaynagi, 'Resmi fiyat sayfası') : 'Teklif alın']);
    rows.push(['Resmi sayfa', p => p.url ? link(p.url, 'Sayfayı aç') : '—']);
    return rows;
  }

  function ciz() {
    $('#kategori').value = kategori;
    document.querySelectorAll('[data-kats]').forEach(b => { b.hidden = !b.dataset.kats.split(' ').includes(kategori); b.setAttribute('aria-pressed', secili.includes(b.dataset.id)); });
    $('#sayac').textContent = `${secili.length} / 4 seçildi`;
    history.replaceState(null, '', `?kategori=${kategori}${secili.length ? `&urunler=${secili.join(',')}` : ''}`);
    const ok = secili.length >= 2;
    $('#sonuc').hidden = !ok; $('#bos').hidden = ok;
    if (!ok) return;
    const ps = secili.map(id => byId.get(id)), sadece = $('#fark').checked;
    const govde = satirlar(ps).map(([ad, al]) => {
      const html = ps.map(al), farkli = new Set(html.map(h => h.replace(/<a .*?<\/a>/g, ''))).size > 1;
      if (sadece && !farkli) return '';
      return `<tr class="${farkli ? 'diff' : ''}"><th scope="row">${ad}</th>${html.map(h => `<td>${h}</td>`).join('')}</tr>`;
    }).join('');
    $('#tablo').innerHTML = `<thead><tr><th scope="col">Ölçüt</th>${ps.map(p => `<th scope="col"><a href="${p.sayfa}">${p.ad}</a></th>`).join('')}</tr></thead><tbody>${govde}</tbody>`;
  }

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-id]');
    if (!b) return;
    const id = b.dataset.id;
    if (secili.includes(id)) secili = secili.filter(x => x !== id);
    else if (secili.length < 4) secili.push(id);
    else { $('#durum').textContent = 'En fazla 4 ürün seçilebilir. Önce birini kaldırın.'; return; }
    $('#durum').textContent = '';
    ciz();
  });
  $('#kategori').addEventListener('change', e => { kategori = e.target.value; secili = secili.filter(id => byId.get(id).kategoriler.includes(kategori)); ciz(); });
  $('#fark').addEventListener('change', ciz);
  $('#yazdir').addEventListener('click', () => window.print());
  $('#paylas').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(location.href); $('#durum').textContent = 'Bağlantı kopyalandı.'; }
    catch { $('#durum').textContent = 'Adres çubuğundaki bağlantıyı kopyalayabilirsiniz.'; }
  });
  ciz();
})();
