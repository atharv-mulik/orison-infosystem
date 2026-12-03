import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ShieldCheck } from 'lucide-react';

const LEGAL_COPY: Record<string, { title: string; updated: string; sections: { heading: string; body: string }[] }> = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'December 2026',
    sections: [
      {
        heading: '1. Zero-Egress Data Commitment',
        body: 'Orison Info System Pvt. Ltd. treats client and visitor information with strict confidentiality. Consultation inquiries, career applications, and architecture estimator inputs are used solely to evaluate and deliver requested engineering services.',
      },
      {
        heading: '2. Private AI Client Workloads',
        body: 'All client-deployed Private AI models and RAG pipelines run within customer-owned VPCs or on-premise clusters. Client prompts and documents are never used to train third-party models.',
      },
      {
        heading: '3. Contact & Data Requests',
        body: 'To update or delete submitted contact information, email info@orisoninfosystem.com.',
      },
    ],
  },
  terms: {
    title: 'Terms of Service',
    updated: 'December 2026',
    sections: [
      {
        heading: '1. Advisory & Engineering Scope',
        body: 'Architecture blueprints and ROI estimates generated on this website provide directional planning guidance. Production delivery timelines, SLAs, and pricing are governed by executed Statements of Work (SOW).',
      },
      {
        heading: '2. Intellectual Property',
        body: 'All custom software, SuiteScript modules, and infrastructure templates delivered under client contracts transfer IP per agreed SOW terms.',
      },
    ],
  },
  cookies: {
    title: 'Cookie Policy',
    updated: 'December 2026',
    sections: [
      {
        heading: '1. Essential Preferences Only',
        body: 'This application stores minimal local preferences (such as your Dark/Light color theme choice) to preserve interface ergonomics without invasive cross-site tracking.',
      },
    ],
  },
};

export function LegalPage() {
  const { type = 'privacy' } = useParams();
  const doc = LEGAL_COPY[type] || LEGAL_COPY.privacy;

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-400 hover:underline">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
      </Link>
      <div className="mt-6 flex items-center gap-2 font-mono text-xs text-emerald-400">
        <ShieldCheck className="h-4 w-4" /> Updated {doc.updated}
      </div>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[var(--text-primary)]">{doc.title}</h1>
      <div className="mt-8 space-y-6">
        {doc.sections.map((s) => (
          <div key={s.heading} className="card-glass rounded-2xl p-6">
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">{s.heading}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{s.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
