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

# v0.6.0 – Sınav arşivi ve eğitim yılı yönetimi (16 Aralık 2026)

- **Sınav arşivi:** her başarılı dağıtım kaydında öğrenci, salon, oturum, atamalar, okul adı ve logo bağımsız bir anlık görüntü olarak kaydedilir. Yeniden kaydetmek yeni arşiv sürümü oluşturur. Aktif kayıtlar değişse veya silinse de arşiv verileri kalır. Arşivden beş rapor ve Excel alınabilir. Arşiv yıl ve oturum/tarih/sınav adı ile aranabilir. İstatistiklerde her oturumun son sürümü sayılır; katılım benzersiz öğrenci değil öğrenci-oturum toplamıdır. Güncel dağıtımın arşiv kopyası silinemez; diğer sürümler onayla silinebilir.
- **Eski sürümden geçiş:** şema 7; IndexedDB adı aynı. v1–v6 yedekleri okunur. Yükseltme sırasında yalnız güncel ve doğrulanabilir dağıtımlar arşivlenir. Önceden değişmiş/geçersiz yerleşimlerin eski verileri güvenilir biçimde geri getirilemez. Arşivde bulunmayan aktif oturumlar ekranda belirtilir. Yeni yedeği eski sürüme geri yüklemeyin.
- **Eğitim yılı geçişi:** Sınav arşivi ekranından bir sonraki yıla geçilir; önce tüm uygulama yedeği indirilir ve ikinci onay alınır. Yalnız aktif okulun öğrencileri, oturumları ve güncel dağıtımları temizlenir. Salonlar isteğe bağlı korunur, logo ve arşivler kalır. Yeni öğrenci listesini Excel ile aktarın. Taslak/geçersiz oturumlar yalnız geçiş öncesi tam yedekte kalır. Otomatik sınıf yükseltme yoktur. Okul tanımlarında mevcut kayıtlar varken yıl doğrudan değiştirilemez.
- **Geçmiş koltuk tercihi:** aynı eğitim yılında önceki tarihli farklı oturumlardaki en son katılım, öğrenci kimliği ve salon/sıra/taraf kimlikleri üzerinden eşleştirilir. Aynı koltuğu yeniden kullanmaya 8 puanlık yumuşak maliyet verilir; kesin kurallar ve seviye kuralı önceliği korunur. Kopyalanan/değişen fiziksel kimlikler veya yeniden eklenen öğrenci kimlikleri eşleşmeyebilir. Tekrar olmaması garanti edilmez.
- **Yedekleme:** arşivler dahil tüm kayıtlar tek JSON; tarih-saatli dosya adı; geri yüklemede her okulun kayıt sayısı ve arşiv sayısı önizlemesi, mevcut verinin güvenlik yedeği ve ikinci onay. Arşivler aynı doğrulayıcılarla doğrulanır. Geri yükleme dosya sınırı 100 MB; tarayıcı kota ve bellek sınırları ayrıca geçerlidir. Arşivler öğrenci verisi içerir, şifreli değildir ve GitHub'a yüklenmemelidir.
- **Çıktı sınırı:** arşiv orijinal veri ve logo kopyasını korur, PDF dosyasının birebir kopyasını saklamaz; raporlar güncel şablonla yeniden üretilir. Merkezi yedek adedi, filtre ve renk seçenekleri yeniden seçilir. PDF hâlâ tarayıcı yazdırma üzerinden alınır.

### Test (Node.js 22)

```sh
node --experimental-default-type=module engine-test.mjs
node --experimental-default-type=module report-test.mjs test-output
node --experimental-default-type=module branch-test.mjs test-output/fixture.json
node --experimental-default-type=module seat-test.mjs
node --experimental-default-type=module archive-test.mjs test-output/fixture.json
```

