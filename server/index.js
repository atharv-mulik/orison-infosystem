import express from 'express';
import cors from 'cors';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { db } from './db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json({ limit: '1mb' }));

function parseJsonField(val, fallback = []) {
  try {
    return JSON.parse(val);
  } catch {
    return fallback;
  }
}

function formatService(row) {
  if (!row) return null;
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    shortTitle: row.short_title,
    category: row.category,
    badge: row.badge,
    tagline: row.tagline,
    summary: row.summary,
    heroMetric: row.hero_metric,
    iconName: row.icon_name,
    accentColor: row.accent_color,
    deliverables: parseJsonField(row.deliverables_json),
    techStack: parseJsonField(row.tech_stack_json),
    outcomes: parseJsonField(row.outcomes_json),
    faqs: parseJsonField(row.faqs_json),
    sortOrder: row.sort_order,
  };
}

function formatIndustry(row) {
  if (!row) return null;
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    tagline: row.tagline,
    summary: row.summary,
    iconName: row.icon_name,
    compliance: parseJsonField(row.compliance_json),
    challenges: parseJsonField(row.challenges_json),
    solutions: parseJsonField(row.solutions_json),
    impactStat: row.impact_stat,
    sortOrder: row.sort_order,
  };
}

function formatCaseStudy(row) {
  if (!row) return null;
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    clientProfile: row.client_profile,
    industry: row.industry,
    serviceTag: row.service_tag,
    headlineMetric: row.headline_metric,
    summary: row.summary,
    challenge: row.challenge,
    solution: row.solution,
    architecture: parseJsonField(row.architecture_json),
    metrics: parseJsonField(row.metrics_json),
    createdAt: row.created_at,
  };
}

function formatInsight(row) {
  if (!row) return null;
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    category: row.category,
    readTime: row.read_time,
    author: row.author,
    authorRole: row.author_role,
    publishedDate: row.published_date,
    excerpt: row.excerpt,
    content: parseJsonField(row.content_json),
    tags: parseJsonField(row.tags_json),
  };
}

function formatJob(row) {
  if (!row) return null;
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    department: row.department,
    location: row.location,
    workMode: row.work_mode,
    experience: row.experience,
    summary: row.summary,
    skills: parseJsonField(row.skills_json),
    isActive: Boolean(row.is_active),
  };
}

const HUBS = [
  {
    id: 'pune',
    city: 'Pune, India',
    role: 'Global Headquarters · Engineering & AI Delivery Hub',
    address: 'Venkateshwara Heights, Baner–Balewadi Road, Pune, Maharashtra 411045, India',
    timezone: 'Asia/Kolkata',
    tzLabel: 'IST (UTC+5:30)',
    focus: 'Oracle NetSuite Center of Excellence, Private AI Labs, 24/7 NOC',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Baner+Balewadi+Road+Pune+India',
    coords: '18.5679° N, 73.7707° E',
  },
  {
    id: 'pittsfield',
    city: 'Pittsfield, USA',
    role: 'North America Consulting & Client Advisory Office',
    address: '75 North Street, Suite 310, Pittsfield, MA 01201, United States',
    timezone: 'America/New_York',
    tzLabel: 'ET (UTC-5 / -4)',
    focus: 'US Enterprise Advisory, HIPAA / SOC2 Compliance Delivery, Onshore Leads',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=North+Street+Pittsfield+MA+01201',
    coords: '42.4501° N, 73.2454° W',
  },
  {
    id: 'mississauga',
    city: 'Mississauga, Canada',
    role: 'Canada Cloud, ERP & Regulated Sector Hub',
    address: '4 Robert Speck Parkway, Suite 1500, Mississauga, ON L4Z 1S1, Canada',
    timezone: 'America/Toronto',
    tzLabel: 'ET (UTC-5 / -4)',
    focus: 'Canadian Multi-Province Tax/ERP, Cloud Platform SRE, Financial Services',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=4+Robert+Speck+Parkway+Mississauga+ON+L4Z+1S1',
    coords: '43.5933° N, 79.6396° W',
  },
];

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'orison-api', timestamp: new Date().toISOString() });
});

