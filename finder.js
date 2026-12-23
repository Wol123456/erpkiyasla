// finder.js — akıllı ERP keşif formu (veriler cihazınızdan çıkmaz)
(function () {
  const form = document.getElementById('kesif'), out = document.getElementById('oneriler');
  const q = new URLSearchParams(location.search).get('sektor');
  if (q && [...form.sektor.options].some(o => o.value === q)) form.sektor.value = q;
  const li = (a, bos) => a.length ? `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>` : `<p class="muted">${bos}</p>`;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(form), n = k => Number(f.get(k)) || 0;
    const c = { sektor: f.get('sektor'), calisan: n('calisan'), kullanici: n('kullanici'), uretim: f.get('uretim') === 'evet', sube: n('sube'), butce: n('butce'), kurulum: f.get('kurulum'), moduller: f.getAll('modul') };
    if (!c.sektor && !c.calisan && !c.moduller.length && !c.uretim) {
      out.innerHTML = '<p class="note">Öneri için en az sektör, çalışan sayısı veya bir modül seçin.</p>';
      return;
    }
    const r = Skor.oner(VENDORS, c);
    out.innerHTML = `<h2>Size en yakın 3 ERP</h2><p class="muted">Yüzde, girdiğiniz ölçütlerin kayıtlarımızla ne kadar örtüştüğünü gösterir; kalite puanı değildir.</p>
    <p><a class="btn btn-primary" href="karsilastir.html?urunler=${r.map(x => x.urun.id).join(',')}">Üçünü karşılaştır</a></p>
    <div class="results">${r.map((x, i) => `<article class="card result">
      <div class="result-head"><div><small>${i + 1}. öneri · ${x.urun.firma}</small><h3><a href="erp/${x.urun.id}.html">${x.urun.ad}</a></h3></div><div class="pct"><b>%${x.yuzde}</b><small>uygunluk</small></div></div>
      <h4>Neden önerildi / avantajlar</h4>${li(x.art, 'Eşleşen ölçüt yok.')}
      <h4>Dezavantajlar ve belirsizlikler</h4>${li(x.eksi, 'Kayıtlı bir belirsizlik yok.')}
      <h4>Doğrulayamadığımız özellikler</h4>${li(x.eksik, 'Seçtiğiniz modüllerin hepsi için kayıt var.')}
      <details><summary>Puan nasıl hesaplandı?</summary><table class="mini">${x.kalem.map(k => `<tr><td>${k.ad}</td><td>${Math.round(k.alinan * 10) / 10} / ${k.agirlik}</td></tr>`).join('')}</table></details>
      <a href="karsilastir.html?urunler=${r.map(y => y.urun.id).join(',')}">Karşılaştırmada gör →</a>
    </article>`).join('')}</div>`;
    out.scrollIntoView({ behavior: 'smooth' });
  });
})();
