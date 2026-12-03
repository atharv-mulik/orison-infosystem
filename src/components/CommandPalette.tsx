import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Briefcase, FileText, Layers, Search, Sparkles, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function CommandPalette() {
  const { data, commandOpen, setCommandOpen } = useApp();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const results = useMemo(() => {
    const q = query.toLowerCase().trim();
    const items: { group: string; title: string; subtitle: string; to: string }[] = [
      { group: 'Tools', title: 'AI & ERP Architecture ROI Estimator', subtitle: 'Generate stack, timeline & savings blueprint', to: '/estimator' },
      { group: 'Tools', title: 'Case Studies & Outcomes', subtitle: 'Filterable enterprise proof points', to: '/case-studies' },
      { group: 'Tools', title: 'CMS & Lead Portal', subtitle: 'Manage consultations, insights & applications', to: '/admin' },
    ];

    for (const s of data?.services ?? []) {
      items.push({ group: 'Services', title: s.title, subtitle: s.tagline, to: `/services/${s.slug}` });
    }
    for (const ind of data?.industries ?? []) {
      items.push({ group: 'Industries', title: ind.title, subtitle: ind.impactStat, to: `/industries/${ind.slug}` });
    }
    for (const ins of data?.insights ?? []) {
      items.push({ group: 'Insights', title: ins.title, subtitle: `${ins.category} · ${ins.readTime}`, to: `/insights/${ins.slug}` });
    }
    for (const job of data?.jobs ?? []) {
      items.push({ group: 'Careers', title: job.title, subtitle: `${job.location} · ${job.experience}`, to: '/careers' });
    }

    if (!q) return items.slice(0, 10);
    return items
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.group.toLowerCase().includes(q)
      )
      .slice(0, 12);
  }, [data, query]);

  if (!commandOpen) return null;

  const go = (to: string) => {
    setCommandOpen(false);
    setQuery('');
    navigate(to);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-sm"
      onClick={() => setCommandOpen(false)}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3.5">
          <Search className="h-4 w-4 text-cyan-400" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search services, NetSuite, Private AI, industries, insights, or jobs..."
            className="w-full bg-transparent text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)]"
          />
          <button
            onClick={() => setCommandOpen(false)}
            className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-white/10 hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-2">
          {results.length === 0 ? (
            <p className="py-8 text-center text-sm text-[var(--text-muted)]">No matching pages or services found.</p>
          ) : (
            results.map((item, idx) => (
              <button
                key={`${item.to}-${idx}`}
                onClick={() => go(item.to)}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition hover:bg-cyan-500/10"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-cyan-400">
                    {item.group === 'Tools' && <Sparkles className="h-4 w-4" />}
                    {item.group === 'Services' && <Layers className="h-4 w-4" />}
                    {item.group === 'Industries' && <Layers className="h-4 w-4 text-violet-400" />}
                    {item.group === 'Insights' && <FileText className="h-4 w-4 text-emerald-400" />}
                    {item.group === 'Careers' && <Briefcase className="h-4 w-4 text-amber-400" />}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-sm font-medium text-[var(--text-primary)]">{item.title}</span>
                      <span className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-cyan-400">
                        {item.group}
                      </span>
                    </div>
                    <p className="truncate text-xs text-[var(--text-secondary)]">{item.subtitle}</p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
