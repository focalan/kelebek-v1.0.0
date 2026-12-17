# v1.0.0 – 17 Aralık 2026 | İlk kararlı sürüm paketi

- Modernleştirilmiş genel bakış ve gruplu gezinme, uygulama simgesi ve yardım ekranı.
- Ayrı geçici bellekli demo: 48 ortaokul ve 96 lise öğrencisi, hazır oturum ve raporlar. Gerçek IndexedDB açılmaz; demo yedeği normal moda yüklenemez.
- İsteğe bağlı bina/blok ve kat alanları; sınav yeri, yoklama, salon planı, çoğaltma, evrak etiketi ve Excel raporlarında görünür. Salon adları hâlâ okul türü içinde benzersizdir. Geometri ve öğrenci referansları aynı kalır.
- Çoklu sekmede eski kayıt ile güncel kayıt uyuşmuyorsa kayıt reddedilir. Aynı anda bir kayıt işlemi kabul edilir. Yerel veri açılamazsa gezinme devre dışı kalır.
- GitHub Pages için göreli yollar, .nojekyll, README, Windows başlatıcı, npm test ve GitHub Actions regresyon testi; kullanıcıya ait gerçek öğrenci verisi paketlenmedi.
- Veri şeması 7 ve IndexedDB adı aynı. Önce yedek önerilir. PDF yine yazdırma yoluyla oluşturulur; doğrudan PDF indirici kapsam dışı.
- Node.js 24 ile tüm regresyon testleri geçti. Anonimleştirilmiş gerçek liste yapısı: 225 öğrenci, 10 salon, 5 sınav kâğıdı türü, 0 kesin ve 0 seviye ihlali. Tarayıcı uçtan uca testleri (IndexedDB/worker/çıktı) ve canlı GitHub Pages yayını doğrulanmadı; kabul listesi eklendi.

---

# v0.6.1 – 16 Aralık 2026 | Toplu sınav oturumu aktarımı

Sınav oturumları ekranına Excel şablonu indirme, XLSX seçme, aktarım önizlemesi ve onayla toplu kayıt eklendi. Veri şeması (7) ve mevcut IndexedDB adı değişmedi.

- Aktif okul için indirilen şablonda **Oturumlar**, **Sınavlar**, Şube Referansı, Salon Referansı, Kılavuz ve iki örnek sayfa bulunur. Yalnız ilk iki isimli sayfa okunur. Paket içindeki genel şablonun referans sayfaları boştur; uygulamadan indirmek güncel adları getirir.
- Oturum kodu dosya içinde benzersizdir. Oturumlar sayfasında ad, tarih, saat, dakika, oturma, cinsiyet ve salonlar tanımlanır. Boş oturma/cinsiyet: Çiftli/Karma. Salonlar boş veya `*` ise aktif sırası olan tüm salonlar; aksi halde salon adları noktalı virgülle ayrılır.
- Sınavlar sayfasında her satır bir okul/seviye/şube seçimini temsil eder. Aynı oturum + grup kodu aynı seviye ve sınav adıyla ortak kâğıt oluşturur. Farklı grup kodları ayrı kâğıt oluşturur. Şubeler `*` veya `A;B` biçimindedir. Sadece seçilen şubelerin öğrencileri katılır; bireysel değişiklikler sonradan oturum düzenleyicisinde yapılır.
- Okul adları ve şubeler mevcut kayıtlarla eşleştirilir; ortaokul/lise birbirine karıştırılmaz. Aktif eğitim yılı kullanılır. Dağıtım kurallarının beşi varsayılan olarak açık; oturumdan düzenlenebilir. Dağıtım otomatik başlatılmaz.
- Metin tarih/saat ve Excel seri tarih/saat (1900 ve 1904 tarih sistemleri) desteklenir. Başlıklar korunmalıdır. Eski XLS değil XLSX kullanılmalıdır.
- Aynı eğitim yılı/tarih/saat/oturum adı ile mükerrer kayıt, eksik/geçersiz satır, bilinmeyen şube veya salon, çakışan grup ataması tespitinde hiçbir kayıt yapılmaz. Kapasite ve özel yerleşim ön kontrol sorunları onayla taslak olarak kaydedilebilir. Mevcut oturumlar, yerleşimler, arşivler değiştirilmez. Oturum kodları yalnız dosya içi bağlantı anahtarıdır; mevcut kayıt güncellemesi yapılmaz.
- Test: `node --experimental-default-type=module session-import-test.mjs` ve `engine-test.mjs` geçti. Chromium izole Excel okuyucu testinde genel şablon ve doldurulmuş test XLSX başarıyla açıldı. Tam arayüz/IndexedDB/GitHub Pages testi tarayıcı gezinme engeli nedeniyle doğrulanmadı.

