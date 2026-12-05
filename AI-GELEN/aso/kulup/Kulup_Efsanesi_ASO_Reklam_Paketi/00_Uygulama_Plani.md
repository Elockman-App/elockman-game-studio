# Kulüp Efsanesi — mağaza ve reklam uygulama planı

**Elockman Game Studio · TR ve EN-US · 2 Aralık 2026**

## 1. Apple App Store

1. App Store Connect’te iOS sürümünü aç. Türkçe ve English (U.S.) yerelleştirmelerine ilgili `AppStore_*.txt` alanlarını gir. Türkçe mağaza başlığı **Kulüp Efsanesi: Futbol**, İngilizce başlık **Club Legend: Football Manager**. Destek ve pazarlama URL’lerini önizlemede açarak doğrula.
2. Oyun kategorisini seç ve **Sports** ile **Strategy** oyun alt kategorilerini gir. Sürümün App Privacy, yaş derecelendirmesi, fiyat ve ülke ayarlarını gerçek derlemeye göre tamamla. iPad desteği etkinse iPad ekran görüntülerini ayrıca hazırla.
3. Her yerelleştirmeye kendi 1290 × 2796 JPG setini 01–05 sırasıyla yükle. Önizlemede ilk üç görselin sırasını ve küçük ekranda başlık okunabilirliğini kontrol et. App Preview kullanacaksan 24 saniyelik kurguyu aşağıdaki planla cihazdan kaydet.
4. TestFlight’ta TR ve EN arayüzlerini, çevrimdışı açılışı ve kayıt devamlılığını kontrol et. Doğru derlemeyi seç, inceleme iletişim bilgilerini tamamla ve sürümü incelemeye gönder. Kesin kampanya tarihini mağaza sayfası canlı olduktan sonra kullan.

## 2. Google Play

1. Ana mağaza girişinde Türkçe ve English (United States) ekle. `GooglePlay_*.txt` dosyalarındaki başlık ve açıklamaları ilgili alanlara taşı. Kategori için **Oyun > Spor** seç. Strateji vurgusunu mevcutsa uygun mağaza etiketi ve metinle destekle.
2. Dikey 1080 × 1920 JPG setini ilgili dile 01–05 sırasında ekle. Yayın girişini tamamlamak için 512 × 512 resmi uygulama ikonunu kullan. İlave `GooglePlay_Feature_Graphic_1024x500.png` dosyasını iki dilde de kullanabilirsin.
3. AAB sürümünü yükle. Uygulama içeriği, Veri Güvenliği, gizlilik politikası, içerik derecelendirmesi ve reklam beyanlarını gerçek sürüme göre tamamla. Hesapta üretim erişimi veya kapalı test koşulu görünüyorsa konsoldaki koşulu tamamla.
4. Dahili testte gerçek Android cihazlarda metin, ekran akışı ve çevrimdışı oynanışı kontrol et. İncelemeye gönder ve yayın yönetimi durumunu takip et. Dikey dosyalar listeleme setidir. Play’in oyunlara yönelik belirli öneri alanlarını hedeflerken yatay oyun görüntülerini de hazırlayıp konsoldaki kapsamı kontrol et.

## 3. Ekran görüntüsü sırası

| Sıra | TR | EN-US | Arayüz odağı |
|---|---|---|---|
| 01 | Maç günü & taktik | Match day & tactics | Maç simülasyonu ve taktik karar alanı |
| 02 | Kadro & ilk 11 | Squad & starting XI | Diziliş ve sahaya çıkan oyuncular |
| 03 | Transfer & altyapı | Transfers & youth academy | Transfer pazarı, altyapı görünümü |
| 04 | Stadyum & tesisler | Stadium & facilities | Stadyum ve tesis yatırım ekranı |
| 05 | Lig & kupalar | League & cups | Lig takibi ve kupa görünümü |

## 4. 24 saniyelik App Preview kurgu planı

Yayın derlemesini iPhone’da iki dilde ayrı ayrı kaydet. Oyunun kendi ekranı, arayüz etkileşimi ve varsa oyun sesi kurgunun temelini oluşturur. İlk karede doğrudan maç içi görüntüyü kullan. Çıktıyı portre, H.264, 30 fps ve hedef cihaz yuvasının kabul ettiği çözünürlükte dışa aktar. 6,9 inç yuvası için **886 × 1920** kullan. Poster karesi için 00:02’de aksiyonun okunabildiği bir anı seç. Ses kapalıyken de her sahnenin anlaşılmasını sağla.

| Zaman | Cihaz kaydı | TR yazısı | EN-US yazısı |
|---|---|---|---|
| 00–04 | Maç simülasyonu ve taktik ekranına geçiş | Maç gününü yönet | Manage match day |
| 04–08 | İlk 11 ve diziliş seçimi | İlk 11’ini kur | Pick your starting XI |
| 08–13 | Transfer pazarı ve altyapı ekranı | Transfer yap, yetenek yetiştir | Sign players. Develop talent. |
| 13–18 | Stadyum ve tesis yatırım ekranı | Stadını ve tesislerini geliştir | Upgrade your stadium and facilities |
| 18–22 | Lig görünümü ve kupa ekranı | Lig ve kupa maçlarına çık | Compete in leagues and cups |
| 22–24 | Maç ya da kulüp arayüzü üzerinde kısa kapanış | Kulüp Efsanesi | Club Legend: Football Manager |

