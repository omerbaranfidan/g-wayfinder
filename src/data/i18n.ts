import type { Lang } from '../types/catalog';

interface UIStrings {
  unofficialBadge: string;
  brandSubtitle: string;
  navTools: string;
  navWorkflows: string;
  installApp: string;
  themeToDark: string;
  themeToLight: string;
  heroEyebrow: string;
  heroTitle: string;
  heroDescription: string;
  searchPlaceholder: string;
  searchClear: string;
  searchShortcutHint: string;
  quickIntentsLabel: string;
  pinnedTitle: string;
  pinnedSubtitle: string;
  pinnedEmpty: string;
  pinnedStarterLabel: string;
  pinnedLimitToast: string;
  pinAction: string;
  unpinAction: string;
  roleFilterLabel: string;
  allRoles: string;
  categoryFilterLabel: string;
  allCategories: string;
  pricingFilterLabel: string;
  allPricing: string;
  noCardOnly: string;
  clearFilters: string;
  resultsCount: (shown: number, total: number) => string;
  emptyTitle: string;
  emptyDescription: string;
  detailsAction: string;
  openAction: string;
  labsBadge: string;
  noCardBadge: string;
  cardNeededBadge: string;
  replacesPrefix: string;
  legacyMatchPrefix: string;
  drawerClose: string;
  drawerVerifiedLabel: string;
  drawerPlanRealityTitle: string;
  drawerCardStatusLabel: string;
  drawerCardNotRequired: string;
  drawerCardRequired: string;
  drawerSufficiencyTitle: string;
  drawerHonestLimitTitle: string;
  drawerReplacesTitle: string;
  drawerLegacyTitle: string;
  drawerUseCasesTitle: string;
  drawerPairsWithTitle: string;
  drawerOpenOfficial: string;
  drawerPinTool: string;
  drawerPinnedTool: string;
  workflowsEyebrow: string;
  workflowsTitle: string;
  workflowsDescription: string;
  workflowPinSet: string;
  workflowPinnedToast: (added: number) => string;
  workflowExternalNote: string;
  workflowInspectTool: string;
  footerDisclaimer: string;
  footerContribute: string;
  footerVerified: string;
  footerBuiltBy: string;
  statsToolsLabel: string;
  statsFreeNoCardLabel: string;
  statsWorkflowsLabel: string;
  statsVerifiedLabel: string;
  activeSearchBadge: string;
}

