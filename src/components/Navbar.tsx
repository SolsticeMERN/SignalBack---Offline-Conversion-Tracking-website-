import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { SignalBackLogo } from './BrandIcons';

interface NavbarProps {
  onOpenAudit: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAudit }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollPct(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Service', href: '#pipelines' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Resources', href: '#tools' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-4 sm:px-10 lg:px-12">
        {/* Clean Brand with Custom SVG Logo */}
        <a href="#" className="group flex items-center gap-2.5">
          <SignalBackLogo className="h-8 w-8 transition-transform duration-300 group-hover:scale-105" />
          <span className="font-display text-lg font-extrabold tracking-tight text-[#101122]">
            SignalBack<span className="text-[#5347F2]">.</span>
          </span>
        </a>

        {/* Minimal Nav Links */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[14px] font-medium text-[#646881] transition-colors hover:text-[#101122]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mailzy-Style Pill CTA with Microinteraction */}
        <div className="hidden md:block">
          <button
            onClick={onOpenAudit}
            className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#5347F2] py-1.5 pr-1.5 pl-4 text-[13px] font-semibold text-white shadow-xs transition-all hover:bg-[#4438DF] active:scale-[0.98]"
          >
            <span>Audit My Tracking</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#5347F2] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-6 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#646881] hover:bg-slate-50 hover:text-[#101122]"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenAudit();
              }}
              className="mt-2 inline-flex w-full cursor-pointer items-center justify-between rounded-full bg-[#5347F2] py-2 pr-2 pl-5 text-sm font-semibold text-white"
            >
              <span>Audit My Tracking</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#5347F2]">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Scroll Progress Indicator */}
      <div className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-[#5347F2] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollPct}%` }}
        />
      </div>
    </header>
  );
};
