export type ProjectCategory = 'All' | 'Agentic AI' | 'Systems & Data' | 'ML & Research';

export type ArchitectureId =
  | 'agentic-ide'
  | 'standup-autobot'
  | 'multimodal-rag'
  | 'event-detector'
  | 'predictive-rl-k8s'
  | 'adaframe-rl'
  | 'liver-histopathology'
  | 'aegistransfer';

export interface ProjectMetric {
  label: string;
  value: string;
  detail?: string;
  liveKey?: 'agentic' | 'standup';
}

export interface BenchmarkBar {
  label: string;
  valueText: string;
  percent: number; // 0..100 visual bar width
  tone?: 'accent' | 'emerald' | 'muted' | 'baseline';
  note?: string;
}

export interface BenchmarkGroup {
  title: string;
  subtitle?: string;
  bars: BenchmarkBar[];
}

export interface ProjectLink {
  label: string;
  href: string;
  kind: 'github' | 'openvsx' | 'ieee' | 'live';
}

export interface FlagshipProject {
  id: ArchitectureId;
  index: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  period: string;
  roleMeta: string;
  primaryMetric: {
    value: string;
    label: string;
    liveKey?: 'agentic' | 'standup';
  };
  secondaryMetric: {
    value: string;
    label: string;
  };
  summary: string;
  problem: string;
  approach: string;
  highlights: string[];
  metrics: ProjectMetric[];
  benchmarks: BenchmarkGroup[];
  stack: string[];
  links: ProjectLink[];
  featured?: boolean;
  footnote?: string;
}

export interface ShippedTool {
  id: string;
  title: string;
  tagline: string;
  description: string;
  liveUrl: string;
  repoUrl: string;
  stack: string[];
  badge: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  companyUrl?: string;
  period: string;
  location: string;
  type: string;
  current?: boolean;
  bullets: string[];
}

export interface EducationItem {
  institution: string;
  credential: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  detail?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  issued: string;
  credentialId: string;
  verifyUrl: string;
  focus: string;
}

export interface OpenVsxExtensionStats {
  downloads: number;
  version: string;
  updatedAt?: string;
}

export interface OpenVsxState {
  agentic: OpenVsxExtensionStats;
  standup: OpenVsxExtensionStats;
  total: number;
  status: 'loading' | 'live' | 'fallback';
}
