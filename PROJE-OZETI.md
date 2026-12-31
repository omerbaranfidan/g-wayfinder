# G-Wayfinder (GWF) · Proje Özeti & Kilitlenen Kararlar

> **Durum:** MVP v1 aktif geliştirme / yerel açık kaynak paketi  
> **Görünürlük:** **Public / Açık Kaynak** (GitHub `omerbaranfidan/g-wayfinder` · MIT Lisansı · `sealed by baran` mührü)  
> **Tarih:** 2026-12-31

---

## 1. Projenin Amacı ve Kimliği
Google’ın yapay zeka, araştırma, veri, yazılım, medya ve büyüme araçları çok güçlü ama dağınık; ayrıca Labs ürünleri sık sık birleşiyor veya kapanıyor (`Whisk → Flow`, `MusicFX → Flow Music`, `Jules / Firebase Studio → Antigravity / AI Studio`, `Opal → Gems`).

**G-Wayfinder (GWF)**, resmi Google ürünü gibi davranmayan (**Independent & Unofficial open-source directory**), şifre/oturum istemeyen, tarayıcıda ve masaüstü PWA olarak çalışan **rol ve ihtiyaç odaklı** bir Google Ekosistem Navigator'ıdır.

---

## 2. Kilitlenen Kararlar (MVP v1)
- **İsim & Kısaltma:** **G-Wayfinder (GWF)**
- **Dil kapsamı:** En baştan **TR + EN çift dilli** (tek tık dil geçişi; tüm veri ve README çift dilli)
- **Teknik mimari:** **Vite + React + TypeScript + Vitest + Saf CSS Tasarım Tokenları + PWA** (`base: './'`)
- **Kapsam disiplini:** Bilindik günlük kalabalık yok (Gmail/Maps/YouTube yok), kapanan ürün ayrı kart değil mirasçısının `legacyAliases` alanı olarak tutulur.
  - **42 doğrulanmış 2026 Google aracı** (20 tanesi tek tıkla süzülebilen **Gizli Cevher / Niş Araç**)
  - **5 Hedef Rol** (Öğrenci, Yazılımcı, Veri & Analiz, İçerik, Tasarım & Freelance)
  - **6 Ana Navigator Başlığı** (Araştırma, Kodlama & AI, Veri & İş Zekâsı, Video & Ses, Tasarım & Web, Büyüme & SEO)
  - **6 Hazır İş Akışı Reçetesi** + **3 Adımlı Kısa İlk Rehber** (`localStorage` hafızalı)
- **Dürüstlük katmanı:** Her araç kartı ve detay çekmecesinde:
  1. Ne işe yarar? (1–2 sade cümle)
  2. **Plan & Ücretsiz Kredi Gerçeği** (ücretsiz katman gerçekten iş görür mü, kredi kartı gerekir mi, 60 gün/5 saat/10 kullanıcı gibi tuzaklar)
  3. **Tek başına yeterlilik seviyesi & Dürüst sınır notu** (Google nerede yetmez, hangi dış araçla takviye edilmeli)
  4. **Hangi ücretli aracın yerine geçer?** & **Eski/birleşen ad yönlendirmesi**
- **Akıllı arama (0 ms, sıfır API):** TR/EN karakter normalizasyonu + rakip/problem/eski ad ağırlıklı sıralama + Vitest birim testleri.
- **Kişisel raf:** `localStorage` tabanlı **Benim Çekirdek 8'lim** sabitleme rafı + hızlı başlangıç paketleri.
- **Görsel dil & Marka:** Google Stitch tasarım sistemine dayalı modern açık/koyu SaaS arayüzü (`#004AC6` ana vurgu, `#943700` ücretsiz plan gerçeği vurgusu), sol üstte 8-bit piksel fok maskotu ve üzerine gelince 360° takla atan, LinkedIn’e bağlı **`sealed by baran`** mührü *(6 sayfalık LinkedIn Carousel PDF’i editoryal `sealed by baran` sunum standardını korur)*.
