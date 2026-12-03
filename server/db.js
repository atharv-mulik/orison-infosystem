import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.join(__dirname, 'data');

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'orison.db');
export const db = new DatabaseSync(dbPath);

db.exec(`
  PRAGMA journal_mode = WAL;

  CREATE TABLE IF NOT EXISTS services (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    short_title TEXT NOT NULL,
    category TEXT NOT NULL,
    badge TEXT DEFAULT '',
    tagline TEXT NOT NULL,
    summary TEXT NOT NULL,
    hero_metric TEXT NOT NULL,
    icon_name TEXT NOT NULL,
    accent_color TEXT NOT NULL,
    deliverables_json TEXT NOT NULL,
    tech_stack_json TEXT NOT NULL,
    outcomes_json TEXT NOT NULL,
    faqs_json TEXT NOT NULL,
    sort_order INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS industries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    tagline TEXT NOT NULL,
    summary TEXT NOT NULL,
    icon_name TEXT NOT NULL,
    compliance_json TEXT NOT NULL,
    challenges_json TEXT NOT NULL,
    solutions_json TEXT NOT NULL,
    impact_stat TEXT NOT NULL,
    sort_order INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS case_studies (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    client_profile TEXT NOT NULL,
    industry TEXT NOT NULL,
    service_tag TEXT NOT NULL,
    headline_metric TEXT NOT NULL,
    summary TEXT NOT NULL,
    challenge TEXT NOT NULL,
    solution TEXT NOT NULL,
    architecture_json TEXT NOT NULL,
    metrics_json TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS insights (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    read_time TEXT NOT NULL,
    author TEXT NOT NULL,
    author_role TEXT NOT NULL,
    published_date TEXT NOT NULL,
    excerpt TEXT NOT NULL,
    content_json TEXT NOT NULL,
    tags_json TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS jobs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    department TEXT NOT NULL,
    location TEXT NOT NULL,
    work_mode TEXT NOT NULL,
    experience TEXT NOT NULL,
    summary TEXT NOT NULL,
    skills_json TEXT NOT NULL,
    is_active INTEGER DEFAULT 1
  );

  CREATE TABLE IF NOT EXISTS faqs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    category TEXT NOT NULL,
    sort_order INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS testimonials (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    quote TEXT NOT NULL,
    role TEXT NOT NULL,
    sector TEXT NOT NULL,
    outcome_badge TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS consultations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ticket_id TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    company TEXT NOT NULL,
    service_interest TEXT NOT NULL,
    budget_tier TEXT DEFAULT 'Enterprise Discovery',
    timeline TEXT DEFAULT '1-3 Months',
    message TEXT NOT NULL,
    estimator_payload TEXT DEFAULT '',
    status TEXT DEFAULT 'New',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS applications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    job_id INTEGER NOT NULL,
    job_title TEXT NOT NULL,
    applicant_name TEXT NOT NULL,
    email TEXT NOT NULL,
    linkedin_url TEXT DEFAULT '',
    years_experience TEXT NOT NULL,
    cover_note TEXT NOT NULL,
    status TEXT DEFAULT 'Submitted',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS newsletter_subscribers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
`);