---

# v0.6.0 – 16 Aralık 2026

- **Sınav arşivi:** her başarılı dağıtım kaydında öğrenci, salon, oturum, atamalar, okul adı ve logo bağımsız bir anlık görüntü olarak kaydedilir. Yeniden kaydetmek yeni arşiv sürümü oluşturur. Aktif kayıtlar değişse veya silinse de arşiv verileri kalır. Arşivden beş rapor ve Excel alınabilir. Arşiv yıl ve oturum/tarih/sınav adı ile aranabilir. İstatistiklerde her oturumun son sürümü sayılır; katılım benzersiz öğrenci değil öğrenci-oturum toplamıdır. Güncel dağıtımın arşiv kopyası silinemez; diğer sürümler onayla silinebilir.
- **Eski sürümden geçiş:** şema 7; IndexedDB adı aynı. v1–v6 yedekleri okunur. Yükseltme sırasında yalnız güncel ve doğrulanabilir dağıtımlar arşivlenir. Önceden değişmiş/geçersiz yerleşimlerin eski verileri güvenilir biçimde geri getirilemez. Arşivde bulunmayan aktif oturumlar ekranda belirtilir. Yeni yedeği eski sürüme geri yüklemeyin.
- **Eğitim yılı geçişi:** Sınav arşivi ekranından bir sonraki yıla geçilir; önce tüm uygulama yedeği indirilir ve ikinci onay alınır. Yalnız aktif okulun öğrencileri, oturumları ve güncel dağıtımları temizlenir. Salonlar isteğe bağlı korunur, logo ve arşivler kalır. Yeni öğrenci listesini Excel ile aktarın. Taslak/geçersiz oturumlar yalnız geçiş öncesi tam yedekte kalır. Otomatik sınıf yükseltme yoktur. Okul tanımlarında mevcut kayıtlar varken yıl doğrudan değiştirilemez.
- **Geçmiş koltuk tercihi:** aynı eğitim yılında önceki tarihli farklı oturumlardaki en son katılım, öğrenci kimliği ve salon/sıra/taraf kimlikleri üzerinden eşleştirilir. Aynı koltuğu yeniden kullanmaya 8 puanlık yumuşak maliyet verilir; kesin kurallar ve seviye kuralı önceliği korunur. Kopyalanan/değişen fiziksel kimlikler veya yeniden eklenen öğrenci kimlikleri eşleşmeyebilir. Tekrar olmaması garanti edilmez.
- **Yedekleme:** arşivler dahil tüm kayıtlar tek JSON; tarih-saatli dosya adı; geri yüklemede her okulun kayıt sayısı ve arşiv sayısı önizlemesi, mevcut verinin güvenlik yedeği ve ikinci onay. Arşivler aynı doğrulayıcılarla doğrulanır. Geri yükleme dosya sınırı 100 MB; tarayıcı kota ve bellek sınırları ayrıca geçerlidir. Arşivler öğrenci verisi içerir, şifreli değildir ve GitHub'a yüklenmemelidir.
- **Çıktı sınırı:** arşiv orijinal veri ve logo kopyasını korur, PDF dosyasının birebir kopyasını saklamaz; raporlar güncel şablonla yeniden üretilir. Merkezi yedek adedi, filtre ve renk seçenekleri yeniden seçilir. PDF hâlâ tarayıcı yazdırma üzerinden alınır.

Test: mevcut motor, rapor, şube, koltuk ve yeni arşiv/şema göçü testleri geçti. Chromium geçici bellekli ekran testi geçti; gerçek IndexedDB ve GitHub Pages doğrulanmadı.

---

# Changelog

## v0.5.2 – 2026-12-15
- Her oturma yeri için ayrı, salon içi benzersiz sayısal koltuk numarası.
- Salon tasarımcısı, dağıtım ekranı, sınav yeri ve yoklama çizelgeleri, plan ve XLSX güncellendi.
- Tekli modda çift numaralar kapalı; eski kayıtlar ve özel fiziksel sıra tercihleri korunur.
- Motor, rapor, şube ve koltuk numarası testleri geçti. Tarayıcı uçtan uca testi yapılmadı.