Tüm JS sözdizimi ve yukarıdaki testler geçti. 225 sentetik öğrenci/10 salon örneğinde önceki koltuğa tekrar atanan öğrenci 0; bu genel garanti değildir. Arşiv kopyalarının öğrenci/salon/okul değişiklikleri, yıl geçişi, şema 6→7 göçü, JSON geri yükleme, hasarlı arşiv reddi ve okul ayrımı test edildi. Chromium ekran testi, modüller test için birleştirilerek geçici bellekle yapıldı: arama, rapor seçimi, Excel indirme, güvenlik yedeği indirme, yıl geçişi ve eski raporların tekrar açılması başarılı. Normal HTTP navigasyonu ortamda engellendiğinden gerçek IndexedDB kalıcılığı, Web Worker'ın gerçek HTTP bağlantısı ve GitHub Pages yayını uçtan uca doğrulanmadı. Gerçek öğrenci verisi pakette yoktur.

---

# v0.5.2 – Koltuk numaralandırması

Her salonda fiziksel sıra n için iki koltuk 2n−1 ve 2n olarak gösterilir. 12 sıra için 1–24. Tekli oturumda yalnızca tek numaralı koltuklar kullanılır; çift numaralar kapalıdır. Kapalı veya eksik fiziksel sıraların numaraları yeniden kullanılmadıkça diğer koltuklar kaymaz. Salon tasarımında fiziksel sıra numarası düzenlenebilir; otomatik numaralandırma koltukları da değiştirir. Özel yerleşimde mevcut fiziksel sıra tercihi korunur. Veri şeması ve kayıtlı dağıtım referansları değişmedi; eski dağıtımlar yeni numaralarla açılır. Önceden alınmış çıktıları yeniden oluşturun.

Test: `node seat-test.mjs`, `node engine-test.mjs`, `node report-test.mjs`, `node branch-test.mjs`. Tarayıcı uçtan uca testi yapılmadı.

# v0.5.1 güncellemesi – Şube bazlı sınavlar ve yeni rapor teması

Önce yedek alın, ZIP içeriğini aynı proje klasöründe güncelleyin. Aynı tarayıcı ve adresi kullanın. Yedek şeması 6'dır; eski yedekler bu sürümde açılır ancak yeni yedeği v0.5 veya daha eski sürüme yüklemeyin.

**Sınav oturumları → Yeni oturum → Sınavlar ve şubeler**: Seviye seçin, `+ Sınav grubu` ile bir kâğıt türü oluşturun, adını girin, o sınava girecek okul ve şubeleri işaretleyin. Ortak sınav için Anadolu ve Fen şubelerini tek gruba; farklı kâğıtlar için ayrı gruplara ekleyin. Bir şube bir oturumda yalnızca bir gruba atanabilir. Katılım listesi ayrıca belirlenir; gruplar otomatik öğrenci seçmez. Katılımcıların tümünün sınav grubu bulunmalıdır. Bir seviyede birden fazla grup varsa raporlar G1, G2 gibi ayırt edici kodlar ekler. Kâğıtların kolay tanınması için farklı sınavlara açıklayıcı adlar verin.

Önceki seviye bazlı oturumlar açılabilir; düzenlendiğinde mevcut adlar o seviyenin şubelerine grup olarak atanır. Kaydedilen bir oturum değişikliğinden sonra dağıtımı yeniden oluşturun. Mevcut dağıtımın imzası değişmişse rapor oluşturulmaz.

Yeni tema, uygulamadan yüklenen kurum logosunu kullanır. Referanstaki bina ve kat bilgileri veri modelinde olmadığından gösterilmez. Koltuk numarası sayısaldır; sol/sağ raporlarda gösterilmez. PDF için tarayıcı yazdırma özelliği kullanılır. Uzun adlar ve yoğun salonlarda yazdırma önizlemesini kontrol edin.

Test komutları (Node.js 22):

```sh
node --experimental-default-type=module engine-test.mjs
node --experimental-default-type=module report-test.mjs ./test-output
node --experimental-default-type=module branch-test.mjs ./test-output/fixture.json
```

Testler sentetik veriler kullanır. Chromium ile iki yeni temanın HTML görünümü doğrulandı; tam uygulama, IndexedDB ve GitHub Pages erişim testi ortam kısıtı nedeniyle tamamlanamadı.

---

# Kelebek – Sınav Yönetim Sistemi v0.5

