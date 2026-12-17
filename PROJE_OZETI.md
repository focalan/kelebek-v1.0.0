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

# v0.5.2 ek notları

Her fiziksel sıranın iki oturma yeri ayrı numaralandırılır: 1–2, 3–4, … . Tekli modda çift numaralar kullanım dışı; diğer numaralar sabit. Şema değişmedi; mevcut atamalar korunur. Özel fiziksel sıra tercihi eski anlamıyla kalır. Salon tasarımı, dağıtım ekranı, yerleşim planı, yoklama ve sınav yeri çizelgeleri ile XLSX güncellendi. Motor ve rapor regresyon testleri ve yeni koltuk testleri geçti; tarayıcı uçtan uca doğrulaması yapılmadı.

# v0.5.1 ek notları

Kullanıcı geri bildirimi: Anadolu ve Fen liseleri genellikle ortak oturumda sınava girer; aynı seviyede ortak veya farklı kâğıtlar olabilir. Sınav tanımları okul + seviye + şubeye göre yapılmalıdır. İki referans görseline benzer çıktı teması istenir.

Gerçekleştirilen değişiklikler: `sessions.js` içinde `examGroups` (id, grade, name, branches) ve `examFor`; şube anahtarı JSON `[institution, grade, branch]`. Eski `exams` alanı uyumluluk için korunur. `report-data.js`, `reports.js`, `distribution-ui.js` artık sınav kimliği üzerinden sayım/gösterim yapar; dağıtım motorunun seviye kuralları değişmedi. Temalar HTML/CSS, logo kullanıcıdan, bina/kat henüz yok. Yedek şeması 6; veritabanı adı değişmedi. v0.6 arşiv modülü henüz uygulanmadı.

Test: eski motor/rapor testleri geçti; şube testinde 225 sentetik öğrenci, 7 grup, 14 yedek, 239 kâğıt. İki yeni tema Chromium HTML önizlemesinde incelendi. Tam uygulama/IndexedDB/yayın testi erişim engeli nedeniyle doğrulanamadı.

---

# Proje özeti

## Kesinleşen kapsam
- Ortaokul (5–8) ve lise (9–12) ayrı binalar ve bağımsız dağıtım. Okul başına yaklaşık 250–300 öğrenci, en çok 15 salon hedefi, 24 kişilik sınıflar.
- Fiziksel sıralar çift kişilik; tekli/çiftli oturma oturum düzeyinde. Sıra numarası sayısal. Çiftli oturmada cinsiyet kısıtlaması seçilebilir. Tek başına oturması gereken öğrenci için diğer koltuk bloke edilmeli.
- Kendi dersliğinde olmaması tercih; aynı seviye yan yana, önlü arkalı ve koridor karşısında olmaması gevşetilebilir. Her sınav için yeniden dağıtım. Özel yerleşim gerekli; öğrenci çiftlerini ayırma kuralı gerekmiyor.
- Tek kullanıcı, giriş yok. Salon düzenleri yıllık tanımlanmalı.

## Raporlar (v0.5 kapsamında kodlandı)
1. Şube bazlı sınav yeri çizelgesi: numara, ad soyad, salon, benzersiz sayısal koltuk.
2. Salon yoklama listesi: sıra, sınıf, no, ad soyad, sınav, imza ve sınav bazlı sayılar.
3. A4 yatay salon planı: gerçek geometri, tahta, çift sıra ayracı, sıra numarası, öğrenci adı/no/sınav, seviye ve sınav özeti.
4. Çoğaltma çizelgesi: salon × sınav, toplam, yedek ve dağıtım miktarları.

