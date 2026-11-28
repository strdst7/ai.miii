import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowDown,
  ShieldCheck,
  AlertTriangle,
  ExternalLink,
  CheckCircle2,
  Sparkles,
  Terminal,
  BookOpen,
  Compass,
  Award,
  Send,
  Layers,
  ChevronDown,
} from 'lucide-react';
import {
  LearningModule,
  Certificate,
  ProjectItem,
  LearningResource,
  FieldNote,
} from '../types';

interface HomePageProps {
  modules: LearningModule[];
  certificates: Certificate[];
  projects: ProjectItem[];
  resources: LearningResource[];
  fieldNotes: FieldNote[];
  loading: boolean;
  onOpenVerifyModal: () => void;
  onOpenQuickLog: () => void;
  onRefresh: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  modules,
  certificates,
  projects,
  resources,
  fieldNotes,
  loading,
  onOpenVerifyModal,
  onOpenQuickLog,
  onRefresh,
}) => {
  const [selectedModuleCode, setSelectedModuleCode] = useState<string>('F04');
  const [certFilter, setCertFilter] = useState<'all' | 'missing' | 'flagged'>('all');
  const [activeStepHref, setActiveStepHref] = useState<string>('#paso-1');
  const [isStickyCollapsed, setIsStickyCollapsed] = useState<boolean>(false);
  const [userExpandedBio, setUserExpandedBio] = useState<boolean>(false);

  useEffect(() => {
    const sectionIds = ['paso-1', 'datos', 'paso-2', 'paso-3', 'paso-4', 'connect'];
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsStickyCollapsed(scrollY > 720);

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 240) {
            setActiveStepHref(`#${sectionIds[i]}`);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Contact / Inquiry form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Collaborate on a Build');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);
  const [formError, setFormError] = useState('');

  const activeModule =
    modules.find((m) => m.code === selectedModuleCode) || modules[0] || null;

  const latestVerifiedCert = certificates.find((c) => c.is_latest) || certificates[0];

  const filteredCerts = certificates.filter((c) => {
    if (certFilter === 'missing') return c.missing_from_aimirah;
    if (certFilter === 'flagged') return c.verification_status.toLowerCase().includes('flagged');
    return true;
  });

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setSentSuccess(false);
    if (!name.trim() || !email.trim() || !message.trim()) {
      setFormError('Please fill in your name, email, and message.');
      return;
    }
    setSending(true);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, topic, message }),
      });
      if (!res.ok) throw new Error('Could not submit inquiry.');
      setName('');
      setEmail('');
      setMessage('');
      setSentSuccess(true);
      onRefresh();
    } catch (err: any) {
      setFormError(err.message || 'Submission failed');
    } finally {
      setSending(false);
    }
  };

  return (
    <div>
      {/* HERO SECTION — Recreating miaws.com's atmospheric dark-to-mesh hero with oversized display typography */}
      <section className="relative min-h-[88svh] flex items-end text-white overflow-hidden pt-16 pb-14 sm:pb-20">
        {/* Atmospheric architectural light / neural mesh backdrop */}
        <div
          className="absolute inset-0 pointer-events-none opacity-35"
          style={{
            background:
              'radial-gradient(circle at 78% 24%, rgba(192, 80, 160, 0.45) 0%, transparent 45%), radial-gradient(circle at 22% 60%, rgba(90, 120, 232, 0.42) 0%, transparent 52%)',
          }}
        />

        <div className="max-w-[1120px] mx-auto px-4 sm:px-8 w-full relative z-10">
          {/* Eyebrow pill (.lp-eyebrow) */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#0c0616]/60 border border-white/25 backdrop-blur-md text-[11px] sm:text-xs font-medium tracking-[0.16em] uppercase text-white/95 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#e0c9ff]" />
            <span>MIII.AI · NUR AMIRAH MOHD KAMIL (MIA) · SELF-LEARNING LAB</span>
          </div>

          {/* Oversized Hero H1 (.lp-h1) */}
          <h1 className="text-[clamp(42px,8.2vw,102px)] font-bold leading-[0.95] tracking-[-0.038em] text-white mb-4 drop-shadow-sm">
            AI with criteria.
            <span className="block text-[clamp(22px,3.2vw,42px)] font-semibold tracking-[-0.025em] text-[#e6d8ff] mt-3 leading-[1.12]">
              Built by jumping between fundamentals &amp; real code.
            </span>
          </h1>

          {/* Authentic Positioning Statement (Required exact quote integrated prominently) */}
          <blockquote className="max-w-3xl my-6 p-4 sm:p-5 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md text-[clamp(16px,1.45vw,20px)] leading-[1.48] text-white font-normal shadow-lg">
            &ldquo;I am building my own self-learning path, jumping between fundamentals,
            software development, AI engineering, and actually building things.&rdquo;
          </blockquote>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-white/80 font-mono-code mb-8">
            <span>Not a degree brochure. A living engineering log.</span>
            <span className="hidden sm:inline text-white/35">·</span>
            <span>Kuala Lumpur, MY &amp; Delaware, USA · Founder &amp; AI Systems Engineer @ MI4 Inc.</span>
          </div>

          {/* Hero CTAs (.lp-btns) + Latest Verified Cert Pill */}
          <div className="flex flex-wrap items-center gap-3.5">
            <a href="#paso-1" className="lp-btn lp-btn-ghost">
              <span>Discover the path</span>
              <ArrowDown className="w-4 h-4" />
            </a>
            <Link to="/repository" className="lp-btn lp-btn-apply">
              <span className="lp-live" />
              <span>Explore 12+ Shipped Builds</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            {latestVerifiedCert && (
              <a
                href="#datos"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-300/35 text-xs text-emerald-100 backdrop-blur-md transition-all"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-300 shrink-0" />
                <span>
                  <strong>Latest Verified Cert:</strong> {latestVerifiedCert.title} (
                  {latestVerifiedCert.issued_date})
                </span>
              </a>
            )}
          </div>
        </div>
      </section>

      {/* NUMBERED SUB-NAVIGATION BAR (.lp-steps) — Scrolls naturally with the page without overlaying content */}
      <nav
        aria-label="Page sections"
        className="relative z-10 w-full bg-white/68 backdrop-blur-xl border-y border-[#1e0f32]/10 shadow-xs"
      >
        <div className="max-w-[1120px] mx-auto px-4 sm:px-8 py-2.5 flex items-center justify-between gap-2 overflow-x-auto no-scrollbar text-xs font-medium text-[#1e0f32]/75">
          <div className="flex items-center gap-1 sm:gap-2">
            {[
              { num: '1', label: 'The Path (F00–F09)', href: '#paso-1' },
              { num: '2', label: 'Verified Receipts', href: '#datos' },
              { num: '3', label: 'Free Platforms & Sources', href: '#paso-2' },
              { num: '4', label: 'What Worked & Broke', href: '#paso-3' },
              { num: '5', label: 'How I Decide What’s Next', href: '#paso-4' },
              { num: '6', label: 'Connect & Audit', href: '#connect' },
            ].map((step) => (
              <a
                key={step.num}
                href={step.href}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full hover:bg-[#1e0f32]/8 hover:text-[#1e0f32] whitespace-nowrap transition-colors"
              >
                <span className="w-4 h-4 rounded-full bg-[#8e72d5]/20 text-[#5c44b2] font-mono-code text-[10px] font-bold inline-grid place-items-center">
                  {step.num}
                </span>
                <span>{step.label}</span>
              </a>
            ))}
          </div>
          <button
            onClick={onOpenVerifyModal}
            className="hidden lg:inline-flex items-center gap-1 text-[11px] font-mono-code text-[#5c44b2] hover:underline shrink-0 cursor-pointer"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Audit: 4 Missing Certs Found</span>
          </button>
        </div>
      </nav>

      {/* EDITORIAL INTRO BAND ("by the person behind") */}
      <section className="relative z-10 py-12 border-b border-white/15 text-white/90">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <div className="text-[11px] font-mono-code uppercase tracking-[0.2em] text-[#e0c9ff]">
              FROM 1,500 FLIGHTS IN THE AIR TO SHIPPING PRODUCTION AI SYSTEMS
            </div>
            <p className="text-base sm:text-lg leading-relaxed text-white/90 font-light">
              Nine years flying across 85 countries with Qatar Airways taught me how complex
              systems fail under pressure. Today, as Founder &amp; AI Systems Engineer at{' '}
              <strong className="font-semibold text-white">MI4 Inc.</strong>, I don&apos;t follow a
              rigid academic syllabus—I build my own self-learning trajectory from F00 to F09,
              pairing free technical courses and primary documentation with containerized,
              production-tested code.
            </p>
          </div>
          <div className="lg:col-span-4 flex sm:justify-end">
            <div className="lp-glass-dark p-4 flex items-center gap-4 w-full sm:w-auto">
              <img
                src="https://images.credly.com/images/ee493944-b891-4ad4-921f-bfdded82f01a/7cd7c385-8b48-4593-837d-9791b8effcca.jpeg"
                alt="Nur Amirah Mohd Kamil (Mia)"
                className="w-14 h-14 rounded-2xl object-cover border border-white/25 shrink-0"
              />
              <div className="text-xs space-y-0.5">
                <div className="font-bold text-white text-sm">Nur Amirah Mohd Kamil</div>
                <div className="text-[#d9c9ff] font-mono-code text-[11px]">
                  @strdst7 · @nuramirahmohdkamil
                </div>
                <div className="text-white/65 text-[11px]">
                  &ldquo;Stability is the discipline of not trusting your own output.&rdquo;
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1 · WHAT IT IS (THE SELF-LEARNING PATH F00–F09, recreating miaws.com's F00-F09 interactive module flow) */}
      <section id="paso-1" className="py-16 sm:py-24">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-8">
          <div className="lp-label lp-label-light">1 · WHAT IT IS</div>
          <h2 className="lp-h2 lp-h2-light">
            Self-directed engineering in every phase of a build.
          </h2>
          <p className="text-white/80 text-base sm:text-lg max-w-2xl mb-10 leading-relaxed">
            Not a passive playlist of tutorials. Ten self-learning modules (<strong>F00</strong> to{' '}
            <strong>F09</strong>) structured around actual engineering bottlenecks—each module
            handing its data, containers, and failure lessons to the next. Whenever a concept feels
            shaky, I jump back to fundamentals, fix the mental model, and ship a working artifact.
          </p>

          {/* Interactive F00 - F09 Flow Strip */}
          <div className="mb-3 flex items-center justify-between text-xs font-mono-code uppercase tracking-wider text-white/70">
            <span>THE SELF-LEARNING LOOP, END TO END (CLICK ANY MODULE F00–F09)</span>
            <span>{modules.length} MODULES LOGGED</span>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2.5 my-6">
              {Array.from({ length: 10 }).map((_, i) => (
                <div
                  key={i}
                  className="h-24 rounded-2xl bg-white/10 animate-pulse border border-white/15"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2.5 my-6">
              {modules.map((mod) => {
                const isSelected = activeModule?.code === mod.code;
                return (
                  <button
                    key={mod.id}
                    onClick={() => setSelectedModuleCode(mod.code)}
                    className={`group text-left p-3.5 rounded-2xl transition-all cursor-pointer border ${
                      isSelected
                        ? 'bg-white text-[#1e0f32] border-white shadow-xl scale-[1.03]'
                        : 'bg-[#120924]/65 hover:bg-[#120924]/85 text-white border-white/20'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span
                        className={`font-mono-code text-xs font-bold ${
                          isSelected ? 'text-[#c4007a]' : 'text-[#d9c9ff]'
                        }`}
                      >
                        {mod.code}
                      </span>
                      <span
                        className={`w-2 h-2 rounded-full ${
                          mod.status === 'Completed'
                            ? 'bg-emerald-400'
                            : 'bg-[#f4a8d8] animate-pulse'
                        }`}
                      />
                    </div>
                    <div
                      className={`text-[11px] font-medium leading-tight line-clamp-2 ${
                        isSelected ? 'text-[#1e0f32]' : 'text-white/80'
                      }`}
                    >
                      {mod.title.replace(/^F\d+\s*·\s*/, '')}
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* Selected Module Inspector Card */}
          {activeModule && (
            <div className="lp-glass p-6 sm:p-8 mt-6 text-[#1e0f32]">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[#1e0f32]/12">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-full bg-[#1e0f32] text-white font-mono-code text-xs font-bold">
                    {activeModule.code}
                  </span>
                  <span className="text-xs font-mono-code uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#8e72d5]/20 text-[#4c329c] font-semibold">
                    {activeModule.phase}
                  </span>
                  <span className="text-xs text-[#1e0f32]/65 font-mono-code">
                    {activeModule.duration_label}
                  </span>
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-900 border border-emerald-600/25">
                  Status: {activeModule.status}
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 space-y-3">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#1e0f32] tracking-tight">
                    {activeModule.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#1e0f32]/80 leading-relaxed">
                    {activeModule.summary}
                  </p>
                  <div className="pt-2">
                    <div className="text-[11px] font-mono-code uppercase tracking-wider text-[#1e0f32]/55 mb-1">
                      SHIPPED DELIVERABLE / PROOF OF WORK
                    </div>
                    <div className="text-sm font-semibold text-[#1e0f32] bg-white/60 px-3.5 py-2.5 rounded-xl border border-[#1e0f32]/10">
                      {activeModule.deliverable}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-3 bg-white/45 p-4 rounded-2xl border border-[#1e0f32]/10">
                  <div>
                    <div className="text-[11px] font-mono-code uppercase tracking-wider text-emerald-800 font-bold">
                      ✓ WHAT WORKED
                    </div>
                    <p className="text-xs text-[#1e0f32]/80 mt-0.5 leading-relaxed">
                      {activeModule.what_worked}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-[#1e0f32]/10">
                    <div className="text-[11px] font-mono-code uppercase tracking-wider text-rose-800 font-bold">
                      ✕ WHAT DIDN&apos;T WORK &amp; LESSON
                    </div>
                    <p className="text-xs text-[#1e0f32]/80 mt-0.5 leading-relaxed">
                      {activeModule.what_didnt}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-[#1e0f32]/10">
                    <div className="text-[11px] font-mono-code uppercase tracking-wider text-[#1e0f32]/55">
                      STACK &amp; TOOLS
                    </div>
                    <div className="text-xs font-mono-code text-[#4c329c] mt-0.5">
                      {activeModule.tools_used}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="mt-6 flex items-center justify-between flex-wrap gap-4">
            <Link to="/roadmap" className="lp-more !text-white">
              <span>Explore the complete F00–F09 self-learning curriculum</span>
              <span className="lp-arrow !border-white/40 !text-white">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 2 · THE FACTS AND THE VERIFIED RECEIPTS (recreating miaws.com's 2 · THE FACTS grid) */}
      <section id="datos" className="py-16 sm:py-24">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-8">
          <div className="lp-label">2 · VERIFIED RECEIPTS, CERTIFICATES &amp; MILESTONES</div>
          <h2 className="lp-h2">
            Every credential verified against public ledgers—nothing invented.
          </h2>
          <p className="text-[#1e0f32]/75 text-base sm:text-lg max-w-3xl mb-8 leading-relaxed">
            During our audit of <code className="font-mono-code text-sm">aimirah.com</code>,{' '}
            <code className="font-mono-code text-sm">credly.com</code>, and{' '}
            <code className="font-mono-code text-sm">readytensor.ai</code>, we discovered{' '}
            <strong>four verified 2026 credentials</strong> and a <strong>7th Ready Tensor publication</strong>{' '}
            that were missing from her existing portfolio, alongside two items explicitly flagged
            for owner verification.
          </p>

          {/* 6-Card Facts Grid (Recreating miaws.com's 5 months / 30 ECTS / €5,300 6-card glass metric grid) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
            <div className="lp-glass lp-hov p-6">
              <div className="text-xs font-mono-code uppercase tracking-wider text-[#c4007a] font-semibold mb-1">
                LATEST VERIFIED CERTIFICATE
              </div>
              <div className="text-2xl font-bold text-[#1e0f32] tracking-tight">
                Oct 16, 2026
              </div>
              <div className="text-sm font-semibold text-[#1e0f32] mt-1">
                CRUD Operations in MongoDB
              </div>
              <p className="text-xs text-[#1e0f32]/70 mt-1.5 leading-relaxed">
                Issued by <strong>MongoDB</strong> · Independently verified via Credly Badge Wallet
                (previously missing from aimirah.com).
              </p>
            </div>

            <div className="lp-glass lp-hov p-6">
              <div className="text-xs font-mono-code uppercase tracking-wider text-[#5c44b2] font-semibold mb-1">
                AI ORCHESTRATION CREDENTIAL
              </div>
              <div className="text-2xl font-bold text-[#1e0f32] tracking-tight">
                Oct 7, 2026
              </div>
              <div className="text-sm font-semibold text-[#1e0f32] mt-1">
                Astronomer Certified: AI Orchestration
              </div>
              <p className="text-xs text-[#1e0f32]/70 mt-1.5 leading-relaxed">
                Issued by <strong>Astronomer</strong> · Verified on Credly for Apache Airflow &amp;
                production AI pipeline orchestration (missing from aimirah.com).
              </p>
            </div>

            <div className="lp-glass lp-hov p-6">
              <div className="text-xs font-mono-code uppercase tracking-wider text-[#5c44b2] font-semibold mb-1">
                READY TENSOR PUBLICATIONS
              </div>
              <div className="text-2xl font-bold text-[#1e0f32] tracking-tight">
                7 Papers · 3 Certified
              </div>
              <div className="text-sm font-semibold text-[#1e0f32] mt-1">
                Mastering AI Agents Program
              </div>
              <p className="text-xs text-[#1e0f32]/70 mt-1.5 leading-relaxed">
                Silver Publisher on Ready Tensor (<code className="font-mono-code">@nuramirahmohdkamil</code>),
                including <em>TinyToolCaller QLoRA</em> (Aug 20, 2026) and <em>AI-OS</em>.
              </p>
            </div>

            <div className="lp-glass lp-hov p-6">
              <div className="text-xs font-mono-code uppercase tracking-wider text-[#5c44b2] font-semibold mb-1">
                OPEN SOURCE &amp; CONTAINERS
              </div>
              <div className="text-2xl font-bold text-[#1e0f32] tracking-tight">
                62 Repos · 1,913 Commits
              </div>
              <div className="text-sm font-semibold text-[#1e0f32] mt-1">
                13 Custom Dockerfiles in CI
              </div>
              <p className="text-xs text-[#1e0f32]/70 mt-1.5 leading-relaxed">
                Verified on GitHub (<code className="font-mono-code">@strdst7</code>). Every project
                leaves the notebook in a multi-stage container with real healthchecks.
              </p>
            </div>

            <div className="lp-glass lp-hov p-6">
              <div className="text-xs font-mono-code uppercase tracking-wider text-[#5c44b2] font-semibold mb-1">
                HACKATHONS &amp; RECOGNITION
              </div>
              <div className="text-2xl font-bold text-[#1e0f32] tracking-tight">
                Top 5 &amp; Bounty Winner
              </div>
              <div className="text-sm font-semibold text-[#1e0f32] mt-1">
                KrackedDevs Vibe-A-Thon · Britishpedia 2025
              </div>
              <p className="text-xs text-[#1e0f32]/70 mt-1.5 leading-relaxed">
                Built CCAM for Malaysian SMEs (Top 5) and recognised in Britishpedia 2025 &amp;
                Inspiring Excellence Women Award 2023.
              </p>
            </div>

            <div className="lp-glass lp-hov p-6 border-amber-500/40">
              <div className="text-xs font-mono-code uppercase tracking-wider text-amber-800 font-semibold mb-1 flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>TRANSPARENCY &amp; AUDIT FLAGS</span>
              </div>
              <div className="text-2xl font-bold text-[#1e0f32] tracking-tight">
                7 Verified · 2 Flagged
              </div>
              <div className="text-sm font-semibold text-[#1e0f32] mt-1">
                Zero Invented Credentials
              </div>
              <p className="text-xs text-[#1e0f32]/70 mt-1.5 leading-relaxed">
                Oracle Agentic AI badge (marked &ldquo;Unverified&rdquo; on Credly) &amp; LinkedIn
                Agentic AI Engineer snippet are explicitly flagged with context.
              </p>
            </div>
          </div>

          {/* Filterable Certificates Ledger */}
          <div className="lp-glass p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-[#1e0f32]">
                  Complete Verified Certification &amp; Credential Ledger
                </h3>
                <p className="text-xs text-[#1e0f32]/65">
                  Sorted chronologically by completion date · Direct verification links included
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'all', label: `All Credentials (${certificates.length})` },
                  {
                    id: 'missing',
                    label: `Missing from aimirah.com (${
                      certificates.filter((c) => c.missing_from_aimirah).length
                    })`,
                  },
                  {
                    id: 'flagged',
                    label: `Flagged / Needs Attention (${
                      certificates.filter((c) =>
                        c.verification_status.toLowerCase().includes('flagged')
                      ).length
                    })`,
                  },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setCertFilter(tab.id as any)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                      certFilter === tab.id
                        ? 'bg-[#1e0f32] text-white'
                        : 'bg-white/60 text-[#1e0f32]/75 hover:bg-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredCerts.map((cert) => {
                const isFlagged = cert.verification_status.toLowerCase().includes('flagged');
                return (
                  <div
                    key={cert.id}
                    className={`p-4 sm:p-5 rounded-2xl border transition-all flex gap-4 items-start ${
                      cert.is_latest
                        ? 'bg-white/85 border-[#c4007a]/45 shadow-md'
                        : isFlagged
                        ? 'bg-amber-50/70 border-amber-500/40'
                        : 'bg-white/60 border-[#1e0f32]/12'
                    }`}
                  >
                    {cert.badge_image_url ? (
                      <img
                        src={cert.badge_image_url}
                        alt={cert.title}
                        className="w-14 h-14 object-contain rounded-xl bg-white p-1 border border-[#1e0f32]/10 shrink-0"
                      />
                    ) : (
                      <div className="w-14 h-14 rounded-xl bg-[#1e0f32]/10 flex items-center justify-center shrink-0">
                        <Award className="w-6 h-6 text-[#5c44b2]" />
                      </div>
                    )}

                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {cert.is_latest && (
                          <span className="text-[10px] font-mono-code font-bold uppercase px-2 py-0.5 rounded-full bg-[#c4007a] text-white">
                            LATEST VERIFIED
                          </span>
                        )}
                        {cert.missing_from_aimirah && (
                          <span className="text-[10px] font-mono-code font-semibold uppercase px-2 py-0.5 rounded-full bg-[#8e72d5]/20 text-[#4c329c]">
                            MISSING ON AIMIRAH.COM
                          </span>
                        )}
                        <span
                          className={`text-[10px] font-mono-code font-semibold px-2 py-0.5 rounded-full ${
                            isFlagged
                              ? 'bg-amber-500/20 text-amber-900'
                              : 'bg-emerald-500/15 text-emerald-900'
                          }`}
                        >
                          {cert.verification_status}
                        </span>
                      </div>

                      <h4 className="font-bold text-sm sm:text-base text-[#1e0f32] leading-snug">
                        {cert.title}
                      </h4>

                      <div className="text-xs font-medium text-[#1e0f32]/75">
                        Issued by <strong>{cert.issuer}</strong> ·{' '}
                        <span className="font-mono-code">{cert.issued_date}</span>
                      </div>

                      <p className="text-xs text-[#1e0f32]/70 leading-relaxed pt-1">
                        {cert.notes}
                      </p>

                      {cert.credential_url && (
                        <div className="pt-1.5">
                          <a
                            href={cert.credential_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#5c44b2] hover:text-[#c4007a]"
                          >
                            <span>Verify on Public Ledger</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 · WHERE I LEARN (Recreating miaws.com's 3 · WHO TEACHES Pause-on-Hover Marquee Carousel) */}
      <section id="paso-2" className="py-16 sm:py-24 overflow-hidden">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-8 mb-8">
          <div className="lp-label">3 · FREE COURSES, LEARNING PLATFORMS &amp; ECOSYSTEM</div>
          <h2 className="lp-h2">
            No single bootcamp. A curated constellation of open platforms.
          </h2>
          <p className="text-[#1e0f32]/75 text-base sm:text-lg max-w-2xl leading-relaxed">
            Instead of paying for locked-in bootcamps, I stitch together free courses, official
            engineering documentation, skill labs, and peer-reviewed community benchmarks.
          </p>
        </div>

        {/* Pause-on-hover horizontal carousel (exact miaws.com interaction pattern) */}
        <div className="miii-marquee-wrap w-full overflow-hidden py-4">
          <div className="miii-marquee-track px-4">
            {[...resources, ...resources].map((res, idx) => (
              <div
                key={`${res.id}-${idx}`}
                className="lp-glass lp-hov w-[310px] sm:w-[350px] p-5 shrink-0 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="text-[10px] font-mono-code font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#1e0f32] text-white">
                      {res.module_code}
                    </span>
                    <span className="text-[11px] font-mono-code font-semibold text-emerald-900 bg-emerald-500/15 px-2.5 py-0.5 rounded-full">
                      {res.cost} · {res.category}
                    </span>
                  </div>
                  <h3 className="font-bold text-base text-[#1e0f32] leading-snug mb-1">
                    {res.title}
                  </h3>
                  <div className="text-xs font-semibold text-[#5c44b2] mb-2.5">
                    {res.provider}
                  </div>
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
                    <span>Open</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-[1120px] mx-auto px-4 sm:px-8 mt-3 flex items-center justify-between flex-wrap gap-4">
          <div className="text-[11px] font-mono-code uppercase tracking-[0.2em] text-[#1e0f32]/50">
            THE CAROUSEL STOPS WHEN YOU HOVER
          </div>
          <Link to="/journey" className="lp-more">
            <span>See all free courses, platforms &amp; background story</span>
            <span className="lp-arrow">→</span>
          </Link>
        </div>
      </section>

      {/* SECTION 4 · WHAT WORKED, WHAT DIDN'T & SHIPPED BUILDS (Recreating miaws.com's 4 · PROGRAM HIGHLIGHTS) */}
      <section id="paso-3" className="py-16 sm:py-24">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-8">
          <div className="lp-label">4 · PROJECTS, EXPERIMENTS &amp; LESSONS LEARNED</div>
          <h2 className="lp-h2">
            What makes this path different: I write up the traps, not just the highlight reel.
          </h2>
          <p className="text-[#1e0f32]/75 text-base sm:text-lg max-w-3xl mb-10 leading-relaxed">
            Every concept I study turns into a containerized system or a live experiment—and when a
            distroless image still hides a shell, or an Alpine Vite build breaks over an optional
            Rollup dependency, I document the exact failure mode.
          </p>

          {/* 6 Highlights / Shipped Systems Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
            {projects.slice(0, 6).map((proj) => (
              <div key={proj.id} className="lp-glass lp-hov p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-mono-code font-bold text-[#c4007a] uppercase tracking-wider">
                      {proj.code} · {proj.domain}
                    </span>
                    <span className="text-[11px] font-mono-code px-2 py-0.5 rounded-full bg-[#1e0f32]/10 text-[#1e0f32] font-semibold">
                      {proj.module_code}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#1e0f32] mb-2">{proj.title}</h3>
                  <p className="text-xs sm:text-sm text-[#1e0f32]/75 leading-relaxed mb-4">
                    {proj.summary}
                  </p>

                  <div className="p-3 rounded-xl bg-white/55 border border-[#1e0f32]/10 text-xs space-y-1.5 mb-4">
                    <div className="font-mono-code text-[10px] uppercase tracking-wider text-[#5c44b2] font-bold">
                      ARCHITECTURAL LESSON &amp; WHAT BROKE
                    </div>
                    <p className="text-[#1e0f32]/80 leading-snug">{proj.lessons_learned}</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#1e0f32]/10 flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono-code text-[11px] text-[#1e0f32]/65 truncate">
                    {proj.tech_stack}
                  </span>
                  <a
                    href={proj.live_url || proj.repo_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#5c44b2] hover:text-[#c4007a] shrink-0"
                  >
                    <span>Inspect</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <Link to="/repository" className="lp-more">
              <span>Explore all {projects.length} projects &amp; Docker packaging reports</span>
              <span className="lp-arrow">→</span>
            </Link>
            <Link to="/notes" className="lp-more">
              <span>Read the honest failure logs ({fieldNotes.length} field notes)</span>
              <span className="lp-arrow">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 5 · HOW IT WORKS (HOW I EVALUATE & DECIDE WHAT TO LEARN NEXT + MODULE CAROUSEL) */}
      <section id="paso-4" className="py-16 sm:py-24 overflow-hidden">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-8 mb-10">
          <div className="lp-label">5 · HOW I EVALUATE &amp; DECIDE WHAT TO LEARN NEXT</div>
          <h2 className="lp-h2">
            Four filters before any tool, paper, or course enters my queue.
          </h2>
          <p className="text-[#1e0f32]/75 text-base sm:text-lg max-w-3xl mb-8 leading-relaxed">
            In AI engineering, the hype cycle moves daily. To avoid tutorial purgatory and shiny-tool
            fatigue, I score every prospective topic against four practical engineering gates:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                gate: 'GATE 01 · BOTTLENECK FIRST',
                title: 'Does it unblock a real build right now?',
                desc: 'I learned Astronomer/Airflow and MongoDB CRUD in Oct 2026 because multi-agent telemetry pipelines needed scheduled orchestration and document persistence.',
              },
              {
                gate: 'GATE 02 · FUNDAMENTAL DEPTH',
                title: 'Is it a durable primitive or a wrapper?',
                desc: 'Linux processes, multi-stage Dockerfiles, SQL/NoSQL indexing, and 4-bit QLoRA math outlast any single prompt framework.',
              },
              {
                gate: 'GATE 03 · FAILURE OBSERVABILITY',
                title: 'Can I measure when it degrades?',
                desc: 'If a model or agent cannot be evaluated with deterministic checks, health probes, or a stability score (ADSI), I study the evaluation layer first.',
              },
              {
                gate: 'GATE 04 · SHIP IN 14 DAYS',
                title: 'Will it leave the notebook as a container?',
                desc: 'Every learning sprint must end in a deployed tool, an open repository, or a peer-reviewed technical publication on Ready Tensor or dev.to.',
              },
            ].map((item) => (
              <div key={item.gate} className="lp-glass p-5 space-y-2">
                <div className="text-[11px] font-mono-code font-bold text-[#c4007a] uppercase tracking-wider">
                  {item.gate}
                </div>
                <h3 className="font-bold text-base text-[#1e0f32] leading-snug">{item.title}</h3>
                <p className="text-xs text-[#1e0f32]/75 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Module Sprint Carousel (recreating miaws.com's F00-F09 HOVER TO PAUSE sprint cards) */}
        <div className="miii-marquee-wrap w-full overflow-hidden py-3">
          <div className="miii-marquee-track px-4">
            {[...modules, ...modules].map((mod, idx) => (
              <Link
                to="/roadmap"
                key={`${mod.id}-marquee-${idx}`}
                className="lp-glass lp-hov w-[270px] p-5 shrink-0 block"
              >
                <div className="flex items-center justify-between text-xs font-mono-code mb-2">
                  <span className="font-bold text-[#c4007a]">{mod.code}</span>
                  <span className="text-[#1e0f32]/60">{mod.duration_label}</span>
                </div>
                <div className="font-bold text-sm text-[#1e0f32] mb-1.5">{mod.title}</div>
                <p className="text-xs text-[#1e0f32]/70 line-clamp-2 mb-3">{mod.summary}</p>
                <div className="text-[11px] font-mono-code text-[#5c44b2] truncate">
                  → {mod.deliverable}
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="max-w-[1120px] mx-auto px-4 sm:px-8 mt-3 flex items-center justify-between flex-wrap gap-4">
          <div className="text-[11px] font-mono-code uppercase tracking-[0.2em] text-[#1e0f32]/50">
            HOVER TO PAUSE · CLICK ANY SPRINT CARD FOR FULL SYLLABUS
          </div>
          <Link to="/faq" className="lp-more">
            <span>Read the full evaluation rubric &amp; FAQ</span>
            <span className="lp-arrow">→</span>
          </Link>
        </div>
      </section>

      {/* SECTION 6 · CONNECT, SHARE A RESOURCE OR COLLABORATE (Recreating miaws.com's 6 · APPLY 4-step section) */}
      <section id="connect" className="py-16 sm:py-24">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-8">
          <div className="lp-label">6 · OPEN A CHANNEL · RECOMMEND A RESOURCE OR COLLABORATE</div>
          <h2 className="lp-h2">Four ways to connect. The first takes two minutes.</h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
            {/* Left 4-Step Flow (mirroring miaws.com's 1 · A · B · 2 · 3 · 4 steps) */}
            <div className="lg:col-span-6 space-y-4">
              {[
                {
                  step: '1',
                  title: 'Send a note or resource recommendation',
                  desc: 'On miii.ai. Two minutes. Recommend a free course, compare notes on agent governance, or propose a systems build.',
                },
                {
                  step: 'A',
                  title: 'Compare field notes on dev.to or Ready Tensor',
                  desc: 'Read the full container post-mortems, QLoRA experiments, and ADSI stability papers.',
                },
                {
                  step: 'B',
                  title: 'Inspect the containers on GitHub (@strdst7)',
                  desc: 'Clone the repositories, run the multi-stage Docker builds, and test the /healthz endpoints.',
                },
                {
                  step: '2',
                  title: 'Build something dependable together',
                  desc: 'Open to applied AI engineering collaborations, reliability audits, and public-good technology.',
                },
              ].map((item) => (
                <div key={item.step} className="lp-glass p-5 flex items-start gap-4">
                  <span className="w-8 h-8 rounded-full bg-[#1e0f32] text-white font-mono-code text-xs font-bold inline-grid place-items-center shrink-0">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-bold text-sm sm:text-base text-[#1e0f32]">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-[#1e0f32]/75 mt-0.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Interactive Database-Backed Contact / Resource Submission Card */}
            <div className="lg:col-span-6">
              <div className="lp-glass p-6 sm:p-8">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-[11px] font-mono-code uppercase tracking-wider text-[#c4007a] font-bold">
                      DIRECT CHANNEL → SUPABASE LOG
                    </div>
                    <h3 className="text-xl font-bold text-[#1e0f32]">
                      Say Hello or Share a Learning Resource
                    </h3>
                  </div>
                  <span className="lp-live" />
                </div>

                {formError && (
                  <div className="mb-4 p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-xs text-rose-900 font-medium">
                    {formError}
                  </div>
                )}

                {sentSuccess && (
                  <div className="mb-4 p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-600/30 text-xs text-emerald-950 flex items-center gap-2 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>
                      Message logged to miii.ai database! Mia reviews all incoming notes and resource
                      recommendations.
                    </span>
                  </div>
                )}

                <form onSubmit={handleInquirySubmit} className="space-y-4 text-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-[#1e0f32]/80 mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Rivera"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/75 border border-[#1e0f32]/15 text-[#1e0f32] placeholder:text-[#1e0f32]/40 focus:outline-none focus:border-[#c4007a]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1e0f32]/80 mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@example.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/75 border border-[#1e0f32]/15 text-[#1e0f32] placeholder:text-[#1e0f32]/40 focus:outline-none focus:border-[#c4007a]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1e0f32]/80 mb-1">
                      What is this regarding?
                    </label>
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/75 border border-[#1e0f32]/15 text-[#1e0f32] focus:outline-none focus:border-[#c4007a]"
                    >
                      <option value="Collaborate on a Build">Collaborate on an AI / Software Build</option>
                      <option value="Recommend a Free Resource">
                        Recommend a Free Course or Learning Platform
                      </option>
                      <option value="Verify / Update Credential">
                        Credential / Verification Update
                      </option>
                      <option value="Speaking / General Hello">Speaking or General Hello</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1e0f32]/80 mb-1">
                      Message or Resource Link *
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share what you're building, a course worth checking out, or a systems problem..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/75 border border-[#1e0f32]/15 text-[#1e0f32] placeholder:text-[#1e0f32]/40 focus:outline-none focus:border-[#c4007a]"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <span className="text-xs text-[#1e0f32]/65">
                      Or email directly:{' '}
                      <strong className="text-[#1e0f32]">miii@aimirah.com</strong>
                    </span>
                    <button
                      type="submit"
                      disabled={sending}
                      className="lp-btn lp-btn-apply !py-2.5 !px-6 disabled:opacity-50"
                    >
                      <Send className="w-4 h-4" />
                      <span>{sending ? 'Sending...' : 'Send to miii.ai →'}</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
