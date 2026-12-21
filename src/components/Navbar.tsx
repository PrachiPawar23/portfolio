import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { id: 'featured', label: 'Featured', href: '#featured' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'interests', label: 'Interests', href: '#interests' },
  { id: 'credentials', label: 'Credentials', href: '#credentials' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>('about');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);

      // Scroll-spy for active nav highlight
      const probe = y + 180;
      let current = 'about';
      for (const link of NAV_LINKS) {
        const section = document.getElementById(link.id);
        if (section && section.offsetTop <= probe) {
          current = link.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[#1c2534] bg-[#07090d]/92 backdrop-blur-md'
          : 'border-b border-transparent bg-[#07090d]/60 backdrop-blur-sm'
      }`}
    >
      {/* Subtle compositor-only reading progress line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-teal-400 via-cyan-300 to-violet-400"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#about"
          className="font-display text-lg font-semibold tracking-tight text-[#eef2f7] whitespace-nowrap shrink-0 hover:text-teal-300 transition-colors"
        >
          {PROFILE.shortName}
        </a>

        {/* Zone 2: 5 concise single-line text links with scroll-spy underline */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#9fb0c7]"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:bg-teal-400 after:transition-all after:duration-200 ${
                  isActive
                    ? 'text-[#eef2f7] after:w-full'
                    : 'hover:text-[#eef2f7] after:w-0 hover:after:w-full'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-teal-400 px-4 py-2 text-xs font-semibold text-[#061214] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-cyan-300"
          >
            Get in Touch
          </a>
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1f2937] text-[#cbd5e1] md:hidden hover:border-teal-400/50 hover:text-white transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#1c2534] bg-[#0b0f16] px-5 py-4 md:hidden animate-panel-in"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  activeId === link.id
                    ? 'bg-teal-400/10 text-teal-300'
                    : 'text-[#cbd5e1] hover:bg-[#141b28] hover:text-teal-300'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-lg bg-teal-400 px-4 py-2.5 text-sm font-semibold text-[#061214] hover:bg-cyan-300 transition-colors"
            >
              Get in Touch
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
