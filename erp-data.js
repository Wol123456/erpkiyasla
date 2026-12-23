// erp-data.js — ERPKıyasla standart ürün verisi
// Durumlar: "kaynakli" (resmi sayfa açılıp okundu) | "yok" (firma yok diyor) | "dogrulanmadi" (eski kayıt, teyit edilmedi) | "bilinmiyor"
// Kural: kaynak yoksa fiyat, puan, yorum veya istatistik yazılmaz. sponsorlu alanı sıralamayı ETKİLEMEZ.
const VENDORS = [
 {
  "firma": "Logo Yazılım",
  "renk": "#0D2B5E",
  "urunler": [
   {
    "id": "logo-tiger",
    "ad": "Logo Edge T-Series",
    "kisa": "ET",
    "sponsorlu": false,
    "resmiSite": "https://www.logo.com.tr/urun/logo-edge-t-series",
    "olcek": [
     "orta",
     "buyuk"
    ],
    "kurulum": "On-premise / Hibrit",
    "sektorler": [
     "uretim",
     "ticaret"
    ],
    "ozellikler": {
     "muhasebe": "kaynakli",
     "finans": "kaynakli",
     "stok": "kaynakli",
     "depo": "dogrulanmadi",
     "uretim": "kaynakli",
     "crm": "dogrulanmadi",
     "ik": "dogrulanmadi",
     "eticaret": "bilinmiyor",
     "edonusum": "kaynakli",
     "mobil": "kaynakli",
     "bulut": "bilinmiyor",
     "api": "bilinmiyor",
     "entegrasyon": "bilinmiyor",
     "raporlama": "kaynakli",
     "yerinde": "kaynakli",
     "cokSirket": "dogrulanmadi"
    },
    "digerModuller": [
     "Satış & Sipariş",
     "Satın Alma",
     "Proje Takibi",
     "App-in-App Ekosistemi",
     "Çok Dilli Destek"
    ],
    "lisans": "Basic, Standard ve Enterprise paketler; kullanıcı artırımı ve bazı modüller ayrıca ücretli",
    "fiyat": null,
    "teknikDestek": null,
    "fiyatKaynagi": "https://cdn.logo.com.tr/Files/logocomtr/Uploads/Documents/logo-edge-t-series-basic-fiyat-listesi.pdf",
    "kaynaklar": [
     {
      "url": "https://www.logo.com.tr/urun/logo-edge-t-series",
      "tarih": "2026-12-23"
     },
     {
      "url": "https://www.logo.com.tr/logo-a-z-urunler",
      "tarih": "2026-12-23"
     }
    ],
    "sonDogrulama": "2026-12-23",
    "not": "Logo'nun eski Tiger 3 ürün adresi artık bu ürünün sayfasına yönleniyor. Logo'nun ürün listesinde ayrıca Tiger 3 Enterprise yer alıyor."
   },
   {
    "id": "logo-go",
    "ad": "Logo GO",
    "kisa": "GO",
    "sponsorlu": false,
    "not": "Logo'nun güncel ürün listesinde Logo GO yer almıyor; eski GO Wings adresi Logo Edge T-Series sayfasına yönleniyor. Aşağıdakiler eski kayıttır.",
    "resmiSite": "https://www.logo.com.tr/logo-a-z-urunler",
    "olcek": [
     "kucuk"
    ],
    "kurulum": "On-premise / Web",
    "sektorler": [],
    "ozellikler": {
     "muhasebe": "dogrulanmadi",
     "finans": "dogrulanmadi",
     "stok": "dogrulanmadi",
     "depo": "bilinmiyor",
     "uretim": "bilinmiyor",
     "crm": "bilinmiyor",
     "ik": "bilinmiyor",
     "eticaret": "bilinmiyor",
     "edonusum": "dogrulanmadi",
     "mobil": "bilinmiyor",
     "bulut": "dogrulanmadi",
     "api": "bilinmiyor",
     "entegrasyon": "bilinmiyor",
     "raporlama": "dogrulanmadi",
     "yerinde": "dogrulanmadi",
     "cokSirket": "bilinmiyor"
    },
    "digerModuller": [
     "Satış & Sipariş",
     "Satın Alma",
     "Cari Hesap",
     "Çek / Senet"
    ],
    "lisans": null,
    "fiyat": null,
    "teknikDestek": null,
    "fiyatKaynagi": null,
    "kaynaklar": [],
    "sonDogrulama": null
   },
   {
    "id": "logo-netsis",
    "ad": "Logo Edge N-Series",
    "kisa": "EN",
    "sponsorlu": false,
    "not": "Logo'nun eski Netsis Wings ürün adresi artık bu ürünün sayfasına yönleniyor. Logo'nun ürün listesinde Netsis 3 Enterprise ve Netsis Wings Enterprise da yer alıyor.",
    "resmiSite": "https://www.logo.com.tr/urun/logo-edge-n-series",
    "olcek": [
     "orta",
     "buyuk"
    ],
    "kurulum": "On-premise / Web",
    "sektorler": [],
    "ozellikler": {
     "muhasebe": "dogrulanmadi",
     "finans": "kaynakli",
     "stok": "kaynakli",
     "depo": "dogrulanmadi",
     "uretim": "kaynakli",
     "crm": "bilinmiyor",
     "ik": "dogrulanmadi",
     "eticaret": "bilinmiyor",
     "edonusum": "kaynakli",
     "mobil": "kaynakli",
     "bulut": "bilinmiyor",
     "api": "bilinmiyor",
     "entegrasyon": "bilinmiyor",
     "raporlama": "kaynakli",
     "yerinde": "kaynakli",
     "cokSirket": "dogrulanmadi"
    },
    "digerModuller": [
     "Satış",
     "Satın Alma",
     "Dış Ticaret"
    ],
    "lisans": "Basic, Standard ve Enterprise paketler; kullanıcı artırımı ve bazı modüller ayrıca ücretli",
    "fiyat": null,
    "teknikDestek": null,
    "fiyatKaynagi": "https://cdn.logo.com.tr/Files/logocomtr/Uploads/Documents/logo-edge-n-series-basic-fiyat-listesi.pdf",
    "kaynaklar": [
     {
      "url": "https://www.logo.com.tr/urun/logo-edge-n-series",
      "tarih": "2026-12-23"
     }
    ],
    "sonDogrulama": "2026-12-23"
   },
   {
    "id": "logo-jplatform",
    "ad": "Logo j-Platform",
    "kisa": "JP",
    "sponsorlu": false,
    "resmiSite": "https://www.logo.com.tr/urun/logo-j-platform",
    "olcek": [
     "orta",
     "buyuk"
    ],
    "kurulum": "Web Tabanlı",
    "sektorler": [],
    "ozellikler": {
     "muhasebe": "kaynakli",
     "finans": "kaynakli",
     "stok": "dogrulanmadi",
     "depo": "dogrulanmadi",
     "uretim": "kaynakli",
     "crm": "bilinmiyor",
     "ik": "kaynakli",
     "eticaret": "bilinmiyor",
     "edonusum": "kaynakli",
     "mobil": "dogrulanmadi",
     "bulut": "dogrulanmadi",
     "api": "bilinmiyor",
     "entegrasyon": "kaynakli",
     "raporlama": "bilinmiyor",
     "yerinde": "bilinmiyor",
     "cokSirket": "kaynakli"
    },
    "digerModuller": [
     "Satış",
     "Satın Alma",
     "Bayilik Yönetimi",
     "Web Tabanlı Erişim"
    ],
    "lisans": "Firma \"esnek lisanslama ve barındırma seçenekleri\" belirtiyor",
    "fiyat": null,
    "teknikDestek": null,
    "fiyatKaynagi": null,
    "kaynaklar": [
     {
      "url": "https://www.logo.com.tr/urun/logo-j-platform",
      "tarih": "2026-12-23"
     }
    ],
    "sonDogrulama": "2026-12-23"
   },
   {
    "id": "logo-wings",
    "ad": "Logo Wings ERP",
    "kisa": "LW",
    "sponsorlu": false,
    "not": "Logo'nun güncel ürün listesinde bu adla bir ürün yok (Tiger Wings Enterprise ve Netsis Wings Enterprise var). Aşağıdakiler eski kayıttır.",
    "resmiSite": "https://www.logo.com.tr/logo-a-z-urunler",
    "olcek": [
     "orta",
     "buyuk"
    ],
    "kurulum": "Web Tabanlı",
    "sektorler": [],
    "ozellikler": {
     "muhasebe": "dogrulanmadi",
     "finans": "dogrulanmadi",
     "stok": "dogrulanmadi",
     "depo": "dogrulanmadi",
     "uretim": "dogrulanmadi",
     "crm": "dogrulanmadi",
     "ik": "dogrulanmadi",
     "eticaret": "bilinmiyor",
     "edonusum": "dogrulanmadi",
     "mobil": "dogrulanmadi",
     "bulut": "dogrulanmadi",
     "api": "bilinmiyor",
     "entegrasyon": "bilinmiyor",
     "raporlama": "bilinmiyor",
     "yerinde": "bilinmiyor",
     "cokSirket": "dogrulanmadi"
    },
    "digerModuller": [
     "Satın Alma",
     "Web Tabanlı",
     "Tedarik Zinciri"
    ],
    "lisans": null,
    "fiyat": null,
    "teknikDestek": null,
    "fiyatKaynagi": null,
    "kaynaklar": [],
    "sonDogrulama": null
   }
  ]
 },
 {
  "firma": "AKINSOFT",
  "renk": "#0F6E56",
  "urunler": [
   {
    "id": "wolvox",
    "ad": "Wolvox ERP",
    "kisa": "WV",
    "sponsorlu": false,
    "resmiSite": "https://akinsoft.com/program/akinsoft-wolvox-erp-programi-erp-mrp-on-muhasebe--woo9",
    "olcek": [
     "kucuk"
    ],
    "kurulum": "On-premise",
    "sektorler": [
     "perakende",
     "ticaret"
    ],
    "ozellikler": {
     "muhasebe": "dogrulanmadi",
     "finans": "dogrulanmadi",
     "stok": "dogrulanmadi",
     "depo": "dogrulanmadi",
     "uretim": "dogrulanmadi",
     "crm": "bilinmiyor",
     "ik": "dogrulanmadi",
     "eticaret": "bilinmiyor",
     "edonusum": "dogrulanmadi",
     "mobil": "bilinmiyor",
     "bulut": "bilinmiyor",
     "api": "bilinmiyor",
     "entegrasyon": "bilinmiyor",
     "raporlama": "bilinmiyor",
     "yerinde": "dogrulanmadi",
     "cokSirket": "bilinmiyor"
    },
    "digerModuller": [
     "Satış & Sipariş",
     "Satın Alma",
     "Barkod / POS",
     "Seri / Lot Takibi",
     "Fiyat Listesi Yönetimi"
    ],
    "lisans": null,
    "fiyat": null,
    "teknikDestek": null,
    "fiyatKaynagi": null,
    "kaynaklar": [],
    "sonDogrulama": null,
    "not": "Firmanın sitesi otomatik erişimi reddettiği için özellikler bu turda doğrulanamadı."
   },
   {
    "id": "octoplus",
    "ad": "OctoPlus ERP",
    "kisa": "OP",
    "sponsorlu": false,
    "resmiSite": "https://www.akinsoft.com.tr",
    "olcek": [
     "mikro",
     "kucuk"
    ],
    "kurulum": "On-premise",
    "sektorler": [],
    "ozellikler": {
     "muhasebe": "dogrulanmadi",
     "finans": "dogrulanmadi",
     "stok": "dogrulanmadi",
     "depo": "bilinmiyor",
     "uretim": "bilinmiyor",
     "crm": "bilinmiyor",
     "ik": "bilinmiyor",
     "eticaret": "bilinmiyor",
     "edonusum": "dogrulanmadi",
     "mobil": "bilinmiyor",
     "bulut": "bilinmiyor",
     "api": "bilinmiyor",
     "entegrasyon": "bilinmiyor",
     "raporlama": "bilinmiyor",
     "yerinde": "dogrulanmadi",
     "cokSirket": "bilinmiyor"
    },
    "digerModuller": [
     "Satış & Faturalama",
     "Cari Hesap"
    ],
    "lisans": null,
    "fiyat": null,
    "teknikDestek": null,
    "fiyatKaynagi": null,
    "kaynaklar": [],
    "sonDogrulama": null,
    "not": "Firmanın sitesi otomatik erişimi reddettiği için özellikler bu turda doğrulanamadı."
   }
  ]
 },
 {
  "firma": "Mikro Yazılım",
  "renk": "#185FA5",
  "urunler": [
   {
    "id": "mikro-fly",
    "ad": "Mikro Fly",
    "kisa": "MFly",
    "sponsorlu": false,
    "resmiSite": "https://www.mikro.com.tr/urun-karsilastirma/",
    "olcek": [
     "mikro"
    ],
    "kurulum": "On-premise / Bulut",
    "sektorler": [],
    "ozellikler": {
     "muhasebe": "dogrulanmadi",
     "finans": "dogrulanmadi",
     "stok": "dogrulanmadi",
     "depo": "bilinmiyor",
     "uretim": "bilinmiyor",
     "crm": "bilinmiyor",
     "ik": "bilinmiyor",
     "eticaret": "bilinmiyor",
     "edonusum": "dogrulanmadi",
     "mobil": "bilinmiyor",
     "bulut": "dogrulanmadi",
     "api": "bilinmiyor",
     "entegrasyon": "bilinmiyor",
     "raporlama": "bilinmiyor",
     "yerinde": "dogrulanmadi",
     "cokSirket": "bilinmiyor"
    },
    "digerModuller": [
     "Satış",
     "Cari Hesap"
    ],
    "lisans": null,
    "fiyat": null,
    "teknikDestek": null,
    "fiyatKaynagi": null,
    "kaynaklar": [],
    "sonDogrulama": null,
    "not": "Mikro'nun karşılaştırma tablosunda sütun başlıkları ile içerik tutarsız göründüğü için bu ürünün özellikleri henüz doğrulanmadı."
   },
   {
    "id": "mikro-jump",
    "ad": "Mikro Jump",
    "kisa": "MJump",
    "sponsorlu": false,
    "resmiSite": "https://www.mikro.com.tr/urun-karsilastirma/",
    "olcek": [
     "kucuk"
    ],
    "kurulum": "On-premise / Bulut",
    "sektorler": [],
    "ozellikler": {
     "muhasebe": "kaynakli",
     "finans": "kaynakli",
     "stok": "kaynakli",
     "depo": "bilinmiyor",
     "uretim": "kaynakli",
     "crm": "yok",
     "ik": "yok",
     "eticaret": "kaynakli",
     "edonusum": "kaynakli",
     "mobil": "bilinmiyor",
     "bulut": "dogrulanmadi",
     "api": "bilinmiyor",
     "entegrasyon": "bilinmiyor",
     "raporlama": "bilinmiyor",
     "yerinde": "dogrulanmadi",
     "cokSirket": "bilinmiyor"
    },
    "digerModuller": [
     "Satış & Sipariş",
     "Satın Alma",
     "Bütçe Kontrolü",
     "Parti / Lot / Seri",
     "Hizmet Sözleşmeleri"
    ],
    "lisans": "Kiralama veya lisans; 20 kullanıcıya kadar ek lisans",
    "fiyat": "Ana paket ₺52.650, yenileme ₺21.950 (firmanın fiyat listesi, 23.12.2026; e-dönüşüm, üretim gibi modüller ayrıca ücretli; KDV durumu sayfada belirtilmemiş)",
    "teknikDestek": null,
    "fiyatKaynagi": "https://www.mikro.com.tr/fiyat-listesi/",
    "kaynaklar": [
     {
      "url": "https://www.mikro.com.tr/urun-karsilastirma/",
      "tarih": "2026-12-23"
     },
     {
      "url": "https://www.mikro.com.tr/fiyat-listesi/",
      "tarih": "2026-12-23"
     }
    ],
    "sonDogrulama": "2026-12-23",
    "not": "Üretim, firmanın tablosunda \"Temel Üretim\" olarak geçiyor."
   },
   {
    "id": "mikro-run",
    "ad": "Mikro Run (ERP)",
    "kisa": "MRun",
    "sponsorlu": false,
    "resmiSite": "https://www.mikro.com.tr/urun-karsilastirma/",
    "olcek": [
     "orta",
     "buyuk"
    ],
    "kurulum": "On-premise / Bulut",
    "sektorler": [
     "uretim"
    ],
    "ozellikler": {
     "muhasebe": "dogrulanmadi",
     "finans": "dogrulanmadi",
     "stok": "dogrulanmadi",
     "depo": "dogrulanmadi",
     "uretim": "dogrulanmadi",
     "crm": "bilinmiyor",
     "ik": "dogrulanmadi",
     "eticaret": "bilinmiyor",
     "edonusum": "dogrulanmadi",
     "mobil": "bilinmiyor",
     "bulut": "dogrulanmadi",
     "api": "bilinmiyor",
     "entegrasyon": "bilinmiyor",
     "raporlama": "dogrulanmadi",
     "yerinde": "dogrulanmadi",
     "cokSirket": "dogrulanmadi"
    },
    "digerModuller": [
     "Satış & Sipariş",
     "Satın Alma",
     "Bütçe Yönetimi"
    ],
    "lisans": null,
    "fiyat": null,
    "teknikDestek": null,
    "fiyatKaynagi": null,
    "kaynaklar": [],
    "sonDogrulama": null,
    "not": "Mikro'nun karşılaştırma tablosunda sütun başlıkları ile içerik tutarsız göründüğü için bu ürünün özellikleri henüz doğrulanmadı."
   }
  ]
 },
 {
  "firma": "Nebim",
  "renk": "#2D6A8F",
  "urunler": [
   {
    "id": "nebim-v3",
    "ad": "Nebim V3 ERP",
    "kisa": "NV3",
    "sponsorlu": false,
    "resmiSite": "https://www.nebim.com.tr/tr/nebim-v3-uygulamalari",
    "olcek": [
     "orta",
     "buyuk"
    ],
    "kurulum": "On-premise / Web",
    "sektorler": [
     "perakende"
    ],
    "ozellikler": {
     "muhasebe": "kaynakli",
     "finans": "kaynakli",
     "stok": "kaynakli",
     "depo": "kaynakli",
     "uretim": "kaynakli",
     "crm": "kaynakli",
     "ik": "kaynakli",
     "eticaret": "kaynakli",
     "edonusum": "kaynakli",
     "mobil": "kaynakli",
     "bulut": "bilinmiyor",
     "api": "dogrulanmadi",
     "entegrasyon": "kaynakli",
     "raporlama": "kaynakli",
     "yerinde": "dogrulanmadi",
     "cokSirket": "bilinmiyor"
    },
    "digerModuller": [
     "Satış & POS",
     "Satın Alma",
     "Perakende Yönetimi",
     "Mağaza Yönetimi",
     "Çok Kanal Satış",
     "Çok Ülke Desteği",
     "Konsinye Yönetimi"
    ],
    "lisans": "Modüler; sürümlere göre mağaza ve kullanıcı sınırı var (üst sürümde sınırsız)",
    "fiyat": null,
    "teknikDestek": null,
    "fiyatKaynagi": null,
    "kaynaklar": [
     {
      "url": "https://www.nebim.com.tr/tr/nebim-v3-uygulamalari",
      "tarih": "2026-12-23"
     },
     {
      "url": "https://www.nebim.com.tr/tr/nebim-v3-surumleri",
      "tarih": "2026-12-23"
     },
     {
      "url": "https://www.nebim.com.tr/en/nebim-v3-overview",
      "tarih": "2026-12-23"
     }
    ],
    "sonDogrulama": "2026-12-23"
   }
  ]
 },
 {
  "firma": "Uyumsoft",
  "renk": "#5B2D8E",
  "urunler": [
   {
    "id": "uyum-erp",
    "ad": "UyumERP",
    "kisa": "UE",
    "sponsorlu": false,
    "not": "Uyumsoft'un güncel sitesinde \"UyumERP\" adlı ayrı bir ürün görmedik; ERP ürünü LioX ERP olarak sunuluyor. Aşağıdakiler eski kayıttır.",
    "resmiSite": "https://www.uyumsoft.com/erp-programi",
    "olcek": [
     "orta"
    ],
    "kurulum": "On-premise / Hibrit",
    "sektorler": [
     "uretim"
    ],
    "ozellikler": {
     "muhasebe": "dogrulanmadi",
     "finans": "dogrulanmadi",
     "stok": "dogrulanmadi",
     "depo": "dogrulanmadi",
     "uretim": "dogrulanmadi",
     "crm": "bilinmiyor",
     "ik": "dogrulanmadi",
     "eticaret": "bilinmiyor",
     "edonusum": "dogrulanmadi",
     "mobil": "bilinmiyor",
     "bulut": "bilinmiyor",
     "api": "bilinmiyor",
     "entegrasyon": "bilinmiyor",
     "raporlama": "dogrulanmadi",
     "yerinde": "dogrulanmadi",
     "cokSirket": "bilinmiyor"
    },
    "digerModuller": [
     "Satış",
     "Satın Alma"
    ],
    "lisans": null,
    "fiyat": null,
    "teknikDestek": null,
    "fiyatKaynagi": null,
    "kaynaklar": [],
    "sonDogrulama": null
   },
   {
    "id": "liox",
    "ad": "ERP LioX",
    "kisa": "LX",
    "sponsorlu": false,
    "resmiSite": "https://www.uyumsoft.com/liox-erp",
    "olcek": [
     "orta"
    ],
    "kurulum": "Bulut (SaaS)",
    "sektorler": [],
    "ozellikler": {
     "muhasebe": "kaynakli",
     "finans": "kaynakli",
     "stok": "kaynakli",
     "depo": "kaynakli",
     "uretim": "kaynakli",
     "crm": "kaynakli",
     "ik": "kaynakli",
     "eticaret": "kaynakli",
     "edonusum": "bilinmiyor",
     "mobil": "dogrulanmadi",
     "bulut": "dogrulanmadi",
     "api": "dogrulanmadi",
     "entegrasyon": "dogrulanmadi",
     "raporlama": "kaynakli",
     "yerinde": "bilinmiyor",
     "cokSirket": "bilinmiyor"
    },
    "digerModuller": [
     "Satış & Sipariş",
     "Satın Alma",
     "Rol Bazlı Yetki Yönetimi"
    ],
    "lisans": null,
    "fiyat": null,
    "teknikDestek": null,
    "fiyatKaynagi": null,
    "kaynaklar": [
     {
      "url": "https://www.uyumsoft.com/liox-erp",
      "tarih": "2026-12-23"
     }
    ],
    "sonDogrulama": "2026-12-23"
   }
  ]
 },
 {
  "firma": "DİA Yazılım",
  "renk": "#0F9B8E",
  "urunler": [
   {
    "id": "dia",
    "ad": "DİA Bulut ERP",
    "kisa": "DİA",
    "sponsorlu": false,
    "resmiSite": "https://www.dia.com.tr",
    "olcek": [
     "mikro",
     "kucuk",
     "orta",
     "buyuk"
    ],
    "kurulum": "Bulut (SaaS)",
    "sektorler": [
     "restoran-otel",
     "perakende",
     "e-ticaret"
    ],
    "ozellikler": {
     "muhasebe": "dogrulanmadi",
     "finans": "dogrulanmadi",
     "stok": "dogrulanmadi",
     "depo": "bilinmiyor",
     "uretim": "dogrulanmadi",
     "crm": "bilinmiyor",
     "ik": "dogrulanmadi",
     "eticaret": "dogrulanmadi",
     "edonusum": "bilinmiyor",
     "mobil": "dogrulanmadi",
     "bulut": "dogrulanmadi",
     "api": "bilinmiyor",
     "entegrasyon": "dogrulanmadi",
     "raporlama": "bilinmiyor",
     "yerinde": "bilinmiyor",
     "cokSirket": "bilinmiyor"
    },
    "digerModuller": [
     "Satış & Sipariş",
     "Satın Alma",
     "Restoran Modülü",
     "Otel Modülü",
     "Süreç Yönetimi"
    ],
    "lisans": null,
    "fiyat": null,
    "teknikDestek": null,
    "fiyatKaynagi": null,
    "kaynaklar": [],
    "sonDogrulama": null,
    "not": "Firmanın sitesi otomatik erişimi reddettiği için özellikler bu turda doğrulanamadı."
   }
  ]
 },
 {
  "firma": "IAS (caniasERP)",
  "renk": "#C0392B",
  "urunler": [
   {
    "id": "canias",
    "ad": "caniasERP",
    "kisa": "CA",
    "sponsorlu": false,
    "resmiSite": "https://canias.com/tr/caniaserp-modules/",
    "olcek": [
     "orta",
     "buyuk"
    ],
    "kurulum": "On-premise / Bulut / Hibrit",
    "sektorler": [
     "uretim",
     "savunma-havacilik"
    ],
    "ozellikler": {
     "muhasebe": "kaynakli",
     "finans": "kaynakli",
     "stok": "kaynakli",
     "depo": "kaynakli",
     "uretim": "kaynakli",
     "crm": "kaynakli",
     "ik": "kaynakli",
     "eticaret": "bilinmiyor",
     "edonusum": "kaynakli",
     "mobil": "bilinmiyor",
     "bulut": "dogrulanmadi",
     "api": "kaynakli",
     "entegrasyon": "kaynakli",
     "raporlama": "kaynakli",
     "yerinde": "dogrulanmadi",
     "cokSirket": "bilinmiyor"
    },
    "digerModuller": [
     "Satın Alma",
     "TROIA Geliştirme Platformu",
     "Açık Kaynak Kod",
     "Yapay Zeka Desteği",
     "Çok Dilli / Çok Mevzuat",
     "Savunma / Havacılık Modülü"
    ],
    "lisans": null,
    "fiyat": null,
    "teknikDestek": null,
    "fiyatKaynagi": null,
    "kaynaklar": [
     {
      "url": "https://canias.com/tr/caniaserp-modules/",
      "tarih": "2026-12-23"
     },
     {
      "url": "https://canias.com/tr/erp/",
      "tarih": "2026-12-23"
     }
    ],
    "sonDogrulama": "2026-12-23"
   }
  ]
 },
 {
  "firma": "Workcube",
  "renk": "#E67E22",
  "urunler": [
   {
    "id": "workcube",
    "ad": "Workcube ERP+CRM+HR",
    "kisa": "WC",
    "sponsorlu": false,
    "resmiSite": "https://www.workcube.com/tr/finance-accounting-budget-management",
    "olcek": [
     "orta"
    ],
    "kurulum": "Bulut (SaaS)",
    "sektorler": [
     "uretim",
     "hizmet"
    ],
    "ozellikler": {
     "muhasebe": "dogrulanmadi",
     "finans": "dogrulanmadi",
     "stok": "dogrulanmadi",
     "depo": "dogrulanmadi",
     "uretim": "dogrulanmadi",
     "crm": "dogrulanmadi",
     "ik": "dogrulanmadi",
     "eticaret": "dogrulanmadi",
     "edonusum": "bilinmiyor",
     "mobil": "dogrulanmadi",
     "bulut": "dogrulanmadi",
     "api": "bilinmiyor",
     "entegrasyon": "dogrulanmadi",
     "raporlama": "bilinmiyor",
     "yerinde": "dogrulanmadi",
     "cokSirket": "bilinmiyor"
    },
    "digerModuller": [
     "Satış & Sipariş",
     "Online İhale / Satın Alma",
     "Proje Yönetimi",
     "Seri / Lot Takibi"
    ],
    "lisans": null,
    "fiyat": null,
    "teknikDestek": null,
    "fiyatKaynagi": "https://www.workcube.com/tr/all-in-one-prices-erp-crm-hr",
    "kaynaklar": [],
    "sonDogrulama": null,
    "not": "Firmanın sitesi otomatik erişimi reddettiği için özellikler bu turda doğrulanamadı."
   }
  ]
 },
 {
  "firma": "Abas ERP Türkiye",
  "renk": "#1ABC9C",
  "urunler": [
   {
    "id": "abas",
    "ad": "abas ERP",
    "kisa": "AB",
    "sponsorlu": false,
    "resmiSite": "https://abas-erp.com/en",
    "olcek": [
     "orta",
     "buyuk"
    ],
    "kurulum": "On-premise / Bulut",
    "sektorler": [
     "uretim"
    ],
    "ozellikler": {
     "muhasebe": "kaynakli",
     "finans": "dogrulanmadi",
     "stok": "dogrulanmadi",
     "depo": "kaynakli",
     "uretim": "kaynakli",
     "crm": "dogrulanmadi",
     "ik": "dogrulanmadi",
     "eticaret": "bilinmiyor",
     "edonusum": "bilinmiyor",
     "mobil": "dogrulanmadi",
     "bulut": "kaynakli",
     "api": "bilinmiyor",
     "entegrasyon": "bilinmiyor",
     "raporlama": "kaynakli",
     "yerinde": "kaynakli",
     "cokSirket": "bilinmiyor"
    },
    "digerModuller": [
     "Satın Alma",
     "Kalite Yönetimi",
     "Proje Takibi",
     "Uluslararası Mevzuat"
    ],
    "lisans": null,
    "fiyat": null,
    "teknikDestek": null,
    "fiyatKaynagi": null,
    "kaynaklar": [
     {
      "url": "https://abas-erp.com/en",
      "tarih": "2026-12-23"
     }
    ],
    "sonDogrulama": "2026-12-23"
   }
  ]
 },
 {
  "firma": "ERP12",
  "renk": "#8E44AD",
  "urunler": [
   {
    "id": "erp12",
    "ad": "ERP12",
    "kisa": "E12",
    "sponsorlu": false,
    "not": "Bu ürüne ait resmi bir kaynak bulunamadı. Bilgiler eski kayıttandır.",
    "resmiSite": null,
    "olcek": [
     "kucuk",
     "orta"
    ],
    "kurulum": "Bulut (SaaS)",
    "sektorler": [],
    "ozellikler": {
     "muhasebe": "dogrulanmadi",
     "finans": "dogrulanmadi",
     "stok": "dogrulanmadi",
     "depo": "dogrulanmadi",
     "uretim": "bilinmiyor",
     "crm": "dogrulanmadi",
     "ik": "dogrulanmadi",
     "eticaret": "bilinmiyor",
     "edonusum": "dogrulanmadi",
     "mobil": "dogrulanmadi",
     "bulut": "dogrulanmadi",
     "api": "bilinmiyor",
     "entegrasyon": "bilinmiyor",
     "raporlama": "dogrulanmadi",
     "yerinde": "bilinmiyor",
     "cokSirket": "bilinmiyor"
    },
    "digerModuller": [
     "Satış & Sipariş",
     "Satın Alma"
    ],
    "lisans": null,
    "fiyat": null,
    "teknikDestek": null,
    "fiyatKaynagi": null,
    "kaynaklar": [],
    "sonDogrulama": null
   }
  ]
 },
 {
  "firma": "Vega Yazılım",
  "renk": "#16A085",
  "urunler": [
   {
    "id": "vega",
    "ad": "Vega ERP",
    "kisa": "VE",
    "sponsorlu": false,
    "resmiSite": "https://en.vegayazilim.com.tr/about-us/",
    "olcek": [
     "kucuk",
     "orta"
    ],
    "kurulum": "On-premise / Bulut",
    "sektorler": [],
    "ozellikler": {
     "muhasebe": "dogrulanmadi",
     "finans": "dogrulanmadi",
     "stok": "dogrulanmadi",
     "depo": "dogrulanmadi",
     "uretim": "dogrulanmadi",
     "crm": "bilinmiyor",
     "ik": "dogrulanmadi",
     "eticaret": "bilinmiyor",
     "edonusum": "dogrulanmadi",
     "mobil": "bilinmiyor",
     "bulut": "dogrulanmadi",
     "api": "bilinmiyor",
     "entegrasyon": "bilinmiyor",
     "raporlama": "bilinmiyor",
     "yerinde": "dogrulanmadi",
     "cokSirket": "bilinmiyor"
    },
    "digerModuller": [
     "Satış & Sipariş",
     "Satın Alma",
     "Cari Hesap Takibi"
    ],
    "lisans": null,
    "fiyat": null,
    "teknikDestek": null,
    "fiyatKaynagi": null,
    "kaynaklar": [],
    "sonDogrulama": null,
    "not": "Firmanın sitesi bu turda sertifika hatası verdiği için özellikler doğrulanamadı."
   }
  ]
 }
];
if (typeof module !== "undefined") module.exports = VENDORS;
