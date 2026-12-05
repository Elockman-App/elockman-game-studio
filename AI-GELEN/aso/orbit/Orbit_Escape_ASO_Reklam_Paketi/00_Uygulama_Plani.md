# Orbit Escape — Yayın ve reklam uygulama planı

Elockman Game Studio · Türkçe ve English (U.S.) · 2 Aralık 2026

## 1. Paketi kullanmadan önce

- **Ekran kaynağı.** Görsellerdeki oyun kareleri, projedeki `OrbitEscape-v1.1.1-vc4-signed.aab` dosyasının içinden alınan uygulama arayüzü dikey mobil görünümde çalıştırılarak çekildi. Ekran içeriği, skor ve HUD gerçek uygulamadan geliyor. Üst başlıklar TR ve EN-US olarak tasarlandı. Kaynak sürümün oyun içi arayüzü Türkçe olduğu için EN-US setlerinde çerçeve içindeki arayüz de Türkçe. Meta veri dili, uygulama içi dil desteği beyanı olarak kullanılmaz.
- **iOS eşleşmesi.** Apple boyutundaki set, iOS cihaz yakalamasıyla karşılaştırma gerektirir. İncelemeye göndereceğiniz iOS sürümünde aynı sahne, HUD ve kontrolleri doğrulayın. Fark olan kareleri iOS sürümünün kendi çekimleriyle güncelleyin. EN-US arayüzü yayınlanan sürümde mevcutsa mağazadaki İngilizce seti o arayüzden çekin.
- **Tanıtım varlıkları.** Yazısız key art sinematik marka görselidir. Sosyal reklam videolarında key art ve oyun kareleri birlikte kullanılır. App Preview için aşağıdaki cihaz kayıt akışını uygulayın.
- **Bağlantılar.** Support ve Marketing URL'leri mağaza metinlerinde verilmiştir. Yayından önce mobil tarayıcıda hedefleri, destek iletişim bilgisini ve gizlilik politikası adresini açıp doğrulayın. Reklam hedefi olarak ilgili ülke ve işletim sistemindeki yayınlanmış mağaza bağlantısını kullanın.

## 2. Apple App Store

1. **App Store Connect → Apps → Orbit Escape.** İlk yayın için uygulama kaydını ve platform sürümünü açın. Güncellemede gerekiyorsa yeni iOS sürümü açın, doğru build'i seçin ve güncelleme notuna o build'deki değişiklikleri girin.
2. **App Information ve iOS sürüm sayfası.** Türkçe ve English (U.S.) yerelleştirmelerini ekleyin. `AppStore_TR.txt` ve `AppStore_EN-US.txt` alanlarını kendi dillerine yapıştırın. Games altında Action ve Arcade alt kategorilerini seçin. Ana dili mevcut ürün sayfası ve yayın planıyla uyumlu tutun.
3. **Medya.** İki yerelleştirmede aynı beş görsel sırasını kullanın. 1290×2796 JPG'leri iPhone Dynamic Island büyük ekran alanına yükleyin. Apple, Dynamic Island orta ekran için en az bir görsel de listeler. App Store Connect'te ölçeklenmiş setin bu alanı doldurduğunu kontrol edin. Ayrı dosya istenirse 1179×2556 veya 1206×2622 cihaz görüntüsü kullanın. iPadOS destekleniyorsa zorunlu 13 inç iPad setini gerçek iPad görünümünden alın. App Preview isteğe bağlıdır ve cihaz slotuna göre ayrı yüklenir.
4. **İnceleme.** TestFlight veya cihaz üzerinden tek parmak kontrolü, kalkan/enerji, skor, gemi seçimi ve çevrimdışı açılış/oynanışı doğrulayın. İçerik derecelendirmesi, App Privacy, gizlilik URL'si, inceleme iletişim bilgileri, varsa inceleme erişimi, uygulama içi satın alma bilgileri ve ihracat uyumunu gerçek build'e göre tamamlayın.
5. **Yayın.** Add for Review ve Submit to App Review adımlarını tamamlayın. İlk yayında sürüm yayınlama seçeneğini, güncellemede varsa kademeli sürümü planlayın. Yayından sonra iki yerelleştirmeyi cihazda kontrol edin ve App Analytics'te ürün sayfası dönüşümünü takip edin.

## 3. Google Play

