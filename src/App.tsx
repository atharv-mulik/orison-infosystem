import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CommandPalette } from './components/CommandPalette';
import { AssistantWidget } from './components/AssistantWidget';
import { ConsultationModal } from './components/ConsultationForm';
import { HomePage } from './pages/HomePage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { IndustryDetailPage } from './pages/IndustryDetailPage';
import { EstimatorPage } from './pages/EstimatorPage';
import { CaseStudiesPage } from './pages/CaseStudiesPage';
import { InsightDetailPage, InsightsPage } from './pages/InsightsPage';
import { CareersPage } from './pages/CareersPage';
import { AdminPage } from './pages/AdminPage';
import { LegalPage } from './pages/LegalPage';

function AppShell() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-base)] text-[var(--text-primary)]">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/industries/:slug" element={<IndustryDetailPage />} />
          <Route path="/estimator" element={<EstimatorPage />} />
          <Route path="/case-studies" element={<CaseStudiesPage />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/insights/:slug" element={<InsightDetailPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/legal/:type" element={<LegalPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
      <CommandPalette />
      <AssistantWidget />
      <ConsultationModal />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppShell />
      </AppProvider>
    </BrowserRouter>
  );
}
