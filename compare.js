// compare.js — kategoriye özel 2–4 ürün karşılaştırma
(function () {
  const { ETIKET, OZ, GRUP, OLCEK, LISANS, DAGITIM, OLCUT } = Skor;
  const byId = new Map(KATALOG.urunler.filter(p => p.ozellikler).map(p => [p.id, p])), kat = new Map(KATALOG.kategoriler.map(k => [k.id, k]));
  const $ = s => document.querySelector(s);
  const q = new URLSearchParams(location.search);
  let secili = [...new Set((q.get('urunler') || '').split(',').filter(id => byId.has(id)))].slice(0, 4);
  // Kategori: adresten, yoksa seçili ürünlerin ortak kategorisinden, yoksa ERP
  const ortak = () => secili.length ? [...kat.keys()].find(k => secili.every(id => byId.get(id).kategoriler.includes(k))) : null;
  let kategori = kat.has(q.get('kategori')) ? q.get('kategori') : ortak() || (secili.length ? byId.get(secili[0]).kategoriler[0] : 'erp');
  secili = secili.filter(id => byId.get(id).kategoriler.includes(kategori));
  const isaret = on => on ? '<span class="ok" role="img" aria-label="Var">✓</span>' : '<span class="yok" role="img" aria-label="Yok veya belirtilmiyor">—</span>';
  const grupAdi = new Map(OZ.map(o => [o[0], GRUP[o[2]]]));

  // Bir satır yalnızca seçili ürünlerin hepsinde bilgi varsa gösterilir
  function satirlar(ps) {
    const rows = [['Üretici', p => p.uretici], ['Satış durumu', p => p.durum]];
    const ekle = (ad, al) => { if (ps.every(p => al(p))) rows.push([ad, al]); };
    ekle('Hedef ölçek', p => p.olcek && p.olcek.map(o => OLCEK[o]).join(', '));
    ekle('Kullanım', p => p.dagitim && p.dagitim.map(d => DAGITIM[d]).join(', '));
    ekle('Lisans', p => p.lisansNot || (p.lisans && p.lisans.map(l => LISANS[l]).join(', ')));
    ekle('Ücretsiz deneme', p => p.deneme && (p.deneme === 'var' ? 'Var' : p.deneme));
    if (ps.some(p => p.ucret)) {
      rows.push(['Fiyat', p => p.ucret ? `${p.ucret.net}<br><small>${p.ucret.paket}</small>` : 'Fiyat için sorunuz']);
      rows.push(['İlk yıl tutarı', p => (p.ucret && p.ucret.yil) || '—']);
    }
    // Platform ve bağlantı: biri bile biliniyorsa satır gösterilir
    for (const [ad, alan, adlar] of [['Çalıştığı yer', 'platform', KATALOG.platform], ['Bağlandığı hizmetler', 'baglanti', KATALOG.baglanti]])
      if (ps.some(p => p[alan])) rows.push([ad, p => p[alan] ? p[alan].map(k => adlar[k]).join(', ') : 'Belirtilmiyor']);
    let son = '';
    for (const k of OLCUT[kat.get(kategori).grup]) {
      if (grupAdi.get(k) !== son) rows.push([son = grupAdi.get(k), null]);
      rows.push([ETIKET[k], p => isaret(p.ozellikler[k] === 'var')]);
    }
    const form = $('#tablo').dataset.teklif;
    rows.push(['Ayrıntı', p => `<a href="${p.sayfa}">Ürün detayı</a>${form ? ` · <a href="${form}?urun=${p.id}">Detay iste</a>` : ''}`]);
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
    const olcut = OLCUT[kat.get(kategori).grup];
    const rows = satirlar(ps).map(([ad, al]) => {
      if (!al) return `<tr class="grup"><th colspan="${ps.length + 1}" scope="colgroup">${ad}</th></tr>`;
      const html = ps.map(al), farkli = new Set(html.map(h => h.replace(/<a .*?<\/a>/g, ''))).size > 1;
      if (sadece && !farkli) return '';
      return `<tr class="${farkli ? 'diff' : ''}"><th scope="row">${ad}</th>${html.map(h => `<td>${h}</td>`).join('')}</tr>`;
    });
    // Fark görünümünde altı boş kalan grup başlıklarını at
    const govde = rows.filter((r, i) => !r.startsWith('<tr class="grup"') || (rows.slice(i + 1).find(x => x) || '<tr class="grup"').indexOf('<tr class="grup"') !== 0).join('');
    $('#fark-ozet').innerHTML = ps.map(p => {
      const yalniz = olcut.filter(k => p.ozellikler[k] === 'var' && ps.every(x => x === p || x.ozellikler[k] !== 'var'));
      return `<div class="card"><h3>${p.ad}</h3><p class="eyebrow">Yalnız bunda yazan özellikler</p><p>${yalniz.length ? yalniz.map(k => ETIKET[k]).join(', ') : 'Yok'}</p></div>`;
    }).join('');
    $('#tablo').style.setProperty('--n', ps.length);
    $('#tablo').innerHTML = `<thead><tr><th scope="col">${olcut.length} özellik</th>${ps.map(p => {
      const n = olcut.filter(k => p.ozellikler[k] === 'var').length;
      return `<th scope="col"><a href="${p.sayfa}">${p.ad}</a><span class="skor"><i style="width:${Math.round(100 * n / olcut.length)}%"></i></span><small>${n} / ${olcut.length} belirtilmiş</small></th>`;
    }).join('')}</tr></thead><tbody>${govde}</tbody>`;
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