Ortaokul ve lise için ayrı, tarayıcıda çalışan, tek kullanıcılı sınav yönetimi projesi. v0.5 okul ve öğrenci yönetimi, XLSX/CSV aktarımı, özel yerleşim ihtiyaçları, yedekleme, görsel salon tasarımı ve sınav oturumlarını, otomatik dağıtım ve görsel yerleşim kontrolünü içerir. Dört temel raporu ve sınav evrakı etiketlerini yazdırılabilir A4 biçiminde üretir; tablo raporları XLSX olarak indirilebilir.

## Windows 11 ile yerel çalıştırma

ZIP'i çıkarın. Klasör içinde PowerShell açın:

```powershell
py -m http.server 8000
```

Edge veya Chrome'da `http://localhost:8000` adresini açın. Sunucuyu kapatmak için Ctrl+C. Her zaman aynı adresi kullanın: IndexedDB verileri adres ve tarayıcı profiline bağlıdır. Doğrudan index.html çift tıklamak ES modülleri nedeniyle desteklenmez.

## GitHub Pages

GitHub Desktop ile yeni bir depo oluşturun (örn. `kelebek-sinav-yonetimi`). Bu klasörün içindekileri depo köküne kopyalayın; commit ve push yapın. GitHub'da Settings > Pages > Build and deployment > Deploy from a branch, main ve /(root) seçin. Depoya gerçek öğrenci listesi veya JSON yedek yüklemeyin. Uygulama herhangi bir dış ağ kaynağı ya da CDN kullanmaz. Yerel ve yayımlanan site kayıtları birbirinden ayrıdır; yedekle aktarılabilir.

## Excel aktarımı

- .xlsx (şifresiz, standart çalışma kitabı) ve CSV desteklenir; .xls desteklenmez.
- Sayfayı, başlık satırını, sütunları seçin; önizleme sonrası ekleyin.
- Numara, ad soyad, sınıf/şube zorunlu; cinsiyet isteğe bağlı. Cinsiyet K/E, Kız/Erkek gibi değerleri kabul eder. Sayısal cinsiyet kodları desteklenmez.
- 5-A veya 5/A gibi birleşik sınıf ya da ayrı seviye/şube. Ad ve soyad ayrı olabilir.
- Bağlı okul adı + öğrenci numarası birlikte benzersiz olmalıdır (okul adı boşsa boş okul adı üzerinden kontrol edilir). Anadolu ve Fen Lisesi gibi kurumlar lise kategorisinde ayrı bağlı okul adlarıyla tutulur. Yinelenen ve yanlış okul seviyesindeki kayıtlar atlanır ve listelenir. Mevcut kaydı değiştirmez.
- Başında sıfır olan numaraları Excel'de metin saklayın. Özel sayı biçimleri/formüller tam olarak yorumlanmaz; formülün kayıtlı değeri varsa okunur.
- XLSX okuyucu bağımlılıksız ve sınırlı kapsamlıdır; şifreli, olağandışı biçimli, çok büyük veya eski dosyalar için destek garantisi yoktur.

## Veri güvenliği

IndexedDB'de yerel saklama; giriş veya şifreleme yoktur. Ortak bilgisayarda aynı tarayıcı profiline erişen kişiler kayıtları görebilir. Tarayıcı verileri silinirse kayıtlar kaybolabilir. Düzenli JSON yedek alın, güvenli kurum ortamında saklayın. Eğitim yılı değişikliği otomatik arşivleme yapmaz. Özel yerleşim ihtiyaçlarını kaydedin, sağlık teşhisi girmeyin.

## Salon tasarımcısı
- Okul türü başına 15 salon; sıfırdan veya 12 çift kişilik sıralı şablondan oluşturun.
- Salon adı, 2–12 satır/sütun, tahtanın dört kenardan biri, kapı ve öğretmen masası; boş hücreler koridor olarak bırakılır.
- Sırayı sürükleyin veya seçip Taşı düğmesine basarak boş hücreye tıklayın. Sıra numarasını elle değiştirin ya da otomatik numaralandırın. Bir salon içinde numaralar pozitif ve benzersizdir.
- Kullanım dışı bırakılan sıranın her iki koltuğu kapasiteden düşer. Tekli/çiftli kapasite teoriktir; öğrenciye özel tek oturma ve cinsiyet kuralları oturum ön kontrolünde hesaba katılır; yerleştirmede ayrıca doğrulanır.
- Salon kopyalanabilir, silinebilir, düzenlenebilir. Fiziksel planlar eğitim yılı etiketine bağlı mevcut okul kaydında tutulur; yıl değişiminde otomatik arşivleme henüz yoktur.
- Salon ve sıra referansları öğrencilerle şimdilik ad/numara düzeyinde tutulur; oturum ön kontrolünde kontrol edilir.

