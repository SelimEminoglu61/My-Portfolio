# Portfolio V3 çalışma kaydı

## 8 Aralık 2026

### Tamamlananlar

- Proje amacı, ürün öncelikleri ve çalışma kuralları [AGENTS.md](../AGENTS.md) dosyasına eklendi.
- React/Vite arayüzü, Express/Nodemailer servisi, iletişim formunun kaynak kodu ve NetMate’in yerel `selim` dalı incelendi.
- Son portföy sürümünde Nodemailer kimlik bilgilerini `EMAIL_USER` ve `EMAIL_PASS` değişkenlerinden alıyor. Yerel `backend/.env` Git tarafından yok sayılıyor. Eski bir parola, erişilebilir yerel Git geçmişinde hâlâ kod içinde bulunuyor.

### Aşamalar

| Aşama | İş | Tamamlanma ölçütü |
| --- | --- | --- |
| 1. Güvenlik ve iletişim | Parolanın iptalini, Render ortam değişkenlerini ve çalışan dağıtımın loglarını doğrula. Form ve proje servisi bulgularını gider. | Eski parolanın iptal durumu kayıtlı, üretim formundan gönderim ve gelen kutusuna teslim doğrulanmış, proje servisi yalnız seçilen açık verileri sunuyor. |
| 2. Profesyonel içerik | Ana sayfada NetMate’i öne çıkar. Selim’in katkılarını, teknik kararlarını ve güncel yetkinliklerini doğrulanmış örneklerle anlat. | Ana sayfadan NetMate’e ve iletişim/özgeçmiş seçeneklerine kolayca erişiliyor. Proje anlatımı ve katkılar Selim’le gözden geçirilmiş. |
| 3. Yaratıcı çalışmalar | ThunderMan’e özel bir bölüm oluştur. Haritanın İzinde’yi yaratıcı çalışma olarak sun. | İki çalışmanın açıklamaları ve kullanıma hazır görselleri Selim’le gözden geçirilmiş. |
| 4. Yayın öncesi inceleme | Mobil düzen, klavye kullanımı, performans, bağlantılar ve iletişim akışını kontrol et. | Sonuçlar ve LinkedIn taslağında kullanılabilecek doğrulanmış geliştirme notları kayda alınmış. |

Bu tablo ilk görüşmedeki planı kaydeder. Güncel yayın kapsamı ve sıralama aşağıdaki kapsam güncellemesinde ve inceleme raporunda yer alır.

### İlk teknik bulgular

- İletişim formunun kaynak kodu ve depodaki derlenmiş dosya Render’a istek gönderiyor. Canlı dağıtımın sürümü, eski parolanın iptali ve e-posta teslimi henüz doğrulanmadı. Tanılama için Render servisinin ortam değişkenlerini, son dağıtımını ve hata loglarını kontrol et.
- Form, başarısız gönderimden sonra da temizleniyor. Başarısız gönderimde taslağı koru ve hata mesajıyla yeniden denemeye izin ver.
- Express, başlangıçta kimlik doğrulamalı bir GitHub isteğini bekliyor. Bu istek başarısız olursa posta rotası da hazır hâle gelemez. Proje rotası GitHub yanıtını filtrelemeden gönderiyor. GitHub anahtarının kapsamına göre özel depo bilgileri de yanıta girebilir. Üretimde hangi verilerin döndüğü doğrulanmayı bekliyor.
- Proje listesi API hatasını `Error` nesnesi olarak saklıyor ve doğrudan React çıktısına ekliyor. İstek başarısız olduğunda okunur bir hata mesajı veya boş durum göster.
- Ana sayfa GitHub listesini sıralayarak gösteriyor. NetMate için öne çıkan bir içerik bulunmuyor. NetMate’in yerel dalındaki son değişiklikler README’den daha yeni. Portföy metninden önce seçilen sürümün özelliklerini ve Selim’in katkılarını kodla karşılaştır.

### İlk ürün kararı

NetMate’i ana sayfada öne çıkarmak için iki seçenek var. Seçili projelerden oluşan bir bölüm, ilk bakışta Selim’in katkılarını gösterir ve GitHub API’sine ihtiyaç duymaz. NetMate’i mevcut listenin üstüne sabitlemek, keşfedilebilirliği artırırken otomatik sıralamayı korur ve liste için güvenli bir API tasarımı gerektirir. İlk seçenek, Portfolio V3’ün hedef kitlesi için önerilen başlangıçtır.

### Kapsam güncellemesi ve ayrıntılı inceleme

