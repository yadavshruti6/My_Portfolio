import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './icons/GithubIcon';
import { LIVE_PROJECTS } from '../data/portfolioData';

export const LiveProjects: React.FC = () => {
  return (
    <section id="live" className="py-24 sm:py-32 border-b border-white/10 bg-[#0B0B0E]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-[#A1A1AA] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#CCFF00]" />
              <span>Deployed · Live &amp; Working</span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold text-white tracking-tight">
              Live Projects
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-sm sm:text-base text-[#A1A1AA] max-w-md font-normal">
            Every project below is deployed and reachable right now — open the live demo and try it.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {LIVE_PROJECTS.map((p) => (
            <article
              key={p.name}
              className="glass-panel rounded-3xl p-6 border border-white/10 flex flex-col justify-between transition-all duration-300 hover:border-[#CCFF00]/40 group"
            >
              <div>
                <h3 className="text-lg font-display font-bold text-white group-hover:text-[#CCFF00] transition-colors">
                  {p.name}
                </h3>
                <p className="text-sm text-[#A1A1AA] mt-2 leading-relaxed">{p.desc}</p>
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-md bg-white/[0.04] text-[#D4D4D8] text-[11px] font-mono border border-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 mt-6 pt-4 border-t border-white/10">
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-2.5 px-4 rounded-xl bg-[#CCFF00] text-[#0B0B0E] font-mono text-xs font-bold hover:bg-[#B8EE30] transition-all flex items-center justify-center gap-1.5"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={p.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="py-2.5 px-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-white/20 text-[#D4D4D8] hover:text-white font-mono text-xs font-semibold flex items-center gap-1.5 transition-all"
                  title="View source code on GitHub"
                >
                  <GithubIcon className="w-4 h-4 text-[#CCFF00]" />
                  <span>Code</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
