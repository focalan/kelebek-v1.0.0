# v1.0.0 — İlk kullanım / yayın kabul kontrolü

Önce **demo** ile ve ardından ayrı bir test tarayıcı profilinde deneyin. Gerçek sınavdan önce mevcut uygulamanızın JSON yedeğini alın. Aşağıdaki tarayıcı kontrolleri teslim ortamında tamamlanmamıştır.

- [ ] Windows'ta BASLAT.bat ile açılır; üstte v1.0.0 görünür.
- [ ] Demo bağlantısında örnek lise için 96, ortaokul için 48 öğrenci gösterilir; gerçek sekme değişmez. Demoda bir kaydı değiştirip yenileyince ilk haline döner.
- [ ] Normal modda okul adı ve öğrenciler eklenir; sayfa yenilendiğinde korunur. Ortaokul/lise verileri karışmaz. Gerçek listeyi yalnız kurumun güvenilir ortamında kullanın.
- [ ] Örnek öğrenci CSV ve gerçek olmayan XLSX içe aktarımı; hatalı/mükerrer satırlar kontrol edilir.
- [ ] Salon eklenir; bina/kat girilir, 12 sıra ve 24 koltuk gösterilir, kaydedilip tekrar açılır. Bina/kat raporlarda görünür.
- [ ] Sınav oturumları ekranından güncel Excel şablonu indirilir ve iki örnek oturum aktarılır. Aynı dosya tekrar yüklendiğinde mükerrer aktarım reddedilir.
- [ ] Aynı seviyenin farklı şubelerine ortak ve ayrı sınav grupları atanır; sınav isimleri doğru görünür.
- [ ] Tekli, çiftli karma ve çiftli aynı cinsiyet oturumları ayrı ayrı dağıtılır. Özel tek oturan öğrencinin komşu koltuğu boş kalır. Yetersiz kapasite durumunda kayıt engellenir.
- [ ] Plan üzerinden taşıma ve sabitleme denenir, dağıtım kaydedilir ve yeniden açılır. Kaynak öğrenci veya salon değişikliğinden sonra güncel olmayan çıktı engellenir.
- [ ] Sınav yeri, salon yoklama, yerleşim planı, çoğaltma ve etiket önizlemeleri açılır; A4 PDF yazdırma yönleri, sayfa taşmaları, uzun adlar ve toplamlar kontrol edilir.
- [ ] XLSX çıktısı Excel'de açılır; toplam öğrenci, salon toplamları ve yedek kâğıt toplamı eşleşir.
- [ ] Arşive kaydedilen çıktı, aktif öğrenci/salon değişikliklerinden sonra da açılır. JSON yedek indir ve test profilinde geri yükle; eski v0.6.1 yedeğini de doğrula.
- [ ] Aynı normal uygulamayı iki sekmede açıp iki farklı değişiklik yap. İlk kayıttan sonra eski sekmenin değişikliği reddedilir; yenileyince güncel veri görünür.
- [ ] Eğitim yılı geçişi test verisiyle denenir: eski arşiv kalır, yeni yıl ve salon koruma seçeneği doğru çalışır.
- [ ] GitHub Pages üzerinden doğrudan uygulama ve `?demo=1` adresi açılır; kaynak dosyalar, Excel şablonu, Web Worker dağıtımı, raporlar ve demo tekrar kontrol edilir.
- [ ] GitHub deposunda gerçek öğrenci verisi, okul yedeği ve gerçek rapor bulunmadığı doğrulanır.

## Tamamlanan otomatik kontroller (17.12.2026)
- npm test — 7 test dosyası, başarılı (Node.js 24).
- 300 öğrenci, aynı cinsiyet ve özel yerleşim: kesin ve seviye ihlali yok.
- 225 öğrenci, karma; 150 öğrenci, tekli: ihlal yok.
- Gevşetme, yetersiz kapasite, tamper, sabitleme senaryoları: başarılı.
- Ortak/farklı sınav kâğıdı, tarih/saat ve 1904 Excel tarih sistemleri, hatalı/yinelenen satırlar: başarılı.
- 225 gerçek liste yapısının anonim karşılığı, 10 salon, 5 sınav grubu, 235 kâğıt (grup başına 2 yedek): 0 kesin kural, 0 seviye ihlali.
- Raporda koltuk numaraları, tüm türler, XLSX toplamları, bina/kat, önceki veri sürümü, arşiv ve demo yedek dönüşümü: başarılı.
- Tarayıcı uçtan uca testleri ve canlı GitHub Pages yayını: yapılmadı.
