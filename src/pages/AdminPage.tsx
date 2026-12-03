import { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, Database, FilePlus2, Mail, RefreshCw, Trash2, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface ConsultationRow {
  id: number;
  ticket_id: string;
  name: string;
  email: string;
  company: string;
  service_interest: string;
  budget_tier: string;
  timeline: string;
  message: string;
  status: string;
  created_at: string;
}

interface ApplicationRow {
  id: number;
  job_title: string;
  applicant_name: string;
  email: string;
  years_experience: string;
  cover_note: string;
  created_at: string;
}

interface SubscriberRow {
  id: number;
  email: string;
  created_at: string;
}

export function AdminPage() {
  const { data, refreshData } = useApp();
  const [tab, setTab] = useState<'leads' | 'applications' | 'publish' | 'subscribers'>('leads');
  const [consultations, setConsultations] = useState<ConsultationRow[]>([]);
  const [applications, setApplications] = useState<ApplicationRow[]>([]);
  const [subscribers, setSubscribers] = useState<SubscriberRow[]>([]);
  const [loading, setLoading] = useState(true);

  // Publish insight form
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Private AI');
  const [author, setAuthor] = useState('Orison Principal Architect');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [pubMsg, setPubMsg] = useState('');

  const loadAdminData = useCallback(async () => {
    setLoading(true);
    try {
      const [cRes, aRes, nRes] = await Promise.all([
        fetch('/api/consultations'),
        fetch('/api/applications'),
        fetch('/api/newsletter'),
      ]);
      setConsultations(await cRes.json());
      setApplications(await aRes.json());
      setSubscribers(await nRes.json());
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadAdminData();
  }, [loadAdminData]);

  const updateStatus = async (id: number, status: string) => {
    const res = await fetch(`/api/consultations/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const updated = await res.json();
      setConsultations((prev) => prev.map((c) => (c.id === id ? updated : c)));
    }
  };

  const publishInsight = async (e: React.FormEvent) => {
    e.preventDefault();
    setPubMsg('');
    const res = await fetch('/api/insights', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, category, author, excerpt, content }),
    });
    if (res.ok) {
      setTitle('');
      setExcerpt('');
      setContent('');
      setPubMsg('Article published live to Insights & SQLite DB!');
      await refreshData();
    }
  };

  const deleteInsight = async (id: number) => {
    const res = await fetch(`/api/insights/${id}`, { method: 'DELETE' });
    if (res.ok) await refreshData();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-cyan-400">
            <Database className="h-3.5 w-3.5" /> Live SQLite-Backed CMS & CRM
          </span>
          <h1 className="mt-1 font-display text-3xl font-extrabold text-[var(--text-primary)]">
            Orison Operations & Content Portal
          </h1>
        </div>
        <button
          onClick={() => void loadAdminData()}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-cyan-400"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} /> Refresh Data
        </button>
      </div>

      {/* Summary Cards */}
      <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="card-glass rounded-2xl p-4">
          <div className="font-mono text-xs text-[var(--text-muted)]">Consultation Leads</div>
          <div className="mt-1 font-display text-2xl font-bold text-cyan-400">{consultations.length}</div>
        </div>
        <div className="card-glass rounded-2xl p-4">
          <div className="font-mono text-xs text-[var(--text-muted)]">Career Applications</div>
          <div className="mt-1 font-display text-2xl font-bold text-violet-400">{applications.length}</div>
        </div>
        <div className="card-glass rounded-2xl p-4">
          <div className="font-mono text-xs text-[var(--text-muted)]">Published Insights</div>
          <div className="mt-1 font-display text-2xl font-bold text-emerald-400">{data?.insights.length ?? 0}</div>
        </div>
        <div className="card-glass rounded-2xl p-4">
          <div className="font-mono text-xs text-[var(--text-muted)]">Newsletter Subscribers</div>
          <div className="mt-1 font-display text-2xl font-bold text-amber-400">{subscribers.length}</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6 flex flex-wrap gap-2">
        {[
          { id: 'leads', label: `Consultations (${consultations.length})`, icon: Users },
          { id: 'applications', label: `Applications (${applications.length})`, icon: Users },
          { id: 'publish', label: 'Publish Insights CMS', icon: FilePlus2 },
          { id: 'subscribers', label: `Subscribers (${subscribers.length})`, icon: Mail },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id as typeof tab)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition ${
              tab === t.id
                ? 'bg-cyan-500 text-slate-950'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
            }`}
          >
            <t.icon className="h-3.5 w-3.5" /> {t.label}
          </button>
        ))}
      </div>

      {tab === 'leads' && (
        <div className="space-y-3">
          {consultations.length === 0 ? (
            <div className="card-glass rounded-2xl p-8 text-center text-sm text-[var(--text-secondary)]">
              No consultation submissions yet. Submit one from the Homepage or Estimator to see it appear live here.
            </div>
          ) : (
            consultations.map((c) => (
              <div key={c.id} className="card-glass rounded-2xl p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-cyan-500/15 px-2 py-0.5 font-mono text-xs font-bold text-cyan-300">
                      {c.ticket_id}
                    </span>
                    <span className="font-display text-sm font-bold text-[var(--text-primary)]">
                      {c.name} · {c.company}
                    </span>
                    <span className="text-xs text-[var(--text-muted)]">{c.email}</span>
                  </div>
                  <div className="text-xs font-medium text-cyan-400">
                    {c.service_interest} · {c.budget_tier} · {c.timeline}
                  </div>
                  <p className="text-xs text-[var(--text-secondary)]">{c.message}</p>
                </div>

                <select
                  value={c.status}
                  onChange={(e) => void updateStatus(c.id, e.target.value)}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)]"
                >
                  <option>New</option>
                  <option>In Review</option>
                  <option>Scheduled</option>
                  <option>Archived</option>
                </select>
              </div>
            ))
          )}
        </div>
      )}

      {tab === 'applications' && (
        <div className="space-y-3">
          {applications.length === 0 ? (
            <div className="card-glass rounded-2xl p-8 text-center text-sm text-[var(--text-secondary)]">
              No job applications submitted yet. Apply via the Careers page to test persistence.
            </div>
          ) : (
            applications.map((a) => (
              <div key={a.id} className="card-glass rounded-2xl p-5 space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-display text-sm font-bold text-[var(--text-primary)]">
                    {a.applicant_name} — {a.job_title}
                  </span>
                  <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                    {a.years_experience}
                  </span>
                </div>
                <div className="text-xs text-cyan-400">{a.email}</div>
                <p className="text-xs text-[var(--text-secondary)]">{a.cover_note}</p>
              </div>
            ))
          )}
        </div>
      )}

      {tab === 'publish' && (
        <div className="grid gap-8 lg:grid-cols-12">
          <form onSubmit={publishInsight} className="card-glass rounded-3xl p-6 space-y-4 lg:col-span-6">
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">Publish New Insight Article</h2>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Article Title"
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] px-3.5 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-cyan-400"
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] px-3.5 py-2 text-sm text-[var(--text-primary)]"
              >
                <option>Private AI</option>
                <option>Oracle NetSuite</option>
                <option>Architecture</option>
                <option>Cloud & FinOps</option>
              </select>
              <input
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Author Name"
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] px-3.5 py-2 text-sm text-[var(--text-primary)]"
              />
            </div>
            <input
              required
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="Short 1-sentence excerpt"
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] px-3.5 py-2 text-sm text-[var(--text-primary)]"
            />
            <textarea
              required
              rows={5}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write paragraphs separated by newlines..."
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] px-3.5 py-2 text-sm text-[var(--text-primary)]"
            />
            {pubMsg && (
              <p className="flex items-center gap-1.5 text-xs text-emerald-400">
                <CheckCircle2 className="h-4 w-4" /> {pubMsg}
              </p>
            )}
            <button
              type="submit"
              className="rounded-xl bg-cyan-500 px-5 py-2.5 text-xs font-bold text-slate-950 hover:bg-cyan-400"
            >
              Publish to Live Site
            </button>
          </form>

          <div className="space-y-3 lg:col-span-6">
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">Existing Articles</h2>
            {(data?.insights ?? []).map((ins) => (
              <div key={ins.id} className="card-glass flex items-center justify-between gap-3 rounded-2xl p-4">
                <div>
                  <div className="font-mono text-[11px] text-cyan-400">
                    {ins.category} · {ins.publishedDate}
                  </div>
                  <div className="font-display text-sm font-bold text-[var(--text-primary)]">{ins.title}</div>
                </div>
                <button
                  onClick={() => void deleteInsight(ins.id)}
                  title="Delete Article"
                  className="rounded-lg p-2 text-rose-400 hover:bg-rose-500/10"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'subscribers' && (
        <div className="card-glass rounded-2xl p-6">
          {subscribers.length === 0 ? (
            <p className="text-sm text-[var(--text-secondary)]">No newsletter subscribers yet.</p>
          ) : (
            <ul className="divide-y divide-[var(--border-subtle)]">
              {subscribers.map((s) => (
                <li key={s.id} className="flex items-center justify-between py-2.5 text-sm">
                  <span className="text-[var(--text-primary)]">{s.email}</span>
                  <span className="font-mono text-xs text-[var(--text-muted)]">{s.created_at}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
