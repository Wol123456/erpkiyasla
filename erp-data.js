// erp-data.js — ERPKıyasla ürün verisi
// Kural: yalnızca firmanın resmi sayfasından okunan bilgi yazılır ("var" | "yok"). Bilinmeyen alan hiç eklenmez.
// ozellikler alanı olmayan ürünler karşılaştırma ve öneriye girmez. sponsorlu alanı sıralamayı ETKİLEMEZ.
const VENDORS = [
 {
  "firma": "Logo Yazılım",
  "urunler": [
   {
    "id": "logo-tiger",
    "ad": "Logo Edge T-Series",
    "kisa": "ET",
    "sponsorlu": false,
    "resmiSite": "https://www.logo.com.tr/urun/logo-edge-t-series",
    "ozellikler": {
     "muhasebe": "var",
     "finans": "var",
     "stok": "var",
     "uretim": "var",
     "edonusum": "var",
     "mobil": "var",
     "raporlama": "var",
     "yerinde": "var"
    },
    "sektorler": [],
    "lisans": "Basic, Standard ve Enterprise paketler; kullanıcı artırımı ve bazı modüller ayrıca ücretli",
    "fiyatKaynagi": "https://cdn.logo.com.tr/Files/logocomtr/Uploads/Documents/logo-edge-t-series-basic-fiyat-listesi.pdf",
    "not": "Logo'nun eski Tiger 3 ürün adresi artık bu ürünün sayfasına yönleniyor. Logo'nun ürün listesinde ayrıca Tiger 3 Enterprise yer alıyor.",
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
    "sonDogrulama": "2026-12-23"
   },
   {
    "id": "logo-go",
    "ad": "Logo GO",
    "kisa": "GO",
    "sponsorlu": false,
    "resmiSite": "https://www.logo.com.tr/logo-a-z-urunler",
    "not": "Logo'nun güncel ürün listesinde bu ad yer almıyor. Güncel seçenek: Logo Edge serisi."
   },
   {
    "id": "logo-netsis",
    "ad": "Logo Edge N-Series",
    "kisa": "EN",
    "sponsorlu": false,
    "resmiSite": "https://www.logo.com.tr/urun/logo-edge-n-series",
    "ozellikler": {
     "finans": "var",
     "stok": "var",
     "uretim": "var",
     "edonusum": "var",
     "mobil": "var",
     "raporlama": "var",
     "yerinde": "var"
    },
    "sektorler": [],
    "lisans": "Basic, Standard ve Enterprise paketler; kullanıcı artırımı ve bazı modüller ayrıca ücretli",
    "fiyatKaynagi": "https://cdn.logo.com.tr/Files/logocomtr/Uploads/Documents/logo-edge-n-series-basic-fiyat-listesi.pdf",
    "not": "Logo'nun eski Netsis Wings ürün adresi artık bu ürünün sayfasına yönleniyor. Logo'nun ürün listesinde Netsis 3 Enterprise ve Netsis Wings Enterprise da yer alıyor.",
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
    "ozellikler": {
     "muhasebe": "var",
     "finans": "var",
     "uretim": "var",
     "ik": "var",
     "edonusum": "var",
     "entegrasyon": "var",
     "cokSirket": "var"
    },
    "sektorler": [],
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
    "resmiSite": "https://www.logo.com.tr/logo-a-z-urunler",
    "not": "Logo'nun güncel ürün listesinde bu ad yer almıyor. Güncel seçenek: Logo Edge serisi."
   }
  ]
 },
 {
  "firma": "AKINSOFT",
  "urunler": [
   {
    "id": "wolvox",
    "ad": "Wolvox ERP",
    "kisa": "WV",
    "sponsorlu": false,
    "resmiSite": "https://akinsoft.com/program/akinsoft-wolvox-erp-programi-erp-mrp-on-muhasebe--woo9"
   },
   {
    "id": "octoplus",
    "ad": "OctoPlus ERP",
    "kisa": "OP",
    "sponsorlu": false,
    "resmiSite": "https://www.akinsoft.com.tr"
   }
  ]
 },
 {
  "firma": "Mikro Yazılım",
  "urunler": [
   {
    "id": "mikro-fly",
    "ad": "Mikro Fly",
    "kisa": "MFly",
    "sponsorlu": false,
    "resmiSite": "https://www.mikro.com.tr/urun-karsilastirma/"
   },
   {
    "id": "mikro-jump",
    "ad": "Mikro Jump",
    "kisa": "MJump",
    "sponsorlu": false,
    "resmiSite": "https://www.mikro.com.tr/urun-karsilastirma/",
    "ozellikler": {
     "muhasebe": "var",
     "finans": "var",
     "stok": "var",
     "uretim": "var",
     "crm": "yok",
     "ik": "yok",
     "eticaret": "var",
     "edonusum": "var"
    },
    "sektorler": [],
    "lisans": "Kiralama veya lisans; 20 kullanıcıya kadar ek lisans",
    "fiyat": "Ana paket ₺52.650, yenileme ₺21.950. Ek modüller ayrıca ücretlidir; KDV için firmaya danışın.",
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
    "sonDogrulama": "2026-12-23"
   },
   {
    "id": "mikro-run",
    "ad": "Mikro Run (ERP)",
    "kisa": "MRun",
    "sponsorlu": false,
    "resmiSite": "https://www.mikro.com.tr/urun-karsilastirma/"
   }
  ]
 },
 {
  "firma": "Nebim",
  "urunler": [
   {
    "id": "nebim-v3",
    "ad": "Nebim V3 ERP",
    "kisa": "NV3",
    "sponsorlu": false,
    "resmiSite": "https://www.nebim.com.tr/tr/nebim-v3-uygulamalari",
    "ozellikler": {
     "muhasebe": "var",
     "finans": "var",
     "stok": "var",
     "depo": "var",
     "uretim": "var",
     "crm": "var",
     "ik": "var",
     "eticaret": "var",
     "edonusum": "var",
     "mobil": "var",
     "entegrasyon": "var",
     "raporlama": "var"
    },
    "sektorler": [
     "uretim",
     "perakende",
     "ticaret"
    ],
    "lisans": "Modüler; sürümlere göre mağaza ve kullanıcı sınırı var (üst sürümde sınırsız)",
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
  "urunler": [
   {
    "id": "uyum-erp",
    "ad": "UyumERP",
    "kisa": "UE",
    "sponsorlu": false,
    "resmiSite": "https://www.uyumsoft.com/erp-programi",
    "not": "Uyumsoft'un güncel ERP ürünü LioX ERP adıyla sunuluyor."
   },
   {
    "id": "liox",
    "ad": "ERP LioX",
    "kisa": "LX",
    "sponsorlu": false,
    "resmiSite": "https://www.uyumsoft.com/liox-erp",
    "ozellikler": {
     "muhasebe": "var",
     "finans": "var",
     "stok": "var",
     "depo": "var",
     "uretim": "var",
     "crm": "var",
     "ik": "var",
     "eticaret": "var",
     "raporlama": "var"
    },
    "sektorler": [],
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
  "urunler": [
   {
    "id": "dia",
    "ad": "DİA Bulut ERP",
    "kisa": "DİA",
    "sponsorlu": false,
    "resmiSite": "https://www.dia.com.tr"
   }
  ]
 },
 {
  "firma": "IAS (caniasERP)",
  "urunler": [
   {
    "id": "canias",
    "ad": "caniasERP",
    "kisa": "CA",
    "sponsorlu": false,
    "resmiSite": "https://canias.com/tr/caniaserp-modules/",
    "ozellikler": {
     "muhasebe": "var",
     "finans": "var",
     "stok": "var",
     "depo": "var",
     "uretim": "var",
     "crm": "var",
     "ik": "var",
     "edonusum": "var",
     "api": "var",
     "entegrasyon": "var",
     "raporlama": "var"
    },
    "sektorler": [
     "uretim"
    ],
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
  "urunler": [
   {
    "id": "workcube",
    "ad": "Workcube ERP+CRM+HR",
    "kisa": "WC",
    "sponsorlu": false,
    "resmiSite": "https://www.workcube.com/tr/finance-accounting-budget-management"
   }
  ]
 },
 {
  "firma": "Abas ERP Türkiye",
  "urunler": [
   {
    "id": "abas",
    "ad": "abas ERP",
    "kisa": "AB",
    "sponsorlu": false,
    "resmiSite": "https://abas-erp.com/en",
    "ozellikler": {
     "muhasebe": "var",
     "depo": "var",
     "uretim": "var",
     "bulut": "var",
     "raporlama": "var",
     "yerinde": "var"
    },
    "sektorler": [
     "uretim"
    ],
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
  "urunler": [
   {
    "id": "erp12",
    "ad": "ERP12",
    "kisa": "E12",
    "sponsorlu": false,
    "resmiSite": null
   }
  ]
 },
 {
  "firma": "Vega Yazılım",
  "urunler": [
   {
    "id": "vega",
    "ad": "Vega ERP",
    "kisa": "VE",
    "sponsorlu": false,
    "resmiSite": "https://en.vegayazilim.com.tr/about-us/"
   }
  ]
 }
];
if (typeof module !== "undefined") module.exports = VENDORS;
