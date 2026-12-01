import React from 'react';
import { GraduationCap, Award, CheckCircle2, Star, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO, CERTIFICATES } from '../data/portfolioData';

export const EducationAchievements: React.FC = () => {
  return (
    <section className="py-24 sm:py-32 border-b border-white/10 bg-[#0B0B0E]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-[#A1A1AA] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#CCFF00]" />
              <span>Foundation & Milestones</span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold text-white tracking-tight">
              Education & Milestones
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-sm sm:text-base text-[#A1A1AA] max-w-md font-normal">
            Rigorous engineering foundation at IIIT Kota paired with consistent academic excellence and product shipping.
          </p>
        </div>

        {/* 4 Metrics Badges */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          <div className="glass-panel rounded-2xl p-5 border border-white/10 space-y-1">
            <span className="text-[11px] font-mono text-[#71717A] uppercase">University GPA</span>
            <div className="text-2xl sm:text-3xl font-display font-bold text-[#CCFF00]">
              7.85 <span className="text-xs font-mono text-white/50">/ 10</span>
            </div>
            <p className="text-xs text-[#A1A1AA]">IIIT Kota B.Tech</p>
          </div>

          <div className="glass-panel rounded-2xl p-5 border border-white/10 space-y-1">
            <span className="text-[11px] font-mono text-[#71717A] uppercase">Senior Secondary</span>
            <div className="text-2xl sm:text-3xl font-display font-bold text-[#A78BFA]">
              94.8%
            </div>
            <p className="text-xs text-[#A1A1AA]">Class XII CBSE Board</p>
          </div>

          <div className="glass-panel rounded-2xl p-5 border border-white/10 space-y-1">
            <span className="text-[11px] font-mono text-[#71717A] uppercase">Industry Experience</span>
            <div className="text-2xl sm:text-3xl font-display font-bold text-white">
              2 Internships
            </div>
            <p className="text-xs text-[#A1A1AA]">Edusaint & TickYourList</p>
          </div>

          <div className="glass-panel rounded-2xl p-5 border border-white/10 space-y-1">
            <span className="text-[11px] font-mono text-[#71717A] uppercase">LeetCode Solved</span>
            <div className="text-2xl sm:text-3xl font-display font-bold text-[#38BDF8]">
              887
            </div>
            <p className="text-xs text-[#A1A1AA]">425 Medium · 125 Hard · Top 60.58%</p>
          </div>
        </div>

        {/* Education Dual Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* University Card */}
          <div className="glass-panel rounded-3xl p-7 sm:p-9 border border-white/10 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#CCFF00]">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white">
                    {PERSONAL_INFO.education.college}
                  </h3>
                  <span className="text-xs font-mono text-[#71717A]">
                    {PERSONAL_INFO.education.period}
                  </span>
                </div>
              </div>
              <span className="badge-lime text-[11px]">
                Current B.Tech
              </span>
            </div>

            <p className="text-sm text-[#D4D4D8]">
              {PERSONAL_INFO.education.degree}
            </p>

            <div className="pt-2 flex items-center justify-between text-xs font-mono text-[#A1A1AA]">
              <span>Cumulative GPA:</span>
              <strong className="text-white text-sm">{PERSONAL_INFO.education.gpa}</strong>
            </div>

            <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-[#A1A1AA] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#CCFF00] shrink-0" />
              <span>Available immediately for full-time joining · B.Tech ECE, graduating May 2027</span>
            </div>
          </div>

          {/* Schooling Card */}
          <div className="glass-panel rounded-3xl p-7 sm:p-9 border border-white/10 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#A78BFA]">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white">
                    {PERSONAL_INFO.education.school}
                  </h3>
                  <span className="text-xs font-mono text-[#71717A]">
                    Senior Secondary & Secondary (CBSE)
                  </span>
                </div>
              </div>
              <span className="badge-violet text-[11px]">
                Distinction
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2">
              {PERSONAL_INFO.education.grades.map((gr, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 space-y-1">
                  <span className="text-[10px] font-mono text-[#71717A] block">
                    {gr.standard}
                  </span>
                  <div className="text-xl font-display font-bold text-white">
                    {gr.score}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-[#A1A1AA] flex items-center gap-2">
              <Star className="w-4 h-4 text-[#A78BFA] shrink-0" />
              <span>Consistent top-percentile academic track record</span>
            </div>
          </div>

        </div>

        {/* Certifications */}
        <div className="mt-16 pt-10 border-t border-white/10">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#CCFF00]">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight">
                Certifications
              </h3>
              <p className="text-xs text-[#A1A1AA]">Internship certificates and competition participation</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CERTIFICATES.map((cert) => (
              <a
                key={cert.name}
                href={cert.url}
                target="_blank"
                rel="noreferrer"
                className="glass-panel rounded-2xl p-5 border border-white/10 flex items-start justify-between gap-3 hover:border-[#CCFF00]/40 transition-all group"
              >
                <div>
                  <span className="text-sm font-semibold text-white group-hover:text-[#CCFF00] transition-colors block">
                    {cert.name}
                  </span>
                  <span className="text-xs text-[#A1A1AA] block mt-1">
                    {cert.issuer} · {cert.detail}
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#71717A] group-hover:text-[#CCFF00] shrink-0 mt-0.5 transition-all" />
              </a>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
