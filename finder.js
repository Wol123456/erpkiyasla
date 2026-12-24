// finder.js — akıllı ERP keşif formu (veriler cihazınızdan çıkmaz)
(function () {
  const form = document.getElementById('kesif'), out = document.getElementById('oneriler');
  const q = new URLSearchParams(location.search).get('sektor');
  if (q && [...form.sektor.options].some(o => o.value === q)) form.sektor.value = q;
  const ad = a => a.map(m => Skor.ETIKET[m]).join(', ');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(form);
    const c = { sektor: f.get('sektor'), moduller: f.getAll('modul') };
    if (!c.sektor && !c.moduller.length) {
      out.innerHTML = '<p class="note">Sektör veya en az bir ihtiyaç seçin.</p>';
      return;
    }
    const r = Skor.oner(KATALOG.urunler, c);
    if (!r.length) { out.innerHTML = '<p class="note">Bu seçimle eşleşen ürün yok.</p>'; return; }
    const karsi = r.length > 1 ? `karsilastir.html?kategori=erp&urunler=${r.map(x => x.urun.id).join(',')}` : '';
    out.innerHTML = `<h2>Size en yakın ERP'ler</h2><p class="muted">Yüzde, seçtiklerinizin firmanın resmi sayfasındaki bilgilerle örtüşme oranıdır; kalite puanı değildir.</p>
    ${karsi ? `<p><a class="btn btn-primary" href="${karsi}">Karşılaştır</a></p>` : ''}
    <div class="results">${r.map((x, i) => `<article class="card result">
      <div class="result-head"><div><small>${i + 1}. öneri · ${x.urun.uretici}</small><h3><a href="${x.urun.sayfa}">${x.urun.ad}</a></h3></div><div class="pct"><b>%${x.yuzde}</b><small>eşleşme</small></div></div>
      ${x.var.length ? `<h4>Karşıladığı ihtiyaçlar</h4><p>${ad(x.var)}</p>` : ''}
      ${x.sektor ? `<h4>Sektör</h4><p>${Skor.SEKTOR[c.sektor]} firmalarını hedefliyor.</p>` : ''}
      ${x.yok.length ? `<h4>Pakette olmayan</h4><p>${ad(x.yok)}</p>` : ''}
      ${x.sor.length ? `<h4>Teklif görüşmesinde sorun</h4><p>${ad(x.sor)}</p>` : ''}
      ${out.dataset.teklif ? `<p><a class="btn btn-primary btn-sm" href="${out.dataset.teklif}?urun=${x.urun.id}">Detay iste</a></p>` : ''}
      <details><summary>Nasıl hesaplandı?</summary><table class="mini">${x.kalem.map(k => `<tr><td>${k.ad}</td><td>${Math.round(k.alinan)} / ${k.agirlik}</td></tr>`).join('')}</table></details>
    </article>`).join('')}</div>`;
    out.scrollIntoView({ behavior: 'smooth' });
  });
})();
