# Kelebek — Sınav Yönetim Sistemi

**v1.0.0 | 17 Aralık 2026**

Kelebek, ortaokul ve lise öğrencilerini kendi sınıflarından farklı salonlara dağıtarak karma sınav düzeni hazırlayan, tek kullanıcılı bir web uygulamasıdır. Ölçme ve değerlendirme birimlerinin sınav planlama, salon yönetimi ve kâğıt dağıtım işlemlerini tek çalışma alanında toplar.

## Özellikler

- **Okul ve öğrenci yönetimi:** Ortaokul ve lise tamamen ayrı havuzlar; Anadolu ve Fen lisesi gibi bağlı kurumlar ortak lise oturumunda yer alabilir. XLSX/CSV öğrenci aktarımı, sınıf ve şube eşleştirme, özel yerleşim ihtiyaçları.
- **Salon tasarımı:** 15 salona kadar, çift kişilik fiziksel sıralar; tahta, kapı, öğretmen masası, kapalı sıra, isteğe bağlı bina/blok ve kat. Her oturma yerinin ayrı sayısal koltuk numarası vardır.
- **Sınav oturumu:** Tekli veya çiftli oturma, karma veya aynı cinsiyet eşleştirmesi; sınıf seviyesi ve şube bazında ortak ya da ayrı sınav kâğıtları. Excel ile toplu oturum yükleme ve güncel şablon indirme.
- **Dağıtım:** Kısıtlı otomatik yerleşim, manuel taşıma ve sabitleme, kesin kuralların bağımsız doğrulaması, onayla gevşetilen seviye tercihleri, geçmiş koltuk tekrarını azaltma.
- **Raporlar:** Sınav yeri çizelgesi, salon yoklama listesi, yatay A4 salon planı, çoğaltma çizelgesi ve sınav evrakı etiketi. Yazdır/PDF olarak kaydet ve XLSX çıktıları.
- **Arşiv:** Her kaydedilen dağıtımın veri anlık görüntüsü, eğitim yılı geçişi ve JSON yedeği.
- **Demo:** Tamamen sentetik 48 ortaokul ve 96 lise öğrencisi, hazır salon ve oturumlar, örnek dağıtım ve raporlar.

## Çalıştırma (Windows 11)

ZIP arşivini açın. İçindeki `BASLAT.bat` dosyasını çift tıklayın (Python kurulu olmalıdır). Alternatif olarak klasörde PowerShell açıp:

```powershell
py -m http.server 8000 --bind 127.0.0.1
```

Chrome veya Edge'de **http://localhost:8000/** adresini açın. Sunucu penceresi açık kalmalıdır. Kapatmak için Ctrl+C.

HTML dosyasına doğrudan çift tıklamak ES modülleri nedeniyle desteklenmez. Her zaman aynı tarayıcı profili ve adresi kullanın.

## Demo ve vitrin

Genel bakış ekranındaki **Örnek verilerle dene** bağlantısı demo modunu yeni sekmede açar. Yayımlanan uygulamanın adresine `?demo=1` eklemek de aynı işi yapar.

Demo, gerçek IndexedDB kayıtlarına erişmez; tüm değişiklikler geçici bellekte kalır ve sayfa yenilenince sıfırlanır. Demo yedekleri normal uygulamaya geri yüklenemez. Demo modu sınıf listesi, salon planı ve çıktı örneklerini incelemek için uygundur; gerçek öğrenci bilgisi girmeyin.

## GitHub Pages ile yayınlama

1. GitHub Desktop'ta yeni bir repository oluşturun; örnek ad: `kelebek-sinav-yonetimi`.
2. ZIP içindeki **proje klasörünün içeriğini** depo köküne kopyalayın. `index.html`, diğer JS/CSS dosyaları ve `.nojekyll` depo kökünde olmalıdır. Gizli dosyaları da dahil edin.
3. Commit ve push yapın. Kaynak kodun dışında gerçek öğrenci dosyası veya yedek olmadığını kontrol edin.
4. GitHub deposunda **Settings → Pages → Build and deployment** altında **Deploy from a branch**, `main` ve `/(root)` seçin.
5. Pages adresi oluşunca açın ve kabul kontrol listesini tamamlayın.

Kişisel uygulama vitrininize normal uygulama adresi yerine **demo** bağlantısını koymanız önerilir:

```text
https://KULLANICI_ADI.github.io/kelebek-sinav-yonetimi/?demo=1
```

Yukarıdaki URL örnektir; kendi gerçek Pages adresinizle değiştirin. Yayın için npm kurulumu veya derleme gerekmez. `.github/workflows/test.yml` yalnızca otomatik regresyon testlerini çalıştırır; kendi başına yayın yapmaz. İstediğiniz lisansı belirleyene kadar projeye açık kaynak lisansı eklenmemiştir.

## Kullanım sırası

