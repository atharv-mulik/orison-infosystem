import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function CaseStudiesPage() {
  const { data, openConsultation } = useApp();
  const [filter, setFilter] = useState('All');

  const caseStudies = data?.caseStudies ?? [];
  const tags = useMemo(() => ['All', ...Array.from(new Set(caseStudies.map((c) => c.industry)))], [caseStudies]);
  const visible = filter === 'All' ? caseStudies : caseStudies.filter((c) => c.industry === filter);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-cyan-400">Enterprise Portfolio</span>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl">
            Proven Outcomes Across ERP, AI & Cloud
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          {tags.map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                filter === t
                  ? 'bg-cyan-500 text-slate-950'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        {visible.map((cs) => (
          <div key={cs.slug} className="card-glass rounded-3xl p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="rounded-full bg-cyan-500/15 px-3 py-1 font-mono text-xs font-semibold text-cyan-300">
                  {cs.serviceTag}
                </span>
                <span className="rounded-full border border-[var(--border-subtle)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)]">
                  {cs.industry}
                </span>
              </div>
              <span className="font-mono text-sm font-bold text-emerald-400">{cs.headlineMetric}</span>
            </div>

            <h2 className="mt-4 font-display text-2xl font-bold text-[var(--text-primary)]">{cs.title}</h2>
            <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">{cs.clientProfile}</p>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)]/60 p-4">
                <div className="font-mono text-[11px] uppercase tracking-wider text-amber-400">The Challenge</div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{cs.challenge}</p>
              </div>
              <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-4">
                <div className="font-mono text-[11px] uppercase tracking-wider text-cyan-400">Engineered Solution</div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">{cs.solution}</p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-5">
              <div className="flex flex-wrap gap-2">
                {cs.architecture.map((a) => (
                  <span key={a} className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
                    {a}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-6">
                {cs.metrics.map((m) => (
                  <div key={m.label} className="flex items-center gap-1.5 text-xs">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="font-bold text-[var(--text-primary)]">{m.value}</span>
                    <span className="text-[var(--text-muted)]">{m.label}</span>
                  </div>
                ))}
                <button
                  onClick={() => openConsultation({ message: `Interested in a similar architecture to "${cs.title}".` })}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-400 hover:underline"
                >
                  Discuss Similar Build <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
