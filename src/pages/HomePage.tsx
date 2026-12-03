import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  Layers,
  Lock,
  Mail,
  MapPin,
  Shield,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DynamicIcon } from '../components/IconMap';
import { ConsultationForm } from '../components/ConsultationForm';

const PARTNERS = [
  'Oracle NetSuite',
  'Private Enterprise AI',
  'Salesforce',
  'ServiceNow',
  'Google Cloud',
  'Microsoft Azure',
  'Amazon Web Services',
  'Kubernetes',
  'Apache Kafka',
  'React & TypeScript',
];

const METHODOLOGY = [
  {
    step: '01',
    title: 'Discover',
    duration: 'Week 1–2',
    summary: 'Audit current ERP ledgers, CRM handoffs, cloud topology, and AI data security boundaries.',
    deliverable: 'Architecture Gap Matrix & TCO Business Case',
  },
  {
    step: '02',
    title: 'Design',
    duration: 'Week 2–3',
    summary: 'Blueprint zero-trust VPC perimeters, NetSuite OneWorld schemas, and deterministic agentic guardrails.',
    deliverable: 'Signed Target Topology & Sprint Blueprint',
  },
  {
    step: '03',
    title: 'Build',
    duration: 'Week 3–7',
    summary: 'Ship SuiteScript 2.1 modules, private vLLM RAG pipelines, and API-led integrations in weekly demos.',
    deliverable: 'Staging Environment + Automated Regression Suite',
  },
  {
    step: '04',
    title: 'Deploy',
    duration: 'Week 7–8',
    summary: 'Execute zero-downtime data migration, RBAC cutover, load verification, and team enablement.',
    deliverable: 'Production Go-Live & Runbook Handover',
  },
  {
    step: '05',
    title: 'Support',
    duration: '24/7 Ongoing',
    summary: 'Follow-the-sun SLA monitoring across Pune, Pittsfield, and Mississauga with continuous FinOps & AI drift checks.',
    deliverable: '99.9% Uptime SLA & Monthly Optimization Reviews',
  },
];

const TECH_TABS: Record<string, string[]> = {
  'AI & Data': ['Private LLMs (vLLM)', 'LangGraph Agents', 'pgvector / Qdrant', 'Enterprise RAG', 'LoRA Fine-Tuning', 'MLOps & Guardrails'],
  Backend: ['Java 17 & Spring Boot', 'Node.js 20', 'Python / FastAPI', 'Apache Kafka', 'Kubernetes & Docker', 'Microservices'],
  Data: ['PostgreSQL 14', 'Snowflake & BigQuery', 'MongoDB 7', 'Redis 7', 'dbt Pipelines', 'ElasticSearch'],
  Frontend: ['React 19 & TypeScript', 'Next.js SSR', 'Tailwind CSS', 'Lightning Web Components', 'Progressive Web Apps'],
  Security: ['Zero-Trust VPC', 'OAuth 2.0 / OIDC', 'SOC2 Type II', 'HIPAA Compliance', 'GDPR Controls', 'RBAC Retrieval'],
};

function LiveHubClock({ timezone }: { timezone: string }) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(id);
  }, []);

  const formatted = useMemo(() => {
    try {
      return new Intl.DateTimeFormat('en-US', {
        timeZone: timezone,
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      }).format(now);
    } catch {
      return '--:--';
    }
  }, [now, timezone]);

  return <span>{formatted}</span>;
}

