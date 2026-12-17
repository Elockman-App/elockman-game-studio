# Elockman Game Studio — Portföy Kontrol Paneli

> Bu dosya halka açık stüdyo deposunda yer alır; özel hesap kimlikleri, e-posta adresleri, IBAN, keystore yolu, parola veya gizli anahtar içermez.  
> Çalışma kuralları: [OFIS_KURALLARI.md](OFIS_KURALLARI.md)

---

## Portföy Durumu (5 Oyun + 1 Prototip)

Canlı mağazada doğrudan teyit edilmeyen sayaç ve durumlar aşağıda açıkça **`Son doğrulanan`** veya **`Doğrulanmadı`** olarak işaretlenmiştir; eski değerler canlı durum gibi aktarılmaz.

| Oyun / Paket | Android (Google Play) | iOS (App Store) | Web (`elockmangames.com`) | Son Doğrulama (Zaman / Kaynak) | Sıradaki Tek Adım | Engel |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hipodrom Ahırı**<br>`com.hipodrom.ahiri` | **Yayında (`v1.7.5`, `PEGI 3`)** · Güney Kore kısıtı dosyası: *Doğrulanmadı (ayrı dosya)* | **`1.7.5 (Build 15)` `WAITING_FOR_REVIEW`** | **HTTP 200 (Canlı)** | Android: **16 Ara 2026 11:00 TSİ** (`play.google.com` canlı sayfası)<br>iOS: **16 Ara 2026 11:00 TSİ** (`App Store Connect API`)<br>Web: **16 Ara 2026 11:00 TSİ** | App Store `1.7.5 (Build 15)` inceleme sonucunu bekle *(Erdem onayı olmadan işlem yok)* | Dış App Store incelemesi bekleniyor; diğer iOS oyunları bunun sonuna bağlı |
| **Ring Efsanesi**<br>`com.elockman.ringtycoon` | **Üretimde Yayında (`v1.1.1`)**<br>Yeni `5 TR + 5 EN` ekran görüntüsü değişikliği: *Son doğrulanan: İncelenmekte (canlıda Doğrulanmadı)* | **Beklemede** *(Hipodrom iOS sonrası)* | **HTTP 200 (Canlı)** | Android yayın: **16 Ara 2026 11:00 TSİ** (`play.google.com` canlı sayfası)<br>Görsel gönderimi: **15 Ara 2026 22:52 TSİ** (`Play Console Yayın özeti`) | `5 TR + 5 EN` ekran görüntüsü inceleme sonucunu canlı mağazada teyit et | Kardeş iOS gönderimi için Hipodrom iOS onayı bekleniyor |
| **Orbit Escape**<br>`com.elockman.orbitescape` | **Kapalı Test (`v1.1.3`)** — *Son doğrulanan: `12/12` kayıtlı testçi, `9/14` kesintisiz gün* *(Canlı Play Console'da bugün ayrıca Doğrulanmadı)* | **Beklemede** *(Hipodrom iOS sonrası)* | **HTTP 200 (Canlı)** | Test sayacı: **17 Ara 2026 09:58 TSİ** (yerel `production_readiness.json` / `auditedAt: 06:58Z`)<br>Web: **16 Ara 2026 11:00 TSİ** | `14/14` kesintisiz gün sayacı tamamlanana kadar kapalı test düzenini koru | `5` gün daha kesintisiz kapalı test süresi gerekiyor |
| **Garaj Efsanesi**<br>`com.elockman.garajefsanesi` | **Kapalı Test (`v1.2.4`)** — *Son doğrulanan: `6/12` kayıtlı testçi, `0/14` gün* *(Canlı Play Console'da bugün ayrıca Doğrulanmadı)* | **Beklemede** *(Hipodrom iOS sonrası)* | **HTTP 200 (Canlı)** | Test sayacı: **17 Ara 2026 09:58 TSİ** (yerel `production_readiness.json` / `auditedAt: 06:58Z`)<br>Web: **16 Ara 2026 11:00 TSİ** | `12/12` aktif testçi sayısına ulaş | `6` testçi eksiği (`6/12`) |
| **Kulüp Efsanesi**<br>`com.elockman.kulupefsanesi` | **Kapalı Test (`v1.3.4`)** — *Son doğrulanan: `4/12` kayıtlı testçi, `0/14` gün* *(Canlı Play Console'da bugün ayrıca Doğrulanmadı)* | **Beklemede** *(Hipodrom iOS sonrası)* | **HTTP 200 (Canlı)** | Test sayacı: **17 Ara 2026 09:58 TSİ** (yerel `production_readiness.json` / `auditedAt: 06:58Z`)<br>Web: **16 Ara 2026 11:00 TSİ** | `12/12` aktif testçi sayısına ulaş | `8` testçi eksiği (`4/12`) |
| **Cab Shift: Taxi Tycoon** *(Prototip)* | Mağaza paketi yok | Mağaza paketi yok | Yalnızca yerel `9:16` tıklanabilir prototip | **14 Ara 2026** (yerel tasarım brifi ve 2 yolculuklu telefon prototipi); **5 kişilik gerçek kullanıcı testi: *Doğrulanmadı*** | 5 kişilik ipuçsuz telefon testini uygula ve gözlemleri kaydet | Tam 3B Blender üretimine geçmeden kullanıcı testi doğrulanmalı |

---

## Doğrulama Notları
- `elockmangames.com` kök uçları (`/`, `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/llms-full.txt`, `/promo.json` ve 5 oyun `/games/{slug}/` sayfası) **16 Ara 2026 11:00 TSİ** tarihinde `HTTP 200` olarak doğrulandı.
- Raporlama ve şablon: [RAPORLAR/SABLONLAR/RAPOR_SABLONU.md](RAPORLAR/SABLONLAR/RAPOR_SABLONU.md)
