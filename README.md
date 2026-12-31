<p align="right">
  <a href="https://www.linkedin.com/in/%C3%B6mer-baran-fidan-99984b386">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="./assets/readme-badge-dark.svg">
      <source media="(prefers-color-scheme: light)" srcset="./assets/readme-badge-light.svg">
      <img alt="sealed by baran" src="./assets/readme-badge-light.svg" height="38">
    </picture>
  </a>
</p>

# G-Wayfinder (GWF)

**Independent & Unofficial Google Ecosystem Navigator** · Bilingual (**TR / EN**) · Installable **PWA**

🔗 **Live App / Canlı Uygulama:** [https://omerbaranfidan.github.io/g-wayfinder/](https://omerbaranfidan.github.io/g-wayfinder/)

> **Disclaimer:** G-Wayfinder is an independent, unofficial open-source directory. It is **not** affiliated with, endorsed by, or sponsored by Google LLC. It uses no official Google logos and never asks for your Google login, passwords, or API keys.

<p align="center">
  <img src="./assets/preview-light-tr.png" alt="G-Wayfinder Light Theme Directory View" width="100%">
</p>

<p align="center">
  <img src="./assets/preview-dark-drawer.png" alt="G-Wayfinder Dark Theme and Tool Detail Drawer" width="100%">
</p>

---

## English

### Why G-Wayfinder?
Google offers strong AI, research, data, coding, media, and analytics tools—but they are scattered across Labs, Cloud, Workspace, and standalone sites, and experimental products frequently merge or sunset (`Whisk → Google Flow`, `MusicFX → Google Flow Music`, `Jules / Firebase Studio → Antigravity / AI Studio`, `Opal → Gemini Gems`).

Instead of dumping 100 random links into an `awesome-google` list, **G-Wayfinder** is built around **real user needs**:

- **42 curated, 2026-verified tools (including 20 Hidden Gems)** — no Gmail, Maps, or YouTube filler; surfaces lesser-known tools like Cloud Shell, Squoosh, Teachable Machine, MediaPipe Studio, Google Patents, Dataset Search, Illuminate, and Material Theme Builder.
- **Two-axis navigation + Hidden Gems** — filter by **5 roles** (Student, Developer, Data & BI, Creator, Design/Freelance), **6 navigator topics**, **No Credit Card**, and a one-click **Hidden Gems** toggle.
- **30-Second Quick Guide** — calm 3-step first-visit onboarding (re-openable anytime from the header `?` button).
- **Honest Free-Tier Reality** — every card and detail drawer states actual quotas, rolling windows, expiration rules (e.g. BigQuery Sandbox 60-day table TTL), prototype limits (e.g. AppSheet 10 test users), and whether a credit card is required.
- **Honest Limits & External Pairing** — candidly marks where Google falls short (e.g. DaVinci Resolve/CapCut for real editing, Figma for design systems, Power BI + Excel for corporate BI, Unity/Godot for 3D games).
- **Zero-API Smart Search** — client-side, instant, diacritic-insensitive TR/EN search routing tasks, competitors (`Perplexity`, `Tableau`, `Runway`, `TinyPNG`), and **retired Google tool names** (`Whisk`, `MusicFX`, `Jules`, `Opal`).
- **6 Ready-Made Workflow Recipes** — step-by-step tool chains you can inspect or pin in one click.
- **My Core 8 (`localStorage`)** — personal one-click launcher stored strictly in your browser.
- **Modern SaaS Theme & PWA** — clean light/dark interface (`#FFFFFF` / `#F6F7FB` & `#11131B` / `#191B23`), installable offline-ready shell, top-left pixel seal mascot, and playful 360° flip `sealed by baran` badge.

### Quick Start
```bash
npm install
npm run dev
npm test
npm run build
```

### Contributing (Add or Update a Tool)
All catalog data is strictly typed in `src/data/tools.ts` (and workflow stacks in `src/data/workflows.ts`). Every entry requires both Turkish (`tr`) and English (`en`) copy, a verified `https://` URL, `cardRequired`, `freeReality`, and `honestLimit`.

1. Edit `src/data/tools.ts` (or `src/data/workflows.ts`).
2. Run `npm run typecheck && npm test && npm run build`.
3. Open a pull request with the source link confirming the updated quota/URL.

If you find G-Wayfinder useful, feel free to leave a ⭐ on GitHub or suggest a missing tool via Issues/PRs!

---

## Türkçe

### Neden G-Wayfinder?
Google’ın yapay zeka, araştırma, veri, yazılım, medya ve analitik araçları çok güçlü ama dağınık; ayrıca Labs ürünleri sık sık birleşiyor veya kapanıyor (`Whisk → Google Flow`, `MusicFX → Google Flow Music`, `Jules / Firebase Studio → Antigravity / AI Studio`, `Opal → Gemini Gems`).

100 kuru link yığan klasik listeler yerine **G-Wayfinder**, doğrudan **ihtiyaç ve rol odaklı** bir navigasyon deneyimi sunar:

- **42 doğrulanmış 2026 aracı (20 Gizli Cevher dahil)** — Gmail, Haritalar veya YouTube kalabalığı yok; Cloud Shell, Squoosh, Teachable Machine, MediaPipe Studio, Google Patents, Dataset Search, Illuminate ve Material Theme Builder gibi az bilinen cevherler tek yerde.
- **İki eksenli gezinme + Gizli Cevherler** — **5 hedef rol** × **6 ana başlık** + **Kredi Kartsız** ve tek tık **Gizli Cevherler** anahtarı.
- **30 Saniyelik İlk Rehber** — yormayan 3 adımlı ilk açılış yönlendiricisi (üstteki `?` düğmesinden istenince tekrar açılabilir).
- **Ücretsiz Plan Gerçeği** — her kartta gerçek kotalar, yenilenme süreleri, 60 gün silinme (BigQuery Sandbox) veya 10 test kullanıcısı (AppSheet) gibi kısıtlar ve kredi kartı şartı açıkça yazar.
- **Dürüst Sınır & Takviye Notu** — Google’ın yetmediği yerler saklanmaz (gerçek kurgu için DaVinci Resolve/CapCut, tasarım sistemi için Figma, Türkiye İK/BI piyasası için Power BI + Excel, 3B oyun için Unity/Godot).
- **Sıfır-API Akıllı Arama** — Türkçe karakter duyarsız, anlık arama; problem kelimelerini, ücretli rakipleri (`Perplexity`, `Tableau`, `Runway`, `TinyPNG`) ve **kapanan/birleşen eski Google adlarını** (`Whisk`, `MusicFX`, `Jules`, `Opal`) doğru aktif araca yönlendirir.
- **6 Hazır İş Akışı Reçetesi** — hedefe göre numaralandırılmış araç zincirleri ve tek tıkla sabitleme.
- **Benim Çekirdek 8’lim (`localStorage`)** — şifresiz, tamamen tarayıcında saklanan kişisel başlatıcı rafı.
- **Modern Arayüz & PWA** — açık/koyu tema destekli ferah SaaS tasarımı, sol üstte 8-bit piksel fok logosu, masaüstüne kurulabilir PWA ve üzerine gelince takla atan `sealed by baran` mührü.

### Kurulum
```bash
npm install
npm run dev
npm test
npm run build
```

### Katkı Rehberi
Tüm araç kataloğu katı tipli olarak `src/data/tools.ts`, iş akışı reçeteleri ise `src/data/workflows.ts` dosyasında tutulur. Eksik gördüğünüz bir Google aracı veya güncel kota değişikliği varsa PR/Issue açabilirsiniz; işinize yaradıysa repoya bir ⭐ bırakmanız çok mutlu eder.

### Lisans
[MIT](./LICENSE) — © 2026 Ömer Baran Fidan (`sealed by baran`)