1. **Play Console → Grow users → Store presence → Main store listing.** TR ve en-US yerelleştirmelerini ekleyin, `GooglePlay_*.txt` alanlarını yapıştırın. Oyun türünü Games, kategoriyi bu paket için **Arcade** seçin. Google Play tek ana kategori kullanır.
2. **Medya.** Her dil için 5 adet 1080×1920 RGB JPG'yi telefon bölümüne sıralı yükleyin. Google Play'in oyun önerileri için dikey 9:16 ve en az dört 1080 px çözünürlükte görsel ölçütünü bu ölçüler karşılar. Paneldeki logo ve 1024×500 feature graphic alanlarını doğrulayın. İlk yayında 512×512 uygulama ikonunu ve onaylı feature graphic'i ekleyin. Yerel projede mevcut dosyalar `store/OrbitEscape-Icon-512x512.png` ve `store/OrbitEscape-Feature-Graphic-v2-1024x500.png`. Son seçimden önce görsellerin güncel oyunla eşleştiğini kontrol edin.
3. **App content ve test.** Veri güvenliği, içerik derecelendirmesi, reklam, hedef kitle, gizlilik politikası ve uygulama erişimi beyanlarını gerçek build ve SDK'larla karşılaştırın. Test kanalı ve Pre-launch report üzerinden ilk açılış, kaydırma, çevrimdışı oyun ve dil görünümünü inceleyin.
4. **Production.** İlk yayında hesabın üretim erişimini kontrol edin. Yeni sürüm için imzalı Android App Bundle yükleyin, versionCode'u kontrol edin ve gerçek sürüm notlarını yazın. Countries/regions altında hedef bölgeleri doğrulayın. İlk yayını incelemeye gönderin. Güncellemeyi gerekiyorsa kademeli dağıtın ve Android vitals sonuçlarını izleyin.
5. **Mağaza videosu eklenirse** YouTube'daki gerçek oyuna dayalı bir sürüm kullanın. Dikey Reels dosyaları sosyal medya teslimidir. Store listing experiments ile ilk görsel ya da kısa açıklama gibi tek değişkeni aynı dilde karşılaştırın.

## 4. Ekran sırası

| Sıra | TR | EN-US | Görsel kanıt |
| --- | --- | --- | --- |
| 01 | 45 Saniyelik Uzay Kaçışı | 45 Seconds to Escape | Aktif uçuş, gemi ve oyun sayacı |
| 02 | Engellerden Sıyrıl | Dodge the Obstacles | Gerçek asteroitli uçuş ve rota |
| 03 | Gemini Seç | Pick Your Ship | Gerçek hangar ve gemi seçimi |
| 04 | Rekorunu Geç | Beat Your Best | Tur sonucu ve gerçekleşmiş skor |
| 05 | Tek Parmakla Uç | Fly With One Finger | Uçuşta görünen kontrol düğmeleri |

## 5. 24 saniyelik Apple App Preview

iPhone'daki gönderilecek build'i yerel ekran kaydı ile çekin. Dikey Dynamic Island slotu için 886×1920, 24 sn, H.264 ve 30 fps kullanın. H.264 dosyasında stereo AAC 44.1 veya 48 kHz, en fazla 500 MB ve Apple'ın güncel dışa aktarma koşullarını kontrol edin. Gerçek oyun ekranından sessizde okunabilen bir poster karesi seçin. Kısa altyazıları arayüz ve sayaç üstüne bindirmeyin. Mağaza rozeti, reklam CTA'sı ve sinematik key art sosyal varlıklarda kalır.

| Zaman | Cihazda kaydedilecek görüntü | TR üst yazı | EN-US üst yazı |
| --- | --- | --- | --- |
| 00:00–00:04 | Uçuşa doğrudan gir, gemi ve sayacı göster | 45 saniyelik turlar | 45-second runs |
| 00:04–00:09 | Bir asteroitten ve mevcut sürümdeki bir lazer kapısından geç | Engellerden sıyrıl | Dodge the obstacles |
| 00:09–00:13 | Kalkan ve enerji göstergeleri okunurken uçuşu sürdür | Kalkanını ve enerjini yönet | Manage shields and energy |
| 00:13–00:17 | Hangarı aç ve farklı bir gemiye geç | Gemini seç | Pick your ship |
| 00:17–00:21 | Aynı oturumda rota değiştir | Tek parmakla uç | Fly with one finger |
| 00:21–00:24 | Gerçek tur sonucunu göster | Rekorunu geç | Beat your best |

## 6. Apple Ads — App Store arama sonuçları

Türkiye · TR ve United States · EN-US için ayrı pazar kampanyaları kurun. Brand ve Generic gruplarında **Exact** seçin ve Search Match'i kapatın. Discovery grubunda Search Match'i etkinleştirip Brand/Generic'teki doğrulanmış terimleri burada exact negatif olarak ayırın. Aşağıdakiler başlangıç adaylarıdır. Köşeli ayraç exact işaretidir. Console'da anahtar sözcüğü girip eşleme türünü seçin.

| Pazar | Brand · exact | Generic · exact | Negatif · exact başlangıç adayları |
| --- | --- | --- | --- |
| TR | [orbit escape], [elockman orbit escape] | [uzay oyunu], [uzay gemisi oyunu], [asteroit oyunu], [çevrimdışı uzay oyunu], [tek parmak oyunu], [uzay arcade] | [uzay simülasyonu], [uzay boyama oyunu], [uzay strateji oyunu], [online uzay savaşı], [escape room] |
| EN-US | [orbit escape], [elockman orbit escape] | [space arcade game], [spaceship dodge game], [asteroid dodge game], [offline space game], [one finger arcade], [3d space dodge game] | [space flight simulator], [space coloring game], [space strategy game], [online space war], [escape room game] |

