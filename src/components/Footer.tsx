import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Linkedin, Mail, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BrandMark } from './BrandMark';

export function Footer() {
  const { data } = useApp();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<{ type: 'idle' | 'loading' | 'success' | 'error'; msg: string }>({
    type: 'idle',
    msg: '',
  });

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus({ type: 'loading', msg: '' });
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Subscription failed');
      setStatus({ type: 'success', msg: json.message });
      if (!json.alreadySubscribed) setEmail('');
    } catch (err) {
      setStatus({ type: 'error', msg: err instanceof Error ? err.message : 'Unable to subscribe' });
    }
  };

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <BrandMark />
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              AI-first enterprise technology consultancy engineering Private Enterprise AI, Oracle NetSuite ERP,
              Salesforce, ServiceNow, and resilient multi-cloud systems across India, USA, and Canada since 2015.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="mailto:info@orisoninfosystem.com"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 text-xs text-[var(--text-secondary)] transition hover:border-cyan-500/50 hover:text-cyan-400"
              >
                <Mail className="h-3.5 w-3.5 text-cyan-400" />
                info@orisoninfosystem.com
              </a>
              <a
                href="https://in.linkedin.com/company/orison-infosystem"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 text-xs text-[var(--text-secondary)] transition hover:border-cyan-500/50 hover:text-cyan-400"
              >
                <Linkedin className="h-3.5 w-3.5 text-cyan-400" />
                LinkedIn
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
              Flagship & Core Services
            </h4>
            <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
              {(data?.services ?? []).slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} className="transition hover:text-cyan-400">
                    {s.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Platforms Column */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
              Explore
            </h4>
            <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
              <li>
                <Link to="/estimator" className="transition hover:text-cyan-400">
                  AI & ERP Estimator
                </Link>
              </li>
              <li>
                <Link to="/case-studies" className="transition hover:text-cyan-400">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link to="/insights" className="transition hover:text-cyan-400">
                  Engineering Insights
                </Link>
              </li>
              <li>
                <Link to="/careers" className="transition hover:text-cyan-400">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/admin" className="transition hover:text-cyan-400">
                  CMS & Lead Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter & Hubs */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
              Architecture Briefings
            </h4>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              Monthly notes on Private VPC LLMs, Oracle NetSuite OneWorld patterns, and enterprise cloud governance.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
              <div className="flex overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] focus-within:border-cyan-400">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter work email"
                  className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)]"
                />
                <button
                  type="submit"
                  disabled={status.type === 'loading'}
                  className="shrink-0 bg-cyan-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:opacity-60"
                >
                  {status.type === 'loading' ? '...' : 'Subscribe'}
                </button>
              </div>
              {status.type === 'success' && (
                <p className="flex items-center gap-1.5 text-xs text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" /> {status.msg}
                </p>
              )}
              {status.type === 'error' && <p className="text-xs text-rose-400">{status.msg}</p>}
            </form>

            <div className="space-y-1.5 pt-2 text-xs text-[var(--text-muted)]">
              <div className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                <span>Pune (HQ) · Pittsfield, MA · Mississauga, ON</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Orison Info System Pvt. Ltd. Established 2015. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/legal/privacy" className="transition hover:text-cyan-400">
              Privacy Policy
            </Link>
            <Link to="/legal/terms" className="transition hover:text-cyan-400">
              Terms of Service
            </Link>
            <Link to="/legal/cookies" className="transition hover:text-cyan-400">
              Cookie Policy
            </Link>
            <Link to="/estimator" className="inline-flex items-center gap-1 text-cyan-400 hover:underline">
              Launch Blueprint <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