## Eski sürümlerden yükseltme
Önce eski sürümden JSON yedek alın. Aynı depo/adres ve tarayıcı profilinde proje dosyalarını değiştirin; IndexedDB adı aynı kaldığından eski veriler açılır. v0.1–v0.3 JSON yedekleri de okunur; eski yedeklerde bulunmayan oturum/dağıtım listeleri boş başlar. Eski öğrencilerin bağlı okul alanı boş kalır; aynı Excel listesini yeniden içeri almadan önce mevcut kayıtları güncelleyin veya temiz bir veri kümesi kullanın. Aksi takdirde yeni okul alanı nedeniyle aynı kişi ikinci kez kaydedilebilir. Farklı adres/port yeni bir yerel veri alanıdır.

## Doğrulama durumu
JavaScript sözdizimi kontrolü başarılı. Paylaşılan gerçek XLSX dosyası Chromium'da yerel olarak işlendi: 225 geçerli kayıt, sıfır hata, sıfır eksik cinsiyet; okul/numara birleşik anahtarı doğrulandı. Test amaçlı tarayıcı sayfasında geçici bellek kullanılarak öğrenci aktarımı, salon oluşturma, numara değiştirme, devre dışı bırakma, seçerek taşıma, tahta yönü, yeniden açma, kopyalama, okul ayrımı, JSON yedek alma/geri yükleme başarılı oldu. Ortam normal HTTP/HTTPS navigasyonunu engellediği için gerçek IndexedDB kalıcılığı, modüllerin HTTP üzerinden yüklenmesi ve GitHub Pages yayını uçtan uca doğrulanmadı. Gerçek öğrenci dosyası ve yedekler kaynak pakete dahil edilmemiştir.

## Sınav oturumları (v0.3)
- Aktif okul türünü seçin, Sınav oturumları > Yeni oturum. Ad, tarih, başlangıç saati ve süreyi girin.
- Seviyeler için ayrı sınav adı girin. Bu sürümde bir seviyede tek sınav adı tanımlanır; bağlı liseler aynı oturumda aynı seviyede farklı sınav adı kullanamaz. Bu durumda ayrı oturum oluşturun.
- Anadolu/Fen gibi bağlı kurumlar ve seviyeleri toplu seçilebilir, öğrenciler tek tek dahil/hariç tutulabilir. Tüm okul ve aktif salonlar başlangıçta seçilir.
- Tekli/çiftli ve çiftli cinsiyet kuralı oturum bazındadır. Tekli modda cinsiyet kısıtı devre dışıdır. Gevşetilebilir seviye kuralları ve optimizasyon tercihleri kaydedilir.
- Ön kontrol aktif sıra, katılımcı, özel tek oturma, aynı cinsiyetle gerekli asgari sıra, eksik sınav adı, silinen kayıtlar, sabit salon/sıra ve kapı konumu sorunlarını kontrol eder. Başarılı ön kontrol çözüm garantisi değildir.
- Oturumlar kayıt, düzenleme, kopyalama ve silmeyi destekler. Sorunlu oturum açık onayla taslak olarak saklanabilir. Katılım ve salonlar kimlikle saklanır; güncel okul kayıtları referans alınır, tarihsel anlık görüntü henüz yoktur.
- Eski oturumlarda silinmiş kayıtlar uyarı olarak gösterilir ve seçimden çıkarılabilir.
- Sınav dağıtımı v0.4 modülünde; v0.5 Raporlar ve çıktılar ekranında raporlanır.

