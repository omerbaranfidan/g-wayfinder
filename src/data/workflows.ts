import type { WorkflowRecipe } from '../types/catalog';

export const WORKFLOWS: WorkflowRecipe[] = [
  {
    id: 'student-exam-kit',
    role: 'student',
    title: {
      tr: 'Sınav, Slayt & Akademik Araştırma Kiti',
      en: 'Exam, Slides & Academic Research Kit',
    },
    goal: {
      tr: 'Güvenilir kaynak bulup halüsinasyonsuz özet, Türkçe/İngilizce podcast ve etkileşimli quiz üretmek.',
      en: 'Find cited papers, generate grounded summaries/audio overviews, and practice with interactive quizzes.',
    },
    steps: [
      {
        toolId: 'google-scholar',
        action: {
          tr: 'Hakemli makaleleri bul ve atıf zincirini kontrol et.',
          en: 'Find peer-reviewed papers and trace citations.',
        },
      },
      {
        toolId: 'notebooklm',
        action: {
          tr: 'PDF ve ders slaytlarını yükle; çalışma rehberi ve sesli özet çıkar.',
          en: 'Upload PDFs and slides; create study guides and audio overviews.',
        },
      },
      {
        toolId: 'gemini-canvas',
        action: {
          tr: 'Özetleri tek sayfalık etkileşimli test veya bilgi kartına dönüştür.',
          en: 'Turn notes into interactive practice quizzes or flashcards.',
        },
      },
    ],
    externalTip: {
      tr: 'Uzun vadeli kişisel not arşivi ve bağlantı grafiği için Obsidian gibi yerel bir not aracıyla destekle.',
      en: 'Pair with a local-first tool like Obsidian for long-term linked knowledge notes.',
    },
  },
  {
    id: 'analyst-sql-portfolio',
    role: 'data',
    title: {
      tr: 'Kurulumsuz SQL & Portföy Dashboard Kiti',
      en: 'Zero-Install SQL & Portfolio Dashboard Kit',
    },
    goal: {
      tr: 'Kendi bilgisayarında veritabanı kurmadan gerçek veri setiyle SQL pratiği yapıp paylaşılabilir canlı pano çıkarmak.',
      en: 'Practice SQL on real datasets without installing a database and publish a shareable interactive dashboard.',
    },
    steps: [
      {
        toolId: 'kaggle',
        action: {
          tr: 'Temiz veya gerçekçi bir CSV/veri seti indir (istersen notebook’ta incele).',
          en: 'Download a realistic CSV dataset (optionally explore in a notebook).',
        },
      },
      {
        toolId: 'bigquery-sandbox',
        action: {
          tr: 'Kartsız ortamda tabloyu yükleyip aylık 1 TiB kotayla SQL sorguları yaz.',
          en: 'Load the table without a card and write SQL within the 1 TiB/mo free tier.',
        },
      },
      {
        toolId: 'looker-studio',
        action: {
          tr: 'Sorgu sonucunu web’de paylaşılabilir etkileşimli KPI panosuna bağla.',
          en: 'Connect results to a live, shareable KPI dashboard.',
        },
      },
    ],
    externalTip: {
      tr: 'İş başvurularında BigQuery tablolarının 60 gün silinme kuralını unutma; Türkiye piyasasında Excel + Power BI ile mutlaka eşleştir.',
      en: 'Remember BigQuery Sandbox expires tables after 60 days. Pair portfolio work with Excel and Power BI for broader job-market fit.',
    },
  },
  {
    id: 'dev-idea-to-live',
    role: 'dev',
    title: {
      tr: 'Fikirden Canlı Uygulamaya (Vibe Coding) Kiti',
      en: 'Idea-to-Live App (Vibe Coding) Kit',
    },
    goal: {
      tr: 'Tek başına bir hafta sonu projesini arayüz taslağından canlı veritabanlı web uygulamasına taşımak.',
      en: 'Take a weekend project from UI concept to a deployed web app with authentication and database.',
    },
    steps: [
      {
        toolId: 'google-stitch',
        action: {
          tr: 'Metin tarifinden ilk ekran düzenini ve HTML/CSS başlangıcını üret.',
          en: 'Generate initial screen layouts and starter frontend markup from a prompt.',
        },
      },
      {
        toolId: 'google-antigravity',
        action: {
          tr: 'Ajan destekli ortamda proje mimarisini, mantığı ve testleri kur.',
          en: 'Build architecture, application logic, and tests in the agent-first environment.',
        },
      },
      {
        toolId: 'firebase',
        action: {
          tr: 'Spark ücretsiz planla Auth, Firestore ve Hosting’i kartsız canlıya al.',
          en: 'Ship auth, Firestore, and hosting free on the Spark plan without a card.',
        },
      },
    ],
    externalTip: {
      tr: 'Sunucu taraflı fonksiyon gerekirse Firebase Spark kısıtlıdır; Cloud Run (kart ister) veya alternatif serverless katmanı planla.',
      en: 'Cloud Functions are excluded from Firebase Spark; plan for Cloud Run (billing account required) or an external serverless tier.',
    },
  },
  {
    id: 'creator-low-budget-video',
    role: 'creator',
    title: {
      tr: 'Düşük Bütçeli Video, Görsel & Müzik Kiti',
      en: 'Low-Budget Video, Visual & Music Kit',
    },
    goal: {
      tr: 'Konu doğrulamasından arka plan müziğine kadar hızlı kısa video/Reels içerik taslağı çıkarmak.',
      en: 'Move from topic validation to visuals, short scenes, and backing audio for social content.',
    },
    steps: [
      {
        toolId: 'google-trends',
        action: {
          tr: 'Bölgesel yükselen arama ilgilerini ve mevsimsel soruları doğrula.',
          en: 'Validate rising regional search interest and seasonal questions.',
        },
      },
      {
        toolId: 'gemini-deep-research',
        action: {
          tr: 'Kaynakçalı senaryo arka planı ve doğrulanabilir bilgi listesi çıkar.',
          en: 'Generate a cited background brief and fact-checked script points.',
        },
      },
      {
        toolId: 'google-flow',
        action: {
          tr: 'Karakter/stil tutarlı görsel ve kısa AI video kliplerini üret (eski Whisk dahil).',
          en: 'Create style-consistent images and short AI clips (includes former Whisk features).',
        },
      },
      {
        toolId: 'google-flow-music',
        action: {
          tr: 'Sahneye uygun özgün arka plan müziği veya beat taslağı oluştur.',
          en: 'Draft tailored backing music or beats for the cut.',
        },
      },
    ],
    externalTip: {
      tr: 'Gerçek kurgu, ritim, altyazı ve ses miksajı için DaVinci Resolve (ücretsiz) veya CapCut hâlâ şart.',
      en: 'DaVinci Resolve (free) or CapCut is still essential for pacing, captions, color, and audio mixing.',
    },
  },
  {
    id: 'freelance-portfolio-showcase',
    role: 'design',
    title: {
      tr: 'Freelancer Hızlı Vitrin & Prototip Kiti',
      en: 'Freelancer Quick Showcase & Prototype Kit',
    },
    goal: {
      tr: 'Maliyet çıkarmadan temiz tipografili, hızlı açılan bir hizmet veya portföy sitesi yayınlamak.',
      en: 'Launch a clean, fast-loading portfolio or service page with zero hosting fees.',
    },
    steps: [
      {
        toolId: 'google-stitch',
        action: {
          tr: 'İlk sayfa hiyerarşisini ve bölüm düzenini hızla test et.',
          en: 'Rapidly test landing hierarchy and section structure.',
        },
      },
      {
        toolId: 'google-fonts',
        action: {
          tr: 'Açık kaynak, Türkçe karakter desteği sağlam font eşleşmesi seç.',
          en: 'Pick a readable, open-source font pairing with full glyph coverage.',
        },
      },
      {
        toolId: 'google-sites',
        action: {
          tr: 'Basit bir vitrin için reklamsız ücretsiz siteyi yayına al.',
          en: 'Publish a quick, ad-free showcase site at no cost.',
        },
      },
      {
        toolId: 'pagespeed-insights',
        action: {
          tr: 'Mobil hız, erişilebilirlik ve temel SEO skorlarını kontrol et.',
          en: 'Audit mobile performance, accessibility, and baseline SEO.',
        },
      },
    ],
    externalTip: {
      tr: 'Özel marka kimliği, çok sayfalı tasarım sistemi ve baskı/vektör işleri için Figma veya Canva/Affinity gerekir.',
      en: 'Use Figma for full design systems and pixel-accurate branding work beyond quick prototypes.',
    },
  },
  {
    id: 'growth-bi-pulse',
    role: 'data',
    title: {
      tr: 'SEO, Trafik & Pazar Nabzı Kiti',
      en: 'SEO, Traffic & Market Pulse Kit',
    },
    goal: {
      tr: 'Kendi web sitenin veya içerik kanalının arama görünürlüğünü ve dönüşümünü tek panoda izlemek.',
      en: 'Monitor search visibility, site behavior, and market trends inside one unified reporting loop.',
    },
    steps: [
      {
        toolId: 'google-trends',
        action: {
          tr: 'Kategori ve anahtar kelimelerdeki göreceli ilgi değişimini takip et.',
          en: 'Track relative interest shifts across topics and regions.',
        },
      },
      {
        toolId: 'search-console',
        action: {
          tr: 'Sitenin gerçek arama sorgularını, gösterimlerini ve indeks hatalarını ölç.',
          en: 'Inspect real search queries, impressions, and indexing issues.',
        },
      },
      {
        toolId: 'google-analytics-4',
        action: {
          tr: 'Ziyaretçi akışını ve önemli etkileşim/dönüşüm olaylarını kaydet.',
          en: 'Record engagement flows and key conversion events.',
        },
      },
      {
        toolId: 'looker-studio',
        action: {
          tr: 'Search Console ve GA4 verisini sade tek sayfalık aylık raporda birleştir.',
          en: 'Blend Search Console and GA4 into a single monthly report.',
        },
      },
    ],
    externalTip: {
      tr: 'Küçük ve çerezsiz bir kişisel blog için GA4 yerine Cloudflare Web Analytics veya Plausible daha az kurulum ister.',
      en: 'For small cookie-free sites, Cloudflare Web Analytics or Plausible is far simpler than GA4.',
    },
  },
];
