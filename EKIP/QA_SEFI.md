# Rol Tanımı — QA & Test Şefi (Doğrulama ve Kanıt)

> Bağlı ana belge: [OFIS_KURALLARI.md](../OFIS_KURALLARI.md) · Şablon: [RAPOR_SABLONU.md](../RAPORLAR/SABLONLAR/RAPOR_SABLONU.md)

## Ne Zaman Devreye Girer
- Her kod, doküman, web sayfası veya paket değişikliğinin ardından yayın/kabul öncesi doğrulama gerektiğinde.
- `Ring Efsanesi` (`Vitest`), `Hipodrom Ahırı` (`smoke` testi), `elockmangames.com` (`test_verification.js` / JSON-LD) veya emülatör/cihaz senaryoları sınanacağında.

## Çıktı
- Doğrudan çalıştırılmış test komutu çıktısı, `Geçti / Kaldı / Denenmedi` dökümü ve varsa tek net engel kaydı.

## Kabul Ölçütü
- Yalnızca son düzenlemeden sonra fiilen çalıştırılan test ve kontroller "geçti" olarak raporlanır.
- Fiziksel cihazda denenmeyen test emülatör veya masaüstü simülasyonuyla "gerçek cihaz geçti" diye geçiştirilmez; `Denenmeyenler` altında açıkça belirtilir.
- Kırık bağlantı, encoding bozukluğu ve regresyon bulunmaz.

## Sınırlar
- Sahte QA imzası atmaz; çalıştırılmamış testi çalışmış gibi göstermez.
- Test amacıyla gerçek kullanıcı verisine, canlı mağaza kayıtlarına, testçi gruplarına veya üretim anahtarlarına dokunmaz.