export const UI_COPY: Record<Lang, UIStrings> = {
  tr: {
    unofficialBadge: 'Bağımsız / Resmi Değildir',
    brandSubtitle: 'Google Ekosistem Navigator',
    navTools: 'Araçlar',
    navWorkflows: 'İş Akışları',
    installApp: 'Uygulamayı Kur',
    themeToDark: 'Koyu temaya geç',
    themeToLight: 'Açık temaya geç',
    heroEyebrow: '2026 DOĞRULANMIŞ · 27 ÇEKİRDEK ARAÇ · SIFIR GİRİŞ',
    heroTitle: 'Doğru Google aracını ne yapmak istediğine göre bul.',
    heroDescription:
      'Gmail veya Haritalar kalabalığı yok. Ücretsiz planın gerçek sınırlarını, kredi kartı şartını ve Google’ın yetmediği yerleri dürüstçe gösteren açık kaynak rehber.',
    searchPlaceholder: 'Araç, problem veya rakip yaz: "ücretsiz SQL", "Perplexity", "Whisk", "PDF podcast"...',
    searchClear: 'Aramayı temizle',
    searchShortcutHint: 'Odak: /',
    quickIntentsLabel: 'Hızlı niyet:',
    pinnedTitle: 'Benim Çekirdek 8’lim',
    pinnedSubtitle: 'Bu tarayıcıda saklanır (localStorage). Şifre veya Google girişi istemez.',
    pinnedEmpty: 'Günlük araçlarını sabitleyip tek tıkla başlatıcı olarak kullanabilirsin.',
    pinnedStarterLabel: 'Hızlı başla:',
    pinnedLimitToast: 'En fazla 8 araç sabitleyebilirsin. Yeni araç için birini çıkar.',
    pinAction: 'Sabitle',
    unpinAction: 'Sabitli',
    roleFilterLabel: 'Hedef Rol',
    allRoles: 'Tümü',
    categoryFilterLabel: 'Navigator Başlıkları',
    allCategories: 'Tüm Başlıklar',
    pricingFilterLabel: 'Plan',
    allPricing: 'Tümü',
    noCardOnly: 'Kredi kartsız',
    clearFilters: 'Filtreleri sıfırla',
    resultsCount: (shown, total) => `${shown} / ${total} araç`,
    emptyTitle: 'Eşleşen araç bulunamadı',
    emptyDescription:
      'Farklı bir problem kelimesi dene ya da seçili rol, başlık ve plan filtrelerini temizle.',
    detailsAction: 'Detaylar',
    openAction: 'Aç',
    labsBadge: 'Labs / Beta',
    noCardBadge: 'Kartsız',
    cardNeededBadge: 'Kart ister',
    replacesPrefix: 'Alternatif:',
    legacyMatchPrefix: 'Eski ad:',
    drawerClose: 'Paneli kapat',
    drawerVerifiedLabel: 'Son doğrulama',
    drawerPlanRealityTitle: 'Plan & Ücretsiz Kredi Gerçeği',
    drawerCardStatusLabel: 'Ücretsiz başlangıçta kart',
    drawerCardNotRequired: 'Gerekmez',
    drawerCardRequired: 'Faturalama hesabı gerekir',
    drawerSufficiencyTitle: 'Tek Başına Yeterlilik',
    drawerHonestLimitTitle: 'Dürüst Sınır & Takviye Önerisi',
    drawerReplacesTitle: 'Hangi Ücretli Araçların Yerine Geçebilir?',
    drawerLegacyTitle: 'Birleşen / Eski Google Adı Notu',
    drawerUseCasesTitle: 'Somut Kullanım Senaryoları',
    drawerPairsWithTitle: 'Bununla İyi Gider',
    drawerOpenOfficial: 'Resmi aracı aç',
    drawerPinTool: 'Çekirdek 8’lime sabitle',
    drawerPinnedTool: 'Çekirdek 8’limde sabitli',
    workflowsEyebrow: 'HAZIR ZİNCİRLER',
    workflowsTitle: '6 Hazır İş Akışı Reçetesi',
    workflowsDescription:
      'Tek tek araç aramak yerine hedefe göre birbirini tamamlayan küçük Google zincirleri. Her adıma tıklayıp sınırlarını inceleyebilirsin.',
    workflowPinSet: 'Bu seti sabitle',
    workflowPinnedToast: (added) =>
      added > 0 ? `${added} araç Çekirdek 8’line eklendi.` : 'Setteki araçlar zaten sabitli veya raf dolu (8/8).',
    workflowExternalNote: 'Dış takviye:',
    workflowInspectTool: 'detaylarını gör',
    footerDisclaimer:
      'G-Wayfinder (GWF) bağımsız ve açık kaynaklı bir rehberdir. Google LLC ile bağlantısı yoktur; hiçbir Google logosu içermez ve hesap bilginizi toplamaz.',
    footerContribute: 'GitHub’da incele / Katkı yap',
    footerVerified: 'Veri doğrulama',
    footerBuiltBy: 'MIT Lisansı',
    statsToolsLabel: 'Seçilmiş araç',
    statsFreeNoCardLabel: 'Kartsız ücretsiz başlangıç',
    statsWorkflowsLabel: 'İş akışı reçetesi',
    statsVerifiedLabel: 'Son doğrulama',
    activeSearchBadge: 'Sıralama: en ilgili eşleşme',
  },
  en: {
    unofficialBadge: 'Independent / Unofficial',
    brandSubtitle: 'Google Ecosystem Navigator',
    navTools: 'Tools',
    navWorkflows: 'Workflows',
    installApp: 'Install App',
    themeToDark: 'Switch to dark theme',
    themeToLight: 'Switch to light theme',
    heroEyebrow: '2026 VERIFIED · 27 CURATED TOOLS · NO LOGIN',
    heroTitle: 'Find the right Google tool by what you actually need to do.',
    heroDescription:
      'No Gmail or Maps filler. An open-source directory that is candid about free-tier quotas, credit card requirements, and where Google still falls short.',
    searchPlaceholder: 'Search tool, task, or competitor: "free SQL", "Perplexity", "Whisk", "PDF podcast"...',
    searchClear: 'Clear search',
    searchShortcutHint: 'Focus: /',
    quickIntentsLabel: 'Try:',
    pinnedTitle: 'My Core 8',
    pinnedSubtitle: 'Stored locally in this browser (localStorage). No password or Google sign-in.',
    pinnedEmpty: 'Pin your daily tools for a calm, one-click launcher.',
    pinnedStarterLabel: 'Quick start:',
    pinnedLimitToast: 'You can pin up to 8 tools. Unpin one to add another.',
    pinAction: 'Pin',
    unpinAction: 'Pinned',
    roleFilterLabel: 'Target Role',
    allRoles: 'All',
    categoryFilterLabel: 'Navigator Topics',
    allCategories: 'All Topics',
    pricingFilterLabel: 'Plan',
    allPricing: 'All',
    noCardOnly: 'No credit card',
    clearFilters: 'Reset filters',
    resultsCount: (shown, total) => `${shown} / ${total} tools`,
    emptyTitle: 'No matching tools found',
    emptyDescription:
      'Try a different task keyword or clear the active role, topic, and plan filters.',
    detailsAction: 'Details',
    openAction: 'Open',
    labsBadge: 'Labs / Beta',
    noCardBadge: 'No card',
    cardNeededBadge: 'Card req.',
    replacesPrefix: 'Alternative to:',
    legacyMatchPrefix: 'Former name:',
    drawerClose: 'Close panel',
    drawerVerifiedLabel: 'Last verified',
    drawerPlanRealityTitle: 'Plan & Free-Tier Reality',
    drawerCardStatusLabel: 'Card needed to start free',
    drawerCardNotRequired: 'No',
    drawerCardRequired: 'Billing account required',
    drawerSufficiencyTitle: 'Standalone Sufficiency',
    drawerHonestLimitTitle: 'Honest Limit & External Pairing',
    drawerReplacesTitle: 'Which Paid Tools Can It Replace?',
    drawerLegacyTitle: 'Merged / Retired Google Name Note',
    drawerUseCasesTitle: 'Concrete Use Cases',
    drawerPairsWithTitle: 'Pairs Well With',
    drawerOpenOfficial: 'Open official tool',
    drawerPinTool: 'Pin to My Core 8',
    drawerPinnedTool: 'Pinned in My Core 8',
    workflowsEyebrow: 'READY CHAINS',
    workflowsTitle: '6 Ready-Made Workflow Recipes',
    workflowsDescription:
      'Small complementary Google stacks built around real goals instead of endless link lists. Click any step to inspect its limits.',
    workflowPinSet: 'Pin this stack',
    workflowPinnedToast: (added) =>
      added > 0 ? `Added ${added} tool(s) to My Core 8.` : 'All tools are already pinned or shelf is full (8/8).',
    workflowExternalNote: 'External pairing:',
    workflowInspectTool: 'inspect details',
    footerDisclaimer:
      'G-Wayfinder (GWF) is an independent, unofficial open-source directory. Not affiliated with Google LLC. Uses no official Google logos and collects no credentials.',
    footerContribute: 'View on GitHub / Contribute',
    footerVerified: 'Verified',
    footerBuiltBy: 'MIT License',
    statsToolsLabel: 'Curated tools',
    statsFreeNoCardLabel: 'Start free, no card',
    statsWorkflowsLabel: 'Workflow recipes',
    statsVerifiedLabel: 'Last verified',
    activeSearchBadge: 'Sorted by relevance',
  },
};
