# Portfolio V3 inceleme raporu

8 Aralık 2026 · Selim Eminoğlu · Uygulama öncesi

Bu rapor ilk incelemeyi kaydeder. Uygulamada özgün sayfa yapısı, metinler ve görseller esas alındı. Son kararlar ve **Thunderman** için güncel kapsam [çalışma kaydında](portfolio-v3-calisma-kaydi.md) yer alır.

## İlk sürüm önerisi

Mevcut React ve Vite uygulamasını kullanarak ilk önizlemeyi küçük tutalım. Ana sayfa ilk ekranda **Selim Eminoğlu, Frontend Developer** başlığını, kısa bir uzmanlık cümlesini ve iki bağlantıyı göstersin. Birincisi NetMate’e, ikincisi CV’ye gitsin. NetMate, ana sayfanın hemen sonraki bölümünde öne çıkan proje olsun. Roman kendi başlığıyla ayrı bir bölümde yer alsın. Haritanın İzinde bu sürümün kapsamı dışında.

İlk teslimatın en önemli altyapı işi, canlı sitede doğrudan açıldığında 404 veren sayfaları düzeltmek. E-posta teslimi için ayrı bir çalışma kaydı açılmış durumda. Önizleme ve ilk yayın için erişilebilir LinkedIn/GitHub bağlantıları ile Selim’in yayıma uygun gördüğü e-posta bağlantısı kullanılabilir.

## İncelenen kapsam ve doğrulama

| Kontrol | Sonuç |
| --- | --- |
| Kaynaklar | React giriş noktası, rotalar, dört sayfa, bileşenler, stiller, form ve yardımcılar incelendi. Frontend ve backend paketleri, kilit dosyaları, Vite, ESLint, PostCSS, Vercel yapılandırması, README ve dağıtıma ilişkin dosyalar incelendi. |
| Canlı ana sayfa | Tarayıcıda 24 proje kartı yüklendi. NetMate listede yer alıyor ve GitHub depo sayfası açıldı. |
| Canlı alt sayfalar | Hakkımda, Deneyim ve İletişim menüden açıldı. Üçü de sayfa yenilenince Vercel 404 döndürdü. |
| Mobil gezinme | Dar ekranda menüyü açan öğe erişilebilir adı olmayan ve klavye odağı almayan bir `div` olarak doğrulandı. |
| Statik kontroller | 23 JS/JSX/CJS ve 10 CSS dosyası sözdizimi denetiminden geçti. Depodaki mevcut `dist` çıktısı da boyut ve servis adresleri açısından incelendi. |
| Temiz kurulum ve çalıştırma | Her iki paket için ayrı kopyada `npm ci` denendi. npm kayıt sunucusuna erişim `ENOTFOUND` ile kesildi. Yeni build, lint ve bağımlılık güvenlik taraması açık. |
| E-posta | Canlı formun arayüzü açıldı. E-posta teslimi ile çalışan sunucunun kimlik bilgileri bağımsız olarak doğrulanmadı. |

## Yayın öncesinde ele alınacak bulgular

