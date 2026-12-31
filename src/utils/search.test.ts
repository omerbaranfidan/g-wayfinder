import { describe, expect, it } from 'vitest';
import { TOOLS } from '../data/tools';
import { WORKFLOWS } from '../data/workflows';
import { ROLES, CATEGORIES } from '../data/meta';
import { normalizeText, searchTools } from './search';

describe('normalizeText', () => {
  it('folds Turkish characters and punctuation consistently', () => {
    expect(normalizeText('Ücretsiz SQL & Görselleştirme!')).toBe('ucretsiz sql gorsellestirme');
    expect(normalizeText('İŞ ZEKÂSI / Ölçüm')).toBe('is zekasi olcum');
  });
});

describe('searchTools', () => {
  it('matches Turkish intent queries without exact diacritics', () => {
    const sqlResults = searchTools(TOOLS, 'ucretsiz sql', 'tr');
    expect(sqlResults.length).toBeGreaterThan(0);
    expect(sqlResults[0].tool.id).toBe('bigquery-sandbox');

    const pdfResults = searchTools(TOOLS, 'pdf ozet', 'tr');
    expect(pdfResults.length).toBeGreaterThan(0);
    expect(pdfResults[0].tool.id).toBe('notebooklm');
  });

  it('routes competitor alternatives cleanly', () => {
    const perp = searchTools(TOOLS, 'Perplexity', 'tr');
    expect(perp[0].tool.id).toBe('gemini-deep-research');
    expect(perp[0].matchedReplacement).toMatch(/Perplexity/i);

    const tab = searchTools(TOOLS, 'Tableau', 'en');
    expect(tab[0].tool.id).toBe('looker-studio');
  });

  it('redirects retired or merged Google tool names to their active successors', () => {
    expect(searchTools(TOOLS, 'Whisk', 'tr')[0].tool.id).toBe('google-flow');
    expect(searchTools(TOOLS, 'Whisk', 'tr')[0].matchedLegacy).toBeTruthy();
    expect(searchTools(TOOLS, 'MusicFX', 'en')[0].tool.id).toBe('google-flow-music');
    expect(searchTools(TOOLS, 'Jules', 'tr')[0].tool.id).toBe('google-antigravity');
    expect(searchTools(TOOLS, 'Opal', 'en')[0].tool.id).toBe('gemini-gems');
  });

  it('finds newly added niche hidden gems accurately', () => {
    expect(searchTools(TOOLS, 'ücretsiz linux', 'tr')[0].tool.id).toBe('google-cloud-shell');
    expect(searchTools(TOOLS, 'TinyPNG', 'en')[0].tool.id).toBe('squoosh');
    expect(searchTools(TOOLS, 'patent arama', 'tr')[0].tool.id).toBe('google-patents');
    expect(searchTools(TOOLS, 'kodsuz yapay zeka', 'tr')[0].tool.id).toBe('teachable-machine');
    expect(searchTools(TOOLS, 'json-ld', 'en')[0].tool.id).toBe('rich-results-test');
  });

  it('returns all tools when query is empty', () => {
    expect(searchTools(TOOLS, '   ', 'tr')).toHaveLength(TOOLS.length);
  });
});

describe('catalog integrity', () => {
  const toolIds = new Set(TOOLS.map((t) => t.id));
  const roleIds = new Set(ROLES.map((r) => r.id));
  const categoryIds = new Set(CATEGORIES.map((c) => c.id));

  it('keeps exactly 42 unique, verified tools with complete TR/EN fields', () => {
    expect(TOOLS).toHaveLength(42);
    expect(toolIds.size).toBe(42);
    const gemCount = TOOLS.filter((t) => t.hiddenGem).length;
    expect(gemCount).toBe(20);

    for (const tool of TOOLS) {
      expect(tool.url.startsWith('https://')).toBe(true);
      expect(categoryIds.has(tool.category)).toBe(true);
      expect(tool.roles.length).toBeGreaterThan(0);
      for (const r of tool.roles) {
        expect(roleIds.has(r)).toBe(true);
      }
      expect(tool.summary.tr.trim().length).toBeGreaterThan(10);
      expect(tool.summary.en.trim().length).toBeGreaterThan(10);
      expect(tool.freeReality.tr.trim().length).toBeGreaterThan(10);
      expect(tool.freeReality.en.trim().length).toBeGreaterThan(10);
      expect(tool.honestLimit.tr.trim().length).toBeGreaterThan(10);
      expect(tool.honestLimit.en.trim().length).toBeGreaterThan(10);
      expect(tool.useCases.tr.length).toBeGreaterThan(0);
      expect(tool.useCases.en.length).toBeGreaterThan(0);
      expect(tool.searchKeywords.tr.length).toBeGreaterThan(0);
      expect(tool.searchKeywords.en.length).toBeGreaterThan(0);
      for (const pairId of tool.pairsWith) {
        expect(toolIds.has(pairId)).toBe(true);
      }
    }
  });

  it('keeps all workflow step references valid', () => {
    expect(WORKFLOWS).toHaveLength(6);
    for (const wf of WORKFLOWS) {
      expect(roleIds.has(wf.role)).toBe(true);
      expect(wf.steps.length).toBeGreaterThanOrEqual(3);
      for (const step of wf.steps) {
        expect(toolIds.has(step.toolId)).toBe(true);
        expect(step.action.tr.trim().length).toBeGreaterThan(5);
        expect(step.action.en.trim().length).toBeGreaterThan(5);
      }
    }
  });
});
