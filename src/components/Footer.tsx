import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-14 bg-[#0B0B0E] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div className="space-y-1">
            <h4 className="text-base font-display font-bold tracking-tight text-white">
              {PERSONAL_INFO.name}
            </h4>
            <p className="text-xs font-mono text-[#A1A1AA]">
              Product Designer × Software Engineer · 2026
            </p>
          </div>

          <div className="flex items-center gap-6 text-xs font-mono text-[#A1A1AA]">
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#CCFF00] transition-colors"
            >
              LinkedIn
            </a>
            <span>·</span>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#CCFF00] transition-colors"
            >
              GitHub
            </a>
            <span>·</span>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="hover:text-[#CCFF00] transition-colors"
            >
              Email
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="self-start md:self-auto p-2.5 rounded-full border border-white/15 text-[#A1A1AA] hover:text-[#CCFF00] hover:border-[#CCFF00]/40 transition-colors flex items-center gap-1.5 text-xs font-mono cursor-pointer"
            aria-label="Back to top"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono text-[#71717A]">
          <p>
            Designed with intention. Engineered with precision.
          </p>
          <p>
            Tailored specifically for the Lokal Design Team · Bangalore (6 Months Onsite)
          </p>
        </div>

      </div>
    </footer>
  );
};