## 5. Apple Ads — arama sonuçları

| Reklam grubu | TR adayları | EN-US adayları |
|---|---|---|
| Marka · tam eşleme | kulüp efsanesi, kulup efsanesi | club legend, club legend football manager |
| Tür · tam eşleme | futbol menajeri, futbol menajerlik oyunu, futbol kulübü yönetimi, çevrimdışı futbol menajeri | soccer manager game, football club manager, offline soccer manager, soccer management game |
| Mekanik · tam eşleme | futbol taktik oyunu, kadro kurma oyunu, futbol transfer oyunu | soccer tactics game, squad builder game, soccer transfer game, stadium management game |
| Keşif | Türkçe mağaza metni ile Search Match | EN-US mağaza metni ile Search Match |

Kontrollü gruplarda Search Match’i kapat. Keşif grubunda ayrı bütçe kullan ve tam eşleme gruplarına aldığın terimleri keşifte tam negatif olarak ekle. Arama terimi raporunda ilişkili sorguları, maliyeti ve yüklemeleri incele. Faydalı sorgulara kendi teklifini ver.

**Negatif adaylar**

- TR geniş eşleme adayları · bahis, iddaa, casino, kumar, slot. Tam eşleme adayları · maç tahmini, canlı maç izle, maç sonuçları, bahis oranları, iddaa kuponu.
- EN-US geniş eşleme adayları · betting, sportsbook, casino, gambling, slots. Tam eşleme adayları · football odds, soccer predictions, live soccer stream, betting tips, soccer picks.

## 6. Google App Campaigns ve sosyal reklamlar

- Kurulum odaklı App Campaign’leri ülke ve dile göre kur. Android ve iOS uygulama bağlantılarını ayrı doğrula. Oyun ekranlarını öne çıkaran 15 saniyelik videoları kullan. Google Ads video varlığı için videoyu YouTube’a yükleyip bağlantısını ekle. Görsel varlık oranlarını konsolda doğrula ve kare, dikey ve yatay malzemelerin ilgili kırpımlarını önizle.
- App Campaign hedeflemesinde pozitif anahtar kelime listesi yerine aşağıdaki ifadeleri metin varlıkları ve mağaza mesajları için kullan. Hesap düzeyi negatifler, App Campaign’lerin uygun Arama ve Alışveriş envanterini de etkiler. Bahis listesini eklemeden önce listedeki terimlerin aynı hesaptaki diğer kampanyalara etkisini kontrol et. Diğer envanterde mevcut yerleşim ve içerik uygunluğu kontrollerini kullan.
- Reels ve Stories için 9:16 videoları ve görselleri, akış için 4:5 ve 1:1 görselleri, yatay yerleşimler için 16:9 dosyaları kullan. Yayın bağlantısı hazır olduğunda reklam platformunun düğmesini ilgili mağaza sayfasına bağla.
- İlk testte **Maç günü ve taktik** ile **Kulüp kurma ve tesis yatırımı** mesajlarını aynı ülke, hedef ve dönüşüm tanımıyla karşılaştır. İlk üç saniye izlenme oranı, mağaza ziyareti, yükleme oranı ve kurulum başına maliyeti dil ve kreatif bazında izle. Oyun içi ölçüm kurulmuşsa ilk maçın tamamlanma oranını takip et.

| Dil | Google kısa başlık adayları | Google / sosyal açıklama adayları |
|---|---|---|
| TR | Kulübünü Yönet · İlk 11’ini Kur · Taktiklerini Belirle · Stadını Geliştir · Çevrimdışı Futbol Menajeri | İlk 11’ini kur ve maç günü taktiğini belirle. / Transfer yap, genç yetenek yetiştir ve kulüp bütçeni yönet. / Stadına yatırım yap, lig ve kupa maçlarında kulübünü yönet. |
| EN-US | Run Your Soccer Club · Pick Your Starting XI · Set Your Match Tactics · Upgrade Your Stadium · Offline Soccer Management | Pick your lineup and set your tactics for match day. / Sign players, develop young talent, and manage your club budget. / Upgrade your stadium and compete in league and cup matches. |

## Resmî başvuru kaynakları

- [Apple ekran görüntüsü ölçüleri](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications)
- [Apple App Preview teknik özellikleri](https://developer.apple.com/help/app-store-connect/reference/app-information/app-preview-specifications)
- [Apple App Review Guidelines, 2.3](https://developer.apple.com/app-store/review/guidelines/)
- [Apple sürüm metadata alanları](https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information)
- [Apple Ads Search Match](https://ads.apple.com/app-store/help/campaigns/0006-understand-search-match)
- [Apple Ads negatif anahtar kelimeler](https://ads.apple.com/app-store/help/keywords/0060-use-negative-keywords)
- [Google Play görsel varlıkları](https://support.google.com/googleplay/android-developer/answer/9866151?hl=en)
- [Google Play mağaza girişi alanları](https://support.google.com/googleplay/android-developer/answer/9859152?hl=en)
- [Google App Campaigns](https://support.google.com/google-ads/answer/6247380?hl=en)
- [Google Ads hesap düzeyi negatif anahtar kelimeler](https://support.google.com/google-ads/answer/11396330?hl=en)