app.get('/api/bootstrap', (_req, res) => {
  const services = db.prepare('SELECT * FROM services ORDER BY sort_order ASC').all().map(formatService);
  const industries = db.prepare('SELECT * FROM industries ORDER BY sort_order ASC').all().map(formatIndustry);
  const caseStudies = db.prepare('SELECT * FROM case_studies ORDER BY id ASC').all().map(formatCaseStudy);
  const insights = db.prepare('SELECT * FROM insights ORDER BY published_date DESC, id DESC').all().map(formatInsight);
  const jobs = db.prepare('SELECT * FROM jobs WHERE is_active = 1 ORDER BY id ASC').all().map(formatJob);
  const faqs = db.prepare('SELECT * FROM faqs ORDER BY sort_order ASC').all();
  const testimonials = db.prepare('SELECT * FROM testimonials ORDER BY id ASC').all();

  res.json({
    services,
    industries,
    caseStudies,
    insights,
    jobs,
    faqs,
    testimonials,
    hubs: HUBS,
  });
});

app.get('/api/services', (_req, res) => {
  const rows = db.prepare('SELECT * FROM services ORDER BY sort_order ASC').all().map(formatService);
  res.json(rows);
});

app.get('/api/services/:slug', (req, res) => {
  const row = db.prepare('SELECT * FROM services WHERE slug = ?').get(req.params.slug);
  if (!row) return res.status(404).json({ error: 'Service not found' });
  res.json(formatService(row));
});

app.get('/api/industries', (_req, res) => {
  const rows = db.prepare('SELECT * FROM industries ORDER BY sort_order ASC').all().map(formatIndustry);
  res.json(rows);
});

app.get('/api/industries/:slug', (req, res) => {
  const row = db.prepare('SELECT * FROM industries WHERE slug = ?').get(req.params.slug);
  if (!row) return res.status(404).json({ error: 'Industry not found' });
  res.json(formatIndustry(row));
});

app.get('/api/case-studies', (_req, res) => {
  const rows = db.prepare('SELECT * FROM case_studies ORDER BY id DESC').all().map(formatCaseStudy);
  res.json(rows);
});

app.post('/api/case-studies', (req, res) => {
  const { title, clientProfile, industry, serviceTag, headlineMetric, summary, challenge, solution, architecture, metrics } = req.body || {};
  if (!title || !clientProfile || !industry || !serviceTag || !headlineMetric || !summary) {
    return res.status(400).json({ error: 'Missing required case study fields.' });
  }
  const slug = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}-${Date.now().toString().slice(-4)}`;
  db.prepare(`
    INSERT INTO case_studies (slug, title, client_profile, industry, service_tag, headline_metric, summary, challenge, solution, architecture_json, metrics_json)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    slug,
    title.trim(),
    clientProfile.trim(),
    industry.trim(),
    serviceTag.trim(),
    headlineMetric.trim(),
    summary.trim(),
    (challenge || summary).trim(),
    (solution || summary).trim(),
    JSON.stringify(Array.isArray(architecture) && architecture.length ? architecture : [serviceTag.trim(), 'Zero-Trust VPC']),
    JSON.stringify(Array.isArray(metrics) && metrics.length ? metrics : [{ label: 'Primary Outcome', value: headlineMetric.trim() }])
  );
  const created = db.prepare('SELECT * FROM case_studies WHERE slug = ?').get(slug);
  res.status(201).json(formatCaseStudy(created));
});

app.get('/api/insights', (_req, res) => {
  const rows = db.prepare('SELECT * FROM insights ORDER BY published_date DESC, id DESC').all().map(formatInsight);
  res.json(rows);
});

app.get('/api/insights/:slug', (req, res) => {
  const row = db.prepare('SELECT * FROM insights WHERE slug = ?').get(req.params.slug);
  if (!row) return res.status(404).json({ error: 'Insight article not found' });
  res.json(formatInsight(row));
});

app.post('/api/insights', (req, res) => {
  const { title, category, readTime, author, authorRole, excerpt, content, tags } = req.body || {};
  if (!title || !category || !excerpt || !content) {
    return res.status(400).json({ error: 'Title, category, excerpt, and content are required.' });
  }
  const slug = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}-${Date.now().toString().slice(-4)}`;
  const paragraphs = Array.isArray(content)
    ? content
    : String(content)
        .split('\n')
        .map((p) => p.trim())
        .filter(Boolean);
  const today = new Date().toISOString().slice(0, 10);

  db.prepare(`
    INSERT INTO insights (slug, title, category, read_time, author, author_role, published_date, excerpt, content_json, tags_json)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    slug,
    title.trim(),
    category.trim(),
    (readTime || '5 min read').trim(),
    (author || 'Orison Engineering Team').trim(),
    (authorRole || 'Enterprise Architecture').trim(),
    today,
    excerpt.trim(),
    JSON.stringify(paragraphs),
    JSON.stringify(Array.isArray(tags) && tags.length ? tags : [category.trim(), 'Enterprise'])
  );

  const created = db.prepare('SELECT * FROM insights WHERE slug = ?').get(slug);
  res.status(201).json(formatInsight(created));
});

