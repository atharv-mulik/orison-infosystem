import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Bot, Send, Sparkles, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface ChatMsg {
  role: 'assistant' | 'user';
  text: string;
  links?: { label: string; to: string }[];
  suggestedService?: string;
}

const QUICK_PROMPTS = [
  'How secure is Private VPC AI?',
  'NetSuite OneWorld consolidation',
  'Where are your global offices?',
  'Salesforce + NetSuite sync',
];

export function AssistantWidget() {
  const { assistantOpen, setAssistantOpen, openConsultation } = useApp();
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      role: 'assistant',
      text: 'Welcome to Orison Solutions Advisor. Ask about Private Enterprise AI, Oracle NetSuite OneWorld, Salesforce/ServiceNow architecture, or our India/US/Canada hubs.',
      links: [{ label: 'Open AI ROI Estimator', to: '/estimator' }],
    },
  ]);
  const navigate = useNavigate();

  const sendQuery = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    setMessages((prev) => [...prev, { role: 'user', text: trimmed }]);
    setInput('');
    setLoading(true);
    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: trimmed }),
      });
      const json = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: json.reply,
          links: json.links,
          suggestedService: json.suggestedService,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: 'Unable to reach advisor service right now. You can still book a consultation directly.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {!assistantOpen && (
        <button
          onClick={() => setAssistantOpen(true)}
          className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full border border-cyan-400/40 bg-slate-950/90 px-4 py-3 text-sm font-semibold text-white shadow-2xl shadow-cyan-500/25 backdrop-blur-xl transition hover:scale-[1.03] hover:border-cyan-300"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 text-slate-950">
            <Sparkles className="h-4 w-4" />
          </span>
          <span>Ask Orison AI</span>
        </button>
      )}

      {assistantOpen && (
        <div className="fixed bottom-5 right-5 z-50 flex h-[500px] w-[370px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl shadow-black/60">
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-gradient-to-r from-cyan-500/15 via-blue-600/15 to-violet-600/15 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-400">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <div className="text-sm font-semibold text-[var(--text-primary)]">Orison Solutions Advisor</div>
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Architecture & ERP Concierge
                </div>
              </div>
            </div>
            <button
              onClick={() => setAssistantOpen(false)}
              className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-white/10 hover:text-[var(--text-primary)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
                  }`}
                >
                  {m.text}
                </div>
                {m.links && m.links.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {m.links.map((lnk) => (
                      <button
                        key={lnk.to}
                        onClick={() => {
                          setAssistantOpen(false);
                          navigate(lnk.to);
                        }}
                        className="inline-flex items-center gap-1 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 text-[11px] font-medium text-cyan-300 transition hover:bg-cyan-500/20"
                      >
                        {lnk.label} <ArrowRight className="h-3 w-3" />
                      </button>
                    ))}
                    {m.suggestedService && (
                      <button
                        onClick={() => {
                          setAssistantOpen(false);
                          openConsultation({ serviceInterest: m.suggestedService });
                        }}
                        className="inline-flex items-center gap-1 rounded-lg border border-violet-500/30 bg-violet-500/15 px-2.5 py-1 text-[11px] font-medium text-violet-300 transition hover:bg-violet-500/25"
                      >
                        Book Consultation
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}
            {loading && <div className="text-xs text-cyan-400">Analyzing Orison architecture knowledge...</div>}
          </div>

          <div className="border-t border-[var(--border-subtle)] px-3 py-2">
            <div className="no-scrollbar mb-2 flex gap-1.5 overflow-x-auto pb-1">
              {QUICK_PROMPTS.map((qp) => (
                <button
                  key={qp}
                  onClick={() => void sendQuery(qp)}
                  className="shrink-0 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-[10px] text-[var(--text-secondary)] transition hover:border-cyan-400/50 hover:text-cyan-300"
                >
                  {qp}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendQuery(input);
              }}
              className="flex items-center gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about NetSuite, AI, or hubs..."
                className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs text-[var(--text-primary)] outline-none focus:border-cyan-400"
              />
              <button
                type="submit"
                disabled={loading}
                className="flex h-8 w-8 items-center justify-center rounded-xl bg-cyan-500 text-slate-950 transition hover:bg-cyan-400 disabled:opacity-50"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
