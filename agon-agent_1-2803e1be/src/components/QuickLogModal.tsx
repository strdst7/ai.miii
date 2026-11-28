import React, { useState } from 'react';
import { X, PlusCircle, CheckCircle2 } from 'lucide-react';

interface QuickLogModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const QuickLogModal: React.FC<QuickLogModalProps> = ({ open, onClose, onSuccess }) => {
  const [tab, setTab] = useState<'reflection' | 'resource' | 'certificate'>('reflection');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Reflection state
  const [noteTitle, setNoteTitle] = useState('');
  const [noteCategory, setNoteCategory] = useState('What Broke & Why');
  const [whatWorked, setWhatWorked] = useState('');
  const [whatFailed, setWhatFailed] = useState('');
  const [keyLesson, setKeyLesson] = useState('');

  // Resource state
  const [resTitle, setResTitle] = useState('');
  const [resProvider, setResProvider] = useState('');
  const [resCategory, setResCategory] = useState('Free Course');
  const [resModule, setResModule] = useState('F01');
  const [resUrl, setResUrl] = useState('');
  const [resWhy, setResWhy] = useState('');

  // Certificate state
  const [certTitle, setCertTitle] = useState('');
  const [certIssuer, setCertIssuer] = useState('');
  const [certDate, setCertDate] = useState('Nov 2026');
  const [certUrl, setCertUrl] = useState('');
  const [certNotes, setCertNotes] = useState('');

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setSubmitting(true);