İlk ölçümde arama terimi, dokunma oranı, yüklemeye dönüşüm ve yükleme maliyetini izleyin. Alakasız terimleri yeterli trafikle doğrulayıp negatif ekleyin. Yeterli veri biriktiğinde kampanya kararlarını eldeki güvenilir ilk oyun olayı veya elde tutma metriğiyle karşılaştırın.

## 7. Google Ads — App campaigns

App campaign, reklam metni, varlıklar ve mağaza verileriyle çalışır. Google pozitif anahtar kelime eşlemesini otomatik yapar. Aşağıdaki exact terimler arama niyeti ve kreatif test kurgusu içindir. Uygun arama envanterinde negatif kelimeler hesap seviyesinde çalışabilir ve diğer kampanyaları da etkileyebilir. Yalnızca hesap genelinde geçersiz olduğu doğrulanan terimleri exact negatif olarak ekleyin. Kapsamı özellikle farklı oyunların aynı hesapta yayımlandığı durumda kontrol edin.

| Pazar | Exact araştırma adayları | Hesap seviyesi exact negatif adayları |
| --- | --- | --- |
| TR | [45 saniyelik oyun], [uzay kaçış oyunu], [asteroitlerden kaçma oyunu], [tek parmak arcade] | [uzay duvar kağıdı indir], [uzay boyama sayfası], [uzay belgeseli izle] |
| EN-US | [45 second arcade game], [space escape arcade], [dodge asteroids game], [one finger space game] | [space wallpaper download], [space coloring pages], [watch space documentary] |

Türkiye/TR ve ABD/EN-US için ülke ve dil eşleşmesini kontrol edin. Başlangıçta yükleme hedefiyle ölçüm yapın. `first_open` ve varsa gerçek tur-başlangıç/tur-tamamlama olaylarının akışını doğrulayın. Görsel ve metin kombinasyonlarını pazar ve yerleşime göre takip edin. Sosyal video Google Ads'te kullanılacaksa YouTube yüklemesi ve Google Ads video varlığı uygunluğunu ayrıca tamamlayın.

| Pazar | Google Ads başlık adayları | Açıklama adayları |
| --- | --- | --- |
| TR | 45 Saniyelik Uzay Kaçışı · Tek Parmakla Uç · Gemini Seç | Asteroitlerden ve lazer kapılarından kaç. Kalkanını ve enerjini yönet. · 45 saniyelik turlarda kendi rekorunu geç. Çevrimdışı da oyna. |
| EN-US | 45 Seconds to Escape · Fly With One Finger · Pick Your Ship | Dodge asteroids and laser gates. Manage your shields and energy. · Beat your best score in 45-second runs. Play offline. |

## 8. Sosyal medya reklamı

| Yerleşim | Varlık | Test |
| --- | --- | --- |
| Reels ve Stories | 1080×1920 JPG veya 15 sn MP4 | İlk üç saniyede 45 saniyelik tur vaadi ve izlenme |
| Mobil akış | 1080×1350 veya 1080×1080 JPG | Tıklama ve mağazaya ulaştıktan sonraki yükleme |
| Yatay yerleşim | 1920×1080 JPG | Kırpma ve CTA okunabilirliği |

- **TR metin.** 45 saniyelik turlarda tek parmakla uç. Asteroitlerden sıyrıl, kendi rekorunu geç. **CTA:** Hemen Keşfet.
- **EN-US copy.** Fly with one finger in 45-second runs. Dodge asteroids and beat your best score. **CTA:** Play Now.
- Aynı pazar ve işletim sisteminde statik ile Reels performansını karşılaştırın. İzlenme → tıklama → mağaza ziyareti → yükleme zincirini izleyin. Başlamadan önce hedef URL, dil, dikey güvenli alan ve platformun yerleşim önizlemesini kontrol edin.

## Resmî kaynaklar

- [Apple ekran görüntüsü ölçüleri](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/)
- [Apple uygulama sürümü alanları](https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information/)
- [Apple App Preview teknik koşulları](https://developer.apple.com/help/app-store-connect/reference/app-information/app-preview-specifications/)
- [App Store Review Guidelines, bölüm 2.3](https://developer.apple.com/app-store/review/guidelines/#accurate-metadata)
- [Apple Ads anahtar kelimeler ve eşleme](https://ads.apple.com/app-store/help/keywords/)
- [Apple Ads negatif kelimeler](https://ads.apple.com/app-store/help/keywords/0060-use-negative-keywords)
- [Google Play önizleme varlıkları](https://support.google.com/googleplay/android-developer/answer/9866151)
- [Google Play mağaza kaydı alanları](https://support.google.com/googleplay/android-developer/answer/9859152)
- [Google App campaigns](https://support.google.com/google-ads/answer/6247380)
- [Google Ads hesap seviyesi negatif kelimeler](https://support.google.com/google-ads/answer/11396330)
