# Elockman Game Studio — Portföy Kontrol Paneli

> Bu dosya halka açık stüdyo deposunda yer alır; özel hesap kimlikleri, e-posta adresleri, IBAN, keystore yolu, parola veya gizli anahtar içermez.  
> Çalışma kuralları: [OFIS_KURALLARI.md](OFIS_KURALLARI.md)

---

## Portföy Durumu (5 Oyun + 1 Prototip)

Canlı mağazada doğrudan teyit edilmeyen sayaç ve durumlar aşağıda açıkça **`Son doğrulanan`** veya **`Doğrulanmadı`** olarak işaretlenmiştir; eski değerler canlı durum gibi aktarılmaz.

| Oyun / Paket | Android (Google Play) | iOS (App Store) | Web (`elockmangames.com`) | Son Doğrulama (Zaman / Kaynak) | Sıradaki Tek Adım | Engel |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hipodrom Ahırı**<br>`com.hipodrom.ahiri` | **Yayında (`v1.7.5`, `PEGI 3`)** · Güney Kore kısıtı dosyası: *Doğrulanmadı (ayrı dosya)* | **`1.7.5 (Build 15)` `In Review`** *(canlı doğrulandı)* | **HTTP 200 (Canlı)** | Android, iOS & Web: **20 Ara 2026 09:03 TSİ** (`play.google.com`, `App Store Connect`, `elockmangames.com`) | App Store `1.7.5 (Build 15)` inceleme sonucunu bekle *(Erdem onayı olmadan işlem yok)* | Dış App Store incelemesi bekleniyor; diğer iOS oyunları bunun sonuna bağlı |
| **Ring Efsanesi**<br>`com.elockman.ringtycoon` | **Üretimde Yayında (`v1.1.1`, `PEGI 12`)** · **`5 TR + 5 EN` görseller canlıda** · AdMob **`Hazır`** | **Beklemede** *(Hipodrom iOS sonrası)* | **HTTP 200 (Canlı)** | Android, Görseller, AdMob & Web: **20 Ara 2026 09:02 TSİ** (`play.google.com`, `admob.google.com`) | iOS ve LiveOps için Hipodrom iOS sonucunu / `v1.2` kararını bekle | Kardeş iOS gönderimi için Hipodrom iOS onayı bekleniyor |
| **Orbit Escape**<br>`com.elockman.orbitescape` | **Kapalı Test (`v1.1.3`)** — **`12/12` kayıtlı testçi, `12/14` kesintisiz gün** (`v1.1.4` global EN+TR adayı yerelde hazır) | **Beklemede** *(Hipodrom iOS sonrası)* | **HTTP 200 (Canlı)** | Play Console & `production_readiness.json`: **20 Ara 2026 09:02 TSİ**<br>Web: **20 Ara 2026 09:00 TSİ** | `14/14` gün tamamlanınca üretim başvurusunu ve `v1.1.4` AAB onayını sun | `2` gün daha kesintisiz kapalı test süresi gerekiyor |
| **Garaj Efsanesi**<br>`com.elockman.garajefsanesi` | **Kapalı Test (`v1.2.4`)** — **`6/12` kayıtlı testçi, `0/14` gün** | **Beklemede** *(Hipodrom iOS sonrası)* | **HTTP 200 (Canlı)** | Play Console & `production_readiness.json`: **20 Ara 2026 09:02 TSİ**<br>Web: **20 Ara 2026 09:00 TSİ** | `12/12` aktif testçi sayısına ulaş | `6` testçi eksiği (`6/12`) |
| **Kulüp Efsanesi**<br>`com.elockman.kulupefsanesi` | **Kapalı Test (`v1.3.4`)** — **`4/12` kayıtlı testçi, `0/14` gün** | **Beklemede** *(Hipodrom iOS sonrası)* | **HTTP 200 (Canlı)** | Play Console & `production_readiness.json`: **20 Ara 2026 09:02 TSİ**<br>Web: **20 Ara 2026 09:00 TSİ** | `12/12` aktif testçi sayısına ulaş | `8` testçi eksiği (`4/12`) |
| **Cab Shift: Taxi Tycoon** *(Prototip)* | Mağaza paketi yok | Mağaza paketi yok | Yalnızca yerel `9:16` tıklanabilir prototip | **14 Ara 2026** (yerel tasarım brifi ve 2 yolculuklu telefon prototipi); **5 kişilik gerçek kullanıcı testi: *Doğrulanmadı*** | 5 kişilik ipuçsuz telefon testini uygula ve gözlemleri kaydet | Tam 3B Blender üretimine geçmeden kullanıcı testi doğrulanmalı |

---

## Doğrulama Notları
- `elockmangames.com` kök uçları (`/`, `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/llms-full.txt`, `/promo.json` ve 5 oyun `/games/{slug}/` sayfası) **16 Ara 2026 11:00 TSİ** tarihinde `HTTP 200` olarak doğrulandı.
- Raporlama ve şablon: [RAPORLAR/SABLONLAR/RAPOR_SABLONU.md](RAPORLAR/SABLONLAR/RAPOR_SABLONU.md)
