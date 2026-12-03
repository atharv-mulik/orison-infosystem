import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DynamicIcon } from '../components/IconMap';
import type { ServiceItem } from '../types';

export function ServiceDetailPage() {
  const { slug } = useParams();
  const { data, openConsultation } = useApp();
  const [service, setService] = useState<ServiceItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    const cached = data?.services.find((s) => s.slug === slug);
    if (cached) {
      setService(cached);
      setLoading(false);
      return;
    }
    setLoading(true);
    fetch(`/api/services/${slug}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => setService(json))
      .finally(() => setLoading(false));
  }, [slug, data]);

  if (loading) {
    return <div className="mx-auto max-w-5xl px-6 py-24 text-center text-sm text-[var(--text-secondary)]">Loading practice details...</div>;
  }

  if (!service) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold">Practice Not Found</h1>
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

      {/* Hero Banner */}
      <div className="dark-panel mt-6 rounded-3xl border border-[var(--border-strong)] bg-gradient-to-br from-[#071226] via-[#0c1a34] to-[#131738] p-8 text-white shadow-2xl sm:p-12">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-500/20 text-cyan-300">
            <DynamicIcon name={service.iconName} className="h-6 w-6" />
          </div>
          <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 font-mono text-xs text-cyan-300">
            {service.category}
          </span>
          {service.badge && (
            <span className="rounded-full bg-violet-500/25 px-3 py-1 font-mono text-xs font-semibold text-violet-200">
              {service.badge}
            </span>
          )}
        </div>

        <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
          {service.tagline}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">{service.summary}</p>

        <div className="mt-7 flex flex-wrap items-center gap-4">
          <button
            onClick={() => openConsultation({ serviceInterest: service.title })}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-3 text-sm font-bold text-slate-950 transition hover:brightness-110"
          >
            Request {service.shortTitle} Consultation <ArrowRight className="h-4 w-4" />
          </button>
          <Link
            to="/estimator"
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:border-cyan-400"
          >
            <Sparkles className="h-4 w-4 text-cyan-300" /> Estimate Architecture & ROI
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3 border-t border-white/10 pt-6">
          {service.outcomes.map((o) => (
            <div key={o.label} className="rounded-2xl bg-white/5 px-4 py-3">
              <div className="font-display text-2xl font-bold text-cyan-300">{o.value}</div>
              <div className="text-xs text-slate-300">{o.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-8">
          <div className="card-glass rounded-3xl p-7">
            <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">Core Engineering Deliverables</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {service.deliverables.map((d) => (
                <div
                  key={d}
                  className="flex items-start gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)]/60 p-4"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                  <span className="text-sm text-[var(--text-primary)]">{d}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card-glass rounded-3xl p-7">
            <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">Technologies & Tooling</h2>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {service.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-xl border border-cyan-500/25 bg-cyan-500/10 px-3.5 py-2 font-mono text-xs font-medium text-cyan-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {service.faqs.length > 0 && (
            <div className="card-glass rounded-3xl p-7 space-y-4">
              <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">Practice FAQs</h2>
              {service.faqs.map((f) => (
                <div key={f.q} className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)]/60 p-4">
                  <h3 className="font-display text-sm font-bold text-[var(--text-primary)]">{f.q}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">{f.a}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar: All 10 Services */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="card-glass rounded-3xl p-6">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
              All 10 Practices
            </h3>
            <div className="mt-4 space-y-1.5">
              {(data?.services ?? []).map((s) => (
                <Link
                  key={s.slug}
                  to={`/services/${s.slug}`}
                  className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium transition ${
                    s.slug === service.slug
                      ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-400/40'
                      : 'text-[var(--text-secondary)] hover:bg-white/5 hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span>{s.shortTitle}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/15 to-blue-600/15 p-6">
            <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
              Ready to Scope Your Implementation?
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
              Connect with our certified {service.shortTitle} architects in Pune, Pittsfield, or Mississauga.
            </p>
            <button
              onClick={() => openConsultation({ serviceInterest: service.title })}
              className="mt-4 w-full rounded-xl bg-cyan-500 px-4 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-cyan-400"
            >
              Book Architecture Call
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