- Selim, önce raporun hazırlanmasını ve ardından yerel kodlamaya geçilmesini istedi. Uygulama sonrası önizleme ve kontroller birlikte yapılacak.
- NetMate ana sayfada proje listesinin başında özel bir alan alacak. Roman ayrı bir içerik bölümü alacak. Görüşmede roman için Thunderbird adı kullanıldı. Yapının kurulması bu isme bağlı değil ve kesin başlık, yayın metni hazırlanırken doğrulanacak. Haritanın İzinde kapsam dışında.
- Selim eski uygulama parolasını iptal ettiğini ve yenisini Vercel’deki değişkenlere eklediğini bildirdi. E-posta teslimi ayrı iş olarak kaydedildi.
- Kaynak kodu, stil dosyaları, dağıtım yapılandırması ve NetMate’in ilgili commitleri incelendi. Canlı ana sayfada 24 proje ve NetMate kartı görüldü. Hakkımda, Deneyim ve İletişim rotaları menüden açıldı ve sayfa yenilendiğinde Vercel 404 döndürdü. Mobil menü tetikleyicisinin klavye odağı almadığı gözlendi.
- 23 JS/JSX/CJS ve 10 CSS dosyası sözdizimi denetiminden geçti. npm kayıt sunucusuna erişilemediği için temiz kurulum, build ve lint çalıştırması tamamlanamadı.
- Bulgular, önerilen tasarım ve kabul ölçütleri [Portfolio V3 inceleme raporunda](portfolio-v3-inceleme-raporu.md) kayda alındı.

### Uygulama ve kapsam düzeltmesi

- Selim özgün sayfa düzeni, mevcut metinler ve görseller üzerinden ilerlemek istediğini netleştirdi. İlk tasarım taslağı geri alındı. Ana sayfa, Hakkımda, Deneyim ve İletişim kaynakları Git’teki sürümle karşılaştırıldı. Özgün metinler, görseller ve sayfa düzeni korundu.
- Hakkımda bölümündeki CV bağlantısı Selim’in verdiği Türkçe PDF’ye yönlendirildi. Dosya hash’i kaynakla eşleşiyor. NetMate mevcut proje alanının başına eklendi. Diğer açık projeler ve sıralama seçenekleri aynı alanda duruyor. Mobil menü klavyeden kullanılabilen bir düğme aldı.
- Vercel’in frontend dizinine alt sayfa yenilemeleri için SPA yönlendirmesi eklendi. Lint ve üretim derlemesi geçti. Vercel’de yayın ve canlı rota doğrulaması bekliyor.
- Romanın kesin yazımı **Thunderman**. Bölüm, görsel ve fragman Selim tarafından sağlandıktan sonra ele alınacak.

### GitHub proje servisi

- Backend, projeler istendiğinde Selim’in açık depolarını tokensız GitHub uç noktasından alıyor. Tüm yanıtı istemciye aktarmak yerine kartların kullandığı alanları döndürüyor. Kısa süreli önbellek, aynı anda gelen isteklerin GitHub çağrısını paylaşmasını sağlıyor.
- GitHub istekleri artık sunucunun başlangıcını engellemiyor. Geliştirme ortamında proje listesi yerel backend'e bağlanıyor. Liste yüklenemediğinde tekrar deneme sunuluyor ve ana NetMate kartı ilk sırada görünür durumda.
- Birden fazla sayfa, özel depo filtresi, eşzamanlı istek, önbellek ve hata sonrası toparlanma, örnek GitHub yanıtlarıyla yerel HTTP üzerinden doğrulandı. Vite proxy, lint ve build kontrolleri geçti. Canlı GitHub yanıtı ve Render dağıtımı üzerinden doğrulama bekliyor.

### Ana sayfa başlık animasyonu

- Açılış başlığındaki giriş cümlesi kaldırıldı. Selim Eminoğlu ve Frontend Developer metinleri özgün görsel düzen içinde kaldı. İsim, gerçek karakterler sırayla görünerek bir kez yazılıyor. Başlık yüksekliği yazım boyunca sabit. Sistem düzeyinde hareket azaltma tercih edildiğinde isim tamamlanmış hâliyle görünüyor.
- Yazım sırası, sabit başlık yüksekliği ve son metin Chrome’da masaüstü ve 375 piksel yerel test kopyasında doğrulandı. Frontend lint ve build geçti. Üretim derlemesinin proje verisini Render’dan istediği ve `localhost` adresine bağlanmadığı kontrol edildi.

### Proje kartları ve GitHub istatistikleri

- NetMate’in koyu kart tasarımı proje listesine uygulandı. NetMate ilk sırada öne çıkan proje olarak duruyor. Açıklamalar, GitHub bağlantıları, güncellenme tarihleri ve mevcut sıralama seçenekleri korunuyor.
- NetMate ve diğer kartlarda GitHub’dan gelen yıldız, fork ve açık issue sayıları kullanılıyor. GitHub’ın eski `watchers` alanı yıldız sayısı olarak etiketleniyor. Kart ve simge geçişleri fare ve klavye odağıyla çalışıyor ve azaltılmış hareket ayarına uyuyor.
- Örnek GitHub yanıtlarıyla Chrome’da masaüstü ve 375 piksel yerleşim, gerçek sıfır değerleri, alfabetik sıralama ve kesinti sonrası yeniden deneme doğrulandı.

### Açılış animasyonu revizyonu

- Tam isim ekranda dört saniye kaldıktan sonra yazım yeniden başlıyor. Selim ve Eminoğlu satırları aynı arka plan rengini kullanıyor. Sistem hareketi azaltıyorsa başlık tamamlanmış hâlde sabit kalıyor.
- Chrome’da iki tam yazım turu, aradaki bekleme ve eşleşen arka planlar doğrulandı. Azaltılmış hareket davranışı simüle edilerek kontrol edildi.