## Yol haritası
- v0.1 okul/öğrenci yönetimi, aktarım, özel yerleşim verileri, yedekleme.
- v0.2 (uygulandı) salon tasarımcısı: sıra koordinatları, tahta, kapı, koridor, sıra numaraları.
- v0.3 (uygulandı) sınav ve oturumlar, katılım ve kapasite ön kontrolü.
- v0.4 (kodlandı, motor testleri başarılı) kısıtlı dağıtım, manuel yer değişimi, ihlal raporu, sabitleme ve kaydetme.
- v0.5 (kodlandı, rapor verisi ve PDF şablonları test edildi) dört rapor, evrak etiketi, tarayıcı PDF/yazdırma ve XLSX dışa aktarma.
- v0.6 geçmiş oturum ve eğitim yılı arşivi; v1.0 gerçek veri testleri.

## Mimari kararlar
İlk prototip için bağımlılıksız HTML/CSS/JavaScript ES modülleri ve IndexedDB seçildi; GitHub Pages ile derlemesiz dağıtılabilir. Önceki önerideki React/TypeScript henüz kullanılmadı. Gerektikçe modüler yapıya taşınabilir. Gerçek Excel yapısı: Okul, Sınıf, Öğrenci No, Cinsiyet, Ad, Soyad. 225 kayıt, 2 bağlı lise, 12 şube; okul+numara anahtarı ile tüm kayıtlar aktarılır. Okul türü başına ayrı salon ve öğrenci havuzu, öğrenci düzeyinde bağlı okul adı korunur. Anadolu/Fen Lisesi için ortak/ayrı oturum seçimi v0.3 kapsamında eklendi; çok kampüs yönetimi kapsam dışı. Gerçek veri kaynak arşivine konulmaz.

## v0.3 uygulama notu
Oturumlar aktif okul türüne ayrılır. Kurum/seviye ve bireysel katılım, seçili salonlar, tarih/saat/süre, seviye bazlı sınav adı, oturma biçimi, cinsiyet ve dağıtım tercihleri kaydedilir. Ön kontrol kesin çözüm garantisi değildir. Öğrenci/salon referansları güncel kayıtlara bağlıdır, arşiv görüntüsü henüz yoktur. Veri şeması v3; v1/v2 yedek uyumluluğu korunur.

## v0.4 uygulama notu
Bağımsız doğrulayıcı ile kesin kurallar, kısıtlı rastgele atama ve yer değiştirme ile yumuşak kurallar hedeflenir. Seviye ihlalleri açık onay ister. Özel yakınlık, ızgara üzerinden ilk iki aktif sıra derinliği ve kapıya en yakın üçte birlik sıra grubu ile tanımlandı. Fiziksel sıra kimliği içeride saklanır; raporlarda benzersiz sayısal koltuk numarası kullanılır. Dağıtım oturum düzeyinde kaydedilir; kaynak değişikliği durumunda güncel sayılmaz. Veri şeması v4, v1–v3 yedekleri okunur. Önceki sınavla yer tekrarını azaltma, ayrıntılı kurum-salon eşleştirmesi ve kalıcı geçmiş görüntüsü henüz yok. Algoritma kesin optimizasyon garantisi vermez. Motor testleri başarılı; tarayıcı uçtan uca testine yerel erişim kısıtı engel oldu.

## v0.5 uygulama notu
Raporlar yalnızca güncel ve doğrulanmış kayıtlı dağıtımdan üretilir; A4 yönleri rapor bazında belirlenir. PDF tarayıcı yazdırma arayüzünden kaydedilir; doğrudan PDF indirici yoktur. Tablo raporları bağımlılıksız XLSX oluşturucu ile tek çalışma kitabına aktarılır. Logo okul bazında saklanır; veri şeması v5, önceki v1–v4 yedekleri desteklenir. Sınav başına merkezi yedek, renk seçimi, salon/şube filtreleme, sınav evrakı etiketi eklendi. Sentetik veri ile toplam ve PDF şablon doğrulaması yapıldı; tam tarayıcı uygulama akışı ve GitHub Pages testi ortam kısıtı nedeniyle açık. Arşiv görüntüsü ve eğitim yılı geçişi v0.6 kapsamındadır.
