export type EvidenceStatus =
  | 'confirmed_current'
  | 'official_claim'
  | 'historical_snapshot'
  | 'calculated'
  | 'pending_verification'
  | 'conflicted';

export type BillingCycle = '月付' | '季付' | '半年付' | '年付' | '一次性';

export interface PlanRecord {
  planId: string;
  name: string;
  billingCycle: BillingCycle;
  price: number;
  currency: 'CNY';
  quotaGB: number | null;
  quotaPeriod: '每月' | '一次性' | '待核验';
  multiplier: string;
  monthlyEquivalent: number | null; // 仅固定月周期可计算；一次性包为 null
  perGBCost: number | null; // 同口径有效额度每GB成本
  notes?: string;
  evidenceStatus: EvidenceStatus;
}

export interface BrandFAQ {
  q: string;
  a: string;
}

export interface BrandUpdateLog {
  date: string;
  summary: string;
  source: string;
}

export interface BrandRecord {
  brandId: string;
  slug: string;
  brandName: string;
  aliases: string[];
  logo: string;
  logoStatus: 'verified_official' | 'pending_verification';
  logoSourceNote: string;
  officialEntry: string;
  linkStatus: 'user_confirmed_official';
  linkOwnership: 'brand_official_entry';
  commercialRelation: 'primary_featured' | 'included_review';
  isPrimaryFeatured: boolean;
  foundedYear: string;
  intro: string;
  positioning: string;
  lineType: string;
  lineClaimNote: string;
  regions: string[];
  regionNote: string;
  protocols: string[];
  ipType: string;
  deviceLimit: string;
  platforms: string[];
  clientSupport: string[];
  aiStreamingClaims: string[];
  aiStreamingNote: string;
  couponCode: string | null;
  couponNote: string | null;
  resetPolicy: string;
  refundPolicy: string;
  knownConflicts: string[];
  unknownFields: string[];
  plans: PlanRecord[];
  lowestMonthlyPrice: number | null;
  lowestAnnualPrice: number | null;
  sourceRefs: string[];
  observedAt: string;
  verifiedAt: string;
  reviewDue: string;
  evidenceStatus: EvidenceStatus;
  independentTestStatus: 'pending_test';
  reviewUrl: string;
  accentColor: string;
  faqs: BrandFAQ[];
  updateLogs: BrandUpdateLog[];
}

export interface ClientRecord {
  clientId: string;
  slug: string;
  name: string;
  aliases: string[];
  kind: 'GUI' | 'core' | 'router-plugin' | 'cli';
  developer: string;
  officialSite: string | null;
  repository: string | null;
  storeUrl: string | null;
  license: string;
  pricingModel: '免费开源' | '商业付费' | '免费+内购' | '待核验';
  maintenanceStatus: '活跃维护' | '维护状态待核实' | '历史归档';
  platforms: string[];
  architectures: string[];
  cores: string[];
  protocols: string[];
  subscriptionFormats: string[];
  features: string[];
  limitations: string[];
  summary: string;
  verifiedAt: string;
}

export interface FAQItem {
  id: string;
  category:
    | '选型决策'
    | '速度与稳定性'
    | '套餐与计费'
    | '客户端与订阅'
    | '系统配置'
    | '网络与故障'
    | '退款与风险'
    | '品牌档案';
  question: string;
  answer: string;
  relatedUrl: string;
  brandId?: string;
}