    try {
      if (tab === 'reflection') {
        if (!noteTitle.trim() || !keyLesson.trim()) {
          throw new Error('Please enter both a title and the key lesson learned.');
        }
        const res = await fetch('/api/reflections', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: noteTitle,
            published_date: 'Nov 2026',
            platform: 'miii.ai Field Log',
            category: noteCategory,
            what_worked: whatWorked,
            what_failed: whatFailed,
            key_lesson: keyLesson,
            external_url: 'https://dev.to/miii',
            read_time: '4 min read',
          }),
        });
        if (!res.ok) throw new Error('Failed to save reflection.');
        setNoteTitle('');
        setWhatWorked('');
        setWhatFailed('');
        setKeyLesson('');
        setSuccessMsg('Field note saved to Supabase database!');
      } else if (tab === 'resource') {
        if (!resTitle.trim() || !resProvider.trim()) {
          throw new Error('Please enter both the resource title and platform/provider.');
        }
        const res = await fetch('/api/resources', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: resTitle,
            provider: resProvider,
            category: resCategory,
            cost: 'Free',
            module_code: resModule,
            url: resUrl || 'https://github.com/strdst7',
            why_chosen: resWhy,
            rating_verdict: 'High Signal — Ship With It',
          }),
        });
        if (!res.ok) throw new Error('Failed to save learning resource.');
        setResTitle('');
        setResProvider('');
        setResUrl('');
        setResWhy('');
        setSuccessMsg('Learning resource added to miii.ai library!');
      } else if (tab === 'certificate') {
        if (!certTitle.trim() || !certIssuer.trim()) {
          throw new Error('Please enter certificate title and issuing organization.');
        }
        const res = await fetch('/api/certificates', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: certTitle,
            issuer: certIssuer,
            issued_date: certDate,
            sort_date: '2026-11-28',
            verification_status: certUrl ? 'Owner Linked Credential' : 'Flagged: Pending URL',
            missing_from_aimirah: true,
            is_latest: false,
            credential_url: certUrl,
            category: 'AI & Systems Engineering',
            notes: certNotes || 'Logged via miii.ai studio.',
          }),
        });
        if (!res.ok) throw new Error('Failed to save certificate.');
        setCertTitle('');
        setCertIssuer('');
        setCertUrl('');
        setCertNotes('');
        setSuccessMsg('Milestone logged to database!');
      }
      onSuccess();
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0b0617]/75 backdrop-blur-md">
      <div className="relative w-full max-w-xl rounded-3xl bg-[#120a24] border border-white/20 text-white p-6 sm:p-7 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white/75 hover:text-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-[11px] font-mono-code uppercase tracking-[0.2em] text-[#f4a8d8] mb-1">
          MIII.AI LIVE DATABASE LOG
        </div>
        <h2 className="text-xl font-bold text-white mb-4">
          Document Self-Learning Progress
        </h2>

        {/* Tabs */}
        <div className="flex gap-2 mb-5 p-1 rounded-2xl bg-white/5 border border-white/10">
          <button
            type="button"
            onClick={() => {
              setTab('reflection');
              setError('');
              setSuccessMsg('');
            }}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              tab === 'reflection'
                ? 'bg-white text-[#1e0f32]'
                : 'text-white/70 hover:text-white'
            }`}
          >
            Field Note / Lesson
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('resource');
              setError('');
              setSuccessMsg('');
            }}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              tab === 'resource'
                ? 'bg-white text-[#1e0f32]'
                : 'text-white/70 hover:text-white'
            }`}
          >
            Free Course / Resource
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('certificate');
              setError('');
              setSuccessMsg('');
            }}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              tab === 'certificate'
                ? 'bg-white text-[#1e0f32]'
                : 'text-white/70 hover:text-white'
            }`}
          >
            Certificate / Milestone
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-500/20 border border-rose-400/40 text-xs text-rose-200">
            {error}
          </div>
        )}
        {successMsg && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-xs text-emerald-200 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          {tab === 'reflection' && (
            <>
              <div>
                <label className="block text-white/70 mb-1 font-medium">
                  Experiment or Build Title *
                </label>
                <input
                  type="text"
                  value={noteTitle}
                  onChange={(e) => setNoteTitle(e.target.value)}
                  placeholder="e.g., Debugging QLoRA rank collapse on 1.5B tool-calling adapters"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/8 border border-white/20 text-white placeholder:text-white/35 focus:outline-none focus:border-[#f4a8d8]"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-white/70 mb-1 font-medium">Category</label>
                  <select
                    value={noteCategory}
                    onChange={(e) => setNoteCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#1c1136] border border-white/20 text-white focus:outline-none"
                  >
                    <option value="What Broke & Why">What Broke & Why</option>
                    <option value="Agentic Architecture">Agentic Architecture</option>
                    <option value="Self-Learning Decision">Self-Learning Decision</option>
                    <option value="Container & DevOps Trap">Container & DevOps Trap</option>
                  </select>
                </div>
                <div>
                  <label className="block text-white/70 mb-1 font-medium">What Worked</label>
                  <input
                    type="text"
                    value={whatWorked}
                    onChange={(e) => setWhatWorked(e.target.value)}
                    placeholder="Deterministic schema validation before LLM call"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/8 border border-white/20 text-white placeholder:text-white/35 focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-white/70 mb-1 font-medium">
                  What Didn&apos;t Work (The Honest Trap)
                </label>
                <input
                  type="text"
                  value={whatFailed}
                  onChange={(e) => setWhatFailed(e.target.value)}
                  placeholder="Assuming default healthchecks verify downstream worker readiness"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/8 border border-white/20 text-white placeholder:text-white/35 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-white/70 mb-1 font-medium">
                  Key Lesson Learned *
                </label>
                <textarea
                  rows={3}
                  value={keyLesson}
                  onChange={(e) => setKeyLesson(e.target.value)}
                  placeholder="Write down the concrete engineering principle or takeaway..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/8 border border-white/20 text-white placeholder:text-white/35 focus:outline-none"
                />
              </div>
            </>
          )}

          {tab === 'resource' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-white/70 mb-1 font-medium">Course / Resource Title *</label>
                  <input
                    type="text"
                    value={resTitle}
                    onChange={(e) => setResTitle(e.target.value)}
                    placeholder="e.g., Building Agentic RAG with LangGraph"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/8 border border-white/20 text-white placeholder:text-white/35"
                  />
                </div>
                <div>
                  <label className="block text-white/70 mb-1 font-medium">Platform / Provider *</label>
                  <input
                    type="text"
                    value={resProvider}
                    onChange={(e) => setResProvider(e.target.value)}
                    placeholder="e.g., DeepLearning.AI / Google Cloud"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/8 border border-white/20 text-white placeholder:text-white/35"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-white/70 mb-1 font-medium">Type</label>
                  <select
                    value={resCategory}
                    onChange={(e) => setResCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#1c1136] border border-white/20 text-white"
                  >
                    <option value="Free Course">Free Course</option>
                    <option value="Learning Platform">Learning Platform</option>
                    <option value="Documentation & Lab">Documentation & Lab</option>
                    <option value="Community & Hackathon">Community & Hackathon</option>
                  </select>
                </div>
                <div>
                  <label className="block text-white/70 mb-1 font-medium">Roadmap Module (F00–F09)</label>
                  <select
                    value={resModule}
                    onChange={(e) => setResModule(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#1c1136] border border-white/20 text-white"
                  >
                    {['F00', 'F01', 'F02', 'F03', 'F04', 'F05', 'F06', 'F07', 'F08', 'F09'].map(
                      (m) => (
                        <option key={m} value={m}>
                          Module {m}
                        </option>
                      )
                    )}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-white/70 mb-1 font-medium">Resource Link (URL)</label>
                <input
                  type="url"
                  value={resUrl}
                  onChange={(e) => setResUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/8 border border-white/20 text-white placeholder:text-white/35"
                />
              </div>
              <div>
                <label className="block text-white/70 mb-1 font-medium">
                  Evaluation Criteria: Why It Was Worth Learning
                </label>
                <textarea
                  rows={2}
                  value={resWhy}
                  onChange={(e) => setResWhy(e.target.value)}
                  placeholder="Directly unblocked a real production container or agent workflow..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/8 border border-white/20 text-white placeholder:text-white/35"
                />
              </div>
            </>
          )}

          {tab === 'certificate' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-white/70 mb-1 font-medium">Certificate Title *</label>
                  <input
                    type="text"
                    value={certTitle}
                    onChange={(e) => setCertTitle(e.target.value)}
                    placeholder="e.g., Agentic AI Engineer Certification"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/8 border border-white/20 text-white placeholder:text-white/35"
                  />
                </div>
                <div>
                  <label className="block text-white/70 mb-1 font-medium">Issuing Organization *</label>
                  <input
                    type="text"
                    value={certIssuer}
                    onChange={(e) => setCertIssuer(e.target.value)}
                    placeholder="e.g., Ready Tensor, Inc."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/8 border border-white/20 text-white placeholder:text-white/35"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-white/70 mb-1 font-medium">Completion Date</label>
                  <input
                    type="text"
                    value={certDate}
                    onChange={(e) => setCertDate(e.target.value)}
                    placeholder="e.g., Oct 2026"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/8 border border-white/20 text-white placeholder:text-white/35"
                  />
                </div>
                <div>
                  <label className="block text-white/70 mb-1 font-medium">Credential Verification URL</label>
                  <input
                    type="url"
                    value={certUrl}
                    onChange={(e) => setCertUrl(e.target.value)}
                    placeholder="https://www.credly.com/..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/8 border border-white/20 text-white placeholder:text-white/35"
                  />
                </div>
              </div>
              <div>
                <label className="block text-white/70 mb-1 font-medium">Verification Notes</label>
                <textarea
                  rows={2}
                  value={certNotes}
                  onChange={(e) => setCertNotes(e.target.value)}
                  placeholder="Provide credential ID or context on what project was evaluated..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/8 border border-white/20 text-white placeholder:text-white/35"
                />
              </div>
            </>
          )}

          <div className="pt-2 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full border border-white/20 text-white/75 hover:text-white cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#c4007a] hover:bg-[#d80088] text-white font-semibold shadow-lg cursor-pointer disabled:opacity-50"
            >
              <PlusCircle className="w-4 h-4" />
              <span>{submitting ? 'Saving to DB...' : 'Save to miii.ai'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
