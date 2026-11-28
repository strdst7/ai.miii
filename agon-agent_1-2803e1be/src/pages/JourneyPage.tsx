import React, { useState } from 'react';
import { LearningResource, Certificate } from '../types';
import {
  ExternalLink,
  BookOpen,
  Compass,
  Award,
  ShieldCheck,
  Plane,
  Briefcase,
  Cpu,
  Rocket,
  PlusCircle,
} from 'lucide-react';

interface JourneyPageProps {
  resources: LearningResource[];
  certificates: Certificate[];
  onOpenQuickLog: () => void;
}

export const JourneyPage: React.FC<JourneyPageProps> = ({
  resources,
  certificates,
  onOpenQuickLog,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Free Course',
    'Learning Platform',
    'Documentation & Lab',
    'Community & Hackathon',
  ];

  const filteredResources =
    selectedCategory === 'All'
      ? resources
      : resources.filter((r) => r.category === selectedCategory);

  return (
    <div className="py-14 sm:py-20">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="text-white mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-mono-code uppercase tracking-[0.18em] text-[#e0c9ff] mb-4">
            <span>BACKGROUND, STORY &amp; OPEN LEARNING ECOSYSTEM</span>
          </div>
          <h1 className="text-[clamp(36px,6vw,74px)] font-bold leading-[0.98] tracking-[-0.035em] mb-4">
            From 35,000 Feet to Systems Engineering
          </h1>
          <p className="text-base sm:text-xl text-white/85 max-w-3xl leading-relaxed font-light">
            Practitioners don&apos;t appear out of thin air. Here is the verified story of how nine
            years of aviation safety discipline evolved into self-taught software development,
            applied AI engineering, and running MI4 Inc.—plus every free course and platform used
            along the way.
          </p>
        </div>

        {/* Career Trajectory Cards (Verified from aimirah.com, GitHub @strdst7, dev.to/miii, Credly) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
          <div className="lp-glass p-6 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono-code font-bold text-[#5c44b2] uppercase">
                CHAPTER 01 · AVIATION
              </span>
              <Plane className="w-4 h-4 text-[#5c44b2]" />
            </div>
            <h3 className="text-lg font-bold text-[#1e0f32]">Qatar Airways Cabin Crew</h3>
            <div className="text-xs font-mono-code font-semibold text-[#c4007a]">
              1,500+ Flights · 85 Countries · 9 Years
            </div>
            <p className="text-xs text-[#1e0f32]/75 leading-relaxed">
              Operating at 35,000 feet teaches you fast that good systems are the ones that hold
              when everything goes wrong. Checklist discipline, redundancy, and calm under pressure
              became the foundation for how I now engineer software.
            </p>
          </div>

          <div className="lp-glass p-6 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono-code font-bold text-[#5c44b2] uppercase">
                CHAPTER 02 · OPERATIONS
              </span>
              <Briefcase className="w-4 h-4 text-[#5c44b2]" />
            </div>
            <h3 className="text-lg font-bold text-[#1e0f32]">Business &amp; Venture Leadership</h3>
            <div className="text-xs font-mono-code font-semibold text-[#c4007a]">
              UiTM Diploma · Britishpedia 2025 · Award 2023
            </div>
            <p className="text-xs text-[#1e0f32]/75 leading-relaxed">
              Swapped the cabin for operations and digital transformation. Recognised by
              Britishpedia (2025) and awarded the Inspiring Excellence Women Award (2023). Learned
              how operational chaos hurts real SMEs.
            </p>
          </div>

          <div className="lp-glass p-6 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono-code font-bold text-[#5c44b2] uppercase">
                CHAPTER 03 · SELF-LEARNING
              </span>
              <Cpu className="w-4 h-4 text-[#5c44b2]" />
            </div>
            <h3 className="text-lg font-bold text-[#1e0f32]">Hands-On Code &amp; AI Engineering</h3>
            <div className="text-xs font-mono-code font-semibold text-[#c4007a]">
              62 GitHub Repos · 7 Credly Certs · 7 RT Papers
            </div>
            <p className="text-xs text-[#1e0f32]/75 leading-relaxed">
              Taught myself Python, TypeScript, Docker, Cloud Architecture, RAG, and QLoRA by
              jumping between fundamentals and shipping real containers—winning Top 5 &amp; Bounty
              prizes at KrackedDevs Vibe-A-Thon.
            </p>
          </div>

          <div className="lp-glass p-6 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono-code font-bold text-[#c4007a] uppercase">
                CHAPTER 04 · NOW
              </span>
              <Rocket className="w-4 h-4 text-[#c4007a]" />
            </div>
            <h3 className="text-lg font-bold text-[#1e0f32]">Founder &amp; CEO — MI4 Inc.</h3>
            <div className="text-xs font-mono-code font-semibold text-[#c4007a]">
              Kuala Lumpur, MY &amp; Delaware, USA
            </div>
            <p className="text-xs text-[#1e0f32]/75 leading-relaxed">
              Designing governed multi-agent systems (AI-OS), identity-consistent RAG pipelines
              (MIVA Studio), privacy-first creative studios (Trueframe), and public-good tools
              (BantuRakyat-AI).
            </p>
          </div>
        </div>

        {/* Free Courses, Learning Platforms & Educational Resources Directory */}
        <div className="lp-glass p-6 sm:p-8 mb-12">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <div className="lp-label !mb-1">OPEN LEARNING DIRECTORY</div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1e0f32]">
                Free Courses, Platforms &amp; Primary Resources I Actually Use
              </h2>
              <p className="text-xs sm:text-sm text-[#1e0f32]/70 mt-1">
                Every resource listed here directly contributed to a verified badge or a shipped
                repository.
              </p>
            </div>

            <button
              onClick={onOpenQuickLog}
              className="lp-btn lp-btn-apply !py-2 !px-4 !text-xs"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Share / Add Resource</span>
            </button>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 mb-6">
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredResources.map((res) => (
              <div
                key={res.id}
                className="p-5 rounded-2xl bg-white/65 border border-[#1e0f32]/12 flex flex-col justify-between hover:bg-white/85 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#1e0f32] text-white font-mono-code text-[10px] font-bold">
                      {res.module_code}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-900 font-mono-code text-[10px] font-semibold">
                      {res.cost} · {res.category}
                    </span>
                  </div>
                  <h3 className="font-bold text-base text-[#1e0f32] mb-1">{res.title}</h3>
                  <div className="text-xs font-semibold text-[#5c44b2] mb-2">{res.provider}</div>
                  <p className="text-xs text-[#1e0f32]/75 leading-relaxed mb-4">
                    {res.why_chosen}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#1e0f32]/10 flex items-center justify-between text-xs">
                  <span className="font-mono-code text-[11px] text-[#1e0f32]/65">
                    {res.rating_verdict}
                  </span>
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#5c44b2] hover:text-[#c4007a]"
                  >
                    <span>Visit Platform</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Credly Verified Skills Constellation (38+ verified skills from her Credly Skills Wallet) */}
        <div className="lp-glass p-6 sm:p-8">
          <div className="lp-label !mb-1">CREDLY VERIFIED SKILLS WALLET</div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#1e0f32] mb-2">
            Evidence-Backed Technical Competencies
          </h2>
          <p className="text-xs sm:text-sm text-[#1e0f32]/70 mb-5">
            Extracted directly from Nur Amirah Mohd Kamil&apos;s public Credly Skills Wallet (
            <code className="font-mono-code">credly.com/users/nur-amirah-mohd-kamil/skills</code>):
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              'Artificial Intelligence (3 sources)',
              'AI Agents (3 sources)',
              'Retrieval Augmented Generation (RAG)',
              'Apache Airflow',
              'MongoDB & NoSQL Databases',
              'Cloud Architecture',
              'Cloud Security',
              'Kubernetes & Compute Engine',
              'Python & TypeScript',
              'Large Language Models (LLMs)',
              'Gemini & OpenAI API',
              'LangChain & Workflows',
              'Applied Machine Learning',
              'Statistical Modeling & Inference',
              'MySQL & Ad-Hoc Queries',
              'Data Cleansing & Governance',
            ].map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 rounded-full bg-white/75 border border-[#1e0f32]/12 text-xs font-medium text-[#1e0f32]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
