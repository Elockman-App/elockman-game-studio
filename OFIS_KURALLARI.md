# Elockman Game Studio — Ofis Kuralları ve Çalışma Standardı

Bu belge, **Elockman Game Studio** çalışma alanındaki tüm yerel inceleme, geliştirme, test ve dokümantasyon işleri için **tek giriş noktasıdır**. Amaç; kısa bir görev verildiğinde ek bir sohbete, harici bir asistana veya günlük yönlendirmeye ihtiyaç duymadan işi doğru sırayla yürütmek ve kanıtla tamamlamaktır.

---

## 1. Tek Çalışma Akışı (5 Adım)

Her görevde şu sıra izlenir:

1. **Hedef ve Sınırı Çıkar:** İstenen çıktıyı, dokunulacak dosyaları ve yasaklı alanları (`yayın`, `paket yükleme`, `harcama`, `sır/anahtar`) işin başında netleştir.
2. **En İlgili Skill ve Proje Kaynağını Oku:** Tahmin etmek yerine göreve en uygun skill'i ve doğrudan ilgili proje dosyalarını/testlerini oku.
3. **Küçük, Geri Alınabilir Değişiklik Yap:** Değişiklikleri dar tut; kapsam dışı dosya, kütüphane veya otomasyon ekleme.
4. **Test Et:** Değişikliğe uygun yerel testi, doğrulama betiğini veya kontrolü çalıştır ve ham çıktıyı gör.
5. **Kanıtla Bitir:** Doğrudan gözlenen dosya yolları, sembol adları ve test sonuçlarıyla sonucu bildir; doğrulanmayan alan için `Doğrulanmadı` veya `Son doğrulanan` ifadesini kullan.

### Engel ve Karar Kuralı
- İlerlemeyi kesen bir sorun çıktığında **tek seferde tek engel** bildir.
- Karar gerekiyorsa **tek net karar sorusu** sor.
- Stüdyodaki tek karar sahibi **Erdem**'dir. Belgelerde ve skill'lerde harici asistan, danışman veya ayrı bir onay aracı rolü tanımlanmaz.

---

## 2. Yetki ve Onay Sınırı

- **Özerk Alan (Açık Onay Gerektirmez):** Görev kapsamındaki yerel inceleme, kod ve belge okuma, küçük ve geri alınabilir yerel geliştirme, yerel derleme ve yerel test/doğrulama.
- **Açık Erdem Onayı Gerektiren İşler:**
  - Mağazaya inceleme gönderimi veya canlı yayın (`Google Play`, `App Store Connect`)
  - Mağaza paketi veya mağaza görseli yükleme (`.aab`, `.ipa`, ekran görüntüsü/meta veri gönderimi)
  - Testçi iletişimi, toplu e-posta veya Google Grubu üyelik/ayar değişikliği
  - Ücretli işlem, abonelik veya reklam/kredi harcaması
  - Sır, parola, keystore, API anahtarı veya dağıtım sertifikası işlemi
  - Yıkıcı işlemler (dosya/veri silme, geçmiş veya kayıt sıfırlama)
- Mevcut iş akışlarında ve otomasyonlarda tanınmış ayrı yetkiler bu belgeyle **genişletilmez ve iptal edilmez**.

---

## 3. Skill Kullanım Standardı ve Envanteri

Her görevde:
- Skill kullanıldıysa **skill adı** ve **1 somut uygulama** açıkça yazılır.
- Mevcut skill'lerden hiçbiri göreve uygun değilse **neden uygun olmadığı** kısaca belirtilir.

