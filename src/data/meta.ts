import type {
  CategoryMeta,
  PricingTier,
  RoleMeta,
  StarterPack,
  SufficiencyLevel,
  LocalizedText,
} from '../types/catalog';

export const LAST_VERIFIED_DATE = '2026-12-31';
export const MAX_PINNED_TOOLS = 8;
export const GITHUB_REPO_URL = 'https://github.com/omerbaranfidan/g-wayfinder';
export const GITHUB_PROFILE_URL = 'https://github.com/omerbaranfidan';

export const ROLES: RoleMeta[] = [
  {
    id: 'student',
    label: { tr: 'Öğrenci & Akademik', en: 'Student & Academic' },
    shortLabel: { tr: 'Öğrenci', en: 'Student' },
    hint: { tr: 'Ders, ödev, PDF/podcast, sınav', en: 'Study, papers, PDF/audio, exams' },
  },
  {
    id: 'dev',
    label: { tr: 'Yazılımcı & Vibe Coding', en: 'Developer & Vibe Coding' },
    shortLabel: { tr: 'Yazılımcı', en: 'Developer' },
    hint: { tr: 'AI kodlama, API, bulut, prototip', en: 'AI coding, API, cloud, prototypes' },
  },
  {
    id: 'data',
    label: { tr: 'Veri, İş Analisti & Ofis', en: 'Data, BI & Ops' },
    shortLabel: { tr: 'Veri & Analiz', en: 'Data & BI' },
    hint: { tr: 'SQL, dashboard, veri seti, otomasyon', en: 'SQL, dashboards, datasets, scripts' },
  },
  {
    id: 'creator',
    label: { tr: 'İçerik & Influencer', en: 'Creator & Video' },
    shortLabel: { tr: 'İçerik', en: 'Creator' },
    hint: { tr: 'Video, ses/müzik, trend, SEO', en: 'Video, music, trends, SEO' },
  },
  {
    id: 'design',
    label: { tr: 'Tasarım & Freelancer', en: 'Design & Freelance' },
    shortLabel: { tr: 'Tasarım', en: 'Design' },
    hint: { tr: 'UI taslağı, font, hızlı web sitesi', en: 'UI drafts, fonts, quick sites' },
  },
];

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'research',
    label: { tr: 'Araştırma & Bilgi', en: 'Research & Knowledge' },
    shortLabel: { tr: 'Araştırma', en: 'Research' },
    description: {
      tr: 'Kaynaklı özet, akademik tarama ve belge analizi',
      en: 'Grounded summaries, papers, and document analysis',
    },
  },
  {
    id: 'dev',
    label: { tr: 'Kodlama, AI & Bulut', en: 'Coding, AI & Cloud' },
    shortLabel: { tr: 'Kod & AI', en: 'Code & AI' },
    description: {
      tr: 'Geliştirme ortamı, API, barındırma ve otomasyon',
      en: 'IDEs, APIs, hosting, and automation scripts',
    },
  },
  {
    id: 'data',
    label: { tr: 'Veri, SQL & İş Zekâsı', en: 'Data, SQL & BI' },
    shortLabel: { tr: 'Veri & BI', en: 'Data & BI' },
    description: {
      tr: 'Kurulumsuz SQL, dashboard, veri seti ve iç uygulama',
      en: 'Serverless SQL, dashboards, datasets, and internal apps',
    },
  },
  {
    id: 'media',
    label: { tr: 'Video, Görsel & Ses', en: 'Video, Image & Audio' },
    shortLabel: { tr: 'Medya', en: 'Media' },
    description: {
      tr: 'AI sahne, müzik, sunum videosu ve 3B harita animasyonu',
      en: 'AI scenes, music, presentation video, and 3D map motion',
    },
  },
  {
    id: 'design',
    label: { tr: 'Tasarım, UI & Web', en: 'Design, UI & Web' },
    shortLabel: { tr: 'Tasarım', en: 'Design' },
    description: {
      tr: 'Arayüz taslağı, tipografi ve hızlı portföy sitesi',
      en: 'UI drafts, typography, and fast portfolio sites',
    },
  },
  {
    id: 'growth',
    label: { tr: 'Büyüme, SEO & Analitik', en: 'Growth, SEO & Analytics' },
    shortLabel: { tr: 'Büyüme', en: 'Growth' },
    description: {
      tr: 'Arama trendi, indeks sağlığı, trafik ve hız ölçümü',
      en: 'Search trends, indexing health, traffic, and speed audits',
    },
  },
];

export const PRICING_LABELS: Record<PricingTier, LocalizedText> = {
  free: { tr: 'Tamamen Ücretsiz', en: 'Completely Free' },
  freemium: { tr: 'Ücretsiz Katman (Kotalı)', en: 'Free Tier (Metered)' },
  ai_pro_recommended: { tr: 'AI Pro Önerilir', en: 'Best with AI Pro' },
  cloud_free: { tr: 'Ücretsiz Bulut Kotası', en: 'Free Cloud Quota' },
};

export const PRICING_SHORT_LABELS: Record<PricingTier, LocalizedText> = {
  free: { tr: 'Ücretsiz', en: 'Free' },
  freemium: { tr: 'Kotalı Ücretsiz', en: 'Free Tier' },
  ai_pro_recommended: { tr: 'AI Pro Önerilir', en: 'AI Pro Best' },
  cloud_free: { tr: 'Bulut Kotası', en: 'Cloud Free' },
};

export const SUFFICIENCY_LABELS: Record<SufficiencyLevel, LocalizedText> = {
  standalone_pro: {
    tr: 'İleri seviyeye kadar tek başına taşır',
    en: 'Handles advanced work standalone',
  },
  standalone_mid: {
    tr: 'Başlangıç–Orta işler için tek başına yeter',
    en: 'Standalone for beginner–mid work',
  },
  prototype_boost: {
    tr: 'Taslak & hızlandırıcı (son üretimde takviye gerekir)',
    en: 'Draft & accelerator (needs pairing to finish)',
  },
};

export const SUFFICIENCY_SHORT_LABELS: Record<SufficiencyLevel, LocalizedText> = {
  standalone_pro: { tr: 'İleri seviye', en: 'Pro-ready' },
  standalone_mid: { tr: 'Başlangıç–Orta', en: 'Starter–Mid' },
  prototype_boost: { tr: 'Taslak / Destek', en: 'Draft / Boost' },
};

export const STARTER_PACKS: StarterPack[] = [
  {
    id: 'student-pack',
    role: 'student',
    label: { tr: 'Öğrenci 4’lüsü', en: 'Student 4' },
    toolIds: ['google-scholar', 'notebooklm', 'gemini-canvas', 'google-pinpoint'],
  },
  {
    id: 'analyst-pack',
    role: 'data',
    label: { tr: 'Analist 4’lüsü', en: 'Analyst 4' },
    toolIds: ['kaggle', 'bigquery-sandbox', 'looker-studio', 'google-trends'],
  },
  {
    id: 'dev-pack',
    role: 'dev',
    label: { tr: 'Geliştirici 4’lüsü', en: 'Builder 4' },
    toolIds: ['google-stitch', 'google-antigravity', 'google-ai-studio', 'firebase'],
  },
];

export const QUICK_INTENTS: Record<'tr' | 'en', string[]> = {
  tr: ["PDF'ten podcast", 'ücretsiz SQL', 'Perplexity yerine', 'UI taslağı', 'Whisk'],
  en: ['PDF to podcast', 'free SQL', 'Perplexity alternative', 'UI wireframe', 'Whisk'],
};
