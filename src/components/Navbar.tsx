import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  Command,
  Globe,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BrandMark } from './BrandMark';
import { DynamicIcon } from './IconMap';

export function Navbar() {
  const { data, theme, toggleTheme, setCommandOpen, openConsultation } = useApp();
  const [openMenu, setOpenMenu] = useState<'services' | 'industries' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const services = data?.services ?? [];
  const industries = data?.industries ?? [];

  const handleAnchor = (hash: string) => {
    setOpenMenu(null);
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/${hash}`);
      setTimeout(() => {
        const el = document.querySelector(hash);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.querySelector(hash);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-glass)] backdrop-blur-xl">
      {/* Top Utility Bar */}
      <div className="top-utility-bar hidden border-b border-[var(--border-subtle)] bg-slate-950/60 text-xs text-slate-300 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5">
          <div className="flex items-center gap-5">
            <button
              onClick={() => handleAnchor('#global')}
              className="flex items-center gap-1.5 whitespace-nowrap transition hover:text-cyan-400"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Pune, India</span>
            </button>
            <span className="opacity-40">|</span>
            <button
              onClick={() => handleAnchor('#global')}
              className="whitespace-nowrap transition hover:text-cyan-400"
            >
              Pittsfield, USA
            </button>
            <span className="opacity-40">|</span>
            <button
              onClick={() => handleAnchor('#global')}
              className="whitespace-nowrap transition hover:text-cyan-400"
            >
              Mississauga, Canada
            </button>
            <span className="ml-2 inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
              <Globe className="h-3 w-3" /> 24/7 Follow-the-Sun SLA
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="mailto:info@orisoninfosystem.com"
              className="flex items-center gap-1.5 whitespace-nowrap transition hover:text-cyan-400"
            >
              <Mail className="h-3.5 w-3.5 text-cyan-400" />
              info@orisoninfosystem.com
            </a>
            <a
              href="https://in.linkedin.com/company/orison-infosystem"
              target="_blank"
              rel="noreferrer"
              aria-label="Orison LinkedIn"
              className="rounded-md p-1 transition hover:bg-slate-800/40 hover:text-cyan-400"
            >
              <Linkedin className="h-3.5 w-3.5" />
            </a>
            <Link
              to="/admin"
              className="whitespace-nowrap rounded-md border border-[var(--border-subtle)] px-2 py-0.5 font-mono text-[10px] transition hover:border-cyan-500/50 hover:text-cyan-400"
            >
              CMS Portal
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" onClick={() => setOpenMenu(null)}>
          <BrandMark />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          <button
            onClick={() => handleAnchor('#about')}
            className="rounded-lg px-3 py-2 text-sm font-medium text-[var(--text-secondary)] transition hover:bg-white/5 hover:text-[var(--text-primary)]"
          >
            About
          </button>

          {/* Services Mega Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('services')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              onClick={() => setOpenMenu(openMenu === 'services' ? null : 'services')}
              className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-[var(--text-secondary)] transition hover:bg-white/5 hover:text-[var(--text-primary)]"
            >
              Services <ChevronDown className="h-4 w-4 opacity-70" />
            </button>

            {openMenu === 'services' && (
              <div className="absolute left-0 top-full pt-2 w-[680px]">
                <div className="card-glass rounded-2xl p-5 shadow-2xl shadow-black/50">
                  <div className="mb-3 flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
                    <span className="font-mono text-xs uppercase tracking-wider text-cyan-400">
                      10 Enterprise Practices
                    </span>
                    <button
                      onClick={() => handleAnchor('#services')}
                      className="flex items-center gap-1 text-xs font-medium text-cyan-400 hover:underline"
                    >
                      View full matrix <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {services.map((svc) => (
                      <Link
                        key={svc.slug}
                        to={`/services/${svc.slug}`}
                        onClick={() => setOpenMenu(null)}
                        className="group flex items-start gap-3 rounded-xl p-2.5 transition hover:bg-cyan-500/10"
                      >
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-slate-900/70 text-cyan-400 group-hover:border-cyan-400/50">
                          <DynamicIcon name={svc.iconName} className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="truncate text-sm font-semibold text-[var(--text-primary)] group-hover:text-cyan-400">
                              {svc.shortTitle}
                            </span>
                            {svc.badge && (
                              <span
                                className={`rounded-full px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase ${
                                  svc.badge === 'Flagship'
                                    ? 'bg-cyan-500/20 text-cyan-300'
                                    : 'bg-violet-500/20 text-violet-300'
                                }`}
                              >
                                {svc.badge}
                              </span>
                            )}
                          </div>
                          <p className="line-clamp-1 text-xs text-[var(--text-secondary)]">
                            {svc.tagline}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Industries Mega Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('industries')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              onClick={() => setOpenMenu(openMenu === 'industries' ? null : 'industries')}
              className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-[var(--text-secondary)] transition hover:bg-white/5 hover:text-[var(--text-primary)]"
            >
              Industries <ChevronDown className="h-4 w-4 opacity-70" />
            </button>

            {openMenu === 'industries' && (
              <div className="absolute left-0 top-full pt-2 w-[620px]">
                <div className="card-glass rounded-2xl p-5 shadow-2xl shadow-black/50">
                  <div className="mb-3 flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
                    <span className="font-mono text-xs uppercase tracking-wider text-cyan-400">
                      10 Regulated & High-Growth Verticals
                    </span>
                    <button
                      onClick={() => handleAnchor('#industries')}
                      className="flex items-center gap-1 text-xs font-medium text-cyan-400 hover:underline"
                    >
                      All industries <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {industries.map((ind) => (
                      <Link
                        key={ind.slug}
                        to={`/industries/${ind.slug}`}
                        onClick={() => setOpenMenu(null)}
                        className="group flex items-center gap-2.5 rounded-xl p-2 transition hover:bg-cyan-500/10"
                      >
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-slate-900/60 text-cyan-400">
                          <DynamicIcon name={ind.iconName} className="h-3.5 w-3.5" />
                        </div>
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium text-[var(--text-primary)] group-hover:text-cyan-400">
                            {ind.title}
                          </div>
                          <div className="truncate font-mono text-[10px] text-[var(--text-muted)]">
                            {ind.impactStat}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            to="/estimator"
            className="flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium text-cyan-400 transition hover:bg-cyan-500/10"
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0" /> AI ROI Estimator
          </Link>

          <Link
            to="/case-studies"
            className="whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium text-[var(--text-secondary)] transition hover:bg-white/5 hover:text-[var(--text-primary)]"
          >
            Case Studies
          </Link>

          <Link
            to="/insights"
            className="whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium text-[var(--text-secondary)] transition hover:bg-white/5 hover:text-[var(--text-primary)]"
          >
            Insights
          </Link>

          <Link
            to="/careers"
            className="whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium text-[var(--text-secondary)] transition hover:bg-white/5 hover:text-[var(--text-primary)]"
          >
            Careers
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setCommandOpen(true)}
            title="Quick Search (Ctrl+K)"
            className="hidden items-center gap-2 whitespace-nowrap rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs text-[var(--text-secondary)] transition hover:border-cyan-500/50 hover:text-[var(--text-primary)] sm:flex"
          >
            <Command className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
            <span>Search</span>
            <kbd className="kbd-chip whitespace-nowrap rounded bg-slate-800/80 px-1.5 py-0.5 font-mono text-[10px] text-slate-300">
              Ctrl K
            </kbd>
          </button>

          <button
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition hover:border-cyan-500/50 hover:text-cyan-400"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            onClick={() => openConsultation({})}
            className="hidden whitespace-nowrap rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:brightness-110 sm:inline-flex"
          >
            Free Consultation
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-2">
            <button
              onClick={() => handleAnchor('#about')}
              className="rounded-lg px-3 py-2 text-left text-sm font-medium hover:bg-white/5"
            >
              About Orison
            </button>
            <button
              onClick={() => handleAnchor('#services')}
              className="rounded-lg px-3 py-2 text-left text-sm font-medium hover:bg-white/5"
            >
              Services (10)
            </button>
            <button
              onClick={() => handleAnchor('#industries')}
              className="rounded-lg px-3 py-2 text-left text-sm font-medium hover:bg-white/5"
            >
              Industries (10)
            </button>
            <Link
              to="/estimator"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-cyan-400 hover:bg-cyan-500/10"
            >
              AI & ERP ROI Estimator
            </Link>
            <Link
              to="/case-studies"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-white/5"
            >
              Case Studies
            </Link>
            <Link
              to="/insights"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-white/5"
            >
              Insights
            </Link>
            <Link
              to="/careers"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-white/5"
            >
              Careers
            </Link>
            <Link
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-400 hover:bg-white/5"
            >
              CMS & Lead Portal
            </Link>
            <button
              onClick={() => {
                setMobileOpen(false);
                openConsultation({});
              }}
              className="mt-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2.5 text-sm font-semibold text-white"
            >
              Free Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
