# 🚀 Personal Portfolio Website

Modern, responsive ve kullanıcı odaklı bir kişisel portfolyo sitesi. React ile geliştirilmiş olup, performans ve kullanıcı deneyimi ön planda tutulmuştur.

🔗 **Live Demo:** [https://selim-eminoglu-portfolio.vercel.app/](https://selim-eminoglu-portfolio.vercel.app/)

---

## 📸 Preview

* Ana Sayfa
  ![Ana Sayfa](./screenshots/ana-ekran.png)
* Mobil Görünüm
---
  ![Mobil](./screenshots/mobil.png)
* Projeler Bölümü
  ![Projeler](./screenshots/projeler.png)

---

## 🎯 Purpose

Bu proje, kişisel bilgilerimi, projelerimi ve yeteneklerimi modern bir arayüzle sunmak amacıyla geliştirilmiştir. Aynı zamanda frontend geliştirme becerilerimi sergileyen bir portfolyo projesidir.

---

## ⚙️ Tech Stack

### Frontend

* React
* Vite
* CSS
* Formik & Yup
* React Toastify
* React Scroll
* Intersection Observer

### Backend

* Node.js
* Express
* Nodemailer
* Dotenv
* Cors

---

## ✨ Features

* 📩 İletişim formu (email gönderimi)
* 🎨 Animasyon destekli modern UI
* 📱 Responsive tasarım
* ⚡ Lazy loading (Intersection Observer)
* 🔔 Toast bildirim sistemi
* 🧭 Smooth scroll navigasyon

---

## 📦 Installation

Depo kökünden iki terminal aç. İlk terminalde backend'i başlat:

```bash
cd backend
npm ci
npm start
```

İkinci terminalde frontend'i başlat:

```bash
cd my-portfolio
npm ci
npm run dev
```

Geliştirme sırasında proje listesi varsayılan olarak `127.0.0.1:3000` adresindeki backend'i kullanır. Açık GitHub projelerini listelemek için `API_KEY` gerekmez.

---

## 🔐 Environment Variables

`.env` dosyası oluştur ve aşağıdaki bilgileri ekle:

```env
EMAIL_USER=your_email
EMAIL_PASS=your_password
```

Thunderman kitap isteği yerelde `backend/.env` dosyasındaki bu değişkenleri kullanır. Canlı site için `EMAIL_USER` ve `EMAIL_PASS` değişkenlerini `my-portfolio` dizinini yayınlayan Vercel projesine ekle. Değişkenler sunucu fonksiyonu tarafından okunur. Vercel, kitap isteği e-postasını `/api/thunderman-request` üzerinden gönderir.

Thunderman fragmanı, bileşendeki herkese açık Drive bağlantısından oynatılır. İleride başka bir video kullanılacaksa paylaşım bağlantısı yerelde `my-portfolio/.env.local` dosyasında, canlıda Vercel’de `VITE_THUNDERMAN_DRIVE_URL` olarak tanımlanabilir. Kapak `public/thunderman/fragman-kapagi.jpg` dosyasından yüklenir.

---

## 🚀 Deployment

Proje Vercel üzerinde deploy edilmiştir.

---

## 🧩 Updates

### v2.0.0

* Multi-page yapıya geçildi
* UI/UX iyileştirmeleri yapıldı
* Yeni bölümler eklendi (projeler, eğitim vb.)

### v1.0.0

* İlk sürüm yayınlandı
* Temel portfolyo yapısı oluşturuldu

---

## 🧠 What I Learned

* React component yapısı
* Form yönetimi (Formik & Yup)
* API entegrasyonu
* Responsive tasarım
* UI/UX geliştirme

---

## 👨‍💻 Developer

**Selim Eminoğlu**

---

## ⭐ Feedback

Geri bildirimlere açığım. Projeyi beğendiysen ⭐ bırakmayı unutma 🙌
