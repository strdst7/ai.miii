import React, { useEffect, useState, useCallback } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import {
  LearningModule,
  Certificate,
  ProjectItem,
  LearningResource,
  FieldNote,
} from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { VerificationModal } from './components/VerificationModal';
import { QuickLogModal } from './components/QuickLogModal';
import { HomePage } from './pages/HomePage';
import { RoadmapPage } from './pages/RoadmapPage';
import { JourneyPage } from './pages/JourneyPage';
import { NotesPage } from './pages/NotesPage';
import { RepositoryPage } from './pages/RepositoryPage';
import { FaqPage } from './pages/FaqPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pathname, hash]);
  return null;
}

export function App() {
  const [modules, setModules] = useState<LearningModule[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [resources, setResources] = useState<LearningResource[]>([]);
  const [fieldNotes, setFieldNotes] = useState<FieldNote[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  const [verifyModalOpen, setVerifyModalOpen] = useState<boolean>(false);
  const [quickLogOpen, setQuickLogOpen] = useState<boolean>(false);

  const fetchAllData = useCallback(async () => {
    try {
      setError('');
      const [modRes, certRes, projRes, resRes, notesRes] = await Promise.all([
        fetch('/api/modules'),
        fetch('/api/certificates'),
        fetch('/api/projects'),
        fetch('/api/resources'),
        fetch('/api/reflections'),
      ]);

      if (!modRes.ok || !certRes.ok || !projRes.ok || !resRes.ok || !notesRes.ok) {
        throw new Error('Failed to load one or more miii.ai database tables.');
      }

      const [modData, certData, projData, resData, notesData] = await Promise.all([
        modRes.json(),
        certRes.json(),
        projRes.json(),
        resRes.json(),
        notesRes.json(),
      ]);

      setModules(Array.isArray(modData) ? modData : []);
      setCertificates(Array.isArray(certData) ? certData : []);
      setProjects(Array.isArray(projData) ? projData : []);
      setResources(Array.isArray(resData) ? resData : []);
      setFieldNotes(Array.isArray(notesData) ? notesData : []);
    } catch (err: any) {
      console.error('Data fetch error:', err);
      setError(err.message || 'Could not load database records.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  const latestCert = certificates.find((c) => c.is_latest) || certificates[0];

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="miii-landing flex flex-col min-h-screen justify-between">
        <Navbar
          onOpenQuickLog={() => setQuickLogOpen(true)}
          onOpenVerifyModal={() => setVerifyModalOpen(true)}
          latestCertTitle={latestCert?.title}
        />

        {error && (
          <div className="max-w-[1120px] mx-auto px-4 sm:px-8 mt-4">
            <div className="p-4 rounded-2xl bg-rose-500/20 border border-rose-400/40 text-white text-xs flex items-center justify-between">
              <span>Database sync notice: {error}</span>
              <button
                onClick={fetchAllData}
                className="px-3 py-1 rounded-full bg-white text-[#1e0f32] font-semibold cursor-pointer"
              >
                Retry
              </button>
            </div>
          </div>
        )}

        <main className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  modules={modules}
                  certificates={certificates}
                  projects={projects}
                  resources={resources}
                  fieldNotes={fieldNotes}
                  loading={loading}
                  onOpenVerifyModal={() => setVerifyModalOpen(true)}
                  onOpenQuickLog={() => setQuickLogOpen(true)}
                  onRefresh={fetchAllData}
                />
              }
            />
            <Route
              path="/roadmap"
              element={
                <RoadmapPage
                  modules={modules}
                  onOpenQuickLog={() => setQuickLogOpen(true)}
                />
              }
            />
            <Route
              path="/journey"
              element={
                <JourneyPage
                  resources={resources}
                  certificates={certificates}
                  onOpenQuickLog={() => setQuickLogOpen(true)}
                />
              }
            />
            <Route
              path="/notes"
              element={
                <NotesPage
                  fieldNotes={fieldNotes}
                  onOpenQuickLog={() => setQuickLogOpen(true)}
                />
              }
            />
            <Route
              path="/repository"
              element={<RepositoryPage projects={projects} />}
            />
            <Route path="/faq" element={<FaqPage />} />
          </Routes>
        </main>

        <Footer onOpenVerifyModal={() => setVerifyModalOpen(true)} />

        <VerificationModal
          open={verifyModalOpen}
          onClose={() => setVerifyModalOpen(false)}
        />
        <QuickLogModal
          open={quickLogOpen}
          onClose={() => setQuickLogOpen(false)}
          onSuccess={fetchAllData}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