### Thunderman romanı

- Projelerin altına açık turkuaz Thunderman bölümü eklendi. Selim’in sağladığı özgün poster ve yaklaşık 64 saniyelik fragman kullanılıyor. Video, ziyaretçi oynatmayı seçtiğinde yükleniyor.
- E-posta adresi ve isteğe bağlı mesaj, portföyün Vercel fonksiyonu üzerinden Selim’e bildirim olarak gidiyor. Yanıt adresi okurun e-posta adresi. Kitap dosyası siteye yüklenmiyor ve istek gönderildiğinde bir kitap eki iletilmiyor.
- Eski Vercel backend adresi tarayıcıda 404 verdi. Yeni form doğrudan portföyün kendi API yolunu kullanıyor. Canlı teslim için portföy Vercel projesinde `EMAIL_USER` ve `EMAIL_PASS` ile yeni dağıtım gerekiyor.
- Chrome’da orijinal video oynatma, 375 piksel görünüm ve örnek e-posta hatasından sonra yeniden gönderim doğrulandı. Nodemailer ile yerel testte e-posta, mesaj ve yanıt adresi denetlendi. Gerçek SMTP teslimi dağıtım sonrasında doğrulanacak.

### Hakkımda ve Drive seçeneği

- Hakkımda metni doğal İngilizceyle yeniden düzenlendi. Mekatronik, ilk programlama dilleri, yapay zekâ ve görüntü işleme geçmişi korundu. Güncel React çalışması ve NetMate katkıları metnin başına alındı.
- Thunderman fragmanı Selim’in paylaştığı Google Drive videosundan oynatılıyor. Kapak görünür ve Drive önizlemesi ziyaretçi fragmanı açınca yüklenir. Paylaşım bağlantısında erişim anahtarı bulunuyorsa korunur.
- Drive bağlantısı dönüştürme, erişim anahtarı ve geçersiz bağlantı testleri geçti. Hakkımda metni, CV bağlantısı ve Drive kapak düğmesi Chrome’da yerel olarak kontrol edildi. Paylaşılan `1010.mp4` Google Drive önizlemesinde oynatıldı. Yaklaşık 78 MB’lık repo kopyası yayından çıkarıldı.
- 8 Aralık 2026 yayın kontrolünde GitHub `main` dalı `831d756` commit’indeydi ve canlı Vercel ana sayfasında Thunderman bölümü görünmüyordu. Drive, bağlantıya sahip herkesin erişebildiğini gösterdi ve paylaşım sayfasında fragman oynadı. Yerel lint ve üretim derlemesi geçti. Derlemede kapakla Drive bağlantısı doğrulandı. GitHub gönderimi ve Vercel dağıtımı bekleniyor.

## Selim’in yayın kontrol listesi

1. Drive’daki fragmanın paylaşımını **Bağlantıya sahip herkes → Görüntüleyici** olarak koru. Portföy fragman videosunu Drive’dan, kapağı GitHub’a giren `fragman-kapagi.jpg` dosyasından alır.
2. GitHub’a gönderimde `my-portfolio/api/thunderman-request.js`, frontend `package-lock.json`, `my-portfolio/vercel.json`, CV, NetMate görseli, Thunderman kapağı ve `backend/services/github-projects.js` dahil olsun. Kök dizindeki boş `package-lock.json` ve `.env` dosyalarını commit dışında tut.
3. Vercel’de portföy projesinin kök dizinini `my-portfolio`, framework ayarını `Vite`, build komutunu `npm run build`, çıktı dizinini `dist` olarak kontrol et. **Preview** ve **Production** için `EMAIL_USER` ve `EMAIL_PASS` tanımla. `EMAIL_PASS` gönderen Gmail hesabının uygulama parolası olmalı. Yeni dağıtım al. Thunderman varsayılan olarak paylaşılan Drive bağlantısını kullanır.
4. Proje listesi için Render’ın `backend` dizinindeki yeni kodu dağıttığını kontrol et. Canlı `/api/myprojects` yanıtında açık depoları ve NetMate istatistiklerini gör. GitHub proje listesi için token gerekmez.
5. Vercel önizlemesinde `/about`, `/experience` ve `/contact` adreslerini doğrudan açıp yenile. Ana sayfada NetMate sırasını, CV PDF’sini, fragmanı ve mobil menüyü kontrol et. Kendi test e-postanla Thunderman isteği gönderip gelen kutusuna ulaşmasını ve **Yanıtla** adresini doğrula.
6. Mevcut İletişim formu Render’daki eski e-posta akışını kullanıyor. Thunderman testinden ayrı bir gönderimle teslimi kontrol et. İletişim formunun canlı teslimi hâlâ doğrulanmayı bekliyor.
7. Önizleme kontrolleri tamamlandığında üretim dalına birleştir. Aynı kontrolleri canlı portföy adresinde tekrarla.
