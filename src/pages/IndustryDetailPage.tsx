import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DynamicIcon } from '../components/IconMap';
import type { IndustryItem } from '../types';

export function IndustryDetailPage() {
  const { slug } = useParams();
  const { data, openConsultation } = useApp();
  const [industry, setIndustry] = useState<IndustryItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    const cached = data?.industries.find((i) => i.slug === slug);
    if (cached) {
      setIndustry(cached);
      setLoading(false);
      return;
    }
    setLoading(true);
    fetch(`/api/industries/${slug}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => setIndustry(json))
      .finally(() => setLoading(false));
  }, [slug, data]);

  if (loading) {
    return <div className="mx-auto max-w-5xl px-6 py-24 text-center text-sm text-[var(--text-secondary)]">Loading vertical details...</div>;
  }

  if (!industry) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold">Industry Not Found</h1>
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-cyan-400 hover:underline">
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-400 hover:underline">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
      </Link>

      <div className="dark-panel mt-6 rounded-3xl border border-[var(--border-strong)] bg-gradient-to-br from-[#071226] via-[#0c1a34] to-[#131738] p-8 text-white shadow-2xl sm:p-12">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-500/20 text-cyan-300">
            <DynamicIcon name={industry.iconName} className="h-6 w-6" />
          </div>
          <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300">
            Verified Impact: {industry.impactStat}
          </span>
        </div>

        <h1 className="mt-5 font-display text-3xl font-extrabold sm:text-4xl lg:text-5xl">{industry.tagline}</h1>
        <p className="mt-3 text-lg font-medium text-cyan-300">{industry.title}</p>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-300">{industry.summary}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {industry.compliance.map((c) => (
            <span
              key={c}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-slate-200"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> {c}
            </span>
          ))}
        </div>

        <div className="mt-7">
          <button
            onClick={() =>
              openConsultation({
                message: `Interested in ${industry.title} modernization (${industry.tagline}).`,
              })
            }
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-3 text-sm font-bold text-slate-950 transition hover:brightness-110"
          >
            Talk to a {industry.title} Architect <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8 grid gap-6 md:grid-cols-2">
          <div className="card-glass rounded-3xl p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[var(--text-primary)]">
              <AlertTriangle className="h-5 w-5 text-amber-400" /> Sector Friction We Solve
            </h2>
            <ul className="mt-4 space-y-3">
              {industry.challenges.map((ch) => (
                <li key={ch} className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)]/60 p-3.5 text-sm text-[var(--text-secondary)]">
                  {ch}
                </li>
              ))}
            </ul>
          </div>

          <div className="card-glass rounded-3xl p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[var(--text-primary)]">
              <CheckCircle2 className="h-5 w-5 text-emerald-400" /> Orison Architecture Patterns
            </h2>
            <ul className="mt-4 space-y-3">
              {industry.solutions.map((sol) => (
                <li key={sol} className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-3.5 text-sm text-[var(--text-primary)]">
                  {sol}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="lg:col-span-4">
          <div className="card-glass rounded-3xl p-6">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
              All 10 Industries
            </h3>
            <div className="mt-4 space-y-1.5">
              {(data?.industries ?? []).map((ind) => (
                <Link
                  key={ind.slug}
                  to={`/industries/${ind.slug}`}
                  className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium transition ${
                    ind.slug === industry.slug
                      ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-400/40'
                      : 'text-[var(--text-secondary)] hover:bg-white/5 hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span>{ind.title}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
