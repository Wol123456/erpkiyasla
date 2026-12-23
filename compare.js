// compare.js — 2–4 ürün karşılaştırma
(function () {
  const { ETIKET, urunler } = Skor;
  const all = urunler(VENDORS), byId = new Map(all.map(p => [p.id, p]));
  const $ = s => document.querySelector(s);
  const q = new URLSearchParams(location.search).get('urunler');
  let secili = [...new Set((q || '').split(',').filter(id => byId.has(id)))].slice(0, 4);
  const durum = d => d === 'yok' ? '<span class="st st-y">✗ Yok · kaynaklı</span>' : d === 'kaynakli' ? '<span class="st st-k">✓ Var</span>' : d === 'dogrulanmadi' ? '<span class="st st-d">Var · doğrulanmadı</span>' : '<span class="st st-b">Bilinmiyor</span>';
  const bilin = t => t ? t : '<span class="st st-b">Bilinmiyor</span>';
  const link = (u, t) => u ? `<a href="${u}" rel="noopener" target="_blank">${t}</a>` : '<span class="st st-b">Bilinmiyor</span>';

  function satirlar(ps) {
    const rows = Object.keys(ETIKET).map(k => [ETIKET[k] === 'Mobil' ? 'Mobil uygulama' : ETIKET[k] === 'Bulut' ? 'Bulut desteği' : ETIKET[k], ps.map(p => p.ozellikler[k]), ps.map(p => durum(p.ozellikler[k]))]);
    rows.push(['Lisans', ps.map(p => p.lisans), ps.map(p => bilin(p.lisans))]);
    rows.push(['Fiyat', ps.map(p => p.fiyat), ps.map(p => p.fiyat ? `${p.fiyat} ${link(p.fiyatKaynagi, 'Kaynak')}` : (p.fiyatKaynagi ? link(p.fiyatKaynagi, 'Resmi fiyat sayfası') : '<span class="st st-b">Bilinmiyor</span>'))]);
    rows.push(['Teknik destek', ps.map(p => p.teknikDestek), ps.map(p => bilin(p.teknikDestek))]);
    rows.push(['Resmi kaynak', ps.map(() => 0), ps.map(p => link(p.resmiSite, 'Siteyi aç'))]);
    rows.push(['Son doğrulama', ps.map(() => 0), ps.map(p => bilin(p.sonDogrulama && p.sonDogrulama.split('-').reverse().join('.')))]);
    return rows;
  }

  function ciz() {
    document.querySelectorAll('[data-id]').forEach(b => b.setAttribute('aria-pressed', secili.includes(b.dataset.id)));
    $('#sayac').textContent = `${secili.length} / 4 seçildi`;
    history.replaceState(null, '', secili.length ? `?urunler=${secili.join(',')}` : location.pathname);
    const ok = secili.length >= 2;
    $('#sonuc').hidden = !ok; $('#bos').hidden = ok;
    if (!ok) return;
    const ps = secili.map(id => byId.get(id)), sadece = $('#fark').checked;
    const govde = satirlar(ps).map(([ad, ham, html]) => {
      const farkli = new Set(ham).size > 1;
      if (sadece && !farkli) return '';
      return `<tr class="${farkli ? 'diff' : ''}"><th scope="row">${ad}</th>${html.map(h => `<td>${h}</td>`).join('')}</tr>`;
    }).join('');
    $('#tablo').innerHTML = `<thead><tr><th scope="col">Kriter</th>${ps.map(p => `<th scope="col"><a href="erp/${p.id}.html">${p.ad}</a><small>${p.firma}</small></th>`).join('')}</tr></thead><tbody>${govde}</tbody>`;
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
  $('#fark').addEventListener('change', ciz);
  $('#yazdir').addEventListener('click', () => window.print());
  $('#paylas').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(location.href); $('#durum').textContent = 'Bağlantı kopyalandı.'; }
    catch { $('#durum').textContent = 'Adres çubuğundaki bağlantıyı kopyalayabilirsiniz.'; }
  });
  ciz();
})();
