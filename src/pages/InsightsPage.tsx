import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function InsightsPage() {
  const { data } = useApp();
  const [cat, setCat] = useState('All');
  const posts = data?.insights ?? [];
  const categories = useMemo(() => ['All', ...Array.from(new Set(posts.map((p) => p.category)))], [posts]);
  const visible = cat === 'All' ? posts : posts.filter((p) => p.category === cat);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-cyan-400">Orison Engineering Blog</span>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl">
            Insights on Private AI, NetSuite & Cloud
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                cat === c
                  ? 'bg-cyan-500 text-slate-950'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {visible.map((post) => (
          <Link
            key={post.slug}
            to={`/insights/${post.slug}`}
            className="card-glass group flex flex-col justify-between rounded-3xl p-6 transition hover:-translate-y-0.5"
          >
            <div>
              <div className="flex items-center justify-between font-mono text-xs text-cyan-400">
                <span>{post.category}</span>
                <span>{post.readTime}</span>
              </div>
              <h2 className="mt-3 font-display text-xl font-bold text-[var(--text-primary)] group-hover:text-cyan-400">
                {post.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">{post.excerpt}</p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--text-muted)]">
              <span>{post.author}</span>
              <span className="inline-flex items-center gap-1 font-semibold text-cyan-400">
                Read <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function InsightDetailPage() {
  const { slug } = useParams();
  const { data, openConsultation } = useApp();
  const post = data?.insights.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold">Article Not Found</h1>
        <Link to="/insights" className="inline-flex items-center gap-2 text-sm text-cyan-400 hover:underline">
          <ArrowLeft className="h-4 w-4" /> Back to Insights
        </Link>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link to="/insights" className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-400 hover:underline">
        <ArrowLeft className="h-3.5 w-3.5" /> All Insights
      </Link>

      <div className="mt-6 space-y-4">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-cyan-400">
          <span className="inline-flex items-center gap-1 rounded-full bg-cyan-500/15 px-3 py-1">
            <BookOpen className="h-3.5 w-3.5" /> {post.category}
          </span>
          <span>{post.readTime}</span>
          <span className="text-[var(--text-muted)]">{post.publishedDate}</span>
        </div>

        <h1 className="font-display text-3xl font-extrabold leading-tight text-[var(--text-primary)] sm:text-4xl">
          {post.title}
        </h1>

        <div className="border-b border-[var(--border-subtle)] pb-5 text-xs text-[var(--text-secondary)]">
          By <strong className="text-[var(--text-primary)]">{post.author}</strong> — {post.authorRole}
        </div>
      </div>

      <div className="mt-8 space-y-5 text-base leading-relaxed text-[var(--text-secondary)]">
        {post.content.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {post.tags.map((t) => (
          <span key={t} className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-xs text-cyan-300">
            #{t}
          </span>
        ))}
      </div>

      <div className="mt-10 rounded-3xl border border-cyan-500/30 bg-cyan-500/10 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
            Want to apply this architecture to your stack?
          </h3>
          <p className="text-xs text-[var(--text-secondary)]">Speak directly with our solution architects.</p>
        </div>
        <button
          onClick={() => openConsultation({ message: `Following up on insight: "${post.title}"` })}
          className="shrink-0 rounded-xl bg-cyan-500 px-4 py-2.5 text-xs font-bold text-slate-950 hover:bg-cyan-400"
        >
          Book Architecture Session
        </button>
      </div>
    </article>
  );
}
