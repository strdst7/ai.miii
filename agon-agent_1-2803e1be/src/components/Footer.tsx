import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink } from 'lucide-react';

interface FooterProps {
  onOpenVerifyModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenVerifyModal }) => {
  return (
    <footer className="mt-20 border-t border-[#1e0f32]/12 bg-white/35 backdrop-blur-md text-[#1e0f32]/75">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#1e0f32]/10">
          {/* Col 1: Brand Identity */}
          <div className="md:col-span-6 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#1e0f32] text-white text-xs font-mono-code font-bold">
                m
              </span>
              <span className="text-xl font-bold tracking-[-0.04em] text-[#1e0f32]">
                miii.ai
              </span>
              <span className="text-[11px] font-mono-code uppercase tracking-widest px-2 py-0.5 rounded-full bg-[#8e72d5]/15 text-[#5c44b2] font-semibold">
                Self-Learning Lab
              </span>
            </div>
            <p className="text-sm text-[#1e0f32]/70 max-w-sm leading-relaxed">
              Nur Amirah Binti Mohd Kamil (Mia) · AI Systems Engineer & Founder at MI4 Inc.
              Documenting an open, self-directed path across fundamentals, software development,
              AI engineering, and shipping resilient systems.
            </p>
            <div className="pt-1 flex items-center gap-2 text-xs text-[#1e0f32]/60 font-mono-code">
              <span>Kuala Lumpur, Malaysia · Delaware, USA</span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="md:col-span-3 space-y-2.5">
            <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1e0f32]/50">
              SITE MAP
            </div>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-[#1e0f32] transition-colors">
                  Overview
                </Link>
              </li>
              <li>
                <Link to="/roadmap" className="hover:text-[#1e0f32] transition-colors">
                  F00–F09 Roadmap
                </Link>
              </li>
              <li>
                <Link to="/journey" className="hover:text-[#1e0f32] transition-colors">
                  Journey & Resources
                </Link>
              </li>
              <li>
                <Link to="/notes" className="hover:text-[#1e0f32] transition-colors">
                  Field Notes & Failures
                </Link>
              </li>
              <li>
                <Link to="/repository" className="hover:text-[#1e0f32] transition-colors">
                  Repository (Builds)
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[#1e0f32] transition-colors">
                  Evaluation & Audit FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Verified Profiles */}
          <div className="md:col-span-3 space-y-2.5">
            <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1e0f32]/50">
              VERIFIED PUBLIC SOURCES
            </div>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://www.credly.com/users/nur-amirah-mohd-kamil/badges"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#1e0f32] transition-colors"
                >
                  <span>Credly Badge Wallet (7 Verified + 1 Other)</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://app.readytensor.ai/users/nuramirahmohdkamil"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#1e0f32] transition-colors"
                >
                  <span>Ready Tensor (@nuramirahmohdkamil)</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/strdst7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#1e0f32] transition-colors"
                >
                  <span>GitHub (@strdst7 · 62 Repos)</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://dev.to/miii"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#1e0f32] transition-colors"
                >
                  <span>DEV Community (dev.to/miii)</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/nur-amirah-mohd-kamil-/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#1e0f32] transition-colors"
                >
                  <span>LinkedIn Profile</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#1e0f32]/55">
          <div>
            © 2026 miii.ai · Nur Amirah Binti Mohd Kamil (Mia)
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://www.aimirah.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#1e0f32]"
            >
              <span>Existing Portfolio (aimirah.com)</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href="https://www.aimirah.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#1e0f32]"
            >
              <span>kdmirah Lab (aimirah.me)</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <button
              onClick={onOpenVerifyModal}
              className="underline underline-offset-4 hover:text-[#1e0f32] cursor-pointer"
            >
              What Changed & Owner Attention List
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
