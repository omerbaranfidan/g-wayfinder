import type { Lang } from '../types/catalog';

interface UIStrings {
  unofficialBadge: string;
  navTools: string;
  navWorkflows: string;
  installApp: string;
  themeToDark: string;
  themeToLight: string;
  heroTitle: string;
  heroDescription: string;
  searchPlaceholder: string;
  searchButton: string;
  searchClear: string;
  quickIntentsLabel: string;
  pinnedTitle: string;
  pinnedHint: string;
  pinnedStarterLabel: string;
  pinnedLimitToast: string;
  pinAction: string;
  unpinAction: string;
  roleFilterLabel: string;
  allRoles: string;
  categoryFilterLabel: string;
  allCategoriesShort: string;
  pricingFilterLabel: string;
  allPricing: string;
  noCardTitle: string;
  noCardSub: string;
  hiddenGemsTitle: string;
  hiddenGemsSub: string;
  hiddenGemBadge: string;
  guideButton: string;
  tourTitle: string;
  tourSkip: string;
  tourBack: string;
  tourNext: string;
  tourFinish: string;
  tourSteps: { title: string; body: string }[];
  clearFilters: string;
  resultsCount: (shown: number, total: number) => string;
  emptyTitle: string;
  emptyDescription: string;
  freeRealityPrefix: string;
  detailsAction: string;
  openAction: string;
  labsBadge: string;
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
  activeSearchBadge: string;
}

