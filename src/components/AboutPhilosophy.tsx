import React, { useState } from 'react';
import { Palette, Terminal, Users, ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import { DESIGN_PROCESS_STEPS } from '../data/portfolioData';

export const AboutPhilosophy: React.FC = () => {
  const [activeProcessIndex, setActiveProcessIndex] = useState(0);

  const bentoCards = [
    {
      title: 'User-First Product Design',
      role: 'Core Empathy',
      desc: 'Mapping complete user journeys and reducing cognitive friction before touching vectors. Prioritizing clarity, legible typography, and intuitive mental models.',
      icon: Palette,
      color: 'text-[#CCFF00]',
      borderHover: 'hover:border-[#CCFF00]/40',
      bgGlow: 'bg-[#CCFF00]/[0.02]',
      tag: 'Figma & IA',
    },
    {
      title: 'Engineering Execution',
      role: 'Full-Stack Depth',
      desc: 'Hands-on production experience in React, Next.js, Flask, and relational databases. Designing components with deep empathy for rendering performance, state machines, and API contracts.',
      icon: Terminal,
      color: 'text-[#A78BFA]',
      borderHover: 'hover:border-[#8B5CF6]/40',
      bgGlow: 'bg-[#8B5CF6]/[0.02]',
      tag: 'TypeScript & APIs',
    },
    {
      title: 'Design Systems & Tokens',
      role: 'Systemic Scale',
      desc: 'Building atomic component libraries, strict 8pt spatial rhythm scales, semantic color tokens, and accessible WCAG contrast compliance for web and mobile.',
      icon: Layers,
      color: 'text-[#38BDF8]',
      borderHover: 'hover:border-[#38BDF8]/40',
      bgGlow: 'bg-[#38BDF8]/[0.02]',
      tag: 'Atomic Architecture',
    },
    {
      title: 'Cross-Disciplinary Bridge',
      role: 'PM & Dev Alignment',
      desc: 'Speaking the language of both PMs and backend engineers. Translating business objectives into pixel-crafted experiences while ensuring code feasibility.',
      icon: Users,
      color: 'text-[#F472B6]',
      borderHover: 'hover:border-[#F472B6]/40',
      bgGlow: 'bg-[#F472B6]/[0.02]',
      tag: 'Product Synergy',
    },
  ];

  return (
    <section id="about" className="py-24 sm:py-32 border-b border-white/10 bg-[#0B0B0E] relative overflow-hidden">
      
      {/* Background radial glow */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-[#8B5CF6]/[0.03] blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        
        {/* Section Header with Designer Portrait */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16 sm:mb-20">
          <div className="lg:col-span-8 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-[#A1A1AA] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#CCFF00]" />
              <span>Design Philosophy & Identity</span>
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold text-white tracking-tight leading-[1.1]">
              “I design for people, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#CCFF00] via-[#A3E635] to-[#8B5CF6]">
                not just pixels.”
              </span>
            </h2>

            <p className="mt-6 text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
              I am a third-year Electronics and Communication Engineering student at IIIT Kota, graduating in 2027. My engineering background taught me to think about systems, constraints, state machines, and real-world performance. Product design taught me to think about human reassurance, clarity, and the nuance of complete user flows.
            </p>
          </div>

          {/* Designer Portrait Card */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="glass-panel p-4 rounded-3xl border border-white/15 max-w-[280px] w-full text-center relative group">
              <div className="relative rounded-2xl overflow-hidden aspect-square border border-white/10 mb-4 shadow-xl">
                <img
                  src="/images/shruti-portrait.jpg"
                  alt="Shruti Yadav — Product Designer × Software Engineer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0E]/80 via-transparent to-transparent pointer-events-none" />
                <span className="absolute bottom-2.5 left-2.5 badge-lime text-[10px]">
                  IIIT Kota '27
                </span>
              </div>
              <h4 className="text-base font-display font-bold text-white">Shruti Yadav</h4>
              <p className="text-xs font-mono text-[#CCFF00] mt-0.5">Product Designer × Engineer</p>
              <p className="text-[11px] text-[#A1A1AA] mt-1.5">Open to Bangalore Onsite 6M Internship</p>
            </div>
          </div>
        </div>

        {/* Bento Grid: 4 Interactive Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-24">
          {bentoCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className={`glass-panel rounded-3xl p-7 sm:p-9 transition-all duration-300 ${card.borderHover} ${card.bgGlow} flex flex-col justify-between group`}
              >
                <div>
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center group-hover:scale-105 transition-transform">
                        <Icon className={`w-5 h-5 ${card.color}`} />
                      </div>
                      <div>
                        <h4 className="text-base font-semibold text-white">
                          {card.title}
                        </h4>
                        <span className="text-[11px] font-mono text-[#71717A]">
                          {card.role}
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-white/[0.04] text-[#A1A1AA] border border-white/10">
                      {card.tag}
                    </span>
                  </div>

                  <p className="text-sm text-[#A1A1AA] leading-relaxed">
                    {card.desc}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono text-[#71717A]">
                  <span>Pillar 0{idx + 1}</span>
                  <span className="text-[#A1A1AA]">{card.role}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* 6-Step Design Process with Animated Path */}
        <div id="process" className="pt-8 border-t border-white/10">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-[#CCFF00] block mb-2">
              Systemic Workflow //
            </span>
            <h3 className="text-2xl sm:text-4xl font-display font-bold text-white tracking-tight">
              My 6-Step Design Process
            </h3>
            <p className="text-xs sm:text-sm text-[#A1A1AA] mt-2">
              From ambiguous user friction to production-ready design tokens and validated React components.
            </p>
          </div>

          {/* Interactive Process Pipeline */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
            {DESIGN_PROCESS_STEPS.map((step, idx) => {
              const isSelected = activeProcessIndex === idx;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveProcessIndex(idx)}
                  className={`p-4 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-[#181822] border-[#CCFF00] shadow-[0_0_20px_rgba(204,255,0,0.15)] scale-102'
                      : 'bg-white/[0.02] border-white/10 hover:border-white/20'
                  }`}
                >
                  <span className={`text-xs font-mono block mb-1.5 ${isSelected ? 'text-[#CCFF00] font-bold' : 'text-[#71717A]'}`}>
                    Step {step.number}
                  </span>
                  <h5 className="text-sm font-semibold text-white tracking-tight">
                    {step.phase}
                  </h5>
                  <p className="text-[11px] text-[#A1A1AA] mt-1 line-clamp-1">
                    {step.tagline}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Process Phase Inspection Card */}
          {DESIGN_PROCESS_STEPS[activeProcessIndex] && (
            <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-white/15 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-2xl">
              <div className="space-y-3 max-w-3xl">
                <div className="flex items-center gap-2.5">
                  <span className="badge-lime text-xs">
                    Phase {DESIGN_PROCESS_STEPS[activeProcessIndex].number} // {DESIGN_PROCESS_STEPS[activeProcessIndex].phase}
                  </span>
                  <span className="text-xs font-mono text-[#71717A]">
                    {DESIGN_PROCESS_STEPS[activeProcessIndex].tagline}
                  </span>
                </div>

                <h4 className="text-xl sm:text-2xl font-serif italic text-white">
                  “{DESIGN_PROCESS_STEPS[activeProcessIndex].question}”
                </h4>

                <div className="pt-2 flex items-center gap-2 text-xs font-mono text-[#A1A1AA]">
                  <CheckCircle2 className="w-4 h-4 text-[#CCFF00] shrink-0" />
                  <span>
                    <strong className="text-white">Artifacts:</strong> {DESIGN_PROCESS_STEPS[activeProcessIndex].deliverable}
                  </span>
                </div>
              </div>

              <div className="shrink-0 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveProcessIndex((activeProcessIndex + 1) % DESIGN_PROCESS_STEPS.length)}
                  className="px-5 py-2.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-white text-xs font-mono transition-colors flex items-center gap-2 cursor-pointer border border-white/10"
                >
                  <span>Next Step</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#CCFF00]" />
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
