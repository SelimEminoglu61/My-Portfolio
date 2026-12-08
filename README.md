# Selim Eminoğlu · Portfolio V3

Frontend geliştirici olarak projelerimi, deneyimimi ve yaratıcı çalışmalarımı paylaştığım kişisel web sitesi. Portföyün ana projesi, korumalı rotalar, akış API entegrasyonu ve beğeni etkileşimleri üzerinde çalıştığım **NetMate**.

[Canlı portföy](https://selim-eminoglu-portfolio.vercel.app/) · [NetMate kaynak kodu](https://github.com/SelimEminoglu61/NetMate/tree/selim) · [LinkedIn](https://www.linkedin.com/in/selim-eminoglu/)

## Sayfalar

| Sayfa | İçerik |
| --- | --- |
| [Ana sayfa](https://selim-eminoglu-portfolio.vercel.app/) | Yazım animasyonlu giriş, öne çıkan NetMate kartı, sıralanabilir GitHub proje listesi, Thunderman fragmanı ve kitap isteği |
| [Hakkımda](https://selim-eminoglu-portfolio.vercel.app/about) | Mekatronikten frontend geliştirmeye geçişim, eğitim, beceriler ve Türkçe CV |
| [Deneyim](https://selim-eminoglu-portfolio.vercel.app/experience) | Frontend bootcamp ve üç staj için kronolojik deneyim kartları |
| [İletişim](https://selim-eminoglu-portfolio.vercel.app/contact) | Gmail adresi onaylı mesaj formu ve profesyonel bağlantılar |

## Portfolio V3

- **NetMate** ana projem olarak sabit bir kartta gösteriliyor. Açık GitHub depoları yıldız, fork ve açık issue bilgileriyle listeleniyor. GitHub’a erişim kesildiğinde proje listesi yeniden deneme sunuyor ve NetMate kartı görünür kalıyor.
- **Hakkımda ve Deneyim** sayfaları ortak profil stillerini kullanıyor. CV her iki sayfadan PDF olarak açılıyor.
- **Thunderman** fragmanı ziyaretçi oynatmayı seçtiğinde Google Drive’dan yükleniyor. Kitap talebi bana e-posta olarak geliyor. Kitabı okura kendim gönderiyorum.
- **İletişim** formunda ad, soyad, Gmail adresi ve en fazla 1.500 karakterlik mesaj doğrulanıyor. Mesaj, ziyaretçi kendi gelen kutusundaki bağlantıyı kullanarak onay verdikten sonra bana iletiliyor.
- **Gezinme** aktif sayfayı işaretliyor. Mobil menü klavyeyle kullanılabiliyor. Footer, sosyal ve profesyonel bağlantıları ekran genişliğine göre yerleştiriyor.

## Mimari

| Bileşen | Sorumluluk |
| --- | --- |
| [`my-portfolio/src`](my-portfolio/src) | React, React Router, Vite ve CSS ile arayüz. Formik ve Yup ile iletişim formu |
| [`my-portfolio/api`](my-portfolio/api) | Vercel fonksiyonları. `POST /api/contact-message` doğrulama ve mesaj gönderimini, `POST /api/thunderman-request` kitap isteklerini işliyor |
| [`my-portfolio/server`](my-portfolio/server) | Nodemailer ile Gmail SMTP ve Upstash Redis bağlantısı |
| [`backend`](backend) | Render üzerinde Node.js, Express ve Octokit. `GET /api/myprojects` açık GitHub depolarını beş dakika önbelleğe alıyor. `GET /api/contact` footer için yapılandırılmış WhatsApp numarasını döndürüyor |
| [`my-portfolio/public`](my-portfolio/public) | CV, portre, proje görselleri ve Thunderman fragman kapağı |

### İletişim mesajının akışı

1. Form gönderildiğinde sunucu alanları doğrular ve mesajı Redis’te en fazla 15 dakika bekletir. Gmail SMTP, ziyaretçiye tek kullanımlık bir bağlantı gönderir.
2. Ziyaretçi bağlantıyı açıp sitede onay verir. Sunucu bekleyen kaydı tek işlemde alıp siler. Bağlantı ikinci kez kullanıldığında yeni mesaj gönderilmez.
3. Mesaj portföy sahibine iletilir. E-postanın yanıt adresi ziyaretçinin doğruladığı Gmail adresidir. Doğrulama e-postası istekleri Gmail posta kutusu, istemci IP’si ve günlük toplam üzerinden sınırlandırılır.

## Yerel kurulum

Node.js 22.12 veya daha yeni bir sürüm ve npm kullan. Depo kökünden iki terminal aç.

**Terminal 1 · Express**

```bash
cd backend
npm ci
npm start
```

**Terminal 2 · Vite**

```bash
cd my-portfolio
npm ci
npm run dev
```

Site varsayılan olarak [localhost:5173](http://localhost:5173) adresinde açılır. Vite yerel proje listesi isteklerini `localhost:3000` üzerindeki Express servisine yönlendirir. Açık GitHub depolarını listelemek için GitHub token’ı gerekmez.

### Ortam değişkenleri

| Değişken | Nereye eklenir | Kullanım |
| --- | --- | --- |
| `EMAIL_USER`, `EMAIL_PASS` | Vercel projesi veya yerelde `my-portfolio/.env.local` | Gmail gönderen adresi ve uygulama parolası. İletişim ve kitap isteği e-postaları |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Vercel projesi veya yerelde `my-portfolio/.env.local` | İletişim doğrulaması için Upstash HTTPS adresi ve yazma yetkili token |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | Vercel Marketplace entegrasyonu | Entegrasyonun otomatik oluşturduğu Redis değişkenleri. Proje iki değişken çiftinden birini kullanır |
| `VITE_THUNDERMAN_DRIVE_URL` | İsteğe bağlı Vercel değişkeni veya `my-portfolio/.env.local` | Fragman değiştiğinde herkese açık Google Drive paylaşım bağlantısı |
| `MY_NUMBER` | Render veya yerelde `backend/.env` | Footer’da herkese açık olacak ülke kodlu WhatsApp numarası |

Yerel Vite yapılandırması, mevcut `backend/.env` dosyasında tanımlı SMTP ayarlarını da okuyabilir. Gerçek e-posta göndermeden geliştirmek için aşağıdaki testleri kullan. Gizli değerleri sunucu ortam değişkenlerinde sakla ve `VITE_` ön ekini yalnızca tarayıcıda yayımlanabilen değerler için kullan.

## Testler

`my-portfolio` klasöründe çalıştır.

```bash
npm run lint
node --test test/contact-message.test.js
npm run build
```

İletişim testleri örnek SMTP ve Redis yanıtlarıyla çalışır. Geçersiz alanlar, süresi dolmuş bağlantı, eşzamanlı onay, istek sınırı ve gönderim hataları denetlenir. Vite, üretim derlemesini `my-portfolio/dist` klasöründe oluşturur.

## Yayın

1. **Vercel** projesinin kök dizinini `my-portfolio`, çerçeveyi **Vite**, build komutunu `npm run build`, çıktı dizinini `dist` olarak ayarla. SMTP ve Redis değerlerini **Preview** ve **Production** ortamlarında tanımla. Önizleme e-postaları dağıtımın kendi adresini kullanır. Bunun için Vercel sistem değişkenleri `VERCEL_ENV` ve `VERCEL_URL` erişilebilir olmalı.
2. **Render** servisini `backend` dizininden `npm ci` ile kur ve `npm start` ile başlat. WhatsApp bağlantısını göstermek için `MY_NUMBER` değerini tanımla. Express, Render’ın sağladığı `PORT` değerini kullanır.
3. **Google Drive** fragman paylaşımını **Bağlantıya sahip herkes → Görüntüleyici** olarak ayarla.
4. **Dağıtım kontrolü** için mobil menüyü, footer’ı, GitHub proje listesini, CV’yi ve fragmanı aç. Ayrı denemelerle Thunderman isteğini ve Gmail onaylı iletişim mesajını gönder. Alıcıya teslimi ve yanıt adresini kontrol et.

## Lisans

[GPL-3.0](LICENSE)