## v0.3 doğrulama
JavaScript sözdizimi, saf ön kontrol fonksiyonları ve Chromium ekran akışı test edildi. Gerçek Excel dosyasında 225/225 öğrenci, kurum/seviye seçimi, kapasite yetersizliği, oturma/cinsiyet seçimi, kaydetme, kopyalama ve okul ayrımı başarıyla test edildi. Tarayıcı testinde HTTP erişimi engelli olduğundan ES modülleri test için sayfaya birleştirilerek geçici bellek kullanıldı; gerçek IndexedDB kalıcılığı ve GitHub Pages yayını doğrulanmadı.

## Kelebek dağıtımı (v0.4)
1. Öğrencileri aktarın ve özel yerleşimlerini tanımlayın. Salonları oluşturun. Sınav oturumunu kaydedin.
2. Kelebek dağıtımı menüsünden oturumu seçin. Ön kontrol hataları varsa düzeltin. Otomatik dağıt düğmesini kullanın.
3. Kesin kurallara uygun tam yerleşim bulunur ve etkin seviye kuralları denetlenir. İhlal varsa ancak kullanıcı onayıyla taslağa alınır. Onay reddedilirse önceki yerleşim korunur.
4. Salon planında öğrenciye, ardından hedef koltuğa veya öğrenciye tıklayın. Salon değiştirerek salonlar arası yer değiştirebilirsiniz. Kilit düğmesi öğrencinin yerini sabitler. Yeniden dağıtım sabitleri korur; ayrı düğme tüm sabitleri kaldırarak dener.
5. Dağıtımı kaydedin. Kayıt oturuma bağlıdır; yedek dosyasında da yer alır. Oturum kopyalanırsa dağıtım kopyalanmaz.

### Kuralların somut yorumu
- Kesin: tekil öğrenci/koltuk, aktif salon ve sıra, kapasite, tek başına oturma, seçili cinsiyet kuralı, tanımlı özel salon/sıra, tahta/kapı yakınlığı. Ortaokul/lise verileri ayrıdır.
- Tahtaya yakın: her salonun tahtaya en yakın iki aktif sıra derinliği; kapıya yakın: Manhattan ızgara uzaklığına göre en yakın üçte birlik aktif sıra grubu (eşit uzaklıklar dahil). Fiziksel metre ölçümü değildir.
- Gevşetilebilir: aynı sırada aynı seviye, aynı hat üzerindeki en yakın ön/arka sıranın aynı tarafında aynı seviye, en yakın yanal sıranın karşılıklı kenar koltuklarında aynı seviye. Tekli oturmada bir merkez koltuk varsayılır. Geometri tahtaya göre döndürülür; kapalı sıralar atlanır. Sıra grupları düzensizse bu ızgara komşuluğu yaklaşımı gerçek mesafeyi tam temsil etmeyebilir.
- Kendi dersliği tercihi salon adı ile sınıf/şube adını (örn. 9-A veya 9A) karşılaştırır; okul/şube bazlı açık salon eşlemesi henüz yok. Seviye ve doluluk dengesi salonun aktif kapasitesiyle orantılı hedeflenir.
- Motor, kısıtlı rastgele açgözlü atama ve yer değiştirme iyileştirmesi kullanır. Arama sınırlıdır; en iyi küresel çözüm ya da imkânsızlık ispatı garanti edilmez. Kesin kurallara aykırı veya eksik atama kaydedilmez. Önceki oturumların yerlerini tekrar etmeme optimizasyonu henüz uygulanmadı.
- Öğrenci, salon veya oturum verisi değişirse imza karşılaştırmasıyla eski dağıtım güncel değil olarak işaretlenir. Yeniden dağıtım gerekir. Tarihsel anlık görüntü/arşiv v0.6 kapsamındadır.

### v0.4 doğrulama
Node 22 ile `node --experimental-default-type=module engine-test.mjs` çalıştırın. Testler sentetik öğrenci verisi içerir. 300 öğrenci / 15 salon / aynı cinsiyet ve özel yerleşim, sabitleri koruyarak yeniden dağıtım, 150 tekli, 225 karma, yetersiz kapasite, çakışan kesin atama, kaçınılmaz seviye ihlali, bozuk atama ve eski imza tespiti doğrulandı. Gerçek Excel listesinin anonimleştirilmiş 225 öğrencilik dağılımı ile 10 adet 12 sıralı varsayımsal salonda karma ve aynı cinsiyet seçeneklerinde 225/225 yerleşim, sıfır kesin ve seviye ihlali bulundu. Gerçek salon düzenleri test edilmedi. Chromium yerel HTTP erişimini yönetici politikasıyla engelledi; v0.4 ekran akışı, Worker bağlantısı ve IndexedDB kalıcılığı uçtan uca test edilemedi. GitHub Pages yayını da doğrulanmadı.


