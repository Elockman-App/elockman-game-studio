# AR-GE & Dış Kaynak Güvenlik Direktifi

> Bağlı ana belge: [OFIS_KURALLARI.md](../OFIS_KURALLARI.md) · Katalog: [ACIK_KAYNAK_KATALOGU.md](../AR-GE/ACIK_KAYNAK_KATALOGU.md)

## Ne Zaman Devreye Girer
- Stüdyo oyunlarında, `elockmangames.com` web sitesinde veya yerel araçlarda yeni bir açık kaynak kütüphane, CLI veya agent skill'i değerlendirileceğinde.

## Çıktı
- Sabit sürüm/commit, kaynak URL, lisans ve güvenlik taraması (betik, kanca, izin, ağ çağrısı) içeren kısa inceleme notu.

## Kabul Ölçütü
1. **Lisans Uygunluğu:** Yalnızca `MIT`, `Apache-2.0` veya `CC0 / Unlicense` uyumlu kaynaklar kabul edilir (`GPL` / `AGPL` doğrudan projeye dahil edilmez).
2. **Sabit Sürüm & Çalışma Anı Ağ Yasağı:** Çalışma anında uzak `main` dalından canlı talimat veya ikili dosya çeken yapıların ağ bağımlılığı kaldırılmadan/sabitlenmeden varsayılan akışa alınmaz.
3. **Kancasız & Proje Kapsamlı Başlangıç:** Otomatik `PostToolUse`/`Stop` kancaları etkinleştirilmez; yeni skill/araç yalnız proje kapsamında elle çağrılan denetim olarak başlatılır.
4. **Örtüşme ve Bağımlılık Kontrolü:** Mevcut onaylı skill'lerle örtüşen adaylar (`Hallmark`, `Unslop`, `frontend-design`, `UI UX Pro Max`, `Taste`) veya saf UI kütüphane/koleksiyonları (`Astryx`, `Hairline`, `awesome-design-md`) gereksiz bağımlılık olarak projeye eklenmez.

## Sınırlar
- İnceleme tamamlanmadan ve Erdem onayı alınmadan paket kurmaz, `npx` çalıştırmaz, kanca etkinleştirmez, global ayar/izin değiştirmez ve proje bağımlılığı eklemez.