export const UI_COPY: Record<Lang, UIStrings> = {
  tr: {
    unofficialBadge: 'Bağımsız / Resmi Değildir',
    navTools: 'Araçlar',
    navWorkflows: 'İş Akışları',
    installApp: 'Uygulamayı Kur',
    themeToDark: 'Koyu temaya geç',
    themeToLight: 'Açık temaya geç',
    heroTitle: 'Google ekosisteminde tahminle değil, ihtiyacına göre yolunu bul.',
    heroDescription:
      'Google’ın yapay zeka, bulut, veri, yazılım ve içerik araçlarını rolüne göre derleyen bağımsız rehber — gerçek ücretsiz plan sınırlarıyla.',
    searchPlaceholder: 'Görev, araç veya rakip ara: ücretsiz SQL, Perplexity, Whisk...',
    searchButton: 'Bul',
    searchClear: 'Aramayı temizle',
    quickIntentsLabel: 'Dene:',
    pinnedTitle: 'Benim Çekirdek 8’lim',
    pinnedHint: 'Başlatmak için bir araca tıkla veya aşağıdan yenilerini sabitle.',
    pinnedStarterLabel: 'Hızlı başla:',
    pinnedLimitToast: 'En fazla 8 araç sabitleyebilirsin. Yeni araç için birini çıkar.',
    pinAction: 'Sabitle',
    unpinAction: 'Sabitli',
    roleFilterLabel: 'Hedef Rol',
    allRoles: 'Tümü',
    categoryFilterLabel: 'Navigator Başlıkları',
    allCategoriesShort: 'Tümü',
    pricingFilterLabel: 'Plan Filtresi',
    allPricing: 'Tümü',
    noCardTitle: 'Kredi Kartsız',
    noCardSub: 'Kart/fatura isteyen araçları gizle',
    hiddenGemsTitle: 'Gizli Cevherler',
    hiddenGemsSub: 'Sadece az bilinen niş araçları göster',
    hiddenGemBadge: 'Niş Cevher',
    guideButton: 'Rehber',
    tourTitle: '30 Saniyede G-Wayfinder',
    tourSkip: 'Geç',
    tourBack: 'Geri',
    tourNext: 'İleri',
    tourFinish: 'Başla',
    tourSteps: [
      {
        title: 'Araç adını değil, ihtiyacını yaz',
        body: '“ücretsiz SQL”, “Perplexity” veya eski ad olan “Whisk” yaz; seni en doğru aktif Google aracına yönlendirir.',
      },
      {
        title: 'Rolünü, planını ve Gizli Cevherleri süz',
        body: 'Üstten rolünü, soldan başlığını seç. “Kredi Kartsız” ve “Gizli Cevherler” anahtarlarıyla keşif yap.',
      },
      {
        title: 'Gerçek sınırları gör & Çekirdek 8’lini kur',
        body: 'Her kartta ücretsiz plan gerçeği ve dürüst sınır notu var. Sık kullandıklarını sabitle, tek tıkla aç.',
      },
    ],
    clearFilters: 'Filtreleri sıfırla',
    resultsCount: (shown, total) => (shown === total ? `${total} araç` : `${shown} / ${total} araç`),
    emptyTitle: 'Eşleşen araç bulunamadı',
    emptyDescription:
      'Farklı bir problem kelimesi dene ya da seçili rol, başlık ve plan filtrelerini temizle.',
    freeRealityPrefix: 'Ücretsiz plan gerçeği:',
    detailsAction: 'Detaylar',
    openAction: 'Aç',
    labsBadge: 'Labs',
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
    workflowsEyebrow: 'HAZIR İŞ AKIŞLARI',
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
    activeSearchBadge: 'En ilgili eşleşmeler',
  },
  en: {
    unofficialBadge: 'Independent / Unofficial',
    navTools: 'Tools',
    navWorkflows: 'Workflows',
    installApp: 'Install App',
    themeToDark: 'Switch to dark theme',
    themeToLight: 'Switch to light theme',
    heroTitle: 'Navigate the Google ecosystem by task, not guesswork.',
    heroDescription:
      'An independent, role-based directory of Google AI, cloud, data, and creative tools—with honest free-tier limits.',
    searchPlaceholder: 'Search by task, tool, or competitor: free SQL, Perplexity, Whisk...',
    searchButton: 'Find',
    searchClear: 'Clear search',
    quickIntentsLabel: 'Try:',
    pinnedTitle: 'My Core 8',
    pinnedHint: 'Click a chip to launch, or pin tools from the directory below.',
    pinnedStarterLabel: 'Quick start:',
    pinnedLimitToast: 'You can pin up to 8 tools. Unpin one to add another.',
    pinAction: 'Pin',
    unpinAction: 'Pinned',
    roleFilterLabel: 'Target Role',
    allRoles: 'All',
    categoryFilterLabel: 'Navigator Categories',
    allCategoriesShort: 'All',
    pricingFilterLabel: 'Plan Filter',
    allPricing: 'All',
    noCardTitle: 'No Credit Card',
    noCardSub: 'Hide billing-required tools',
    hiddenGemsTitle: 'Hidden Gems',
    hiddenGemsSub: 'Show lesser-known niche tools only',
    hiddenGemBadge: 'Hidden Gem',
    guideButton: 'Guide',
    tourTitle: 'G-Wayfinder in 30 Seconds',
    tourSkip: 'Skip',
    tourBack: 'Back',
    tourNext: 'Next',
    tourFinish: 'Start exploring',
    tourSteps: [
      {
        title: 'Search by task or competitor',
        body: 'Type “free SQL”, “Perplexity”, or retired names like “Whisk” to jump straight to the right active Google tool.',
      },
      {
        title: 'Filter by role, plan & Hidden Gems',
        body: 'Pick your role above and topic on the left. Toggle “No Credit Card” or “Hidden Gems” to uncover niche finds.',
      },
      {
        title: 'Read honest limits & pin My Core 8',
        body: 'Every card reveals real free-tier caps and where Google falls short. Pin your favorites for a one-click launcher.',
      },
    ],
    clearFilters: 'Reset filters',
    resultsCount: (shown, total) => (shown === total ? `${total} tools` : `${shown} / ${total} tools`),
    emptyTitle: 'No matching tools found',
    emptyDescription:
      'Try a different task keyword or clear the active role, category, and plan filters.',
    freeRealityPrefix: 'Free-tier reality:',
    detailsAction: 'Details',
    openAction: 'Open',
    labsBadge: 'Labs',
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
    workflowsEyebrow: 'READY WORKFLOWS',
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
    activeSearchBadge: 'Sorted by relevance',
  },
};
