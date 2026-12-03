import { useMemo, useState } from 'react';
import { Briefcase, CheckCircle2, Loader2, MapPin, Send, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { JobItem } from '../types';

export function CareersPage() {
  const { data } = useApp();
  const [locFilter, setLocFilter] = useState('All');
  const [selectedJob, setSelectedJob] = useState<JobItem | null>(null);
  const [applicantName, setApplicantName] = useState('');
  const [email, setEmail] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [yearsExperience, setYearsExperience] = useState('4–6 Years');
  const [coverNote, setCoverNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<number | null>(null);
  const [error, setError] = useState('');

  const jobs = data?.jobs ?? [];
  const locations = useMemo(() => ['All', ...Array.from(new Set(jobs.map((j) => j.location)))], [jobs]);
  const visible = locFilter === 'All' ? jobs : jobs.filter((j) => j.location === locFilter);

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedJob) return;
    setError('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobId: selectedJob.id,
          jobTitle: selectedJob.title,
          applicantName,
          email,
          linkedinUrl,
          yearsExperience,
          coverNote,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Application failed');
      setSubmittedId(json.applicationId);
      setApplicantName('');
      setEmail('');
      setLinkedinUrl('');
      setCoverNote('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit application');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-cyan-400">
            Careers Across Pune, Pittsfield & Mississauga
          </span>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl">
            Build Enterprise AI & Cloud ERP With Us
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          {locations.map((loc) => (
            <button
              key={loc}
              onClick={() => setLocFilter(loc)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                locFilter === loc
                  ? 'bg-cyan-500 text-slate-950'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
              }`}
            >
              {loc}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {visible.map((job) => (
          <div key={job.id} className="card-glass flex flex-col justify-between rounded-3xl p-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-cyan-500/15 px-3 py-1 font-mono text-[11px] font-semibold text-cyan-300">
                  {job.department}
                </span>
                <span className="font-mono text-xs text-emerald-400">
                  {job.workMode} · {job.experience}
                </span>
              </div>
              <h2 className="mt-4 font-display text-xl font-bold text-[var(--text-primary)]">{job.title}</h2>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-cyan-400">
                <MapPin className="h-3.5 w-3.5" /> {job.location}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">{job.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {job.skills.map((sk) => (
                  <span key={sk} className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
                    {sk}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
              <button
                onClick={() => {
                  setSelectedJob(job);
                  setSubmittedId(null);
                  setError('');
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-xs font-bold text-white transition hover:brightness-110"
              >
                <Briefcase className="h-3.5 w-3.5" /> Apply for Role
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Application Modal */}
      {selectedJob && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedJob(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-cyan-400">
                  {selectedJob.location}
                </span>
                <h3 className="mt-1 font-display text-lg font-bold text-[var(--text-primary)]">
                  Apply: {selectedJob.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedJob(null)}
                className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {submittedId ? (
              <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-6 text-center space-y-2">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
                <h4 className="font-display text-lg font-bold text-[var(--text-primary)]">Application Received</h4>
                <p className="text-xs text-[var(--text-secondary)]">
                  Application #{submittedId} for <strong>{selectedJob.title}</strong> has been saved to our talent portal.
                </p>
              </div>
            ) : (
              <form onSubmit={handleApply} className="space-y-3.5">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">Full Name *</label>
                  <input
                    required
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    placeholder="Priya Sharma"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] px-3.5 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-cyan-400"
                  />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">Email *</label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="priya@domain.com"
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] px-3.5 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-cyan-400"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">Experience *</label>
                    <select
                      value={yearsExperience}
                      onChange={(e) => setYearsExperience(e.target.value)}
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] px-3.5 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-cyan-400"
                    >
                      <option>2–4 Years</option>
                      <option>4–6 Years</option>
                      <option>6–10 Years</option>
                      <option>10+ Years</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                    LinkedIn / GitHub URL
                  </label>
                  <input
                    value={linkedinUrl}
                    onChange={(e) => setLinkedinUrl(e.target.value)}
                    placeholder="https://linkedin.com/in/..."
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] px-3.5 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-cyan-400"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                    Relevant Projects & Experience *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={coverNote}
                    onChange={(e) => setCoverNote(e.target.value)}
                    placeholder="Highlight NetSuite OneWorld rollouts, Private LLM architectures, or cloud engineering wins..."
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] px-3.5 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-cyan-400"
                  />
                </div>
                {error && <p className="text-xs text-rose-400">{error}</p>}
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-500 px-4 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-cyan-400 disabled:opacity-60"
                >
                  {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                  {submitting ? 'Submitting...' : 'Submit Application'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
