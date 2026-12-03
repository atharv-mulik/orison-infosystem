export interface ServiceItem {
  id: number;
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  badge: string;
  tagline: string;
  summary: string;
  heroMetric: string;
  iconName: string;
  accentColor: string;
  deliverables: string[];
  techStack: string[];
  outcomes: { label: string; value: string }[];
  faqs: { q: string; a: string }[];
}

export interface IndustryItem {
  id: number;
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  iconName: string;
  compliance: string[];
  challenges: string[];
  solutions: string[];
  impactStat: string;
}

export interface CaseStudyItem {
  id: number;
  slug: string;
  title: string;
  clientProfile: string;
  industry: string;
  serviceTag: string;
  headlineMetric: string;
  summary: string;
  challenge: string;
  solution: string;
  architecture: string[];
  metrics: { label: string; value: string }[];
}

export interface InsightItem {
  id: number;
  slug: string;
  title: string;
  category: string;
  readTime: string;
  author: string;
  authorRole: string;
  publishedDate: string;
  excerpt: string;
  content: string[];
  tags: string[];
}

export interface JobItem {
  id: number;
  slug: string;
  title: string;
  department: string;
  location: string;
  workMode: string;
  experience: string;
  summary: string;
  skills: string[];
}

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
  category: string;
}

export interface TestimonialItem {
  id: number;
  quote: string;
  role: string;
  sector: string;
  outcome_badge: string;
}

export interface HubItem {
  id: string;
  city: string;
  role: string;
  address: string;
  timezone: string;
  tzLabel: string;
  focus: string;
  mapUrl: string;
  coords: string;
}

export interface BootstrapData {
  services: ServiceItem[];
  industries: IndustryItem[];
  caseStudies: CaseStudyItem[];
  insights: InsightItem[];
  jobs: JobItem[];
  faqs: FaqItem[];
  testimonials: TestimonialItem[];
  hubs: HubItem[];
}

export interface ConsultationDraft {
  serviceInterest?: string;
  message?: string;
  estimatorPayload?: Record<string, unknown>;
}
