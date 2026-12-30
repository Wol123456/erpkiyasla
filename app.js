// app.js — menü, katalog arama/filtre/sıralama, karşılaştırmaya ekleme
(function () {
  const t = document.querySelector('.menu-btn'), m = document.getElementById('menu');
  if (t) t.addEventListener('click', () => t.setAttribute('aria-expanded', m.classList.toggle('open')));

  // Çözümler açılır menüsü: fareyle üzerine gelince CSS açar; dokunma ve klavye için tıklama
  const drop = document.querySelector('.drop');
  if (drop) {
    const btn = drop.querySelector('.drop-btn');
    const ac = on => { drop.classList.toggle('open', on); btn.setAttribute('aria-expanded', on); };
    btn.addEventListener('click', () => ac(!drop.classList.contains('open')));
    drop.addEventListener('click', e => { if (e.target.closest('.drop-menu a')) ac(false); });
    document.addEventListener('click', e => { if (!drop.contains(e.target)) ac(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && drop.classList.contains('open')) { ac(false); btn.focus(); } });
  }

  // Karşılaştırma sepeti (yalnızca bu sekmede tutulur)
  const bar = document.getElementById('sepet');
  if (bar) {
    let sepet = [];
    try { sepet = JSON.parse(sessionStorage.getItem('sepet')) || []; } catch {}
    const yaz = () => {
      try { sessionStorage.setItem('sepet', JSON.stringify(sepet)); } catch {}
      document.querySelectorAll('[data-ekle]').forEach(b => {
        const on = sepet.includes(b.dataset.ekle);
        b.setAttribute('aria-pressed', on); b.textContent = on ? '✓ Listede' : 'Karşılaştırmaya ekle';
      });
      bar.hidden = !sepet.length;
      bar.querySelector('span').textContent = `${sepet.length} ürün seçildi (en fazla 4)`;
      const a = bar.querySelector('a');
      a.href = bar.dataset.hedef + '?urunler=' + sepet.join(',');
      a.hidden = sepet.length < 2;
    };
    document.addEventListener('click', e => {
      const b = e.target.closest('[data-ekle]');
      if (b) {
        const id = b.dataset.ekle;
        if (sepet.includes(id)) sepet = sepet.filter(x => x !== id);
        else if (sepet.length < 4) sepet.push(id);
      } else if (e.target.closest('#sepet-sil')) sepet = [];
      else return;
      yaz();
    });
    yaz();
  }

  const form = document.getElementById('filtre');
  if (!form) return;
  const liste = document.getElementById('liste'), items = [...liste.children];
  const bos = document.getElementById('arama-bos'), sayi = document.getElementById('sayi');
  const norm = s => s.toLocaleLowerCase('tr');
  const q = new URLSearchParams(location.search);
  for (const el of form.elements) {
    if (!el.name || !q.has(el.name)) continue;
    if (el.type === 'checkbox') el.checked = q.getAll(el.name).includes(el.value); else el.value = q.get(el.name);
  }
  const karsilastir = {
    ad: (a, b) => a.dataset.ad.localeCompare(b.dataset.ad, 'tr'),
    uretici: (a, b) => a.dataset.uretici.localeCompare(b.dataset.uretici, 'tr') || karsilastir.ad(a, b),
    ucuz: (a, b) => (a.dataset.fiyat === '') - (b.dataset.fiyat === '') || a.dataset.fiyat - b.dataset.fiyat || karsilastir.ad(a, b),
    pahali: (a, b) => (a.dataset.fiyat === '') - (b.dataset.fiyat === '') || b.dataset.fiyat - a.dataset.fiyat || karsilastir.ad(a, b),
    onerilen: (a, b) => b.dataset.puan - a.dataset.puan || a.dataset.sira - b.dataset.sira
  };
  function uygula() {
    const f = new FormData(form);
    const ara = norm((f.get('q') || '').trim()).split(/\s+/).filter(Boolean);
    const ozellik = f.getAll('ozellik');
    let n = 0;
    for (const el of items) {
      const d = el.dataset, has = (alan, v) => !v || (d[alan] || '').split(' ').includes(v);
      const ok = ara.every(k => d.search.includes(k)) && (!f.get('uretici') || d.uretici === f.get('uretici'))
        && ['kategori', 'sektor', 'olcek', 'dagitim', 'platform', 'baglanti', 'fiyatgrup', 'lisans', 'durum'].every(a => has(a, f.get(a)))
        && (!f.get('deneme') || d.deneme === '1') && (!f.get('puan') || +d.puan >= +f.get('puan')) && ozellik.every(o => has('ozellik', o));
      el.hidden = !ok; if (ok) n++;
    }
    items.sort(karsilastir[f.get('sirala')] || karsilastir.onerilen).forEach(el => liste.appendChild(el));
    sayi.textContent = `${n} ürün`;
    bos.hidden = n > 0;
  }
  [...form.elements].forEach(el => el.addEventListener('input', uygula));
  form.addEventListener('submit', e => { e.preventDefault(); uygula(); });
  form.addEventListener('reset', () => setTimeout(uygula));
  uygula();

  // Telefon ve tablette filtreler kapalı başlar; ürünler hemen görünür
  const panel = document.querySelector('.filter-toggle'), dar = matchMedia('(max-width: 980px)');
  const ayarla = () => { panel.open = !dar.matches; };
  dar.addEventListener('change', ayarla);
  ayarla();
})();
