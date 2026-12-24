// OTOMATİK ÜRETİLİR (araclar/gorsel_duzenleyici.html ya da server.js). Elle düzenleme; gorseller.json + PNG dosyaları asıl kaynaktır.
window.GORSEL_PAKET={"json":{
  "surum": 1,
  "aciklama": "BeleJCraft görsel tanımları. Bir PNG dosyasını düzenleyip aynı adla kaydet; oyunu yeniden açınca değişiklik görünür. Dosyası bulunamayan ya da hiç tanımlanmamış her şey mor-siyah (eksik doku) görünür.",
  "doku_boyutu": 16,
  "dokular": {
    "cimen_ust": "bloklar/cimen_ust.png",
    "cimen_yan": "bloklar/cimen_yan.png",
    "toprak": "bloklar/toprak.png",
    "tas": "bloklar/tas.png",
    "kum": "bloklar/kum.png",
    "odun_yan": "bloklar/odun_yan.png",
    "odun_ust": "bloklar/odun_ust.png",
    "yaprak": "bloklar/yaprak.png",
    "tahta": "bloklar/tahta.png",
    "kirik_tas": "bloklar/kirik_tas.png",
    "cam": "bloklar/cam.png",
    "tugla": "bloklar/tugla.png",
    "komur_cevheri": "bloklar/komur_cevheri.png",
    "demir_cevheri": "bloklar/demir_cevheri.png",
    "altin_cevheri": "bloklar/altin_cevheri.png",
    "elmas_cevheri": "bloklar/elmas_cevheri.png",
    "cakil": "bloklar/cakil.png",
    "obsidyen": "bloklar/obsidyen.png",
    "ana_kaya": "bloklar/ana_kaya.png",
    "su": "bloklar/su.png",
    "masa_ust": "bloklar/masa_ust.png",
    "masa_yan": "bloklar/masa_yan.png",
    "firin_yan": "bloklar/firin_yan.png",
    "firin_on": "bloklar/firin_on.png",
    "firin_ust": "bloklar/firin_ust.png",
    "sandik_yan": "bloklar/sandik_yan.png",
    "sandik_ust": "bloklar/sandik_ust.png",
    "kapi": "bloklar/kapi.png",
    "yun": "bloklar/yun.png",
    "lav": "bloklar/lav.png",
    "ates": "bloklar/ates.png",
    "mesale": "bloklar/mesale.png",
    "nether_tasi": "bloklar/nether_tasi.png",
    "nether_gecidi": "bloklar/nether_gecidi.png",
    "elmas_blok": "bloklar/elmas_blok.png",
    "altin_blok": "bloklar/altin_blok.png",
    "demir_blok": "bloklar/demir_blok.png",
    "komur_blok": "bloklar/komur_blok.png",
    "komut_blogu": {
      "dosya": "bloklar/komut_blogu.png",
      "piksel": 32
    },
    "gorsel1": "bloklar/redstonecevheri.png"
  },
  "bloklar": {
    "1": {
      "ad": "Çimen",
      "yan": "cimen_yan",
      "ust": "cimen_ust",
      "alt": "toprak",
      "yakit": false,
      "sivi": false,
      "dusurme_listesi": [
        {
          "esya": "2",
          "sans": 100,
          "min": 1,
          "max": 1,
          "basarisiz": []
        }
      ],
      "kiran_esya": "kurek"
    },
    "2": {
      "ad": "Toprak",
      "yan": "toprak",
      "ust": "toprak",
      "alt": "toprak"
    },
    "3": {
      "ad": "Taş",
      "yan": "tas",
      "ust": "tas",
      "alt": "tas"
    },
    "4": {
      "ad": "Kum",
      "yan": "kum",
      "ust": "kum",
      "alt": "kum"
    },
    "5": {
      "ad": "Odun",
      "yan": "odun_yan",
      "ust": "odun_ust",
      "alt": "odun_ust",
      "yakit": true,
      "yakit_suresi": 15,
      "dusurme_listesi": [
        {
          "esya": "5",
          "sans": 100,
          "min": 1,
          "max": 1,
          "basarisiz": []
        }
      ]
    },
    "6": {
      "ad": "Yaprak",
      "yan": "yaprak",
      "ust": "yaprak",
      "alt": "yaprak",
      "isik": 0,
      "dusur": "167",
      "dusur_sansi": 10,
      "hasar": false,
      "gecilir": true,
      "dusurme_listesi": [
        {
          "esya": "171",
          "sans": 15,
          "min": 1,
          "max": 1,
          "basarisiz": [
            {
              "esya": "167",
              "sans": 10,
              "min": 1,
              "max": 1,
              "basarisiz": []
            }
          ]
        }
      ],
      "kirilma_suresi": 0.2,
      "seffaf": true,
      "oyuncu_etkisi": true
    },
    "7": {
      "ad": "Tahta",
      "yan": "tahta",
      "ust": "tahta",
      "alt": "tahta",
      "yakit": true,
      "yakit_suresi": 15,
      "dusurme_listesi": [
        {
          "esya": "7",
          "sans": 100,
          "min": 1,
          "max": 1,
          "basarisiz": []
        }
      ]
    },
    "8": {
      "ad": "Kırıktaş",
      "yan": "kirik_tas",
      "ust": "kirik_tas",
      "alt": "kirik_tas",
      "dusurme_listesi": [
        {
          "esya": "8",
          "sans": 100,
          "min": 1,
          "max": 1,
          "basarisiz": []
        }
      ]
    },
    "9": {
      "ad": "Cam",
      "yan": "cam",
      "ust": "cam",
      "alt": "cam",
      "dusurme_listesi": [],
      "kiran_esya": "serbest",
      "kirilma_suresi": 0.2,
      "yakit": false
    },
    "10": {
      "ad": "Tuğla",
      "yan": "tugla",
      "ust": "tugla",
      "alt": "tugla",
      "seviye": 1,
      "dusurme_listesi": [
        {
          "esya": "10",
          "sans": 100,
          "min": 1,
          "max": 1,
          "basarisiz": []
        }
      ]
    },
    "11": {
      "ad": "Kömür Cevheri",
      "yan": "komur_cevheri",
      "ust": "komur_cevheri",
      "alt": "komur_cevheri",
      "dusur": "165",
      "yakit": false,
      "yakit_suresi": 0,
      "seviye": 1,
      "dusurme_listesi": [
        {
          "esya": "165",
          "sans": 100,
          "min": 1,
          "max": 1,
          "basarisiz": []
        }
      ]
    },
    "12": {
      "ad": "Demir Cevheri",
      "yan": "demir_cevheri",
      "ust": "demir_cevheri",
      "alt": "demir_cevheri",
      "seviye": 2,
      "dusurme_listesi": [
        {
          "esya": "140",
          "sans": 100,
          "min": 1,
          "max": 1,
          "basarisiz": []
        }
      ]
    },
    "13": {
      "ad": "Altın Cevheri",
      "yan": "altin_cevheri",
      "ust": "altin_cevheri",
      "alt": "altin_cevheri",
      "seviye": 3,
      "dusurme_listesi": [
        {
          "esya": "141",
          "sans": 100,
          "min": 1,
          "max": 1,
          "basarisiz": []
        }
      ]
    },
    "14": {
      "ad": "Elmas Cevheri",
      "yan": "elmas_cevheri",
      "ust": "elmas_cevheri",
      "alt": "elmas_cevheri",
      "on": "elmas_cevheri",
      "seviye": 3,
      "dusur": "168",
      "dusurme_listesi": [
        {
          "esya": "168",
          "sans": 100,
          "min": 1,
          "max": 1,
          "basarisiz": []
        }
      ]
    },
    "15": {
      "ad": "Çakıl",
      "yan": "cakil",
      "ust": "cakil",
      "alt": "cakil",
      "dusur_sansi": 10,
      "dusur": "161",
      "hasar": false,
      "kiran_esya": "kurek",
      "kirilma_suresi": 1.5,
      "yakit": false,
      "dusurme_listesi": [
        {
          "esya": "161",
          "sans": 10,
          "min": 1,
          "max": 1,
          "basarisiz": [
            {
              "esya": "15",
              "sans": 100,
              "min": 1,
              "max": 1,
              "basarisiz": []
            }
          ]
        }
      ]
    },
    "16": {
      "ad": "Obsidyen",
      "yan": "obsidyen",
      "ust": "obsidyen",
      "alt": "obsidyen"
    },
    "17": {
      "ad": "Ana Kaya",
      "yan": "ana_kaya",
      "ust": "ana_kaya",
      "alt": "ana_kaya"
    },
    "18": {
      "ad": "Su",
      "yan": "su",
      "ust": "su",
      "alt": "su",
      "sivi": true,
      "dusme_engeller": true
    },
    "19": {
      "ad": "Çalışma Masası",
      "yan": "masa_yan",
      "ust": "masa_ust",
      "alt": "tahta"
    },
    "20": {
      "ad": "Kapı",
      "yan": "kapi",
      "ust": "kapi",
      "alt": "kapi"
    },
    "21": {
      "ad": "Açık Kapı",
      "yan": "kapi",
      "ust": "kapi",
      "alt": "kapi"
    },
    "22": {
      "ad": "Sandık",
      "yan": "sandik_yan",
      "ust": "sandik_ust",
      "alt": "sandik_ust",
      "on": "sandik_yan"
    },
    "23": {
      "ad": "Fırın",
      "yan": "firin_yan",
      "ust": "firin_ust",
      "alt": "firin_ust",
      "on": "firin_on"
    },
    "24": {
      "ad": "Yün",
      "yan": "yun",
      "ust": "yun",
      "alt": "yun"
    },
    "25": {
      "ad": "Lav",
      "yan": "lav",
      "ust": "lav",
      "alt": "lav",
      "sivi": true,
      "isik": 15,
      "yakit": false,
      "dusme_engeller": true,
      "dusme_engel_yuzde": 25,
      "dusurme_listesi": [],
      "temas_eylemi": "blok_degistir",
      "temas_kurallari": [
        {
          "hedef": "16",
          "dokunulan": "18",
          "ihtimal": 100
        }
      ]
    },
    "26": {
      "ad": "Ateş",
      "yan": "ates",
      "ust": "ates",
      "alt": "ates",
      "isik": 14,
      "gecilir": true,
      "dusur_max": 0,
      "dusur_min": 0,
      "dusur_sansi": 0,
      "kiran_esya": "serbest",
      "yakar": true
    },
    "27": {
      "ad": "Meşale",
      "yan": "mesale",
      "ust": "mesale",
      "alt": "mesale",
      "isik": 15,
      "gecilir": true,
      "dusur": "27",
      "kiran_esya": "serbest",
      "blok_alir": false,
      "dusme_engel_yuzde": 0
    },
    "28": {
      "ad": "Nether Taşı",
      "yan": "nether_tasi",
      "ust": "nether_tasi",
      "alt": "nether_tasi",
      "yakit": false,
      "yakit_suresi": 0,
      "kirilma_suresi": 0.2,
      "kiran_esya": "kazma",
      "seviye": 1,
      "dusur": "28",
      "dusur_sansi": 100,
      "dusur_min": 1,
      "dusur_max": 1,
      "gecilir": false,
      "sivi": false,
      "hasar": false,
      "hasar_miktari": 1,
      "yakar": false,
      "ates_sondurur": false,
      "blok_alir": false,
      "dusme_engeller": false,
      "dusme_engel_yuzde": 100,
      "isik": 0,
      "on": "nether_tasi"
    },
    "29": {
      "ad": "Nether Geçidi",
      "yan": "nether_gecidi",
      "ust": "nether_gecidi",
      "alt": "nether_gecidi",
      "on": "nether_gecidi",
      "isik": 6,
      "kirilma_suresi": 10,
      "gecilir": true,
      "kiran_esya": "serbest",
      "dusur_sansi": 0,
      "yakit": false,
      "hasar": false
    },
    "30": {
      "ad": "Elmas Blok",
      "yan": "elmas_blok",
      "ust": "elmas_blok",
      "alt": "elmas_blok",
      "kirilma_suresi": 8,
      "dusur": "30"
    },
    "31": {
      "ad": "Altın Blok",
      "yan": "altin_blok",
      "ust": "altin_blok",
      "alt": "altin_blok",
      "kirilma_suresi": 7,
      "dusur": "31"
    },
    "32": {
      "ad": "Demir Blok",
      "yan": "demir_blok",
      "ust": "demir_blok",
      "alt": "demir_blok",
      "kirilma_suresi": 6,
      "dusur": "32"
    },
    "33": {
      "ad": "Kömür Blok",
      "yan": "komur_blok",
      "ust": "komur_blok",
      "alt": "komur_blok",
      "kirilma_suresi": 5,
      "dusur": "33",
      "yakar": false,
      "yakit": true,
      "yakit_suresi": 720
    },
    "34": {
      "ad": "Komut Bloğu",
      "yan": "komut_blogu",
      "ust": "komut_blogu",
      "alt": "komut_blogu",
      "kirilma_suresi": 0,
      "kiran_esya": "serbest",
      "dusur": "34",
      "dusur_min": 0,
      "dusur_max": 0,
      "dusur_sansi": 0,
      "dusme_engel_yuzde": 0,
      "on": "komut_blogu",
      "dusurme_listesi": [
        {
          "esya": "34",
          "sans": 0,
          "min": 0,
          "max": 0,
          "basarisiz": []
        }
      ]
    },
    "36": {
      "ad": "Redstone Cevheri",
      "yan": "gorsel1",
      "ust": "gorsel1",
      "alt": "gorsel1",
      "dusurme_listesi": [
        {
          "esya": "170",
          "sans": 100,
          "min": 1,
          "max": 3,
          "basarisiz": []
        }
      ],
      "yakit": false,
      "yakit_suresi": 0,
      "kirilma_suresi": 0.5,
      "kiran_esya": "kazma",
      "seviye": 3,
      "dusur": 0,
      "dusur_sansi": 100,
      "dusur_min": 1,
      "dusur_max": 1,
      "gecilir": false,
      "sivi": false,
      "hasar": false,
      "hasar_miktari": 1,
      "yakar": false,
      "ates_sondurur": false,
      "blok_alir": false,
      "dusme_engeller": false,
      "dusme_engel_yuzde": 100,
      "isik": 3,
      "on": "gorsel1"
    }
  },
  "esyalar": {
    "100": {
      "ad": "Çubuk",
      "dosya": "esyalar/cubuk.png",
      "dayaniklilik": 0,
      "tur": "serbest",
      "hasar": 0,
      "seviye": 1,
      "sivi_alir": false,
      "yenilebilir": false,
      "yakit": true,
      "yakit_suresi": 5
    },
    "110": {
      "ad": "Tahta Kazma",
      "dosya": "esyalar/tahta_kazma.png",
      "dayaniklilik": 59,
      "tur": "kazma",
      "hasar": 2,
      "seviye": 1,
      "sivi_alir": false,
      "yakit": true,
      "yakit_suresi": 15,
      "bekleme_suresi": 0.833
    },
    "111": {
      "ad": "Taş Kazma",
      "dosya": "esyalar/tas_kazma.png",
      "dayaniklilik": 131,
      "tur": "kazma",
      "hasar": 3,
      "seviye": 2,
      "sivi_alir": false,
      "bekleme_suresi": 0.833
    },
    "112": {
      "ad": "Demir Kazma",
      "dosya": "esyalar/demir_kazma.png",
      "dayaniklilik": 250,
      "tur": "kazma",
      "hasar": 4,
      "seviye": 3,
      "sivi_alir": false,
      "bekleme_suresi": 0.833
    },
    "113": {
      "ad": "Altın Kazma",
      "dosya": "esyalar/altin_kazma.png",
      "dayaniklilik": 32,
      "tur": "kazma",
      "hasar": 2,
      "seviye": 1,
      "sivi_alir": false,
      "bekleme_suresi": 0.833
    },
    "114": {
      "ad": "Elmas Kazma",
      "dosya": "esyalar/elmas_kazma.png",
      "dayaniklilik": 1561,
      "tur": "kazma",
      "hasar": 5,
      "seviye": 4,
      "sivi_alir": false,
      "bekleme_suresi": 0.833
    },
    "120": {
      "ad": "Tahta Kürek",
      "dosya": "esyalar/tahta_kurek.png",
      "dayaniklilik": 59,
      "tur": "kürek",
      "hasar": 2.5,
      "seviye": 1,
      "sivi_alir": false,
      "yakit": true,
      "yakit_suresi": 15,
      "bekleme_suresi": 1
    },
    "121": {
      "ad": "Taş Kürek",
      "dosya": "esyalar/tas_kurek.png",
      "dayaniklilik": 131,
      "tur": "kürek",
      "hasar": 3.5,
      "seviye": 2,
      "sivi_alir": false,
      "bekleme_suresi": 1
    },
    "122": {
      "ad": "Demir Kürek",
      "dosya": "esyalar/demir_kurek.png",
      "dayaniklilik": 250,
      "tur": "kürek",
      "hasar": 4.5,
      "seviye": 3,
      "sivi_alir": false,
      "bekleme_suresi": 1
    },
    "123": {
      "ad": "Altın Kürek",
      "dosya": "esyalar/altin_kurek.png",
      "dayaniklilik": 32,
      "tur": "kürek",
      "hasar": 2.5,
      "seviye": 1,
      "sivi_alir": false,
      "bekleme_suresi": 1
    },
    "124": {
      "ad": "Elmas Kürek",
      "dosya": "esyalar/elmas_kurek.png",
      "dayaniklilik": 1561,
      "tur": "kürek",
      "hasar": 5.5,
      "seviye": 4,
      "sivi_alir": false,
      "bekleme_suresi": 1
    },
    "130": {
      "ad": "Tahta Kılıç",
      "dosya": "esyalar/tahta_kilic.png",
      "dayaniklilik": 59,
      "tur": "kılıç",
      "hasar": 4,
      "seviye": 1,
      "sivi_alir": false,
      "yakit_suresi": 15,
      "yakit": true,
      "bekleme_suresi": 0.625
    },
    "131": {
      "ad": "Taş Kılıç",
      "dosya": "esyalar/tas_kilic.png",
      "dayaniklilik": 131,
      "tur": "kılıç",
      "hasar": 5,
      "seviye": 2,
      "sivi_alir": false,
      "bekleme_suresi": 0.625
    },
    "132": {
      "ad": "Demir Kılıç",
      "dosya": "esyalar/demir_kilic.png",
      "dayaniklilik": 250,
      "tur": "kılıç",
      "hasar": 6,
      "seviye": 3,
      "sivi_alir": false,
      "bekleme_suresi": 0.625
    },
    "133": {
      "ad": "Altın Kılıç",
      "dosya": "esyalar/altin_kilic.png",
      "dayaniklilik": 32,
      "tur": "kılıç",
      "hasar": 4,
      "seviye": 1,
      "sivi_alir": false,
      "bekleme_suresi": 0.625
    },
    "134": {
      "ad": "Elmas Kılıç",
      "dosya": "esyalar/elmas_kilic.png",
      "dayaniklilik": 1561,
      "tur": "kılıç",
      "hasar": 7,
      "seviye": 4,
      "sivi_alir": false,
      "bekleme_suresi": 0.625
    },
    "140": {
      "ad": "Ham Demir",
      "dosya": "esyalar/ham_demir.png",
      "dayaniklilik": 0,
      "tur": "serbest",
      "hasar": 0,
      "seviye": 1,
      "sivi_alir": false
    },
    "141": {
      "ad": "Ham Altın",
      "dosya": "esyalar/ham_altin.png",
      "dayaniklilik": 0,
      "tur": "serbest",
      "hasar": 0,
      "seviye": 1,
      "sivi_alir": false
    },
    "142": {
      "ad": "Demir Külçesi",
      "dosya": "esyalar/demir_kulcesi.png",
      "dayaniklilik": 0,
      "tur": "serbest",
      "hasar": 0,
      "seviye": 1,
      "sivi_alir": false
    },
    "143": {
      "ad": "Altın Külçesi",
      "dosya": "esyalar/altin_kulcesi.png",
      "dayaniklilik": 0,
      "tur": "serbest",
      "hasar": 0,
      "seviye": 1,
      "sivi_alir": false
    },
    "144": {
      "ad": "Pişmiş Yemek",
      "dosya": "esyalar/pismis_yemek.png",
      "dayaniklilik": 0,
      "tur": "serbest",
      "hasar": 0,
      "seviye": 1,
      "sivi_alir": false,
      "yenilebilir": true,
      "aclik": 5,
      "yeme_can": 0,
      "tokluk": 6
    },
    "145": {
      "ad": "Çiğ Biftek",
      "dosya": "esyalar/cig_biftek.png",
      "dayaniklilik": 0,
      "tur": "serbest",
      "hasar": 0,
      "seviye": 1,
      "sivi_alir": false,
      "yenilebilir": true,
      "aclik": 3,
      "yeme_can": 0,
      "tokluk": 1.8
    },
    "146": {
      "ad": "Çiğ Koyun Eti",
      "dosya": "esyalar/cig_koyun_eti.png",
      "dayaniklilik": 0,
      "tur": "serbest",
      "hasar": 0,
      "seviye": 1,
      "sivi_alir": false,
      "yenilebilir": true,
      "aclik": 2,
      "yeme_can": 0,
      "tokluk": 1.2
    },
    "147": {
      "ad": "Pişmiş Biftek",
      "dosya": "esyalar/pismis_biftek.png",
      "dayaniklilik": 0,
      "tur": "serbest",
      "hasar": 0,
      "seviye": 1,
      "sivi_alir": false,
      "yenilebilir": true,
      "aclik": 8,
      "yeme_can": 0,
      "tokluk": 12.8
    },
    "148": {
      "ad": "Pişmiş Koyun Eti",
      "dosya": "esyalar/pismis_koyun_eti.png",
      "dayaniklilik": 0,
      "tur": "serbest",
      "hasar": 0,
      "seviye": 1,
      "sivi_alir": false,
      "yenilebilir": true,
      "aclik": 6,
      "yeme_can": 0,
      "tokluk": 9.6
    },
    "150": {
      "ad": "Tahta Balta",
      "dosya": "esyalar/tahta_balta.png",
      "dayaniklilik": 59,
      "tur": "balta",
      "hasar": 7,
      "seviye": 1,
      "sivi_alir": false,
      "yakit": true,
      "yakit_suresi": 15,
      "bekleme_suresi": 1.25
    },
    "151": {
      "ad": "Taş Balta",
      "dosya": "esyalar/tas_balta.png",
      "dayaniklilik": 131,
      "tur": "balta",
      "hasar": 9,
      "seviye": 2,
      "sivi_alir": false,
      "bekleme_suresi": 1.25
    },
    "152": {
      "ad": "Demir Balta",
      "dosya": "esyalar/demir_balta.png",
      "dayaniklilik": 250,
      "tur": "balta",
      "hasar": 9,
      "seviye": 3,
      "sivi_alir": false,
      "bekleme_suresi": 1.111
    },
    "153": {
      "ad": "Altın Balta",
      "dosya": "esyalar/altin_balta.png",
      "dayaniklilik": 32,
      "tur": "balta",
      "hasar": 7,
      "seviye": 1,
      "sivi_alir": false,
      "bekleme_suresi": 1
    },
    "154": {
      "ad": "Elmas Balta",
      "dosya": "esyalar/elmas_balta.png",
      "dayaniklilik": 1561,
      "tur": "balta",
      "hasar": 9,
      "seviye": 4,
      "sivi_alir": false,
      "bekleme_suresi": 1
    },
    "160": {
      "ad": "Çakmak",
      "dosya": "esyalar/cakmak.png",
      "dayaniklilik": 65,
      "tur": "serbest",
      "hasar": 0,
      "seviye": 1,
      "sivi_alir": false,
      "asinma_kirma": 0,
      "asinma_saldiri": 0,
      "asinma_kullanim": 1
    },
    "161": {
      "ad": "Çakıl Taşı",
      "dosya": "esyalar/cakil_tasi.png",
      "dayaniklilik": 0,
      "tur": "serbest",
      "hasar": 0,
      "seviye": 1,
      "sivi_alir": false
    },
    "162": {
      "ad": "Kova",
      "dosya": "esyalar/bos_kova.png",
      "dayaniklilik": 0,
      "tur": "serbest",
      "hasar": 0,
      "seviye": 1,
      "yigin": 16,
      "sivi_alir": true,
      "sivilari_alabilir": [
        "18",
        "25"
      ],
      "sivi_eslesme": {
        "18": "163",
        "25": "164"
      }
    },
    "163": {
      "ad": "Su Kovası",
      "dosya": "esyalar/su_kovasi.png",
      "dayaniklilik": 0,
      "tur": "serbest",
      "hasar": 0,
      "seviye": 1,
      "yigin": 1,
      "sivi_alir": false
    },
    "164": {
      "ad": "Lav Kovası",
      "dosya": "esyalar/lav_kovasi.png",
      "dayaniklilik": 0,
      "tur": "serbest",
      "hasar": 0,
      "seviye": 1,
      "yigin": 1,
      "sivi_alir": false
    },
    "165": {
      "ad": "Kömür",
      "dosya": "esyalar/komur.png",
      "dayaniklilik": 0,
      "tur": "serbest",
      "hasar": 0,
      "seviye": 1,
      "yigin": 64,
      "yenilebilir": false,
      "aclik": 0,
      "yeme_can": 0,
      "sivi_alir": false,
      "sivilari_alabilir": [],
      "sivi_eslesme": {},
      "yakit": true,
      "yakit_suresi": 80
    },
    "167": {
      "ad": "Elma",
      "dosya": "esyalar/elma.png",
      "dayaniklilik": 0,
      "tur": "serbest",
      "hasar": 0,
      "seviye": 1,
      "yigin": 64,
      "yenilebilir": true,
      "aclik": 4,
      "yeme_can": 0,
      "sivi_alir": false,
      "sivilari_alabilir": [],
      "sivi_eslesme": {}
    },
    "168": {
      "ad": "Elmas",
      "dosya": "esyalar/elmas.png",
      "dayaniklilik": 0,
      "tur": "serbest",
      "hasar": 0,
      "seviye": 1,
      "yigin": 64,
      "yenilebilir": false,
      "aclik": 0,
      "yeme_can": 0,
      "sivi_alir": false,
      "sivilari_alabilir": [],
      "sivi_eslesme": {}
    },
    "169": {
      "ad": "Altin Elma",
      "dosya": "esyalar/altin_elma.png",
      "yakit": false,
      "yakit_suresi": 0,
      "dayaniklilik": 0,
      "tur": "serbest",
      "hasar": 0,
      "seviye": 1,
      "yigin": 64,
      "yenilebilir": true,
      "aclik": 4,
      "yeme_can": 8,
      "sivi_alir": false,
      "sivilari_alabilir": [],
      "sivi_eslesme": {},
      "tokken_yenebilir": true
    },
    "170": {
      "ad": "Redstone",
      "dosya": "esyalar/gorsel2.png",
      "yakit": false,
      "yakit_suresi": 0,
      "dayaniklilik": 0,
      "tur": "serbest",
      "hasar": 0,
      "seviye": 1,
      "yigin": 64,
      "yenilebilir": false,
      "aclik": 0,
      "yeme_can": 0,
      "sivi_alir": false,
      "sivilari_alabilir": [],
      "sivi_eslesme": {}
    },
    "171": {
      "ad": "Fidan",
      "dosya": "esyalar/fidan.png",
      "dayaniklilik": 0,
      "tur": "serbest",
      "hasar": 0,
      "seviye": 1,
      "yigin": 64,
      "yenilebilir": false,
      "aclik": 0,
      "yeme_can": 0,
      "sivi_alir": false,
      "sivilari_alabilir": [],
      "sivi_eslesme": {}
    },
    "200": {
      "ad": "Deri Kask",
      "dosya": "esyalar/deri_kask.png",
      "dayaniklilik": 55,
      "tur": "serbest",
      "hasar": 0,
      "seviye": 1,
      "yigin": 1,
      "sivi_alir": false,
      "yenilebilir": false,
      "zirh_slot": "kask",
      "zirh_puan": 1,
      "gizle_yaratici": false
    },
    "201": {
      "ad": "Deri Göğüslük",
      "dosya": "esyalar/deri_gogusluk.png",
      "dayaniklilik": 55,
      "tur": "serbest",
      "hasar": 0,
      "seviye": 1,
      "yigin": 1,
      "sivi_alir": false,
      "yenilebilir": false,
      "zirh_slot": "gogus",
      "zirh_puan": 3,
      "gizle_yaratici": false
    },
    "202": {
      "ad": "Deri Pantolon",
      "dosya": "esyalar/deri_pantolon.png",
      "dayaniklilik": 55,
      "tur": "serbest",
      "hasar": 0,
      "seviye": 1,
      "yigin": 1,
      "sivi_alir": false,
      "yenilebilir": false,
      "zirh_slot": "bacak",
      "zirh_puan": 2,
      "gizle_yaratici": false
    },
    "203": {
      "ad": "Deri Bot",
      "dosya": "esyalar/deri_bot.png",
      "dayaniklilik": 55,
      "tur": "serbest",
      "hasar": 0,
      "seviye": 1,
      "yigin": 1,
      "sivi_alir": false,
      "yenilebilir": false,
      "zirh_slot": "bot",
      "zirh_puan": 1,
      "gizle_yaratici": false
    },
    "210": {
      "ad": "Demir Kask",
      "dosya": "esyalar/demir_kask.png",
      "dayaniklilik": 165,
      "tur": "serbest",
      "hasar": 0,
      "seviye": 2,
      "yigin": 1,
      "sivi_alir": false,
      "yenilebilir": false,
      "zirh_slot": "kask",
      "zirh_puan": 2,
      "gizle_yaratici": false
    },
    "211": {
      "ad": "Demir Göğüslük",
      "dosya": "esyalar/demir_gogusluk.png",
      "dayaniklilik": 165,
      "tur": "serbest",
      "hasar": 0,
      "seviye": 2,
      "yigin": 1,
      "sivi_alir": false,
      "yenilebilir": false,
      "zirh_slot": "gogus",
      "zirh_puan": 6,
      "gizle_yaratici": false
    },
    "212": {
      "ad": "Demir Pantolon",
      "dosya": "esyalar/demir_pantolon.png",
      "dayaniklilik": 165,
      "tur": "serbest",
      "hasar": 0,
      "seviye": 2,
      "yigin": 1,
      "sivi_alir": false,
      "yenilebilir": false,
      "zirh_slot": "bacak",
      "zirh_puan": 5,
      "gizle_yaratici": false
    },
    "213": {
      "ad": "Demir Bot",
      "dosya": "esyalar/demir_bot.png",
      "dayaniklilik": 165,
      "tur": "serbest",
      "hasar": 0,
      "seviye": 2,
      "yigin": 1,
      "sivi_alir": false,
      "yenilebilir": false,
      "zirh_slot": "bot",
      "zirh_puan": 2,
      "gizle_yaratici": false
    },
    "220": {
      "ad": "Altın Kask",
      "dosya": "esyalar/altin_kask.png",
      "dayaniklilik": 77,
      "tur": "serbest",
      "hasar": 0,
      "seviye": 1,
      "yigin": 1,
      "sivi_alir": false,
      "yenilebilir": false,
      "zirh_slot": "kask",
      "zirh_puan": 2,
      "gizle_yaratici": false
    },
    "221": {
      "ad": "Altın Göğüslük",
      "dosya": "esyalar/altin_gogusluk.png",
      "dayaniklilik": 77,
      "tur": "serbest",
      "hasar": 0,
      "seviye": 1,
      "yigin": 1,
      "sivi_alir": false,
      "yenilebilir": false,
      "zirh_slot": "gogus",
      "zirh_puan": 5,
      "gizle_yaratici": false
    },
    "222": {
      "ad": "Altın Pantolon",
      "dosya": "esyalar/altin_pantolon.png",
      "dayaniklilik": 77,
      "tur": "serbest",
      "hasar": 0,
      "seviye": 1,
      "yigin": 1,
      "sivi_alir": false,
      "yenilebilir": false,
      "zirh_slot": "bacak",
      "zirh_puan": 3,
      "gizle_yaratici": false
    },
    "223": {
      "ad": "Altın Bot",
      "dosya": "esyalar/altin_bot.png",
      "dayaniklilik": 77,
      "tur": "serbest",
      "hasar": 0,
      "seviye": 1,
      "yigin": 1,
      "sivi_alir": false,
      "yenilebilir": false,
      "zirh_slot": "bot",
      "zirh_puan": 1,
      "gizle_yaratici": false
    },
    "230": {
      "ad": "Elmas Kask",
      "dosya": "esyalar/elmas_kask.png",
      "dayaniklilik": 363,
      "tur": "serbest",
      "hasar": 0,
      "seviye": 3,
      "yigin": 1,
      "sivi_alir": false,
      "yenilebilir": false,
      "zirh_slot": "kask",
      "zirh_puan": 3,
      "gizle_yaratici": false
    },
    "231": {
      "ad": "Elmas Göğüslük",
      "dosya": "esyalar/elmas_gogusluk.png",
      "dayaniklilik": 363,
      "tur": "serbest",
      "hasar": 0,
      "seviye": 3,
      "yigin": 1,
      "sivi_alir": false,
      "yenilebilir": false,
      "zirh_slot": "gogus",
      "zirh_puan": 8,
      "gizle_yaratici": false
    },
    "232": {
      "ad": "Elmas Pantolon",
      "dosya": "esyalar/elmas_pantolon.png",
      "dayaniklilik": 363,
      "tur": "serbest",
      "hasar": 0,
      "seviye": 3,
      "yigin": 1,
      "sivi_alir": false,
      "yenilebilir": false,
      "zirh_slot": "bacak",
      "zirh_puan": 6,
      "gizle_yaratici": false
    },
    "233": {
      "ad": "Elmas Bot",
      "dosya": "esyalar/elmas_bot.png",
      "dayaniklilik": 363,
      "tur": "serbest",
      "hasar": 0,
      "seviye": 3,
      "yigin": 1,
      "sivi_alir": false,
      "yenilebilir": false,
      "zirh_slot": "bot",
      "zirh_puan": 3,
      "gizle_yaratici": false
    },
    "240": {
      "ad": "BeleJ Göğüslük",
      "dosya": "esyalar/belej_gogusluk.png",
      "dayaniklilik": 0,
      "tur": "serbest",
      "hasar": 0,
      "seviye": 4,
      "yigin": 1,
      "sivi_alir": false,
      "yenilebilir": false,
      "zirh_slot": "gogus",
      "zirh_puan": 10,
      "gizle_yaratici": true
    },
    "241": {
      "ad": "Ses Bombası",
      "dosya": "esyalar/ses_bombasi.png",
      "dayaniklilik": 0,
      "tur": "serbest",
      "hasar": 0,
      "bekleme_suresi": 0,
      "seviye": 1,
      "yigin": 64,
      "yenilebilir": false,
      "aclik": 0,
      "yeme_can": 0,
      "sivi_alir": false,
      "sivilari_alabilir": [],
      "sivi_eslesme": {},
      "gizle_yaratici": true
    },
    "180": {
      "ad": "Deri",
      "dosya": "moblar/deri.png",
      "yigin": 64,
      "dayaniklilik": 0
    }
  },
  "moblar": {
    "cowBody": {
      "ad": "İnek gövdesi",
      "dosya": "moblar/inek_govde.png"
    },
    "cowFace": {
      "ad": "İnek yüzü",
      "dosya": "moblar/inek_yuz.png"
    },
    "wool": {
      "ad": "Koyun yünü",
      "dosya": "moblar/yun.png"
    },
    "sheepFace": {
      "ad": "Koyun yüzü",
      "dosya": "moblar/koyun_yuz.png"
    },
    "skin": {
      "ad": "Koyun derisi / bacakları",
      "dosya": "moblar/deri.png"
    }
  },
  "arayuz": {
    "kalp": {
      "ad": "Can kalbi (dolu hali; yarım/boş hali oyunda karartılarak yapılır)",
      "dosya": "arayuz/kalp.png"
    }
  },
  "efektler": {
    "catlak": {
      "ad": "Blok kırılırken çatlak",
      "dosya": "efektler/catlak.png",
      "piksel": 32
    },
    "kritik": {
      "ad": "Kritik vuruş parçacığı",
      "dosya": "efektler/kritik.png"
    }
  },
  "oyuncu": {
    "yuz": {
      "ad": "Oyuncu yüzü",
      "dosya": "oyuncu/yuz.png"
    }
  },
  "gorsel_meta": [
    {
      "tur": "blok",
      "ad": "cimen_ust",
      "anahtar": "cimen_ust",
      "grup": "dokular",
      "dosya": "bloklar/cimen_ust.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "blok",
      "ad": "cimen_yan",
      "anahtar": "cimen_yan",
      "grup": "dokular",
      "dosya": "bloklar/cimen_yan.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "blok",
      "ad": "toprak",
      "anahtar": "toprak",
      "grup": "dokular",
      "dosya": "bloklar/toprak.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "blok",
      "ad": "tas",
      "anahtar": "tas",
      "grup": "dokular",
      "dosya": "bloklar/tas.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "blok",
      "ad": "kum",
      "anahtar": "kum",
      "grup": "dokular",
      "dosya": "bloklar/kum.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "blok",
      "ad": "odun_yan",
      "anahtar": "odun_yan",
      "grup": "dokular",
      "dosya": "bloklar/odun_yan.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "blok",
      "ad": "odun_ust",
      "anahtar": "odun_ust",
      "grup": "dokular",
      "dosya": "bloklar/odun_ust.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "blok",
      "ad": "yaprak",
      "anahtar": "yaprak",
      "grup": "dokular",
      "dosya": "bloklar/yaprak.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "blok",
      "ad": "tahta",
      "anahtar": "tahta",
      "grup": "dokular",
      "dosya": "bloklar/tahta.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "blok",
      "ad": "kirik_tas",
      "anahtar": "kirik_tas",
      "grup": "dokular",
      "dosya": "bloklar/kirik_tas.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "blok",
      "ad": "cam",
      "anahtar": "cam",
      "grup": "dokular",
      "dosya": "bloklar/cam.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "blok",
      "ad": "tugla",
      "anahtar": "tugla",
      "grup": "dokular",
      "dosya": "bloklar/tugla.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "blok",
      "ad": "komur_cevheri",
      "anahtar": "komur_cevheri",
      "grup": "dokular",
      "dosya": "bloklar/komur_cevheri.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "blok",
      "ad": "demir_cevheri",
      "anahtar": "demir_cevheri",
      "grup": "dokular",
      "dosya": "bloklar/demir_cevheri.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "blok",
      "ad": "altin_cevheri",
      "anahtar": "altin_cevheri",
      "grup": "dokular",
      "dosya": "bloklar/altin_cevheri.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "blok",
      "ad": "elmas_cevheri",
      "anahtar": "elmas_cevheri",
      "grup": "dokular",
      "dosya": "bloklar/elmas_cevheri.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "blok",
      "ad": "cakil",
      "anahtar": "cakil",
      "grup": "dokular",
      "dosya": "bloklar/cakil.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "blok",
      "ad": "obsidyen",
      "anahtar": "obsidyen",
      "grup": "dokular",
      "dosya": "bloklar/obsidyen.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "blok",
      "ad": "ana_kaya",
      "anahtar": "ana_kaya",
      "grup": "dokular",
      "dosya": "bloklar/ana_kaya.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "blok",
      "ad": "su",
      "anahtar": "su",
      "grup": "dokular",
      "dosya": "bloklar/su.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "blok",
      "ad": "masa_ust",
      "anahtar": "masa_ust",
      "grup": "dokular",
      "dosya": "bloklar/masa_ust.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "blok",
      "ad": "masa_yan",
      "anahtar": "masa_yan",
      "grup": "dokular",
      "dosya": "bloklar/masa_yan.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "blok",
      "ad": "firin_yan",
      "anahtar": "firin_yan",
      "grup": "dokular",
      "dosya": "bloklar/firin_yan.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "blok",
      "ad": "firin_on",
      "anahtar": "firin_on",
      "grup": "dokular",
      "dosya": "bloklar/firin_on.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "blok",
      "ad": "firin_ust",
      "anahtar": "firin_ust",
      "grup": "dokular",
      "dosya": "bloklar/firin_ust.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "blok",
      "ad": "sandik_yan",
      "anahtar": "sandik_yan",
      "grup": "dokular",
      "dosya": "bloklar/sandik_yan.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "blok",
      "ad": "sandik_ust",
      "anahtar": "sandik_ust",
      "grup": "dokular",
      "dosya": "bloklar/sandik_ust.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "blok",
      "ad": "kapi",
      "anahtar": "kapi",
      "grup": "dokular",
      "dosya": "bloklar/kapi.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "blok",
      "ad": "yun",
      "anahtar": "yun",
      "grup": "dokular",
      "dosya": "bloklar/yun.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "blok",
      "ad": "lav",
      "anahtar": "lav",
      "grup": "dokular",
      "dosya": "bloklar/lav.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "blok",
      "ad": "ates",
      "anahtar": "ates",
      "grup": "dokular",
      "dosya": "bloklar/ates.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "blok",
      "ad": "mesale",
      "anahtar": "mesale",
      "grup": "dokular",
      "dosya": "bloklar/mesale.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "blok",
      "ad": "nether_tasi",
      "anahtar": "nether_tasi",
      "grup": "dokular",
      "dosya": "bloklar/nether_tasi.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "blok",
      "ad": "nether_gecidi",
      "anahtar": "nether_gecidi",
      "grup": "dokular",
      "dosya": "bloklar/nether_gecidi.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "blok",
      "ad": "elmas_blok",
      "anahtar": "elmas_blok",
      "grup": "dokular",
      "dosya": "bloklar/elmas_blok.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "blok",
      "ad": "altin_blok",
      "anahtar": "altin_blok",
      "grup": "dokular",
      "dosya": "bloklar/altin_blok.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "blok",
      "ad": "demir_blok",
      "anahtar": "demir_blok",
      "grup": "dokular",
      "dosya": "bloklar/demir_blok.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "blok",
      "ad": "komur_blok",
      "anahtar": "komur_blok",
      "grup": "dokular",
      "dosya": "bloklar/komur_blok.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "blok",
      "ad": "komut_blogu",
      "anahtar": "komut_blogu",
      "grup": "dokular",
      "dosya": "bloklar/komut_blogu.png",
      "boyut": {
        "genislik": 32,
        "yukseklik": 32
      },
      "piksel": 32
    },
    {
      "tur": "blok",
      "ad": "gorsel1",
      "anahtar": "gorsel1",
      "grup": "dokular",
      "dosya": "bloklar/redstonecevheri.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      },
      "kaynakDosya": "elmas_cevheri.png",
      "mime": "image/png"
    },
    {
      "tur": "item",
      "ad": "Çubuk",
      "anahtar": "100",
      "grup": "esyalar",
      "dosya": "esyalar/cubuk.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Tahta Kazma",
      "anahtar": "110",
      "grup": "esyalar",
      "dosya": "esyalar/tahta_kazma.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Taş Kazma",
      "anahtar": "111",
      "grup": "esyalar",
      "dosya": "esyalar/tas_kazma.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Demir Kazma",
      "anahtar": "112",
      "grup": "esyalar",
      "dosya": "esyalar/demir_kazma.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Altın Kazma",
      "anahtar": "113",
      "grup": "esyalar",
      "dosya": "esyalar/altin_kazma.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Elmas Kazma",
      "anahtar": "114",
      "grup": "esyalar",
      "dosya": "esyalar/elmas_kazma.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Tahta Kürek",
      "anahtar": "120",
      "grup": "esyalar",
      "dosya": "esyalar/tahta_kurek.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Taş Kürek",
      "anahtar": "121",
      "grup": "esyalar",
      "dosya": "esyalar/tas_kurek.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Demir Kürek",
      "anahtar": "122",
      "grup": "esyalar",
      "dosya": "esyalar/demir_kurek.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Altın Kürek",
      "anahtar": "123",
      "grup": "esyalar",
      "dosya": "esyalar/altin_kurek.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Elmas Kürek",
      "anahtar": "124",
      "grup": "esyalar",
      "dosya": "esyalar/elmas_kurek.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Tahta Kılıç",
      "anahtar": "130",
      "grup": "esyalar",
      "dosya": "esyalar/tahta_kilic.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Taş Kılıç",
      "anahtar": "131",
      "grup": "esyalar",
      "dosya": "esyalar/tas_kilic.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Demir Kılıç",
      "anahtar": "132",
      "grup": "esyalar",
      "dosya": "esyalar/demir_kilic.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Altın Kılıç",
      "anahtar": "133",
      "grup": "esyalar",
      "dosya": "esyalar/altin_kilic.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Elmas Kılıç",
      "anahtar": "134",
      "grup": "esyalar",
      "dosya": "esyalar/elmas_kilic.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Ham Demir",
      "anahtar": "140",
      "grup": "esyalar",
      "dosya": "esyalar/ham_demir.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Ham Altın",
      "anahtar": "141",
      "grup": "esyalar",
      "dosya": "esyalar/ham_altin.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Demir Külçesi",
      "anahtar": "142",
      "grup": "esyalar",
      "dosya": "esyalar/demir_kulcesi.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Altın Külçesi",
      "anahtar": "143",
      "grup": "esyalar",
      "dosya": "esyalar/altin_kulcesi.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Pişmiş Yemek",
      "anahtar": "144",
      "grup": "esyalar",
      "dosya": "esyalar/pismis_yemek.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Çiğ Biftek",
      "anahtar": "145",
      "grup": "esyalar",
      "dosya": "esyalar/cig_biftek.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Çiğ Koyun Eti",
      "anahtar": "146",
      "grup": "esyalar",
      "dosya": "esyalar/cig_koyun_eti.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Pişmiş Biftek",
      "anahtar": "147",
      "grup": "esyalar",
      "dosya": "esyalar/pismis_biftek.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Pişmiş Koyun Eti",
      "anahtar": "148",
      "grup": "esyalar",
      "dosya": "esyalar/pismis_koyun_eti.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Tahta Balta",
      "anahtar": "150",
      "grup": "esyalar",
      "dosya": "esyalar/tahta_balta.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Taş Balta",
      "anahtar": "151",
      "grup": "esyalar",
      "dosya": "esyalar/tas_balta.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Demir Balta",
      "anahtar": "152",
      "grup": "esyalar",
      "dosya": "esyalar/demir_balta.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Altın Balta",
      "anahtar": "153",
      "grup": "esyalar",
      "dosya": "esyalar/altin_balta.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Elmas Balta",
      "anahtar": "154",
      "grup": "esyalar",
      "dosya": "esyalar/elmas_balta.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Çakmak",
      "anahtar": "160",
      "grup": "esyalar",
      "dosya": "esyalar/cakmak.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Çakıl Taşı",
      "anahtar": "161",
      "grup": "esyalar",
      "dosya": "esyalar/cakil_tasi.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Kova",
      "anahtar": "162",
      "grup": "esyalar",
      "dosya": "esyalar/bos_kova.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Su Kovası",
      "anahtar": "163",
      "grup": "esyalar",
      "dosya": "esyalar/su_kovasi.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Lav Kovası",
      "anahtar": "164",
      "grup": "esyalar",
      "dosya": "esyalar/lav_kovasi.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Kömür",
      "anahtar": "165",
      "grup": "esyalar",
      "dosya": "esyalar/komur.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Elma",
      "anahtar": "167",
      "grup": "esyalar",
      "dosya": "esyalar/elma.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Elmas",
      "anahtar": "168",
      "grup": "esyalar",
      "dosya": "esyalar/elmas.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Altin Elma",
      "anahtar": "169",
      "grup": "esyalar",
      "dosya": "esyalar/altin_elma.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      },
      "kaynakDosya": "elma.png",
      "mime": "image/png"
    },
    {
      "tur": "item",
      "ad": "Redstone",
      "anahtar": "170",
      "grup": "esyalar",
      "dosya": "esyalar/gorsel2.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      },
      "kaynakDosya": "komur.png",
      "mime": "image/png"
    },
    {
      "tur": "item",
      "ad": "Fidan",
      "anahtar": "171",
      "grup": "esyalar",
      "dosya": "esyalar/fidan.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Deri Kask",
      "anahtar": "200",
      "grup": "esyalar",
      "dosya": "esyalar/deri_kask.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Deri Göğüslük",
      "anahtar": "201",
      "grup": "esyalar",
      "dosya": "esyalar/deri_gogusluk.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Deri Pantolon",
      "anahtar": "202",
      "grup": "esyalar",
      "dosya": "esyalar/deri_pantolon.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Deri Bot",
      "anahtar": "203",
      "grup": "esyalar",
      "dosya": "esyalar/deri_bot.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Demir Kask",
      "anahtar": "210",
      "grup": "esyalar",
      "dosya": "esyalar/demir_kask.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Demir Göğüslük",
      "anahtar": "211",
      "grup": "esyalar",
      "dosya": "esyalar/demir_gogusluk.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Demir Pantolon",
      "anahtar": "212",
      "grup": "esyalar",
      "dosya": "esyalar/demir_pantolon.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Demir Bot",
      "anahtar": "213",
      "grup": "esyalar",
      "dosya": "esyalar/demir_bot.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Altın Kask",
      "anahtar": "220",
      "grup": "esyalar",
      "dosya": "esyalar/altin_kask.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Altın Göğüslük",
      "anahtar": "221",
      "grup": "esyalar",
      "dosya": "esyalar/altin_gogusluk.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Altın Pantolon",
      "anahtar": "222",
      "grup": "esyalar",
      "dosya": "esyalar/altin_pantolon.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Altın Bot",
      "anahtar": "223",
      "grup": "esyalar",
      "dosya": "esyalar/altin_bot.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Elmas Kask",
      "anahtar": "230",
      "grup": "esyalar",
      "dosya": "esyalar/elmas_kask.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Elmas Göğüslük",
      "anahtar": "231",
      "grup": "esyalar",
      "dosya": "esyalar/elmas_gogusluk.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Elmas Pantolon",
      "anahtar": "232",
      "grup": "esyalar",
      "dosya": "esyalar/elmas_pantolon.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "Elmas Bot",
      "anahtar": "233",
      "grup": "esyalar",
      "dosya": "esyalar/elmas_bot.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "item",
      "ad": "BeleJ Göğüslük",
      "anahtar": "240",
      "grup": "esyalar",
      "dosya": "esyalar/belej_gogusluk.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "entity",
      "ad": "İnek gövdesi",
      "anahtar": "cowBody",
      "grup": "moblar",
      "dosya": "moblar/inek_govde.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "entity",
      "ad": "İnek yüzü",
      "anahtar": "cowFace",
      "grup": "moblar",
      "dosya": "moblar/inek_yuz.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "entity",
      "ad": "Koyun yünü",
      "anahtar": "wool",
      "grup": "moblar",
      "dosya": "moblar/yun.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "entity",
      "ad": "Koyun yüzü",
      "anahtar": "sheepFace",
      "grup": "moblar",
      "dosya": "moblar/koyun_yuz.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "entity",
      "ad": "Koyun derisi / bacakları",
      "anahtar": "skin",
      "grup": "moblar",
      "dosya": "moblar/deri.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "arayuz",
      "ad": "Can kalbi (dolu hali; yarım/boş hali oyunda karartılarak yapılır)",
      "anahtar": "kalp",
      "grup": "arayuz",
      "dosya": "arayuz/kalp.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    },
    {
      "tur": "efektler",
      "ad": "Blok kırılırken çatlak",
      "anahtar": "catlak",
      "grup": "efektler",
      "dosya": "efektler/catlak.png",
      "boyut": {
        "genislik": 32,
        "yukseklik": 32
      },
      "piksel": 32
    },
    {
      "tur": "efektler",
      "ad": "Kritik vuruş parçacığı",
      "anahtar": "kritik",
      "grup": "efektler",
      "dosya": "efektler/kritik.png",
      "boyut": {
        "genislik": 8,
        "yukseklik": 8
      }
    },
    {
      "tur": "oyuncu",
      "ad": "Oyuncu yüzü",
      "anahtar": "yuz",
      "grup": "oyuncu",
      "dosya": "oyuncu/yuz.png",
      "boyut": {
        "genislik": 8,
        "yukseklik": 8
      }
    },
    {
      "tur": "item",
      "ad": "Ses Bombası",
      "anahtar": "241",
      "grup": "esyalar",
      "dosya": "esyalar/ses_bombasi.png",
      "boyut": {
        "genislik": 16,
        "yukseklik": 16
      }
    }
  ],
  "sesler": {
    "ses_moog_city_ambient": {
      "ad": "moog city (ambient)",
      "dosya": "sesler/moog_city_ambient.mp3",
      "ses_seviyesi": 10,
      "kosul": "ana_menu",
      "aralik": 0,
      "etkilesim_esyalari": [],
      "durduran_esyalar": [],
      "bloklar": [],
      "blok_eylem": "kirma",
      "canlilar": [],
      "canli_eylem": "hasar",
      "canli_aralik": 5
    },
    "ses_mice_on_venus_alpha_0_14_0": {
      "ad": "Mice On Venus (Alpha 0.14.0)",
      "dosya": "sesler/mice_on_venus_alpha_0_14_0.mp3",
      "ses_seviyesi": 15,
      "kosul": "dunya",
      "aralik": 30,
      "etkilesim_esyalari": [],
      "durduran_esyalar": [],
      "bloklar": [],
      "blok_eylem": "kirma",
      "canlilar": [],
      "canli_eylem": "hasar",
      "canli_aralik": 5
    },
    "ses_ses_bombasi": {
      "ad": "Ses Bombası",
      "dosya": "sesler/ses_bombasi.mp3",
      "ses_seviyesi": 100,
      "kosul": "item",
      "aralik": 5,
      "etkilesim_esyalari": [
        "241"
      ],
      "durduran_esyalar": [],
      "bloklar": [],
      "blok_eylem": "kirma",
      "canlilar": [],
      "canli_eylem": "hasar",
      "canli_aralik": 5
    }
  },
  "canlilar": {
    "cow": {
      "ad": "İnek (yerleşik)",
      "yerlesik": true,
      "gorunum": {
        "sag": "cowBody",
        "sol": "cowBody",
        "ust": "cowBody",
        "alt": "cowBody",
        "on": "cowBody",
        "arka": "cowFace"
      },
      "can": 10,
      "hiz": 1.25,
      "saldirir": false,
      "saldiri_kosulu": "gorunce",
      "yanar": false,
      "dogal_spawn": true,
      "spawn_bloklari": [
        "1",
        "2"
      ],
      "spawn_min": 1,
      "spawn_max": 1,
      "spawn_sikligi": 0,
      "yumurtalar": [],
      "yumurta_min": 1,
      "yumurta_max": 1,
      "dusuruler": [
        {
          "id": 145,
          "min": 1,
          "max": 3
        }
      ],
      "temas_oyuncu_etkisi": false
    },
    "sheep": {
      "ad": "Koyun (yerleşik)",
      "yerlesik": true,
      "gorunum": {
        "sag": "wool",
        "sol": "wool",
        "ust": "wool",
        "alt": "wool",
        "on": "wool",
        "arka": "sheepFace"
      },
      "can": 8,
      "hiz": 1.3,
      "saldirir": false,
      "saldiri_kosulu": "gorunce",
      "yanar": false,
      "dogal_spawn": true,
      "spawn_bloklari": [
        "1",
        "2"
      ],
      "spawn_min": 1,
      "spawn_max": 1,
      "spawn_sikligi": 0,
      "yumurtalar": [],
      "yumurta_min": 1,
      "yumurta_max": 1,
      "dusuruler": [
        {
          "id": 24,
          "min": 1,
          "max": 2
        },
        {
          "id": 146,
          "min": 1,
          "max": 3
        }
      ]
    }
  },
  "tarifler": {
    "tarif_1": {
      "ad": "Odun → Tahta",
      "tur": "calisma_masasi",
      "oruntu": [
        5,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 7,
      "sonuc_miktar": 4
    },
    "tarif_2": {
      "ad": "Tahta → Çubuk",
      "tur": "calisma_masasi",
      "oruntu": [
        7,
        0,
        0,
        7,
        0,
        0,
        0,
        0,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 100,
      "sonuc_miktar": 4
    },
    "tarif_3": {
      "ad": "Çalışma Masası",
      "tur": "calisma_masasi",
      "oruntu": [
        7,
        7,
        0,
        7,
        7,
        0,
        0,
        0,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 19,
      "sonuc_miktar": 1
    },
    "tarif_4": {
      "ad": "Tahta Kazma",
      "tur": "calisma_masasi",
      "oruntu": [
        7,
        7,
        7,
        0,
        100,
        0,
        0,
        100,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 110,
      "sonuc_miktar": 1
    },
    "tarif_5": {
      "ad": "Taş Kazma",
      "tur": "calisma_masasi",
      "oruntu": [
        8,
        8,
        8,
        0,
        100,
        0,
        0,
        100,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 111,
      "sonuc_miktar": 1
    },
    "tarif_6": {
      "ad": "Demir Kazma",
      "tur": "calisma_masasi",
      "oruntu": [
        142,
        142,
        142,
        0,
        100,
        0,
        0,
        100,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 112,
      "sonuc_miktar": 1
    },
    "tarif_7": {
      "ad": "Altın Kazma",
      "tur": "calisma_masasi",
      "oruntu": [
        143,
        143,
        143,
        0,
        100,
        0,
        0,
        100,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 113,
      "sonuc_miktar": 1
    },
    "tarif_8": {
      "ad": "Elmas Kazma",
      "tur": "calisma_masasi",
      "oruntu": [
        168,
        168,
        168,
        0,
        100,
        0,
        0,
        100,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 114,
      "sonuc_miktar": 1
    },
    "tarif_9": {
      "ad": "Tahta Kürek",
      "tur": "calisma_masasi",
      "oruntu": [
        7,
        0,
        0,
        100,
        0,
        0,
        100,
        0,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 120,
      "sonuc_miktar": 1
    },
    "tarif_10": {
      "ad": "Taş Kürek",
      "tur": "calisma_masasi",
      "oruntu": [
        8,
        0,
        0,
        100,
        0,
        0,
        100,
        0,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 121,
      "sonuc_miktar": 1
    },
    "tarif_11": {
      "ad": "Demir Kürek",
      "tur": "calisma_masasi",
      "oruntu": [
        142,
        0,
        0,
        100,
        0,
        0,
        100,
        0,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 122,
      "sonuc_miktar": 1
    },
    "tarif_12": {
      "ad": "Altın Kürek",
      "tur": "calisma_masasi",
      "oruntu": [
        143,
        0,
        0,
        100,
        0,
        0,
        100,
        0,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 123,
      "sonuc_miktar": 1
    },
    "tarif_13": {
      "ad": "Elmas Kürek",
      "tur": "calisma_masasi",
      "oruntu": [
        168,
        0,
        0,
        100,
        0,
        0,
        100,
        0,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 124,
      "sonuc_miktar": 1
    },
    "tarif_14": {
      "ad": "Tahta Kılıç",
      "tur": "calisma_masasi",
      "oruntu": [
        7,
        0,
        0,
        7,
        0,
        0,
        100,
        0,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 130,
      "sonuc_miktar": 1
    },
    "tarif_15": {
      "ad": "Taş Kılıç",
      "tur": "calisma_masasi",
      "oruntu": [
        8,
        0,
        0,
        8,
        0,
        0,
        100,
        0,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 131,
      "sonuc_miktar": 1
    },
    "tarif_16": {
      "ad": "Demir Kılıç",
      "tur": "calisma_masasi",
      "oruntu": [
        142,
        0,
        0,
        142,
        0,
        0,
        100,
        0,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 132,
      "sonuc_miktar": 1
    },
    "tarif_17": {
      "ad": "Altın Kılıç",
      "tur": "calisma_masasi",
      "oruntu": [
        143,
        0,
        0,
        143,
        0,
        0,
        100,
        0,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 133,
      "sonuc_miktar": 1
    },
    "tarif_18": {
      "ad": "Elmas Kılıç",
      "tur": "calisma_masasi",
      "oruntu": [
        168,
        0,
        0,
        168,
        0,
        0,
        100,
        0,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 134,
      "sonuc_miktar": 1
    },
    "tarif_19": {
      "ad": "Tahta Balta",
      "tur": "calisma_masasi",
      "oruntu": [
        7,
        7,
        0,
        7,
        100,
        0,
        0,
        100,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 150,
      "sonuc_miktar": 1
    },
    "tarif_20": {
      "ad": "Tahta Balta (ters)",
      "tur": "calisma_masasi",
      "oruntu": [
        7,
        7,
        0,
        100,
        7,
        0,
        100,
        0,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 150,
      "sonuc_miktar": 1
    },
    "tarif_21": {
      "ad": "Taş Balta",
      "tur": "calisma_masasi",
      "oruntu": [
        8,
        8,
        0,
        8,
        100,
        0,
        0,
        100,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 151,
      "sonuc_miktar": 1
    },
    "tarif_22": {
      "ad": "Taş Balta (ters)",
      "tur": "calisma_masasi",
      "oruntu": [
        8,
        8,
        0,
        100,
        8,
        0,
        100,
        0,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 151,
      "sonuc_miktar": 1
    },
    "tarif_23": {
      "ad": "Demir Balta",
      "tur": "calisma_masasi",
      "oruntu": [
        142,
        142,
        0,
        142,
        100,
        0,
        0,
        100,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 152,
      "sonuc_miktar": 1
    },
    "tarif_24": {
      "ad": "Demir Balta (ters)",
      "tur": "calisma_masasi",
      "oruntu": [
        142,
        142,
        0,
        100,
        142,
        0,
        100,
        0,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 152,
      "sonuc_miktar": 1
    },
    "tarif_25": {
      "ad": "Altın Balta",
      "tur": "calisma_masasi",
      "oruntu": [
        143,
        143,
        0,
        143,
        100,
        0,
        0,
        100,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 153,
      "sonuc_miktar": 1
    },
    "tarif_26": {
      "ad": "Altın Balta (ters)",
      "tur": "calisma_masasi",
      "oruntu": [
        143,
        143,
        0,
        100,
        143,
        0,
        100,
        0,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 153,
      "sonuc_miktar": 1
    },
    "tarif_27": {
      "ad": "Elmas Balta",
      "tur": "calisma_masasi",
      "oruntu": [
        0,
        168,
        168,
        0,
        100,
        168,
        0,
        100,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 154,
      "sonuc_miktar": 1
    },
    "tarif_28": {
      "ad": "Elmas Balta (ters)",
      "tur": "calisma_masasi",
      "oruntu": [
        168,
        168,
        0,
        168,
        100,
        0,
        0,
        100,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 154,
      "sonuc_miktar": 1
    },
    "tarif_29": {
      "ad": "Sandık",
      "tur": "calisma_masasi",
      "oruntu": [
        5,
        5,
        0,
        5,
        5,
        0,
        0,
        0,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 22,
      "sonuc_miktar": 1
    },
    "tarif_30": {
      "ad": "Fırın",
      "tur": "calisma_masasi",
      "oruntu": [
        8,
        8,
        8,
        8,
        0,
        8,
        8,
        8,
        8
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 23,
      "sonuc_miktar": 1
    },
    "tarif_31": {
      "ad": "Kapı",
      "tur": "calisma_masasi",
      "oruntu": [
        7,
        7,
        0,
        7,
        7,
        0,
        7,
        7,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 20,
      "sonuc_miktar": 1
    },
    "tarif_33": {
      "ad": "Meşale (Kömür + Çubuk)",
      "tur": "calisma_masasi",
      "oruntu": [
        165,
        0,
        0,
        100,
        0,
        0,
        0,
        0,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 27,
      "sonuc_miktar": 4
    },
    "tarif_34": {
      "ad": "Çakmak (Demir Külçesi + Çakıl Taşı)",
      "tur": "serbest",
      "oruntu": [
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0
      ],
      "malzemeler": [
        {
          "id": 142,
          "miktar": 1
        },
        {
          "id": 161,
          "miktar": 1
        }
      ],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 160,
      "sonuc_miktar": 1
    },
    "tarif_35": {
      "ad": "Ham Demir → Demir Külçesi",
      "tur": "firin",
      "oruntu": [
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0
      ],
      "malzemeler": [],
      "girdi": 140,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 142,
      "sonuc_miktar": 1
    },
    "tarif_36": {
      "ad": "Ham Altın → Altın Külçesi",
      "tur": "firin",
      "oruntu": [
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0
      ],
      "malzemeler": [],
      "girdi": 141,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 143,
      "sonuc_miktar": 1
    },
    "tarif_37": {
      "ad": "Kum → Cam",
      "tur": "firin",
      "oruntu": [
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0
      ],
      "malzemeler": [],
      "girdi": 4,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 9,
      "sonuc_miktar": 1
    },
    "tarif_38": {
      "ad": "Kırıktaş → Taş",
      "tur": "firin",
      "oruntu": [
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0
      ],
      "malzemeler": [],
      "girdi": 8,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 3,
      "sonuc_miktar": 1
    },
    "tarif_39": {
      "ad": "Çiğ Biftek → Pişmiş Biftek",
      "tur": "firin",
      "oruntu": [
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0
      ],
      "malzemeler": [],
      "girdi": 145,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 147,
      "sonuc_miktar": 1
    },
    "tarif_40": {
      "ad": "Çiğ Koyun Eti → Pişmiş Koyun Eti",
      "tur": "firin",
      "oruntu": [
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0
      ],
      "malzemeler": [],
      "girdi": 146,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 148,
      "sonuc_miktar": 1
    },
    "tarif_41": {
      "ad": "Odun -> Kömür",
      "tur": "firin",
      "oruntu": [
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0
      ],
      "malzemeler": [],
      "girdi": "5",
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": "165",
      "sonuc_miktar": 1
    },
    "tarif_42": {
      "ad": "Kova",
      "tur": "calisma_masasi",
      "oruntu": [
        0,
        0,
        0,
        142,
        0,
        142,
        0,
        142,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": "162",
      "sonuc_miktar": 1
    },
    "tarif_32": {
      "ad": "Kömür Blok",
      "tur": "calisma_masasi",
      "oruntu": [
        165,
        165,
        165,
        165,
        165,
        165,
        165,
        165,
        165
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": "33",
      "sonuc_miktar": 1
    },
    "tarif_43": {
      "ad": "Kömür",
      "tur": "calisma_masasi",
      "oruntu": [
        0,
        0,
        0,
        33,
        0,
        0,
        0,
        0,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": "165",
      "sonuc_miktar": 9
    },
    "tarif_44": {
      "ad": "demir blok",
      "tur": "calisma_masasi",
      "oruntu": [
        142,
        142,
        142,
        142,
        142,
        142,
        142,
        142,
        142
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": "32",
      "sonuc_miktar": 1
    },
    "tarif_45": {
      "ad": "demir külçesi",
      "tur": "calisma_masasi",
      "oruntu": [
        32,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": "142",
      "sonuc_miktar": 9
    },
    "tarif_46": {
      "ad": "altın blok",
      "tur": "calisma_masasi",
      "oruntu": [
        143,
        143,
        143,
        143,
        143,
        143,
        143,
        143,
        143
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": "31",
      "sonuc_miktar": 1
    },
    "tarif_47": {
      "ad": "altın külçesi",
      "tur": "calisma_masasi",
      "oruntu": [
        31,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": "143",
      "sonuc_miktar": 9
    },
    "tarif_48": {
      "ad": "Altın Elma",
      "tur": "calisma_masasi",
      "oruntu": [
        143,
        143,
        143,
        143,
        167,
        143,
        143,
        143,
        143
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 169,
      "sonuc_miktar": 1
    },
    "tarif_49": {
      "ad": "Elmas Blok",
      "tur": "calisma_masasi",
      "oruntu": [
        168,
        168,
        168,
        168,
        168,
        168,
        168,
        168,
        168
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 30,
      "sonuc_miktar": 1
    },
    "tarif_50": {
      "ad": "Elmas",
      "tur": "calisma_masasi",
      "oruntu": [
        30,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 168,
      "sonuc_miktar": 9
    },
    "tarif_zirh_deri_kask": {
      "ad": "Deri Kask",
      "tur": "calisma_masasi",
      "oruntu": [
        180,
        180,
        180,
        180,
        0,
        180,
        0,
        0,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 200,
      "sonuc_miktar": 1
    },
    "tarif_zirh_deri_gogusluk": {
      "ad": "Deri Gogusluk",
      "tur": "calisma_masasi",
      "oruntu": [
        180,
        0,
        180,
        180,
        180,
        180,
        180,
        180,
        180
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 201,
      "sonuc_miktar": 1
    },
    "tarif_zirh_deri_pantolon": {
      "ad": "Deri Pantolon",
      "tur": "calisma_masasi",
      "oruntu": [
        180,
        180,
        180,
        180,
        0,
        180,
        180,
        0,
        180
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 202,
      "sonuc_miktar": 1
    },
    "tarif_zirh_deri_bot": {
      "ad": "Deri Bot",
      "tur": "calisma_masasi",
      "oruntu": [
        0,
        0,
        0,
        180,
        0,
        180,
        180,
        0,
        180
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 203,
      "sonuc_miktar": 1
    },
    "tarif_zirh_demir_kask": {
      "ad": "Demir Kask",
      "tur": "calisma_masasi",
      "oruntu": [
        142,
        142,
        142,
        142,
        0,
        142,
        0,
        0,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 210,
      "sonuc_miktar": 1
    },
    "tarif_zirh_demir_gogusluk": {
      "ad": "Demir Gogusluk",
      "tur": "calisma_masasi",
      "oruntu": [
        142,
        0,
        142,
        142,
        142,
        142,
        142,
        142,
        142
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 211,
      "sonuc_miktar": 1
    },
    "tarif_zirh_demir_pantolon": {
      "ad": "Demir Pantolon",
      "tur": "calisma_masasi",
      "oruntu": [
        142,
        142,
        142,
        142,
        0,
        142,
        142,
        0,
        142
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 212,
      "sonuc_miktar": 1
    },
    "tarif_zirh_demir_bot": {
      "ad": "Demir Bot",
      "tur": "calisma_masasi",
      "oruntu": [
        0,
        0,
        0,
        142,
        0,
        142,
        142,
        0,
        142
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 213,
      "sonuc_miktar": 1
    },
    "tarif_zirh_altin_kask": {
      "ad": "Altin Kask",
      "tur": "calisma_masasi",
      "oruntu": [
        143,
        143,
        143,
        143,
        0,
        143,
        0,
        0,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 220,
      "sonuc_miktar": 1
    },
    "tarif_zirh_altin_gogusluk": {
      "ad": "Altin Gogusluk",
      "tur": "calisma_masasi",
      "oruntu": [
        143,
        0,
        143,
        143,
        143,
        143,
        143,
        143,
        143
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 221,
      "sonuc_miktar": 1
    },
    "tarif_zirh_altin_pantolon": {
      "ad": "Altin Pantolon",
      "tur": "calisma_masasi",
      "oruntu": [
        143,
        143,
        143,
        143,
        0,
        143,
        143,
        0,
        143
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 222,
      "sonuc_miktar": 1
    },
    "tarif_zirh_altin_bot": {
      "ad": "Altin Bot",
      "tur": "calisma_masasi",
      "oruntu": [
        0,
        0,
        0,
        143,
        0,
        143,
        143,
        0,
        143
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 223,
      "sonuc_miktar": 1
    },
    "tarif_zirh_elmas_kask": {
      "ad": "Elmas Kask",
      "tur": "calisma_masasi",
      "oruntu": [
        168,
        168,
        168,
        168,
        0,
        168,
        0,
        0,
        0
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 230,
      "sonuc_miktar": 1
    },
    "tarif_zirh_elmas_gogusluk": {
      "ad": "Elmas Gogusluk",
      "tur": "calisma_masasi",
      "oruntu": [
        168,
        0,
        168,
        168,
        168,
        168,
        168,
        168,
        168
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 231,
      "sonuc_miktar": 1
    },
    "tarif_zirh_elmas_pantolon": {
      "ad": "Elmas Pantolon",
      "tur": "calisma_masasi",
      "oruntu": [
        168,
        168,
        168,
        168,
        0,
        168,
        168,
        0,
        168
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 232,
      "sonuc_miktar": 1
    },
    "tarif_zirh_elmas_bot": {
      "ad": "Elmas Bot",
      "tur": "calisma_masasi",
      "oruntu": [
        0,
        0,
        0,
        168,
        0,
        168,
        168,
        0,
        168
      ],
      "malzemeler": [],
      "girdi": 0,
      "girdi_miktar": 1,
      "yakit_miktar": 1,
      "pisirme_suresi": 10,
      "sonuc": 233,
      "sonuc_miktar": 1
    }
  },
  "varsayilan_entity": "bos_entity_gorseli",
  "dunya_ayarlari": {
    "yukseklik": 96,
    "sinir": 0,
    "yer_yuzu": {
      "dag_min": 26,
      "dag_max": 82,
      "agac_min": 3,
      "agac_max": 6,
      "maden_siklik": 100,
      "agaclar": true,
      "agac_odun": 5,
      "agac_yaprak": 6,
      "agac_siklik": 1.5,
      "yapi_siklik": 0
    },
    "gok_yuzu": {
      "bulutlar": true,
      "renk": "#80dbff",
      "bulut_renk": "#e5ffff"
    }
  },
  "yapilar": {
    "yapi_1797270994634": {
      "ad": "Yıkık Nether Portal",
      "siklik": 1,
      "blok": 28,
      "bloklar": [
        [
          3,
          0,
          0,
          28
        ],
        [
          3,
          0,
          1,
          28
        ],
        [
          3,
          1,
          1,
          28
        ],
        [
          3,
          0,
          2,
          28
        ],
        [
          3,
          1,
          2,
          28
        ],
        [
          4,
          0,
          0,
          28
        ],
        [
          4,
          0,
          1,
          28
        ],
        [
          4,
          1,
          1,
          16
        ],
        [
          4,
          0,
          2,
          28
        ],
        [
          4,
          1,
          2,
          25
        ],
        [
          5,
          0,
          0,
          28
        ],
        [
          5,
          0,
          1,
          28
        ],
        [
          5,
          0,
          2,
          28
        ],
        [
          5,
          1,
          2,
          28
        ],
        [
          6,
          0,
          1,
          28
        ],
        [
          6,
          0,
          2,
          28
        ],
        [
          0,
          0,
          0,
          28
        ],
        [
          0,
          0,
          1,
          28
        ],
        [
          0,
          0,
          2,
          28
        ],
        [
          0,
          1,
          2,
          28
        ],
        [
          1,
          0,
          0,
          28
        ],
        [
          1,
          0,
          1,
          28
        ],
        [
          1,
          1,
          1,
          28
        ],
        [
          1,
          0,
          2,
          28
        ],
        [
          1,
          1,
          2,
          28
        ],
        [
          2,
          0,
          0,
          28
        ],
        [
          2,
          0,
          1,
          28
        ],
        [
          2,
          1,
          1,
          16
        ],
        [
          2,
          0,
          2,
          28
        ],
        [
          2,
          1,
          2,
          25
        ],
        [
          0,
          0,
          3,
          28
        ],
        [
          0,
          0,
          4,
          28
        ],
        [
          0,
          0,
          5,
          28
        ],
        [
          0,
          1,
          5,
          28
        ],
        [
          0,
          0,
          6,
          28
        ],
        [
          0,
          1,
          6,
          28
        ],
        [
          0,
          0,
          7,
          28
        ],
        [
          1,
          0,
          3,
          28
        ],
        [
          1,
          1,
          3,
          28
        ],
        [
          1,
          2,
          3,
          16
        ],
        [
          1,
          3,
          3,
          16
        ],
        [
          1,
          4,
          3,
          16
        ],
        [
          1,
          0,
          4,
          28
        ],
        [
          1,
          1,
          4,
          28
        ],
        [
          1,
          0,
          5,
          28
        ],
        [
          1,
          1,
          5,
          16
        ],
        [
          1,
          0,
          6,
          28
        ],
        [
          1,
          1,
          6,
          16
        ],
        [
          1,
          0,
          7,
          28
        ],
        [
          2,
          0,
          3,
          28
        ],
        [
          2,
          1,
          3,
          28
        ],
        [
          2,
          2,
          3,
          16
        ],
        [
          2,
          0,
          4,
          28
        ],
        [
          2,
          1,
          4,
          25
        ],
        [
          2,
          0,
          5,
          28
        ],
        [
          2,
          1,
          5,
          28
        ],
        [
          2,
          0,
          6,
          28
        ],
        [
          2,
          0,
          7,
          16
        ],
        [
          3,
          0,
          3,
          28
        ],
        [
          3,
          1,
          3,
          28
        ],
        [
          3,
          2,
          3,
          16
        ],
        [
          3,
          0,
          4,
          28
        ],
        [
          3,
          1,
          4,
          25
        ],
        [
          3,
          0,
          5,
          28
        ],
        [
          3,
          1,
          5,
          31
        ],
        [
          3,
          0,
          6,
          28
        ],
        [
          3,
          1,
          6,
          28
        ],
        [
          3,
          0,
          7,
          25
        ],
        [
          4,
          0,
          3,
          28
        ],
        [
          4,
          1,
          3,
          28
        ],
        [
          4,
          2,
          3,
          16
        ],
        [
          4,
          3,
          3,
          16
        ],
        [
          4,
          0,
          4,
          28
        ],
        [
          4,
          1,
          4,
          28
        ],
        [
          4,
          2,
          4,
          22
        ],
        [
          4,
          0,
          5,
          28
        ],
        [
          4,
          1,
          5,
          25
        ],
        [
          4,
          0,
          6,
          28
        ],
        [
          4,
          1,
          6,
          16
        ],
        [
          4,
          0,
          7,
          28
        ],
        [
          5,
          0,
          3,
          28
        ],
        [
          5,
          0,
          4,
          28
        ],
        [
          5,
          1,
          4,
          28
        ],
        [
          5,
          0,
          5,
          28
        ],
        [
          5,
          1,
          5,
          28
        ],
        [
          5,
          0,
          6,
          28
        ],
        [
          5,
          1,
          6,
          28
        ],
        [
          5,
          0,
          7,
          28
        ],
        [
          6,
          0,
          3,
          28
        ],
        [
          6,
          0,
          4,
          28
        ],
        [
          6,
          0,
          5,
          28
        ],
        [
          6,
          1,
          5,
          28
        ],
        [
          6,
          0,
          6,
          28
        ],
        [
          6,
          0,
          7,
          28
        ],
        [
          7,
          0,
          5,
          28
        ]
      ],
      "w": 8,
      "h": 5,
      "d": 8,
      "spawn_bloklari": [
        "1",
        "3",
        "4"
      ]
    }
  },
  "komutlar": {
    "tp": {
      "ad": "Işınlan",
      "satir": "/tp",
      "admin_olmayan": false,
      "kod": "const [oyuncu, hedef] = api.args;\nif (!oyuncu) {\n  api.say('Kullanım: /tp [oyuncu|@a|@s|@r] [hedef|@s|@r]');\n} else if (hedef === '@a') {\n  api.say('İkinci parametrede @a kullanılamaz.');\n} else {\n  const kaynaklar = api.resolve(oyuncu);\n  if (!kaynaklar.length) api.say('Oyuncu bulunamadı.');\n  else if (!hedef) {\n    if (oyuncu === '@a') api.say('/tp @a için ikinci hedef gereklidir.');\n    else { const p = api.players[kaynaklar[0]]; api.teleport(api.playerId, p.x, p.y, p.z); api.say(api.player.name + ', ' + p.name + ' yanına ışınlandı.'); }\n  } else {\n    const hedefler = api.resolve(hedef);\n    if (!hedefler.length) api.say('Hedef oyuncu bulunamadı.');\n    else { const p = api.players[hedefler[0]]; kaynaklar.forEach(id => api.teleport(id, p.x, p.y, p.z)); api.say('Işınlama tamamlandı.'); }\n  }\n}"
    },
    "gamemode": {
      "ad": "Oyun Modu",
      "satir": "/gamemode",
      "admin_olmayan": false,
      "kod": "const mod = (api.args[0] || '').toLowerCase();\nif (['creative','c','yaratici','yaratıcı'].includes(mod)) {\n  api.setGamemode(true);\n  api.say('Oyun modu Yaratıcı oldu.');\n} else if (['survival','s','hayatta'].includes(mod)) {\n  api.setGamemode(false);\n  api.say('Oyun modu Hayatta Kalma oldu.');\n} else api.say('Kullanım: /gamemode creative | survival');"
    },
    "gm": {
      "ad": "Oyun Modu (kısa)",
      "satir": "/gm",
      "admin_olmayan": false,
      "kod": "const mod = (api.args[0] || '').toLowerCase();\nif (['creative','c','yaratici','yaratıcı'].includes(mod)) { api.setGamemode(true); api.say('Oyun modu Yaratıcı oldu.'); }\nelse if (['survival','s','hayatta'].includes(mod)) { api.setGamemode(false); api.say('Oyun modu Hayatta Kalma oldu.'); }\nelse api.say('Kullanım: /gm c | /gm s');"
    },
    "give": {
      "ad": "Eşya Ver",
      "satir": "/give",
      "admin_olmayan": false,
      "kod": "const [sel, isimHam, miktarHam, ozelHam] = api.args;\nif (!sel || !isimHam) {\n  api.say('Kullanım: /give <@a|@s|@r|oyuncu> <eşya_adı|id> <miktar> [free,eat:doyurma:can,damage:hasar,health:can]');\n  return;\n}\nconst miktar = Math.max(1, Math.floor(Number(miktarHam) || 1));\nconst hedefler = api.resolve(sel);\nif (!hedefler.length) { api.say('Oyuncu bulunamadı: ' + sel); return; }\nconst itemId = api.findItem(isimHam);\nif (!itemId) { api.say('Eşya bulunamadı: ' + isimHam); return; }\nconst flags = { free: false, eat: null, damage: null, health: null };\nconst ozelStr = (ozelHam || '').trim();\nif (ozelStr) {\n  ozelStr.split(',').map(s => s.trim()).filter(Boolean).forEach(part => {\n    const low = part.toLowerCase();\n    if (low === 'free') flags.free = true;\n    else if (low.startsWith('eat:')) {\n      const bits = part.split(':');\n      flags.eat = { aclik: Number(bits[1]) || 0, can: Number(bits[2]) || 0 };\n    } else if (low.startsWith('damage:')) flags.damage = Number(part.split(':')[1]) || 0;\n    else if (low.startsWith('health:')) {\n      const h = Number(part.split(':')[1]);\n      flags.health = Number.isFinite(h) ? h : null;\n    }\n  });\n}\nlet ok = 0;\nfor (const tid of hedefler) {\n  const r = api.giveItem(tid, itemId, miktar, flags);\n  if (r && r.ok) ok++;\n  else if (r && r.reason) api.say(((api.players[tid] && api.players[tid].name) || tid) + ': ' + r.reason);\n  if (flags.health !== null) api.setHealth(tid, flags.health === 0 ? 1e9 : flags.health);\n}\napi.say(ok + ' oyuncuya verildi: #' + itemId + ' x' + miktar + (ozelStr ? ' [' + ozelStr + ']' : ''));\n"
    }
  }
},"png":{"bloklar/cimen_ust.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABZElEQVR4AVzSMUpDURAF0MdUwSKEX1iIWFmksLAUS2tX4ApcgpWrcA2uwRW4AgsLKxGLFJ+QIqT7yRky8EhguDN37tyZ90k8vi6nl4+HCT6/301Pb7dTIa5qmuLlQh3z81nzu1wu2mbcSdtiOGvzYdb0IPLr8x8k//szZk4fm9WuaSqwV9dDI6gaCmb6zKFgHpkcr0Csx21ukTMvlNPqw1oSnG1F/n2vW4VNemooaFxTZup8QrodnuI7IIVNtuMskBuGZSaPm/uLRmDINrWcWC1nBksHDbsybBc2cSaGBIaIBEM1UxoczI/IsRfUG11DZAFDaBGtnGEYVhAIZIkMq4WNhWaEOogMEgikM3E2qV1kiSF6nBrmEwwUYbvTDTNhipPTqJmo5WnQf7TerHIoDDGx2QJGIdHghmBGIPpczQT2M3kBwrAms1Nk5Bn5tMMfTp+ZmTDgIyGEJg4Wr9YzwEgPunoPAAD//8Dd30cAAAAGSURBVAMArzkqjAO1vwEAAAAASUVORK5CYII=","bloklar/cimen_yan.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAB2ElEQVR4ATzTwWrTQRAG8GEPJYQQQighiIQgHkIRCZ56kCKeRHrwKD6Bj+DJp/AZfIbiA0gPIiKliASRIEFCKOFPKKEU0v1t2AY+Zr7ZmW9m9r9Jpx8nuw9nL3fs+8/Hu3efprtqxSqXU+N8wFN30Aq/h5NeNFdbbvT67ej2W+GMFbz4umBKfD67Kr781Cy34RDZbDYxetyP8y+/A5fF/vr2r4jhxNnLH/MilpDUvmXi9WJSik+bSRAjzp78H8fiz6rkKOSczMZBOClWKNiavAjJ8+U6JJTinNhtt4KoArlVTCxNfw5jc70tHYlAr9MKIk9nw2jyWQXxxWodb2+n0goS9U7uoOPq+1ngMBr0AviPnr8p8fVmf8lEqmi6+LuM88t56USIrEM+4CBGsIqIEc8THOROXTyqMsK3GhGTmYLI0XgY/AeH+bPn9cpXqKosVQLVVhExwFmQk5rrmzz+TdnR5R0+e5UvsHFeoKtpTKEBzheTkEaD7v0KEgSPj0ZZdFuA17gGuLVYYskuiM4SqBvTeHVXcZc9X+4n0925unIHlQgAZeDX5CfjQV7zIGP/33EGRYCjM6FOfhO47mJ8Yh6Wz1gnqTZ5A0gt1FERKLQiKK45zkwEdwAAAP//TrC+nQAAAAZJREFUAwBQNjx+mcfYKgAAAABJRU5ErkJggg==","bloklar/toprak.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABnklEQVR4AUzTIUsDUBQF4McLMmSMBRliGGISMYnBYDAYDCJms3k/wV+wLEajP2HRaFoSMcqCYSyMMWSszPc9d4fC8d177n3nnvu25afe9Qr695erQO/mdBP/5x7uzlfw/Njf1PP3ZJrmP4vU3G6kWTlH42lqNxvJX+S4bqedpvNFapW+qDkzQqNkb6edNAbnxOOcR/u7aefkKg0HL0mve9k/ylxoMs3ZWk/iRg+H3KqBfiLVAWVk4/Ci2g8RFwmBC3oWn6+1R4yrDgSIgKlEOCMSUOfCZDFUB+xJJsNBfSQT7Q3ig/PbyhPURyRE8/vXOL19jOonEEKKYnABcARDBEe8ONgqL9+Sp1CWiK1GhDMuiHgvsTXkWXOoOqni4gwRHMidoKc84rLYX9YdPZ7PeTSeqVeYwg0XBsjFOA2522ltVtCAPDvqFtFFhTx4A+TWchLLdpGYrIE6m+zFrniPHc5MV3evvkEkCKAM4mg+3u+UNbcK/n4nalAFBCYTaq6/wqbj1Ij5YvkYw0mc2XdAEhdNdAlctCK4HD1qHMEvAAAA//8n977KAAAABklEQVQDAAXWMH5gQ7gWAAAAAElFTkSuQmCC","bloklar/tas.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABSElEQVR4AVzSsbHCQAwE0BvHhASEBIQUQFkUQAEUQFEuwKEDhw4cOvf305/1MDAsWq1W0vlw936/t9frtT2fzw3/fD4VaYEari4G8u50OrXL5VKY57lB2z/TNDU1WJZlV/6/dH46b7euawNloqL8fr+TDtDV6eM4li7vsGEYjs2abaHjaufzueo20gxThxpgakQGuQiabcpQTYaKUAMYJYka5BmKGyqqZShed4CkKDrqt4bTLLD9dru1vu9ZW/0LxfYfGwPmXToumO7fuF6vpSXWCZjBFnDLeWbbfgfxgpPVHTBIEvE8s2Ex0yyIj34MkGgUsx2nAZ7G7/wYoBjYpIGRJgIeuBNal20KOZ7mGOhA0xAux+sESdwyk2ZFugVicpwH8C4vhabH48FXr60ik8chqstxJ1WH4z3Ii8FkK2Pg5dEEmqLz/gEAAP//B3fKFQAAAAZJREFUAwDtuyAY3ZRfjgAAAABJRU5ErkJggg==","bloklar/kum.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABb0lEQVR4AUzTsUpDQRAF0GWrZQsJwULEyg+2tvYL/AZrsbKwChYiKSSIxSNdnDPJwAtMZvbOvXdm30v6x+vjSXy+P2V+e3nIDFPD1wHf755PMHUfYzaf43Fpm+2NMnPhCVy+cODH5a8dDj+JdiChxu9h327v7hsCHEOuwFGX2LlvYmoJ1rXmnOft1MwI1dvtdateJx7zKte2QdUmIRMKte2YOBsmdwATgQRUIzBxxpGF6XAceAeY6iA0EL+/dm1ZlgwcmA1x1MJGXUE0476AEdcRcEKhJrThDJ6zLQzJt1BNADOBiDRWhni2YiCYd4DJyAACRNOQmDHGmTFdhguafAbuxohQA0mzMEKcMsVRe9D5FhyANjBRrSkT6zNjahu4mmk+xBH3nLEeMJvxU9WElVDNqLJaL69QU1Mc/wlGtQEMUS58xEBh43wLmhxlQWwDwhmbeSb6zoYJVxlhdP4vxNQSIiLIMFHkGWbO9bDx/gEAAP//BeCcGwAAAAZJREFUAwAonk6yb/zJbgAAAABJRU5ErkJggg==","bloklar/odun_yan.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAB30lEQVR4AUyTSUsDQRCF63X2kA1Cjl7yC8TtJoLoXdzwJoiK21UQ/bs5BAI5ZN/b+UpG0lB0db+qV69qesLdaTt+P57Fj9uj+Hq1H6+Od+L7zaGff57O49v1gZ/Bvh5O4/PFbvy8P/G7l8u9GHK5nLGKxaLFGE0SR/dXq5X7mUzGQgi2Xq9ts9kY98SSGxaLhQfPZjMHySCIAPxsNmsYJCSwb5P9K8jn85aSUUmSFQoFrzafz13Bcrk0TJJBRJFQLpc9aDQaWaPRMFapVLJarWaTycRJIe50Ok44Ho8NtZKcJFDZkoUs2BPXAdpAMsm0gE9V/G3zGZAEgSQjkCQIMIIhxpDMXYpLMp+BpH+pJFiyqAZp4vpw8SFI5wPOOfR6PatWq94fvTMwPhMV8emXeUCAdbtdIwei4XBoAUkcAEnkjAp2SV6dOVEtxSHFuAtITHsiECKqOxiCfz4KEIdscB4dZ4r4V+ACkCRIUIBPMLskJ8IHZ7dk0XKAvd/ve8BgMLBKpZJA5nOBqNls+oAJ5l3U63Vrt9s+s1arZd4CjC4nkSzJqDKdTv09wCb9zYIZoIr+07ZDKh2AqfMOSKI6CSjEB8fAMO7ZAyAKMC5gpgJEkvwPhFj6+0tRBxE7Mb8AAAD//xTSgdkAAAAGSURBVAMAq+VgkWHUL1QAAAAASUVORK5CYII=","bloklar/odun_ust.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAACi0lEQVR4ATyT6WtTQRTFz0zaZtUkTZOm6WqxtQ0UbS0qfpCqVAMurYoVFxBxAf3DxC8iYhFBRFTQL6JIkaLQxaZt2mY1i2Qfc26XB8O8d2fmnHt/d56+dW7I3D4/bG6cHTBPZk6Ym5OHzMMrR83j68fNvUuHzZ1IWNa458H0mHl0ddzcvTBi7k+NSlw7HA4YY+D1elGv16G1Bp9qtYpischXtLS0wGKxgLFKpSJx7nU6ndC5XE4ELp4axNhgABPjB3F5YgiRk/24NjkiY/pMGFOnhzE64MexcAgzkSOgEIemCm3+ROOc0O7fh7VYGvFkQbJRSmF9I4NE6h+6Qq2SyWY8B6vVup0xVVgCUw8G9stmn9eOQJsLW4m8fPNgKOiR71aPTYzK5bLMkgEFOju8WF1PobvTJ+50Yay32y9xZsE1Zkcjm80GDl0oFESpVCqhqalpDxBdF5c3JAMKESDBEXqtVhMGSilou92+VyuV6XCgtx1k4rAB5WIGsc2/ktnKagLcw/qbm5u3GdDZ4/FIJ/jOLDizdZzpSj5ktXuIJXMfOWgucDCQyhSlC3QkSGVxwmr3oqerTUphLLqWlIzT6bSYajSefD4P1qWUkjbRiRAJ0O9zYmEpBqWUDF4o7Dzkol0uF1gC+9zW6gAdeIhtY1dIv68nAA7uYXvJhxo+nw+a7lJL4woTINOlCA9SiK1jSQTIS0ZRZuF2u0FGmkAIisrksLyyhf6+IDra3VIrN/Egv3nY2riBfKcx2WkGKPDi3U98+r6E+WgOsx9/4+X7eTx7/Q2vPvzCm8+LeP52Dj8WkvgyF8XT2a/yY7EMESBAAlFKgT9XJpMBL8xu+7LZrABUSkmckLnO/+g/AAAA//9purq1AAAABklEQVQDAIkTc5YlLZOyAAAAAElFTkSuQmCC","bloklar/yaprak.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABi0lEQVR4AUzSMUoDURAG4LdTiIikCEsQSWEhIqksrC09gYew8gSWnsDKQ3gCS2sLqyBiYRFEwmIRRCRNst/ACwn8eW/m/2fmn92N0v/Ob49XJ9fjlbMPy+X9Wd6d46tRcu6Al3OqCX/fb4syaHfLcLRfNHm6eW3cP6ddmT3OG5wCefq9dieHHE3aEv4OTgf4xKL7L0TT56+MTZP7mf9mrBmIacIUDJE78q9bSqUr0wQvdx+NxvUuNjgdKEbA9n3Yr/T+MGs05MS5zWsSrChEOsFU4MhUz0EMeA/Ts8KFLmwTIU0Ug7scsdPzqjlO3EM3pFOCGMm+nCI8jlu8t2GAtTYrSLJUxewrAC6JNQYa4Dp8A0AgWcUmEOM0JuaChgsnhFeBdFa7k4vD/KgUyBNaB9wN0dzQ/JRr0mka+3UlQnk54IzGW9M8CCTAl4UANokVgxxYiVMu1QabFVbxroFN0ARvGuC483A1DJNMtw+YpkgexHbXDBRVnYHhfRMJTDCNNWJ5sLsTOACriNcAAAD//5O2FrcAAAAGSURBVAMAHmtggiRt5qgAAAAASUVORK5CYII=","bloklar/tahta.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABaklEQVR4AZSSTUsCURSGXy4uwkUgmIgMIqFii3HS4aaGqSDiIlzaF1n0G/oNUfRBhb8hij6o6K+4du3Ctbi7zbkwcedIDA68nHPuufcwz8sRH3cD9Xy5r95vj9XwvK2eLvrq9fpIvVwd6LOf4Zn6vB+o78dTHd9uDtXXw4n3pu/d2VNiNpvB1HQ6hSmzRznYJ1iNaDQaEO/zWozHY/iaz+cYjUYB+b3/oiiVHNRqFfix2+2gXt9Go1FHq9VAJLKCVCqtlctt6Eh1MmmBtOABcS6j0AGcmddiMpnAFGclX8wz7pFIJFKIx5OIxdY891c1VyaThWVlNG+lIrUn5Ivj2Gg2d5DNrqPX20Wn04bgv8Rr7oe5I5QvDOAP+EC+J4E9IFbTD8o5M90xfRGuW0K5vIl02gJxSumCVK1ugSSlhOM4cF06l7BtG/l8HoVCAcViEYI4THGEsFpwprAHvP/ngc9F3KaI2ZTZo/wXAAD//7iLWH0AAAAGSURBVAMAPPvEzIhKLJcAAAAASUVORK5CYII=","bloklar/kirik_tas.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABzklEQVR4AXRTy85BMRCe1t2bWAkbCRtBIli4hrexIh5FEATBziUSERux8iru5+83nB5Hfif92vk67dfOdI6MRqNGq9UyMJpoNBpGs9m0zcFXr9cNALYJSeqbTCaqt9psNqPpdGpNKCuTydDz+SQhhGJWYwHQUqlEhUIBJmExGx/dfD4nwzDofr9/zBJpgcFgQB6Ph51YHI/H2Y7FYpRMJtleLpcEMHl3WgC80+lgYKxWKx5dLhefnEqlyBRlx7vTAsFg8D1lH6SULPB4POh6vdqdimmB4/FIgUBATdnbYrHga+Pq2+3W7lRMCyibTqcT5XI5yufzoD8BP4AFslgsYtTA841GI81hIPZEIkHq7UEZCA0vJ824KpUKVatVdn53iP98PusnFEKQ2+3m3EiciA1Q9Pl8/4psNhsuov1+j6Vso6hAJDrA4XCwotPppFqthikbdrud5uPxmHq9Hg2HQ6uQ2u02XS4XvuZ3tUUiEUJBYTRVQqEQhcNhSwAOFFK326V+vw/KwEaEJ4TQ/wE2e71e8vv9LwFcuVwuk/ki2WyW0uk0C6D+sRAhfoYhxEuQc4As4z9ATNiF8kUuYOP02+1G6/UalHE4HDiRSO4fAAAA//9fzx85AAAABklEQVQDAExHy98sF9ZuAAAAAElFTkSuQmCC","bloklar/cam.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAkklEQVR4AaSTPQ6AIAxGgcHZeABP4vE9iQcwzi7II2nDwL8mX4ol77UL7rxu/yfOhO/YNzuTgJoo4ECe1/u0cm5FBcDrYq3UFij3KpiBkahgdDIwUQEb0MgFea5PTwX85AJck1cFLZiBRUEPXBXU1kYOTIobcJkLcCofEghMFXm3AIjJUocFwEBSOZO4wexzRvABAAD//wDWIGMAAAAGSURBVAMAVQWxUa3IqI4AAAAASUVORK5CYII=","bloklar/tugla.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAACXUlEQVR4ATyTaUvUURSHf143FD9CtEc7UWSQBUFgG0EQtH2FaLXcMU0NrSxtcV/T0rQsgnrVN+ltCy2zb47ODDefA+PA5dz/2e55zjnjZs4d85yJM1X+84dZj+RMnT3qOfMXqv3CxRN+uLrSf/2y6GfPH/fvL5/yi1dO+3eXTnqXTCYVi8WUSCTknDPJdzqd1tLSklZWVrS8vGw+RUVFwj8YDNp3KpWSyzsRVFJSYgnQxeNxRaNRhcNhkyTM5XJmz2QyJrG7fS0PtLe5Q1XdffYi35Udj3Ww/ZGdTTfrtaPunva3dokEyJ31rdrV0KatNU1y4VfDSs5NKjE7oYKCAqUXphWdGdXvkef6Odhrtj+jL5T7OGeI/8b7FX8zbvbg5KAcHJQJQmlpqSiVOwiwYwMJPxApGzs9Q+9wgonA4uJiEcCdgEgkssZKEIcgkucTuQ3Xa7X+2l1tud1ojPCuu1qjPU3t1gN6wX3bnWYVFhZqd+N960m+Tw6e2OsxwUklkekR68OvoT59738iJHbYy8rKFJgYED70jN5ZDyiZ+Wr1R5mUiASBkkOhkJh9npvyQQTXYeRCACXilA/EicQcelVeXm6LxAPEIB3s22tbjNl7bzvBjGE/3NVr8z7Q1m17wAP0gpjNtxrEPjj/aV6pt1P6O/ZSTOFbT6exwwwv/Mwb7mw2qx8DTxWaGrIYfFwgELCyQGHv6Qc4lEeZsGMDDRv86NGB5lBipFkgoOROMqYCOwddRUWFPYY/dqSDaeONOh3q7FmdgXTk4TPjRcdO8F+gR+wLD/BfwAcdO/EfAAD///CXjAsAAAAGSURBVAMAn1gnC3z5jnkAAAAASUVORK5CYII=","bloklar/komur_cevheri.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABo0lEQVR4AUzTPa7xURAG8In6lrdQiYRSKWIJFmABegqdhkpDpaG3AAvQaRVKJYmoFEq91++8Gbn/eDJzZp75ODNHZbFYvKfT6Xs8Hr/p6/W6SLYEH52fTDhXfn5+olqtFjwej4D4fLfbLfjg+Xx+LP9/7PjsuJXX6xXAzbhcLmO73cbpdGL6IoNarVZcLpdix6/Qzufzt3Kj0YharVYwm82C7/f3t/g/1yvJJRMHJYGsabxer3G/3wuGw2EIVklnfxMLhpIgr0BOJpMYjUbR7/fLXJASmdhZUigzoGh3v9+HSobD9peom16vF+12O1arVRyPR+4oW6Dl3UnX0Q17SjbbqNfrZegpSwdJEgCmbF30ZrNJlCCb2e12oVsxuiwzwBgMBnE4HILcbDZljdaZk0fOIerSWZJvAof5fF4qISQ5pao5RJvCV/ibwCGBkGQ2uuS6A7qZ6KKSd0U0fTJXaZ2dTqesVUUB8fno8FGjdJAHU0aSnZNdATLPdBygV/KlCep2u3jl2XIieaWM/M50nfLD9x3kw0BSFTHh/yAIBKUd9x8AAAD//2LtXdkAAAAGSURBVAMAcWI1GJ/v6TkAAAAASUVORK5CYII=","bloklar/demir_cevheri.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABrUlEQVR4AUzTMUprURAG4OHyigcvxSsCBpSAJGATK5tYBrR3AS4iC8gCsoAULkCwdQfByjSCYBohYkgVIYVFBAsh5hs5wZD/npl/Zv4zZ8691XA43AwGg02/39+wR6NRrrgCMba4tYBf1Wq1aDQaieVyGRDb33w+DzFYrVZb5uePl4+XW63X6wBhpCC/0+mgdsCL42ezWfL8ijWdTnc7K7YLni1Wr9fj8HMWZ/ubOP6zzG7FIQWo2gGhiG8FxecHEb1eL5rNZrRarbg4+ic1kQISeWXVGr+I3r/XYrFYoFKEkE7k5QwYCDvJMhwc2wpXdy8xHo9TqIiJ5y0o1iKc/l/H5clenlVC6Uo3N4+ruH54i9vnj9CVWHYgsYCIFp0V1263LbubIqQQdJYzoKY9+N2eSldWkg3X8fCK8SmAIPL01cgWCWlTgkRgy2ND8XcCguD82jcX88ApAHaBo+Cq8tIIKHJ+MAsoInZUII8N7OygOKZsBiBYUOJWIATsypvG0VK3280rclXmAOZCSFwe2yAVQ74HyMlkYskv0LEUvv79uULfgyJQlInbB8FvAAAA//8l2A/AAAAABklEQVQDAAawJBi007NSAAAAAElFTkSuQmCC","bloklar/altin_cevheri.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABtElEQVR4AVzSP4tTQRQF8MuzTZki1RJIsMoHSOmCdoLYLYiVlYWYQrAwwjZCChshhY0giIWVCLbLWqaWVJJA2CpFyrQS3+/KDbsbct7MnHvu35lmNpsdptPpYTKZHOzn83muuAKbPbu14Nx0Op3o9XqJ7XYbEO1vs9kEG+x2u5b5/8fT42mb/X4fwIxkdB6NRqgjzp/8itcvfsfnN5tYrVbJ0zd2y+XymJmzLI9HHwLYut0u2RGS1CEDyFakAG/PLuLu6WnCXqb1eh1/r67CKuiNAJwQtdrfxvflyzj/ei+sKhIUcgY2HGr9sngWfy4vE/in40/ZogSyD4fDWCwWTJG3kLv2o42CIC2VbWjn+f1v4Tb6/X4OvdaswLBePfoZD/rvMpMpG6QAtyGBSkDFOcTBYBB3Tk7CigSDve7MhnP3eBpBMgCigKzs2jB5MH0ajkDnnAFM19De/3iIC5kICNk4q0CbKWg/WmFvrmer8jiXoNVma1oE82IHtqygDqYsKmdGvAQq0AZoiwbYm3oUnMbjMb+8CUYi7Xg8Hy/OAghUyg7Hd1APg5OshAWPhxNwKp72HwAAAP//cIJPNwAAAAZJREFUAwAx/CwYaHaN5gAAAABJRU5ErkJggg==","bloklar/elmas_cevheri.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABsklEQVR4AVzSIY+aQRAG4M2ncUWgKCmuRVQ1iBpOVVU2adOkqqqGH8AP4AdQVdWkSZNLztz5w5wgp06QU3DhUAjO4bnvmc1+IUd4d3feeWdmZ76tptPpcTKZHMfj8dF5NpvFjivgc+a3F7CrVquVOp1OYLfbJUj1b7PZJD7Y7/c1k/94ejxtdTgcEnAjrz9+SJfv36bBYIBqUILwq9UqePrKablcRuXHH1/TaDRK/X4fHYn52u12+FVUTLIQ1EskkPWUrPkIJhaskqvjQVI7RAJCxqvff9J8Pk/r9Tq5zdOvn+n201nyU8SuxYfvX5r5xAxU4LSf3dw6pm63G2DgXV/S0uJiseBK8RXiVC/agDKD7XZbs/mPz6e89nq9aDNuoAVQBbIkr99WOQl/ZvLKdrOYAYpRdjNQ3e6TFfG7i6uY0eu//2MG+CYBQxL7m3/nidg8cAbnbSjw+e6+CWY3CRgFJi5RCTY4KEnozIS/Ov2+pX/BRUD8EvyAjxsUw5uXVTAnXjveBrg+jgacq/LSBA2HQ3HxbDmJtCPQ12ATuCk/NO+gPAyi07YEeLqCQBAOaJ8BAAD//+SyU+IAAAAGSURBVAMAWWQdGKO5vPAAAAAASUVORK5CYII=","bloklar/cakil.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAACH0lEQVR4AWxT2VJTQRA9PUkl+RY3IEB2eUAEFTEiLr+hL2qpBX6AfogLSBAocasSyU6gcKvyjUceec16mdO35hIKpm7P9Jzp6ek+3ddMTox7/fLyxdMT+4XnT7z5Z49PYLR/Nf/Qe73wyDOwIz89hbu3b1rN/0aHhxAfvKQbYwzC4TA4bozFuQTS7XahDmjkUM/zEIlEICIKFctVbJUqqjebTUxmfMfU2+2274CXer2eGpWrdfBSY3cP6eQoEiPHr36r/sXn0i+1+9H4D4pGsLz6CUsr63rQP9FpKBRCNp1UeCJ1QVdOw0MD6lwdEDhLRAT96ZGLa7lBcESjUdS2d2AuZ9Pcn5LZmeuo1LbR6XQ0pSvJ86ozKhqL+BxpBLlMilggvMwX7s3OoFpvKM78RSQgt9VqKW5+FssBy4rYiXmT4XcfPoIlpsO5/DS+lH9jo7hnLYB6Y1dX00+MInZ6v7yKw4N98KywtgFWabGwZk8AOmPPTGUHMJ44B/O18gdMwTGtVnZiLzgCWSUL4f6dW+qMDzCS77V/MJlUQpkmWTQaifssiwhI2NX0RcIqb5dWQGfsDwXsZEqVGja3SgFZsVhM67u+uQNGx7yZP0O39mDV2GzUKVoFRuG8iojWlxWgwYO5PBeNkgpJ5+pa2ozlMmAU/DF44AxERAl7s1jQ0jk+3EW2NLkzZJgX2VVcnbDOIqJbksaSckNeWAHq/MmOAAAA////YvT4AAAABklEQVQDAE539ala1jQBAAAAAElFTkSuQmCC","bloklar/obsidyen.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAACWElEQVR4ATyTd2tUQRTF78z28swmm8RozG7KGs26wYJ/KGpsMWLBj+Ff4lcTBQtWVARFwYIlEqMYxYqKbK/j/K4kD2bfvLn3nnPumbt202DRLZTOu0w850Yy0y6bmtD9fPGc60/kdT+QHHd9sTE3FEzp2fC6gpsrnHWj2RlnpwcPSbvdllgsJt1uV3q9nuyePCMvPl+TdDotkUhEUqmUvskNhUKa//rbTc23b3/ekeefruqh+IcC55xYa6XVamlhvV7X73g8LuFwWEobFyQajere51lJJpP/0XxRyQeffrysxSQDxtqcPShvvt+S4si88A14pVIRWy6XpVqtys78KUVc+nVXJcNgjFFmYhTTInHkE/fsYmHZOnxE3v2+J0htNBoCKF4AnA/2yuPliwoOc61WU59405Ll58PfB1pMER4Aiqm7xk/LKhvFsLKCIFCVENtmsykz648KQIlEQnhwOpfeIy+/XNfEtr8lFiC8yZnqP6Dgdnb0uJqDIRiDbBKW/9wXjKPPlL9GzpANCEaikmUxhyDsmIR02qCYPQopYs/aMnRYHi1dUHWQWYpJmvVKduROCgmdTkdw+9XXGzoHGMsZBIs/bquhtIkflkPMozeCSEc2oDBzM5iF3G0bjmkxaqmB3CqKtUIhhy0/fcYYNY9eIVipPFSjyYEZLyBAlSrYPnZCp8sYo4MD0ETfvjU2ZoE5QSXtQMpiai0yn61cEQLsjTFSGJjTK1r0/U5m9usVE0dNxP+5aAW/iOskGmOEvkigX/biH1TgB2YaY/yJCGZT+OT9JVX4DwAA//96+LlgAAAABklEQVQDADPZZF8s4dBYAAAAAElFTkSuQmCC","bloklar/ana_kaya.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABI0lEQVR4AVzTgWmGUBADYHEKEacQxxCndQxxDHGLv34HsQ9L411iLu98pf2yLL9t235qi2maXq3t4zEDfff8XNf1PP9/7/suMo5j1WEYqnpE00MFREyd57kDBtpzaqcKVuE8zw4qIEa1BWO4LW2iRsMrgCgNDOGpzOE2CbchTwUQA2a9yqD/otX7kHVdO/CdBgQcx6Gt7//yevE8ei8S8vDOdwmxLh3i0QMO/D0z4jTAhdAYaPoWdKDVHRgigGE1cKL3Ks2QHui9786NEgNGfxVD3uN6Q9nKYe8dMACTELWFQdyQCrQKkEgAIfu+1807mQZ6wblcleafqczSgLmFIaFfDfeuLhGxGiTZkDtQGdVwvS1t/gYwCQK9bQTiBlQ8Pc7zBwAA//9/KZB+AAAABklEQVQDAHoV9wWDmsn4AAAAAElFTkSuQmCC","bloklar/su.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABF0lEQVR4AXTTS4oCQRAE0KYGhhkQd+IFXLryNG4FzypewgOIOxEUwQ8vIaDwB2FkRkRmVbfYFqvtY7bcFL7VfB7M17vK0qBdfybD32haUI//25APPTUP9H2mXU77ARhwPN9RodfVQTIW1XGKmDX54UsGWLmZGzWijZgJaiZOmB7NYXpc70ATGLJQbwAHv7fDEE8O6hESIBjCwk7AfIPx3EoPrQ8QDAmCRTQDlsjq1UEjJBDREoinlrFUxiIM9RIjCAED1PEw0HhBvQMnEZwEQmCADjJAwzSZt1+BYclrkA55DLVc3cDLInyDYDyL5aFuwOy3EoVzzTDdUPpwY1hiSMAJqXuWMSRPD+rPlCZskVuF6WoM8Sx9AgAA///PZtDqAAAABklEQVQDAC5C6nPoDNEtAAAAAElFTkSuQmCC","bloklar/masa_ust.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAB6ElEQVR4AYySzWsTURTFD48SJAtJoJYwhBBsEuNMJ2MyjGlLTOsidCFdieIHKv0bRPEDFf+f4M74sXAViqusZpGNUxAXo2bRVcju9d4bXngtbWnIj3PnvjuTOSdXvX3s6Rf3qvrNI1fv3c7r53dX9asHdf3yfk16H/cC/e6Jpz8880VfP7ym3z9do3tWaaai1XQ6Rb1eX1AqlTCZTMDKmDMz12q1YAB9FHHsm81mYXPs8JQLlSQHSJJEmM1miOOY+E2wxtI356epajYb2Nhoo9kMRHd2euh01tDtdrC93cXS0iU4TkmoVq+L8nWhUAQjGQyHQ9iwX/ua67N68gATlFEeNrUdmKmNciQqTVPYzH2mC++cy7z3X3rzjOb5xPEEamXFwfJyAfn8FUr/svgqlx0Ui2Xx225HlMkm4SMIfGxt3UKlchW7u3fQ63lQ/BrnwXZseEds5AGj0QiGk4GZPv8I1+PxGAbeF9qDP8jlcgscx6FMDun1HSGTyYCJ41+iOZp1XVfmE9ohFYYereYNWt0i+dxEFIWEh/X1m0IUReQ9QBi61I/g+z5qtRr4X2o0fCjbD9e234vUin3YXOQme4YyOEC//wn7+z9J+xgMvlEGf0m/EgPqfSZ+0A78I/1OvS8E64DmUhwBAAD//2L0mqEAAAAGSURBVAMAZ8+FsXDymr0AAAAASUVORK5CYII=","bloklar/masa_yan.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAB90lEQVR4AZySy2oTYRiG3/lzMCdLkRhiGGKQNMTWZpIMY1oJoaChiATPLl10Y7dqPVyB3oELV+JlKIiLXkLWEVxlMS4UnKSTSca8P3xhFi5KBx7e7/T/M+/HqDePW+GLe9fCoweN8PndrfD1o2b48v52+PZJW9eZv3po6ZjKefYJeyoIAsznc4RhCD6MF4sFiFIKs9kMvu/rnDPMY7GYrhuGgeWMAgts8hAvSCQSmE6n+iBjwzCQSqUQj8f1LOfS6bS+VMWTPozYBMlUgEwOmJz8gjd1ESz+AMpDOjtH9nyIxLkTxBIT5NaAC/nkct7XPdVqWdjd7UB0f7+PbvcGer0u9vZ6y7emUCqVNRsbV7UyLxZNEOV5HkjWegZVe4rk5gFyzUMNY/bI30sDuOu38Pviba2skdUFOOOjxuMxyPHnI2g+HeLbxwPN8TLmMkejEX58fY+f3z9oRl/eYTgcalShUEI+X1y9n74qlSpMs6L9djqO3gn3IkPV6hUMBnfQ79+EkmIhv4ZiYV3SldKnIEXXdSEoKYrKsKjUo5rJZCAo+ovCfUQRr1S5RPbCc8q2W2i3myiXTdCn49ggOzvXQRzHgWVZsG1bzqNWq6Fer6PRaECJF1H59P/pZt3E9tZl/d9IX4kXUWmcVlc7EF9R/4zpMwprUf4BAAD//x4tXc0AAAAGSURBVAMADoN9TFA1s4QAAAAASUVORK5CYII=","bloklar/firin_yan.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAB0ElEQVR4AXRTy64BQRCtbm9/IpEIGwkbQSJYeIbfsCK+SBAEwc4jEhEbsfIr3nP71DU9Ru6d9Omu09V9uqu6RgaDQaPdbhsYTTSbTaPVatnm4Gs0GgYA24Qk9U2nU9VbbT6f02w2syaUlc1m6fV6kRBCMauxAGi5XKZisQiTsJiNj26xWJBhGPR4PD5mibTAcDgkj8fDTixOJBJsx+NxSqVSbK9WKwKYvDstAN7tdjEw1us1jy6Xi09Op9NkirLj3WmBUCj0nrIPUkoWeD6fdLvd7E7FtMDpdKJAIKCm7G25XPK1cfXdbmd3KqYFlE3n85ny+TwVCgXQfwE/gAWyVCph1MDzjcdjzWEg9mQySbFYDJSB0PBy0oyrWq1SrVZj53eH+C+Xi35CIQS53W7OjcSJ2ABFn8/3p8h2u+UiOhwOWMo2igpEogMcDgcrOp1OqtfrmLJhv99rPplMqN/v02g0sgqp0+nQ9Xrla35XWzQaJRQURlMlHA5TJBKxBOBAIfV6PRoMBqAMbER4Qgj9H2Cz1+slv9//K4ArVyoVMl8kl8tRJpNhAdQ/FiLEzzCE+BXkHCDL+A8QE3ahfJEL2Dj9fr/TZrMBZRyPR04kkvsDAAD///sGoyEAAAAGSURBVAMA9aLJP3F4Rc8AAAAASUVORK5CYII=","bloklar/firin_on.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABnUlEQVR4AZRTu2oCQRQ9Mz6xCBYpLPIDguADi3xCLIL4CIpNfiCFKaIspMs/5BO0EBQUhTSKCFoIMRYpUkRCmlhaK7rZM2F3sxDIusyZ+5p7Lnf2jozFYrqmaTqliVqtptfrdYePsWq1qhPUTUgYX6/XM3Z7DQYD9Pt922FomUwGh8MBQgjDspcioJnP57FerxEOh/+Us9kMjUYD8/mcxy1YBO1223Ieo1gETIpEIthsNvgtE4kEKpUK0uk0yuWyivOsCYsgHo+bPoeUUkLXdez3e2y3W0eMhkWwXC4RjUbpc2A4HGI0GilMp1NHjIZFQOPJuPnP1Qr/IZvNgmCOzOVylEeDrfHPSbOvYrHomkQIAb/fr+5GmgNDxufzU7gBB4pgRcmN8Hg8CJ3BFbrdLlqtFjqdDiyCZrPpKplFWDCZTCKVStkEdDLoBkwOBoMIhUI/BKVSCYVCAQ9f10g9nuD+owzt/UrpNy8XuHvL4fb1UtmMs5gQQj0s1QKnLBAIqJ4Y9Pl88Hq9VMHL3e12GI/Hyua2WCzUy5xMJvgGAAD//znmNoAAAAAGSURBVAMA6QzFPxTkko4AAAAASUVORK5CYII=","bloklar/firin_ust.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABTUlEQVR4AaTSIZLCYAwF4AwaiUAiEAgkAskBOABH5AAcAImorKyorKis3+2XnXS6ms6keXl5efn/wuZ0Ov18E5uYn8fjEff7PS6XS9xut8SHwyEzHl7zpZ9HIw2maYJju93Gfr8P9fl8jvWD18d3Xbe00qBt2xiGIUnDfd8vWG+322WfRp9ZCuZXGnAtkkAtC8M2l+k8E0xlkQaEisoG1GUKM5X1ylSdBkhFZUctLAucBbYfj8f4fD5G/j5iovllYwXxTOUHlfHjOIZfRE/G5wkQwhbhK9edbSPUlxnBQp0GgGNWhuvOzIiLs6B08mJQIrm2wwYFbAAWVS8GmhW2ExDiZAFXuAr8z6COZ5hgPYSrGhaLQRW+MpFhTbzryFXDNAKXJ1AYul6vuPzbltB1kPp0sJPqw2nwfr/j+XxmvF6vUMs4WcBCr2ma1DD4BQAA//8bZom5AAAABklEQVQDAKhL/pFPRVdEAAAAAElFTkSuQmCC","bloklar/sandik_yan.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAACN0lEQVR4AYxSS28SURT+5goBiRpRMJSOQCqM1ErGloxtEYt2w6pbNyY+ov4Gf4Ably5c9gf4O1yYaHw0OqahFSotlKFOHxHkURjGObdlHJs06U2+Oeee890z58We5C6bD2+NmI9vj5qk358Omo+yYfNBJmQ+uxvlvqd3IlwSh3TikZ94rNvtQoxdQPRKEC7vPgIhnw1/0IPkddHyXYR0LYwx6RIS4yOYkKO4OjEKl8sFhiPH5/PBiSPu/669Xu8gQKlUAqHT6UBVly2oNsh+HPr9PhilMTs7jclJGSTz+XlksxnMzWXx8vU9PH+RRzgc4UgkxrmkeygkgjFGYPj8YQWf3hfw7u1Xrn/7soaljz/sdMvFOio/dRS+l7G6vIFioYrN9R2YpnkQwDAMeDweuoDSGgwGIAwjEFEQBO4jGzVeEATOZ4Ig4PRZA3A1ceY8uOwa2+hjD8PT7OjYbdRgnmpbcgt036hV4Ha7wSh6IBCC3x+0un8OVFssFocoxobveU+oL7KcQi6XQTw+hoWFeVDmzJmq/eJQWXy1hDeLK2i1WjZ0XccQVC6jWR7yuXCSSedGx8e5I16vF3yMzjlrmgYnVPXfTpBOXNoXkvRz3sSpqRuIRERQnYqSBmFm5iYIiqJAlmWk02RXkEqlIEkSkskkn5S1C8yuiWqjtE8KPgWaqbOukz4mHi+B+rO2Wke7IaBYqEGr/Mav2h9sbTaxXtKtDdyBrrWwXW9zWS3vYk/fR73a4Jv4FwAA//9RVPZuAAAABklEQVQDABDChFapt9dRAAAAAElFTkSuQmCC","bloklar/sandik_ust.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABxUlEQVR4AZxSW0vjQBT+MoTu0geXsnU3dtNs7bYly5rNtiXb1o1tXxZB8B9413/rgwj1wVu94KVKUUEopdDGnFOCY5Q8OPDl3GYm833niPW5b97qvylvzU15K7Mag+KNus65rabhLVW/sE97Nhtp3kO55dpXTyiKgpyZgjljIDH5AVPpT0hPf4amT8DIJvHL/g67/ANWcZr936Usqu4Mik4esVgMYjQaQV7xeBwy5FrYHwwGEP5Cu91m9Pt9tFqtFwhqb1lVVSE8z0OtVkGxaLOdn/8P151Fve6i2axDVT8ilTIY+fxPthRrmg5FUSCGwyF6vd67QK/3ISIPI2LRz1nETqeDAGGupIuce9Zob0zBfwKSSQ2JxKSv/gSIWyaTg65nmG+l4rAmpIttW2g05pDLZbG4uEAdGIsY8cpX9LrdLgLQCPAgyReEBZVr5MszQh3kC2SOgRaBfeY8ng/aG+hC9H0IlEp/YBg6iKfjlEGoVv+C4DgObNtGuUx5B5ZloVAowDRN8CRSKwJOZMMUomKiJOgj84o6EK7RWb5gb/cEj/dD7Gzv4/LsHhend2xPj25BoPjk8AZX5w9oH3S4drx/DRLxCQAA//8UY1FrAAAABklEQVQDADNBkm7M2X8RAAAAAElFTkSuQmCC","bloklar/kapi.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAACI0lEQVR4AaST22pTURCG/52eS0rTQxJy8CYSrSdoaqhSSyteeuGT+Cg+geAT+BIqbalFVKrUiyYkBExCzhByPplvSrYXXrph9lp71sw//8y/tuf1q53J/5hH0+f4WUJPHt/Twf5DPbh7S/t7O3pxlNTT5H0lHt22PWfPD/eU3L2jo4NdO5umysNrNBqxqFAomFUqFWUyGdVqNRWLReXzeeVyOfNls1kRPz8/bzkGsLCwoJWVFeFcW1uT3+/X1taWlpaWtLGxofX1dW1vb9sai8U0NzenyWTyF2AwGGg8HpsB1Ov1bL+4uKh2u61ut2tgy8vLGg6HBuDxWO2bFgAADme/3xeJjuO4gVSjwAzonxYc5yaYgEAgYLR9Pp98U9vc3FQ0GjX6kUhEtEshx3HEYzzolWQCoAwLqDabTaNfr9eNeuLY0eFLrw0RFi4AwTgYDoNkBuwBph0qAkoCRrzbNg6CV1dXVS6XlUqlVCqVbGWfTqdNxmq1qvfvrvX2zYUNlELkWgtUhHqn0xE9IyHSMYNQKCSv1yvkRdJ4PC6qU9QFQB7kwwldAFnxEzQ7owjJDBI/5jKgL+RyHMfk0/TBh8EM0KnL6APCHjOAWT9UCofDCgaDmsnJN7cQQ07uA/GAugBURgUS+Q/4B1qtlghqNBp2bamKrPiJRR0X4PTzD51/udLH02/6df3b9mcXP229vMrqw8lXOyOO75PzS306+06+/gAAAP//ZeuQ5gAAAAZJREFUAwBZ50FAM3TStwAAAABJRU5ErkJggg==","bloklar/yun.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAB6UlEQVR4ATySV64rMQxDKaf3jgTZ/7byk957b35zhJc7wMC2LFEk5TAcDuNsNovz+TxOJhP/x+NxXCwWcb/fx8FgENfrtd8T3+12cTQaRVbiQf8/M9PtdlMIQel0WoVCQUmCms2m74/Ho57Pp97vt5/JMTMFNpVKxYsp4n88HjqdTvrFKTYzBwYkxqiEsYOFWq3mnbhIpVIiuVgsir2ZeVImkxF51WpV5XLZmQBCToB2NptVqVSSmel+vwsAMxNMPp+P+L/frzM4HA4uAXa5XE6BziDX63XRieLNZqN8Pu9+KPkul4uDT6dT9+R6vYp84i4B2ly+Xi/RCcDtdusyer2eWq2We8IKY7qTD7NAgZmJRDSZmVarlTPgDCiJ/X7fpWF6MkLfIzvQHUoAgY4uOrAib7lcOv3kTbjZrBRiKpIDXShg/gTohgTGCQCuM1Jc5+4nA/38fxKgBQhg5/NZyet07UwCEMztdrtCEsAUEw/QAR1kLhgjUojz6gDEMAp5mdz98pEdMMzMHJkANDudjuumiJHSGUmNRsPfRLvd9mmZmQJBEOlMN6hiLN7wwIjhPPKQw/zNTEjgHCjAcZIA4QITWZEAOMWAcoYRb4TJwSowFkyDOoUYg2Y8gAGTQQpMkKjkwytkJFv9AwAA///O8ktEAAAABklEQVQDAC7Fkhgx8JcGAAAAAElFTkSuQmCC","bloklar/lav.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABv0lEQVR4AWzSr25UQRQG8JMb2qy4YsWmpiuaMaxuyGYTkDwCoiE8QAUahUQTJE9AeAIUwYBoVlSv2pBQTFNRsaJpm27nNzenqehNvjtnzvnmO39muj8vRtuzd/32+vO0reynsHofW8BPLruL+v1d3dZ/xHq9aWv+9g7Hzfz1YxM78xKlTGP+dtJ8fne7V9FxwPnpZewdRqQYwvLbRRM9mNkNwIPNeBP7xyU6G+BAOZg9s1SxcchAlKOUUqt4pFSdN8t1PLTw/Oh1wP7xomX9/umsltzHxckouutR3CxXDdrC6S/76CuaQBVrQaTfH3620o4+TkM7WdHOfBYqTa7VbDqKOQNOUFqSZXv55RV3Az8M4jG0IEJoWKOVzc7sbNXlnBw2H/5Or0AVOFWUgvYgpmdXPVlcxeLNtM2oXqPwcH2Uz0/joVciMgOWvTU52mtDNDBZ9VpKj9NEvAPD43DYno3j8P+vJ9EpS3kgCCoBopld3Ey8CzE8ou0WGBxJRnSY799kN0BG8C7Ek9taUGaKUAcZwZUOWIWSHSac6BymhqxHBNmJIBlYtmnPD8lvFQiAuxVMIS/NwMRUKEZcErb1HgAA//8xly3QAAAABklEQVQDAP0vNIswPw2WAAAAAElFTkSuQmCC","bloklar/ates.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAyUlEQVR4AbyQMQ7CMAxFrYydOzNziB6iR+A4DEycqRchMzNr8Hf6TZIGqRKiVdXvfL/8OA3y43NsQLqNqR24O0EPbDdy3Q1gc4/+KWAa/fDqOoVPwCeoQHZ3qAeQZRD1m8/+JoAbXDtje0+LT0AH5ClU5UXIrWoBBKgViMUKo5TlKeSg4TEPyVLPs/VZx2vMp6lf1csrc+qDDadpEKTCjWzqwnxVvGWNNTaa6seuACNe7rIBFYCv4m/L5ACM44iIb6KPf6C1+wX7BgAA//9g/4MKAAAABklEQVQDAO4zSNFvmyHjAAAAAElFTkSuQmCC","bloklar/mesale.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAw0lEQVR4AaTQIQ7CQBCF4SmKoFAIwgE4AuEUHACB4DBozoKqXsERRoCpISErWtOQIAb+A7xB0OQlzWTet91OLHmiv0TcjpGsmATiugsb3Uhc1hKRgPm33LVmXu1RqvwICTQHb6y4DW215ak2SpAAhXsZzH3kVSYFvHvbpozydNQUOL+mtt+u5A/8CSzmM3v2f1yBMggnqaRXoAyiysxTgDIIiyopQBlElZmnAGUQFlVSgDKIKjNPAcogLKqkAGUQVWb+AQAA//+IY9qRAAAABklEQVQDAFWvR1PVz1cvAAAAAElFTkSuQmCC","bloklar/nether_tasi.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABoklEQVR4ATzSwU4CQQwG4O64iLqoMUS9GO+8nHfvnnwBH4078WRCPCgKsrDON2QgKdv527/925n00nXD22RysNvJ4Px6fz0wPnue5pwce7oaD3wYw0uRf4vxEPO0jflmGx8nffx99xmNWJ1FnE7aeExNiT2cnxV/2jTBJCXOatuHYDdqg00vmnj/XQf8s+8LGX652hUfcTkMPpF0FkTo1rlrLkbJbD8qRRXhFxVpW0j1T5GkcwWoUWw2HoWxdLzbtTUcfIZoPIGk8+OmKUEk4GI/FPkSjeNLlRirZP5xicCbtg3FyKbsNC9w+XOYVWcEeb6M4kQyovkv93lJeU5kN+FcEvNSK1EuTCPKigKAbqTrZCxnsnWBa8AXoxBZ0SSggIXxvQNFYJR8dSdlH3A3VmPiLOmELGhhrkyA6eYdIFWD8301LCOQA7QwHXVDhknSBIFkMV9nfrlGhwoeiflVwsxNoWR5itqBsxHLQ3LQSYJbcZYE8zaqQpiYHIWMl1yXAzKprsm57kIRSsQrLsfZVSZBhqyiAN8u4EaQCOfD+YyyfwAAAP//X9FD0gAAAAZJREFUAwCodCN3HY0J9gAAAABJRU5ErkJggg==","bloklar/nether_gecidi.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAALklEQVR4AeyTMQ0AAAzCCNdkTQj+dSzTwMEDCS9HQ6nROiXMdAAogzJ4jfI/OAAAAP//Joz3fQAAAAZJREFUAwBE0RAhKPT5DAAAAABJRU5ErkJggg==","bloklar/elmas_blok.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAd0lEQVR4AcySwQ2AIAxFX5zEndzAhdzADTzpBl5dwcQNHKEiCYSQUEQuEF6glH76E7rlFimFQ8QyrdJhxnBCCabETyvgox+bhgXmHkJS7hq2kGo5Pk9aGC8IiQtdnBRwF3JrvcD7hXOvaPn6DjT1Lzm9g30DDeABAAD//5MAmcIAAAAGSURBVAMA0dRZ8HTOPH8AAAAASUVORK5CYII=","bloklar/altin_blok.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAdElEQVR4AcxSQQqAMAwLu/sgv+YDfIN3PfkRf+NFEG91EwajtGtBGBsLY00WEli4aSIPTgJxLCsoIK4HMyxEmbg/A5FxDjs2GHCghNao4wpaZD5XK1wYUYI/zHfVIAusM6QfaIlq/P8ENXcP1ybBvgESUsIXAAD//xWUNnAAAAAGSURBVAMA7hBSA41gkHkAAAAASUVORK5CYII=","bloklar/demir_blok.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAb0lEQVR4AdySvQmAQAyFww1nJa7jCjZ27mBlI1a2Ilg4hD+dS8SL1SHvuMB1CfmaJCS8R9x2Payh6wf+UzctO/Kxrwul8GMwvwWwoyxaXlCUFYXELLHggTwQ0jdPI4WgGalZ8EB05KDy4D4PQsjhFwAA//8869ThAAAABklEQVQDAGOiaA2WmCefAAAAAElFTkSuQmCC","bloklar/komur_blok.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAA80lEQVR4AXSSyQ2FMAxEozTAnTbovwQ64AziiBBnfp6lQZPlSzwcL+NA4rwsyytSSi/IH9k2n0sgHccRzPOMGyjW2kiWl+LRoPjfQ5N1XT9/tECseHZHQey+75iK53kqH6f7AoLTNCVA4FzXRbqia4CAwhE0BWrUJeM4SpQbSC3eVJrsQa0RcjbOeZ7RmxyoljnodqJSO8je9004rpvGNIG8bdsXJIHPNWoHtwiiS3lRC/EL2gWLoOSHX4WAnBO/gEiQZCeKHeIjYpAQCIoQYltGwxVzgEC0IvmMuNZu/86BF/mac3LiEPX/WIq9wNfkqHF+AAAA//++2mGEAAAABklEQVQDAN7BWy5lHdDjAAAAAElFTkSuQmCC","bloklar/komut_blogu.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAC0klEQVR4AcSXO2gUURSGDwM2kiIoplHQTtFyIxitFUSQDcEuoGAjNrGWJaAsNoKYRmwsxHQi2UYErSxMCrOggqKNKGgTUVIEmxQbvsB/OXN2ZpmdDUng47wf87iZJPv04Fpvef5y4s7MmR58fHa/B+jgc4r0un2yjfV/xs/Y+AFEZWK++lRpoFpkpoKld1/tzec1azZntpFfNjGQXwNpIh+SHFAdPpBNjFn46JHFBgSqoDqaVMkvyqFHxjZspQ2V+Gvtp3kmz04avP7yx+Dth+/W/bGewAfkgK9FV1/NYSaz0yNQwm7L7PypCYNO54VBXOD4pevmmW0/Mrh4e8E8+MDnosd+zABmwt7fAW3INsB2IP9OSXoCM0B9hzoF3dZdAxWvXJk1kN3u3DKQPUhyAoj3/SJiO3i/0jUgaRToAfQEejFcxze9A3KQUEajPW+g+NTzRQPZreZDA9ll0s9KC8Tkg/v3GUT/sDY9QHVcvXTkUO/A76U5AwqB9wHQYePqDQP0iAb7qycnvQMYoET0nSQO1py+RxAT/RKHpxcM5ON9ANljTx8byC6SGqw5uQUUpPDv/00D9FGgB9CD/hqMDbl3IAZJ8HDmQT6eP5TZ8kvSnyWwJfveAb5ScHqqYUDyKNAD6AksQT8kS+QeAYFBcOZBOTx/KLPlL5MskRZgO9D3uqyorl99mQHqkxaQY7dlxjagDeMC314+Mc9i66bBq3tz5sEHPhc99tMcZsLe3wFtFDc9MnHUPKvLqwYXTh4yaBwbNw8+IAd8LXrsr7m17wBHKDatY2f8lQJlxcSAbzkojyMk3UtygBrwMa8Tg1p3wF+91zWgyKdYlKV/FbMdcDWgQpr7q/e6cvBRA/QAxdCBGOS+BUoaJGnu4yzk7aq66tK3YPrcidz/B2wHSqSx17HBL1QUpwdw1YDOLNWlOyAHTT3e73Vy4kDi0UdehDx85G4BAAD//zKZxdUAAAAGSURBVAMAccgNH8L7GNcAAAAASUVORK5CYII=","bloklar/redstonecevheri.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABlklEQVR4AVzSIVPDQBAF4JtIprKisgLZQdfxA9AMBoPGRCIiEZGIoDE4NIPG1WCYyorKisoOtuy3cBmGTF7u9u3bvdvNNn3fH7uuO7Zte7QfhiFXXAWfPb+1gt1MJpMym80Su92uQIlnu90WPtjv98H8vHh6PG1zOBwKcCMv7u/L+d1dWSwWqBE1CL/ZbJKnb+zW63WefBnBZ0GcBLwS802n0/Q7EScZP2QCWf+SHIQg2EmujgdJrZAJCBlPbVs+Y/MVcJubh4dyFQhzLEmJt8/PY3+yB04gsr52nW05jS/EkmLXl7SWuFqtuEr+hdzFRxlQe/DTqnDEi49lfOfzeTY/b6AEcAqMqth8DEN8S4pz8/uhd+PsAY5RVz1weq7xy6r4re+zRy9RJj1+TMCo5OP1dSHWD5zGmQ0HvEcSHD17TMCo8FsJCAVrHNQkdHrC32xjZBFQ6xdcBfj/4Ad83qAaZl5WwZx45ZgNcH0cDdg3ddIELZdLcTm2nETKEehvsAnclB/GOaiDQfS3LAFGVxAIwgHtNwAAAP//P4VGYAAAAAZJREFUAwDJzgsY1o4wNQAAAABJRU5ErkJggg==","esyalar/cubuk.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAgklEQVR4AaTSvQmAMBCG4dPaylqxVQQHcAXHcC7HcBTRVuyt7JUvRUDyd5cEAiHwPiFwOSWuKKBvyhcbb4sBhF1d0Dy1hLMIQIB4HCpa1oO2887YgC1mf8EVswBfHARCsRfgxE6AG1sBSWwA0vgHxMQaiI0VkBIrAPO8X4+ebVxK9gcAAP//7k1jlQAAAAZJREFUAwC4uWTXvQ0hUAAAAABJRU5ErkJggg==","esyalar/tahta_kazma.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAA1UlEQVR4AczQoQrCUBTG8TvzksmgCDYRfIDhs4h50SfwCUyyZvEBxGK2iEnLQDTIQBSjyT75XzgDr8dNZnHw7W5s3497T8X8eP0psJ6FqaTohOoRTsnNEMpFkAps48QQEIlA4zBIgSUqMJnHHgEh/AzEOow2HqtEBeQjyGp3tbsBAmEn8p01F+g0q2m74ZtWzedfNR8BKQfdupkuj7as7UIF3PL+fLczsYpzewO0snSYyWC08Hr9KBvkC5BXFsRdM6BMGcwCZcsZwMPh8rDTZmC8f5snAAAA///F06iMAAAABklEQVQDAEzIhDJvJEfcAAAAAElFTkSuQmCC","esyalar/tas_kazma.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAzElEQVR4AczQIQ7CMBQG4BaNmoagCQkSsSP0KEhEj4HE4XsBKjgAuBpKwAIehS/5X/KaUB4bGYYl/7pl+7+0r6d+vP4U8N4nTtsJxSPEGBWCchskAiEEhQDhMLSc1wkwRwSccxoBguBnQFgXq53GyhEB/gjksN/SbgABwU74O9ZGYDKq0njYV7Pqin/FfAS4XE8Har05U1nahQiU5ePlTjMhpbi9AVKZO5iJtVYbY/IgX4CmMiPlmoEuZWAEdC1nAA+n24OmjYHh/ds8AQAA//8sQcFOAAAABklEQVQDAARAhTLHuUx3AAAAAElFTkSuQmCC","esyalar/demir_kazma.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAzUlEQVR4AcyQPQrCQBBGd62tLEUR0ongAXIaa0mVawiWCoLHMIUH8Ab+dEEs7KysbFbewoS4jlFik4Uvs8nmPWanZf5cDRW40vp2Q/UKeX41BFhc7LWogizbGoJEIqL5NHZlkSpIkoklSAgAImq62FmqRBXIIZLlLPXdIEJCJ3JOrRSMBh037LfN47DiXzUfBQLH455Zb04e1rpQBSG8P9/8TLwleLwJNFgYZhJFXcuSby+CKliAsBaCOjAyL6gLFwI2x8vdT5uB8f5rngAAAP//xUUn/QAAAAZJREFUAwBacIcy+jaz9AAAAABJRU5ErkJggg==","esyalar/altin_kazma.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAA2ElEQVR4AczQMQrCMBQG4EQcxcFZcRNU8AAdPU7BxcFjuNnN1RPoBYI4u4gdFR3FQVxjzB/6AsZnK3Wx8Ppakv8jeRXx4/OngLklhqrohuwV9HkhUAgXQSyglqlA6QxCJ2gaRwYwFQsMJxeJUhmEzdpi6ONkI9GpWIAWgYxmD3caZTFtEZyE1tFzgX67YbqtmtgeOtjL1keAwtGgKear1IUVcwoWCMO749XNxCnB6w3gwpTBTKq9tZT12A/yBcgLExJ2D5QJA3NA2bAH8LE/3d20MTD8f1tPAAAA//96FYp1AAAABklEQVQDAEQEhjIAE2KVAAAAAElFTkSuQmCC","esyalar/elmas_kazma.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAA1ElEQVR4AcyQIQ7CQBBFdxEoMGgICQ5IOEBPwTlWETQXwCBxOEQlhgSJ6gkgIEgI4FEozJI/yW/CMrSkmDb5nXZ338vsVMyfT0kFK//0TN4N1SvE55NBAOeJVEGy2RoEEoaimYs8xIwquDpnEUgQHIYIdTxPLCqjCrgJSX06kW4gggSdcB81U9BvN3y3VTOj3RJn1XwVEI4GTbNYHwXWulAFIby/3GUmYgleHwINJoOZxJ2eHdqq5dqbIAsmENZUUASGTARF4VSAj8PtIdPGwPD/a14AAAD//0zCb6sAAAAGSURBVAMAVtaFMl8jTxwAAAAASUVORK5CYII=","esyalar/tahta_kurek.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAzklEQVR4AaSQOwoCMRRF31hbWSvWIswCxEWIC3AB4iJchNgJ4gKstBNsLNViQLSQAVEsrezj3MAdIvNJ5gN3XgLvnJekJhU/Z8FhNVaMOdNJAJDQPXzLcjpQ3DsJ2AwY62MQouhYBZxOWFPRbzL09Smsgv5o7pkwp8/WgRd5xCpAE0OYe1SroNtuqM3uLCbM6VYB4E6rLj2/KfvTSwAiAJnME5jwYnuTy+Oj70yQNVXgCkOSEBSBE4Ki8J+gDBwLysKxAIvr8yt5r42etPwAAAD///ILgK8AAAAGSURBVAMA8QdqMtoy3oQAAAAASUVORK5CYII=","esyalar/tas_kurek.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAw0lEQVR4AaSQsQrCMBRFX52dnBVnEfwAP6Ff0G/K7OqeWTCDPyA4ZDGiq7g7ucfewC2RVpPWwu1L4J3zkozkzy9bYIzxTDwzSwCQkHNOlFKe+ywBmwFjba1FCUkKOJ1woOpfVVXhFElBWZZFDHO61rqoPZIUoIkhzD1qUrCcT/xpt5EY5vSkAPBiNpb1airn40EAIgCZryeI4e3+Jpf7M9yZIGunIBeGpCXoA7cEfeEPwRC4EQyFGwEW18dLfr02erryBgAA///UvY2cAAAABklEQVQDAJu1ajJIc+OdAAAAAElFTkSuQmCC","esyalar/demir_kurek.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAxElEQVR4AaSQvwrCMBDGr85OzoqzCM7iw4gP0MnBl3AtOAm+hB18D9GpRQTdnNxjvsBXIv1zaXtwuQTu97skA+kZwQLjhT8zSACWUJ6/JctehucgAZsBY5+mFxSXqoDTCTvKLklycrdQBZENH+b0ON5E1iOqAE1MwjyjqoL5dGR266X4MKerAsCzyVBWi7Ec9lsBiATIrL2BDx/Pd7k+Pu7NBFkrBaEwJCVBG7gkaAv/CbrAhaArXAiwuT2/0vTb6KnKHwAAAP//rXiSVgAAAAZJREFUAwD4nGoyVnzGHwAAAABJRU5ErkJggg==","esyalar/altin_kurek.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAzUlEQVR4AaSQvQ4BQRSF76hFIUqiFokHEJWn8AQKidZD6Om0noBWse+Abf2UohClNZzJns3ILjO7Njl7Z5L7fXdmSvLn5y3Qt7lm7JleAoCEovNSHrue5t5LwGbAWAerEMXEKeD06D3ZEPFvM62ZUzgFqjJSNhzE0/uTi4LLKUATQ5h7VKeg3azqwfAoNszpTgHgVqMs3U5dxrOnAEQAMl9PYMOLdSjbw9XcmSBrpsAXhiQlyAOnBHnhD0EROBEUhRMBFvvTXX69Nnqy8gIAAP//FSyRVQAAAAZJREFUAwDcMGoyqU5acgAAAABJRU5ErkJggg==","esyalar/elmas_kurek.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAzUlEQVR4AaSQKw4CMRRFXxEoMGg+mpCwAFaARKJYwKyBDbCBcXgkhgSJYgd8BIEAHoUiJGVukzspmU87n+TOa5N3zmtbk4qft2CtP5qxZ3oJABJa3S4yvR41914CNgPGer/doZg4BZxO2FDRrxuG5hROwUTVlQ1z+iMIVOQRpwBNDGHuUZ2CQa+lv7Ox2DCnOwWA+52GjIZtaS7mAhAByGSewIaXm7Mc7i9zZ4KsqQJfGJKEoAicEBSF/wRl4FhQFo4FWJyeb8l7bfSk5QcAAP//Ldz2PAAAAAZJREFUAwAbF2kyVPuPawAAAABJRU5ErkJggg==","esyalar/tahta_kilic.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAxUlEQVR4AaSSvwrCMBDGL5md3MW1IvgibuIbuIn4Im7iKoKzuDm6iJtOBaGDFFwcHHyALilf4QL9d03aQCBw3++XHBdNHVdrwf24NLi7lQDwO/7SajYx3gKGn2FMu3OovARF2KuFKthZUAc7CSS4UdAElwTreZDNFgUXGLncFK6PH0HiCpcEr89fQYJPwnNGSNq5F4yHfbOYBrQ53EjrROJszQoY3l8i4pegHZusOWSCIowsJNtTpHCWtgY8GvSIb5bCVbUUAAD//2Xh74oAAAAGSURBVAMA53KPhPxxbWwAAAAASUVORK5CYII=","esyalar/tas_kilic.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAw0lEQVR4AaSSPQrCMBTHXzs7ObiJa8WjuDpkd/ccXsDRwS0XMJsnEIJDBFfXDj1BIeVfeKEtbT7awIN8vN8vebzktHDMFiilLO6eJQBsjCEhhE0WMKy1JillliQYwkkljMHRgik4SuCDg4IQ3BMcdmt7ORVtb3EQAyPPdeH7r7LXuyRIYuGeAAuW4JNwn7HvC/cCJKGM87Ggx+1Km/qDrWA4AcP354/4JSgnZGgFQxgQSzD3RQ54v10R39xNhqS7Hps3AAAA//8MXNpvAAAABklEQVQDACRWl4Ql1lrhAAAAAElFTkSuQmCC","esyalar/demir_kilic.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAxElEQVR4AaSSPQrCQBBGJ6mt7MU2opewFjsPINgGz+EB0gpewhSCYG8tSJqQKpAiV5jkC8yShGR/koWB3WHe2x1mfZq5Jgu4Xrh7kqBmOU1ziqIHOwsEjuMXheHZcxL0YacWhmBrwRhsJdDBRoEJ7gi26yVfTwEjibCBUaem8MtK7/0tCBJbuCPAQST4JDJn5HWhXoAitHE5BHTc7yj53JAyhhIIfH/+SV6CdkyGRtCHAYkEe134gDerBcnN7WJI2uehfQUAAP//TO/kbwAAAAZJREFUAwC3dZiEN7Dw3QAAAABJRU5ErkJggg==","esyalar/altin_kilic.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAyUlEQVR4AaSSKw7CQBCGp9UoUkuwJQjugCNYboBHcggOgMOiESBBVIKG1JKgSFNR32z7N51N27T7aDeZZB/zfbuTWZcGjt4CkRwF7u4lAJz+zvQ4eMJawHBwDWm5jxwrQRO2KqENNhZ0wUYCFawV6OCaYD4di93GL3qLAxMYebIL72/s3F9/gsQUrgmwYEmaf5Kg7DP2VSFfgCSUsV37tFh96PL0sKUNKWD4dAuJX4JydIZC0IQBsQRzVbiAZ5MR8c3VZEiq67Z5BgAA//8fuh/GAAAABklEQVQDABidl4QC0WRZAAAAAElFTkSuQmCC","esyalar/elmas_kilic.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAyElEQVR4AaSSKw7CQBCGp9UoPGBLuAIGjUFwA1wFh0HU4ZEYEgwEhUGSJhVNmlZW9AA12/xNZtM27T7aTSbZx3zf7mTWpYljtOAuSoG7RwkA35KYlkEgrAUMf58fynzfsRJ0YasS+mBjwRBsJFDBWoEObgk2q7k4H726tzgwgZEnuxCmhfP65QSJKdwSYMESfBLuM/ZVIV+AJJRx2nv0323p8L5gSxtSwPD1ERG/BOXoDLWgCwNiCeaqcAGvFzPim5vJkDTXffMKAAD//5F9EM4AAAAGSURBVAMAOimXhMq9VSAAAAAASUVORK5CYII=","esyalar/ham_demir.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAA4klEQVR4AcyQPQrCQBCFNx7Do6QQsba2FisRDyAeQDyAiJVYW1uLWOQMKa28Rsy38GT2J1rYGPIyb2fnvZlJz/34/LnB83pqwKctv66wOxwdJqDar5rYLDGgcD0ZvDsv5zOvwciT6BMYIOZeIjh41LUbD0uoYwrgD+0nMOiPpkXcCXFbF7zlYlsoERgwge2O+HKrVOvggBWVDAyUJCImanS4sDnf8xNofIkR0NFGeOcEOMuEQsAEMuEMqCOCZAUEXEikSC6HxIA/jIguxFhE3uYSAy5tEdyCe4usgQoQinfFFwAAAP//Ip4iEQAAAAZJREFUAwBWqHQhiFWbZAAAAABJRU5ErkJggg==","esyalar/ham_altin.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAA4klEQVR4AcyQuxHCQAxEz5TAMNRBSAVEVEACFbgCAgdU4AogoQIiQiJCYkpggBYOv5tZRvcxBCR4vNaeTruSPHA/Pn9u4J8bDz5t+XWFXdM6TMD9PPOpWWZA4bYevzsvmzpoMAok+UQGiLmXCA4e15ObLyZQxxQgHLpPZFAN11XaCXFXF72j6bFSIjJgAtsd8WF/Ua2DA1ZUMjJQkoiYqNHhwqq9lSfQ+BIjoKON8N4JcJYJhYAJZMIZUEcE2QoIuJBIkVwJmQF/GBFdiKmIvM1lBlzaIrgF9xZFAxUgFO+LLwAAAP//evW2YwAAAAZJREFUAwB0WnQhNC5bbwAAAABJRU5ErkJggg==","esyalar/demir_kulcesi.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAcUlEQVR4AeyQsQ2AMAwEDZMyQMZJelgiBcMkHYxh9AWWLRCY0FBg6aUonzsp7unl/AKi0x2wY2IcGfs/CMCiuEpKk9RG8BSGRQSlLFzrSncBpCMCfek5hzB0eNck2GEjyHkmTzRsBCg8AaTT9IVvCTYAAAD//7h/GAkAAAAGSURBVAMAca5zIf585pYAAAAASUVORK5CYII=","esyalar/altin_kulcesi.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAfUlEQVR4AeyQsQmAMBBFT2dwHCuHsnQABxAncAJrBYcQB7C0slZOfmG4oJgzNhYJPAj5+Q/uYvp4goDodge8VuyiKxPG/i8CFBE80deFiS3B2zIsRrCNKe9zQy5QkhiBfNTcs3yJ8M9LcJYtwdBOpEGWLQECDShJvEb4l+AAAAD//43AAoMAAAAGSURBVAMAhYZzIcEmcD4AAAAASUVORK5CYII=","esyalar/pismis_yemek.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAA1ElEQVR4AaSOMQ4BQRSGZxQiIqFAoVYqReUczrAncAKVE+wRROkMKhFRiyi3QKEUzdrvJU8WO7MmNvvve5l93zevYv58fhac40ladFepAJAAU9fR8E3kFQAAag77k7R5iVPggsWQfaajnmziFGQzr1dv1oPVLtHWlAp8MBavoAz2CrrR0jKgya/N2XyTyH/vBoPZglnjgvnpFNyux7TV7ttxvLV6G5UAagoFCusQ9RPkjHwJimAGXRHB435JSSiMVAQ01VrH1htN2qCIAJgNqEG0MeYJAAD//0Nlnz4AAAAGSURBVAMAWotd/TOr3XEAAAAASUVORK5CYII=","esyalar/cig_biftek.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAA3klEQVR4AdyQLQ7CQBCFtxyAExAOgUIgkFUcAlGBQnAAFCcgCA5BkEgEAtFwgqoGyR1Kvk3fZLtdMDiafJ2dN/Nefwbux+vfA17rTSM+/areP5CBGpro77N5A6HeCWApHOq8P51dVZZqXRhiATKzPCyWTmDMxyNvvtRPX7kpxAIQgeVHsXKwyxdIBjNr2oMF8CSe3uq+pAy8hWDJAhBl4MxQTI4HB7HO3AK2dZUhsBQG0fMpwFxo3wIYTG/XDDMmQEshM7NOAAIhLAC9oBfSqL0ARCEDVVpcvwbEy6n+DQAA///ygM2DAAAABklEQVQDAJJDeSFhY6M5AAAAAElFTkSuQmCC","esyalar/cig_koyun_eti.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAA1klEQVR4AaSOIQ7CQBBFdxGEEBIqwKBRHATFERAEyQEqOACCA6ARHAGF4ggEUYXGgKgkmNI3yZAC3S2bNv2dyXbe22mYms/fgnS7y8ruqhQAEmBqEi8/RF4BAKDmmiTSFiVOgQsWQ/7ZjCeyiVOQz7xfvVkPjqeztqZS4IOxeAVVsFcQzaaWAU1xbc4Wh738924wiOfMGhfMT6cgvV+yqDe0o/XK6m1UAqgpFSisQ9RvkDPyIyiDGXRFBM/HLSOhMFIR0DRbfdvudGmDIgJgNqAG0caYFwAAAP//B397xAAAAAZJREFUAwBdD139SEBWlAAAAABJRU5ErkJggg==","esyalar/pismis_biftek.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAA3klEQVR4AdyQLQ7CQBCFt5wChUKhCJIDEBS6Z+AQBMEZUCiC6AEQBIVCNUiCQBLCLUq+Td9ku10wOJp8nZ03815/Ou7H698DTstZJT79qtY/kIEamujX+aiCUG8EsBQOdd7sS3e9PdS6MMQCZGa5Nxw4gXHc73rz+f7ylZtCLAARWD4URweL1RbJYGZNfbAAnsTTa92XlIG3ECxZAKIMnBmKaT5xEOvMLWBXPjMElsIgej4FmAvtWwCDeXHJMGMCtBQyM2sEIBDCAtALeiGN2gpAFDJQpcX1a0C8nOrfAAAA///byMdBAAAABklEQVQDAEEHeSEiEZBSAAAAAElFTkSuQmCC","esyalar/pismis_koyun_eti.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAA2ElEQVR4AaSOMQ4BQRSGZxQiIqGgVamcQKFwBKUjqPYUTrCVAyiUTqBSOIBsIQpRaCiUoln7veTJYmfWxGb/fS+z7/vmVcyfz8+CJJ6kRXeVCgAJMHU1HbyJvAIAQM0+OUqblzgFLlgM2ScadmUTpyCbeb16sx6sd2dtTanAB2PxCspgr6AfLS0DmvzanMWbk/z3bjCaLZg1LpifTsHtekhb7Z4dz7dWb6MSQE2hQGEdon6CnJEvQRHMoCsieNwvKQmFkYqAplrr2HqjSRsUEQCzATWINsY8AQAA//9AyugyAAAABklEQVQDAI7aXf3347c4AAAAAElFTkSuQmCC","esyalar/tahta_balta.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAyklEQVR4AaSSMQrCMBSGX509gIg4BOdMTtJTiLMHECfPIj2Ak4OIg6NjcBKHztLBQcTJG0T+4UnbvKSpFj4Kee/7sqRDf37egNksbBnfPWIA4q14ELM9GFpOtZUiToDl8vJYKwKIMDx3AjyQ/ojUz6MCl7wgcDxdSfW6tN7nCYecQDrPkpHqE4AEIDxfb5roAa2y81dGxAngEBEAEczSoZVk7IoBDJiQjJ1goEkOBmJkbyBWFgNtZCfQVq4EfpErgZ25J/VHgoUmPgAAAP//jtT2awAAAAZJREFUAwA74GkhwPwE3gAAAABJRU5ErkJggg==","esyalar/tas_balta.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAw0lEQVR4AaSSvQ3CMBBGL4xAjZggonBBgZjANYXnYBbEAK5cUFF4ApSCwpUniBgDyegrDiXxTxyI9BTJd++58Yr+/LIBa20YkrsnGYDovSdGa01KqZCKRAGWh8tCCAKIMDyPAjxI/RGZnlcFnHMEnvcL7dc9GWMaDkUBKWXTti0BSADC+9XRYbeh87X7yohEARwiAiCC03EbUjJ2kwEMmJKMnWJgTi4GauRsoFZOBpbIUWCpPAr8Io8Ct0ffTB8JFub4AAAA///P8rA+AAAABklEQVQDANwcaiEcp6QoAAAAAElFTkSuQmCC","esyalar/demir_balta.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAyElEQVR4AaSSoQ7CMBCGr7wFCSHZC6AJQSOm0YQHmEIgeYoNgQKHQE+gEIRHwC7B8A6Ysp/kyNZeu2679E+Tu/u+mg6oZzkF2ijXO6IAbFG8iZNlJ0rTo5YkloDh6nIcLwiBhMNzS8AD6YbE7AcJ8vxKyHY1pc/zQEmyViyyBKqsKBoSAggBcDvvaDYZ0Wb/+MOQWAI0S8fvAESW87GWYOyKAgw4Phg7XkET7BWEwE5BKCwK2sCWoC1cE3SBa4LL/aXMT4KFpnwBAAD//4alzlUAAAAGSURBVAMAfJtsIePsF64AAAAASUVORK5CYII=","esyalar/altin_balta.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAz0lEQVR4AaSSIQ7CMBSGX8EhUMgFSVAcYCEINBJBOAACiUByAA7QcAIUiqAhIQSNRJIFicKTwi8e2dbXroMlX5b0ve+raYX+/JwB89QmjeseMQDxdV8Tc1gtaL9sGCliBVhOL/cGbQKIMDy3AjyQ/ojkz4MCx92VwGiS0OXWov78oThkBVR9qqrRmAAkAEFvaxR3Iprp81dGxArgUH0iACIYdpsmFmTsigEMGJ+MHW+gSPYGQmRnIFQWA2VkK1BWzgR+kTOBzSlR+UeChSLeAAAA//+XqfbtAAAABklEQVQDADw1aiH9RJh/AAAAAElFTkSuQmCC","esyalar/elmas_balta.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAzElEQVR4AaSSPQrCQBBGZy08hQQEa0uLYGGZ0sLCygOkEPEUnmBtLEUsLCwtLSQnsBSEHEOEla8YSbKzm80PPAI7894226OOnzNwNR9TxHWPGIB4fr+IWe8PFGltpIgVYLm4HCczAogwPLcCPJD+iFTPgwLZ7U7gu0po8zxSnqaKQ1ZgrvpqORwRgAQgTE47iscD2ursLyNiBXCICIAIFtPISDJ2xQAGjE/GjjdQJ3sDIbIzECqLgSayFWgqlwJt5FLg8shV9ZFgoY4fAAAA//8XI4TPAAAABklEQVQDAFIbaiEUbnOlAAAAAElFTkSuQmCC","esyalar/cakmak.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAA7ElEQVR4AaSRMQrCMBSGE88iTp5AnIqIo0NHz1EcOnaQHqB4AMcOjiLSSRxKcBAnKb1K5I+8kISURBr4SfLe+7+XRyZs5PoLsM8L6faLBpB5vdlakCgAmZ9CqAeYkCDANYPQ9x2bzubqJUHAocg5dSYz9u7z5tg1oGnu0lRZlpK0ShaoZeiMA5lx1gBcqurIkmTJoSzLOAm56+WsOppmxC1AXZ9UERKmbs1DXV0zghYAAZ8wAsbx5TRAiF8XX1HbvhjG8eU0wJeMiQUBabpT/z0EswCYkwQjNGSkuAZgRlP4EVNkcHcNcBOx9y8AAAD//2Vb2F0AAAAGSURBVAMAdCdyIT5dB+oAAAAASUVORK5CYII=","esyalar/cakil_tasi.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAuElEQVR4AcyPTQrCMBCFoycS8UBSigsRDyPiQkrxOC4k9EaVL3QgmR9cdGNgkslk3vcy27Ry/Tng9hhniWjScASEiMbhyZGO/WUuidpcgIjp7fpTyjmnKX9ciAHUYgDyg93+wNVADKB0LRvOIlxK5SeSczYAcccVMQ11MMaU35u61gCu5648eq6Ia6HkDYAi7pxeaHd6DEA3ibOuIyYMgOJruJdRfonpdQE8AMGV4B5FCIgEur4a8AUAAP//Ig4xhgAAAAZJREFUAwCNpVIhsga1iwAAAABJRU5ErkJggg==","esyalar/bos_kova.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAm0lEQVR4AcyQsQ3AIAwEnazDBHTsQU3FIKxFxwTMQ/SFETgOEkqKIL0Q9vuwfdLLcwMYY9pK8r8JgMJa67ESPCOkA5BwzlGMsa0ED7wM6QAEQgg0ylpLmuBlTQAO7tzbgFLKxO8ALM57PyXlA8U5Z4KXcx3Agd37ZwDM9rQHbX6M+/0I3AU6SSkRS24fv0NqB4BoQoGUCpCm1fsCAAD//xG+GN8AAAAGSURBVAMAV653IR9J03AAAAAASUVORK5CYII=","esyalar/su_kovasi.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAA00lEQVR4AayQMQpCMQyGozcQvINCwcHB0Qu46WZnj+Hk0NmL6OxWXAoObp28guAFBOUXUpq2rxR8D0La5v+/JG9If34ZQCn1qUXaTwBgHK8utN7fqCtDE0MCAAWYlvMRXe8v6sqAQ8uQAMADm47bJ22mD9rNLE3e5yxDyyEA3JmLLVkAeIKa0TknygHgvR+cDovf7kIRXWC21hK0/BwA/IDd+dySM0CLKdb0C8BuWuu4QTiX9kex3wlA5CkwiTGGONK/Dy2iOAEgpYAhjSIgFdXuXwAAAP//W1dveAAAAAZJREFUAwBbIXghOG4sugAAAABJRU5ErkJggg==","esyalar/lav_kovasi.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAA0UlEQVR4AayQvQ3CMBCFDwYgG7CAWyoa1kByjwSLmAlgBRo6SpDcuaF1QZuK1hOAXqSz/BfLUhLpdLbvve/usqSJXwYQQvxqkfaLADC+do7e147GMjQhxANQgKnbr8ndehrLgEPLEA/AA5u+hwd9Vhd6bs90709ZhpYjAnBnLrbkCMAT1IzGmKjsAdbaxeboht0jRXCBWWtN0PKzB/ADdudzS84ALaZQMy8Au0kpwwb+XNofxXknAJGnwCRKKeJI/z60iOIEgJQChjSKgFRUu/8BAAD//+u85OAAAAAGSURBVAMAZFJ9Ibvm5gEAAAAASUVORK5CYII=","esyalar/komur.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAsUlEQVR4AcyQOw7DIBAFSc5AzyG4/01o6CngBE4mykNrPnLhxpFGC7tvJ7bf7ubvoYIQwhH+xBgP2L3p9hW89w5KKQ4QriRbwSq8kkwCQvafOVsZc3ufBCzwyDbEmb7gLroAsz4WQQVsRZxSsi3XBXQJUAEJ0FOlP3ISaMiSoMe51urql9bai57ogpzzb0BYQxbEuKhMF9BAogUqS4I5Z6rlJGBASHC/YhJcLYzz24IPAAAA//83TP6RAAAABklEQVQDAM2gcSGRcFg8AAAAAElFTkSuQmCC","esyalar/elma.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAxklEQVR4AayOsQ3CMBREX6BEDEDFbhTMcQVLQME+DECLlBVA6UDG35ajJP6RIkHks+P7d09esfDb3nbBNI0vAljxdX9i4roJQ4gLOO7pQ6VcSutH+cunC7i0NENIjsK0bL4LsEGB2LOtaPqcusZk8yIXEN8fTOcWwqHjfcoqpeFZAayYAhJIIIGUrH6WbnmrAMmWQAIJJJCS7W0+wEvOeD5AmonXtg+oc7PO/wENxIX7xUFc45H7gphqPI2r+eYC8mjZ/jPgCwAA//9CIQwwAAAABklEQVQDAEMVPyExmcdEAAAAAElFTkSuQmCC","esyalar/elmas.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAwklEQVR4AcSOMQ7CMBAEN1AiUVDyhLyA9+RheQ8voKOGigKJggKZm8LWnWPTIESUtc+3N2uv9OX3o4BbSvMzJdke1Hjt8gUGnbbSYS2xw8wbVpN5toY/BthAho4vCQFPD8fYjDspBHiYIUBETRB7rRAw3iXEUAapezBeCKCBatifdb0wUhQDdsNQHCv8zdPZQOBxH2ZigEFyIdxcQLwKprUMoJtDuJEzasC02wE4OYS6A2P1A3ABEXVHnwM6kG//P+ANAAD//7r/LKoAAAAGSURBVAMAjTdEIVAJbMIAAAAASUVORK5CYII=","esyalar/altin_elma.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAvUlEQVR4AayOMQoCMRREJ1qKB9DGC3gpG+28hF5CC+9jKaytaOMBlC0lMoS/fLKTZWE3MCSZP/OSCXqu+XURqTzeC8Di9/4BhcsseogEbFdoQla20vRhp7RLwPmF4CEpCuRl+hLAgUH4bRap37EOFOcmCagiIrV/AtWmxu2QZCW/twAsMrDECV70bMazqQXggMU3dvCiryQBKljyJIAvlwq5LwF5qOs+PmAdEEovqpn8AYNKCiwBKljyBgP+AAAA//8htXk9AAAABklEQVQDAG7gQyFTRDdmAAAAAElFTkSuQmCC","esyalar/gorsel2.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAwElEQVR4AdyQwRWDIBBEx9RBIZZkavBgPFhDWrKP0IeZ4bE+F5BLbuExsLA7H94+8OP4d8A7hEPqtem2BzJ+YsREKb6DNAEyyLhl1xQCXsCBxqgAZrbaOQcL9xbEAZx5HAFqo7DvtAML4xLiAKmKi706yyhd7hi6WQP4ir1qPUg/kS3DFJpqgDIsPH+hc0cO8IxxWGlWfXr98hvdrVzYg4HbOR1AtypQYRJhAqaYSeW4uVkBlFVhS8qVagLKot75CwAA//9taM11AAAABklEQVQDANcVQyGAMYdNAAAAAElFTkSuQmCC","esyalar/fidan.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAjUlEQVR4AezQKw6FMBCF4SniJjcsoWjwbIYtsCSWgMDhWQgCDDUEjcBAfoEhmUEgMDQ5fc/XpJE8bB8gYv5BWiY7sf7ZBChcl00sRAXOouKf4ahRAV7O+5+08SjMT/AqqcDUzM57LyDM+2py12LWEZ2WEIKAaOfsmwAXQBi1mEDdDY5oxeybABfu8j5wAAAA//+bkOZIAAAABklEQVQDAGg2JyH+uo+bAAAAAElFTkSuQmCC","esyalar/deri_kask.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAlElEQVR4AezQMQ5FQBCA4XmvfGd4nVqlE4VKrXYEJxBncAIHUDiEaBUuICIi7rEy3cwYMomW5E+WnXyy+4WHzyVQpL6jXf3nBHRV5rAk8oGG3zAJMaDOQycH5LucYUA/7jAv6204Q1EG0A3rWgXKdgItDVWBxPuBlhmIgz9omQC8pLskwo7QDNvHEkUYQDes6xcAOAAAAP//yuUXawAAAAZJREFUAwCuF3AhYenZBQAAAABJRU5ErkJggg==","esyalar/deri_gogusluk.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAtklEQVR4AaySMQrCQBBFJ55DvIGVhSAprLyBjbVYeCALsbbxBlYWQbCw8gaSeyT8wMLP7t8wkAQemczMfyxkZzbymUZwWC+a63nT4O0h7OLwyQm2q7kNgRCTCHjoqTvB/fMvTpd3EQKvb22KMMcuMvjuBCiY4740Be+EWgowfFY/Y9BTZAVqWfWygl25NEaF0ZOC26MyBQIxUpC7B3EY31KAgZdEoP4/92JxT4DL4YElPQEPvHULAAD//1BD55IAAAAGSURBVAMAddaAIRRt+lcAAAAASUVORK5CYII=","esyalar/deri_pantolon.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAjElEQVR4AdyQsQmAMBBFTwcREXewsXIHG2txAmexsk7jGiK4g4i4iPIDgQsxcJJGDDz4/Lv85C6mwGMFNEVySeBvWgFtXZIEb8A4zbTthwa66lUEoLnvDeAFqbZGkF7ifR8MyLOUAP8mNDwAzXFGMNvmTdA+3wlA8xv+FqDWM+qGRQNtdgH95KMevIMbAAD//zBbeEYAAAAGSURBVAMAFtlMIVHtfcUAAAAASUVORK5CYII=","esyalar/deri_bot.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAc0lEQVR4AeyRsQmAQBAEV+sQEbEDA1PrsDZjE9swsQ0bUS6YCzYTkw98WJ6dPRbuv9bH8xdIBb3BMrW3ix92Hp4sV5jHRi6GnIcnywLA27uggqHv5GId5+HJcoV1P+RiyHl4sizYzqtyMeQ8PFkWAN7eDwAAAP//COQDFgAAAAZJREFUAwCYVkYhTO0I+gAAAABJRU5ErkJggg==","esyalar/demir_kask.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAhklEQVR4AezQMQ6AIAxA0er5HDo5cCwHJwcnjsHsETgBszdAu7WlkCaumvwEpXkGZvj4dIF9Pyuv958GKOWuFCICsugbpSEBpHRVPaDf9YwAYoyQcx5GMxwVAN/wrk1gXRewslATQAzvBba5gRACWLkAuqRRGhFHOI5t8sQRAfAN7/oHAB4AAAD///Tlj8MAAAAGSURBVAMAQdxwIXIP8coAAAAASUVORK5CYII=","esyalar/demir_gogusluk.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAp0lEQVR4AaySMQqFMBBE13+qX3uC1KmtPUKKHMHaOnVOYO2tlBECazKRBRUerrs7j4D5ycvnG8E0zce27QfeFsouDt+cwHsvTyCkaQR6aKkvwbouwzj+hxJIKQmjzLGLDL4vAQpNjFEYeqfUVIBhzlmyAj1GV8CWWa8rcM6JU7AwelQQQhAGAjVU0LsHdRjfVICBlUbA/r/u1eKbAJfDgpbcBHpgrU8AAAD//6R4AgcAAAAGSURBVAMAX+WAIf3P7sQAAAAASUVORK5CYII=","esyalar/demir_pantolon.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAg0lEQVR4AdyQwQnAIBAEL6kgbyuwhLytxXdK8GEJeVuY3SSsIKwY4YKfEGFg2TtX71aZPE2A98elgd9sAmKMomEYEEKQnHMB2phtAdDsDwO4oNXNCNpL3PfBAGutAP4mNDwAzXQj1G1zE/TI7wLQ/Ia/BaR0Ls7tBei6C+gnH/XpHdwAAAD//x5NWoMAAAAGSURBVAMAm05MIbaCvVYAAAAASUVORK5CYII=","esyalar/demir_bot.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAaklEQVR4AeyRsQnAMAwElUyjmVS7zggaIrV3TVBxKr4zaVzE8Ji/Fw+yT/t4/gKzjd5gjOtR8cPKy5P1ChFhKoaUlyfrAsDqvVGBu5uKdZSXJ+sVMtNUDCkvT9YFc96HiiHl5cm6ALB6vwAAAP//SVIG/wAAAAZJREFUAwByskYhW8TR2gAAAABJRU5ErkJggg==","esyalar/altin_kask.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAj0lEQVR4AezQoQ2EQBCF4XdXyJlDoNGUgECjEFSCQlDMCoqgBAQKjYAKloybGQYyCRaSP1nYyUd2v3j4XALzkEbe1X9OQNzaSP3zCjz6RmlIANuYRT2g3/WMAEJYsE/hNprhqAD4hndtAkmxwMpCTaBvACs3UJY/WLkAuqS7NCKOUHfrxxNHBMA3vOsXAA4AAAD//4OmTqwAAAAGSURBVAMADRBwITt4eWsAAAAASUVORK5CYII=","esyalar/altin_gogusluk.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAt0lEQVR4AaySMQ6CQBBFB09gYW3jDawsPAS1jZ7AmiNQewJtrDmEhZU3sLG24AaQT7LJZ/cvmQRIXhhm5r9swq5s5rOM4F5tuva97/D2EHZx+OQEZbm1KRBiEgEPPfUguNT/Yn34FCHQND9ThDl2kcH3IEDBnKurKXgn1FKA4ff1NAY9RVagllUvK9gdT8aoMHpS8KhvpkAgRgpy9yAO41sKMPCSCNT/514sHglwOTywZCTggbfuAQAA//8wo4FLAAAABklEQVQDAPxUgCFmjcwIAAAAAElFTkSuQmCC","esyalar/altin_pantolon.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAjElEQVR4AdyQsQmAMBBFLy5gCodwBMdwA53AOpV1aifQDZzE2iFsnED5gcCFGDhJIwYefP5dfnJXUOYJAmZTXRL4m0FAZwaSkAxY7ETnvjqglR4VgOZ+MoAXpDoYQXqJ930woKxbAvyb0PAANCcawW+bN0Gn/CgAzW/4W0BvD6WbzQHtdwH95KOevYMbAAD//8czeaIAAAAGSURBVAMAdT1MIdaVXVQAAAAASUVORK5CYII=","esyalar/altin_bot.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAcUlEQVR4AeyRsQ2AMBADDQvQUFMzTkZgDEZIzQSwHzuAvrgv3EU0KYhkRT6/LH0y6uP5C6SO3uDc58fFDzsPT5YrlLLIxZDz8GRZAGi9OyqY1iIX6zgPT5YrXPWQiyHn4cmyYKv34GLIeXiyLAC03i8AAAD//1gq6FMAAAAGSURBVAMA7yFGIeu77goAAAAASUVORK5CYII=","esyalar/elmas_kask.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAjElEQVR4AezQsQ1AUBCA4SMxjkbDBIYwgsIICiMYwgQqE6gUtNTGOLnu7tx7uURL8iePd/nkvRQ+PkGgWHfkhf7zAmZEpIYyBx59ozQkgPo8UQ/odz0jgGNaYLyuaDTDUQHwDe/aBLaqAisLNYGsG8DKDeRNDVYugC4plkbEEe6+TTxxRAB8w7v+AYAHAAD//6xnCW0AAAAGSURBVAMA4tlwISsahcoAAAAASUVORK5CYII=","esyalar/elmas_gogusluk.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAsElEQVR4AaySsQ2DQBAED3fhnJTYHVCEcwd2DybAPdiBcxdBB45JySkDtEgvLf/76CRAGnHc3Y5e4k+28zlGcG7fUz0ME94ewi4On5yguta2BUJMIuChp14EY/MourIsQqD/daYIc+wig+9FgIL5Pu+m4J1QSwGGzb83Bj1FVqCWVS8raC+VMSqMnhTcXh9TIBAjBbl7EIfxLQUYeEkE6v9zLxavBLgcHliyEvDAW88AAAD///4x33EAAAAGSURBVAMAdLuAIezexUEAAAAASUVORK5CYII=","esyalar/elmas_pantolon.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAiElEQVR4AdyQsQmAMBBF79zC2ozjGhZauIEWuoGFFm7iLqkdQ/mBwIUYOEkjBh58/l1+cldQ5gkCymm9NMg3g4B9aElDMqCZN1qsdUDXzAygpZ8MkAWtDkbQXpJ9Hwzoq4qA/CY0PAAtiUbw25ZN0Ck/CkDzG/4WcI4dH8Y4oP0uoJ981LN3cAMAAP//SAMslQAAAAZJREFUAwBsF0whzl6GdwAAAABJRU5ErkJggg==","esyalar/elmas_bot.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAcklEQVR4AeyRsQ2AMBADDVtQU7MGQ9DTUDACBewAIzIG6Iv7wl1Ek4JIVuTzy9InrT6ev0Cq6A26/Xxc/LDz8GS5wjCNcjHkPDxZFgBK74oK1r6Xi3WchyfLFebjkosh5+HJsuDelsbFkPPwZFkAKL1fAAAA//9z63SHAAAABklEQVQDAHjNRiFr1B7TAAAAAElFTkSuQmCC","esyalar/belej_gogusluk.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAA8ElEQVR4AaySIQ+CQBiGT6NNZzVpMFssFoOdGbVY/A8STAb9DxaLZv6BxUIxEyRZmTYq+tyAfXA3xqZs7+7lfb977jZoqh+f/wBanVHS7S8S1jrKZrm8cYNWe6iqxCYpAyDLOl4D4te9EYWXRrYhfgcqmvbcyePkIzxZ1jPLHt41ACMVz2eu2iz3XhiMEV5ncij1BoDTnOPOSft8IaPLg9QYAHJ9KkbIllFbAU5/6FNK2TJ6A9C9PvfeeutRSpHRyQxvAAj14OHscipSX68zypKsAGbYcBusxghPZpMB4HtXqQwpAPg56khCCgBZ1PUfAAAA///nSUazAAAABklEQVQDAPKXlCE7FUR3AAAAAElFTkSuQmCC","moblar/inek_govde.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAhElEQVR4AcyRwQmAMAxFQ0ZxDHEEJ3AEB3ISR/DmAHpxA3dQcgiURxuUIlj4tJ/8PNpUh7a5aqQSrGlehGI8BDCc8z8HjH0nFJ+h63GKi8Un/tsZ8AvdpzfTddvFlQukYT+nueITLOQN0a6csvmogbXiDQxEsdl8EWBFKgd8BSDQfDXgBgAA//+Sm3OSAAAABklEQVQDAPOvXXHYgqrJAAAAAElFTkSuQmCC","moblar/inek_yuz.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAmklEQVR4AcyPwQmFMBBE99vBTwn/g2ALevBsC1qFFuDBArQKC/FgE4K1KCOM7ApCRAQDj9lkNpNNkMe/5Q6B3FwvCujHWcjZr+hD2WO+4JwTQPOo8IA+NwHa8K33gCL5SxZ9N84u00cve/YAHlxVE1B3rfigHzEB2vCtnwn4DJMAToEacK/1mQmWNBTAl1AD7rWaCZqyEh90wAoAAP//Mj2DDAAAAAZJREFUAwCrcVdxq8N9NAAAAABJRU5ErkJggg==","moblar/yun.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABnElEQVR4AZST2YrqQBCGf4ILgruigivoje//EN565S7ihisuIG6oOfl6cMnMgWFCvqTr76pKVafbWq/X9pPBYGD3+33DU/t812o1GxqNhg3b7da29Mu1Wq0E/3ObzWZyJQiFQopEIobvAU5l8vl8hlQq9Zp2JbhcLmq324b7/W6cLMsSYNxuN2WzWfEmidPCVwV+v1+A0yeBQOBllstlwVNYLpeKxWJfCZ4iAdVqVcFg0ICeSCQE4/FY4PF4BMyBaYHS4fF4CCizXq+r7rBYLAT5fF5AENACmAQIEI1GFXVgDKVSydi2bWMaRqORwBjOwyIArterY77veDz+NpzRfD5Xr9dzRu7bVcFut9POARev16vT6STKzGQygkqlokKhoPP5rE6ng5ssAug7mUyaXo36h4c1nU7VbDbV7XZN2GQyERwOB8F+vzc65QNGsVhULpfT8Xh8/8Z0Oi3A4TvD4dAlsWdIABa/DPgSIH5Ce0SzJqwB409ci8gE25bDA9jsAc4AZbdaLQH6ZrMRvBJwiHAKh8PM/4AKfoiS/gEAAP//nEWHlAAAAAZJREFUAwD+Y+i8zjr5wAAAAABJRU5ErkJggg==","moblar/koyun_yuz.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAkElEQVR4AcyPsQmEQBREBxu5YNOLLrhWzIyNBRMLMFCwCBO1FA2MbMBKlAlGVgVZEcWFx9+d+QyzXltn0xU8XDwvCvj7MWy2P7M93uXvvmCMAdGCJjWit+YuQIbrXAK6Jgep0hBkG0CNcIfIXwIofL4/uMBdsQqQeGbeG1CmBchRo3sbBEkE8lyDcejhgt1oBgAA//8dWL1ZAAAABklEQVQDAK6ma8GsSWTAAAAAAElFTkSuQmCC","moblar/deri.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAw0lEQVR4AaSQwRWCMBBEeTnbgAcbsAF7tBJbAe824MEGPCtMeJ832QQ4wGOTTfbvTJLUP+7/I5G66Xu/+mmcf8/nnfYIlwUu19tCkZ9Pv2VPSVzDZQEBMT7fshTX8AUVXYB85uiwhcCaC7CEODpsISDAAzdgr5FnAYHuQhG3Vg0mCwjccvGazGjWnAWUrEVskJmzlUA8bmzwZuWVgB9XwF5UAnsNsd4UiNfwJt4EJpE4NAxPX3bO8CZcNZF4BxB7LYbaCAAA//+4iUetAAAABklEQVQDAPKKb8F4qa5aAAAAAElFTkSuQmCC","arayuz/kalp.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAwUlEQVR4AcyPsRXCMAxEbZggGYFZKGhoKFiFFZiGCWhZAxbgJSMYfWHnyUnsFGmS57Ok093leedWftsMCPIqIGU4zGAgUjN+QuiOFwdEkAyhaw4OGE7a/7EBam6uJweSIVZVxz4FK2cDlOhvdwcYooG2iElAUSmL1z7InR8b4NvnI9+aCfP5+4HxXAk2AM63/ZuaoWRGNA6A0xBMDNS5P7MDcwHwHtOSGWEpgJ2GSJO9Webs1AIQVs0IlgLQVLE64AcAAP//4ysIFwAAAAZJREFUAwDovjghMZ99BgAAAABJRU5ErkJggg==","efektler/catlak.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAACAUlEQVR4AcTSgY7iMAyEYe7e/53v+gWmOG3SBonVrpjEHv92DNq/j1/+++YC/26+i3q0o99cYB86CDz8Z/OjLXx+PlnAkGfX+6ye4TVHyUlNflIWAJ2KB8OQFS5tWD0U73RnAZCG6AS+jHBSrFwcyfkkjj+9swBAQ2QAbyTMVV0Pxn2rukCFDfAIVf8bsZnRY7aAhyxBO8x8if8Kuwt7VUsdQ90CiiPlBbXEq7eeyIPU9foFjgBoJmw3YJLgqM4ZohZQALrvhDMYV2N5fLca8S9lgSWwTMF7hIrdQjVqycphgRXuyHiE4lum5vHdajPt/4QBNHwqvbVHXmWxkVpPfoEAaWzFmwNbETlllrvWj3GrZ4EUmWRQvHrzIxypu0lcxcNXr4uzAKgKVPPEBkZh5OKZ1NN/YrIAaCQN1ZdfCeuxI8OnUy0LHBvkYE3ike7qox7z9O0aLZAieDSEh7mqY2bSt6suYCilOBuAmdX4+u8YXFMW0KCRWmFy4CalzjYHO9MOZ4HdmAQZZHDEm+DNxrVgO8RVm/X8rCzgIc3PjvfJU3s74+iSywKgY7vhpJb7yKzmmWFO15MFOnNLAqbRvdmnDz/sqXgwsISnVp4tACSgu8FfOsyjNm62QCsuHoZZdBHvsbsFDO87Ps8ul7tb4PPn+g5fgHq3ZD+9wKO8NQz/AwAA//9dvQtjAAAABklEQVQDAP0HhUD3CZ4PAAAAAElFTkSuQmCC","efektler/kritik.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAWUlEQVR4AUzPiwkAIAgA0XK8mrfWq14gKJjc+YHivFhrnVYCP/1d7L3bGKORZlTM45hzdkDWJv8HPCCHVMzL8NTNvMTLqE2bLtShAKSmDRXz+P+CBJm4v8AXAAD//yrN5nUAAAAGSURBVAMAE1lPL0uT6LMAAAAASUVORK5CYII=","oyuncu/yuz.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAqklEQVR4AVyNPQrCQBCFHwOihdjb2Ygp7ew8QFBrQQR/GmtBbBQtLCUHEATBxlpF8Qi2NmKjl7CIJpDkDSQhWfab2fcx7IhZLXl1o+ixp6EXBCefywY1vl/7p4FeGKxpB8tJP2I9H4GOU7JZDNhRkH8CSg7pikp7heG5R6d0L2PQMejA6zDDtrFjVvamBToGsV2HXTme7rjeHvoOi/4QhlazBqOcwef9jPABAAD//zD0sqQAAAAGSURBVAMAQYI+GCXSGPMAAAAASUVORK5CYII=","esyalar/ses_bombasi.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAuUlEQVR4AaSQwQ3DIBAEUVqhBiQeVJa8k8p4IFEDvUTzOHQ+r/jY0sq+29m1zSs9vGRB7/2tpN51KyC41voq4cWSSwEAwVJKUsKD8SW7AAOAIMCcM3mxw4OBZUa7gMFEcIyRvNiZ7++ywIBaa0I2q/uxQAXi7lhgvxBDfpYFHBaf7sXOB+15F7TWfjnnjx0WAS8CeDCwzGgXMGAAACrhwcCaLgUsAQCV8GC8bgWYgEp4UbIgQqf5ccEfAAD//zqNKjAAAAAGSURBVAMAk2iUIQYX4PwAAAAASUVORK5CYII="}};
