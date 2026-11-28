import React, { useState } from 'react';
import { ProjectItem } from '../types';
import {
  ExternalLink,
  Container,
  Sparkles,
  Code2,
  CheckCircle2,
  Sliders,
} from 'lucide-react';

interface RepositoryPageProps {
  projects: ProjectItem[];
}

export const RepositoryPage: React.FC<RepositoryPageProps> = ({ projects }) => {
  const [selectedDomain, setSelectedDomain] = useState<string>('All');

  // Interactive ADSI (AI Deployment Stability Index) Sandbox — lets visitors test Mia's signature AI-OS formula right in the browser!
  const [latencyDrift, setLatencyDrift] = useState<number>(12);
  const [retrievalPrecision, setRetrievalPrecision] = useState<number>(91);
  const [hallucinationRate, setHallucinationRate] = useState<number>(3);
  const [containerHealth, setContainerHealth] = useState<number>(98);

  const adsiScore = Math.max(
    0,
    Math.min(
      100,
      Math.round(
        retrievalPrecision * 0.35 +
          containerHealth * 0.3 +
          (100 - latencyDrift) * 0.2 +
          (100 - hallucinationRate * 4) * 0.15
      )
    )
  );

  const adsiTier =
    adsiScore >= 85
      ? { label: 'TIER 1 · NOMINAL AUTONOMY', color: 'text-emerald-300 bg-emerald-500/20 border-emerald-400/40' }
      : adsiScore >= 70
      ? { label: 'TIER 2 · GUARDED SUPERVISION', color: 'text-amber-200 bg-amber-500/20 border-amber-400/40' }
      : { label: 'TIER 3 · CIRCUIT BREAKER / HUMAN FALLBACK', color: 'text-rose-200 bg-rose-500/20 border-rose-400/40' };

  const domains = [
    'All',
    ...Array.from(new Set(projects.map((p) => p.domain))),
  ];

  const filteredProjects =
    selectedDomain === 'All'
      ? projects
      : projects.filter((p) => p.domain === selectedDomain);

  const containerTable = [
    {
      repo: 'ai-os',
      module: 'F07',
      solution:
        'Two-stage Python build; runtime layer carries installed packages and source only. Restart, recreate-on-same-volume, and backup/restore verified in CI.',
    },
    {
      repo: 'Fieldwork',
      module: 'F00',
      solution:
        'Node build → nginx runtime; HEALTHCHECK probes a real /healthz location in nginx config instead of assuming one. Debian build stage for Rollup native parser.',
    },
    {
      repo: 'miva-studio',
      module: 'F03',
      solution:
        'CUDA 11.8 / cuDNN runtime for GPU inference, plus a slim preview image for hosts without a GPU.',
    },
    {
      repo: 'midnight-counter',
      module: 'F01',
      solution:
        'Compose devnet with deliberately pinned indexer, proof-server pinned above arm64 hang, and a bash /dev/tcp healthcheck so --wait means ready.',
    },
    {
      repo: 'CCAM for Malaysian SMEs',
      module: 'F05',
      solution:
        'uv-based Python build with a .dockerignore that keeps tests and helm charts out of the production image.',
    },
    {
      repo: 'ReadyTensor RAG Assistant',
      module: 'F03',
      solution:
        'Streamlit-first image sized and memory-tuned for zero-downtime Render deployment.',
    },
  ];

  return (
    <div className="py-14 sm:py-20">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-8">
        {/* Header (recreating miaws.com/repository/ "TOOLS BUILT IN MIAWS · Repository") */}
        <div className="text-white mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-mono-code uppercase tracking-[0.18em] text-[#e0c9ff] mb-4">
            <span>TOOLS, CONTAINERS &amp; SYSTEMS BUILT IN MIII.AI</span>
          </div>
          <h1 className="text-[clamp(36px,6vw,76px)] font-bold leading-[0.98] tracking-[-0.035em] mb-4">
            Repository
          </h1>
          <p className="text-base sm:text-xl text-white/85 max-w-3xl leading-relaxed font-light">
            Working tools, multi-agent governance frameworks, QLoRA adapters, and browser-native
            apps. Everything I ship leaves the notebook in a tested container image.
          </p>
        </div>

        {/* Interactive In-Browser Sandbox (mirroring miaws.com/repository/ "open in the browser, turn, cut and break") */}
        <div className="lp-glass-dark p-6 sm:p-8 text-white mb-12">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <div className="text-[11px] font-mono-code uppercase tracking-[0.2em] text-[#f4a8d8] font-semibold">
                INTERACTIVE SYSTEM SIMULATOR · MODULE F04 &amp; F07
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white mt-0.5">
                AI-OS Deployment Stability Index (ADSI) Live Sandbox
              </h2>
            </div>
            <span className={`px-3.5 py-1.5 rounded-full text-xs font-mono-code font-bold border ${adsiTier.color}`}>
              {adsiTier.label}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-white/75 max-w-3xl mb-6 leading-relaxed">
            Enterprise AI systems do not fail instantly—they degrade gradually. Based on Mia&apos;s
            Ready Tensor certified publications (<em>AI-OS Supervisory Architecture</em> &amp;{' '}
            <em>Multi-Agent Governance</em>), drag the telemetry sliders below to see how fragmented
            observability signals combine into a bounded deployment health score:
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-white/6 border border-white/15">
                <div className="flex justify-between text-xs font-mono-code mb-2">
                  <span className="text-white/80">RAG Retrieval Precision</span>
                  <span className="text-[#a8bef7] font-bold">{retrievalPrecision}%</span>
                </div>
                <input
                  type="range"
                  min={40}
                  max={100}
                  value={retrievalPrecision}
                  onChange={(e) => setRetrievalPrecision(Number(e.target.value))}
                  className="w-full accent-[#a8bef7] cursor-pointer"
                />
              </div>

              <div className="p-4 rounded-2xl bg-white/6 border border-white/15">
                <div className="flex justify-between text-xs font-mono-code mb-2">
                  <span className="text-white/80">Container / /healthz Readiness</span>
                  <span className="text-emerald-300 font-bold">{containerHealth}%</span>
                </div>
                <input
                  type="range"
                  min={50}
                  max={100}
                  value={containerHealth}
                  onChange={(e) => setContainerHealth(Number(e.target.value))}
                  className="w-full accent-emerald-400 cursor-pointer"
                />
              </div>

              <div className="p-4 rounded-2xl bg-white/6 border border-white/15">
                <div className="flex justify-between text-xs font-mono-code mb-2">
                  <span className="text-white/80">P95 Latency Drift</span>
                  <span className="text-[#f4a8d8] font-bold">{latencyDrift}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={70}
                  value={latencyDrift}
                  onChange={(e) => setLatencyDrift(Number(e.target.value))}
                  className="w-full accent-[#f4a8d8] cursor-pointer"
                />
              </div>

              <div className="p-4 rounded-2xl bg-white/6 border border-white/15">
                <div className="flex justify-between text-xs font-mono-code mb-2">
                  <span className="text-white/80">Hallucination / Schema Failure</span>
                  <span className="text-amber-300 font-bold">{hallucinationRate}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={20}
                  value={hallucinationRate}
                  onChange={(e) => setHallucinationRate(Number(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>
            </div>

            <div className="lg:col-span-4 p-5 rounded-2xl bg-white/10 border border-white/20 text-center space-y-2">
              <div className="text-[11px] font-mono-code uppercase tracking-widest text-white/65">
                COMPOSITE ADSI SCORE
              </div>
              <div className="text-5xl font-bold tracking-tight text-white font-mono-code">
                {adsiScore}
                <span className="text-xl text-white/50">/100</span>
              </div>
              <p className="text-xs text-white/75 leading-snug">
                {adsiScore >= 85
                  ? 'Multi-agent workflow operating within deterministic guardrails.'
                  : adsiScore >= 70
                  ? 'Warning: Gradual drift detected. Shadow evaluation & rate-limiting active.'
                  : 'Critical degradation: Automated rollback & human-in-the-loop required.'}
              </p>
            </div>
          </div>
        </div>

        {/* Filter Pills (mirroring miaws.com/repository/ filter bar) */}
        <div className="flex flex-wrap gap-2 mb-8">
          {domains.map((dom) => (
            <button
              key={dom}
              onClick={() => setSelectedDomain(dom)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                selectedDomain === dom
                  ? 'bg-[#1e0f32] text-white shadow-sm'
                  : 'bg-white/65 text-[#1e0f32]/80 hover:bg-white'
              }`}
            >
              {dom}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {filteredProjects.map((proj) => (
            <div key={proj.id} className="lp-glass lp-hov p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#1e0f32] text-white font-mono-code text-xs font-bold">
                      {proj.code}
                    </span>
                    <span className="text-xs font-mono-code font-bold text-[#c4007a] uppercase tracking-wider">
                      {proj.domain}
                    </span>
                  </div>
                  <span className="text-xs font-mono-code px-2.5 py-0.5 rounded-full bg-white/70 text-[#4c329c] font-semibold">
                    Module {proj.module_code} · {proj.status}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#1e0f32] mb-2">{proj.title}</h3>
                <p className="text-sm text-[#1e0f32]/80 leading-relaxed mb-4">{proj.summary}</p>

                <div className="space-y-2.5 mb-5">
                  <div className="p-3.5 rounded-xl bg-white/60 border border-[#1e0f32]/10 text-xs">
                    <div className="font-mono-code text-[10px] uppercase tracking-wider text-[#5c44b2] font-bold mb-0.5">
                      SYSTEM ARCHITECTURE &amp; PACKAGING
                    </div>
                    <p className="text-[#1e0f32]/80 leading-relaxed">{proj.architecture_notes}</p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white/45 border border-[#1e0f32]/10 text-xs">
                    <div className="font-mono-code text-[10px] uppercase tracking-wider text-[#c4007a] font-bold mb-0.5">
                      WHAT BROKE &amp; LESSON LEARNED
                    </div>
                    <p className="text-[#1e0f32]/80 leading-relaxed">{proj.lessons_learned}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#1e0f32]/12 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono-code text-[#4c329c] font-medium">
                  {proj.tech_stack}
                </span>
                <div className="flex items-center gap-3">
                  {proj.repo_url && (
                    <a
                      href={proj.repo_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1e0f32] hover:text-[#c4007a]"
                    >
                      <span>Source / Paper</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {proj.live_url && (
                    <a
                      href={proj.live_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#1e0f32] text-white text-xs font-semibold hover:bg-[#341a56]"
                    >
                      <span>Open Live →</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Containers & Packaging Discipline Table (Verified from github.com/strdst7 README) */}
        <div className="lp-glass p-6 sm:p-8">
          <div className="lp-label !mb-1">CONTAINER LIFECYCLE DISCIPLINE</div>
          <h2 className="text-2xl font-bold text-[#1e0f32] mb-2">
            Eight Dockerfiles in Public Repos · Thirteen Across All Repositories
          </h2>
          <p className="text-xs sm:text-sm text-[#1e0f32]/75 mb-6 max-w-3xl">
            Multi-stage builds by default · healthchecks that can fail a deploy · image tags pinned
            with the reason written next to them · container lifecycle tested in CI instead of
            assumed.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#1e0f32]/15 text-[11px] font-mono-code uppercase text-[#1e0f32]/60">
                  <th className="py-3 pr-4">Repository</th>
                  <th className="py-3 px-4">Module</th>
                  <th className="py-3 pl-4">The Packaging &amp; Reliability Problem It Solves</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1e0f32]/10">
                {containerTable.map((row) => (
                  <tr key={row.repo} className="hover:bg-white/40 transition-colors">
                    <td className="py-3.5 pr-4 font-mono-code font-bold text-[#1e0f32] whitespace-nowrap">
                      {row.repo}
                    </td>
                    <td className="py-3.5 px-4 font-mono-code text-[#c4007a] font-semibold">
                      {row.module}
                    </td>
                    <td className="py-3.5 pl-4 text-[#1e0f32]/80 leading-relaxed">
                      {row.solution}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
