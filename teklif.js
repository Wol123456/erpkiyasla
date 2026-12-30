// teklif.js — detay talep formu: gönderim sayfadan ayrılmadan yapılır
(function () {
  const form = document.getElementById('teklif'), durum = document.getElementById('teklif-durum');
  const id = new URLSearchParams(location.search).get('urun');
  if (id && form.urun) { const o = [...form.urun.options].find(x => x.dataset.id === id); if (o) form.urun.value = o.value; }
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (form.botcheck.value) return;
    const b = form.querySelector('button');
    b.disabled = true; durum.textContent = 'Gönderiliyor…';
    try {
      const r = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!r.ok) throw 0;
      form.hidden = true;
      durum.textContent = 'Gönderiniz alındı. En kısa sürede sizinle iletişime geçeceğiz.';
    } catch { b.disabled = false; durum.textContent = 'Gönderilemedi. İnternet bağlantınızı kontrol edip yeniden deneyin.'; }
  });
})();