## v0.5.1 – 2026-12-15
- Sınav grubu: aynı seviyenin farklı okul/şubelerine ortak veya ayrı sınav kâğıdı atanabilir; grup kimliği kâğıt türünü belirler. Eksik veya birden fazla gruba atanmış şubeler denetlenir.
- Dağıtım önizlemesi, salon planı, raporlar, etiketler, Excel ve çoğaltma sayımları sınav grubu üzerinden çalışır.
- Sınav yeri ve salon yoklama çizelgelerinde referanslara benzer lacivert-mor tema, okul/şube başlığı, tarih ve saat aralığı, sıra kutuları, sınav işaretleri ve imza kutuları.
- Geniş çoğaltma matrisleri altı sınav türüne kadar sütun içeren bölümlere ayrılır; her bölüm ve genel toplam gösterilir.
- Eski oturumlar düzenlenene kadar seviye bazlı çalışır; düzenleme sırasında mevcut sınav adları şube gruplarına dönüştürülür. Kaydedilen değişiklikler yeni dağıtım gerektirebilir. Yedek veri şeması 6; eski yedekler okunur.
- Test: önceki motor ve rapor testleri, 225 sentetik öğrenci/7 grup/239 toplam kâğıt, yinelenen ve eksik şube testleri, Chromium HTML tema önizlemesi. Tam uygulama/IndexedDB/GitHub Pages testi tarayıcı erişim engeli nedeniyle yapılamadı.

## v0.5.0 – 2026-12-15
- Dört temel rapor ve salon evrak etiketi; güncel kayıtlı dağıtım denetimi, şube/salon filtresi, A4 yönü, yazdırma/PDF penceresi.
- Beş sekmeli XLSX dışa aktarımı, seviye+sınav bazlı sayılar ve merkezi yedek adedi, logo ve siyah-beyaz seçeneği.
- Veri şeması v5: okul logosu, v1–v4 yedeklerini okuma.
- Motor ve rapor testleri, beş PDF şablonu Chromium ile doğrulandı; tam uygulama tarayıcı akışı ve GitHub Pages henüz doğrulanmadı.

## v0.4.0 – 2026-12-15
- Kısıtlı dağıtım motoru, bağımsız kesin kural doğrulaması ve gevşetilebilir seviye kuralları için onay.
- Salon yerleşim önizlemesi, öğrenci taşıma/takas, yer sabitleme, yeniden dağıtma, ihlal ayrıntıları ve seviye/sınav özeti.
- Oturum bazlı dağıtım kaydı, değişen kaynak veriler için güncellik kontrolü, v4 JSON yedek uyumluluğu.
- Saf motor testleri; gerçek Excel dağılımı anonimleştirilerek 225 öğrenciyle doğrulandı. Tarayıcı uçtan uca testi engellendi.
- Resmi PDF/Excel raporları ve arşiv sonraki sürümlerde.

## v0.3.0 – 2026-12-15
- Oturum oluşturma, düzenleme, kopyalama ve silme; tarih/saat/süre, seviye bazlı sınav adları.
- Bağlı okul/seviye ve bireysel öğrenci seçimi, salon seçimi, oturum bazlı tekli/çiftli ve cinsiyet kuralı.
- Dağıtım tercihleri, özel oturma ve cinsiyet dahil kapasite ön kontrolü, eksik/silinmiş referans uyarıları.
- Veri şeması v3, eski yedekleri okuma, oturumları JSON yedeğine dahil etme.
- Yerleşim algoritması ve çıktı raporları henüz yok.

## v0.2.0 – 2026-12-15
- Gerçek Excel başlıkları için bağlı okul eşleştirmesi; okul ve öğrenci numarası birleşik benzersizlik kontrolü.
- Öğrenci listesi ve formunda bağlı okul; v0.1 yedek uyumluluğu.
- Görsel salon tasarımcısı, 12 sıralı şablon, boş ızgara, konumlandırma, tahta yönü, kapı/öğretmen masası, pozitif sayısal sıra numarası, aktiflik ve kapasite.
- Salon kopyalama/düzenleme/silme ve JSON yedeklerine salonların dahil edilmesi.
- Sınav oturumu, yerleşim algoritması ve raporlar henüz yapılmadı.

## v0.1.0 – 2026-12-15
- Ayrı ortaokul/lise veri kümeleri, okul adı ve eğitim yılı etiketi.
- Öğrenci ekleme, düzenleme, silme, arama ve seviye filtresi.
- XLSX/CSV içe aktarma, çalışma sayfası/başlık/sütun seçimi, önizleme ve hatalı satır raporu.
- Özel oturma tercihleri, yerel IndexedDB, JSON yedekleme/geri yükleme.
- Salon, sınav, dağıtım ve rapor modülleri henüz yok.
