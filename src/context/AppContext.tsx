import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { BootstrapData, ConsultationDraft } from '../types';

interface AppContextValue {
  data: BootstrapData | null;
  loading: boolean;
  error: string | null;
  refreshData: () => Promise<void>;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  commandOpen: boolean;
  setCommandOpen: React.Dispatch<React.SetStateAction<boolean>>;
  assistantOpen: boolean;
  setAssistantOpen: React.Dispatch<React.SetStateAction<boolean>>;
  consultModalOpen: boolean;
  setConsultModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  consultDraft: ConsultationDraft;
  openConsultation: (draft?: ConsultationDraft) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<BootstrapData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('orison-theme');
    return saved === 'light' ? 'light' : 'dark';
  });
  const [commandOpen, setCommandOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [consultModalOpen, setConsultModalOpen] = useState(false);
  const [consultDraft, setConsultDraft] = useState<ConsultationDraft>({});

  const refreshData = useCallback(async () => {
    try {
      const res = await fetch('/api/bootstrap');
      if (!res.ok) throw new Error(`API error (${res.status})`);
      const json = (await res.json()) as BootstrapData;
      setData(json);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load site data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshData();
  }, [refreshData]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
      root.classList.remove('dark');
    } else {
      root.classList.add('dark');
      root.classList.remove('light');
    }
    localStorage.setItem('orison-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setCommandOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const openConsultation = useCallback((draft: ConsultationDraft = {}) => {
    setConsultDraft(draft);
    setConsultModalOpen(true);
  }, []);

  return (
    <AppContext.Provider
      value={{
        data,
        loading,
        error,
        refreshData,
        theme,
        toggleTheme,
        commandOpen,
        setCommandOpen,
        assistantOpen,
        setAssistantOpen,
        consultModalOpen,
        setConsultModalOpen,
        consultDraft,
        openConsultation,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
