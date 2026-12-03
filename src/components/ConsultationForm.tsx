import { useEffect, useState } from 'react';
import { CheckCircle2, Loader2, Send, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { ConsultationDraft } from '../types';

export function ConsultationForm({
  initialDraft,
  onSuccess,
}: {
  initialDraft?: ConsultationDraft;
  onSuccess?: (ticketId: string) => void;
}) {
  const { data } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [serviceInterest, setServiceInterest] = useState('Private Enterprise AI Solutions');
  const [budgetTier, setBudgetTier] = useState('Enterprise Pilot ($25k–$75k)');
  const [timeline, setTimeline] = useState('1–3 Months');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [ticketId, setTicketId] = useState('');

  useEffect(() => {
    if (initialDraft?.serviceInterest) setServiceInterest(initialDraft.serviceInterest);
    if (initialDraft?.message) setMessage(initialDraft.message);
  }, [initialDraft]);

  const serviceOptions = data?.services.map((s) => s.title) ?? [
    'Private Enterprise AI Solutions',
    'Oracle NetSuite ERP Engineering',
    'Salesforce CRM & Agentforce',
    'ServiceNow Enterprise Automation',
    'Multi-Cloud & Kubernetes Engineering',
    'Data Platforms & Decision Intelligence',
    'Enterprise IT & Security Advisory',
    'Custom Product Engineering',
    '24/7 Managed Application Services',
    'Certified Engineering & ERP Pods',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/consultations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          company,
          serviceInterest,
          budgetTier,
          timeline,
          message,
          estimatorPayload: initialDraft?.estimatorPayload ?? null,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Submission failed');
      setTicketId(json.ticketId);
      setName('');
      setEmail('');
      setCompany('');
      setMessage('');
      onSuccess?.(json.ticketId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit request');
    } finally {
      setSubmitting(false);
    }
  };

  if (ticketId) {
    return (
      <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-6 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
        <h4 className="mt-3 font-display text-lg font-bold text-[var(--text-primary)]">
          Consultation Request Confirmed
        </h4>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Your architecture inquiry has been logged in our delivery system. A senior solution architect will respond within 1 business day.
        </p>
        <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-[var(--bg-base)] px-4 py-2 font-mono text-xs text-emerald-300">
          Reference Ticket: <strong>{ticketId}</strong>
        </div>
        <div className="mt-5">
          <button
            type="button"
            onClick={() => setTicketId('')}
            className="text-xs font-medium text-cyan-400 hover:underline"
          >
            Submit another inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">Full Name *</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Morgan"
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-cyan-400"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">Work Email *</label>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@enterprise.com"
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-cyan-400"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">Company *</label>
          <input
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Acme Global Corp"
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-cyan-400"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">Service of Interest *</label>
          <select
            value={serviceInterest}
            onChange={(e) => setServiceInterest(e.target.value)}
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-cyan-400"
          >
            {serviceOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">Engagement Scope</label>
          <select
            value={budgetTier}
            onChange={(e) => setBudgetTier(e.target.value)}
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-cyan-400"
          >
            <option>Architecture Discovery / Health Check</option>
            <option>Enterprise Pilot ($25k–$75k)</option>
            <option>Multi-Phase Rollout ($75k–$250k+)</option>
            <option>24/7 Managed Pod / Staff Augmentation</option>
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">Target Timeline</label>
          <select
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-cyan-400"
          >
            <option>Immediate (2–4 Weeks)</option>
            <option>1–3 Months</option>
            <option>Quarter Ahead (3–6 Months)</option>
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">Project Goals & Context *</label>
        <textarea
          required
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your NetSuite subsidiaries, Private AI security goals, or integration landscape..."
          className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-cyan-400"
        />
      </div>

      {error && <p className="text-xs font-medium text-rose-400">{error}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:brightness-110 disabled:opacity-60"
      >
        {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        {submitting ? 'Submitting Inquiry...' : 'Request Enterprise Consultation'}
      </button>
    </form>
  );
}

export function ConsultationModal() {
  const { consultModalOpen, setConsultModalOpen, consultDraft } = useApp();
  if (!consultModalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={() => setConsultModalOpen(false)}
    >
      <div
        className="w-full max-w-xl rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-start justify-between">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-cyan-400">
              Direct Architect Intake
            </span>
            <h3 className="mt-1 font-display text-xl font-bold text-[var(--text-primary)]">
              Schedule Your Free Consultation
            </h3>
          </div>
          <button
            onClick={() => setConsultModalOpen(false)}
            className="rounded-xl p-1.5 text-[var(--text-muted)] hover:bg-white/10 hover:text-[var(--text-primary)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <ConsultationForm initialDraft={consultDraft} />
      </div>
    </div>
  );
}
