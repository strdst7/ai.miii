import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Sparkles,
  ShieldCheck,
  Menu,
  X,
  ArrowUpRight,
  BookOpen,
  Terminal,
  Award,
  Layers,
  HelpCircle,
  Mail,
} from 'lucide-react';

interface NavbarProps {
  onOpenQuickLog: () => void;
  onOpenVerifyModal: () => void;
  latestCertTitle?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenQuickLog,
  onOpenVerifyModal,
  latestCertTitle,
}) => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Roadmap', shortLabel: 'Path', path: '/roadmap', icon: Layers },
    { label: 'Journey & Ecosystem', shortLabel: 'Journey', path: '/journey', icon: BookOpen },
    { label: 'Field Notes', shortLabel: 'Notes', path: '/notes', icon: Terminal },
    { label: 'Repository', shortLabel: 'Builds', path: '/repository', icon: Sparkles },
    { label: 'FAQ & Audit', shortLabel: 'Audit', path: '/faq', icon: HelpCircle },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="relative z-50 w-full bg-[#0b0617]/75 backdrop-blur-xl border-b border-white/10 text-white transition-all">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
        {/* Left Brand Identity: miaws -> miii.ai */}
        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="flex items-center gap-2 text-white font-bold tracking-tight text-lg hover:opacity-90 transition-opacity"
          >
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-gradient-to-br from-[#8e72d5] via-[#c050a0] to-[#5a78e8] text-white text-xs font-mono-code font-bold shadow-inner">
              m
            </span>
            <span className="tracking-[-0.04em] text-[1.15rem]">miii.ai</span>
          </Link>

          <button
            onClick={onOpenVerifyModal}
            title="View Independent Verification & Rebranding Report"
            className="hidden xl:inline-flex items-center gap-1.5 text-[11px] font-mono-code uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-[#e8dcff] transition-colors cursor-pointer"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Verified Log · {latestCertTitle ? 'Oct 2026 Cert' : 'Credly + RT'}</span>
          </button>
        </div>

        {/* Center Navigation (mirrors miaws.com Programme · People · Research · Repository · FAQ) */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-1.5" aria-label="Main navigation">
          <Link
            to="/"
            className={`px-3 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all ${
              location.pathname === '/'
                ? 'bg-white/18 text-white font-semibold shadow-sm'
                : 'text-white/75 hover:text-white hover:bg-white/8'
            }`}
          >
            Overview
          </Link>
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`px-3 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all ${
                isActive(item.path)
                  ? 'bg-white/18 text-white font-semibold shadow-sm'
                  : 'text-white/75 hover:text-white hover:bg-white/8'
              }`}
            >
              <span className="hidden lg:inline">{item.label}</span>
              <span className="lg:hidden">{item.shortLabel}</span>
            </Link>
          ))}
        </nav>

        {/* Right Actions: Field Log Button + Connect CTA */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenQuickLog}
            className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.12em] px-3 py-1.5 rounded-full border border-white/25 text-white/85 hover:text-white hover:border-white/50 hover:bg-white/10 transition-all cursor-pointer"
          >
            <Award className="w-3.5 h-3.5 text-[#f4a8d8]" />
            <span className="hidden sm:inline">+ Log Entry</span>
          </button>

          <a
            href="/#connect"
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-full bg-white text-[#c4007a] hover:bg-white/95 shadow-sm transition-all"
          >
            <span className="lp-live" />
            <span>Connect</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0b0617]/95 backdrop-blur-2xl border-b border-white/15 px-4 pt-3 pb-5 space-y-2">
          <div className="flex flex-col space-y-1">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3.5 py-2.5 rounded-xl text-sm font-medium flex items-center justify-between ${
                location.pathname === '/' ? 'bg-white/15 text-white' : 'text-white/75'
              }`}
            >
              <span>00 · Overview (miii.ai Home)</span>
            </Link>
            {navItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3.5 py-2.5 rounded-xl text-sm font-medium flex items-center justify-between ${
                    isActive(item.path) ? 'bg-white/15 text-white' : 'text-white/75'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 text-[#d9c9ff]" />
                    <span>
                      0{idx + 1} · {item.label}
                    </span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 opacity-50" />
                </Link>
              );
            })}
          </div>
          <div className="pt-2 border-t border-white/10 flex flex-wrap gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenVerifyModal();
              }}
              className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-mono-code py-2 px-3 rounded-xl bg-white/10 text-[#e8dcff] border border-white/20"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Verification & Brand Audit</span>
            </button>
            <a
              href="/#connect"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold py-2 px-4 rounded-xl bg-[#c4007a] text-white"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Say Hello</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
