import React, { useState } from 'react';
import { FieldNote } from '../types';
import {
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  PlusCircle,
  BookOpen,
  Terminal,
} from 'lucide-react';

interface NotesPageProps {
  fieldNotes: FieldNote[];
  onOpenQuickLog: () => void;
}

export const NotesPage: React.FC<NotesPageProps> = ({ fieldNotes, onOpenQuickLog }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'What Broke & Why',
    'Agentic Architecture',
    'Self-Learning Decision',
    'Career Transition',
  ];

  const filteredNotes =
    selectedCategory === 'All'
      ? fieldNotes
      : fieldNotes.filter((n) => n.category === selectedCategory);

  return (
    <div className="py-14 sm:py-20">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-8">
        {/* Header (recreating miaws.com/investigations/ editorial journal) */}
        <div className="text-white mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-mono-code uppercase tracking-[0.18em] text-[#e0c9ff] mb-4">
            <span>INVESTIGATIONS &amp; FIELD NOTES · DEV.TO/MIII &amp; READY TENSOR</span>
          </div>
          <h1 className="text-[clamp(36px,6vw,74px)] font-bold leading-[0.98] tracking-[-0.035em] mb-4">
            What Worked, What Broke &amp; Why
          </h1>
          <p className="text-base sm:text-xl text-white/85 max-w-3xl leading-relaxed font-light">
            &ldquo;I write up the traps, not the highlight reel — container failures included.&rdquo;
            A transparent engineering journal covering real debugging sessions, multi-agent
            governance papers, and honest reflections from building on my own path.
          </p>
        </div>

        {/* Filter Bar + Log Button */}
        <div className="lp-glass p-5 sm:p-6 mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#1e0f32] text-white'
                    : 'bg-white/60 text-[#1e0f32]/75 hover:bg-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <button
            onClick={onOpenQuickLog}
            className="lp-btn lp-btn-apply !py-2 !px-4 !text-xs"
          >
            <PlusCircle className="w-4 h-4" />
            <span>+ Write Field Note</span>
          </button>
        </div>

        {/* Editorial Issue Stream (mirroring miaws.com/investigations/) */}
        <div className="space-y-5">
          {filteredNotes.map((note) => (
            <article key={note.id} className="lp-glass lp-hov p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#1e0f32]/10 text-xs font-mono-code">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#1e0f32] text-white font-bold">
                    {note.published_date}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#8e72d5]/20 text-[#4c329c] font-semibold">
                    {note.platform}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/70 text-[#1e0f32] font-medium">
                    {note.category}
                  </span>
                </div>
                <span className="text-[#1e0f32]/60">{note.read_time}</span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-[#1e0f32] mb-4 leading-snug">
                {note.title}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
                <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-600/20">
                  <div className="text-[11px] font-mono-code font-bold text-emerald-900 uppercase mb-1 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                    <span>What Worked</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#1e0f32]/85 leading-relaxed">
                    {note.what_worked}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-600/20">
                  <div className="text-[11px] font-mono-code font-bold text-rose-900 uppercase mb-1 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-rose-700" />
                    <span>What Didn&apos;t Work (The Trap)</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#1e0f32]/85 leading-relaxed">
                    {note.what_failed}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white/65 border border-[#1e0f32]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-[10px] font-mono-code uppercase tracking-wider text-[#5c44b2] font-bold">
                    TAKEAWAY / ENGINEERING PRINCIPLE
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-[#1e0f32] mt-0.5">
                    {note.key_lesson}
                  </p>
                </div>

                {note.external_url && (
                  <a
                    href={note.external_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1e0f32] text-white text-xs font-semibold hover:bg-[#311852] shrink-0"
                  >
                    <span>Read Original Publication</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