| Öncelik | Bulgu ve etkisi | Önerilen düzeltme | İlgili kaynak |
| --- | --- | --- | --- |
| Yüksek | LinkedIn’den doğrudan Hakkımda, Deneyim veya İletişim bağlantısına gelen ziyaretçi 404 görüyor. `BrowserRouter` ile tanımlanan rotalara frontend dağıtımında karşılık gelen yönlendirme depoda yer almıyor. | Vercel’de frontend proje kökünü ve SPA yönlendirmesini doğrula. Menüden geçiş, doğrudan URL ve sayfa yenilemeyi ayrı ayrı test et. Tanımsız adres için bir 404 görünümü ekle. | [Router.jsx](../my-portfolio/src/Routes/Router.jsx) · [Vercel Vite rehberi](https://vercel.com/docs/frameworks/frontend/vite#using-vite-to-make-spas) |
| Yüksek | NetMate, 24 kart arasında güncellenme tarihine göre sıralanıyor. Her sıralama değişikliği bir Render isteği başlatıyor. Yanıt durumu ve veri şekli kontrol edilmiyor. Yakalanan `Error` nesnesini JSX içinde göstermek, bağlantı hatasını arayüz hatasına çevirebilir. | NetMate ve seçili projeler için küçük bir yerel içerik listesi kullan. GitHub profili tam arşive bağlantı olarak kalsın. Dinamik liste tutulacaksa veriyi bir kez al, sıralamayı tarayıcıda yap ve okunur bir hata durumu göster. | [ShortInfoSection.jsx](../my-portfolio/src/components/ShortInfoSection/ShortInfoSection.jsx) |
| Yüksek | Mobil menü yalnız tıklama dinleyen bir `div`. Menü klavyeyle açılamıyor. Masaüstünde bağlantılar `li` öğelerini sarıyor ve menü bir `nav` öğesi içinde sunulmuyor. | Menü için adlandırılmış `button`, `aria-expanded`, görünür odak ve Escape ile kapatma ekle. Bağlantıları `li > a` biçiminde oluştur. Ana içeriğe geçiş bağlantısı ve doğru başlık hiyerarşisi ekle. | [Header.jsx](../my-portfolio/src/components/Header/Header.jsx) |
| Yüksek | Okunabilirlik için önemli üç renk eşleşmesinin kontrastı düşük. Hakkımda metni yaklaşık 1,65:1, mobil menü metni 1,91:1, deneyim bağlantıları 2,00:1. | Ortak metin ve yüzey renkleri tanımla. Normal metinde 4,5:1, büyük metinde 3:1 eşiğini hedefle. Bağlantı ve odak durumlarını ayrıca denetle. | [Hakkımda CSS](../my-portfolio/src/components/AboutSection/styleAboutSect.css) · [Menü CSS](../my-portfolio/src/components/Header/styleHeader.css) · [Deneyim CSS](../my-portfolio/src/components/ExperienceSection/styleExperienceSect.css) · [WCAG kontrast ölçütü](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) |
| Yüksek | Backend kimlik doğrulamalı GitHub depo listesinin yanıtını filtrelemeden herkese açık proje rotasında gönderiyor. Anahtar özel depolara erişebiliyorsa bunların bilgileri de dönebilir. Anahtar kapsamı ve üretimde dönen özel veri doğrulanmadı. | Statik proje listesine geçildiğinde bu rotayı ve ilişkili GitHub isteğini kullanımdan kaldırmayı planla. Rota başka bir tüketici için gerekiyorsa izinli açık projeleri ve alanları sun, anahtarın kapsamını doğrula. Frontend’den çağrının kaldırılması tek başına sunucu rotasını kapatmaz. | [backend/index.js](../backend/index.js) · [GitHub REST dokümantasyonu](https://docs.github.com/en/rest/repos/repos#list-repositories-for-the-authenticated-user) |
| Orta | CV, Hakkımda sayfasında bir ZIP içinde ve bağlantı içinde bir `button` ile sunuluyor. ZIP içinde bir PDF bulundu. Ana sayfada doğrudan CV erişimi yok. | Güncel PDF sürümünü ve paylaşılacak kişisel bilgileri Selim’le gözden geçir. Ana ekrana tek bağlantıyla PDF açma veya indirme eylemi ekle. | [AboutSect.jsx](../my-portfolio/src/components/AboutSection/AboutSect.jsx) |
| Orta | Footer her rota yüklemesinde Render’dan telefon verisi istiyor. Backend ortam değişkenini metin olarak gönderiyor, frontend JSON bekliyor. Numara gelmeden de WhatsApp bağlantısı oluşuyor. | İlk sürümde profesyonel bağlantıları doğrudan sun. Telefon bağlantısı tercih edilirse geçerli numara ve arayüz davranışını birlikte doğrula. | [Footer.jsx](../my-portfolio/src/components/Footer/Footer.jsx) · [backend/index.js](../backend/index.js) |

## İçerik ve arayüz

### Ana ekran

- Mevcut renk kimliğinden lacivert ve turkuazı koru. Sade bir arka plan, daha yüksek kontrast ve okunur satır genişliği kullan. Mevcut giriş alanında isim yazma efekti ve portredeki filtre sonsuz döngüde. İsmi sürekli görünür yap, hareketi azalt ve sistemin hareket tercihini dikkate al. [Başlık CSS](../my-portfolio/src/components/TitleSection/styleTitleSect.css) · [WCAG hareket ölçütü](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide)
- Navigasyonda **Projects**, **About**, **Experience** ve **Contact** erişimi olsun. Açılış ekranı, projelere ve CV’ye doğrudan götürsün. Dar ekranda giriş metni ile eylemler portrenden önce gelsin. İçerik boyutuna göre büyüyen kartlar ve tutarlı yatay boşluklar kullan.
- Mevcut ana arayüz ağırlıklı olarak İngilizce olduğu için ilk taslakta bu dili korumayı öneriyorum. Başlık, açıklamalar, butonlar, boş durumlar ve hata mesajları aynı dili kullansın. İkinci dil eklenecekse içerik ihtiyacı netleştikten sonra ele alalım.

### NetMate

- İlk sürümde ana sayfada tek geniş bir proje alanı yeterli. Kısa problem tanımı, takım bağlamı, Selim’in rolü, iki veya üç somut katkı ve doğrulanmış GitHub bağlantısı yer alsın. Diğer projeler daha küçük kartlarla devam etsin.
- Yerel `selim` dalındaki commitler, Selim’in korumalı rotalar ve çıkış akışı, profil verisinin arayüze bağlanması, gönderi akışı ve beğeni sistemi üzerinde çalıştığını gösteriyor. Öne çıkarılacak katkı önerileri **korumalı akışlar**, **gönderi akışının API’ye bağlanması** ve **beğeni etkileşimleri**. Portföy metninde proje ekibinin genel kapsamı ile Selim’in kişisel katkısını ayrı cümlelerle anlat.
- Kullanılan React, Sass ve Express gibi teknolojileri katkıyla ilişkilendir. README’nin bazı kısımları dalın gerisinde ve çalışma ağacında devam eden yorum değişiklikleri var. Bu özellikleri yayımlanmış diye sunmadan önce kullanılacak dalı ve çalışma durumunu doğrula.
- Bir ekran görüntüsü, metni hızlı anlaşılır hâle getirir. Tercihen sahte verilerle oluşturulmuş ana akış ekranı kullanılabilir. Demo bağlantısını yalnız erişilebilir bir demo doğrulanırsa ekle. Ayrı vaka çalışması sayfası, mimari kararları ve sonuçları anlatacak malzeme biriktiğinde değer kazanır.

### Roman

Ana sayfada kısa bir yaratıcı çalışma bölümü öneriyorum. Başlık, iki veya üç cümlelik spoiler içermeyen tanıtım, Selim’in paylaşmayı seçtiği bir kapak ve varsa okuma bağlantısı yeterli. Son görüşmede **Thunderbird**, önceki çalışma kaydında **ThunderMan** adı geçti. Bölüm yapısı hazırlanabilir ve yayın metnine geçerken kesin ad doğrulanır. Kapak veya bağlantı henüz hazır değilse metinle yayımlanabilecek bir yerleşim kullanılabilir.

### Hakkımda, deneyim ve yetkinlikler

- Hakkımda metnini kısa bir uzmanlık özeti ve güncel proje örneği olarak yeniden yaz. Mekatronik geçmişi bir destek cümlesi olarak kalsın.
- Bootcamp ve stajlarda her deneyim için iki veya üç somut katkı cümlesi kullan. Deneyimlerin tarihleri ve işin kapsamı korunmalı. Sayı ve sonuç eklenirse kaynağı doğrulanmalı.
- Teknoloji ikonlarını kanıta bağla. Örneğin React için NetMate’teki akış ekranını, formlar için giriş ve kayıt işini, API entegrasyonu için gönderi akışını göster. React Native gibi bir beceri için sergilenecek çalışma varsa bağlantısı eklenebilir.

## Kod ve dağıtım kalitesi

| Alan | Mevcut durum | V3 işi |
| --- | --- | --- |
| Sayfa düzeni | Dört sayfa aynı Header, Footer ve dekoratif ok bileşenlerini ayrı ayrı kuruyor. Ortak CSS pek çok yerde yeniden içe aktarılıyor. Üç rotada `Suspense` bileşenine `fallback` yerine `classname` verilmiş. | Ortak bir layout, sayfaya ait `main` ve anlamlı bir yükleme durumu kullan. Uygulamanın ortak stilini giriş noktasında bir kez al. [Sayfalar](../my-portfolio/src/pages) · [React Suspense](https://react.dev/reference/react/Suspense) |
| CSS ve varlıklar | Kart ve giriş alanlarında sabit boylar, pointer gösterip işlem yapmayan yüzeyler ve tekrar eden gölgeler var. Footer CSS’i genel `.container` sınıfını da değiştiriyor. | Ortak genişlik, boşluk ve renk değişkenleri tanımla. Stilleri bileşene sınırla. Dekoratif ikonlar için boş alt metin, anlam taşıyan görseller için açıklayıcı alt metin ve uygun görsel boyutları kullan. |
| Başlangıç yükü | Takip edilen build’in ana JavaScript dosyası yaklaşık 247 KiB, iletişim parçası yaklaşık 68 KiB ham boyutta. Toast sağlayıcısı ve CSS’i uygulama kabuğunda yükleniyor. | İlk yükü yeni build üzerinde ölç. İletişim geri bildirimini iletişim özelliğine yaklaştır. Yerel fontlar kullanıldığı için Google Fonts preconnect etiketlerini, kullanılmayan görsel ve paketleri doğrulayarak kaldır. |
| Build araçları | Vite yapılandırması eski Terser eklentisini elle çalıştırıyor, ikinci bir Terser paketi de listede. PostCSS iç içe `config` alanıyla veriliyor. Kilit dosyasındaki Vite 7.0.3 için Node gereksinimi `^20.19.0 \|\| >=22.12.0`. | Vite’ın varsayılan minifikasyonuyla başlangıç build’ini al, ek eklentileri ancak ölçülmüş ihtiyaç varsa tut. PostCSS kullanımını desteklenen biçime getir. ESLint React sürüm ayarını ve React tip paketlerini kurulu sürümle karşılaştır. [Vite build ayarları](https://v7.vite.dev/config/build-options) · [Vite ortak ayarları](https://v7.vite.dev/config/shared-options) |
| Repo ve geliştirme | `my-portfolio/dist` altında 52 dosya Git’te takip ediliyor. README komutları paket dizinlerini belirtmiyor. Repo kökünde izlenmeyen, paket içermeyen bir `package-lock.json` var. | README’de frontend ve backend’i ayrı başlatma adımlarını yaz. Frontend dizinindeki kilit dosyasını esas al. Vercel’in build çıktısını kendi ürettiği doğrulandıktan sonra `dist` takibini kaldırmayı değerlendir. |
| Paylaşım ve bulunabilirlik | HTML açıklaması genel, sosyal paylaşım meta etiketleri yok. CV ve proje bağlantılarının paylaşım önizlemesi tanımlı değil. | Site başlığını, kısa açıklamayı ve sosyal önizleme görselini güncelle. Önemli sayfalara anlamlı sayfa başlığı ver. Link metinlerini “click” yerine hedefi tarif edecek şekilde yaz. [index.html](../my-portfolio/index.html) |

## E-posta ve backend için ayrı iş

Selim, eski uygulama parolasını iptal ettiğini ve yeni parolayı Vercel’e girdiğini bildirdi. Kaynak kod ve depodaki build, form gönderimini Render’daki servise yönlendiriyor. Çalışan form da bu yapıdan üretilmişse Vercel’de tanımlanan kimlik bilgileri Render servisine ulaşmaz. Bu fark önemli bir teşhis noktası. SMTP hatasının kesin nedeni, üretimde POST isteğini karşılayan servisin dağıtım ve hata kayıtlarıyla doğrulanabilir. [Vercel ortam değişkenleri](https://vercel.com/docs/environment-variables) · [Render ortam değişkenleri](https://render.com/docs/configure-environment-variables)

1. Tek bir form hedefi belirle. Hizmetin kullandığı ortam değişkenlerini, dağıtımı ve hata türünü gizli değerleri ekrana dökmeden doğrula.
2. Express başlangıcını GitHub çağrısından ayır. Şu an çağrı başarısız olursa rotalar kurulmadan başlatma kesilebilir. Form için sunucu tarafında şema ve boyut sınırları, gönderim hızı kontrolü ve kısa bir yanıt ekle. Global `cors()` ile rota ve platform kurallarının çakışmasını gider.
3. Formik’in alan hatalarını `touched` veya gönderim denemesiyle göster. Hataları alanlara bağla, istek sürerken gönderimi devre dışı bırak ve başarısızlıkta yazılan mesajı koru. İstemci konsoluna ve sunucu cevabına form içeriğinin tamamını taşımayı bırak. SMTP bağlantı kontrolünü her form gönderiminin önüne koyma. [Form.jsx](../my-portfolio/src/views/Form/Form.jsx) · [backend/index.js](../backend/index.js)
4. Parola iptali kullanıcı tarafından bildirildi. Eski değer yerel Git geçmişinde bulunmuştu. Geçmişi yeniden yazma kararı varsa ayrıca planlanır. Bunun yanında kilitli backend bağımlılıkları için güvenlik taraması, paket güncellemesi öncesi etki kontrolü ve test gerekir. [GitHub hassas veri rehberi](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)

## Uygulama sırası ve kabul ölçütleri

| Aşama | Yapılacak iş | Birlikte kontrol |
| --- | --- | --- |
| 1. Yerel önizleme | Mevcut Vite uygulamasında temiz build ve lint temelini kur. Ana sayfaya NetMate alanı, seçili projeler ve roman bölümü ekle. Ana ekranda CV ve iletişim bağlantılarını görünür yap. | VS Code’daki mevcut proje üzerinden önizleme. NetMate proje alanının başında, roman ayrı bölümde ve ana içerik Render erişimi olmadan görünür. |
| 2. Yayın hazırlığı | Gerçek alt sayfa bağlantılarını, klavye menüsünü, kontrastı, mobil düzeni ve paylaşım meta verisini düzelt. Proje API’si için açık veri sınırını güvenceye al. | 320, 375, 768 ve 1280 pikselde yatay taşma yok. Menü Tab, Enter ve Escape ile çalışıyor. Vercel önizlemesinde mevcut üç alt sayfa doğrudan URL ile açılıyor ve yenilenebiliyor. GitHub, CV ve iletişim bağlantıları doğru hedeflere gidiyor. |
| 3. İçerik doğrulama | NetMate katkılarını ve kullanılacak görseli, romanın kesin adını ve özeti, güncel CV’yi birlikte gözden geçir. | Metinler ve bağlantılar Selim tarafından kontrol edildi. Değişiklikler ve doğrulama sonuçları çalışma kaydına girildi. |
| 4. E-posta | Render/Vercel durumunu doğrula, form davranışını ve sunucu akışını düzelt. | Başarısız gönderimde yazılan taslak korunuyor, tekrar gönderim çalışıyor ve onaylı bir test e-postası gelen kutusuna ulaşıyor. |

İlk kod oturumunda `MainPage`, mevcut proje alanı ve mobil menüyle başlayalım. İlk önizleme hazır olduğunda proje anlatımı ve görsel hiyerarşiyi birlikte kontrol edelim. Gerçek kullanıcı ölçümü veya öncesi/sonrası performans karşılaştırması ancak yeni build ve önizleme elde edildikten sonra kayda girer.
