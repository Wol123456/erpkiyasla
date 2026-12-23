// app.js — menü, ürün arama ve liste filtresi
(function () {
  const t = document.querySelector('.menu-btn'), m = document.getElementById('menu');
  if (t) t.addEventListener('click', () => t.setAttribute('aria-expanded', m.classList.toggle('open')));
  const ara = document.querySelector('[data-filter]');
  if (!ara) return;
  const items = [...document.querySelectorAll('[data-search]')], bos = document.getElementById('arama-bos');
  const sek = document.querySelector('[data-sector]');
  const norm = s => s.toLocaleLowerCase('tr');
  const q = new URLSearchParams(location.search);
  if (q.get('q')) ara.value = q.get('q');
  if (sek && q.get('sektor')) sek.value = q.get('sektor');
  function uygula() {
    let n = 0;
    for (const el of items) {
      const ok = norm(el.dataset.search).includes(norm(ara.value.trim())) && (!sek || !sek.value || el.dataset.sectors.split(' ').includes(sek.value));
      el.hidden = !ok; if (ok) n++;
    }
    bos.hidden = n > 0;
  }
  ara.addEventListener('input', uygula);
  if (sek) sek.addEventListener('change', uygula);
  uygula();
})();
