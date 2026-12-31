export type Lang = 'tr' | 'en';

export interface LocalizedText {
  tr: string;
  en: string;
}

export interface LocalizedList {
  tr: string[];
  en: string[];
}

export type RoleId = 'student' | 'dev' | 'data' | 'creator' | 'design';

export type CategoryId = 'research' | 'dev' | 'data' | 'media' | 'design' | 'growth';

export type PricingTier = 'free' | 'freemium' | 'ai_pro_recommended' | 'cloud_free';

export type SufficiencyLevel = 'standalone_pro' | 'standalone_mid' | 'prototype_boost';

export type ToolStatus = 'active' | 'labs';

export interface ToolItem {
  id: string;
  name: string;
  url: string;
  category: CategoryId;
  roles: RoleId[];
  pricingTier: PricingTier;
  cardRequired: boolean;
  sufficiency: SufficiencyLevel;
  status: ToolStatus;
  hiddenGem?: boolean;
  lastVerified: '2026-12-31';
  summary: LocalizedText;
  freeReality: LocalizedText;
  replaces: string[];
  legacyAliases?: string[];
  legacyNote?: LocalizedText;
  searchKeywords: LocalizedList;
  useCases: LocalizedList;
  honestLimit: LocalizedText;
  pairsWith: string[];
}

export interface WorkflowStep {
  toolId: string;
  action: LocalizedText;
}

export interface WorkflowRecipe {
  id: string;
  role: RoleId;
  title: LocalizedText;
  goal: LocalizedText;
  steps: WorkflowStep[];
  externalTip?: LocalizedText;
}

export interface RoleMeta {
  id: RoleId;
  label: LocalizedText;
  shortLabel: LocalizedText;
  hint: LocalizedText;
}

export interface CategoryMeta {
  id: CategoryId;
  label: LocalizedText;
  shortLabel: LocalizedText;
  description: LocalizedText;
}

export interface StarterPack {
  id: string;
  role: RoleId;
  label: LocalizedText;
  toolIds: string[];
}
