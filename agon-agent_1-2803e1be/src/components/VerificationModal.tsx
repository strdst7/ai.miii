import React from 'react';
import {
  X,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Layers,
  Award,
  Sparkles,
} from 'lucide-react';

interface VerificationModalProps {
  open: boolean;
  onClose: () => void;
}

export const VerificationModal: React.FC<VerificationModalProps> = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0b0617]/75 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#120a24] border border-white/20 text-white p-6 sm:p-8 shadow-2xl">
        <button
          onClick={onClose}
          className="sticky top-2 float-right p-2 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-xs font-mono-code uppercase tracking-[0.2em] text-[#d9c9ff] mb-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>INDEPENDENT VERIFICATION & REBRANDING DOSSIER</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-3">
          What Changed (miaws.com → miii.ai) & Public Verification Audit
        </h2>
        <p className="text-sm text-white/75 leading-relaxed mb-6">
          This staging implementation rebrands <code className="text-[#f4a8d8]">miaws.com</code> into{' '}
          <code className="text-[#a8bef7]">miii.ai</code> without overwriting any live production
          domains. Every credential, publication, and project below was cross-checked across Credly,
          Ready Tensor, GitHub (<code className="text-white/90">@strdst7</code>),{' '}
          <code className="text-white/90">dev.to/miii</code>, and <code className="text-white/90">aimirah.com</code>.
        </p>

        {/* Section 1: Verified Certificates Missing from aimirah.com */}
        <div className="space-y-4 mb-8">
          <h3 className="text-sm font-mono-code uppercase tracking-wider text-emerald-300 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>1. Independently Verified Credentials (Including Missing from aimirah.com)</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-400/30 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-mono-code text-[11px] px-2 py-0.5 rounded bg-emerald-400/20 text-emerald-200 font-semibold">
                  LATEST VERIFIED · MISSING ON AIMIRAH.COM
                </span>
                <span className="text-white/60 font-mono-code">Oct 16, 2026</span>
              </div>
              <div className="font-bold text-sm text-white">CRUD Operations in MongoDB</div>
              <div className="text-white/75">
                Issued by <strong>MongoDB</strong> · Verified on Credly Badge Wallet. Not yet listed
                on aimirah.com.
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-400/30 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-mono-code text-[11px] px-2 py-0.5 rounded bg-emerald-400/20 text-emerald-200 font-semibold">
                  OCT 2026 VERIFIED · MISSING ON AIMIRAH.COM
                </span>
                <span className="text-white/60 font-mono-code">Oct 7, 2026</span>
              </div>
              <div className="font-bold text-sm text-white">
                Astronomer Certified for AI Orchestration Fundamentals
              </div>
              <div className="text-white/75">
                Issued by <strong>Astronomer</strong> (Apache Airflow / AI pipelines) · Verified on
                Credly. Missing on aimirah.com.
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/15 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-mono-code text-[11px] text-emerald-300">
                  VERIFIED · MISSING ON AIMIRAH.COM
                </span>
                <span className="text-white/60 font-mono-code">Sep 10, 2026</span>
              </div>
              <div className="font-bold text-sm text-white">
                Build a Secure Google Cloud Network Skill Badge
              </div>
              <div className="text-white/75">
                Issued by <strong>Google Cloud</strong> · Verified on Credly.
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/15 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-mono-code text-[11px] text-emerald-300">
                  VERIFIED · READY TENSOR MODULES
                </span>
                <span className="text-white/60 font-mono-code">Jan – Aug 2026</span>
              </div>
              <div className="font-bold text-sm text-white">
                Ready Tensor &ldquo;Mastering AI Agents&rdquo; Certified Publications (3 Certified, 7 Total)
              </div>
              <div className="text-white/75">
                Verified on <code className="text-white">app.readytensor.ai/users/nuramirahmohdkamil</code>{' '}
                (updated from 6 to 7 papers, adding <em>TinyToolCaller QLoRA</em> on Aug 20, 2026).
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Explicitly Flagged / Unverified Items */}
        <div className="space-y-4 mb-8">
          <h3 className="text-sm font-mono-code uppercase tracking-wider text-amber-300 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            <span>2. Explicitly Flagged Items Requiring Owner Verification</span>
          </h3>

          <div className="space-y-3 text-xs">
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-400/30 space-y-1">
              <div className="font-bold text-amber-200 text-sm">
                Flag 01 · Ready Tensor &ldquo;Agentic AI Engineer&rdquo; Standalone Certificate Details
              </div>
              <p className="text-white/80 leading-relaxed">
                A public LinkedIn snippet (Aug 1, 2025) states: <em>&ldquo;Recently, I earned my certification as an Agentic AI Engineer through Ready Tensor, Inc.&rdquo;</em> On Ready Tensor (<code className="text-amber-200">@nuramirahmohdkamil</code>; note that an older handle <code className="text-amber-200">@miagarage</code> now returns 404), we independently verified 3 publications carrying the official <strong>CERTIFIED</strong> badge under the <strong>Multi-Agent System</strong> module in the <strong>Mastering AI Agents</strong> program (Jan 22, Mar 5, and Mar 28, 2026). However, because LinkedIn blocks unauthenticated access and Ready Tensor’s `/certifications` portal requires login, the standalone <em>Agentic AI Engineer</em> certificate ID and exact issue date must be supplied by the owner rather than assumed.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-400/30 space-y-1">
              <div className="font-bold text-amber-200 text-sm">
                Flag 02 · Oracle &ldquo;Agentic AI Certified Foundations Associate&rdquo; (Credly &ldquo;Other&rdquo; Tab)
              </div>
              <p className="text-white/80 leading-relaxed">
                Listed under the <strong>Other (1)</strong> tab on Nur Amirah’s Credly profile with expiration <strong>Oct 28, 2028</strong> (implying an Oct 28, 2026 issue date), but Credly explicitly marks this badge as <strong>&ldquo;Unverified&rdquo;</strong> (self-uploaded external credential). The owner should link the direct Oracle CertView verification URL to mark it fully verified.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-400/30 space-y-1">
              <div className="font-bold text-amber-200 text-sm">
                Flag 03 · LinkedIn Employment Dates, Doctorate Institution & Ministry of Digital L6 ID
              </div>
              <p className="text-white/80 leading-relaxed">
                Direct LinkedIn scraping is blocked by LinkedIn’s auth wall. While MI4 Inc. (Founder & CEO / AI Systems Engineer), 9 years at Qatar Airways (1,500+ flights, 85 countries), UiTM Diploma, Britishpedia 2025 recognition, and Inspiring Excellence Women Award 2023 are corroborated on <code className="text-amber-200">aimirah.com</code> and GitHub, exact employment month-by-month dates and the specific university for her &ldquo;Doctorate in progress&rdquo; are flagged for owner confirmation.
              </p>
            </div>
          </div>
        </div>

        {/* Section 3: Architectural & Design Transformation */}
        <div className="space-y-3 mb-6">
          <h3 className="text-sm font-mono-code uppercase tracking-wider text-[#d9c9ff] flex items-center gap-2">
            <Layers className="w-4 h-4" />
            <span>3. Design & Structural Mapping (miaws.com → miii.ai)</span>
          </h3>
          <div className="p-4 rounded-2xl bg-white/5 border border-white/15 text-xs text-white/80 space-y-2 leading-relaxed">
            <p>
              <strong>Visual Identity Preserved from miaws.com:</strong> Animated 45s multi-stop radial mesh gradient (<code className="text-[#f4a8d8]">brandMeshFlow</code>: <code className="text-white">#a8bef7</code>, <code className="text-white">#f4a8d8</code>, <code className="text-white">#f7b8e2</code>, <code className="text-white">#b8d8fd</code>, <code className="text-white">#c4b4ee</code>), dark-to-pastel top hero ramp (<code className="text-white">#0b0617</code> dissolving into iridescent lavender), frosted glass cards (<code className="text-white">.lp-glass</code>), sticky dual navigation, numbered section eyebrows (<code className="text-white">1 · WHAT IT IS</code> to <code className="text-white">6 · CONNECT</code>), <code className="text-white">F00–F09</code> module flow, and pause-on-hover horizontal marquees.
            </p>
            <p>
              <strong>Storytelling & Positioning Transformed:</strong> Replaced the UPM €5,300 / 30 ECTS architecture course with Nur Amirah’s authentic self-learning narrative: <em>&ldquo;I am building my own self-learning path, jumping between fundamentals, software development, AI engineering, and actually building things.&rdquo;</em>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/15">
          <div className="flex flex-wrap gap-3 text-xs">
            <a
              href="https://www.credly.com/users/nur-amirah-mohd-kamil/badges"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#a8bef7] hover:underline"
            >
              <span>Inspect Credly Wallet</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://app.readytensor.ai/users/nuramirahmohdkamil"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#f4a8d8] hover:underline"
            >
              <span>Inspect Ready Tensor</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://github.com/strdst7"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-emerald-300 hover:underline"
            >
              <span>Inspect GitHub (@strdst7)</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-full bg-white text-[#1e0f32] text-xs font-bold hover:bg-white/90 cursor-pointer"
          >
            Close Audit Report
          </button>
        </div>
      </div>
    </div>
  );
};
