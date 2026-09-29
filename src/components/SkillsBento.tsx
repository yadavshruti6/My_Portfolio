import React from 'react';
import { Palette, Terminal, Database, Sparkles } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export const SkillsBento: React.FC = () => {
  const categoryIcons = [Palette, Terminal, Database, Sparkles];

  return (
    <section id="skills" className="py-24 sm:py-32 border-b border-white/10 bg-[#0B0B0E]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-[#A1A1AA] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#CCFF00]" />
              <span>Technical & Design Inventory</span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold text-white tracking-tight">
              Skills Bento Grid
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-sm sm:text-base text-[#A1A1AA] max-w-md font-normal">
            Categorized by practical workflow, production internships, and active creative engineering explorations.
          </p>
        </div>

        {/* 4 Grouped Cards Bento */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_CATEGORIES.map((cat, idx) => {
            const Icon = categoryIcons[idx] || Sparkles;

            return (
              <div
                key={cat.title}
                className="glass-panel rounded-3xl p-7 sm:p-9 border border-white/10 hover:border-white/25 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#CCFF00] group-hover:scale-110 transition-transform">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-lg font-display font-bold text-white">
                        {cat.title}
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-[#71717A]">
                      0{idx + 1} //
                    </span>
                  </div>

                  <p className="text-xs text-[#A1A1AA] mb-6">
                    {cat.description}
                  </p>

                  {/* Skills Tag Cloud */}
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-[#CCFF00]/40 transition-colors"
                      >
                        <span className="text-xs font-mono font-medium text-white">
                          {skill.name}
                        </span>
                        {skill.tag && (
                          <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md ${
                            skill.tag === 'Core Tool' || skill.tag === 'Core Strength'
                              ? 'bg-[#CCFF00]/15 text-[#CCFF00] font-bold border border-[#CCFF00]/30'
                              : skill.tag === 'Internship'
                              ? 'bg-[#10B981]/15 text-[#10B981] font-bold border border-[#10B981]/30'
                              : 'bg-white/[0.05] text-[#A1A1AA]'
                          }`}>
                            {skill.tag}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-white/5 text-[11px] font-mono text-[#71717A] flex items-center justify-between">
                  <span>Stack Category 0{idx + 1}</span>
                  <span className="text-white/60">Verified Experience</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
