import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Cpu, Layers, Shield, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface EstimateResult {
  blueprintTitle: string;
  estimatedWeeks: number;
  pilotWeeks: number;
  annualHoursSaved: number;
  projectedAnnualSavingsUsd: number;
  headlineGain: string;
  recommendedStack: string[];
  topologyLayers: { layer: string; detail: string }[];
  recommendedHub: string;
}

const COMPLIANCE_OPTIONS = ['SOC2', 'HIPAA', 'GDPR', 'PCI-DSS', 'ISO 27001'];

export function EstimatorPage() {
  const { openConsultation } = useApp();
  const [primaryPlatform, setPrimaryPlatform] = useState('netsuite-ai');
  const [deploymentMode, setDeploymentMode] = useState('private-vpc');
  const [teamScale, setTeamScale] = useState('mid-market');
  const [subsidiaries, setSubsidiaries] = useState(4);
  const [compliance, setCompliance] = useState<string[]>(['SOC2', 'GDPR']);
  const [result, setResult] = useState<EstimateResult | null>(null);
  const [loading, setLoading] = useState(false);

  const toggleCompliance = (item: string) => {
    setCompliance((prev) => (prev.includes(item) ? prev.filter((c) => c !== item) : [...prev, item]));
  };

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetch('/api/estimator', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ primaryPlatform, deploymentMode, teamScale, compliance, subsidiaries }),
    })
      .then((r) => r.json())
      .then((json) => {
        if (active) setResult(json);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [primaryPlatform, deploymentMode, teamScale, compliance, subsidiaries]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="mb-10 max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-xs text-cyan-300">
          <Sparkles className="h-3.5 w-3.5" /> INTERACTIVE ARCHITECTURE & ROI ENGINE
        </span>
        <h1 className="mt-3 font-display text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl">
          Enterprise AI & ERP Blueprint Estimator
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          Configure your target platform, VPC isolation model, entity footprint, and compliance controls to generate a
          live reference architecture, rollout timeline, and projected operational savings.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Controls */}
        <div className="card-glass rounded-3xl p-6 space-y-6 lg:col-span-5">
          <div>
            <label className="font-mono text-xs uppercase tracking-wider text-cyan-400">1. Primary Architecture</label>
            <div className="mt-2.5 grid gap-2">
              {[
                { id: 'netsuite-ai', label: 'Oracle NetSuite + Private AI Core' },
                { id: 'private-ai', label: 'Private VPC AI & Agentic RAG' },
                { id: 'salesforce-netsuite', label: 'Salesforce CPQ + NetSuite O2C' },
                { id: 'servicenow-cloud', label: 'ServiceNow AIOps + Multi-Cloud' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setPrimaryPlatform(opt.id)}
                  className={`rounded-xl border px-4 py-3 text-left text-xs font-semibold transition ${
                    primaryPlatform === opt.id
                      ? 'border-cyan-400 bg-cyan-500/15 text-[var(--text-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-base)]/60 text-[var(--text-secondary)] hover:border-cyan-500/40'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="font-mono text-xs uppercase tracking-wider text-cyan-400">2. Infrastructure Perimeter</label>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              {[
                { id: 'private-vpc', label: 'Private Cloud VPC' },
                { id: 'on-prem', label: 'Air-Gapped On-Prem' },
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => setDeploymentMode(m.id)}
                  className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                    deploymentMode === m.id
                      ? 'border-cyan-400 bg-cyan-500/15 text-[var(--text-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-base)]/60 text-[var(--text-secondary)]'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="font-mono text-xs uppercase tracking-wider text-cyan-400">3. Organization Scale</label>
            <div className="mt-2.5 grid grid-cols-3 gap-2">
              {[
                { id: 'growth', label: 'Growth' },
                { id: 'mid-market', label: 'Mid-Market' },
                { id: 'enterprise', label: 'Enterprise' },
              ].map((s) => (
                <button
                  key={s.id}
                  onClick={() => setTeamScale(s.id)}
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                    teamScale === s.id
                      ? 'border-cyan-400 bg-cyan-500/15 text-[var(--text-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-base)]/60 text-[var(--text-secondary)]'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label className="font-mono text-xs uppercase tracking-wider text-cyan-400">
                4. Subsidiaries / Entities
              </label>
              <span className="font-mono text-sm font-bold text-cyan-300">{subsidiaries}</span>
            </div>
            <input
              type="range"
              min={1}
              max={25}
              value={subsidiaries}
              onChange={(e) => setSubsidiaries(Number(e.target.value))}
              className="mt-2 w-full accent-cyan-400"
            />
          </div>

          <div>
            <label className="font-mono text-xs uppercase tracking-wider text-cyan-400">5. Regulatory Frameworks</label>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {COMPLIANCE_OPTIONS.map((c) => {
                const active = compliance.includes(c);
                return (
                  <button
                    key={c}
                    onClick={() => toggleCompliance(c)}
                    className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                      active
                        ? 'border-emerald-400/60 bg-emerald-500/15 text-emerald-300'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-base)]/60 text-[var(--text-muted)]'
                    }`}
                  >
                    {c}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Live Output Blueprint */}
        <div className="lg:col-span-7 space-y-6">
          {result && (
            <div className="dark-panel rounded-3xl border border-[var(--border-strong)] bg-gradient-to-br from-[#071226] via-[#0c1a34] to-[#131738] p-7 text-white shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-cyan-300">
                  Generated Reference Blueprint {loading ? '· Updating...' : ''}
                </span>
                <span className="rounded-full bg-emerald-500/20 px-3 py-1 font-mono text-xs font-semibold text-emerald-300">
                  {result.headlineGain}
                </span>
              </div>

              <h2 className="mt-3 font-display text-2xl font-bold">{result.blueprintTitle}</h2>

              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div className="rounded-2xl bg-white/5 p-4">
                  <div className="font-display text-2xl font-extrabold text-cyan-300">{result.pilotWeeks} wks</div>
                  <div className="text-[11px] text-slate-300">Initial Live Pilot</div>
                </div>
                <div className="rounded-2xl bg-white/5 p-4">
                  <div className="font-display text-2xl font-extrabold text-blue-300">{result.estimatedWeeks} wks</div>
                  <div className="text-[11px] text-slate-300">Full Production Rollout</div>
                </div>
                <div className="rounded-2xl bg-white/5 p-4">
                  <div className="font-display text-2xl font-extrabold text-emerald-300">
                    {result.annualHoursSaved.toLocaleString()}
                  </div>
                  <div className="text-[11px] text-slate-300">Est. Hours Saved / Yr</div>
                </div>
                <div className="rounded-2xl bg-white/5 p-4">
                  <div className="font-display text-2xl font-extrabold text-violet-300">
                    ${Math.round(result.projectedAnnualSavingsUsd / 1000)}k
                  </div>
                  <div className="text-[11px] text-slate-300">Projected Annual Impact</div>
                </div>
              </div>

              <div className="mt-6 space-y-2.5">
                <div className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  4-Layer Target Topology
                </div>
                {result.topologyLayers.map((t) => (
                  <div key={t.layer} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold text-cyan-300">
                      <Layers className="h-3.5 w-3.5" /> {t.layer}
                    </div>
                    <div className="mt-1 text-xs leading-relaxed text-slate-200">{t.detail}</div>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <div className="font-mono text-xs uppercase tracking-wider text-slate-400">Recommended Stack</div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {result.recommendedStack.map((st) => (
                    <span
                      key={st}
                      className="inline-flex items-center gap-1 rounded-lg border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-1 font-mono text-xs text-cyan-200"
                    >
                      <Cpu className="h-3 w-3" /> {st}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <Shield className="h-4 w-4 text-emerald-400" /> Recommended Pod: {result.recommendedHub}
                </div>
                <button
                  onClick={() =>
                    openConsultation({
                      serviceInterest:
                        primaryPlatform === 'private-ai'
                          ? 'Private Enterprise AI Solutions'
                          : 'Oracle NetSuite ERP Engineering',
                      message: `Blueprint Estimate: ${result.blueprintTitle} | Mode: ${deploymentMode} | Entities: ${subsidiaries} | Compliance: ${compliance.join(', ')} | Est. Rollout: ${result.estimatedWeeks} weeks.`,
                      estimatorPayload: {
                        primaryPlatform,
                        deploymentMode,
                        teamScale,
                        subsidiaries,
                        compliance,
                        estimatedWeeks: result.estimatedWeeks,
                      },
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-cyan-300"
                >
                  <CheckCircle2 className="h-4 w-4" /> Send Blueprint to Consultation <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
