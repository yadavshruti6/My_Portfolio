import React from 'react';
import { Sparkles } from 'lucide-react';
import { WORK_EXPERIENCE } from '../data/portfolioData';

export const ExperienceTimeline: React.FC = () => {
  return (
    <section id="experience" className="py-24 sm:py-32 border-b border-white/10 bg-[#0B0B0E]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-[#A1A1AA] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#CCFF00]" />
              <span>Production Track Record</span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold text-white tracking-tight">
              Work Experience
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-sm sm:text-base text-[#A1A1AA] max-w-md font-normal">
            Real production engineering internships that inform my product design decisions, state management, and developer collaboration.
          </p>
        </div>

        {/* Vertical Glowing Timeline */}
        <div className="relative pl-6 sm:pl-10 space-y-12 before:absolute before:left-2 sm:before:left-3.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-gradient-to-b before:from-[#CCFF00] before:via-[#8B5CF6] before:to-transparent">
          {WORK_EXPERIENCE.map((exp, idx) => (
            <div key={exp.id} className="relative group">
              
              {/* Timeline Glowing Node */}
              <div className="absolute -left-6 sm:-left-10 top-1 w-5 h-5 rounded-full bg-[#0B0B0E] border-2 border-[#CCFF00] flex items-center justify-center shadow-[0_0_12px_rgba(204,255,0,0.5)] group-hover:scale-125 transition-transform">
                <div className="w-1.5 h-1.5 rounded-full bg-[#CCFF00]" />
              </div>

              {/* Experience Card */}
              <div className="glass-panel rounded-3xl p-7 sm:p-9 border border-white/10 hover:border-white/20 transition-all">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Left Role & Company Meta */}
                  <div className="lg:col-span-4 space-y-2">
                    <div className="flex items-center gap-2 font-mono text-xs text-[#71717A]">
                      <span className="text-[#CCFF00] font-bold">0{idx + 1} //</span>
                      <span>{exp.period}</span>
                    </div>

                    <h3 className="text-2xl font-display font-bold text-white group-hover:text-[#CCFF00] transition-colors">
                      {exp.company}
                    </h3>

                    <p className="text-sm font-mono text-[#A78BFA]">
                      {exp.role}
                    </p>

                    <p className="text-xs font-mono text-[#71717A]">
                      {exp.location} · {exp.type}
                    </p>

                    <div className="pt-3 flex flex-wrap gap-1.5">
                      {exp.skills.map((s, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-md bg-white/[0.04] text-[#D4D4D8] text-[11px] font-mono border border-white/10"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right: Responsibilities & Design Relevance */}
                  <div className="lg:col-span-8 space-y-5">
                    <div>
                      <span className="text-xs font-mono font-semibold text-white uppercase tracking-wider block mb-2.5">
                        Production Responsibilities & Impact:
                      </span>
                      <ul className="space-y-2 text-xs sm:text-sm text-[#A1A1AA]">
                        {exp.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-[#CCFF00] font-bold mt-0.5">•</span>
                            <span className="leading-relaxed">{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Design Relevance Box */}
                    <div className="p-4.5 rounded-2xl bg-[#CCFF00]/[0.04] border border-[#CCFF00]/25 space-y-1.5">
                      <span className="text-[11px] font-mono font-bold text-[#CCFF00] uppercase tracking-wider flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        Why this elevates my Product Design craft:
                      </span>
                      <p className="text-xs sm:text-sm text-[#D4D4D8] leading-relaxed">
                        {exp.designRelevance}
                      </p>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
