import type { ToolItem } from '../types/catalog';

export const TOOLS: ToolItem[] = [
  // 1. RESEARCH & KNOWLEDGE (5)
  {
    id: 'notebooklm',
    name: 'NotebookLM',
    url: 'https://notebooklm.google.com',
    category: 'research',
    roles: ['student', 'data', 'creator'],
    pricingTier: 'freemium',
    cardRequired: false,
    sufficiency: 'standalone_pro',
    status: 'active',
    lastVerified: '2026-12-31',
    summary: {
      tr: 'Yüklediğin PDF, slayt, YouTube linki ve ses kayıtlarına sıkı sıkıya bağlı kalarak özet, zihin haritası ve podcast üretir.',
      en: 'Grounds answers strictly in your uploaded PDFs, slides, YouTube links, and audio—generating guides, mind maps, and audio overviews.',
    },
    freeReality: {
      tr: 'Ücretsiz planda bile çok güçlü: 100 defter, defter başı 50 kaynak (500 bin kelime / 200 MB) ve sesli özet dahil. Kota 5 saatte bir yenilenir; AI Pro 500 defter, 300 kaynak ve 4x kota açar.',
      en: 'Very usable free: 100 notebooks, 50 sources per notebook (500k words / 200 MB), including audio overviews on a 5-hour rolling quota. AI Pro expands to 500 notebooks, 300 sources, and 4x quota.',
    },
    replaces: ['ChatPDF', 'Humata', 'PDF.ai'],
    searchKeywords: {
      tr: ['pdf özet', 'pdfden podcast', 'ders notu', 'sınav çalışma', 'slayt özet', 'halüsinasyonsuz', 'sesli özet', 'kaynaklı'],
      en: ['pdf summary', 'pdf to podcast', 'study guide', 'audio overview', 'lecture slides', 'grounded ai', 'source cited'],
    },
    useCases: {
      tr: [
        'Vize/final öncesi 10 PDF slaytı tek deftere atıp çelişkisiz soru-cevap ve Türkçe sesli özet çıkarmak.',
        'Bir makalenin veya raporun yalnızca belirlediğin kaynaklardan alıntılı özetini hazırlamak.',
        'Uzun YouTube derslerini transkript olarak yükleyip hızlı çalışma kılavuzu oluşturmak.',
      ],
      en: [
        'Combine 10 lecture PDFs into one notebook to generate grounded Q&A and audio overviews.',
        'Summarize dense reports with inline citations restricted strictly to your uploaded files.',
        'Ingest long YouTube lectures to turn them into structured exam study guides.',
      ],
    },
    honestLimit: {
      tr: 'Kalıcı kişisel bilgi arşivi ve notlar arası serbest grafik düzeni için yetersiz kalır; uzun vadeli hafıza için Obsidian gibi yerel bir not sistemiyle destekle.',
      en: 'Not built as a permanent networked knowledge vault; pair with a local-first tool like Obsidian for long-term linked notes.',
    },
    pairsWith: ['google-scholar', 'gemini-canvas', 'google-pinpoint'],
  },
  {
    id: 'gemini-deep-research',
    name: 'Gemini Deep Research',
    url: 'https://gemini.google.com',
    category: 'research',
    roles: ['student', 'data', 'creator'],
    pricingTier: 'ai_pro_recommended',
    cardRequired: false,
    sufficiency: 'standalone_mid',
    status: 'active',
    lastVerified: '2026-12-31',
    summary: {
      tr: 'Onlarca web sayfasını otonom tarayıp kaynakçalı, yapılandırılmış uzun araştırma raporu hazırlar.',
      en: 'Autonomously browses dozens of web pages and compiles structured, citation-backed research reports.',
    },
    freeReality: {
      tr: 'Ücretsiz hesapta standart 5 saatlik hesaplama kotasını çok hızlı tüketir. Düzenli derin araştırma yapacaksan AI Pro (4x kota) ciddi fark yaratır.',
      en: 'Free accounts hit the rolling 5-hour compute limit quickly on heavy runs. AI Pro (4x quota) is practically needed for regular deep research.',
    },
    replaces: ['Perplexity Pro', 'Elicit'],
    searchKeywords: {
      tr: ['derin araştırma', 'literatür raporu', 'pazar araştırması', 'kaynakçalı rapor', 'rakip analizi', 'senaryo araştırma'],
      en: ['deep research', 'market research', 'cited report', 'competitor analysis', 'web synthesis', 'fact check'],
    },
    useCases: {
      tr: [
        'Yeni bir sektör, ürün veya ödev konusu için kaynaklı karşılaştırma raporu çıkarmak.',
        'Video veya blog senaryosu öncesinde dağınık web kaynaklarını tek özet tabloda toplamak.',
        'Rapor çıktısını tek tıkla Docs veya Canvas’a aktarıp etkileşimli sunuma çevirmek.',
      ],
      en: [
        'Produce comparative briefs on a new market, product, or academic topic with citations.',
        'Gather background facts before writing a video script or long-form article.',
        'Export findings straight into Docs or Canvas to refine into shareable outputs.',
      ],
    },
    honestLimit: {
      tr: 'Ücretli akademik veritabanları (IEEE, Scopus vb.) ve canlı özel piyasa verilerine giremez; akademik doğrulukta Scholar ile çift kontrol şarttır.',
      en: 'Cannot read paywalled academic databases (IEEE, Scopus, etc.); always cross-check critical citations against Google Scholar.',
    },
    pairsWith: ['google-scholar', 'notebooklm', 'gemini-canvas'],
  },
  {
    id: 'google-scholar',
    name: 'Google Scholar',
    url: 'https://scholar.google.com',
    category: 'research',
    roles: ['student', 'data'],
    pricingTier: 'free',
    cardRequired: false,
    sufficiency: 'standalone_pro',
    status: 'active',
    lastVerified: '2026-12-31',
    summary: {
      tr: 'Hakemli makale, tez, kitap ve atıf zincirlerini doğrudan tarayan klasik akademik arama motoru.',
      en: 'Dedicated academic search engine covering peer-reviewed papers, theses, books, and citation graphs.',
    },
    freeReality: {
      tr: 'Tamamen ücretsizdir; abonelik, kredi kartı veya günlük sorgu limiti yoktur.',
      en: 'Completely free with no subscription, credit card, or daily query quota.',
    },
    replaces: ['Semantic Scholar', 'Scopus'],
    searchKeywords: {
      tr: ['akademik makale', 'tez arama', 'atıf', 'kaynakça', 'apa', 'literatür tarama', 'ödev kaynak'],
      en: ['academic paper', 'thesis', 'citation', 'bibliography', 'apa', 'literature review', 'scholarly'],
    },
    useCases: {
      tr: [
        'Ödev ve tezlerde tek tıkla APA/MLA/BibTeX kaynakça formatı kopyalamak.',
        '“Alıntılanma” sayısı ve yıl filtresiyle güvenilir temel makaleleri ayırt etmek.',
        'Bulunan açık erişim PDF’leri indirip NotebookLM’de özetlemek.',
      ],
      en: [
        'Copy ready-made APA, MLA, or BibTeX citations in one click.',
        'Filter by publication year and citation count to spot foundational studies.',
        'Pull open-access PDFs and feed them into NotebookLM for grounded synthesis.',
      ],
    },
    honestLimit: {
      tr: 'Gelişmiş sistematik tarama filtreleri zayıftır ve pek çok makale yayıncı ödeme duvarındadır. Dergi kalitesini ayrıca kontrol et; tam referans yönetimi için Zotero ekle.',
      en: 'Lacks structured systematic-review filters and many results sit behind publisher paywalls. Pair with Zotero for real reference management.',
    },
    pairsWith: ['notebooklm', 'gemini-deep-research', 'google-pinpoint'],
  },
  {
    id: 'google-pinpoint',
    name: 'Google Pinpoint',
    url: 'https://journaliststudio.google.com/pinpoint/',
    category: 'research',
    roles: ['student', 'data', 'creator'],
    pricingTier: 'free',
    cardRequired: false,
    sufficiency: 'standalone_mid',
    status: 'active',
    hiddenGem: true,
    lastVerified: '2026-12-31',
    summary: {
      tr: 'Yüzlerce PDF, taranmış görsel ve ses kaydında OCR, transkript ve kişi/kurum eşleştirmesi yapan araştırmacı aracı.',
      en: 'Research workspace that runs OCR, transcription, and entity extraction across hundreds of PDFs, images, and audio files.',
    },
    freeReality: {
      tr: 'Google Journalist Studio kapsamında ücretsizdir. Büyük koleksiyonlar için erişim talebi gerekebilir; bireysel kullanımda kart istemez.',
      en: 'Free under Google Journalist Studio with no credit card required; very large team archives may need access approval.',
    },
    replaces: ['Adobe OCR', 'Otter.ai'],
    searchKeywords: {
      tr: ['ocr', 'taranmış pdf', 'ses kaydı metne çevir', 'transkript', 'belge arşiv', 'gazetecilik', 'toplu arama'],
      en: ['ocr', 'scanned pdf', 'audio transcription', 'journalism', 'document archive', 'entity search'],
    },
    useCases: {
      tr: [
        'Taranmış eski PDF veya ders kitabı fotoğraflarında kelime ve konu araması yapmak.',
        'Röportaj ya da uzun ders ses kayıtlarını ücretsiz metne dökmek.',
        'Aynı isim/kurumun geçtiği onlarca belgeyi otomatik gruplamak.',
      ],
      en: [
        'Make scanned archival PDFs and photographed notes searchable via OCR.',
        'Transcribe interviews and long recorded lectures without paid minutes.',
        'Automatically highlight recurring people, places, and organizations across documents.',
      ],
    },
    honestLimit: {
      tr: 'NotebookLM kadar sohbet/sentez odaklı değildir; asıl gücü dağınık ham arşiv taraması ve transkripttir.',
      en: 'Built for archival discovery and transcription, not conversational Q&A—move key findings to NotebookLM for synthesis.',
    },
    pairsWith: ['notebooklm', 'google-scholar'],
  },
  {
    id: 'gemini-gems',
    name: 'Gemini Gems',
    url: 'https://gemini.google.com/gems/view',
    category: 'research',
    roles: ['student', 'dev', 'data', 'creator', 'design'],
    pricingTier: 'freemium',
    cardRequired: false,
    sufficiency: 'standalone_mid',
    status: 'active',
    lastVerified: '2026-12-31',
    summary: {
      tr: 'Sabit talimat ve bilgi dosyalarıyla tekrarlayan işler için özel mini asistanlar (ve küçük ajan akışları) kurmanı sağlar.',
      en: 'Create custom reusable AI assistants with persistent instructions and reference files for recurring workflows.',
    },
    freeReality: {
      tr: 'Temel Gems kurulumu ücretsiz planda çalışır; ancak geniş bilgi dosyaları, ileri muhakeme modelleri ve yoğun kullanımda AI Pro kotası belirgin avantaj sağlar.',
      en: 'Basic Gems work on the free tier, while large reference attachments, stronger reasoning models, and heavy usage benefit strongly from AI Pro.',
    },
    replaces: ['Custom GPTs (OpenAI Plus)'],
    legacyAliases: ['Opal', 'Google Opal'],
    legacyNote: {
      tr: 'Eski Google Opal (mini-uygulama deneyi) bağımsız servis olarak kapatıldı; benzer talimatlı mini-ajan akışları Gemini ve Gems içine taşındı.',
      en: 'Google Opal was sunsetted as a standalone service; its guided mini-agent workflows transitioned into Gemini and Gems.',
    },
    searchKeywords: {
      tr: ['özel asistan', 'custom gpt', 'prompt şablonu', 'mini ajan', 'workflow otomasyon', 'kişisel koç'],
      en: ['custom assistant', 'custom gpt', 'prompt template', 'mini agent', 'reusable bot', 'persona'],
    },
    useCases: {
      tr: [
        '“C# kodumu acımasızca eleştiren hoca” veya “CV/İş analisti mülakat koçu” gibi kalıcı asistanlar oluşturmak.',
        'Her sosyal medya gönderisi için marka tonunu ezberleyen metin editörü kurmak.',
        'Tekrar eden ödev/rapor şablonlarını aynı formatta ürettirmek.',
      ],
      en: [
        'Build persistent reviewers like a strict C# code tutor or business-analyst interview coach.',
        'Lock in a brand voice for repeatable social captions or newsletter drafts.',
        'Standardize recurring report formats without repasting long prompts.',
      ],
    },
    honestLimit: {
      tr: 'Dış API’lere otomatik webhook/zap atıp tam otonom iş otomasyonu çalıştırmaz; çok adımlı gerçek otomasyon için n8n veya Make gerekir.',
      en: 'Cannot run true event-driven webhook automations across third-party apps; use n8n, Make, or Apps Script for live integrations.',
    },
    pairsWith: ['gemini-canvas', 'gemini-deep-research', 'google-apps-script'],
  },

  // 2. CODING, AI & CLOUD (6)
  {
    id: 'google-antigravity',
    name: 'Google Antigravity',
    url: 'https://antigravity.google',
    category: 'dev',
    roles: ['dev', 'data'],
    pricingTier: 'freemium',
    cardRequired: false,
    sufficiency: 'standalone_pro',
    status: 'active',
    lastVerified: '2026-12-31',
    summary: {
      tr: 'Masaüstü uygulaması, IDE eklentisi ve CLI ile dosya düzenleyip terminal ve tarayıcı çalıştıran ajan-öncelikli geliştirme platformu.',
      en: 'Agent-first development platform (desktop app, IDE extensions, CLI, SDK) that edits code, runs commands, and verifies in a browser.',
    },
    freeReality: {
      tr: 'Bireysel geliştiriciler macOS, Windows ve Linux’ta ücretsiz indirebilir; ancak standart model/kota limitleri sınırlıdır. İleri modeller (Neon/Carbon) ve geniş kota için AI Pro/Ultra veya kişisel API anahtarı gerekir.',
      en: 'Free to install for individuals on macOS, Windows, and Linux with standard limits. Flagship models (Neon/Carbon) and higher quotas require paid AI Pro/Ultra or your own API key.',
    },
    replaces: ['Cursor Pro', 'Windsurf', 'GitHub Copilot'],
    legacyAliases: ['Jules', 'Google Jules', 'Firebase Studio', 'Project IDX'],
    legacyNote: {
      tr: 'Eski asenkron kod ajanı Google Jules kapatılarak yetenekleri Antigravity’ye taşındı; Firebase Studio projeleri de Antigravity veya AI Studio’ya yönlendirildi.',
      en: 'Google Jules was sunsetted with its async agent framework folded into Antigravity; Firebase Studio projects migrated to Antigravity and AI Studio.',
    },
    searchKeywords: {
      tr: ['vibe coding', 'ai ide', 'kodlama ajanı', 'otonom kod', 'uygulama yapma', 'cursor alternatifi', 'terminal'],
      en: ['vibe coding', 'ai ide', 'coding agent', 'autonomous coding', 'cursor alternative', 'fullstack'],
    },
    useCases: {
      tr: [
        'Sıfırdan web uygulaması, API veya veri scripti kurup test ve tarayıcı kontrolüyle doğrulamak.',
        'Mevcut bir GitHub reposunda hata ayıklama, refactoring ve README/dokümantasyon üretmek.',
        'Kod yazma hızını artırırken mimari planlamayı kontrol altında tutmak.',
      ],
      en: [
        'Scaffold full web apps, APIs, or data scripts and verify them with live tests and browser checks.',
        'Debug, refactor, and document existing repositories in a multi-agent workflow.',
        'Pair planning and execution flows to keep complex changes maintainable.',
      ],
    },
    honestLimit: {
      tr: 'Temel yazılım mimarisi, güvenlik ve veri gizliliği kontrolü hâlâ sende olmalı; karmaşık 3B oyun motorları için Unity veya Godot kullanmalısın.',
      en: 'Architecture, security review, and data integrity still require human judgment; use Unity or Godot for heavy 3D game development.',
    },
    pairsWith: ['google-ai-studio', 'google-stitch', 'firebase'],
  },
  {
    id: 'google-ai-studio',
    name: 'Google AI Studio',
    url: 'https://aistudio.google.com',
    category: 'dev',
    roles: ['dev', 'data'],
    pricingTier: 'freemium',
    cardRequired: false,
    sufficiency: 'standalone_pro',
    status: 'active',
    lastVerified: '2026-12-31',
    summary: {
      tr: 'Gemini modelleriyle hızlı prototip, sistem prompt testi ve ücretsiz API anahtarı alabileceğin geliştirici tezgâhı.',
      en: 'Fast web workbench for testing Gemini models, tuning system prompts, and generating developer API keys.',
    },
    freeReality: {
      tr: 'Flash modellerde cömert ücretsiz deneme kotası sunar (~15 RPM / 1.500 RPD civarı, modele göre değişir). Kritik uyarı: Ücretsiz katmandaki promptlar ürün geliştirme için incelenebilir — hassas/kişisel veri girme!',
      en: 'Generous prototyping quota on Flash models (~15 RPM / 1,500 RPD depending on model). Privacy warning: free-tier prompts may be reviewed to improve products—never paste sensitive data.',
    },
    replaces: ['OpenAI Playground', 'Anthropic Workbench'],
    legacyAliases: ['Firebase Studio', 'MakerSuite'],
    legacyNote: {
      tr: 'Firebase Studio’nun tarayıcı içi hızlı uygulama akışları AI Studio ve Antigravity tarafına taşındı.',
      en: 'Browser-based prototyping workflows from Firebase Studio transitioned into AI Studio and Antigravity.',
    },
    searchKeywords: {
      tr: ['gemini api', 'ücretsiz api', 'prompt test', 'json çıktı', 'prototip', 'ai geliştirme'],
      en: ['gemini api', 'free api key', 'prompt engineering', 'structured output', 'llm playground'],
    },
    useCases: {
      tr: [
        'Uygulamana bağlamadan önce yapılandırılmış JSON çıktısını ve prompt performansını ölçmek.',
        'Kendi hobi/okul projelerin için ücretsiz Gemini API anahtarı üretmek.',
        'Ses, görsel ve video girdilerini çok modlu (multimodal) olarak test etmek.',
      ],
      en: [
        'Benchmark structured JSON outputs and prompt behavior before integrating into production code.',
        'Generate a free-tier Gemini API key for student or side projects.',
        'Test multimodal audio, image, and video inputs side by side.',
      ],
    },
    honestLimit: {
      tr: 'Gizlilik garantisi (eğitime kullanılmama) yalnızca ücretli API faturalamasında geçerlidir; gerçek müşteri/öğrenci kişisel verisini ücretsiz katmana gönderme.',
      en: 'No-training privacy guarantees apply only to paid API billing; never send real personal or client data on the free tier.',
    },
    pairsWith: ['google-antigravity', 'firebase', 'google-colab'],
  },
  {
    id: 'firebase',
    name: 'Firebase',
    url: 'https://firebase.google.com',
    category: 'dev',
    roles: ['dev'],
    pricingTier: 'cloud_free',
    cardRequired: false,
    sufficiency: 'standalone_pro',
    status: 'active',
    lastVerified: '2026-12-31',
    summary: {
      tr: 'Hazır kullanıcı girişi (Auth), NoSQL veritabanı (Firestore) ve statik barındırma (Hosting) sunan uygulama arka ucu.',
      en: 'Managed backend suite providing authentication, Firestore NoSQL database, and fast static hosting.',
    },
    freeReality: {
      tr: 'Spark planı kredi kartı istemez: 1 GiB Firestore, günde 50 bin okuma / 20 bin yazma, 10 GB Hosting (360 MB/gün transfer) ve 50 bin Auth kullanıcısı. Kısıt: Cloud Functions ücretsiz Spark’ta yoktur.',
      en: 'Spark free tier needs no card: 1 GiB Firestore, 50k reads/20k writes daily, 10 GB Hosting (360 MB/day transfer), and 50k Auth MAUs. Caveat: Cloud Functions require paid Blaze billing.',
    },
    replaces: ['Supabase', 'Auth0'],
    searchKeywords: {
      tr: ['veritabanı', 'kullanıcı girişi', 'hosting', 'ücretsiz backend', 'uygulama yayınlama', 'firestore', 'auth'],
      en: ['backend', 'authentication', 'firestore', 'nosql', 'free hosting', 'app deploy', 'baas'],
    },
    useCases: {
      tr: [
        'Öğrenci veya MVP projelerine 15 dakikada Google/e-posta girişi eklemek.',
        'Küçük web/mobil uygulamaların verilerini sunucu yönetmeden Firestore’da tutmak.',
        'Güvenlik kurallarını (Security Rules) yazıp uygulamayı hızlıca yayına almak.',
      ],
      en: [
        'Add Google or email login to an MVP in minutes without running an auth server.',
        'Persist app state in Firestore with zero server maintenance.',
        'Pair with strict Security Rules to host small production web projects.',
      ],
    },
    honestLimit: {
      tr: 'İlişkisel SQL sorguları ve karmaşık raporlama için hantal kalır; ilişkisel veri ağırlıklı işlerde PostgreSQL / Supabase çok daha temizdir.',
      en: 'Awkward for relational joins and heavy SQL reporting; prefer PostgreSQL / Supabase for relational data models.',
    },
    pairsWith: ['google-antigravity', 'google-stitch', 'cloud-run'],
  },
  {
    id: 'google-colab',
    name: 'Google Colab',
    url: 'https://colab.research.google.com',
    category: 'dev',
    roles: ['dev', 'data', 'student'],
    pricingTier: 'freemium',
    cardRequired: false,
    sufficiency: 'standalone_mid',
    status: 'active',
    lastVerified: '2026-12-31',
    summary: {
      tr: 'Bilgisayarına Python/CUDA kurmadan tarayıcıda Jupyter Notebook çalıştırıp Google Drive’a bağlayan bulut ortamı.',
      en: 'Zero-setup browser Jupyter notebooks synced with Google Drive for Python, data work, and machine learning.',
    },
    freeReality: {
      tr: 'Ücretsiz T4 GPU erişimi vardır ama garanti değildir; yoğun saatlerde düşebilir. Oturum en fazla 12 saat sürer ve ~90 dakika boşta kalınca bağlantısı kesilip bellek sıfırlanır.',
      en: 'Free T4 GPU access is best-effort and not guaranteed during peak load. Sessions cap at 12 hours and disconnect after ~90 minutes idle, wiping local runtime files.',
    },
    replaces: ['Local Jupyter', 'Paperspace'],
    searchKeywords: {
      tr: ['python', 'jupyter', 'ücretsiz gpu', 'makine öğrenmesi', 'veri analizi', 'pandas', 'colab'],
      en: ['python', 'jupyter', 'free gpu', 'machine learning', 'pandas', 'notebook', 'cuda'],
    },
    useCases: {
      tr: [
        'Düşük donanımlı bir dizüstüyle Pandas, Matplotlib ve scikit-learn ödevlerini çalıştırmak.',
        'GitHub veya Drive üzerindeki notebook’u ekip arkadaşlarına tek linkle paylaşmak.',
        'Küçük yapay zeka modellerini hızlıca test etmek.',
      ],
      en: [
        'Run pandas, matplotlib, and scikit-learn coursework on any laptop without local installs.',
        'Share reproducible notebooks via Drive or GitHub with one link.',
        'Prototype small ML fine-tunes or inference scripts quickly.',
      ],
    },
    honestLimit: {
      tr: 'Uzun ve kesintisiz model eğitimi veya kalıcı üretim servisleri için uygun değildir; büyük projede yerel VS Code / venv veya kiralık bulut GPU gerekir.',
      en: 'Unreliable for long uninterrupted training or production jobs; switch to local Python or dedicated GPU instances for serious training.',
    },
    pairsWith: ['kaggle', 'bigquery-sandbox', 'google-ai-studio'],
  },
  {
    id: 'google-apps-script',
    name: 'Google Apps Script',
    url: 'https://script.google.com',
    category: 'dev',
    roles: ['dev', 'data'],
    pricingTier: 'free',
    cardRequired: false,
    sufficiency: 'standalone_mid',
    status: 'active',
    hiddenGem: true,
    lastVerified: '2026-12-31',
    summary: {
      tr: 'Sheets, Docs, Forms ve Gmail arasında küçük JavaScript otomasyonları ve özel formüller yazmanı sağlar.',
      en: 'Serverless JavaScript automation that glues together Sheets, Docs, Forms, Drive, and Gmail.',
    },
    freeReality: {
      tr: 'Tamamen ücretsizdir. Kişisel Gmail kotası: çalışma başı 6 dk, günde toplam 90 dk tetikleyici, günde 20 bin URL fetch ve günde 100 e-posta alıcısı (Workspace’te daha yüksektir).',
      en: 'Completely free. Consumer account caps: 6 min per run, 90 min/day triggers, 20k URL fetches/day, and 100 email recipients/day (higher on Workspace).',
    },
    replaces: ['Zapier', 'Make'],
    searchKeywords: {
      tr: ['otomasyon', 'excel makro', 'sheets script', 'otomatik mail', 'form otomasyon', 'zapier alternatifi'],
      en: ['automation', 'sheets macro', 'email automation', 'zapier alternative', 'google workspace script'],
    },
    useCases: {
      tr: [
        'Bir Google Form doldurulduğunda otomatik özet PDF üretip onay maili göndermek.',
        'Her sabah belirli bir API’den döviz veya fiyat çekip Sheets tablosuna yazmak.',
        'Tekrar eden rapor temizliği ve dosya isimlendirme işlerini tek düğmeye bağlamak.',
      ],
      en: [
        'Auto-generate a summary PDF and confirmation email whenever a Google Form is submitted.',
        'Fetch daily exchange rates or public API data straight into Google Sheets.',
        'Automate recurring sheet cleanup, formatting, and Drive file sorting.',
      ],
    },
    honestLimit: {
      tr: 'Yüksek trafikli web servisi veya 6 dakikayı aşan veri işleme işleri için tasarlanmamıştır; kapsamlı entegrasyonda Cloud Run veya Python tercih et.',
      en: 'Not suited for heavy web backends or jobs exceeding 6 minutes; graduate to Cloud Run or a dedicated backend service.',
    },
    pairsWith: ['appsheet', 'looker-studio', 'google-ai-studio'],
  },
  {
    id: 'cloud-run',
    name: 'Google Cloud Run',
    url: 'https://cloud.google.com/run',
    category: 'dev',
    roles: ['dev'],
    pricingTier: 'cloud_free',
    cardRequired: true,
    sufficiency: 'standalone_pro',
    status: 'active',
    lastVerified: '2026-12-31',
    summary: {
      tr: 'İstediğin dildeki (Python, C#/.NET, Node) Docker konteynerini sıfıra ölçeklenen (scale-to-zero) şekilde yayınlar.',
      en: 'Serverless container platform that runs any language (Python, .NET, Node) and scales down to zero when idle.',
    },
    freeReality: {
      tr: 'Aylık kalıcı ücretsiz kota çok geniştir (2M istek, 180k vCPU-sn, 360k GB-sn, 1 GB ABD çıkış). Kritik uyarı: Hesabı açmak için kredi kartı/faturalama gerekir; bütçe uyarısı kurmadan bırakma!',
      en: 'Generous Always Free tier (2M requests, 180k vCPU-s, 360k GB-s, 1 GB US egress monthly). Important: requires a billing account/card—always set budget alerts.',
    },
    replaces: ['Heroku', 'Render', 'Railway'],
    searchKeywords: {
      tr: ['docker', 'api deploy', 'sunucu', 'c# api yayınla', 'python api', 'serverless', 'heroku alternatifi'],
      en: ['docker', 'container', 'serverless api', 'heroku alternative', 'dotnet deploy', 'microservices'],
    },
    useCases: {
      tr: [
        'C#/.NET, FastAPI veya Node.js mikro servisini boşta para yakmadan canlıya almak.',
        'Firebase Hosting arkasına özel sunucu taraflı mantık ve webhook eklemek.',
        'Portföy projeleri için gerçek HTTPS uç noktaları (API) yayınlamak.',
      ],
      en: [
        'Deploy .NET, FastAPI, or Node services without paying for idle servers.',
        'Host custom webhooks and backend APIs alongside Firebase.',
        'Run portfolio REST APIs with automatic HTTPS and scaling.',
      ],
    },
    honestLimit: {
      tr: 'Kredi kartı zorunluluğu ve beklenmedik trafik/egress maliyeti riski vardır. Yeni başlayanlar için ilk aşamada kart istemeyen Firebase veya Render/GitHub Pages daha güvenlidir.',
      en: 'Requires a credit card and carries surprise-bill risk on traffic spikes. Beginners should start with card-free Firebase or static hosts first.',
    },
    pairsWith: ['firebase', 'google-antigravity', 'bigquery-sandbox'],
  },

  // 3. DATA, SQL & BI (4)
  {
    id: 'bigquery-sandbox',
    name: 'BigQuery Sandbox',
    url: 'https://cloud.google.com/bigquery/docs/sandbox',
    category: 'data',
    roles: ['data', 'student', 'dev'],
    pricingTier: 'free',
    cardRequired: false,
    sufficiency: 'standalone_mid',
    status: 'active',
    hiddenGem: true,
    lastVerified: '2026-12-31',
    summary: {
      tr: 'Bilgisayarına hiçbir şey kurmadan ve kart bağlamadan büyük veri setleri üzerinde gerçek bulut SQL sorgusu çalıştırmanı sağlar.',
      en: 'Run real cloud SQL queries over large public or uploaded datasets without local installs or a credit card.',
    },
    freeReality: {
      tr: 'Kredi kartı istemez: aylık 1 TiB sorgu işleme + 10 GiB aktif depolama ücretsiz. Kritik tuzak: Tablolar ve bölümler 60 gün sonra otomatik silinir ve streaming insert kapalıdır.',
      en: 'No credit card required: 1 TiB query processing/month and 10 GiB active storage free. Key caveat: tables auto-expire after 60 days and streaming inserts are disabled.',
    },
    replaces: ['Snowflake Trial', 'DataCamp SQL'],
    searchKeywords: {
      tr: ['ücretsiz sql', 'sql pratik', 'büyük veri', 'veritabanı pratik', 'kurulumsuz sql', 'veri analisti'],
      en: ['free sql', 'sql practice', 'cloud data warehouse', 'analytics sql', 'no install sql', 'bigquery'],
    },
    useCases: {
      tr: [
        'İş analistliği portföyü için Kaggle’dan indirilen milyon satırlık CSV’de SQL analizi yapmak.',
        'Kamuya açık Google veri setlerinde (ör. GA4 örnek e-ticaret verisi) JOIN/CTE/Window Function çalışmak.',
        'Sorgu sonuçlarını tek tıkla Looker Studio panosuna bağlamak.',
      ],
      en: [
        'Run SQL analytics on multi-million-row CSVs downloaded from Kaggle for portfolio case studies.',
        'Practice JOINs, CTEs, and window functions on public Google datasets.',
        'Pipe query outputs straight into Looker Studio dashboards.',
      ],
    },
    honestLimit: {
      tr: 'Kalıcı üretim ambarı değildir (60 gün silinme kuralı) ve Türkiye’deki iş ilanlarında MSSQL/PostgreSQL ile Excel bilgisi de ayrı olarak beklenir.',
      en: 'Not a permanent production warehouse due to the 60-day expiration; still learn PostgreSQL/MSSQL syntax alongside it.',
    },
    pairsWith: ['kaggle', 'looker-studio', 'google-colab'],
  },
  {
    id: 'looker-studio',
    name: 'Looker Studio',
    url: 'https://lookerstudio.google.com',
    category: 'data',
    roles: ['data', 'creator', 'student'],
    pricingTier: 'free',
    cardRequired: false,
    sufficiency: 'standalone_mid',
    status: 'active',
    lastVerified: '2026-12-31',
    summary: {
      tr: 'Sheets, BigQuery, GA4 ve Search Console verilerini sürükle-bırakla canlı, paylaşılabilir web panolarına çevirir.',
      en: 'Drag-and-drop dashboard builder turning Sheets, BigQuery, GA4, and Search Console into live web reports.',
    },
    freeReality: {
      tr: 'Tamamen ücretsizdir; sınırsız rapor ve link paylaşımı sunar. Ancak ücretli üçüncü taraf bağlayıcılar (Meta/Instagram Ads gibi) genelde Supermetrics vb. eklenti parası ister.',
      en: 'Completely free for unlimited reports and sharing. Caveat: non-Google connectors (e.g., Meta/TikTok Ads) usually require paid third-party add-ons.',
    },
    replaces: ['Tableau Public', 'Klipfolio'],
    searchKeywords: {
      tr: ['ücretsiz dashboard', 'veri görselleştirme', 'bi rapor', 'iş zekası', 'tableau alternatifi', 'power bi alternatifi', 'kpi pano'],
      en: ['free dashboard', 'data visualization', 'bi report', 'tableau alternative', 'power bi alternative', 'kpi dashboard'],
    },
    useCases: {
      tr: [
        'İş analistliği portföyüne tarayıcıdan tıklanabilen canlı bir satış/KPI panosu eklemek.',
        'Search Console ve GA4 metriklerini tek aylık rapor linkinde birleştirmek.',
        'Google Sheets’te tutulan bütçe veya stok tablosunu görsel yönetici özetine çevirmek.',
      ],
      en: [
        'Publish interactive portfolio dashboards recruiters can click through without downloads.',
        'Combine Search Console and GA4 metrics into one clean monthly report link.',
        'Turn Google Sheets trackers into visual executive summaries.',
      ],
    },
    honestLimit: {
      tr: 'Türkiye kurumsal iş analistliği piyasasında Power BI + Excel hâlâ ana standarttır; veri modelleme (DAX/Power Query) tarafı Power BI kadar güçlü değildir.',
      en: 'Power BI + Excel still dominates many corporate BI job markets (especially in Turkey) and offers stronger data modeling (DAX/Power Query).',
    },
    pairsWith: ['bigquery-sandbox', 'search-console', 'google-analytics-4'],
  },
  {
    id: 'kaggle',
    name: 'Kaggle',
    url: 'https://www.kaggle.com',
    category: 'data',
    roles: ['data', 'student', 'dev'],
    pricingTier: 'free',
    cardRequired: false,
    sufficiency: 'standalone_pro',
    status: 'active',
    lastVerified: '2026-12-31',
    summary: {
      tr: 'Açık veri seti kütüphanesi, yarışmalar, mikro kurslar ve haftalık ücretsiz çift GPU/TPU notebook ortamı.',
      en: 'Open dataset hub, ML competitions, bite-sized courses, and free weekly dual-GPU/TPU notebooks.',
    },
    freeReality: {
      tr: 'Tamamen ücretsizdir (telefon doğrulaması GPU için gerekir): haftada ~30 saat çift T4 GPU ve ~20 saat TPU, 12 saat oturum (20 dk boşta kapanır).',
      en: 'Completely free (phone verification needed for GPU): ~30 hrs/week dual T4 GPU and ~20 hrs/week TPU, up to 12 hr sessions (20 min idle timeout).',
    },
    replaces: ['DataCamp', 'Statista'],
    searchKeywords: {
      tr: ['veri seti', 'dataset', 'csv bul', 'ücretsiz gpu', 'veri bilimi kursu', 'sql eğitimi', 'makine öğrenmesi'],
      en: ['dataset', 'csv download', 'free gpu', 'data science', 'ml competitions', 'free sql course'],
    },
    useCases: {
      tr: [
        'Proje ve ödevler için temizlenmiş gerçek dünya CSV/JSON veri setleri bulmak.',
        'Kısa Pandas/SQL/ML mikro kurslarıyla temel atmak.',
        'Colab GPU kotası dolduğunda haftalık 30 saatlik çift T4 GPU’yu yedek olarak kullanmak.',
      ],
      en: [
        'Source realistic CSV and JSON datasets for analytics projects and coursework.',
        'Build practical foundations with short Pandas, SQL, and ML micro-courses.',
        'Use the weekly 30-hour dual T4 GPU quota when Colab accelerators are unavailable.',
      ],
    },
    honestLimit: {
      tr: 'Birçok veri seti önceden temizlenmiş olduğu için gerçek şirket verisinin dağınıklığını tam yansıtmaz; yarışma skorları tek başına üretim mühendisliği kanıtı değildir.',
      en: 'Many datasets are pre-cleaned and miss messy real-world ETL edge cases; competition scores do not automatically prove production readiness.',
    },
    pairsWith: ['bigquery-sandbox', 'google-colab', 'looker-studio'],
  },
  {
    id: 'appsheet',
    name: 'Google AppSheet',
    url: 'https://www.appsheet.com',
    category: 'data',
    roles: ['data', 'design'],
    pricingTier: 'freemium',
    cardRequired: false,
    sufficiency: 'prototype_boost',
    status: 'active',
    lastVerified: '2026-12-31',
    summary: {
      tr: 'Kod yazmadan bir Google Sheets tablosunu mobil/web envanter, sipariş veya saha takip uygulamasına dönüştürür.',
      en: 'No-code builder that turns Google Sheets into mobile and web inventory, tracking, or internal ops apps.',
    },
    freeReality: {
      tr: 'Dikkat — ücretsiz katman yalnızca kişisel prototip ve test içindir: en fazla 10 test kullanıcısı, canlıya yayınlama ve zamanlanmış otomatik botlar kapalıdır. Gerçek ekip kullanımı ücretli lisans ister.',
      en: 'Heads up — free tier is for prototyping/testing only: max 10 test users, no live deployment, and scheduled bots stay off. Team rollout requires paid licenses.',
    },
    replaces: ['Glide', 'Airtable Interface'],
    searchKeywords: {
      tr: ['kodsuz uygulama', 'no-code', 'sheets uygulama', 'stok takip', 'envanter app', 'saha takip'],
      en: ['no-code app', 'sheets to app', 'inventory tracker', 'internal tool', 'glide alternative'],
    },
    useCases: {
      tr: [
        'Küçük işletme veya öğrenci kulübü için hızlı bir stok/demirbaş prototipi göstermek.',
        'Google Forms verisini mobil kart görünümlü basit bir yönetim ekranına bağlamak.',
      ],
      en: [
        'Prototype an inventory or club tracking app directly on top of Google Sheets.',
        'Demo an internal ops workflow before investing in custom code.',
      ],
    },
    honestLimit: {
      tr: 'Müşteriye açık estetik uygulama veya ücretsiz canlı dağıtım için uygun değildir; ücretsiz dağıtım istiyorsan Apps Script Web App veya Firebase + React daha mantıklıdır.',
      en: 'Not suitable for consumer-facing design or free production rollouts; build with Firebase + web code if you need free live users.',
    },
    pairsWith: ['google-apps-script', 'looker-studio', 'firebase'],
  },

  // 4. VIDEO, IMAGE & AUDIO (4)
  {
    id: 'google-flow',
    name: 'Google Flow',
    url: 'https://labs.google/flow',
    category: 'media',
    roles: ['creator', 'design'],
    pricingTier: 'ai_pro_recommended',
    cardRequired: false,
    sufficiency: 'prototype_boost',
    status: 'labs',
    lastVerified: '2026-12-31',
    summary: {
      tr: 'Veo ve Imagen destekli, görsel/karakter tutarlılığıyla kısa sinematik AI video klipleri ve remix sahneler üreten stüdyo.',
      en: 'Generative creative studio powered by Veo and Imagen for style-consistent images, remixes, and short cinematic AI video clips.',
    },
    freeReality: {
      tr: 'Ücretsiz hesapta günlük ~50 kredi verilir; bu yalnızca kısa deneme ve test kliplerine yeter. Düzenli video/görsel üretimi için Google AI Pro veya Ultra kredi havuzu gerekir.',
      en: 'Free tier gives ~50 credits/day—enough only for light testing. Regular scene and video production practically requires Google AI Pro or Ultra.',
    },
    replaces: ['Runway', 'Kling', 'Midjourney'],
    legacyAliases: ['Whisk', 'Google Whisk', 'ImageFX', 'VideoFX'],
    legacyNote: {
      tr: 'Google Whisk (özne-sahne-stil karıştırma), ImageFX ve VideoFX bağımsız araç olmaktan çıkarılıp Google Flow içinde birleştirildi.',
      en: 'Google Whisk (subject-scene-style remixing), ImageFX, and VideoFX were merged directly into Google Flow.',
    },
    searchKeywords: {
      tr: ['ai video', 'reels video', 'görsel üretme', 'karakter tutarlılığı', 'stil remix', 'veo', 'kısa film', 'influencer'],
      en: ['ai video', 'image generation', 'reels clips', 'style remix', 'veo', 'short film', 'creator studio'],
    },
    useCases: {
      tr: [
        'Sosyal medya veya kısa dizi projeleri için aynı karakter/mekân tutarlılığında B-roll sahneler üretmek.',
        'Bir ürün fotoğrafını farklı ışık ve arka plan stilleriyle yeniden karıştırmak (eski Whisk mantığı).',
        'Görsel fikirleri hızlı storyboard kliplerine dönüştürmek.',
      ],
      en: [
        'Generate consistent B-roll scenes and character clips for short-form series or Reels.',
        'Remix subject, scene, and style references (formerly Whisk workflows).',
        'Turn rough visual concepts into quick motion storyboards.',
      ],
    },
    honestLimit: {
      tr: 'Uzun metraj montaj, kesme ritmi, renk düzenleme, altyazı ve ses miksajı yapamaz; final kurgu için DaVinci Resolve (ücretsiz) veya CapCut şarttır.',
      en: 'Not a real video editor—pacing, captions, color grading, and audio mixing still require DaVinci Resolve (free) or CapCut.',
    },
    pairsWith: ['google-flow-music', 'google-vids', 'google-trends'],
  },
  {
    id: 'google-flow-music',
    name: 'Google Flow Music',
    url: 'https://flowmusic.google',
    category: 'media',
    roles: ['creator'],
    pricingTier: 'freemium',
    cardRequired: false,
    sufficiency: 'prototype_boost',
    status: 'labs',
    lastVerified: '2026-12-31',
    summary: {
      tr: 'Lyria 4 tabanlı, sohbet ederek özgün arka plan müziği, beat ve tam şarkı taslakları üreten AI müzik stüdyosu.',
      en: 'Lyria 4–powered AI music studio for generating beats, backing tracks, and full song drafts through conversational prompts.',
    },
    freeReality: {
      tr: 'Google Labs altında ücretsiz başlanabilir; yüksek hacim ve gelişmiş düzenleme kotaları Google AI planlarına göre genişler. Ticari yayın öncesi güncel lisans/telif şartlarını mutlaka kontrol et.',
      en: 'Free entry via Google Labs with expanded allowances tied to Google AI tiers. Always check current commercial usage and attribution rules before monetizing.',
    },
    replaces: ['Suno', 'Udio', 'Epidemic Sound'],
    legacyAliases: ['MusicFX', 'MusicFX DJ', 'Lyria'],
    legacyNote: {
      tr: 'Eski MusicFX ve MusicFX DJ kapatılarak yetenekleri Lyria 4 tabanlı Google Flow Music’e taşındı.',
      en: 'MusicFX and MusicFX DJ were retired and folded into Lyria 4–powered Google Flow Music.',
    },
    searchKeywords: {
      tr: ['ai müzik', 'arka plan müziği', 'telifsiz beat', 'reels müzik', 'şarkı üretme', 'ses efekti'],
      en: ['ai music', 'backing track', 'beat generator', 'youtube music', 'song draft', 'lyria'],
    },
    useCases: {
      tr: [
        'Kısa video veya sunumlar için duygu/tempo tarif ederek özel arka plan müziği taslağı almak.',
        'Video intro/outro döngüleri için özgün ritimler denemek.',
      ],
      en: [
        'Draft mood-matched instrumental beds for short videos and presentations.',
        'Experiment with intro/outro loops and stem variations.',
      ],
    },
    honestLimit: {
      tr: 'Profesyonel mastering, ince ses tasarımı ve garantili ticari telif güvencesi sunmaz; gerçek kayıt SFX ve profesyonel miksaj için harici ses kütüphaneleri kullan.',
      en: 'Does not replace mastering, foley, or licensed real SFX libraries; double-check commercial rights before ad or client delivery.',
    },
    pairsWith: ['google-flow', 'google-vids'],
  },
  {
    id: 'google-vids',
    name: 'Google Vids',
    url: 'https://docs.google.com/videos',
    category: 'media',
    roles: ['creator', 'student', 'design'],
    pricingTier: 'ai_pro_recommended',
    cardRequired: false,
    sufficiency: 'standalone_mid',
    status: 'active',
    lastVerified: '2026-12-31',
    summary: {
      tr: 'Sunum hazırlama kolaylığında senaryo, stok klip, ekran kaydı ve seslendirme birleştiren video-sunum aracı.',
      en: 'Slide-simple video creator that combines scripts, stock footage, screen recordings, and voiceovers for explainers.',
    },
    freeReality: {
      tr: 'Standart hesaplarda temel düzenleme ve sınırlı aylık AI aksiyonu (~50 işlem civarı) bulunur; otomatik senaryo-video ve AI seslendirme kotaları AI Pro / Workspace planlarında verimli olur.',
      en: 'Standard accounts get basic editing and capped monthly AI actions (~50 ops); automated script-to-video and voiceovers scale meaningfully on AI Pro / Workspace plans.',
    },
    replaces: ['Canva Video', 'Loom', 'InVideo'],
    searchKeywords: {
      tr: ['video sunum', 'slayttan video', 'açıklayıcı video', 'ekran kaydı', 'eğitim videosu', 'canva alternatifi'],
      en: ['video presentation', 'explainer video', 'slides to video', 'screen recording', 'training video'],
    },
    useCases: {
      tr: [
        'Proje teslimi veya ders sunumunu hızlıca seslendirilmiş kısa videoya çevirmek.',
        'Google Slides dosyalarını akışlı ürün tanıtım videosuna dönüştürmek.',
      ],
      en: [
        'Turn class decks or project handoffs into narrated walkthrough videos quickly.',
        'Convert existing Google Slides into structured promo explainers.',
      ],
    },
    honestLimit: {
      tr: 'Dinamik sosyal medya kurgusu, hassas keyframe animasyonu ve profesyonel renk/ses işleme için yetersizdir; DaVinci Resolve veya CapCut ile tamamla.',
      en: 'Not built for punchy social editing, granular keyframes, or color grading; finish complex edits in DaVinci Resolve or CapCut.',
    },
    pairsWith: ['google-flow', 'google-flow-music', 'gemini-canvas'],
  },
  {
    id: 'google-earth-studio',
    name: 'Google Earth Studio',
    url: 'https://www.google.com/earth/studio/',
    category: 'media',
    roles: ['creator', 'student'],
    pricingTier: 'free',
    cardRequired: false,
    sufficiency: 'standalone_mid',
    status: 'active',
    hiddenGem: true,
    lastVerified: '2026-12-31',
    summary: {
      tr: 'Google Earth’ün gerçek 3B uydu ve şehir görüntüleriyle tarayıcıda sinematik harita animasyonları oluşturur.',
      en: 'Browser-based keyframe animation tool using real Google Earth 3D satellite and cityscape imagery.',
    },
    freeReality: {
      tr: 'Haber, eğitim, araştırma ve kâr amacı gütmeyen projelerde tamamen ücretsizdir. Şartlar: Yalnızca Google Chrome’da çalışır ve ekrandaki Google atıf yazısı kaldırılamaz.',
      en: 'Free for news, education, research, and nonprofit use. Requirements: officially runs only in Google Chrome and Google attribution must remain visible.',
    },
    replaces: ['AE GEOlayers'],
    searchKeywords: {
      tr: ['harita animasyon', '3d uydu video', 'belgesel harita', 'şehir uçuşu', 'youtube intro', 'coğrafya sunum'],
      en: ['map animation', '3d satellite', 'flyover video', 'documentary map', 'geospatial video'],
    },
    useCases: {
      tr: [
        'Coğrafya, turizm veya haber içerikleri için şehir/bölge üzerine zoom yapan profesyonel harita sahneleri.',
        'Kamera koordinat verisini After Effects veya Blender’a dışa aktarmak.',
      ],
      en: [
        'Produce documentary-style satellite zooms for educational, travel, or news videos.',
        'Export camera tracking data to compositing tools like After Effects.',
      ],
    },
    honestLimit: {
      tr: 'Sadece Chrome’da çalışır; ticari reklam/pazarlama kullanımı kısıtlıdır ve üzerine çizilecek rota/etiket grafikleri için ayrı kurgu yazılımı gerekir.',
      en: 'Chrome-only; commercial ad usage is restricted, and clean route overlays/labels need a separate video editor.',
    },
    pairsWith: ['google-vids', 'google-flow-music'],
  },

  // 5. DESIGN, UI & WEB (4)
  {
    id: 'google-stitch',
    name: 'Google Stitch',
    url: 'https://stitch.withgoogle.com',
    category: 'design',
    roles: ['design', 'dev'],
    pricingTier: 'freemium',
    cardRequired: false,
    sufficiency: 'prototype_boost',
    status: 'labs',
    hiddenGem: true,
    lastVerified: '2026-12-31',
    summary: {
      tr: 'Doğal dil veya görsel tarifinden mobil/web arayüz taslakları ve başlangıç ön yüz kodu çıkaran AI tasarım tuvali.',
      en: 'AI-native design canvas from Google Labs turning prompts into web and mobile UI mockups plus starter frontend code.',
    },
    freeReality: {
      tr: 'Google Labs altında ücretsiz kullanılır; aylık yaklaşık 350 Standart (Flash) ve 50 Deneysel (Pro) üretim kotası verir. Kredi kartı gerekmez.',
      en: 'Free via Google Labs with roughly 350 Standard (Flash) and 50 Experimental (Pro) generations per month—no card required.',
    },
    replaces: ['v0', 'Uizard', 'Balsamiq'],
    searchKeywords: {
      tr: ['ui tasarım', 'arayüz taslağı', 'wireframe', 'figma alternatifi', 'web tasarım', 'mobil ekran', 'prototip'],
      en: ['ui design', 'wireframe', 'mockup', 'figma alternative', 'landing layout', 'vibe design'],
    },
    useCases: {
      tr: [
        'Kodlamaya başlamadan önce 3–4 farklı ana sayfa veya dashboard yerleşimini hızla kıyaslamak.',
        'Üretilen ekran kodunu doğrudan Antigravity’ye alıp gerçek projeye çevirmek.',
      ],
      en: [
        'Compare 3–4 layout directions rapidly before writing production frontend code.',
        'Export starter UI code directly into Antigravity to wire real state and data.',
      ],
    },
    honestLimit: {
      tr: 'Piksel-hassas marka kimliği, çok sayfalı değişken tasarım sistemleri ve baskı/vektör illüstrasyon için Figma veya Illustrator hâlâ zorunludur.',
      en: 'Cannot replace Figma for multi-page design systems, tokens, or pixel-exact brand identity work.',
    },
    pairsWith: ['google-antigravity', 'google-fonts', 'google-sites'],
  },
  {
    id: 'gemini-canvas',
    name: 'Gemini Canvas',
    url: 'https://gemini.google.com',
    category: 'design',
    roles: ['student', 'design', 'dev'],
    pricingTier: 'freemium',
    cardRequired: false,
    sufficiency: 'standalone_mid',
    status: 'active',
    lastVerified: '2026-12-31',
    summary: {
      tr: 'Belgeleri, etkileşimli web prototiplerini, bilgi kartlarını ve quizleri sohbetin yanında canlı düzenlemeni sağlar.',
      en: 'Side-by-side interactive workspace inside Gemini for co-editing documents, mini web apps, flashcards, and quizzes.',
    },
    freeReality: {
      tr: 'Ücretsiz planda 32k token bağlam ile hızlı ödev ve tek sayfalık prototipler çalışır. Büyük kod dosyaları veya kalın PDF’ler için AI Pro (1 milyon token) çok büyük fark yaratır.',
      en: 'Works free with a 32k-token context window for compact drafts and single-file prototypes. AI Pro (1M tokens) is needed for large codebases or long documents.',
    },
    replaces: ['Claude Artifacts', 'Quizlet'],
    searchKeywords: {
      tr: ['interaktif quiz', 'etkileşimli özet', 'tek sayfa web', 'infografik', 'metin editör', 'canvas'],
      en: ['interactive quiz', 'live preview', 'single page prototype', 'artifact', 'side by side editor'],
    },
    useCases: {
      tr: [
        'Ders notlarını anında tarayıcıda çözülebilir quiz ve tekrar kartlarına dönüştürmek.',
        'Bir hesap makinesi veya küçük dashboard fikrini saniyeler içinde canlı önizlemek.',
        'Rapor veya e-posta taslaklarını paragraf bazlı revize etmek.',
      ],
      en: [
        'Convert lecture notes into clickable quizzes and review flashcards on the spot.',
        'Preview simple calculators, charts, or UI widgets live in the browser.',
        'Iteratively edit long drafts inline without losing full context.',
      ],
    },
    honestLimit: {
      tr: 'Çok dosyalı, gerçek backend’li veya test edilmiş yazılım projeleri için oyuncak kalır; gerçek kod için Antigravity veya VS Code’a geç.',
      en: 'Meant for single-file artifacts and drafts, not multi-file tested software—move real builds to Antigravity or VS Code.',
    },
    pairsWith: ['notebooklm', 'gemini-deep-research', 'google-stitch'],
  },
  {
    id: 'google-fonts',
    name: 'Google Fonts',
    url: 'https://fonts.google.com',
    category: 'design',
    roles: ['design', 'dev', 'creator'],
    pricingTier: 'free',
    cardRequired: false,
    sufficiency: 'standalone_pro',
    status: 'active',
    lastVerified: '2026-12-31',
    summary: {
      tr: 'Web, sunum ve grafik projelerinde ticari olarak ücretsiz açık kaynak yazı tipleri ve Material Symbols ikonları.',
      en: 'Open-source typography and Material Symbols icon library free for commercial web, slide, and print projects.',
    },
    freeReality: {
      tr: 'Tamamen ücretsiz, açık kaynak lisanslı (çoğunlukla SIL OFL) ve sınırsızdır. Hesap veya kredi kartı gerekmez.',
      en: '100% free and open-source licensed (mostly SIL OFL) with no account, card, or usage limits.',
    },
    replaces: ['Adobe Fonts', 'Font Awesome Pro'],
    searchKeywords: {
      tr: ['font', 'yazı tipi', 'türkçe karakter font', 'ikon', 'tipografi', 'ücretsiz font'],
      en: ['fonts', 'typography', 'open source font', 'icons', 'material symbols', 'font pairing'],
    },
    useCases: {
      tr: [
        'Web sitesi veya LinkedIn PDF sunumları için Türkçe karakterleri temiz çalışan profesyonel font seçmek.',
        'Karanlık/açık tema uyumlu Material Symbols ikonlarını tek stil ailesinden indirmek.',
      ],
      en: [
        'Pick crisp, readable font pairings with full diacritic support for web apps and slide decks.',
        'Use Material Symbols for consistent open-source UI icons.',
      ],
    },
    honestLimit: {
      tr: 'Çok popüler fontlar (ör. Inter/Roboto) sitene sıradan görünüm verebilir; karakterli ve özgün editoryal/display font eşleşmeleri seçmeye dikkat et.',
      en: 'Overused defaults (like Inter or Roboto everywhere) flatten visual identity—choose distinctive pairings deliberately.',
    },
    pairsWith: ['google-stitch', 'google-sites', 'pagespeed-insights'],
  },
  {
    id: 'google-sites',
    name: 'Google Sites',
    url: 'https://sites.google.com',
    category: 'design',
    roles: ['design', 'student', 'creator'],
    pricingTier: 'free',
    cardRequired: false,
    sufficiency: 'standalone_mid',
    status: 'active',
    lastVerified: '2026-12-31',
    summary: {
      tr: 'Sıfır barındırma maliyetiyle reklamsız, özel alan adı bağlanabilen hızlı portföy, ders veya ekip vitrini sitesi.',
      en: 'Ad-free, zero-hosting-cost builder for simple portfolios, class hubs, documentation, and small showcase sites.',
    },
    freeReality: {
      tr: 'Tamamen ücretsizdir; kendi alan adını (domain) ek ücret ödemeden bağlayabilirsin ve reklam göstermez.',
      en: 'Completely free and ad-free, including connecting a custom domain at no extra Google fee.',
    },
    replaces: ['Wix', 'Linktree', 'Carrd'],
    searchKeywords: {
      tr: ['ücretsiz web sitesi', 'portföy sitesi', 'reklamsız site', 'wix alternatifi', 'cv sitesi', 'link in bio'],
      en: ['free website', 'portfolio site', 'ad-free builder', 'wix alternative', 'link in bio', 'wiki'],
    },
    useCases: {
      tr: [
        'Üniversite projesi, kulüp veya freelancer hizmet listesi için 30 dakikada reklamsız web sayfası açmak.',
        'Drive PDF’lerini, Looker Studio panolarını ve Google Forms iletişim kutusunu tek sayfada gömmek.',
      ],
      en: [
        'Launch a clean student project, club, or freelance info site in under 30 minutes.',
        'Embed Drive PDFs, Looker Studio dashboards, and Google Forms in one hub.',
      ],
    },
    honestLimit: {
      tr: 'E-ticaret sepeti, gelişmiş SEO kontrolü ve özel animasyon/tasarım özgürlüğü yoktur; ciddi marka veya ürün siteleri için özel kod + GitHub/Cloudflare Pages kullan.',
      en: 'No e-commerce checkout, deep SEO controls, or custom motion—use custom code + GitHub/Cloudflare Pages for serious brand sites.',
    },
    pairsWith: ['google-fonts', 'looker-studio', 'pagespeed-insights'],
  },

  // 6. GROWTH, SEO & ANALYTICS (4)
  {
    id: 'google-trends',
    name: 'Google Trends',
    url: 'https://trends.google.com',
    category: 'growth',
    roles: ['creator', 'data', 'student'],
    pricingTier: 'free',
    cardRequired: false,
    sufficiency: 'standalone_mid',
    status: 'active',
    lastVerified: '2026-12-31',
    summary: {
      tr: 'Ülke ve şehir bazında yükselen arama niyetlerini, mevsimsel ilgiyi ve konu karşılaştırmalarını gösterir.',
      en: 'Reveals rising search topics, seasonality, and regional interest comparisons worldwide.',
    },
    freeReality: {
      tr: 'Tamamen ücretsizdir; giriş veya kredi kartı istemeden doğrudan kullanılabilir.',
      en: 'Completely free with no login or credit card required.',
    },
    replaces: ['Exploding Topics'],
    searchKeywords: {
      tr: ['trend bul', 'ne aranıyor', 'içerik fikri', 'pazar nabzı', 'mevsimsel talep', 'seo araştırma'],
      en: ['trending topics', 'search demand', 'content ideas', 'seasonality', 'market validation'],
    },
    useCases: {
      tr: [
        'İçerik veya ürün fikri üretmeden önce Türkiye/dünya genelinde talebin yükselip düşmediğini görmek.',
        'İki marka, kavram veya araç arasındaki göreceli arama ilgisini kıyaslamak.',
        '“İlgili sorgular (Artan)” kısmından gerçek kullanıcı problemlerini yakalamak.',
      ],
      en: [
        'Validate whether interest in a topic or product idea is rising or fading.',
        'Compare relative search demand between competing concepts or brands.',
        'Mine “Rising queries” to uncover emerging user problems.',
      ],
    },
    honestLimit: {
      tr: 'Kesin aylık arama hacmini vermez; yalnızca 0–100 arası göreceli ilgi endeksi gösterir. Hacim tahmini için Keyword Planner veya Ahrefs/Semrush gibi araçlarla destekle.',
      en: 'Reports a 0–100 relative index rather than exact monthly search volume; pair with dedicated SEO tools for volume estimates.',
    },
    pairsWith: ['search-console', 'gemini-deep-research', 'looker-studio'],
  },
  {
    id: 'search-console',
    name: 'Google Search Console',
    url: 'https://search.google.com/search-console/about',
    category: 'growth',
    roles: ['creator', 'data', 'dev'],
    pricingTier: 'free',
    cardRequired: false,
    sufficiency: 'standalone_pro',
    status: 'active',
    lastVerified: '2026-12-31',
    summary: {
      tr: 'Kendi web sitenin hangi Google aramalarında çıktığını, tıklanma oranını ve indeksleme hatalarını doğrudan ölçer.',
      en: 'First-party SEO dashboard showing the exact queries, impressions, clicks, and indexing health of your own website.',
    },
    freeReality: {
      tr: 'Tamamen ücretsizdir; yalnızca domain veya site sahipliğini DNS/HTML etiketiyle doğrulaman gerekir.',
      en: 'Completely free once you verify ownership of your site via DNS or HTML meta tag.',
    },
    replaces: ['Ahrefs Rank Tracker'],
    searchKeywords: {
      tr: ['seo', 'google indeks', 'arama sorgusu', 'sıralama takip', 'site haritası', 'sitemap', 'tıklanma'],
      en: ['seo', 'indexing', 'search queries', 'sitemap', 'impressions', 'ctr', 'rank tracking'],
    },
    useCases: {
      tr: [
        'Yeni yayına aldığın portföy/blogun Google’da indekslenip indekslenmediğini denetlemek.',
        'Yüksek gösterim ama düşük tıklama alan sayfaların başlıklarını iyileştirmek.',
        'Hatalı link veya mobil kullanılabilirlik sorunlarını yakalamak.',
      ],
      en: [
        'Verify that newly shipped portfolio pages or blog posts are properly indexed.',
        'Spot high-impression, low-CTR pages to sharpen titles and descriptions.',
        'Catch crawl and indexing issues straight from Google.',
      ],
    },
    honestLimit: {
      tr: 'Rakip sitelerin verisini göstermez ve geçmiş veriyi yalnızca 16 ay tutar; rakip SEO analizi için Ahrefs/Semrush gibi harici araç gerekir.',
      en: 'Only covers properties you own and retains 16 months of history; use external SEO suites for competitor research.',
    },
    pairsWith: ['google-analytics-4', 'looker-studio', 'pagespeed-insights'],
  },
  {
    id: 'google-analytics-4',
    name: 'Google Analytics 4',
    url: 'https://analytics.google.com',
    category: 'growth',
    roles: ['data', 'creator', 'dev'],
    pricingTier: 'free',
    cardRequired: false,
    sufficiency: 'standalone_pro',
    status: 'active',
    lastVerified: '2026-12-31',
    summary: {
      tr: 'Web siten veya uygulaman için ayrıntılı ziyaretçi, kanal, etkinlik (event) ve dönüşüm hunisi ölçümü yapar.',
      en: 'Full-featured event-based web and app analytics covering acquisition channels, engagement, and conversion funnels.',
    },
    freeReality: {
      tr: 'Standart sürüm tamamen ücretsizdir (yalnızca kurumsal 360 sürümü ücretlidir). Küçük ve orta ölçekli projeler ücretsiz katmana rahat sığar.',
      en: 'Standard GA4 is completely free (only enterprise 360 is paid), easily covering most small and mid-sized sites.',
    },
    replaces: ['Mixpanel', 'Adobe Analytics'],
    searchKeywords: {
      tr: ['web analitik', 'trafik ölçüm', 'ziyaretçi takip', 'dönüşüm', 'ga4', 'etkinlik takibi'],
      en: ['web analytics', 'traffic tracking', 'conversions', 'funnels', 'ga4', 'events'],
    },
    useCases: {
      tr: [
        'Hangi sosyal medya veya arama kanalının gerçekten kayıt/tıklama getirdiğini ölçmek.',
        'Veriyi Looker Studio’ya veya BigQuery’ye aktarıp özel SQL raporları yazmak.',
      ],
      en: [
        'Measure which acquisition channels drive meaningful sign-ups or clicks.',
        'Export raw event data to BigQuery or visualize summaries in Looker Studio.',
      ],
    },
    honestLimit: {
      tr: 'Arayüzü karmaşıktır ve çerez/KVKK uyumu gerektirir; sade kişisel site veya açık kaynak demo için Cloudflare Web Analytics / Plausible çok daha hafiftir.',
      en: 'Steep learning curve plus cookie/privacy banner requirements; Cloudflare Web Analytics or Plausible is far simpler for lightweight sites.',
    },
    pairsWith: ['search-console', 'looker-studio', 'bigquery-sandbox'],
  },
  {
    id: 'pagespeed-insights',
    name: 'PageSpeed Insights',
    url: 'https://pagespeed.web.dev',
    category: 'growth',
    roles: ['dev', 'design', 'creator'],
    pricingTier: 'free',
    cardRequired: false,
    sufficiency: 'standalone_pro',
    status: 'active',
    lastVerified: '2026-12-31',
    summary: {
      tr: 'Bir web sayfasının mobil ve masaüstü yükleme hızını, Core Web Vitals metriklerini ve erişilebilirliğini ücretsiz denetler.',
      en: 'Audits mobile and desktop load speed, Core Web Vitals, accessibility, and technical SEO for any public URL.',
    },
    freeReality: {
      tr: 'Tamamen ücretsizdir; giriş, kurulum veya kredi kartı istemeden doğrudan URL yapıştırıp çalıştırılır.',
      en: '100% free with no login, setup, or credit card—paste any public URL and audit.',
    },
    replaces: ['GTmetrix', 'Pingdom'],
    searchKeywords: {
      tr: ['site hızı', 'performans testi', 'core web vitals', 'lighthouse', 'erişilebilirlik', 'mobil uyumluluk'],
      en: ['site speed', 'performance audit', 'core web vitals', 'lighthouse', 'accessibility', 'lcp'],
    },
    useCases: {
      tr: [
        'Müşteriye veya portföye teslim edeceğin sitenin mobil LCP/CLS darboğazlarını tespit etmek.',
        'Büyük görselleri ve kontrast/erişilebilirlik eksiklerini hızlıca doğrulamak.',
      ],
      en: [
        'Diagnose mobile LCP/CLS bottlenecks before shipping a client or portfolio site.',
        'Verify image optimization, contrast, and baseline accessibility scores.',
      ],
    },
    honestLimit: {
      tr: 'Tek seferlik anlık skor verir ve görsel tasarım kalitesini ölçmez; yüksek skor almak tek başına iyi kullanıcı deneyimi anlamına gelmez.',
      en: 'Measures point-in-time technical metrics only—high Lighthouse scores do not guarantee strong visual craft or UX.',
    },
    pairsWith: ['search-console', 'google-fonts', 'google-sites'],
  },

  // 7. CURATED NICHE & HIDDEN GEMS (+15 → 42 TOTAL)
  {
    id: 'google-illuminate',
    name: 'Google Illuminate',
    url: 'https://illuminate.google.com',
    category: 'research',
    roles: ['student', 'creator'],
    pricingTier: 'free',
    cardRequired: false,
    sufficiency: 'standalone_mid',
    status: 'labs',
    hiddenGem: true,
    lastVerified: '2026-12-31',
    summary: {
      tr: 'Ağır akademik makaleleri (özellikle bilgisayar bilimi/arXiv) iki AI sunucunun tartıştığı sesli özetlere çevirir.',
      en: 'Transforms dense academic papers (like arXiv research) into conversational two-host AI audio discussions.',
    },
    freeReality: {
      tr: 'Google Labs altında ücretsiz ve kartsız kullanılır; ancak desteklenen konu/makale kaynağı sınırlıdır ve günlük üretim limiti uygulanır.',
      en: 'Free via Google Labs with no card; limited to supported paper sources and subject to experimental daily generation caps.',
    },
    replaces: ['Speechify'],
    searchKeywords: {
      tr: ['makaleden podcast', 'arxiv özet', 'sesli makale', 'akademik ses', 'araştırma dinle'],
      en: ['paper to podcast', 'arxiv audio', 'research podcast', 'listen to papers', 'illuminate'],
    },
    useCases: {
      tr: [
        'Yolda yürürken uzun İngilizce akademik makalelerin ana argümanlarını sohbet formatında dinlemek.',
        'Karmaşık teknik kavramları iki kişinin soru-cevap akışıyla hızlıca sindirmek.',
      ],
      en: [
        'Listen to dense arXiv research papers as concise audio dialogues while commuting.',
        'Grasp difficult technical papers faster before reading the full PDF.',
      ],
    },
    honestLimit: {
      tr: 'Kendi özel ders PDF’lerini yüklemek ve soru sormak için NotebookLM çok daha esnektir; Illuminate daha çok kamuya açık makale odaklıdır.',
      en: 'NotebookLM is far more flexible for your own custom PDFs and Q&A; Illuminate focuses mainly on public research papers.',
    },
    pairsWith: ['google-scholar', 'notebooklm'],
  },
  {
    id: 'google-learn-about',
    name: 'Google Learn About',
    url: 'https://learning.google.com/experiments/learn-about',
    category: 'research',
    roles: ['student'],
    pricingTier: 'free',
    cardRequired: false,
    sufficiency: 'standalone_mid',
    status: 'labs',
    hiddenGem: true,
    lastVerified: '2026-12-31',
    summary: {
      tr: 'Düz sohbet yerine konuları görsel kavram kartları, sözlük kutuları ve mini testlerle adım adım öğreten AI rehberi.',
      en: 'Interactive learning companion that teaches topics through structured cards, glossaries, visual guides, and mini quizzes.',
    },
    freeReality: {
      tr: 'Google Labs deneyi olarak kartsız ve ücretsizdir; bölgesel erişim ve dil desteği kademeli olarak açılmaktadır.',
      en: 'Free Google Labs experiment with no credit card; regional availability and non-English depth vary.',
    },
    replaces: ['Khanmigo', 'Quizlet Plus'],
    searchKeywords: {
      tr: ['konu öğrenme', 'etkileşimli ders', 'kavram kartı', 'sınav hazırlık', 'öğrenci ai', 'learnlm'],
      en: ['interactive learning', 'study companion', 'concept cards', 'guided tutor', 'learnlm'],
    },
    useCases: {
      tr: [
        'Sıfırdan yeni bir iktisat, istatistik veya algoritma konusunu parçalı kartlarla öğrenmek.',
        'Bilmediğin terimlere anında tıklayıp ders akışını bozmadan derinleşmek.',
      ],
      en: [
        'Break down unfamiliar economics, statistics, or CS concepts into bite-sized visual steps.',
        'Click inline vocabulary terms and mini quizzes without losing your place.',
      ],
    },
    honestLimit: {
      tr: 'Müfredatına birebir uymayan konularda genel bilgi verir; kendi hocanın slaytlarından çalışmak için NotebookLM kullan.',
      en: 'Covers general concepts rather than your professor’s exact syllabus—use NotebookLM for course-specific slides.',
    },
    pairsWith: ['notebooklm', 'gemini-canvas'],
  },
  {
    id: 'google-patents',
    name: 'Google Patents',
    url: 'https://patents.google.com',
    category: 'research',
    roles: ['student', 'dev', 'data'],
    pricingTier: 'free',
    cardRequired: false,
    sufficiency: 'standalone_pro',
    status: 'active',
    hiddenGem: true,
    lastVerified: '2026-12-31',
    summary: {
      tr: 'Dünya genelindeki milyonlarca patenti ve başvuruyu tam metin, teknik çizim ve indirilebilir PDF olarak tarar.',
      en: 'Full-text search engine indexing millions of global patents, filings, prior art, and technical diagrams with free PDF downloads.',
    },
    freeReality: {
      tr: 'Tamamen ücretsizdir; giriş, abonelik veya indirme limiti olmadan kullanılabilir.',
      en: '100% free with no login, paywall, or download quotas.',
    },
    replaces: ['PatSnap', 'Orbit Intelligence'],
    searchKeywords: {
      tr: ['patent arama', 'teknik çizim', 'buluş araştırması', 'bitirme projesi', 'fikri mülkiyet', 'prior art'],
      en: ['patent search', 'prior art', 'technical diagrams', 'intellectual property', 'inventions'],
    },
    useCases: {
      tr: [
        'Girişim fikri veya mühendislik bitirme projesi öncesinde benzer teknolojilerin patentlerini incelemek.',
        'Büyük şirketlerin hangi donanım/yazılım mimarilerine yatırım yaptığını teknik çizimlerle görmek.',
      ],
      en: [
        'Check prior art before building a startup idea or capstone engineering project.',
        'Inspect technical diagrams and claims filed by major tech companies.',
      ],
    },
    honestLimit: {
      tr: 'Resmi hukuki patent tescil araştırmasının yerine geçmez; ticari başvuru öncesi mutlaka patent vekiliyle doğrulanmalıdır.',
      en: 'Not a substitute for formal legal clearance—consult a patent attorney before commercial filings.',
    },
    pairsWith: ['google-scholar', 'gemini-deep-research'],
  },
  {
    id: 'fact-check-explorer',
    name: 'Google Fact Check Explorer',
    url: 'https://toolbox.google.com/factcheck/explorer',
    category: 'research',
    roles: ['creator', 'student', 'data'],
    pricingTier: 'free',
    cardRequired: false,
    sufficiency: 'standalone_mid',
    status: 'active',
    hiddenGem: true,
    lastVerified: '2026-12-31',
    summary: {
      tr: 'Bağımsız teyit kuruluşlarının incelediği iddiaları, viral görselleri ve haberleri küresel arşivde sorgular.',
      en: 'Searches global fact-checks from independent verification organizations across claims, topics, and viral images.',
    },
    freeReality: {
      tr: 'Tamamen ücretsizdir; web arayüzü ve temel geliştirici API’si ücret talep etmez.',
      en: '100% free via web UI (and free developer API under standard Google API guidelines).',
    },
    replaces: ['ClaimBuster', 'Factmata'],
    searchKeywords: {
      tr: ['teyit', 'doğrulama', 'sahte haber', 'fact check', 'kaynak kontrolü', 'içerik doğrulama'],
      en: ['fact check', 'claim verification', 'misinformation', 'journalism', 'verify image'],
    },
    useCases: {
      tr: [
        'YouTube/Instagram içeriği yayınlamadan önce viral bir istatistiğin veya görselin yalanlanıp yalanlanmadığını kontrol etmek.',
        'Sosyal bilimler ve medya ödevlerinde uluslararası doğrulama kayıtlarına ulaşmak.',
      ],
      en: [
        'Verify viral claims or statistics before citing them in videos or articles.',
        'Research global verification history for media studies or reporting.',
      ],
    },
    honestLimit: {
      tr: 'Yalnızca daha önce teyit kuruluşlarınca incelenmiş iddiaları gösterir; yeni çıkan yerel bir söylentide sonuç dönmeyebilir.',
      en: 'Only surfaces claims already reviewed by participating fact-checkers—brand-new local rumors may not appear.',
    },
    pairsWith: ['google-pinpoint', 'google-scholar'],
  },
  {
    id: 'google-cloud-shell',
    name: 'Google Cloud Shell',
    url: 'https://shell.cloud.google.com',
    category: 'dev',
    roles: ['dev', 'student', 'data'],
    pricingTier: 'free',
    cardRequired: false,
    sufficiency: 'standalone_pro',
    status: 'active',
    hiddenGem: true,
    lastVerified: '2026-12-31',
    summary: {
      tr: 'Kredi kartı istemeden tarayıcıda 5 GB kalıcı diskli hazır Linux makinesi, web IDE, Docker, Python ve Node.js sunar.',
      en: 'Card-free browser Linux virtual machine with 5 GB persistent home storage, built-in web editor, Docker, Python, and Node.',
    },
    freeReality: {
      tr: 'Kredi kartı istemez! 5 GB kalıcı `$HOME` depolama ve haftalık ~50 saat kullanım ücretsizdir (oturumlar ~12 saatte veya hareketsizlikte kapanır).',
      en: 'No credit card needed: 5 GB persistent `$HOME` disk and ~50 hours/week free (sessions time out after inactivity or 12 hrs).',
    },
    replaces: ['GitHub Codespaces', 'Gitpod', 'Replit'],
    searchKeywords: {
      tr: ['ücretsiz linux', 'tarayıcı terminal', 'bulut ide', 'docker pratik', 'kartsız sunucu', 'cloud shell', 'codespaces alternatifi'],
      en: ['free linux vm', 'browser terminal', 'cloud ide', 'docker sandbox', 'codespaces alternative', 'cloud shell'],
    },
    useCases: {
      tr: [
        'Kendi bilgisayarın zayıfsa veya okul bilgisayarındaysan doğrudan tarayıcıda Linux/Docker/Python geliştirme yapmak.',
        'İçinde hazır gelen Gemini CLI ile terminal üzerinden hızlı otomasyon ve kod denemeleri çalıştırmak.',
      ],
      en: [
        'Code with Docker, Python, and Node directly in any browser without local setup.',
        'Run terminal workflows and Gemini CLI inside a clean persistent Linux sandbox.',
      ],
    },
    honestLimit: {
      tr: '7/24 açık kalan üretim sunucusu değildir; tarayıcıyı kapatıp hareketsiz kalınca makine uyur (yalnız `$HOME` içindeki dosyaların korunur).',
      en: 'Not an always-on production server—VMs sleep after inactivity and only files inside `$HOME` persist.',
    },
    pairsWith: ['gemini-cli', 'bigquery-sandbox', 'firebase'],
  },
  {
    id: 'gemini-cli',
    name: 'Gemini CLI',
    url: 'https://github.com/google-gemini/gemini-cli',
    category: 'dev',
    roles: ['dev'],
    pricingTier: 'freemium',
    cardRequired: false,
    sufficiency: 'standalone_pro',
    status: 'active',
    hiddenGem: true,
    lastVerified: '2026-12-31',
    summary: {
      tr: 'Komut satırından doğrudan dosya okuyan, kod düzenleyen ve komut çalıştıran Apache 2.0 açık kaynak AI terminal ajanı.',
      en: 'Open-source (Apache 2.0) terminal coding agent that brings Gemini directly into your shell for coding and automation.',
    },
    freeReality: {
      tr: 'Açık kaynak ve ücretsiz kurulur (`npm install -g @google/gemini-cli`); kişisel Google hesabıyla ücretsiz giriş kotası verir, yoğun kullanımda API/Pro ölçeğine geçilebilir.',
      en: 'Open-source and free to install (`npm install -g @google/gemini-cli`) with free personal Google login quotas; heavy usage scales via API or paid plans.',
    },
    replaces: ['Claude Code', 'Aider'],
    searchKeywords: {
      tr: ['terminal ai', 'cli ajan', 'komut satırı kodlama', 'açık kaynak kod ajanı', 'claude code alternatifi'],
      en: ['terminal agent', 'cli coding', 'open source ai cli', 'claude code alternative', 'shell agent'],
    },
    useCases: {
      tr: [
        'IDE açmadan doğrudan terminalde log incelemek, toplu dosya refactor etmek veya test çalıştırmak.',
        'Google Cloud Shell içinde sıfır kurulumla hızlı repo analizi yapmak.',
      ],
      en: [
        'Inspect logs, refactor repositories, and run tests straight from your shell without opening a heavy IDE.',
        'Pair with Google Cloud Shell for instant browser-based agentic coding.',
      ],
    },
    honestLimit: {
      tr: 'Görsel tarayıcı kontrolü veya çoklu paralel ajan arayüzü için masaüstü Google Antigravity çok daha kapsamlıdır.',
      en: 'For visual browser verification and multi-agent orchestration, full Google Antigravity provides a much richer workspace.',
    },
    pairsWith: ['google-cloud-shell', 'google-antigravity', 'google-ai-studio'],
  },
  {
    id: 'mediapipe-studio',
    name: 'MediaPipe Studio',
    url: 'https://mediapipe-studio.webapps.google.com',
    category: 'dev',
    roles: ['dev', 'student'],
    pricingTier: 'free',
    cardRequired: false,
    sufficiency: 'standalone_mid',
    status: 'active',
    hiddenGem: true,
    lastVerified: '2026-12-31',
    summary: {
      tr: 'El hareketi, yüz ağı (face mesh), poz algılama ve nesne tespitini tarayıcıda gerçek zamanlı test edip koda aktaran AI Edge aracı.',
      en: 'Browser studio for testing and customizing on-device vision/audio ML tasks—hand tracking, face mesh, pose, and object detection.',
    },
    freeReality: {
      tr: 'Tamamen ücretsiz ve açık kaynaklı (Apache 2.0) cihaz-içi çalışır; API faturası veya bulut sunucu maliyeti çıkarmaz.',
      en: '100% free and open-source (Apache 2.0); runs locally on-device with zero per-call cloud API bills.',
    },
    replaces: ['Roboflow', 'AWS Rekognition'],
    searchKeywords: {
      tr: ['el takibi', 'yüz algılama', 'görüntü işleme', 'computer vision', 'pose detection', 'on-device ai', 'mediapipe'],
      en: ['hand tracking', 'face mesh', 'pose detection', 'computer vision', 'on-device ml', 'edge ai'],
    },
    useCases: {
      tr: [
        'Web kamerasıyla el hareketine göre kontrol edilen etkileşimli web veya oyun prototipi yapmak.',
        'Bitirme projesi için sıfır sunucu maliyetiyle gerçek zamanlı poz/nesne tanıma eklemek.',
      ],
      en: [
        'Build gesture-controlled web apps or interactive installations using a standard webcam.',
        'Ship real-time pose or object detection in web/mobile apps with zero inference server costs.',
      ],
    },
    honestLimit: {
      tr: 'Özel endüstriyel defect tespiti gibi sıfırdan büyük veriyle özel model eğitimi gerekiyorsa PyTorch/YOLO + özel GPU gerekir.',
      en: 'For specialized industrial vision models trained from scratch, you still need custom PyTorch/YOLO pipelines.',
    },
    pairsWith: ['teachable-machine', 'google-colab', 'google-antigravity'],
  },
  {
    id: 'google-dataset-search',
    name: 'Google Dataset Search',
    url: 'https://datasetsearch.research.google.com',
    category: 'data',
    roles: ['data', 'student'],
    pricingTier: 'free',
    cardRequired: false,
    sufficiency: 'standalone_pro',
    status: 'active',
    hiddenGem: true,
    lastVerified: '2026-12-31',
    summary: {
      tr: 'Üniversite, devlet ve açık veri portallarındaki milyonlarca veri setini tek arama motorunda format ve lisansına göre bulur.',
      en: 'Dedicated search engine indexing millions of open datasets across universities, governments, and repositories by format and license.',
    },
    freeReality: {
      tr: 'Tamamen ücretsizdir; giriş, kredi kartı veya sorgu kotası yoktur.',
      en: '100% free with no login, credit card, or search limits.',
    },
    replaces: ['Statista', 'Data.world'],
    searchKeywords: {
      tr: ['açık veri', 'veri seti arama', 'csv bul', 'resmi istatistik', 'ekonomi verisi', 'dataset'],
      en: ['open data', 'dataset search', 'public datasets', 'government statistics', 'csv finder'],
    },
    useCases: {
      tr: [
        'Kaggle’da herkesin kullandığı klişe Titanic/Iris setleri yerine özgün devlet veya akademik veri seti bulmak.',
        'İndirme formatı (CSV/JSON) ve ticari kullanım lisansına göre kaynak filtrelemek.',
      ],
      en: [
        'Discover unique government and academic datasets beyond overused Kaggle starter files.',
        'Filter directly by downloadable format (CSV/JSON) and open usage rights.',
      ],
    },
    honestLimit: {
      tr: 'Veri setlerini kendisi barındırmaz, kaynak siteye yönlendirir; bazı akademik kaynaklar üyelik veya temizleme eforu isteyebilir.',
      en: 'Indexes external repositories rather than hosting files directly—some linked portals require registration or cleanup.',
    },
    pairsWith: ['bigquery-sandbox', 'kaggle', 'looker-studio'],
  },
  {
    id: 'teachable-machine',
    name: 'Teachable Machine',
    url: 'https://teachablemachine.withgoogle.com',
    category: 'data',
    roles: ['student', 'dev', 'design'],
    pricingTier: 'free',
    cardRequired: false,
    sufficiency: 'standalone_mid',
    status: 'active',
    hiddenGem: true,
    lastVerified: '2026-12-31',
    summary: {
      tr: 'Tek satır kod yazmadan web kamerası, mikrofon veya görsellerle kendi AI sınıflandırma modelini tarayıcıda eğitir.',
      en: 'No-code browser trainer to build image, sound, or pose classification ML models and export them to TensorFlow.js or TFLite.',
    },
    freeReality: {
      tr: 'Tamamen ücretsiz ve kartsızdır; eğitim tarayıcı içinde çalışır, modeller TensorFlow.js / Keras / TFLite olarak indirilebilir.',
      en: '100% free and card-free; trains locally in your browser and exports cleanly to TensorFlow.js, Keras, or TFLite.',
    },
    replaces: ['Lobe', 'Edge Impulse'],
    searchKeywords: {
      tr: ['kodsuz yapay zeka', 'model eğitme', 'görüntü sınıflandırma', 'ses tanıma', 'öğrenci ai projesi', 'tensorflow'],
      en: ['no-code ml', 'train model', 'image classifier', 'sound recognition', 'tensorflow.js'],
    },
    useCases: {
      tr: [
        'Ders veya hackathon projesi için 10 dakikada ürün/el işareti/ses tanıyan çalışan AI modeli çıkarmak.',
        'Dışa aktarılan modeli p5.js, React veya Arduino/mobil projeye gömmek.',
      ],
      en: [
        'Train a working image, audio, or pose classifier in 10 minutes for hackathons or class demos.',
        'Export weights straight into React, p5.js, or mobile prototypes.',
      ],
    },
    honestLimit: {
      tr: 'Hafif sınıflandırma (classification) için uygundur; karmaşık nesne konumu (bounding box) veya büyük üretim veri setlerinde Colab/PyTorch gerekir.',
      en: 'Built for lightweight classification—graduate to Colab/PyTorch for object detection or large production datasets.',
    },
    pairsWith: ['mediapipe-studio', 'google-colab'],
  },
  {
    id: 'google-earth-engine',
    name: 'Google Earth Engine',
    url: 'https://earthengine.google.com',
    category: 'data',
    roles: ['data', 'student'],
    pricingTier: 'cloud_free',
    cardRequired: false,
    sufficiency: 'standalone_pro',
    status: 'active',
    hiddenGem: true,
    lastVerified: '2026-12-31',
    summary: {
      tr: 'Petabaytlarca uydu görüntüsü ve iklim verisi üzerinde tarayıcıda coğrafi/çevresel büyük veri analizi yapar.',
      en: 'Planetary-scale geospatial analysis platform over petabytes of satellite imagery and climate datasets in the browser.',
    },
    freeReality: {
      tr: 'Akademik, araştırma, bireysel ve kâr amacı gütmeyen projelerde aylık ücretsiz hesaplama kotasıyla (EECU) kartsız kullanılır; kota aşılınca hız düşer. Ticari kullanım ücretli plan ister.',
      en: 'Free for academic, research, individual, and nonprofit projects under a monthly EECU quota (throttles if exceeded). Commercial use requires paid plans.',
    },
    replaces: ['ArcGIS Online', 'Planet Labs'],
    searchKeywords: {
      tr: ['uydu verisi', 'cbs', 'gis', 'iklim analizi', 'harita veri analizi', 'uzaktan algılama', 'geospatial'],
      en: ['satellite data', 'gis', 'geospatial', 'climate analysis', 'remote sensing', 'earth engine'],
    },
    useCases: {
      tr: [
        'Yıllar içindeki orman kaybı, kuraklık, kentleşme veya tarım verimliliğini gerçek uydu verisiyle analiz etmek.',
        'Coğrafya, çevre veya şehir planlama tezlerinde sıfır veri indirme maliyetiyle harita katmanı üretmek.',
      ],
      en: [
        'Analyze deforestation, urban growth, drought, or crop health across decades of satellite archives.',
        'Run heavy geospatial scripts without downloading terabytes of imagery locally.',
      ],
    },
    honestLimit: {
      tr: 'JavaScript veya Python API öğrenme eğrisi vardır ve geleneksel masaüstü harita çizimi için QGIS hâlâ tamamlayıcıdır.',
      en: 'Requires learning its JS/Python API; pair with QGIS for traditional desktop cartography and print map layouts.',
    },
    pairsWith: ['google-colab', 'google-earth-studio', 'google-dataset-search'],
  },
  {
    id: 'squoosh',
    name: 'Squoosh',
    url: 'https://squoosh.app',
    category: 'media',
    roles: ['design', 'dev', 'creator'],
    pricingTier: 'free',
    cardRequired: false,
    sufficiency: 'standalone_pro',
    status: 'active',
    hiddenGem: true,
    lastVerified: '2026-12-31',
    summary: {
      tr: 'Chrome Labs ekibinin görselleri sunucuya yüklemeden tarayıcı içinde WebP/AVIF/JPEG’e sıkıştıran açık kaynak hız aracı.',
      en: 'Open-source Chrome Labs image optimizer that compresses to WebP, AVIF, and MozJPEG locally in your browser with side-by-side diff.',
    },
    freeReality: {
      tr: 'Tamamen ücretsiz, reklamsız, sınırsız ve %100 tarayıcı içi (WebAssembly) çalışır — fotoğrafların hiçbir sunucuya gitmez.',
      en: '100% free, ad-free, unlimited, and runs entirely client-side via WebAssembly—your images never leave your device.',
    },
    replaces: ['TinyPNG Pro', 'ShortPixel'],
    searchKeywords: {
      tr: ['görsel sıkıştırma', 'webp çevir', 'avif', 'fotoğraf boyutu küçült', 'tinypng alternatifi', 'site hızlandırma'],
      en: ['image compression', 'webp converter', 'avif', 'tinypng alternative', 'shrink png', 'web performance'],
    },
    useCases: {
      tr: [
        'Web sitesine veya bloga koyacağın 4 MB’lık ekran görüntüsünü kalite kaybı olmadan 120 KB WebP/AVIF’e indirmek.',
        'Sürgülü kıyaslama ile sıkıştırma oranını gözle kontrol ederek en temiz görseli seçmek.',
      ],
      en: [
        'Shrink heavy 4 MB PNGs down to crisp ~120 KB WebP/AVIF assets before shipping a site.',
        'Visually compare codecs side-by-side with zero privacy risk.',
      ],
    },
    honestLimit: {
      tr: 'Tek seferde tek görsel odaklıdır; yüzlerce dosyayı toplu sıkıştırmak için Sharp (Node) veya ImageMagick gibi CLI araçları daha hızlıdır.',
      en: 'Built for one-by-one visual tuning; use CLI pipelines like Sharp or ImageMagick for batch-compressing hundreds of images.',
    },
    pairsWith: ['pagespeed-insights', 'google-sites', 'google-fonts'],
  },
  {
    id: 'google-pomelli',
    name: 'Google Pomelli',
    url: 'https://labs.google',
    category: 'design',
    roles: ['creator', 'design'],
    pricingTier: 'freemium',
    cardRequired: false,
    sufficiency: 'prototype_boost',
    status: 'labs',
    hiddenGem: true,
    lastVerified: '2026-12-31',
    summary: {
      tr: 'KOBİ, freelancer ve içerik üreticileri için web adresinden marka DNA’sını okuyup ürün görseli ve sosyal medya kampanyası üreten AI aracı.',
      en: 'Google Labs & DeepMind marketing agent that extracts brand identity to generate product photos, social campaigns, and web drafts.',
    },
    freeReality: {
      tr: 'Google Labs üzerinden kartsız denenebilir; bölgesel açılım ve deneysel kotalar dönemsel olarak değişmektedir.',
      en: 'Accessible via Google Labs without a card; experimental quotas and regional rollout continue to evolve.',
    },
    replaces: ['Canva Magic Studio', 'AdCreative.ai'],
    searchKeywords: {
      tr: ['marka kiti', 'ürün fotoğrafı', 'sosyal medya kampanya', 'reklam görseli', 'kobi pazarlama', 'influencer'],
      en: ['brand kit', 'product photography', 'social campaign', 'marketing ai', 'smb branding'],
    },
    useCases: {
      tr: [
        'Küçük bir e-ticaret ürünü veya freelancer hizmeti için hızlıca uyumlu sosyal medya görsel seti denemek.',
        'Tutarlı renk ve tonla hızlı kampanya varyasyonları üretmek.',
      ],
      en: [
        'Generate cohesive on-brand social campaign concepts for a small business or freelance offer.',
        'Prototype styled product shots rapidly before booking a full shoot.',
      ],
    },
    honestLimit: {
      tr: 'Deneysel Labs ürünüdür ve Türkçe tipografi/detaylı baskı dosyalarında ince ayar gerektirir; son düzenleme için Canva/Figma kullan.',
      en: 'Experimental Labs tool—always refine typography and final ad layouts in Figma or Canva before publishing.',
    },
    pairsWith: ['google-flow', 'google-stitch', 'google-trends'],
  },
  {
    id: 'material-theme-builder',
    name: 'Material Theme Builder',
    url: 'https://materialthemebuilder.com',
    category: 'design',
    roles: ['design', 'dev'],
    pricingTier: 'free',
    cardRequired: false,
    sufficiency: 'standalone_pro',
    status: 'active',
    hiddenGem: true,
    lastVerified: '2026-12-31',
    summary: {
      tr: 'Tek ana marka renginden erişilebilir (WCAG kontrastlı) açık/koyu renk paletleri oluşturup CSS, Flutter ve Android kodu dışa aktarır.',
      en: 'Generates accessible light/dark Material 3 color systems from a single seed color and exports CSS, Flutter, Compose, and Android tokens.',
    },
    freeReality: {
      tr: 'Tamamen ücretsiz, girişsiz ve sınırsızdır; doğrudan tarayıcıda çalışır.',
      en: '100% free, unlimited, and requires no sign-in.',
    },
    replaces: ['Coolors Pro', 'Realtime Colors'],
    searchKeywords: {
      tr: ['renk paleti', 'dark mode renk', 'tasarım token', 'css değişken', 'erişilebilir kontrast', 'material design'],
      en: ['color palette', 'dark mode tokens', 'design system', 'css variables', 'accessible contrast', 'material 3'],
    },
    useCases: {
      tr: [
        'Bir web uygulaması için göz yormayan ve kontrastı garantili açık + koyu tema CSS tokenlarını saniyeler içinde çıkarmak.',
        'Seçilen paleti gerçek kart, buton ve navigasyon önizlemesinde anında görmek.',
      ],
      en: [
        'Derive balanced light and dark CSS color variables with guaranteed text contrast in seconds.',
        'Preview brand colors live on realistic cards, buttons, and navigation surfaces.',
      ],
    },
    honestLimit: {
      tr: 'Material 3 renk algoritması bazen fazla yumuşak pastel tonlar üretebilir; marka karakteri için birincil vurgu rengini elle kilitlemen gerekir.',
      en: 'Algorithmic tonal palettes can feel overly pastel—lock your primary brand hex manually when you need crisp contrast.',
    },
    pairsWith: ['google-fonts', 'google-stitch', 'google-antigravity'],
  },
  {
    id: 'google-ngram-viewer',
    name: 'Google Ngram Viewer',
    url: 'https://books.google.com/ngrams/',
    category: 'growth',
    roles: ['student', 'creator', 'data'],
    pricingTier: 'free',
    cardRequired: false,
    sufficiency: 'standalone_mid',
    status: 'active',
    hiddenGem: true,
    lastVerified: '2026-12-31',
    summary: {
      tr: '1800’lerden bugüne milyonlarca taranmış kitapta bir kelimenin veya kavramın yüzyıllık yükseliş/düşüş grafiğini çizer.',
      en: 'Plots historical frequency of words and concepts across millions of digitized books from the 1800s to today.',
    },
    freeReality: {
      tr: 'Tamamen ücretsizdir; giriş, kart veya sorgu sınırı olmadan kullanılır.',
      en: '100% free with no login, card, or query cap.',
    },
    replaces: ['Sketch Engine'],
    searchKeywords: {
      tr: ['kelime tarihi', 'kitap trendi', 'kültürel analiz', 'tarihsel grafik', 'sosyal bilimler', 'ngram'],
      en: ['word history', 'book corpus', 'cultural trends', 'historical chart', 'linguistics', 'ngram'],
    },
    useCases: {
      tr: [
        'Video denemeleri, sunumlar veya sosyal bilimler ödevleri için bir kavramın tarihsel yükselişini görsel grafikle kanıtlamak.',
        'İki ideoloji, teknoloji veya terimin kitap literatüründeki ağırlığını kıyaslamak.',
      ],
      en: [
        'Add compelling historical charts to video essays, decks, or humanities papers.',
        'Compare how competing concepts or technologies rose in published literature.',
      ],
    },
    honestLimit: {
      tr: 'Türkçe kitap korpusu İngilizce/Avrupa dilleri kadar geniş değildir ve internet/sosyal medya trendlerini değil basılı kitapları yansıtır (güncel arama için Google Trends kullan).',
      en: 'Reflects published books (strongest in English/European languages), not live web search—use Google Trends for current demand.',
    },
    pairsWith: ['google-trends', 'google-scholar'],
  },
  {
    id: 'rich-results-test',
    name: 'Rich Results Test',
    url: 'https://search.google.com/test/rich-results',
    category: 'growth',
    roles: ['dev', 'creator'],
    pricingTier: 'free',
    cardRequired: false,
    sufficiency: 'standalone_pro',
    status: 'active',
    hiddenGem: true,
    lastVerified: '2026-12-31',
    summary: {
      tr: 'Web sayfandaki JSON-LD / yapısal verinin Google aramada yıldız, SSS, ürün fiyatı gibi zengin sonuç çıkarıp çıkarmayacağını doğrular.',
      en: 'Validates JSON-LD and structured data to check whether your pages qualify for Google Search rich snippets (FAQs, products, reviews).',
    },
    freeReality: {
      tr: 'Tamamen ücretsizdir; giriş yapmadan canlı URL veya ham HTML/JSON-LD kodu yapıştırarak test edilir.',
      en: '100% free—paste a public URL or raw HTML/JSON-LD snippet with no login required.',
    },
    replaces: ['Schema Pro', 'Screaming Frog'],
    searchKeywords: {
      tr: ['json-ld', 'schema test', 'zengin sonuç', 'teknik seo', 'yapısal veri', 'rich snippet'],
      en: ['json-ld', 'schema markup', 'rich snippets', 'structured data', 'technical seo'],
    },
    useCases: {
      tr: [
        'Blog, ürün veya portföy sayfana eklediğin Schema.org JSON-LD kodunda sözdizimi hatası olup olmadığını canlıya almadan kontrol etmek.',
        'Googlebot’un mobil görünümde sayfanı nasıl işlediğini (rendered HTML) incelemek.',
      ],
      en: [
        'Catch Schema.org JSON-LD errors before deploying blog, product, or portfolio pages.',
        'Inspect how Googlebot renders your page on mobile.',
      ],
    },
    honestLimit: {
      tr: 'Yalnızca yapısal veri uygunluğunu test eder; testten geçmek Google’ın mutlaka zengin sonuç göstereceğini garanti etmez (site otoritesi de gerekir).',
      en: 'Confirms technical eligibility only—passing does not guarantee Google will display rich snippets in search results.',
    },
    pairsWith: ['search-console', 'pagespeed-insights'],
  },
];
