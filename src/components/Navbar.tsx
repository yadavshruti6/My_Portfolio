import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './icons/GithubIcon';
import { PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Section spy
      const sections = ['home', 'work', 'process', 'toolkit', 'about', 'experience', 'skills', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'Work', href: '#work', id: 'work' },
    { label: 'Process', href: '#process', id: 'process' },
    { label: 'Toolkit', href: '#toolkit', id: 'toolkit' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Experience', href: '#experience', id: 'experience' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'py-3 bg-[#0B0B0E]/85 backdrop-blur-xl border-b border-white/10 shadow-2xl'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          
          {/* Brand Identity */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="group flex items-center gap-3 text-white no-underline focus-visible:outline-none"
            aria-label="Shruti Yadav Home"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#181822] border border-white/15 text-[#CCFF00] flex items-center justify-center font-mono font-bold text-xs sm:text-sm transition-transform group-hover:scale-105 group-hover:border-[#CCFF00]">
              SY
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg sm:text-xl tracking-tight text-white group-hover:text-[#CCFF00] transition-colors leading-tight">
                {PERSONAL_INFO.name}
              </span>
              <span className="text-[10px] sm:text-[11px] font-mono text-[#A1A1AA]">
                Product Designer × Engineer
              </span>
            </div>
          </a>

          {/* Availability Badge */}
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-mono text-[#A1A1AA]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#CCFF00] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#CCFF00]"></span>
            </span>
            <span>Open to Internships · Lokal Design</span>
          </div>

          {/* Floating Navigation Pill */}
          <nav
            className="hidden md:flex items-center gap-1 p-1 rounded-full bg-[#121218]/90 border border-white/10 backdrop-blur-md shadow-lg"
            aria-label="Main Navigation"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-3 py-1.5 text-xs font-mono rounded-full transition-all duration-150 ${
                    isActive
                      ? 'text-[#0B0B0E] bg-[#CCFF00] font-semibold shadow-[0_0_15px_rgba(204,255,0,0.3)]'
                      : 'text-[#A1A1AA] hover:text-white hover:bg-white/[0.06]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}

            <div className="w-px h-3.5 bg-white/15 mx-0.5" />

            {/* Resume Trigger */}
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-medium text-white hover:text-[#CCFF00] rounded-full transition-colors cursor-pointer"
            >
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#CCFF00]" />
            </button>

            <div className="w-px h-3.5 bg-white/15 mx-0.5" />

            {/* Direct GitHub & LinkedIn Quick Links */}
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="p-1.5 text-[#A1A1AA] hover:text-[#CCFF00] hover:bg-white/[0.08] rounded-full transition-colors"
              title="GitHub: yadavshruti6"
              aria-label="GitHub Profile"
            >
              <GithubIcon className="w-3.5 h-3.5" />
            </a>

            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-1.5 text-[#A1A1AA] hover:text-[#CCFF00] hover:bg-white/[0.08] rounded-full transition-colors"
              title="LinkedIn: shruti-yadav-57108a2a3"
              aria-label="LinkedIn Profile"
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9h2.8v8.37h-2.8v-8.37M7.86 6.32a1.63 1.63 0 0 0-1.62 1.63 1.63 1.63 0 1 0 3.25 0 1.63 1.63 0 0 0-1.63-1.63Z"/></svg>
            </a>
          </nav>

          {/* Mobile Actions */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={onOpenResume}
              className="px-2.5 py-1 text-xs font-mono font-medium text-[#CCFF00] bg-[#CCFF00]/10 border border-[#CCFF00]/30 rounded-full"
            >
              Resume
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-white hover:bg-white/10 rounded-xl transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#CCFF00]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/80 backdrop-blur-md md:hidden animate-fade-in"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="fixed top-16 right-4 left-4 bg-[#121218] border border-white/15 rounded-2xl shadow-2xl p-6 flex flex-col gap-4 animate-scale-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#CCFF00]" />
                <span className="text-xs font-mono text-[#A1A1AA]">
                  Lokal Bangalore Design Opportunity
                </span>
              </div>
              <span className="text-[10px] font-mono text-[#71717A]">6M Onsite</span>
            </div>

            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-3 py-2.5 text-sm font-mono rounded-xl transition-colors ${
                    activeSection === link.id
                      ? 'bg-[#CCFF00] text-[#0B0B0E] font-semibold'
                      : 'text-[#A1A1AA] hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="w-full py-2.5 px-4 bg-[#CCFF00] text-[#0B0B0E] text-xs font-bold font-mono rounded-xl flex items-center justify-center gap-2 hover:bg-[#B8EE30] transition-colors"
              >
                <span>View Complete Resume</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="py-2 px-3 rounded-xl bg-white/[0.04] text-xs font-mono text-[#D4D4D8] flex items-center justify-center gap-1.5 hover:text-[#CCFF00] border border-white/10"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3 h-3 text-[#A1A1AA]" />
                </a>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="py-2 px-3 rounded-xl bg-white/[0.04] text-xs font-mono text-[#D4D4D8] flex items-center justify-center gap-1.5 hover:text-[#CCFF00] border border-white/10"
                >
                  <GithubIcon className="w-3.5 h-3.5 text-[#CCFF00]" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3 h-3 text-[#A1A1AA]" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
