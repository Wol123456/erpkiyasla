// Detay talep formu. Sitede sunucu olmadığı için gönderimler bir form servisine gider.
// url boşken form sayfası ve “Detay iste” düğmeleri üretilmez. anahtar: servisin istediği herkese açık form anahtarı (gizli parola değil).
module.exports = { url: process.env.FORM_URL || '', anahtar: process.env.FORM_KEY || '' };