### Korunan 8 Stüdyo Skill'i
| Skill | Kapsam |
| :--- | :--- |
| `gamedev-studio-production` | GDD, ekonomi/denge doğrulaması, sürüm öncesi hazırlık |
| `gamedev-game-feel-and-ux` | Oyun hissi (juice), kamera, mobil HUD, güvenli alan, dokunmatik UX |
| `gamedev-web-and-mobile-engines` | Three.js, HTML5 Canvas, Vite, Capacitor mobil 60 FPS optimizasyonu |
| `gamedev-godot-4` | Godot 4 / GDScript 2.0 statik tip, sahne ve dışa aktarım denetimi |
| `gamedev-audio-and-zzfx` | Web Audio API miksaj, sidechain ducking, prosedürel SFX/WAV |
| `elockman-play-release` | Android AAB paketleme, SDK 24/36, yerel imzalama, Play kapalı test akışı *(Not: `Garaj Efsanesi` kapsam boşluğu tespit edildi; ayrıca güncellenebilir)* |
| `elockman-appstore-compliance` | App Store inceleme uyumu, `PrivacyInfo.xcprivacy`, iOS 15+, yerel ön kontrol |
| `elockman-viral-video-studio` | Remotion + FFmpeg 9:16 kısa video üretim hattı *(Not: doğal Türkçe anlatım ve ayrı ses katmanları iyileştirmesi ihtiyacı tespit edildi; Flow zorunlu değil, ek harcama yok)* |

### Web Tasarım Adayları Politikası (Yalnızca Stüdyo Web Yüzeyi)
- **`Impeccable` (`pbakaus/impeccable`, Apache-2.0):** Yalnızca `elockmangames.com` tasarım eleştirisi içindir; **oyun HUD ve oyun içi arayüz skill'lerinin yerine geçmez**. İndirme betiği ve otomatik kanca içerdiği için yalnız sabit sürüm incelenerek, kancasız ve proje kapsamlı elle çağrılan referans olarak değerlendirilir.
- **`Vercel Web Design Guidelines` (`vercel-labs/agent-skills`, MIT):** Yalnızca erişilebilirlik ve web arayüzü denetimi içindir (tüm depo paketi alınmaz). Çalışma anında ana daldan kural çeken dinamik bağlantılar kullanılmaz; incelenmiş sabit sürümde yerel salt okunur referans esas alınır.
- Dış kütüphane veya skill eklemeden önce sürüm/commit, lisans, betik, kanca, izin ve ağ çağrısı kontrolü zorunludur (bkz. [EKIP/ARGE_DIREKTIFI.md](EKIP/ARGE_DIREKTIFI.md)).

### Araç Seçimi (Yerel Varsayılan + Gerektiğinde Google Colab)
- **Varsayılan Yerel:** Tüm geliştirme, derleme, imza, mağaza işlemleri ve cihaz/emülatör QA testleri **yerelde** yürütülür.
- **Google Colab İstisnası:** Toplu görsel/video/ses QA veya sentetik oyun dengesi simülasyonunda yerel işlem yavaş kalırsa Colab kullanılabilir (**CPU önce**; **GPU sadece gerekirse** ve mevcut paket kotasında). Ücretli işlem, kişisel veri/özel kod/anahtar yükleme ve geniş Drive izni yasaktır. Ayrıntı: [elockman_master_plan_2026.md](file:///C:/Users/erdem/.gemini/antigravity/brain/5c7dd601-b480-4819-b18c-2e4f3f91e1e5/elockman_master_plan_2026.md) (*Google Colab — gerektiğinde*).

---

## 4. Kanıt, Raporlama ve Belgeler

- **Sahte Beyan Yasağı:** Sahte ekip imzası, hayali durum özeti veya fiilen çalıştırılmamış test sonucu yazılamaz.
- **Rapor Şablonu:** Kayıt gereken işlerde [RAPORLAR/SABLONLAR/RAPOR_SABLONU.md](RAPORLAR/SABLONLAR/RAPOR_SABLONU.md) şablonu kullanılır. Sırf rapor üretmek için yeni bir otomasyon kurulmaz.
- **İlgili Belgeler:**
  - Portföy ve doğrulama durumu: [DASHBOARD.md](DASHBOARD.md)
  - Rol tanımları: [GENEL_MUDUR.md](EKIP/GENEL_MUDUR.md), [TEKNIK_LIDER.md](EKIP/TEKNIK_LIDER.md), [OYUN_TASARIMCISI.md](EKIP/OYUN_TASARIMCISI.md), [QA_SEFI.md](EKIP/QA_SEFI.md), [SANAT_YONETMENI.md](EKIP/SANAT_YONETMENI.md), [ARGE_DIREKTIFI.md](EKIP/ARGE_DIREKTIFI.md)
  - Rapor şablonu: [RAPOR_SABLONU.md](RAPORLAR/SABLONLAR/RAPOR_SABLONU.md)
