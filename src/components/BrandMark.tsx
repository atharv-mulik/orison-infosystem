export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 via-blue-500 to-violet-600 p-[1.5px] shadow-lg shadow-cyan-500/20">
        <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-slate-950">
          <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="16" cy="16" r="10" stroke="url(#orisonGrad)" strokeWidth="2.4" />
            <ellipse cx="16" cy="16" rx="12" ry="5" transform="rotate(-24 16 16)" stroke="#22D3EE" strokeWidth="1.8" />
            <circle cx="16" cy="16" r="2.5" fill="#38BDF8" />
            <defs>
              <linearGradient id="orisonGrad" x1="6" y1="6" x2="26" y2="26" gradientUnits="userSpaceOnUse">
                <stop stopColor="#22D3EE" />
                <stop offset="1" stopColor="#818CF8" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="leading-none">
        <div className="font-display text-base font-bold tracking-wider text-[var(--text-primary)]">
          ORISON
        </div>
        {!compact && (
          <div className="mt-0.5 font-mono text-[9px] font-medium tracking-[0.22em] text-cyan-400">
            INFO SYSTEM PVT. LTD.
          </div>
        )}
      </div>
    </div>
  );
}