## Raporlar ve çıktılar (v0.5)
1. Oturum oluşturun, Kelebek dağıtımı ekranında yerleşimi doğrulayıp kaydedin.
2. Raporlar ve çıktılar menüsünden oturum, rapor türü ve tüm salon/şube ya da belirli salon/şube seçin.
3. İsteğe bağlı kurum logosu (PNG/JPG, en çok 1 MB), siyah-beyaz ve sınav başına merkezi yedek miktarı ayarlanabilir. Logo aktif okulun yerel kaydına ve JSON yedeğine dahil edilir.
4. Yazdır / PDF olarak kaydet düğmesi ayrı çıktı penceresi açar; orada Yazdır / PDF olarak kaydet düğmesine tıklayın. Yazdırma hedefi olarak PDF olarak kaydet seçin; A4 yönü rapor tipine göre belirlenir. Tarayıcıya göre kağıt boyutu ve üstbilgi/altbilgileri kontrol edin (tarayıcı başlıklarını kapatmak önerilir). Tüm seçili rapor türü tek PDF olarak kaydedilebilir. Doğrudan PDF dosyası indirme veya karışık yönlü tüm raporları tek tıklamayla birleştirme yoktur.
5. Tüm tablo raporlarını Excel indir, oturum bilgisi, sınav yeri, yoklama, çoğaltma ve salon özeti sekmelerinden oluşan XLSX üretir. Filtre yazdırma kapsamını değiştirir, Excel tüm oturumu içerir.

- Sınav yeri A4 dikey, bağlı okul + şube bazında; her oturma yeri için benzersiz sayısal koltuk numarası.
- Yoklama A4 dikey, imza, salon ve seviye/sınav sayıları, gözetmen/katılım/teslim alanları.
- Yerleşim planı A4 yatay, tahta üstte olacak şekilde salon koordinatları döndürülür, gerçek sıra ve koridor sıralaması korunur; boş koridorlar daha dar gösterilir (ölçekli mimari çizim değildir). Yoğun salonlar ve uzun isimler için yazdırma önizlemesinde okunabilirlik kontrol edilmeli; gerekirse A3 kağıt seçilebilir.
- Çoğaltma A4 yatay, seviye+sınav bazlı sayılar, her sınav için merkezi yedek ayrı satır. Aynı sınav adı farklı seviyelerde ayrı tutulur.
- Etiketler A4 dikey, sayfada en çok dört salon.
- Geçersiz, eksik veya güncelliğini kaybetmiş dağıtım raporlanmaz. Güncel okul adı kullanılır; v0.6'ya kadar tarihsel arşiv görüntüsü yoktur.
- Veriler tarayıcıda kalır; PDF/XLSX/JSON dosyalarını ve öğrenci bilgilerini herkese açık GitHub deposuna yüklemeyin.

### v0.5 doğrulama
`node engine-test.mjs` ve `node report-test.mjs` (Node 22) çalıştırın. Sentetik 225 öğrenci/10 salon ile toplamların tutarlılığı, 233 kâğıt (225+8 yedek), eksik veya eski dağıtım reddi, XLSX oluşturma doğrulandı. Chromium'da beş şablonun PDF çıktısı alındı: 12 şube sayfası, 10 yoklama, 10 plan, 1 çoğaltma ve 3 etiket sayfası, A4 yönleri doğru. OOXML paketinin CRC/XML yapısı ve metin numaralarının baştaki sıfırları doğrulandı. Tam uygulama navigasyonu, yazdırma penceresi ve IndexedDB kalıcılığı tarayıcı yönetici politikası nedeniyle uçtan uca doğrulanamadı. Yerel/GitHub Pages üzerinde kullanıcı testi gerekir.