app.delete('/api/insights/:id', (req, res) => {
  const result = db.prepare('DELETE FROM insights WHERE id = ?').run(Number(req.params.id));
  if (result.changes === 0) return res.status(404).json({ error: 'Insight not found' });
  res.json({ ok: true });
});

app.get('/api/jobs', (_req, res) => {
  const rows = db.prepare('SELECT * FROM jobs WHERE is_active = 1 ORDER BY id ASC').all().map(formatJob);
  res.json(rows);
});

app.post('/api/consultations', (req, res) => {
  const { name, email, company, serviceInterest, budgetTier, timeline, message, estimatorPayload } = req.body || {};
  if (!name || !email || !company || !serviceInterest || !message) {
    return res.status(400).json({ error: 'Please complete name, work email, company, service, and project summary.' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim())) {
    return res.status(400).json({ error: 'Please provide a valid work email address.' });
  }

  const randomCode = Math.floor(1000 + Math.random() * 9000);
  const ticketId = `ORI-${new Date().getFullYear()}-${randomCode}`;

  db.prepare(`
    INSERT INTO consultations (ticket_id, name, email, company, service_interest, budget_tier, timeline, message, estimator_payload)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    ticketId,
    String(name).trim(),
    String(email).trim(),
    String(company).trim(),
    String(serviceInterest).trim(),
    String(budgetTier || 'Enterprise Discovery').trim(),
    String(timeline || '1-3 Months').trim(),
    String(message).trim(),
    estimatorPayload ? JSON.stringify(estimatorPayload) : ''
  );

  const saved = db.prepare('SELECT * FROM consultations WHERE ticket_id = ?').get(ticketId);
  res.status(201).json({
    ok: true,
    ticketId,
    consultation: saved,
  });
});

app.get('/api/consultations', (_req, res) => {
  const rows = db.prepare('SELECT * FROM consultations ORDER BY id DESC').all();
  res.json(rows);
});

app.patch('/api/consultations/:id', (req, res) => {
  const { status } = req.body || {};
  const allowed = ['New', 'In Review', 'Scheduled', 'Archived'];
  if (!allowed.includes(status)) {
    return res.status(400).json({ error: 'Invalid status' });
  }
  const result = db.prepare('UPDATE consultations SET status = ? WHERE id = ?').run(status, Number(req.params.id));
  if (result.changes === 0) return res.status(404).json({ error: 'Consultation not found' });
  const updated = db.prepare('SELECT * FROM consultations WHERE id = ?').get(Number(req.params.id));
  res.json(updated);
});

app.post('/api/applications', (req, res) => {
  const { jobId, jobTitle, applicantName, email, linkedinUrl, yearsExperience, coverNote } = req.body || {};
  if (!jobId || !jobTitle || !applicantName || !email || !yearsExperience || !coverNote) {
    return res.status(400).json({ error: 'All required application fields must be filled.' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim())) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }

  const info = db.prepare(`
    INSERT INTO applications (job_id, job_title, applicant_name, email, linkedin_url, years_experience, cover_note)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(
    Number(jobId),
    String(jobTitle).trim(),
    String(applicantName).trim(),
    String(email).trim(),
    String(linkedinUrl || '').trim(),
    String(yearsExperience).trim(),
    String(coverNote).trim()
  );

  res.status(201).json({
    ok: true,
    applicationId: info.lastInsertRowid,
  });
});

app.get('/api/applications', (_req, res) => {
  const rows = db.prepare('SELECT * FROM applications ORDER BY id DESC').all();
  res.json(rows);
});

app.post('/api/newsletter', (req, res) => {
  const { email } = req.body || {};
  const cleanEmail = String(email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  const existing = db.prepare('SELECT id FROM newsletter_subscribers WHERE email = ?').get(cleanEmail);
  if (existing) {
    return res.json({ ok: true, alreadySubscribed: true, message: 'You are already subscribed to Orison engineering briefings.' });
  }
  db.prepare('INSERT INTO newsletter_subscribers (email) VALUES (?)').run(cleanEmail);
  res.status(201).json({ ok: true, alreadySubscribed: false, message: 'Subscribed! Monthly Private AI & NetSuite briefings will arrive in your inbox.' });
});

app.get('/api/newsletter', (_req, res) => {
  const rows = db.prepare('SELECT * FROM newsletter_subscribers ORDER BY id DESC').all();
  res.json(rows);
});

app.post('/api/estimator', (req, res) => {
  const {
    primaryPlatform = 'netsuite-ai',
    deploymentMode = 'private-vpc',
    teamScale = 'mid-market',
    compliance = ['SOC2'],
    subsidiaries = 3,
  } = req.body || {};

  const scaleMultiplier = teamScale === 'enterprise' ? 1.7 : teamScale === 'mid-market' ? 1.2 : 0.85;
  const subCount = Math.max(1, Math.min(50, Number(subsidiaries) || 1));

  const platformConfig = {
    'netsuite-ai': {
      title: 'Unified Oracle NetSuite + Private AI Core',
      stack: ['Oracle NetSuite OneWorld', 'SuiteScript 2.1', 'vLLM Private Inference', 'pgvector / Qdrant RAG', 'Celigo / RESTlets'],
      baseWeeks: 8,
      hoursSavedMonthly: 420,
      closeAcceleration: '55–60% faster close',
    },
    'private-ai': {
      title: 'Zero-Egress Private Enterprise AI & Agentic RAG',
      stack: ['vLLM / TGI Inference Cluster', 'LangGraph Tool Agents', 'Qdrant RBAC Vector Store', 'OpenTelemetry Guardrails', 'Kubernetes GPU Nodes'],
      baseWeeks: 5,
      hoursSavedMonthly: 360,
      closeAcceleration: '50% less manual doc work',
    },
    'salesforce-netsuite': {
      title: 'Salesforce Revenue Cloud + NetSuite Order-to-Cash',
      stack: ['Salesforce CPQ & LWC', 'Oracle NetSuite ARM', 'MuleSoft / Boomi API Sync', 'Event-Driven Webhooks', 'Executive BI Warehouse'],
      baseWeeks: 9,
      hoursSavedMonthly: 390,
      closeAcceleration: '35% faster quote-to-cash',
    },
    'servicenow-cloud': {
      title: 'ServiceNow AIOps + Multi-Cloud Landing Zone',
      stack: ['ServiceNow ITSM / CMDB', 'Flow Designer + Private Triage AI', 'Terraform Zero-Trust VPC', 'AWS / Azure Kubernetes', '24/7 SRE Telemetry'],
      baseWeeks: 7,
      hoursSavedMonthly: 310,
      closeAcceleration: '48% faster MTTR',
    },
  };

  const selected = platformConfig[primaryPlatform] || platformConfig['netsuite-ai'];
  const complianceOverhead = Array.isArray(compliance) && (compliance.includes('HIPAA') || compliance.includes('PCI-DSS')) ? 2 : 1;
  const estimatedWeeks = Math.round(selected.baseWeeks * (teamScale === 'enterprise' ? 1.35 : 1) + (subCount > 5 ? 2 : 0) + complianceOverhead);
  const annualHoursSaved = Math.round(selected.hoursSavedMonthly * 12 * scaleMultiplier);
  const projectedAnnualSavingsUsd = annualHoursSaved * 68;

  const topologyLayers = [
    {
      layer: '01 · Perimeter & Identity',
      detail: `${deploymentMode === 'on-prem' ? 'Air-Gapped On-Premises Cluster' : 'Isolated Customer VPC (AWS / Azure / GCP)'} with Zero-Trust IAM & RBAC`,
    },
    {
      layer: '02 · Intelligence & Orchestration',
      detail: `${selected.stack[1]} + ${selected.stack[2]} with deterministic approval gates and 0-byte public egress`,
    },
    {
      layer: '03 · System of Record & Integration',
      detail: `${selected.stack[0]} configured across ${subCount} ${subCount === 1 ? 'entity' : 'entities'} with automated audit trails`,
    },
    {
      layer: '04 · Compliance & 24/7 Operations',
      detail: `${Array.isArray(compliance) && compliance.length ? compliance.join(' · ') : 'SOC2'} technical controls + Pune / Pittsfield / Mississauga 99.9% SLA pod`,
    },
  ];

  res.json({
    blueprintTitle: selected.title,
    estimatedWeeks,
    pilotWeeks: Math.min(4, Math.max(3, Math.floor(estimatedWeeks / 2))),
    annualHoursSaved,
    projectedAnnualSavingsUsd,
    headlineGain: selected.closeAcceleration,
    recommendedStack: selected.stack,
    topologyLayers,
    recommendedHub: deploymentMode === 'on-prem' ? 'Pittsfield + Pune Hybrid Pod' : 'Pune CoE + North America Advisory',
  });
});

app.post('/api/assistant', (req, res) => {
  const { query = '' } = req.body || {};
  const q = String(query).toLowerCase().trim();

  if (!q) {
    return res.json({
      reply: 'Ask me about Private Enterprise AI, Oracle NetSuite OneWorld, Salesforce/ServiceNow integrations, timelines, or our Pune, Pittsfield, and Mississauga hubs.',
      links: [{ label: 'Launch ROI Estimator', to: '/estimator' }],
    });
  }

  if (q.includes('ai') || q.includes('llm') || q.includes('rag') || q.includes('private') || q.includes('security') || q.includes('hipaa')) {
    return res.json({
      reply:
        'Orison’s Private Enterprise AI runs 100% inside your isolated AWS, Azure, GCP VPC, or on-prem GPU cluster—never sending prompts or ERP/PHI records to external model APIs. Pilots typically go live in 3–4 weeks with RBAC vector retrieval and human-in-the-loop tool execution.',
      links: [
        { label: 'Explore Private AI Practice', to: '/services/ai-solutions' },
        { label: 'Estimate Private AI ROI', to: '/estimator' },
      ],
      suggestedService: 'Private Enterprise AI Solutions',
    });
  }

  if (q.includes('netsuite') || q.includes('erp') || q.includes('oneworld') || q.includes('suitescript') || q.includes('close')) {
    return res.json({
      reply:
        'Our Oracle NetSuite CoE handles full OneWorld multi-subsidiary rollouts, SuiteScript 2.1 automation, Celigo/Boomi integrations, and SuiteCloud AI copilots. Recent consolidations cut month-end financial close by up to 60%.',
      links: [
        { label: 'Oracle NetSuite Engineering', to: '/services/netsuite' },
        { label: 'Manufacturing Close Case Study', to: '/case-studies' },
      ],
      suggestedService: 'Oracle NetSuite ERP Engineering',
    });
  }

  if (q.includes('salesforce') || q.includes('servicenow') || q.includes('crm') || q.includes('itsm')) {
    return res.json({
      reply:
        'We engineer Salesforce (CPQ, LWC, Data Cloud, MuleSoft) and ServiceNow (ITSM, ITOM/CMDB, Flow Designer) with bi-directional ERP synchronization and embedded AI triage.',
      links: [
        { label: 'Salesforce Consulting', to: '/services/salesforce' },
        { label: 'ServiceNow Automation', to: '/services/servicenow' },
      ],
      suggestedService: 'Salesforce CRM & Agentforce',
    });
  }

  if (q.includes('office') || q.includes('location') || q.includes('where') || q.includes('pune') || q.includes('usa') || q.includes('canada') || q.includes('contact')) {
    return res.json({
      reply:
        'Orison operates three integrated global hubs: Pune, India (Global Engineering HQ), Pittsfield, Massachusetts (US Advisory Office), and Mississauga, Ontario (Canada Cloud & ERP Hub). Reach us anytime at info@orisoninfosystem.com.',
      links: [
        { label: 'View Global Hubs', to: '/#global' },
        { label: 'Book a Free Consultation', to: '/#contact' },
      ],
    });
  }

  if (q.includes('career') || q.includes('job') || q.includes('hire') || q.includes('hiring')) {
    return res.json({
      reply:
        'We are actively hiring NetSuite Solution Architects, Private AI Engineers, Enterprise Delivery Leads, and Cloud SREs across Pune, Pittsfield, and Mississauga.',
      links: [{ label: 'View Open Roles', to: '/careers' }],
    });
  }

  return res.json({
    reply:
      'Orison delivers Private Enterprise AI, Oracle NetSuite ERP, Salesforce, ServiceNow, and Multi-Cloud engineering as one accountable partner. You can explore our 10 services, run our interactive Architecture & ROI Estimator, or request a tailored architecture review.',
    links: [
      { label: 'Architecture & ROI Estimator', to: '/estimator' },
      { label: 'Explore All Services', to: '/#services' },
      { label: 'Book Consultation', to: '/#contact' },
    ],
  });
});

// Serve built frontend in production if dist/ exists
const distPath = path.join(__dirname, '..', 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) return next();
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Orison Info System API running on http://localhost:${PORT}`);
});
