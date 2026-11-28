import React, { useState } from 'react';
import {
  ChevronDown,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';

export const FaqPage: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqSections = [
    {
      category: 'Positioning & Self-Learning Philosophy',
      items: [
        {
          q: 'What is miii.ai and how does it differ from a traditional university AI portfolio?',
          a: 'miii.ai is the personal engineering notebook and systems repository of Nur Amirah Binti Mohd Kamil (Mia). Instead of presenting a static academic syllabus, it documents a live self-learning path: "I am building my own self-learning path, jumping between fundamentals, software development, AI engineering, and actually building things."',
        },
        {
          q: 'How do you decide what to learn next without getting lost in AI hype?',
          a: 'Every topic must pass four gates before entering my study queue: (1) Bottleneck First — does it solve an immediate problem in a system I am building? (2) Fundamental Depth — is it a durable primitive (Linux, containers, data structures, SQL/NoSQL, QLoRA math) rather than a transient wrapper? (3) Failure Observability — will it help me measure or prevent silent degradation in production? (4) 14-Day Ship Rule — can I turn it into a working container, repo, or technical paper within two weeks?',
        },
        {
          q: 'Why jump back and forth between fundamentals and AI engineering?',
          a: 'Because most production AI failures are actually systems and software engineering failures in disguise: broken Docker healthchecks, missing libc dependencies in Alpine builds, unindexed database queries, or unhandled tool-calling JSON schemas. Jumping back to fundamentals whenever a build breaks is the fastest way to make AI dependable.',
        },
      ],
    },
    {
      category: 'Independent Credential Verification & Audit',
      items: [
        {
          q: 'What is Nur Amirah’s latest independently verified certificate?',
          a: 'Her latest verified certificate on Credly is "CRUD Operations in MongoDB", issued by MongoDB on October 16, 2026, preceded nine days earlier by "Astronomer Certified for AI Orchestration Fundamentals", issued by Astronomer on October 7, 2026. Neither of these October 2026 credentials was listed on aimirah.com prior to this audit.',
        },
        {
          q: 'What did the audit find regarding the Ready Tensor "Agentic AI Engineer" certification?',
          a: 'A public LinkedIn search snippet from August 1, 2025 mentions: "Recently, I earned my certification as an Agentic AI Engineer through Ready Tensor, Inc." Because LinkedIn blocks unauthenticated profile scraping and Ready Tensor’s /certifications portal requires login, we did not invent a certificate ID. Instead, we independently verified on her public Ready Tensor profile (app.readytensor.ai/users/nuramirahmohdkamil) that she holds 7 published technical papers, 3 of which carry Ready Tensor’s official CERTIFIED badge under the "Mastering AI Agents" program (Jan 22, Mar 5, and Mar 28, 2026).',
        },
        {
          q: 'What credentials or details are explicitly flagged for the owner’s attention?',
          a: 'Three items are flagged for owner review: (1) Linking the direct certificate ID/URL for the Ready Tensor Agentic AI Engineer certification mentioned on LinkedIn; (2) Providing the Oracle CertView verification link for "Agentic AI Certified Foundations Associate" (Expires Oct 28, 2028), which currently appears under the "Other (1)" tab on Credly with status "Unverified"; and (3) Confirming the exact institution name for her "Doctorate in progress" and exact LinkedIn employment dates.',
        },
      ],
    },
    {
      category: 'Rebranding Architecture (miaws.com → miii.ai)',
      items: [
        {
          q: 'What design elements were preserved from miaws.com?',
          a: 'We preserved miaws.com’s signature animated 45-second pastel/iridescent radial mesh gradient (brandMeshFlow: #a8bef7, #f4a8d8, #f7b8e2, #b8d8fd, #c4b4ee), the deep plum-violet dark-to-light hero ramp (#0b0617 fading into translucent glass), the dual-tier sticky navigation bar, the numbered editorial section eyebrows (1 · WHAT IT IS through 6 · CONNECT), the F00–F09 module progression strip, and the pause-on-hover horizontal marquee carousels.',
        },
        {
          q: 'Were any live production websites overwritten during this implementation?',
          a: 'No. In strict compliance with non-destructive deployment practices, neither miaws.com nor aimirah.com was overwritten. All interactive logging (field notes, learning resources, certificates, and inquiries) persists safely in an isolated Supabase Postgres database.',
        },
      ],
    },
  ];

  let globalCounter = 0;

  return (
    <div className="py-14 sm:py-20">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-8">
        <div className="text-white mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-mono-code uppercase tracking-[0.18em] text-[#e0c9ff] mb-4">
            <span>DECISION FRAMEWORK, FAQ &amp; VERIFICATION REPORT</span>
          </div>
          <h1 className="text-[clamp(36px,6vw,74px)] font-bold leading-[0.98] tracking-[-0.035em] mb-4">
            Frequently Asked Questions &amp; Audit
          </h1>
          <p className="text-base sm:text-xl text-white/85 max-w-3xl leading-relaxed font-light">
            How I evaluate what to learn next, how every credential on <code className="font-mono-code">miii.ai</code> was
            independently verified, and what remains flagged for owner confirmation.
          </p>
        </div>

        {/* Summary Audit Matrix */}
        <div className="lp-glass p-6 sm:p-8 mb-10">
          <div className="lp-label !mb-1">AUDIT SUMMARY MATRIX</div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#1e0f32] mb-4">
            Comparison: Existing Portfolio (aimirah.com) vs. Independently Verified Public Sources
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#1e0f32]/15 text-[11px] font-mono-code uppercase text-[#1e0f32]/60">
                  <th className="py-3 pr-4">Item / Credential</th>
                  <th className="py-3 px-4">On aimirah.com?</th>
                  <th className="py-3 px-4">Public Source Verification</th>
                  <th className="py-3 pl-4">Status on miii.ai</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1e0f32]/10">
                <tr>
                  <td className="py-3 pr-4 font-bold text-[#1e0f32]">
                    CRUD Operations in MongoDB (MongoDB)
                  </td>
                  <td className="py-3 px-4 text-rose-800 font-mono-code">Missing</td>
                  <td className="py-3 px-4">Credly Wallet · Issued Oct 16, 2026</td>
                  <td className="py-3 pl-4 font-semibold text-emerald-900">
                    ✓ Featured as Latest Verified Cert
                  </td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-bold text-[#1e0f32]">
                    Astronomer Certified: AI Orchestration Fundamentals
                  </td>
                  <td className="py-3 px-4 text-rose-800 font-mono-code">Missing</td>
                  <td className="py-3 px-4">Credly Wallet · Issued Oct 7, 2026</td>
                  <td className="py-3 pl-4 font-semibold text-emerald-900">
                    ✓ Verified &amp; Integrated (F05)
                  </td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-bold text-[#1e0f32]">
                    Build a Secure Google Cloud Network Skill Badge
                  </td>
                  <td className="py-3 px-4 text-rose-800 font-mono-code">Missing</td>
                  <td className="py-3 px-4">Credly Wallet · Issued Sep 10, 2026</td>
                  <td className="py-3 pl-4 font-semibold text-emerald-900">
                    ✓ Verified &amp; Integrated (F02)
                  </td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-bold text-[#1e0f32]">
                    Create ML Models with BigQuery ML Skill Badge
                  </td>
                  <td className="py-3 px-4 text-rose-800 font-mono-code">Missing</td>
                  <td className="py-3 px-4">Credly Wallet · Issued Mar 11, 2026</td>
                  <td className="py-3 pl-4 font-semibold text-emerald-900">
                    ✓ Verified &amp; Integrated (F02)
                  </td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-bold text-[#1e0f32]">
                    TinyToolCaller: QLoRA 1.5B LLM Function Calling
                  </td>
                  <td className="py-3 px-4 text-rose-800 font-mono-code">
                    Missing (Listed 6 papers)
                  </td>
                  <td className="py-3 px-4">
                    Ready Tensor &amp; GitHub · Published Aug 20, 2026 (7th paper)
                  </td>
                  <td className="py-3 pl-4 font-semibold text-emerald-900">
                    ✓ Verified &amp; Integrated (F06)
                  </td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-bold text-[#1e0f32]">
                    Oracle Agentic AI Certified Foundations Associate
                  </td>
                  <td className="py-3 px-4 text-rose-800 font-mono-code">Missing</td>
                  <td className="py-3 px-4">
                    Credly &ldquo;Other (1)&rdquo; Tab · Expires Oct 28, 2028
                  </td>
                  <td className="py-3 pl-4 font-semibold text-amber-900">
                    ⚠ Explicitly Flagged (Marked Unverified on Credly)
                  </td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-bold text-[#1e0f32]">
                    Ready Tensor &ldquo;Agentic AI Engineer&rdquo; Certificate
                  </td>
                  <td className="py-3 px-4 text-amber-800 font-mono-code">
                    Listed as Silver Publisher
                  </td>
                  <td className="py-3 px-4">
                    LinkedIn Snippet (Aug 2025) + 3 Certified Modules in &ldquo;Mastering AI Agents&rdquo;
                  </td>
                  <td className="py-3 pl-4 font-semibold text-amber-900">
                    ⚠ Verified 3 Module Certs; Flagged Standalone ID
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Accordion Sections */}
        <div className="space-y-8">
          {faqSections.map((sec) => (
            <div key={sec.category} className="space-y-3">
              <h3 className="text-xs font-mono-code uppercase tracking-[0.2em] text-[#4c329c] font-bold px-1">
                {sec.category}
              </h3>
              {sec.items.map((item) => {
                const currentIdx = globalCounter++;
                const isOpen = openIdx === currentIdx;
                return (
                  <div key={item.q} className="lp-glass overflow-hidden">
                    <button
                      onClick={() => setOpenIdx(isOpen ? null : currentIdx)}
                      className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="font-bold text-base sm:text-lg text-[#1e0f32]">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#5c44b2] shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-6 pt-1 text-sm sm:text-base text-[#1e0f32]/80 leading-relaxed border-t border-[#1e0f32]/10">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