export function HomePage() {
  const { data, openConsultation } = useApp();
  const [heroMode, setHeroMode] = useState<'ai' | 'netsuite'>('ai');
  const [serviceFilter, setServiceFilter] = useState<string>('All');
  const [activePhase, setActivePhase] = useState(0);
  const [activeTechTab, setActiveTechTab] = useState<string>('AI & Data');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [aiCompareMode, setAiCompareMode] = useState<'private' | 'public'>('private');

  const services = data?.services ?? [];
  const industries = data?.industries ?? [];
  const caseStudies = data?.caseStudies ?? [];
  const insights = data?.insights ?? [];
  const faqs = data?.faqs ?? [];
  const testimonials = data?.testimonials ?? [];
  const hubs = data?.hubs ?? [];

  const serviceCategories = ['All', 'Flagship Practice', 'Enterprise Platforms', 'Cloud & Data', 'Advisory & Delivery', 'Operations & Talent'];
  const filteredServices =
    serviceFilter === 'All' ? services : services.filter((s) => s.category === serviceFilter);

  return (
    <div id="top" className="overflow-x-clip">
      {/* 1. HERO SECTION */}
      <section className="relative mesh-hero-dark grid-pattern border-b border-[var(--border-subtle)] pt-14 pb-20 lg:pt-20 lg:pb-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1.5 font-mono text-xs font-medium text-cyan-300">
              <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
              AI-FIRST · ORACLE NETSUITE SPECIALISTS · EST. 2015
            </div>

            <h1 className="font-display text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
              Enterprise AI &{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                Oracle NetSuite
              </span>
              , Engineered as One.
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              Orison Info System delivers <strong className="text-[var(--text-primary)]">Private Enterprise AI</strong>{' '}
              that never leaves your VPC alongside certified{' '}
              <strong className="text-[var(--text-primary)]">Oracle NetSuite ERP</strong>, Salesforce, ServiceNow, and
              multi-cloud engineering across India, USA, and Canada.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                onClick={() => openConsultation({})}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-cyan-500/25 transition hover:brightness-110"
              >
                Get a Free Consultation <ArrowRight className="h-4 w-4" />
              </button>
              <Link
                to="/estimator"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-glass)] px-5 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition hover:border-cyan-400 hover:text-cyan-300"
              >
                <Sparkles className="h-4 w-4 text-cyan-400" /> AI & ERP ROI Estimator
              </Link>
              <Link
                to="/case-studies"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-[var(--text-secondary)] transition hover:text-cyan-400"
              >
                View Outcomes <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-glass)] px-3 py-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-400" /> 0 Bytes Public AI Egress
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-glass)] px-3 py-1.5">
                <Layers className="h-4 w-4 text-cyan-400" /> Multi-Cloud (AWS · GCP · Azure)
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-glass)] px-3 py-1.5">
                <Clock className="h-4 w-4 text-violet-400" /> 24/7 Follow-the-Sun SLA
              </span>
            </div>
          </div>

          {/* Interactive Live Architecture Blueprint Console */}
          <div className="lg:col-span-5">
            <div className="card-glass overflow-hidden rounded-3xl shadow-2xl shadow-cyan-950/30">
              <div className="dark-panel flex items-center justify-between border-b border-[var(--border-subtle)] bg-slate-950/90 px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-cyan-400" />
                  <span className="font-mono text-xs font-medium text-slate-200">
                    orison-architecture-telemetry
                  </span>
                </div>
                <div className="flex rounded-lg border border-slate-700/80 bg-slate-900 p-0.5 text-[11px]">
                  <button
                    onClick={() => setHeroMode('ai')}
                    className={`rounded-md px-2.5 py-1 font-medium transition ${
                      heroMode === 'ai' ? 'bg-cyan-500 text-slate-950' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Private AI VPC
                  </button>
                  <button
                    onClick={() => setHeroMode('netsuite')}
                    className={`rounded-md px-2.5 py-1 font-medium transition ${
                      heroMode === 'netsuite' ? 'bg-blue-500 text-white' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    NetSuite Core
                  </button>
                </div>
              </div>

              {heroMode === 'ai' ? (
                <div className="space-y-4 p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-wider text-cyan-400">
                        Sovereign AI Perimeter
                      </div>
                      <div className="font-display text-lg font-bold text-[var(--text-primary)]">
                        VPC-Resident RAG & Tool Agents
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-400">
                      <Lock className="h-3 w-3" /> ISOLATED
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {[
                      { label: 'Model Inference Cluster', val: 'vLLM · Customer VPC GPU', badge: '0 External Calls' },
                      { label: 'Vector & RBAC Grounding', val: 'Qdrant / pgvector + IAM ACLs', badge: '98.4% Grounded' },
                      { label: 'ERP / ITSM Tool Gates', val: 'NetSuite + ServiceNow Drafts', badge: 'Human-Approved' },
                    ].map((row) => (
                      <div
                        key={row.label}
                        className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)]/80 px-3.5 py-2.5"
                      >
                        <div>
                          <div className="text-xs font-semibold text-[var(--text-primary)]">{row.label}</div>
                          <div className="font-mono text-[11px] text-[var(--text-secondary)]">{row.val}</div>
                        </div>
                        <span className="rounded-md bg-cyan-500/10 px-2 py-1 font-mono text-[10px] text-cyan-300">
                          {row.badge}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-2.5 pt-1 text-center">
                    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)]/60 p-2.5">
                      <div className="font-display text-lg font-bold text-cyan-400">-52%</div>
                      <div className="text-[10px] text-[var(--text-secondary)]">Doc Overhead</div>
                    </div>
                    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)]/60 p-2.5">
                      <div className="font-display text-lg font-bold text-emerald-400">0 B</div>
                      <div className="text-[10px] text-[var(--text-secondary)]">Public Egress</div>
                    </div>
                    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)]/60 p-2.5">
                      <div className="font-display text-lg font-bold text-violet-400">3–4 wk</div>
                      <div className="text-[10px] text-[var(--text-secondary)]">Pilot Launch</div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-wider text-blue-400">
                        Global ERP Backbone
                      </div>
                      <div className="font-display text-lg font-bold text-[var(--text-primary)]">
                        Oracle NetSuite OneWorld CoE
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/15 px-2.5 py-1 font-mono text-[10px] font-semibold text-blue-300">
                      MULTI-ENTITY
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {[
                      { label: 'Financial Consolidation', val: 'Multi-Currency + Intercompany', badge: '60% Faster Close' },
                      { label: 'SuiteScript 2.1 & ARM', val: 'Map/Reduce + ASC 606 Schedules', badge: 'Audit-Ready' },
                      { label: 'CRM & 3PL Sync Bus', val: 'Salesforce CPQ + Celigo / RESTlets', badge: '99.9% SLA' },
                    ].map((row) => (
                      <div
                        key={row.label}
                        className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)]/80 px-3.5 py-2.5"
                      >
                        <div>
                          <div className="text-xs font-semibold text-[var(--text-primary)]">{row.label}</div>
                          <div className="font-mono text-[11px] text-[var(--text-secondary)]">{row.val}</div>
                        </div>
                        <span className="rounded-md bg-blue-500/10 px-2 py-1 font-mono text-[10px] text-blue-300">
                          {row.badge}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-2.5 pt-1 text-center">
                    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)]/60 p-2.5">
                      <div className="font-display text-lg font-bold text-blue-400">60%</div>
                      <div className="text-[10px] text-[var(--text-secondary)]">Faster Close</div>
                    </div>
                    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)]/60 p-2.5">
                      <div className="font-display text-lg font-bold text-cyan-400">94%</div>
                      <div className="text-[10px] text-[var(--text-secondary)]">O2C Automated</div>
                    </div>
                    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)]/60 p-2.5">
                      <div className="font-display text-lg font-bold text-emerald-400">200+</div>
                      <div className="text-[10px] text-[var(--text-secondary)]">Clients Served</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. KPI STRIP & ECOSYSTEM MARQUEE */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              { value: '200+', label: 'Enterprises Served Worldwide' },
              { value: '2015', label: 'Engineering Excellence Since' },
              { value: '99.9%', label: 'Production Managed Uptime SLA' },
              { value: '3 Hubs', label: 'India · USA · Canada Delivery' },
            ].map((stat) => (
              <div key={stat.label} className="border-l-2 border-cyan-500/50 pl-4">
                <div className="font-display text-2xl font-extrabold text-[var(--text-primary)] sm:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-0.5 text-xs text-[var(--text-secondary)]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 overflow-hidden border-t border-[var(--border-subtle)] pt-5">
          <div className="animate-marquee gap-10">
            {[...PARTNERS, ...PARTNERS].map((p, idx) => (
              <span
                key={`${p}-${idx}`}
                className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]"
              >
                ◆ {p}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FLAGSHIP PRACTICES */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-cyan-400">
              Our Flagship Practices
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)]">
              Two Deep Specialisms, One Accountable Partner
            </h2>
          </div>
          <Link to="/estimator" className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-400 hover:underline">
            Model your combined ROI <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Private AI Flagship */}
          <div className="dark-panel relative overflow-hidden rounded-3xl border border-cyan-500/35 bg-gradient-to-br from-slate-900 via-[#0b152a] to-[#111936] p-7 text-white shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/20 px-3 py-1 font-mono text-[11px] font-semibold text-cyan-300">
                <BrainCircuit className="h-3.5 w-3.5" /> FLAGSHIP PRACTICE · PRIVATE AI
              </span>
              <span className="font-mono text-xs text-emerald-400">0% External Egress</span>
            </div>
            <h3 className="font-display text-2xl font-bold">Private Enterprise AI & Agentic RAG</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
              Run production LLMs, vector search, and permission-scoped tool agents strictly inside your own AWS, Azure,
              GCP VPC, or on-premise cluster—purpose-built for finance, healthcare, and legal sovereignty.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {['vLLM Inference', 'RBAC RAG', 'LangGraph Agents', 'HIPAA & SOC2 Guardrails'].map((t) => (
                <span key={t} className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-200">
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-4">
              <Link
                to="/services/ai-solutions"
                className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-400 px-4 py-2 text-xs font-bold text-slate-950 transition hover:bg-cyan-300"
              >
                Explore Private AI <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <button
                onClick={() => openConsultation({ serviceInterest: 'Private Enterprise AI Solutions' })}
                className="text-xs font-semibold text-cyan-300 hover:underline"
              >
                Request AI Assessment
              </button>
            </div>
          </div>

          {/* NetSuite Flagship */}
          <div className="card-glass relative overflow-hidden rounded-3xl p-7 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/15 px-3 py-1 font-mono text-[11px] font-semibold text-blue-400">
                <Layers className="h-3.5 w-3.5" /> FLAGSHIP PRACTICE · ORACLE NETSUITE
              </span>
              <span className="font-mono text-xs text-blue-400">60% Faster Close</span>
            </div>
            <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
              Oracle NetSuite OneWorld & SuiteCloud
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              Consolidate multi-subsidiary financials, automate order-to-cash with SuiteScript 2.1, and connect
              Salesforce, 3PL warehouses, and AI copilots into a single real-time ERP system of record.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {['NetSuite OneWorld', 'SuiteScript 2.1', 'ASC 606 ARM', 'Celigo & Boomi'].map((t) => (
                <span
                  key={t}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-4">
              <Link
                to="/services/netsuite"
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-blue-500"
              >
                Explore NetSuite CoE <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <button
                onClick={() => openConsultation({ serviceInterest: 'Oracle NetSuite ERP Engineering' })}
                className="text-xs font-semibold text-blue-400 hover:underline"
              >
                Schedule ERP Review
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ABOUT ORISON */}
      <section id="about" className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-4">
              <span className="font-mono text-xs uppercase tracking-wider text-cyan-400">
                About Orison · Trusted Since 2015
              </span>
              <h2 className="font-display text-3xl font-bold text-[var(--text-primary)]">
                10+ Years Engineering Systems That Enterprises Actually Trust
              </h2>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                <strong>Our Mission:</strong> Make modern ERP, secure AI, and scalable software genuinely transformative
                for the businesses we serve.
              </p>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                <strong>Our Vision:</strong> To be the partner enterprises trust through every major platform shift—from
                cloud to private agentic AI and beyond.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
              {[
                {
                  icon: Shield,
                  title: 'Security First',
                  desc: 'Zero-trust VPC topologies, SOC2/HIPAA controls, and private AI isolation baked into every sprint.',
                },
                {
                  icon: Zap,
                  title: 'Measurable Outcomes',
                  desc: 'Every engagement targets hard business telemetry: close-cycle speed, MTTR drop, and cycle velocity.',
                },
                {
                  icon: ShieldCheck,
                  title: 'True Partnership',
                  desc: 'Integrated India, US, and Canada teams operating under one SLA—never fragmented subcontractors.',
                },
              ].map((pillar) => (
                <div key={pillar.title} className="card-glass rounded-2xl p-5">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-400">
                    <pillar.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-bold text-[var(--text-primary)]">{pillar.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">{pillar.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. COMPREHENSIVE 10 SERVICES MATRIX */}
      <section id="services" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-cyan-400">
              Our Services (10 Practices)
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)]">
              Comprehensive Enterprise Technology Solutions
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {serviceCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setServiceFilter(cat)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                  serviceFilter === cat
                    ? 'bg-cyan-500 text-slate-950 font-semibold'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-cyan-400/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((svc) => {
            const isAi = svc.slug === 'ai-solutions';
            return (
              <Link
                key={svc.slug}
                to={`/services/${svc.slug}`}
                className={`group flex flex-col justify-between rounded-2xl p-6 transition hover:-translate-y-0.5 ${
                  isAi
                    ? 'dark-panel border border-cyan-400/50 bg-gradient-to-br from-[#07162a] via-[#0c1d3d] to-[#17153b] text-white shadow-lg shadow-cyan-500/10'
                    : 'card-glass'
                }`}
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                        isAi
                          ? 'bg-cyan-400/20 text-cyan-300'
                          : 'border border-[var(--border-subtle)] bg-[var(--bg-base)] text-cyan-400'
                      }`}
                    >
                      <DynamicIcon name={svc.iconName} className="h-5 w-5" />
                    </div>
                    {svc.badge && (
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                          svc.badge === 'Flagship'
                            ? 'bg-cyan-500/20 text-cyan-300'
                            : 'bg-violet-500/20 text-violet-300'
                        }`}
                      >
                        {svc.badge}
                      </span>
                    )}
                  </div>

                  <h3
                    className={`font-display text-lg font-bold ${
                      isAi ? 'text-white' : 'text-[var(--text-primary)] group-hover:text-cyan-400'
                    }`}
                  >
                    {svc.shortTitle}
                  </h3>
                  <p className={`mt-2 text-xs leading-relaxed ${isAi ? 'text-slate-300' : 'text-[var(--text-secondary)]'}`}>
                    {svc.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3.5 text-xs">
                  <span className={`font-mono text-[11px] ${isAi ? 'text-cyan-300' : 'text-[var(--text-muted)]'}`}>
                    {svc.heroMetric.split('·')[0]}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-cyan-400">
                    Details <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 6. PRIVATE AI SHOWCASE & INTERACTIVE COMPARISON */}
      <section id="ai" className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <span className="font-mono text-xs uppercase tracking-wider text-cyan-400">
                Zero-Egress Private AI
              </span>
              <h2 className="font-display text-3xl font-bold text-[var(--text-primary)]">
                Private AI That Never Leaves Your Infrastructure
              </h2>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                Public AI APIs expose proprietary financial ledgers, source code, and HIPAA patient data to external
                clouds. Orison deploys high-speed inference and RAG directly inside your VPC perimeter.
              </p>

              <div className="flex gap-2">
                <button
                  onClick={() => setAiCompareMode('private')}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                    aiCompareMode === 'private'
                      ? 'bg-cyan-500 text-slate-950'
                      : 'border border-[var(--border-subtle)] text-[var(--text-secondary)]'
                  }`}
                >
                  Orison Private VPC AI
                </button>
                <button
                  onClick={() => setAiCompareMode('public')}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                    aiCompareMode === 'public'
                      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                      : 'border border-[var(--border-subtle)] text-[var(--text-secondary)]'
                  }`}
                >
                  Public Cloud AI APIs
                </button>
              </div>

              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-5 space-y-3">
                {aiCompareMode === 'private' ? (
                  <>
                    {[
                      'Inference & embeddings run strictly in your AWS / Azure / GCP VPC or on-prem',
                      'Document-level RBAC enforced before context retrieval',
                      'Immutable OpenTelemetry audit logs + human approval gates for ERP actions',
                      'Zero third-party model training or external token retention',
                    ].map((pt) => (
                      <div key={pt} className="flex items-start gap-2.5 text-xs text-[var(--text-primary)]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </>
                ) : (
                  <>
                    {[
                      'Sensitive financial & clinical prompts cross external vendor APIs',
                      'Limited fine-grained row/entity RBAC enforcement across ERP data',
                      'Compliance friction with HIPAA, SOC2, and board data governance',
                      'Unpredictable per-token vendor pricing & rate-limit lock-in',
                    ].map((pt) => (
                      <div key={pt} className="flex items-start gap-2.5 text-xs text-rose-200/90">
                        <span className="mt-0.5 font-mono text-rose-400">✕</span>
                        <span>{pt}</span>
                      </div>
                    ))}
                  </>
                )}
              </div>
            </div>

            <div className="lg:col-span-6 grid gap-4 sm:grid-cols-2">
              {[
                { title: 'Private LLMs (vLLM)', desc: 'Dedicated GPU inference inside your VPC with predictable fixed latency.' },
                { title: 'Enterprise RAG', desc: 'Citation-grounded answers across SharePoint, NetSuite, PDFs, and SQL.' },
                { title: 'Agentic Workflows', desc: 'Autonomous triage, PO matching, and invoice exception drafting.' },
                { title: 'LoRA Fine-Tuning', desc: 'Domain-adapted models trained on your proprietary engineering & finance taxonomy.' },
                { title: 'PII & Guardrail Filters', desc: 'Automated redaction, prompt injection blocking, and policy checks.' },
                { title: 'MLOps Observability', desc: 'Continuous evaluation harnesses, drift alerts, and token cost telemetry.' },
              ].map((cap) => (
                <div key={cap.title} className="card-glass rounded-2xl p-4">
                  <h4 className="font-display text-sm font-bold text-[var(--text-primary)]">{cap.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">{cap.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. PROVEN DELIVERY METHODOLOGY */}
      <section id="process" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-8">
          <span className="font-mono text-xs uppercase tracking-wider text-cyan-400">Our Process</span>
          <h2 className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)]">
            A Proven 5-Stage Delivery Methodology
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-2 lg:col-span-5">
            {METHODOLOGY.map((m, idx) => (
              <button
                key={m.step}
                onClick={() => setActivePhase(idx)}
                className={`flex items-center justify-between rounded-2xl border p-4 text-left transition ${
                  activePhase === idx
                    ? 'border-cyan-400/60 bg-cyan-500/10'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-cyan-500/30'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span className="font-mono text-sm font-bold text-cyan-400">{m.step}</span>
                  <div>
                    <div className="font-display text-base font-bold text-[var(--text-primary)]">{m.title}</div>
                    <div className="font-mono text-[11px] text-[var(--text-muted)]">{m.duration}</div>
                  </div>
                </div>
                <ArrowRight className={`h-4 w-4 ${activePhase === idx ? 'text-cyan-400' : 'text-[var(--text-muted)]'}`} />
              </button>
            ))}
          </div>

          <div className="card-glass flex flex-col justify-between rounded-3xl p-8 lg:col-span-7">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-cyan-500/15 px-3 py-1 font-mono text-xs text-cyan-300">
                Phase {METHODOLOGY[activePhase].step} · {METHODOLOGY[activePhase].duration}
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-[var(--text-primary)]">
                {METHODOLOGY[activePhase].title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                {METHODOLOGY[activePhase].summary}
              </p>
            </div>

            <div className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-4">
              <div className="font-mono text-[11px] uppercase tracking-wider text-cyan-400">
                Key Exit Deliverable
              </div>
              <div className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                {METHODOLOGY[activePhase].deliverable}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. 10 INDUSTRIES */}
      <section id="industries" className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-cyan-400">
                Industries (10 Verticals)
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)]">
                Domain Expertise Across Regulated & High-Growth Sectors
              </h2>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {industries.map((ind) => (
              <Link
                key={ind.slug}
                to={`/industries/${ind.slug}`}
                className="card-glass group flex flex-col justify-between rounded-2xl p-5 transition hover:-translate-y-0.5"
              >
                <div>
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-400">
                    <DynamicIcon name={ind.iconName} className="h-4 w-4" />
                  </div>
                  <h3 className="font-display text-sm font-bold text-[var(--text-primary)] group-hover:text-cyan-400">
                    {ind.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs text-[var(--text-secondary)]">{ind.tagline}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between">
                  <span className="font-mono text-[10px] text-emerald-400">{ind.impactStat}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[var(--text-muted)] group-hover:text-cyan-400" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CASE STUDIES PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-cyan-400">Verified Delivery</span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)]">
              Outcomes That Move the Business
            </h2>
          </div>
          <Link to="/case-studies" className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-400 hover:underline">
            Explore all case studies <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {caseStudies.slice(0, 4).map((cs) => (
            <div key={cs.slug} className="card-glass flex flex-col justify-between rounded-3xl p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-cyan-500/15 px-3 py-1 font-mono text-[11px] font-semibold text-cyan-300">
                    {cs.serviceTag}
                  </span>
                  <span className="font-mono text-xs font-bold text-emerald-400">{cs.headlineMetric}</span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-[var(--text-primary)]">{cs.title}</h3>
                <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">{cs.clientProfile}</p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">{cs.summary}</p>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2 border-t border-[var(--border-subtle)] pt-4">
                {cs.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="font-display text-sm font-bold text-[var(--text-primary)]">{m.value}</div>
                    <div className="text-[11px] text-[var(--text-muted)]">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 10. GLOBAL PRESENCE WITH LIVE CLOCKS (Clean, Zero Overlay Bugs) */}
      <section id="global" className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8">
            <span className="font-mono text-xs uppercase tracking-wider text-cyan-400">Global Presence</span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)]">
              Three Hubs, One Team — India, USA & Canada
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {hubs.map((hub) => (
              <div key={hub.id} className="card-glass flex flex-col justify-between rounded-3xl p-6">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-400">
                      <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" /> ACTIVE HUB
                    </span>
                    <span className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] px-2.5 py-1 font-mono text-xs text-cyan-300">
                      <LiveHubClock timezone={hub.timezone} />
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-[var(--text-primary)]">{hub.city}</h3>
                  <p className="mt-1 text-xs font-medium text-cyan-400">{hub.role}</p>
                  <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                    <span>{hub.address}</span>
                  </p>
                  <p className="mt-3 text-xs text-[var(--text-muted)]">{hub.focus}</p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4 font-mono text-[11px]">
                  <span className="text-[var(--text-muted)]">{hub.coords}</span>
                  <a
                    href={hub.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-cyan-400 hover:underline"
                  >
                    Google Maps <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. TECH STACK & CLIENT VOICES */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-5">
            <span className="font-mono text-xs uppercase tracking-wider text-cyan-400">Technology Matrix</span>
            <h2 className="font-display text-3xl font-bold text-[var(--text-primary)]">
              Built With Modern Enterprise Stacks
            </h2>

            <div className="flex flex-wrap gap-2">
              {Object.keys(TECH_TABS).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTechTab(tab)}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                    activeTechTab === tab
                      ? 'bg-cyan-500 text-slate-950'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {TECH_TABS[activeTechTab].map((tech) => (
                <div
                  key={tech}
                  className="card-glass rounded-xl px-3.5 py-3 text-center font-mono text-xs font-medium text-[var(--text-primary)]"
                >
                  {tech}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <span className="font-mono text-xs uppercase tracking-wider text-cyan-400">Client Voices</span>
            <h2 className="font-display text-3xl font-bold text-[var(--text-primary)]">
              Trusted by Teams That Don’t Compromise
            </h2>

            <div className="space-y-4">
              {testimonials.map((t) => (
                <div key={t.id} className="card-glass rounded-2xl p-5">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold text-cyan-400">{t.role}</span>
                    <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] text-emerald-400">
                      {t.outcome_badge}
                    </span>
                  </div>
                  <p className="text-sm italic leading-relaxed text-[var(--text-primary)]">“{t.quote}”</p>
                  <div className="mt-2 text-xs text-[var(--text-muted)]">{t.sector}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 12. INSIGHTS PREVIEW & FAQ */}
      <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-16">
          {/* Insights */}
          <div>
            <div className="mb-6 flex items-end justify-between">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-cyan-400">Engineering Insights</span>
                <h2 className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]">
                  Latest Architecture & NetSuite Field Notes
                </h2>
              </div>
              <Link to="/insights" className="text-sm font-semibold text-cyan-400 hover:underline">
                Read all articles →
              </Link>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {insights.slice(0, 3).map((post) => (
                <Link
                  key={post.slug}
                  to={`/insights/${post.slug}`}
                  className="card-glass group flex flex-col justify-between rounded-2xl p-5 transition hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[11px] text-cyan-400">
                      <span>{post.category}</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="mt-3 font-display text-base font-bold text-[var(--text-primary)] group-hover:text-cyan-400">
                      {post.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs text-[var(--text-secondary)]">{post.excerpt}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] text-[11px] text-[var(--text-muted)]">
                    {post.author} · {post.publishedDate}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="font-mono text-xs uppercase tracking-wider text-cyan-400">FAQ</span>
              <h2 className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)]">
                Frequently Asked Questions
              </h2>
              <p className="mt-3 text-sm text-[var(--text-secondary)]">
                Clear answers on Private AI data residency, Oracle NetSuite delivery, and global SLA operations.
              </p>
            </div>
            <div className="lg:col-span-8 space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.id} className="card-glass overflow-hidden rounded-2xl">
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between px-5 py-4 text-left"
                    >
                      <span className="font-display text-sm font-semibold text-[var(--text-primary)]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-cyan-400 transition ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[var(--border-subtle)] px-5 py-3.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 13. CONSULTATION & CONTACT SECTION */}
      <section id="contact" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 rounded-3xl border border-[var(--border-strong)] bg-gradient-to-br from-[var(--bg-surface)] to-[var(--bg-elevated)] p-6 shadow-2xl sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <span className="font-mono text-xs uppercase tracking-wider text-cyan-400">
              Talk to an Enterprise Expert
            </span>
            <h2 className="font-display text-3xl font-bold text-[var(--text-primary)]">
              Ready to Engineer Your Next Platform Shift?
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              Submit your initiative below to receive a reference ticket and connect directly with a certified NetSuite or
              Private AI principal architect.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-sm text-[var(--text-primary)]">
                <Mail className="h-4 w-4 text-cyan-400" />
                <a href="mailto:info@orisoninfosystem.com" className="hover:text-cyan-400">
                  info@orisoninfosystem.com
                </a>
              </div>
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)]/70 p-4 text-xs text-[var(--text-secondary)] space-y-1.5">
                <div className="font-semibold text-[var(--text-primary)]">Delivery Coverage</div>
                <div>• Pune HQ: Baner–Balewadi Road, Maharashtra</div>
                <div>• Pittsfield, MA: 75 North Street, Suite 310</div>
                <div>• Mississauga, ON: 4 Robert Speck Parkway, Suite 1500</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ConsultationForm />
          </div>
        </div>
      </section>
    </div>
  );
}
