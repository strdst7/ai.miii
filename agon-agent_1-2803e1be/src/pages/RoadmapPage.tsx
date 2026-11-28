import React, { useState } from 'react';
import { LearningModule } from '../types';
import {
  CheckCircle2,
  AlertCircle,
  Terminal,
  Layers,
  PlusCircle,
  Sparkles,
} from 'lucide-react';

interface RoadmapPageProps {
  modules: LearningModule[];
  onOpenQuickLog: () => void;
}

export const RoadmapPage: React.FC<RoadmapPageProps> = ({ modules, onOpenQuickLog }) => {
  const [selectedPhase, setSelectedPhase] = useState<string>('All');

  const phases = ['All', 'Fundamentals', 'Software Development', 'AI Engineering', 'Building & Shipping'];

  const filteredModules =
    selectedPhase === 'All'
      ? modules
      : modules.filter((m) => m.phase.toLowerCase() === selectedPhase.toLowerCase());

  return (
    <div className="py-14 sm:py-20">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-8">
        {/* Header (recreating miaws.com/foundations/ header) */}
        <div className="text-white mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-mono-code uppercase tracking-[0.18em] text-[#e0c9ff] mb-4">
            <span>MIII.AI SELF-LEARNING CURRICULUM · F00 TO F09</span>
          </div>
          <h1 className="text-[clamp(36px,6vw,76px)] font-bold leading-[0.98] tracking-[-0.035em] mb-4">
            Foundations &amp; Applied Systems
          </h1>
          <p className="text-base sm:text-xl text-white/85 max-w-3xl leading-relaxed font-light">
            &ldquo;I am building my own self-learning path, jumping between fundamentals, software
            development, AI engineering, and actually building things.&rdquo;
          </p>
          <p className="text-sm text-white/70 max-w-2xl mt-3 leading-relaxed">
            Unlike linear university programs where theory is separated from deployment by years,
            this ten-module loop (<strong className="text-white">F00–F09</strong>) is non-linear by
            design: every module pairs foundational computer science with a containerized build and
            an honest post-mortem of what broke.
          </p>
        </div>

        {/* Visual Timeline Matrix (recreating miaws.com/foundations/ 10 MODULES timeline) */}
        <div className="lp-glass p-6 sm:p-8 mb-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <div className="text-xs font-mono-code uppercase tracking-wider text-[#5c44b2] font-bold">
                PROGRAM 01 · SELF-DIRECTED ARCHITECTURE
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#1e0f32]">
                10 Linked Learning Modules (F00 → F09)
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {phases.map((phase) => (
                <button
                  key={phase}
                  onClick={() => setSelectedPhase(phase)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    selectedPhase === phase
                      ? 'bg-[#1e0f32] text-white'
                      : 'bg-white/60 text-[#1e0f32]/75 hover:bg-white'
                  }`}
                >
                  {phase}
                </button>
              ))}
            </div>
          </div>

          {/* Compact 10-Module Visual Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2 mb-6">
            {modules.map((m) => (
              <a
                key={m.code}
                href={`#module-${m.code}`}
                className="p-3 rounded-xl bg-white/65 hover:bg-white border border-[#1e0f32]/12 transition-all flex flex-col justify-between"
              >
                <div className="font-mono-code text-xs font-bold text-[#c4007a]">{m.code}</div>
                <div className="text-[11px] font-semibold text-[#1e0f32] leading-tight mt-1 line-clamp-2">
                  {m.title.replace(/^F\d+\s*·\s*/, '')}
                </div>
              </a>
            ))}
          </div>

          <div className="text-xs text-[#1e0f32]/70 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#1e0f32]/10">
            <span>
              Each module requires: <strong>1 Core Fundamental</strong> +{' '}
              <strong>1 Free/Verified Course or Primary Doc</strong> +{' '}
              <strong>1 Shipped Container/Repo</strong>.
            </span>
            <button
              onClick={onOpenQuickLog}
              className="inline-flex items-center gap-1 font-semibold text-[#c4007a] hover:underline cursor-pointer"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Log New Learning Milestone</span>
            </button>
          </div>
        </div>

        {/* Detailed Module Cards */}
        <div className="space-y-5">
          {filteredModules.map((mod) => (
            <div
              key={mod.id}
              id={`module-${mod.code}`}
              className="lp-glass p-6 sm:p-8 scroll-mt-28"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[#1e0f32]/10">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-3.5 py-1 rounded-full bg-[#1e0f32] text-white font-mono-code text-xs font-bold">
                    {mod.code}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#8e72d5]/20 text-[#4c329c] font-mono-code text-xs font-semibold">
                    {mod.phase}
                  </span>
                  <span className="text-xs font-mono-code text-[#1e0f32]/65">
                    {mod.duration_label}
                  </span>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-950 font-mono-code text-xs font-semibold">
                  {mod.status}
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-6 space-y-3">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#1e0f32]">{mod.title}</h3>
                  <p className="text-sm sm:text-base text-[#1e0f32]/80 leading-relaxed">
                    {mod.summary}
                  </p>
                  <div className="p-3.5 rounded-xl bg-white/60 border border-[#1e0f32]/10">
                    <div className="text-[10px] font-mono-code uppercase tracking-wider text-[#5c44b2] font-bold mb-1">
                      DELIVERABLE &amp; SHIPPED ARTIFACT
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-[#1e0f32]">
                      {mod.deliverable}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-600/20 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-mono-code font-bold text-emerald-900 uppercase">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                      <span>What Worked</span>
                    </div>
                    <p className="text-xs text-[#1e0f32]/80 leading-relaxed">{mod.what_worked}</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-600/20 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-mono-code font-bold text-rose-900 uppercase">
                      <AlertCircle className="w-4 h-4 text-rose-700 shrink-0" />
                      <span>What Didn&apos;t &amp; Fix</span>
                    </div>
                    <p className="text-xs text-[#1e0f32]/80 leading-relaxed">{mod.what_didnt}</p>
                  </div>

                  <div className="sm:col-span-2 p-3.5 rounded-xl bg-white/50 border border-[#1e0f32]/10 flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono-code uppercase text-[11px] text-[#1e0f32]/60 font-semibold">
                      Tools &amp; Primitives:
                    </span>
                    <span className="font-mono-code text-[#4c329c] font-medium text-right">
                      {mod.tools_used}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