1. Aktif okul türünü ve okul adını seçin, eğitim yılını doğrulayın.
2. Excel aktarımında öğrenci dosyasını seçin. Numara, ad soyad, sınıf/şube zorunlu; cinsiyet aynı cinsiyet kuralı için gerekli. Bağlı okul + öğrenci numarası birlikte benzersizdir.
3. Salon tasarımcısında fiziksel sıraları, tahta ve kapıyı tanımlayın. 12 fiziksel sıra çiftli modda 24, tekli modda 12 yer sağlar. Tekli modda çift sayılı koltuklar kullanılmaz.
4. Oturum oluşturun ya da **Sınav oturumları → Excel ile toplu oturum aktarımı** bölümünden şablonu indirin. Genel şablon da pakette yer alır.
5. Oturumlar sayfasında her oturum kodu bir oturumu, Sınavlar sayfasında aynı oturum + grup kodu ortak kâğıdı temsil eder. Ayrı kâğıt için ayrı grup kodu kullanın. Şubeleri `A;B` gibi veya tümü için `*` yazın. Önizlemeyi doğrulayıp kaydedin.
6. Dağıtımı oluşturun, planı ve kural durumunu kontrol edip kaydedin. Başarısız yerleşim kaydedilemez. Seviye kuralı gevşetme onay gerektirir.
7. Raporlar ekranında oturumu, türü ve kapsamı seçin. PDF için açılan yazdırma penceresinde **PDF olarak kaydet** hedefini kullanın; Excel tüm oturumun tablo çıktılarını kapsar.
8. İş bitiminde JSON yedek alın. Yeni eğitim yılı için Sınav arşivi ekranından geçiş yapın.

## Önceki sürümden geçiş

v0.6.1 ile aynı veri şeması (7) ve IndexedDB adı (`kelebek-v1`) korunur. Bina/blok ve kat isteğe bağlıdır; eski salonlara yeni boş alanlar zorunlu olarak eklenmez. Yerleşim raporlarını değiştirecek salon veya oturum düzenlemelerinden sonra dağıtımı yeniden kaydedin. Arşivler önceki görüntüyü korur.

Önce eski uygulamadan JSON yedek alın. Aynı adres ve tarayıcı profiline yeni dosyaları kopyalayın; farklı adres veya GitHub Pages'e geçiyorsanız yeni uygulamada yedeği geri yükleyin. Eski yedekler (1–7) desteklenir; eski sürüme geri dönüşte yeni yedek kullanmayın. Birden çok sekmede aynı anda veri değiştirmeyin; yeni sürüm eş zamanlı veri değişikliği algıladığında eski sekmedeki kaydı reddeder.

## Veri güvenliği

- Oturum açma veya şifreleme yoktur. Kayıtlar yerel IndexedDB'de saklanır; uygulama öğrenci verisi gönderen bir ağ isteği yapmaz.
- Tarayıcı verileri silinirse veya farklı adres/profil açılırsa kayıtlar görünmeyebilir. Düzenli JSON yedeği alın ve kurumun güvenli depolamasında saklayın.
- **Gerçek öğrenci listesi, JSON yedek, sınav raporu veya kurum logosu kullanılarak üretilmiş belgeyi kamuya açık GitHub deposuna yüklemeyin.** `.gitignore` yardımcıdır; commit öncesi dosya listesini mutlaka kontrol edin.
- Aynı GitHub Pages alan adındaki diğer uygulamaların kodları aynı tarayıcı origin'ini paylaşabilir. Herkese açık demo için `?demo=1` kullanın. Gerçek okul kayıtları için yerel çalışma veya kuruma özel, güvenilir ve ayrı bir origin tercih edin. Bu ürün çok kullanıcılı, merkezi ya da yetkilendirmeli bir sistem değildir.

## Teknik yapı

Vanilla HTML, CSS ve JavaScript ES modülleri · IndexedDB · Web Worker · yerel XLSX okuyucu/yazıcı. Harici CDN, sunucu veritabanı veya npm çalışma zamanı bağımlılığı yoktur. Modern Chrome/Edge hedeflenmiştir.

Geliştirici testleri (Node.js 22 veya daha yeni):
```sh
npm test
```
Otomatik testler sentetik veri kullanır ve geçici raporlar `test-output/` klasörüne yazılır.

## Sürüm doğrulaması

v1.0.0 için motor, rapor, koltuk, şube, Excel oturum parser'ı, arşiv/yedek geçişi ve demo/konum regresyon testleri başarılı. 300 öğrenciye kadar test edildi. Daha önce paylaşılan listenin anonimleştirilmiş dağılımıyla 225 öğrenci ve 10 salon testinde kesin kural veya seviye ihlali bulunmadı.

Bu teslim ortamında Chromium çalıştırılabilir dosyası bulunmadığından gerçek HTTP tarayıcı akışı, IndexedDB ve Web Worker entegrasyonu, Excel dosya seçici ve yazdırma görünümü uçtan uca doğrulanamadı. Üretimde kullanmadan veya vitrinde yayınlamadan önce [KABUL_TESTLERI.md](KABUL_TESTLERI.md) adımlarını tamamlayın. PDF doğrudan indirilen bir dosya değil, tarayıcının yazdırma/PDF işleviyle oluşturulur. Algoritma her olası durumda optimum veya çözüm garantisi vermez.

Sürüm geçmişi: [CHANGELOG.md](CHANGELOG.md) · Teknik geçmiş: [PROJE_OZETI.md](PROJE_OZETI.md).