function seedIfEmpty() {
  const serviceCount = db.prepare('SELECT COUNT(*) as c FROM services').get().c;
  if (serviceCount === 0) {
    const insertService = db.prepare(`
      INSERT INTO services (
        slug, title, short_title, category, badge, tagline, summary, hero_metric,
        icon_name, accent_color, deliverables_json, tech_stack_json, outcomes_json, faqs_json, sort_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const servicesData = [
      [
        'ai-solutions',
        'Private Enterprise AI Solutions',
        'Private AI & Agents',
        'Flagship Practice',
        'Flagship',
        'Private Enterprise AI That Never Leaves Your Infrastructure',
        'Deploy VPC-resident LLMs, agentic workflows, and grounded enterprise RAG inside your private cloud or on-prem perimeter with zero external data leakage.',
        '0% External Data Egress · SOC2 / HIPAA Ready',
        'BrainCircuit',
        'cyan',
        JSON.stringify([
          'Private VPC & Air-Gapped LLM Deployment (vLLM / TGI / Ollama Enterprise)',
          'Enterprise RAG Pipelines with Role-Based Access Control (RBAC)',
          'Autonomous Agentic Workflows integrated with NetSuite, Salesforce & ServiceNow',
          'Domain-Specific LoRA / QLoRA Fine-Tuning & Evaluation Harnesses',
          'Guardrails, PII Redaction, Prompt Injection Defense & Audit Telemetry',
          'Full MLOps Lifecycle with Drift Monitoring & Latency Optimization'
        ]),
        JSON.stringify(['Private LLMs', 'LangGraph', 'Qdrant / pgvector', 'vLLM', 'Python / FastAPI', 'Kubernetes GPU', 'Zero-Trust IAM']),
        JSON.stringify([
          { label: 'Manual Doc Processing', value: '-52%' },
          { label: 'Citation Accuracy', value: '98.4%' },
          { label: 'Data Egress Outside VPC', value: '0 bytes' }
        ]),
        JSON.stringify([
          { q: 'Does our proprietary data ever train public foundation models?', a: 'Never. All inference, vector embeddings, and optional fine-tuning run strictly inside your isolated AWS/Azure/GCP VPC or on-premise cluster.' },
          { q: 'Can private AI agents take action inside NetSuite or ServiceNow?', a: 'Yes. We engineer permission-scoped tool calling with human-in-the-loop approval gates and immutable audit logs.' }
        ]),
        1
      ],
      [
        'netsuite',
        'Oracle NetSuite ERP Engineering',
        'Oracle NetSuite',
        'Flagship Practice',
        'Flagship',
        'Get the Full Value of Oracle NetSuite',
        'End-to-end NetSuite OneWorld implementations, SuiteScript 2.1 automation, SuiteCloud AI integrations, and real-time multi-subsidiary financial consolidation.',
        '60% Faster Financial Close · Multi-Subsidiary',
        'Layers',
        'blue',
        JSON.stringify([
          'NetSuite OneWorld Multi-Subsidiary & Multi-Currency Rollouts',
          'Custom SuiteScript 2.1, SuiteFlow & Suitelet Extensions',
          'SuiteCommerce & Omnichannel Inventory Synchronization',
          'Celigo, Boomi & Custom RESTlet Middleware Integrations',
          'SuiteCloud AI Copilot & Automated AP/AR Reconciliation',
          'Data Migration, Historical Cleansing & Audit-Ready Controls'
        ]),
        JSON.stringify(['Oracle NetSuite', 'SuiteScript 2.1', 'SuiteFlow', 'SuiteAnalytics', 'Celigo / Boomi', 'RESTlets', 'OneWorld']),
        JSON.stringify([
          { label: 'Month-End Close Speed', value: '60% Faster' },
          { label: 'Subsidiaries Consolidated', value: 'Up to 40+' },
          { label: 'Order-to-Cash Automation', value: '94%' }
        ]),
        JSON.stringify([
          { q: 'Can you rescue or optimize an existing NetSuite implementation?', a: 'Yes. We run a 2-week architecture health check to eliminate script bottlenecks, clean saved searches, and stabilize integrations.' },
          { q: 'Do you support international tax and compliance localizations?', a: 'Our certified consultants configure OneWorld for US GAAP, IFRS, GST (India), VAT, and Canadian multi-provincial tax rules.' }
        ]),
        2
      ],
      [
        'salesforce',
        'Salesforce CRM & Agentforce',
        'Salesforce',
        'Enterprise Platforms',
        '',
        'Turn Customer Data Into Revenue',
        'Unify Sales Cloud, Service Cloud, Data Cloud, and NetSuite ERP into a single revenue engine powered by Lightning Web Components and MuleSoft.',
        '35% Faster Quote-to-Cash Velocity',
        'Workflow',
        'indigo',
        JSON.stringify([
          'Sales Cloud, Service Cloud & Experience Cloud Architecture',
          'Lightning Web Components (LWC) & Scalable Apex Services',
          'Salesforce CPQ & NetSuite Order-to-Cash Synchronization',
          'Data Cloud Unification & Einstein / Agentforce Copilots',
          'MuleSoft API-Led Connectivity & Legacy CRM Migration'
        ]),
        JSON.stringify(['Sales Cloud', 'LWC', 'Apex', 'CPQ', 'Data Cloud', 'MuleSoft', 'Agentforce']),
        JSON.stringify([
          { label: 'Sales Cycle Velocity', value: '+35%' },
          { label: 'Lead-to-Quote Sync', value: 'Real-Time' },
          { label: 'Support Deflection', value: '42%' }
        ]),
        JSON.stringify([
          { q: 'How do you connect Salesforce opportunities cleanly to NetSuite billing?', a: 'We architect bi-directional event-driven syncs using MuleSoft or Celigo with idempotent retry queues so invoices and revenue schedules never drift.' }
        ]),
        3
      ],
      [
        'servicenow',
        'ServiceNow Enterprise Automation',
        'ServiceNow',
        'Enterprise Platforms',
        '',
        'Automate the Work That Runs Your Enterprise',
        'Modernize IT Service Management, ITOM/AIOps, HRSD, and Customer Service Management with intelligent Flow Designer orchestration and clean CMDB governance.',
        '48% Faster Mean Time to Resolution',
        'Cpu',
        'emerald',
        JSON.stringify([
          'ITSM, ITOM / AIOps & Asset Lifecycle Implementation',
          'HR Service Delivery (HRSD) & Employee Center Portals',
          'CMDB Discovery, Service Mapping & Governance',
          'Flow Designer, IntegrationHub & Automated Incident Triage',
          'Private AI Ticket Summarization & Root-Cause Assistants'
        ]),
        JSON.stringify(['ServiceNow ITSM', 'ITOM', 'HRSD', 'CMDB', 'Flow Designer', 'IntegrationHub']),
        JSON.stringify([
          { label: 'MTTR Reduction', value: '-48%' },
          { label: 'Auto-Routed Tickets', value: '76%' },
          { label: 'CMDB Accuracy', value: '99.1%' }
        ]),
        JSON.stringify([
          { q: 'Can ServiceNow integrate with our identity provider and private AI?', a: 'Yes, we wire Okta/Entra ID SSO, automated onboarding flows, and private RAG knowledge lookup directly inside Agent Workspace.' }
        ]),
        4
      ],
      [
        'cloud',
        'Multi-Cloud & Kubernetes Engineering',
        'Cloud Engineering',
        'Cloud & Data',
        'New',
        'Multi-Cloud, Built Cloud-Native',
        'Architect resilient, cost-governed infrastructure across AWS, Google Cloud, and Microsoft Azure using Terraform IaC, Kubernetes, and automated FinOps.',
        '99.99% Availability · Up to 32% Cloud Cost Savings',
        'Cloud',
        'cyan',
        JSON.stringify([
          'AWS, GCP & Microsoft Azure Landing Zones & Zero-Trust VPCs',
          'Production Kubernetes (EKS, GKE, AKS) & GitOps Pipelines',
          'Infrastructure as Code (Terraform / OpenTofu / Pulumi)',
          'Cloud FinOps Audits & GPU Compute Cost Optimization',
          'Disaster Recovery, Multi-Region Failover & Observability'
        ]),
        JSON.stringify(['AWS', 'Google Cloud', 'Azure', 'Kubernetes', 'Terraform', 'Prometheus', 'OpenTelemetry']),
        JSON.stringify([
          { label: 'Cloud Spend Reduction', value: '-32%' },
          { label: 'Deployment Frequency', value: '12x' },
          { label: 'Uptime Architecture', value: '99.99%' }
        ]),
        JSON.stringify([
          { q: 'Do you support hybrid cloud + on-prem connectivity?', a: 'Yes, we deploy WireGuard/IPsec site-to-site meshes, Direct Connect, and ExpressRoute architectures.' }
        ]),
        5
      ],
      [
        'data-analytics',
        'Data Platforms & Decision Intelligence',
        'Data & Analytics',
        'Cloud & Data',
        'New',
        'Turn Enterprise Data Into Decision Intelligence',
        'Consolidate fragmented ERP, CRM, and operational feeds into governed lakehouses, real-time Kafka streams, and AI-ready vector datasets.',
        'Sub-Second Executive Telemetry',
        'BarChart3',
        'violet',
        JSON.stringify([
          'Modern Lakehouse & Warehouse Architecture (Snowflake, BigQuery, Databricks)',
          'CDC & Streaming Pipelines with Apache Kafka & dbt',
          'Unified ERP + CRM Executive KPI Command Centers',
          'Predictive Demand Forecasting & Churn Scoring Models',
          'AI-Ready Vector & Governance Catalogs'
        ]),
        JSON.stringify(['Apache Kafka', 'dbt', 'Snowflake', 'BigQuery', 'PostgreSQL 14', 'Power BI / Looker']),
        JSON.stringify([
          { label: 'Reporting Latency', value: 'Days -> Secs' },
          { label: 'Forecast Accuracy', value: '+24%' },
          { label: 'Single Source of Truth', value: '100%' }
        ]),
        JSON.stringify([
          { q: 'Can you unify NetSuite, Salesforce, and PostgreSQL into one warehouse?', a: 'Yes — we build automated incremental ELT pipelines with schema tests and row-level security.' }
        ]),
        6
      ],
      [
        'it-consulting',
        'Enterprise IT & Security Advisory',
        'IT Consulting',
        'Advisory & Delivery',
        '',
        'Modernize With Confidence',
        'Pragmatic enterprise architecture roadmaps, legacy modernization blueprints, Zero-Trust security posture upgrades, and SOC2/HIPAA/GDPR readiness.',
        'Audit-Ready Architecture Roadmaps',
        'ShieldCheck',
        'amber',
        JSON.stringify([
          'Enterprise Architecture & ERP-to-AI Modernization Roadmaps',
          'Zero-Trust Network & Identity Architecture Reviews',
          'SOC2 Type II, HIPAA & GDPR Technical Compliance Controls',
          'Vendor Selection, TCO Modeling & Build-vs-Buy Assessments',
          'M&A Systems Integration & Carve-Out Execution'
        ]),
        JSON.stringify(['Zero Trust', 'OAuth 2.0 / OIDC', 'SOC2', 'HIPAA', 'GDPR', 'ISO 27001']),
        JSON.stringify([
          { label: 'Compliance Readiness', value: '2x Faster' },
          { label: 'Legacy Tech Debt', value: '-45%' },
          { label: 'Risk Posture', value: 'Verified' }
        ]),
        JSON.stringify([
          { q: 'What does a typical discovery engagement produce?', a: 'A prioritized 90/180-day architecture roadmap, target topology diagram, security gap matrix, and fixed-milestone delivery budget.' }
        ]),
        7
      ],
      [
        'product-development',
        'Custom Product Engineering',
        'Product Engineering',
        'Advisory & Delivery',
        '',
        'Build Software That Scales',
        'Full-cycle SaaS and internal enterprise application engineering using React 19, TypeScript, Next.js, Java 17 Spring Boot, Node.js 20, and event-driven microservices.',
        'Production-Grade Web, API & Mobile Systems',
        'Code2',
        'blue',
        JSON.stringify([
          'High-Craft Web Platforms (React, TypeScript, Next.js SSR)',
          'Distributed Backends (Java 17 Spring Boot, Node.js 20, Python)',
          'Event-Driven Microservices & High-Throughput API Gateways',
          'Automated CI/CD, Playwright E2E & Load Testing Suites',
          'UX Design Systems & Accessibility Compliance'
        ]),
        JSON.stringify(['React', 'TypeScript', 'Next.js', 'Java 17', 'Spring Boot', 'Node.js 20', 'PostgreSQL']),
        JSON.stringify([
          { label: 'Time to MVP', value: '6-10 Weeks' },
          { label: 'API P95 Latency', value: '<45ms' },
          { label: 'Test Coverage', value: '90%+' }
        ]),
        JSON.stringify([
          { q: 'Do we retain full IP ownership of custom software built by Orison?', a: 'Yes. 100% of source code, infrastructure templates, and documentation belong exclusively to your organization.' }
        ]),
        8
      ],
      [
        'managed-services',
        '24/7 Managed Application Services',
        'Managed Services',
        'Operations & Talent',
        'New',
        '24/7 Managed Services, Zero Drama',
        'Follow-the-sun SLA operations across India, USA, and Canada keeping your NetSuite, Salesforce, ServiceNow, cloud workloads, and AI pipelines healthy around the clock.',
        '99.9% SLA · 15-Min P1 Response',
        'Activity',
        'emerald',
        JSON.stringify([
          '24/7/365 L1-L3 Application & Infrastructure Monitoring',
          'NetSuite Release Preview Testing & Script Regression',
          'Automated Incident Runbooks & Monthly Root-Cause Reviews',
          'Proactive Patching, Security Scanning & Performance Tuning',
          'LLM Token, Latency & Accuracy Observability'
        ]),
        JSON.stringify(['24/7 NOC', 'Datadog', 'PagerDuty', 'NetSuite AMS', 'SLA Governance']),
        JSON.stringify([
          { label: 'Uptime SLA', value: '99.9%' },
          { label: 'P1 Response Time', value: '<15 min' },
          { label: 'Ops Ticket Backlog', value: '-64%' }
        ]),
        JSON.stringify([
          { q: 'How does follow-the-sun coverage work across your hubs?', a: 'Our Pune, Pittsfield, and Mississauga hubs overlap shifts so critical alerts always reach an active senior engineer in business daylight.' }
        ]),
        9
      ],
      [
        'staff-augmentation',
        'Certified Engineering & ERP Pods',
        'Staff Augmentation',
        'Operations & Talent',
        'New',
        'Certified Teams That Scale With You',
        'Embed vetted NetSuite architects, AI/ML engineers, Salesforce developers, and cloud SREs directly into your delivery cadence across onshore and offshore pods.',
        'Deploy Vetted Senior Talent in 10 Days',
        'Users',
        'violet',
        JSON.stringify([
          'Dedicated Cross-Functional Pods (Architect + Devs + QA)',
          'Oracle NetSuite, Salesforce & ServiceNow Certified Specialists',
          'Private AI, LLM & MLOps Engineers',
          'Flexible Onshore (US/Canada) + Offshore (India) Hybrid Models',
          'Seamless Slack, Jira, GitHub & Sprint Integration'
        ]),
        JSON.stringify(['NetSuite Certified', 'AI/ML Engineers', 'Cloud SRE', 'Full-Stack TS/Java', 'Agile Pods']),
        JSON.stringify([
          { label: 'Pod Onboarding', value: '<10 Days' },
          { label: 'Consultant Retention', value: '96%' },
          { label: 'Overlap Hours', value: '4-8 hrs/day' }
        ]),
        JSON.stringify([
          { q: 'Can we start with one specialist and scale into a full pod?', a: 'Yes, engagements scale smoothly month-to-month with transparent velocity metrics.' }
        ]),
        10
      ]
    ];

    for (const s of servicesData) {
      insertService.run(...s);
    }
  }

  const indCount = db.prepare('SELECT COUNT(*) as c FROM industries').get().c;
  if (indCount === 0) {
    const insertInd = db.prepare(`
      INSERT INTO industries (
        slug, title, tagline, summary, icon_name, compliance_json, challenges_json, solutions_json, impact_stat, sort_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const industriesData = [
      [
        'financial-services',
        'Financial Services & FinTech',
        'Modern, Secure Systems for Financial Institutions',
        'Automate multi-entity accounting, KYC/AML document intelligence, and audit-ready reporting without compromising regulatory sovereignty.',
        'Landmark',
        JSON.stringify(['SOC2 Type II', 'PCI-DSS', 'SOX', 'GDPR']),
        JSON.stringify(['Fragmented subsidiary ledgers delaying close', 'Manual underwriting & compliance doc review', 'Strict prohibition against sending PII to public LLMs']),
        JSON.stringify(['NetSuite OneWorld multi-book consolidation', 'Private VPC RAG for policy & underwriting research', 'Real-time Salesforce-to-ERP quote-to-cash']),
        '60% faster audit close',
        1
      ],
      [
        'healthcare',
        'Healthcare & Life Sciences',
        'Connected, Compliant, Patient-Focused Systems',
        'Deploy HIPAA-compliant private clinical AI, automated medical supply chain ERP, and resilient patient engagement workflows.',
        'HeartPulse',
        JSON.stringify(['HIPAA', 'HITECH', 'SOC2', '21 CFR Part 11']),
        JSON.stringify(['Clinician burnout from unstructured document intake', 'Zero tolerance for PHI exposure to third-party AI APIs', 'Medical inventory stockouts across clinics']),
        JSON.stringify(['VPN-resident clinical summarization & coding agents', 'NetSuite healthcare procurement & lot tracking', 'ServiceNow clinical IT & biomedical ticketing']),
        '50% less manual documentation',
        2
      ],
      [
        'manufacturing',
        'Manufacturing & Industrial',
        'Real-Time Visibility, Shop Floor to Top Floor',
        'Connect multi-plant WIP inventory, BOM costing, predictive maintenance telemetry, and global supplier portals on unified cloud ERP.',
        'Factory',
        JSON.stringify(['ISO 9001', 'ITAR / Export', 'SOC2']),
        JSON.stringify(['Disconnected plant spreadsheets obscuring true margin', 'Slow engineering-change-order propagation', 'Unplanned equipment downtime']),
        JSON.stringify(['NetSuite Advanced Manufacturing & WIP tracking', 'Kafka + IoT predictive maintenance pipelines', 'AI-powered demand & raw material forecasting']),
        '28% inventory carrying reduction',
        3
      ],
      [
        'retail-commerce',
        'Retail & Omnichannel Commerce',
        'Unified Commerce, Warehouse to Checkout',
        'Synchronize e-commerce storefronts, POS systems, 3PL warehouses, and financial fulfillment in real time.',
        'ShoppingBag',
        JSON.stringify(['PCI-DSS', 'GDPR', 'CCPA']),
        JSON.stringify(['Overselling due to lagging inventory sync', 'High seasonal traffic spikes breaking checkout', 'Manual returns & marketplace reconciliation']),
        JSON.stringify(['NetSuite SuiteCommerce & 3PL EDI integration', 'AI merchandising & conversational support agents', 'Auto-scaling cloud-native storefronts']),
        '99.98% peak season uptime',
        4
      ],
      [
        'energy-transport',
        'Energy, Utilities & Logistics',
        'Digital Transformation at Operational Scale',
        'Modernize fleet telemetry, field service dispatch, asset lifecycle management, and complex project billing.',
        'Zap',
        JSON.stringify(['NERC CIP', 'ISO 27001', 'SOC2']),
        JSON.stringify(['Aging field asset maintenance schedules', 'Siloed dispatch and fuel/freight billing systems', 'Low visibility into remote operational KPIs']),
        JSON.stringify(['ServiceNow Field Service & Asset Management', 'Event-driven Kafka fleet telemetry dashboards', 'Private AI safety & inspection log analyzers']),
        '34% faster dispatch resolution',
        5
      ],
      [
        'education',
        'Education & EdTech',
        'Connected Systems for Modern Education',
        'Streamline grant accounting, campus IT service desks, student portals, and private academic AI assistants.',
        'GraduationCap',
        JSON.stringify(['FERPA', 'GDPR', 'WCAG 2.1 AA']),
        JSON.stringify(['Complex fund & grant compliance tracking', 'High-volume student & faculty IT requests', 'Data privacy around student records in AI tools']),
        JSON.stringify(['NetSuite Nonprofit/Fund Accounting for grants', 'ServiceNow campus service portal automation', 'Campus-hosted private tutoring & policy RAG']),
        '3x faster student ticket triage',
        6
      ],
      [
        'hi-tech-saas',
        'Hi-Tech & B2B SaaS',
        'Scale Smart for High-Growth Tech',
        'Automate ASC 606 revenue recognition, usage-based subscription billing, and AI-accelerated engineering velocity.',
        'Rocket',
        JSON.stringify(['SOC2 Type II', 'ASC 606 / IFRS 15', 'ISO 27001']),
        JSON.stringify(['Complex SaaS renewals & multi-element rev rec', 'Disconnected CRM pipeline vs ERP billing data', 'Need for rapid, secure AI feature delivery']),
        JSON.stringify(['NetSuite SuiteBilling & ARM (ASC 606)', 'Salesforce CPQ + NetSuite seamless sync', 'Custom SaaS architecture & AI copilot engineering']),
        '35% faster quote-to-cash',
        7
      ],
      [
        'wholesale-distribution',
        'Wholesale & Distribution',
        'Inventory & Fulfillment, Fully in Sync',
        'Accelerate high-volume order routing, EDI/WMS integrations, landed-cost accuracy, and dynamic vendor pricing.',
        'Truck',
        JSON.stringify(['GS1 / EDI', 'SOC2', 'FDA Track & Trace']),
        JSON.stringify(['Manual EDI order entry errors & chargebacks', 'Inaccurate landed cost across ocean/air freight', 'Multi-warehouse allocation bottlenecks']),
        JSON.stringify(['NetSuite WMS + automated EDI (SPS / TrueCommerce)', 'AI-driven reorder point & vendor lead-time modeling', 'B2B self-service ordering portals']),
        '99.4% order fulfillment accuracy',
        8
      ],
      [
        'professional-services',
        'Professional Services',
        'Run Projects Profitably',
        'Unify resource utilization, time & expense capture, milestone billing, and private proposal knowledge bases.',
        'Briefcase',
        JSON.stringify(['SOC2', 'GDPR', 'ISO 27001']),
        JSON.stringify(['Unbilled WIP leakage and delayed invoicing', 'Low visibility into bench & utilization rates', 'Hours spent hunting past SOWs for proposals']),
        JSON.stringify(['NetSuite OpenAir / SuiteProjects PSA', 'Private RAG proposal & SOW intelligence assistant', 'Automated project margin & forecasting analytics']),
        '+14% billable utilization lift',
        9
      ],
      [
        'non-profit',
        'Non-Profit & Foundations',
        'More Impact, Less Overhead',
        'Simplify restricted fund accounting, donor CRM integration, grant reporting, and lean 24/7 managed IT.',
        'Globe',
        JSON.stringify(['FASB 958', 'GDPR', 'SOC2']),
        JSON.stringify(['Spreadsheet-heavy grant restriction reporting', 'Disconnected donor records and finance ledger', 'Limited internal IT staff for security & maintenance']),
        JSON.stringify(['NetSuite Social Impact & Fund Accounting', 'Salesforce Nonprofit Cloud to NetSuite sync', '24/7 Managed Services at predictable cost']),
        '40% less admin overhead',
        10
      ]
    ];

    for (const ind of industriesData) {
      insertInd.run(...ind);
    }
  }

  const csCount = db.prepare('SELECT COUNT(*) as c FROM case_studies').get().c;
  if (csCount === 0) {
    const insertCS = db.prepare(`
      INSERT INTO case_studies (
        slug, title, client_profile, industry, service_tag, headline_metric, summary, challenge, solution, architecture_json, metrics_json
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const csData = [
      [
        'netsuite-oneworld-global-manufacturing',
        'Multi-Subsidiary NetSuite OneWorld Consolidation',
        'Global Precision Manufacturer (5 Subsidiaries, 3 Currencies)',
        'Manufacturing',
        'Oracle NetSuite',
        '60% faster financial close',
        'Consolidated five international subsidiaries from legacy local ERPs onto unified Oracle NetSuite OneWorld with automated intercompany eliminations.',
        'Month-end close took 18 business days due to manual currency translations, mismatched charts of accounts, and spreadsheet-based intercompany reconciliations.',
        'Architected NetSuite OneWorld with standardized global COA, SuiteScript 2.1 intercompany automation, and automated bank feeds integrated with plant WIP inventory.',
        JSON.stringify(['NetSuite OneWorld', 'SuiteScript 2.1', 'Celigo iPaaS', 'Power BI']),
        JSON.stringify([
          { label: 'Close Cycle', value: '18d -> 7d' },
          { label: 'Subsidiaries Unified', value: '5 Entities' },
          { label: 'Manual Journal Entries', value: '-74%' }
        ])
      ],
      [
        'private-vpc-clinical-ai-healthcare',
        'VPN-Resident Clinical Document Intelligence',
        'Multi-State US Healthcare Network',
        'Healthcare',
        'Private Enterprise AI',
        '50% less manual document work',
        'Deployed a completely air-gapped Private RAG & summarization assistant inside the provider’s HIPAA-governed VPC.',
        'Clinicians and intake teams spent over 2 hours daily cross-referencing unstructured referral PDFs and payer guidelines, while compliance strictly barred external LLM APIs.',
        'Built an isolated vLLM + pgvector RAG pipeline inside AWS HIPAA VPC with RBAC, automated PHI redaction, citation highlighting, and sub-2-second streaming responses.',
        JSON.stringify(['Private VPC LLM', 'vLLM', 'pgvector', 'HIPAA Guardrails', 'React Copilot']),
        JSON.stringify([
          { label: 'Doc Review Time', value: '-50%' },
          { label: 'PHI External Egress', value: '0 Bytes' },
          { label: 'Grounded Accuracy', value: '98.6%' }
        ])
      ],
      [
        'salesforce-netsuite-fintech-quote-to-cash',
        'Unified Quote-to-Cash & ASC 606 Engine',
        'Series C B2B FinTech Scale-Up',
        'Financial Services',
        'Salesforce + NetSuite',
        '35% faster sales cycle',
        'Eliminated manual handoffs between Salesforce CPQ and NetSuite Advanced Revenue Management (ARM).',
        'Custom enterprise contracts stalled between Sales Ops and Finance, causing billing delays, invoice disputes, and manual ASC 606 schedule adjustments.',
        'Engineered bi-directional MuleSoft / RESTlet orchestration linking Salesforce CPQ approvals directly to NetSuite sales orders, automated provisioning, and ARM revenue schedules.',
        JSON.stringify(['Salesforce CPQ', 'Oracle NetSuite ARM', 'MuleSoft', 'TypeScript']),
        JSON.stringify([
          { label: 'Quote-to-Cash Speed', value: '+35%' },
          { label: 'Billing Errors', value: '-92%' },
          { label: 'Rev Rec Audit Prep', value: '3x Faster' }
        ])
      ],
      [
        'servicenow-aiops-enterprise-automation',
        'Autonomous ITOM & ServiceNow Triage',
        'North American Logistics Enterprise',
        'Energy & Transport',
        'ServiceNow + AI',
        '48% faster incident MTTR',
        'Combined ServiceNow ITSM/CMDB with a private ticket triage copilot across 4,500 employees.',
        'Over 14,000 monthly IT and field-ops tickets overwhelmed L1 queues due to incomplete CMDB relationships and manual categorization.',
        'Rebuilt CMDB service maps, deployed Flow Designer auto-remediation playbooks, and embedded a private incident-similarity engine inside ServiceNow Workspace.',
        JSON.stringify(['ServiceNow ITSM', 'ITOM CMDB', 'Flow Designer', 'Private Triage LLM']),
        JSON.stringify([
          { label: 'Mean Time to Resolve', value: '-48%' },
          { label: 'First-Contact Resolution', value: '+31%' },
          { label: 'Auto-Categorized', value: '88%' }
        ])
      ]
    ];

    for (const c of csData) {
      insertCS.run(...c);
    }
  }

  const insightsCount = db.prepare('SELECT COUNT(*) as c FROM insights').get().c;
  if (insightsCount === 0) {
    const insertInsight = db.prepare(`
      INSERT INTO insights (
        slug, title, category, read_time, author, author_role, published_date, excerpt, content_json, tags_json
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const insightsData = [
      [
        'why-private-vpc-ai-beats-public-apis-for-erp',
        'Why Private VPC AI Is Replacing Public LLM APIs for ERP & Regulated Data',
        'Private AI',
        '6 min read',
        'Arjun Kulkarni',
        'Principal AI Architect · Pune',
        '2026-11-18',
        'How enterprises run high-performing open-weight LLMs and permission-aware RAG strictly inside their own cloud perimeter without sacrificing speed.',
        JSON.stringify([
          'Enterprise leaders no longer debate whether AI creates value inside finance, healthcare, and supply chain operations—the bottleneck is data governance.',
          'Sending ERP ledgers, M&A term sheets, or HIPAA clinical packets across third-party inference APIs introduces compliance friction, unpredictable latency, and vendor lock-in.',
          'At Orison, our reference Private AI blueprint deploys quantized or full-precision open-weight models via vLLM inside your existing AWS, Azure, or GCP VPC alongside pgvector or Qdrant.',
          'By enforcing document-level RBAC before context assembly and logging every tool call against NetSuite or ServiceNow, security teams sign off in days instead of quarters.'
        ]),
        JSON.stringify(['Private AI', 'VPC Security', 'Enterprise RAG', 'Compliance'])
      ],
      [
        'suitescript-2-1-performance-patterns-oneworld',
        '5 SuiteScript 2.1 Patterns That Cut NetSuite Close Times in Half',
        'Oracle NetSuite',
        '5 min read',
        'Meera Deshmukh',
        'Lead NetSuite Solution Architect · Pune',
        '2026-11-04',
        'Practical lessons from consolidating multi-subsidiary NetSuite OneWorld environments—governance limits, Map/Reduce batching, and RESTlet resilience.',
        JSON.stringify([
          'Most sluggish NetSuite accounts do not suffer from platform limits—they suffer from synchronous User Event scripts stacked over years of ad-hoc fixes.',
          'Moving heavy intercompany and revenue allocation logic into chunked Map/Reduce pipelines paired with N/query SuiteQL cuts execution times by 4x to 8x.',
          'Equally critical is decoupling external CRM and 3PL webhooks through an idempotent queue so spike days never exhaust concurrency pools.'
        ]),
        JSON.stringify(['NetSuite', 'SuiteScript 2.1', 'OneWorld', 'Performance'])
      ],
      [
        'agentic-erp-human-in-the-loop-controls',
        'Designing Human-in-the-Loop Guardrails for Agentic ERP Workflows',
        'Architecture',
        '7 min read',
        'Daniel Mercer',
        'Enterprise Delivery Director · Pittsfield',
        '2026-10-22',
        'Giving AI agents read/write tools across Salesforce, NetSuite, and ServiceNow safely using deterministic policy gates and confidence thresholds.',
        JSON.stringify([
          'An AI assistant that only answers questions is helpful; an AI agent that reconciles vendor exceptions, drafts POs, and updates CRM stages is transformative—provided it cannot go rogue.',
          'We partition every agentic action into three risk tiers: Autonomous Read/Enrich, Staged Draft (requiring one-click human approval), and Restricted Financial Commit.',
          'Combined with immutable OpenTelemetry traces, finance and IT leaders gain full explainability over every automated step.'
        ]),
        JSON.stringify(['Agentic AI', 'Governance', 'NetSuite', 'ServiceNow'])
      ]
    ];

    for (const i of insightsData) {
      insertInsight.run(...i);
    }
  }

  const jobsCount = db.prepare('SELECT COUNT(*) as c FROM jobs').get().c;
  if (jobsCount === 0) {
    const insertJob = db.prepare(`
      INSERT INTO jobs (slug, title, department, location, work_mode, experience, summary, skills_json)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const jobsData = [
      [
        'senior-netsuite-architect-pune',
        'Senior Oracle NetSuite Solution Architect',
        'Enterprise ERP',
        'Pune, India',
        'Hybrid',
        '6+ Years',
        'Lead multi-subsidiary NetSuite OneWorld implementations, SuiteScript 2.1 architecture, and global ERP consolidations.',
        JSON.stringify(['NetSuite OneWorld', 'SuiteScript 2.1', 'SuiteQL', 'Celigo / Boomi', 'ARM'])
      ],
      [
        'private-ai-mlops-engineer',
        'Private AI & Agentic Systems Engineer',
        'AI Engineering',
        'Pune, India / Remote',
        'Hybrid',
        '4+ Years',
        'Build VPC-resident LLM inference stacks, enterprise RAG pipelines, and tool-calling agents integrated with ERP & CRM systems.',
        JSON.stringify(['Python', 'vLLM / TGI', 'LangGraph', 'pgvector / Qdrant', 'Kubernetes'])
      ],
      [
        'enterprise-delivery-manager-pittsfield',
        'Enterprise ERP & AI Delivery Lead',
        'Consulting & Delivery',
        'Pittsfield, MA, USA',
        'Hybrid / Client-Facing',
        '7+ Years',
        'Own North America executive stakeholder alignment, architecture discovery workshops, and NetSuite + AI delivery governance.',
        JSON.stringify(['Enterprise Delivery', 'NetSuite / Salesforce', 'SOC2 / HIPAA', 'Executive Advisory'])
      ],
      [
        'cloud-platform-sre-mississauga',
        'Senior Cloud & Kubernetes Platform Engineer',
        'Cloud & Managed Services',
        'Mississauga, ON, Canada',
        'Hybrid',
        '5+ Years',
        'Architect Terraform landing zones, multi-region EKS/AKS clusters, and 24/7 SRE observability across North American clients.',
        JSON.stringify(['AWS / Azure / GCP', 'Terraform', 'Kubernetes', 'OpenTelemetry', 'Zero Trust'])
      ]
    ];

    for (const j of jobsData) {
      insertJob.run(...j);
    }
  }

  const faqCount = db.prepare('SELECT COUNT(*) as c FROM faqs').get().c;
  if (faqCount === 0) {
    const insertFaq = db.prepare('INSERT INTO faqs (question, answer, category, sort_order) VALUES (?, ?, ?, ?)');
    const faqs = [
      [
        'How does Orison ensure our Private AI models never leak sensitive company data?',
        'Every Private AI deployment runs strictly inside your dedicated AWS, Azure, or GCP VPC—or on your own on-premise GPU cluster. Data never traverses public LLM APIs, never trains external foundation models, and enforces role-based access control at retrieval time.',
        'Private AI',
        1
      ],
      [
        'What makes Orison different from typical NetSuite or IT staffing agencies?',
        'We engineer ERP, CRM, Cloud, and AI as a single cohesive system. Instead of handing off disconnected contractors, our certified NetSuite architects work alongside AI and cloud engineers across India, the USA, and Canada under one accountable delivery structure.',
        'Delivery',
        2
      ],
      [
        'Where are Orison’s delivery hubs and how does 24/7 support operate?',
        'Orison operates three integrated hubs: our Engineering & Delivery HQ in Pune, India; our US Consulting Office in Pittsfield, Massachusetts; and our Canadian Hub in Mississauga, Ontario. Follow-the-sun shift handoffs provide true 24/7 SLA coverage.',
        'Global Presence',
        3
      ],
      [
        'How fast can we launch an initial NetSuite optimization or Private AI pilot?',
        'Most Private AI RAG pilots or NetSuite architecture health checks go live in 3 to 5 weeks with measurable KPIs before scaling to enterprise-wide rollout.',
        'Timelines',
        4
      ],
      [
        'Can Orison integrate NetSuite with Salesforce, ServiceNow, and custom data warehouses?',
        'Yes. Integration architecture is core to our practice—we build resilient, event-driven pipelines using Celigo, Boomi, MuleSoft, Kafka, and custom RESTlets with automated error recovery.',
        'Integrations',
        5
      ]
    ];
    for (const f of faqs) insertFaq.run(...f);
  }

  const testCount = db.prepare('SELECT COUNT(*) as c FROM testimonials').get().c;
  if (testCount === 0) {
    const insertTest = db.prepare('INSERT INTO testimonials (quote, role, sector, outcome_badge) VALUES (?, ?, ?, ?)');
    const testimonials = [
      [
        'Orison consolidated five international subsidiaries onto NetSuite OneWorld without disrupting a single day of billing, cutting our monthly close from 18 days down to 7.',
        'Chief Financial Officer',
        'Mid-Market Global Manufacturing · Finance',
        '60% Faster Close'
      ],
      [
        'Other vendors wanted to send our clinical records to third-party APIs. Orison deployed a private RAG copilot inside our own HIPAA VPC in four weeks—with zero external egress.',
        'Chief Technology Officer',
        'Regulated US Healthcare Network · Technology',
        '0 Bytes External Egress'
      ],
      [
        'Connecting Salesforce CPQ cleanly to NetSuite ARM eliminated manual finance handoffs and accelerated our enterprise quote-to-cash cycle by 35%.',
        'VP of Revenue Operations',
        'Series C B2B FinTech · Operations',
        '35% Faster Sales Cycle'
      ]
    ];
    for (const t of testimonials) insertTest.run(...t);
  }
}

seedIfEmpty();
