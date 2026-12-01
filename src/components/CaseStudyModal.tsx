import React, { useState } from 'react';
import { X, ArrowLeft, CheckCircle2, Info, Terminal, User, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './icons/GithubIcon';
import type { Project } from '../types/portfolio';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, onClose }) => {
  const [activeFlowIndex, setActiveFlowIndex] = useState(0);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-xl animate-fade-in flex justify-center items-start p-2 sm:p-4 md:p-8"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl bg-[#0F0F14] border border-white/15 rounded-3xl shadow-2xl overflow-hidden my-4 sm:my-8 text-[#F4F3EF] animate-scale-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Top Bar */}
        <div className="sticky top-0 z-30 bg-[#0F0F14]/95 backdrop-blur-md px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-white/10 text-[#A1A1AA] hover:text-white transition-colors cursor-pointer"
              aria-label="Back to portfolio"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-[#71717A]">
                Case Study {project.number}
              </span>
              <span className="text-[#71717A]">/</span>
              <span className="text-sm font-semibold text-white">
                {project.title}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 hover:border-white/25 text-xs font-mono text-[#D4D4D8] hover:text-[#CCFF00] transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5 text-[#CCFF00]" />
                <span>GitHub Repo</span>
                <ArrowUpRight className="w-3 h-3 text-[#A1A1AA]" />
              </a>
            )}
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-white/10 text-[#A1A1AA] hover:text-[#CCFF00] transition-colors cursor-pointer"
              aria-label="Close Case Study"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Hero Header */}
        <div className="px-6 sm:px-12 pt-10 pb-8 border-b border-white/10 bg-[#121218]">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="badge-lime text-xs">
              {project.role}
            </span>
            <span className="px-3 py-1 rounded-full bg-white/[0.05] text-xs font-mono text-[#A1A1AA] border border-white/10">
              Engineering Case Study
            </span>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 hover:border-[#CCFF00]/40 text-xs font-mono text-white hover:text-[#CCFF00] transition-all"
              >
                <GithubIcon className="w-3.5 h-3.5 text-[#CCFF00]" />
                <span>Repository</span>
                <ArrowUpRight className="w-3 h-3 text-[#CCFF00]" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#CCFF00] text-[#0B0B0E] text-xs font-mono font-bold hover:bg-[#B8EE30] transition-all"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white tracking-tight mb-4">
            {project.title}
          </h1>
          <p className="text-base sm:text-xl text-[#A1A1AA] font-normal max-w-3xl leading-relaxed mb-6">
            {project.subtitle}
          </p>

          {/* Quick Specs Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-white/10 text-xs font-mono">
            <div>
              <span className="text-[11px] text-[#71717A] uppercase tracking-wider block mb-1">
                Tools Used
              </span>
              <span className="font-medium text-white block">
                {project.tools.slice(0, 3).join(', ')}
              </span>
            </div>
            <div>
              <span className="text-[11px] text-[#71717A] uppercase tracking-wider block mb-1">
                Design Focus
              </span>
              <span className="font-medium text-[#CCFF00] block">
                {project.skills.slice(0, 2).join(' & ')}
              </span>
            </div>
            <div>
              <span className="text-[11px] text-[#71717A] uppercase tracking-wider block mb-1">
                Tech Reality
              </span>
              <span className="font-medium text-white block">
                {project.techStack?.slice(0, 2).join(', ')}
              </span>
            </div>
            <div>
              <span className="text-[11px] text-[#71717A] uppercase tracking-wider block mb-1">
                Validation Stance
              </span>
              <span className="font-medium text-[#A78BFA] block">
                Grounded Implementation
              </span>
            </div>
          </div>
        </div>

        {/* Case Study Content Body */}
        <div className="px-6 sm:px-12 py-10 space-y-16">
          
          {/* Section 01: Context & Core Friction */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-4">
              <span className="font-mono text-xs uppercase tracking-wider text-[#CCFF00] block mb-1">
                01 // Context & Problem
              </span>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
                Why this experience needed rethinking
              </h3>
            </div>
            <div className="md:col-span-8 space-y-4 text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
              <p>{project.overview}</p>
              
              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 shadow-xs">
                <span className="font-mono text-xs font-semibold text-[#CCFF00] uppercase tracking-wider block mb-2">
                  The Core Friction:
                </span>
                <p className="text-sm text-[#A1A1AA]">
                  {project.problem}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 flex items-start gap-3">
                <Info className="w-4 h-4 text-[#A78BFA] shrink-0 mt-0.5" />
                <p className="text-xs text-[#A1A1AA] leading-relaxed">
                  <strong className="text-white">Product Reality:</strong> {project.productContext}
                </p>
              </div>
            </div>
          </div>

          {/* Section 02: Target User Personas */}
          {project.targetUsers && (
            <div className="space-y-6 pt-10 border-t border-white/10">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[#CCFF00] block mb-1">
                  02 // User Empathy & Personas
                </span>
                <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
                  Target users & their real-world needs
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {project.targetUsers.map((user, idx) => (
                  <div key={idx} className="glass-panel rounded-2xl p-6 border border-white/10 space-y-3">
                    <div className="flex items-center gap-3 pb-3 border-b border-white/10">
                      <div className="w-9 h-9 rounded-full bg-[#181822] border border-white/15 flex items-center justify-center text-[#CCFF00]">
                        <User className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-white">{user.persona}</h4>
                        <span className="text-[11px] font-mono text-[#71717A]">{user.role}</span>
                      </div>
                    </div>
                    <p className="text-xs text-[#D4D4D8]">
                      <strong>Need:</strong> {user.coreNeed}
                    </p>
                    <p className="text-xs font-serif italic text-[#A1A1AA] bg-white/[0.02] p-3 rounded-xl border border-white/5">
                      {user.quote}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Section 03: Complete End-to-End User Flow */}
          {project.userFlowSteps && (
            <div className="space-y-6 pt-10 border-t border-white/10">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[#CCFF00] block mb-1">
                  03 // End-to-End User Journey
                </span>
                <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
                  Thinking in complete flows, not isolated screens
                </h3>
                <p className="text-xs sm:text-sm text-[#A1A1AA] mt-1">
                  Click through the sequential journey stages to inspect interaction decisions and friction-reducing patterns.
                </p>
              </div>

              {/* Step Navigation Chips */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
                {project.userFlowSteps.map((step, idx) => {
                  const isActive = activeFlowIndex === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveFlowIndex(idx)}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#181822] text-white border-[#CCFF00] shadow-[0_0_15px_rgba(204,255,0,0.2)]'
                          : 'bg-white/[0.02] text-[#A1A1AA] border-white/10 hover:border-white/20'
                      }`}
                    >
                      <span className={`font-mono text-[10px] block mb-1 ${isActive ? 'text-[#CCFF00]' : 'text-[#71717A]'}`}>
                        Step {step.step}
                      </span>
                      <h5 className="text-xs font-semibold leading-tight line-clamp-1">
                        {step.title}
                      </h5>
                    </button>
                  );
                })}
              </div>

              {/* Active Step Deep-Dive Card */}
              {project.userFlowSteps[activeFlowIndex] && (
                <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-white/15 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
                  <div className="space-y-2 max-w-2xl">
                    <div className="flex items-center gap-2">
                      <span className="badge-lime text-xs">
                        Stage {project.userFlowSteps[activeFlowIndex].step}
                      </span>
                      <h4 className="text-base font-semibold text-white">
                        {project.userFlowSteps[activeFlowIndex].title} — {project.userFlowSteps[activeFlowIndex].desc}
                      </h4>
                    </div>
                    <p className="text-sm text-[#D4D4D8] leading-relaxed">
                      {project.userFlowSteps[activeFlowIndex].detail}
                    </p>
                  </div>

                  <div className="shrink-0 flex items-center gap-2 text-xs font-mono text-[#71717A] bg-white/[0.03] px-3 py-2 rounded-xl border border-white/10">
                    <span>Flow Position:</span>
                    <span className="text-[#CCFF00] font-semibold">
                      {activeFlowIndex + 1} of {project.userFlowSteps.length} Verified
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Section 04: Screen Showcase with Decision -> Outcome Pairs */}
          <div className="space-y-8 pt-10 border-t border-white/10">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-[#CCFF00] block mb-1">
                04 // Screen Showcase & Usability Decisions
              </span>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
                Screen → Design Decision → Measurable Outcome
              </h3>
            </div>

            <div className="space-y-6">
              {project.screens.map((screen, idx) => (
                <div
                  key={idx}
                  className="glass-panel rounded-2xl p-6 sm:p-8 border border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
                >
                  <div className="lg:col-span-5 space-y-3">
                    <span className="font-mono text-xs text-[#71717A]">
                      Artifact Specimen 0{idx + 1} {screen.type ? `// ${screen.type}` : ''}
                    </span>
                    <h4 className="text-lg font-semibold text-white">
                      {screen.title}
                    </h4>

                    <div className="space-y-2 text-xs sm:text-sm pt-2">
                      <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10">
                        <strong className="text-white block mb-0.5 font-mono text-[11px] text-[#CCFF00]">
                          Design Decision:
                        </strong>
                        <span className="text-[#D4D4D8]">{screen.decision}</span>
                      </div>
                      <div className="p-3.5 rounded-xl bg-[#10B981]/10 border border-[#10B981]/25">
                        <strong className="text-[#10B981] block mb-0.5 font-mono text-[11px]">
                          Observed UX Outcome:
                        </strong>
                        <span className="text-[#A7F3D0]">{screen.outcome}</span>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-7 bg-[#121218] p-3 sm:p-4 rounded-2xl border border-white/10 flex flex-col justify-center overflow-hidden">
                    {((idx === 2 && project.scannerImage) || project.image) && (
                      <div className="rounded-xl overflow-hidden border border-white/10 bg-[#0B0B0E] mb-3">
                        <img
                          src={(idx === 2 && project.scannerImage) ? project.scannerImage : project.image}
                          alt={screen.title}
                          className="w-full h-auto object-cover max-h-[280px] hover:scale-102 transition-transform duration-300"
                          loading="lazy"
                        />
                      </div>
                    )}
                    <div className="p-3.5 bg-[#181822] rounded-xl border border-white/10 space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] font-mono text-[#71717A] border-b border-white/10 pb-1.5">
                        <span>High-Fidelity Screen</span>
                        <span className="text-[#CCFF00]">Verified High-Fidelity</span>
                      </div>
                      <p className="text-xs font-mono text-[#D4D4D8] italic">
                        "{screen.caption}"
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 05: Edge Cases & Engineering Handoff */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-10 border-t border-white/10">
            <div className="glass-panel rounded-2xl p-6 border border-white/10 space-y-3">
              <span className="font-mono text-xs text-[#CCFF00] uppercase tracking-wider block">
                The Details Users Notice (Edge Cases)
              </span>
              <h4 className="text-base font-semibold text-white">
                Resilience, Latency & Failure States
              </h4>
              <ul className="space-y-2 text-xs text-[#D4D4D8]">
                {project.edgeCases?.map((edge, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
                    <span>{edge}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-panel rounded-2xl p-6 border border-white/10 space-y-3">
              <span className="font-mono text-xs text-[#A78BFA] uppercase tracking-wider block flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5" />
                Engineering Handoff & State Sync
              </span>
              <h4 className="text-base font-semibold text-white">
                Designed with Feasibility in Mind
              </h4>
              <p className="text-xs sm:text-sm text-[#D4D4D8] leading-relaxed">
                {project.engineeringHandoff}
              </p>
              <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/10 font-mono text-[11px] text-[#A1A1AA]">
                Stack: {project.techStack?.join(' · ')}
              </div>
              {project.githubUrl && (
                <div className="pt-1">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 hover:border-[#CCFF00]/40 text-xs font-mono text-white hover:text-[#CCFF00] transition-all"
                  >
                    <GithubIcon className="w-3.5 h-3.5 text-[#CCFF00]" />
                    <span>Inspect Full Implementation on GitHub</span>
                    <ArrowUpRight className="w-3 h-3 text-[#A1A1AA]" />
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Section 06: Honest Reflection */}
          <div className="p-6 sm:p-8 rounded-2xl bg-[#181822] border border-white/15 space-y-3">
            <span className="font-mono text-xs text-[#CCFF00] uppercase tracking-wider block">
              Reflection & Honest Framing
            </span>
            <h4 className="text-lg font-serif italic text-white">
              What this project taught me as an engineer
            </h4>
            <p className="text-sm text-[#D4D4D8] leading-relaxed">
              {project.reflection}
            </p>
            <p className="text-xs font-mono text-[#71717A] pt-2 border-t border-white/10">
              * Note: User flows, information architecture, and UI mockups represent self-initiated product design reasoning. No confidential company data or fabricated testing statistics are included.
            </p>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="px-6 sm:px-12 py-5 bg-[#121218] border-t border-white/10 flex items-center justify-between">
          <span className="text-xs font-mono text-[#A1A1AA]">
            Shruti Yadav · Software Engineer · IIIT Kota ’27
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[#CCFF00] text-[#0B0B0E] text-xs font-mono font-bold hover:bg-[#B8EE30] transition-colors cursor-pointer"
          >
            Close Case Study
          </button>
        </div>

      </div>
    </div>
  );
};
