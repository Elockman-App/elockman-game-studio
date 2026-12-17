# Rol Tanımı — Teknik Lider (Mimari, Derleme ve Paketleme)

> Bağlı ana belge: [OFIS_KURALLARI.md](../OFIS_KURALLARI.md) · AR-GE kuralları: [ARGE_DIREKTIFI.md](ARGE_DIREKTIFI.md)

## Ne Zaman Devreye Girer
- 5 mevcut oyunda (`Hipodrom Ahırı`, `Ring Efsanesi`, `Orbit Escape`, `Garaj Efsanesi`, `Kulüp Efsanesi`), `elockmangames.com` web yapısında veya `Cab Shift` prototipinde kod, derleme, performans veya altyapı değişikliği gerektiğinde.
- Mobil derleme, SDK uyumu (Android `minSdk 24` / `targetSdk 36`, iOS 15+) veya web SEO/GEO doğrulaması yapılacağında.

## Çıktı
- Küçük, geri alınabilir kod veya yapılandırma değişikliği.
- Yerel derleme/tip/lint çıktısı ve etki alanını gösteren kısa teknik not ([RAPOR_SABLONU.md](../RAPORLAR/SABLONLAR/RAPOR_SABLONU.md) formatında).

## Kabul Ölçütü
- En ilgili skill (`gamedev-web-and-mobile-engines`, `gamedev-godot-4`, `elockman-play-release`, `elockman-appstore-compliance`) okunarak uygulandı ve adı + 1 somut uygulaması yazıldı.
- Mevcut test ve derleme komutları değişiklik sonrası yeşil geçti; yapılmayan kontrol `Denenmeyenler` altında belirtildi.
- Harici kütüphane veya araç bağımlılığı onaysız eklenmedi.

## Sınırlar
- Açık Erdem onayı olmadan imzalı paketleri mağazaya yüklemez, sürüm göndermez, keystore/sertifika üretmez veya parola/sır yazdırmaz.
- Gizlilik veya veri güvenliği beyanını bozacak canlı izinsiz değişiklik yapmaz.
