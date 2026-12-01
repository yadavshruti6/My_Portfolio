import React from 'react';
import { ArrowUpRight, Code2, Trophy } from 'lucide-react';
import { CODING_PROFILES } from '../data/portfolioData';

export const CodingProfiles: React.FC = () => {
  const lc = CODING_PROFILES.leetcode;
  const others = [
    CODING_PROFILES.codeforces,
    CODING_PROFILES.codechef,
    CODING_PROFILES.hackerrank,
  ];

  return (
    <section id="coding" className="py-24 sm:py-32 border-b border-white/10 bg-[#0B0B0E]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-[#A1A1AA] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#CCFF00]" />
              <span>Problem Solving · Verified</span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold text-white tracking-tight">
              Coding Profiles
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-sm sm:text-base text-[#A1A1AA] max-w-md font-normal">
            Competitive programming and data structures &amp; algorithms practice, verified live on each platform.
          </p>
        </div>

        {/* LeetCode Hero Card */}
        <a
          href={lc.url}
          target="_blank"
          rel="noreferrer"
          className="block glass-panel rounded-3xl overflow-hidden shadow-2xl transition-all duration-300 hover:border-[#CCFF00]/40 group mb-6"
        >
          <div className="p-7 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#CCFF00]">
                  <Code2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-display font-bold text-white group-hover:text-[#CCFF00] transition-colors">
                    LeetCode
                  </h3>
                  <span className="text-xs font-mono text-[#71717A]">@{lc.handle}</span>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#CCFF00] text-[#0B0B0E] text-xs font-mono font-bold">
                <Trophy className="w-3.5 h-3.5" />
                Top {lc.topPercent} in contests
              </span>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                <span className="text-[11px] font-mono text-[#71717A] uppercase block">Problems Solved</span>
                <div className="text-3xl font-display font-bold text-[#CCFF00] mt-1">{lc.solved}</div>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                <span className="text-[11px] font-mono text-[#71717A] uppercase block">Easy / Medium / Hard</span>
                <div className="text-xl font-display font-bold text-white mt-2">
                  {lc.easy} <span className="text-[#71717A]">/</span> {lc.medium} <span className="text-[#71717A]">/</span> {lc.hard}
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                <span className="text-[11px] font-mono text-[#71717A] uppercase block">Contest Rating</span>
                <div className="text-3xl font-display font-bold text-white mt-1">{lc.contestRating}</div>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                <span className="text-[11px] font-mono text-[#71717A] uppercase block">View Profile</span>
                <div className="text-sm font-mono font-bold text-[#CCFF00] mt-2 flex items-center gap-1">
                  leetcode.com <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </div>

            <p className="text-xs text-[#A1A1AA] mt-5">
              {lc.note} · Primary language: C++
            </p>
          </div>
        </a>

        {/* Other Platforms */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {others.map((p) => (
            <a
              key={p.platform}
              href={p.url}
              target="_blank"
              rel="noreferrer"
              className="glass-panel rounded-2xl p-5 border border-white/10 flex items-center justify-between hover:border-[#CCFF00]/40 transition-all group"
            >
              <div>
                <span className="text-base font-semibold text-white group-hover:text-[#CCFF00] transition-colors block">
                  {p.platform}
                </span>
                <span className="text-xs font-mono text-[#71717A]">@{p.handle}</span>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#71717A] group-hover:text-[#CCFF00] transition-all" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
