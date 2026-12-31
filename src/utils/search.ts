import type { Lang, ToolItem } from '../types/catalog';

const TR_CHAR_MAP: Record<string, string> = {
  ç: 'c',
  ğ: 'g',
  ı: 'i',
  İ: 'i',
  I: 'i',
  ö: 'o',
  ş: 's',
  ü: 'u',
};

export function normalizeText(input: string): string {
  const mapped = input.replace(/[çğıİIöşü]/g, (ch) => TR_CHAR_MAP[ch] ?? ch);
  return mapped
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9+\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export interface SearchMatch {
  tool: ToolItem;
  score: number;
  matchedLegacy?: string;
  matchedReplacement?: string;
}

export function searchTools(tools: ToolItem[], rawQuery: string, lang: Lang): SearchMatch[] {
  const normalizedQuery = normalizeText(rawQuery);
  if (!normalizedQuery) {
    return tools.map((tool) => ({ tool, score: 0 }));
  }

  const tokens = normalizedQuery.split(' ').filter(Boolean);
  const results: SearchMatch[] = [];

  for (const tool of tools) {
    const nameNorm = normalizeText(tool.name);
    const legacyList = tool.legacyAliases ?? [];
    const legacyNorms = legacyList.map((item) => ({ raw: item, norm: normalizeText(item) }));
    const replacesNorms = tool.replaces.map((item) => ({ raw: item, norm: normalizeText(item) }));
    const keywordText = normalizeText([
      ...tool.searchKeywords[lang],
      ...tool.searchKeywords[lang === 'tr' ? 'en' : 'tr'],
    ].join(' '));
    const bodyText = normalizeText([
      tool.summary[lang],
      tool.freeReality[lang],
      tool.useCases[lang].join(' '),
      tool.honestLimit[lang],
      tool.category,
      tool.roles.join(' '),
    ].join(' '));

    let score = 0;
    let matchedLegacy: string | undefined;
    let matchedReplacement: string | undefined;
    let matchedTokens = 0;

    if (nameNorm === normalizedQuery) {
      score += 140;
    } else if (nameNorm.startsWith(normalizedQuery)) {
      score += 110;
    } else if (nameNorm.includes(normalizedQuery)) {
      score += 95;
    }

    for (const legacy of legacyNorms) {
      if (legacy.norm === normalizedQuery || legacy.norm.includes(normalizedQuery) || normalizedQuery.includes(legacy.norm)) {
        score += 90;
        matchedLegacy = legacy.raw;
        break;
      }
    }

    for (const rep of replacesNorms) {
      if (rep.norm === normalizedQuery || rep.norm.includes(normalizedQuery)) {
        score += 80;
        matchedReplacement = rep.raw;
        break;
      }
    }

    for (const token of tokens) {
      let tokenScore = 0;
      if (nameNorm.includes(token)) {
        tokenScore = Math.max(tokenScore, 60);
      }
      for (const legacy of legacyNorms) {
        if (legacy.norm.includes(token)) {
          tokenScore = Math.max(tokenScore, 55);
          if (!matchedLegacy) matchedLegacy = legacy.raw;
        }
      }
      for (const rep of replacesNorms) {
        if (rep.norm.includes(token)) {
          tokenScore = Math.max(tokenScore, 50);
          if (!matchedReplacement) matchedReplacement = rep.raw;
        }
      }
      if (keywordText.includes(token)) {
        tokenScore = Math.max(tokenScore, 45);
      }
      if (bodyText.includes(token)) {
        tokenScore = Math.max(tokenScore, 22);
      }

      if (tokenScore > 0) {
        matchedTokens += 1;
        score += tokenScore;
      }
    }

    if (matchedTokens === 0 && score === 0) {
      continue;
    }

    if (tokens.length > 1) {
      if (matchedTokens === tokens.length) {
        score += 35;
      } else if (matchedTokens < Math.ceil(tokens.length / 2) && !matchedLegacy && !matchedReplacement) {
        continue;
      }
    }

    results.push({ tool, score, matchedLegacy, matchedReplacement });
  }

  return results.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.tool.name.localeCompare(b.tool.name, lang);
  });
}
