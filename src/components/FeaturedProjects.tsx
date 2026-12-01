import React, { useState } from 'react';
import { ArrowUpRight, Check, AlertCircle, Droplets, Thermometer, ShieldCheck, Clock, UserCheck, FileText, Camera } from 'lucide-react';
import { GithubIcon } from './icons/GithubIcon';
import { PROJECTS } from '../data/portfolioData';
import type { Project } from '../types/portfolio';

interface FeaturedProjectsProps {
  onSelectProject: (project: Project) => void;
}

export const FeaturedProjects: React.FC<FeaturedProjectsProps> = ({ onSelectProject }) => {
  const [trelloCheckDone, setTrelloCheckDone] = useState(false);

  return (
    <section id="work" className="py-24 sm:py-32 border-b border-white/10 bg-[#0B0B0E]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-[#A1A1AA] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#CCFF00]" />
              <span>Featured Engineering Projects</span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold text-white tracking-tight">
              Featured Work
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-sm sm:text-base text-[#A1A1AA] max-w-md font-normal">
            Full-stack projects I designed and engineered end to end — with live deployments, real backends, and production code.
          </p>
        </div>

        {/* 3 Featured Case Studies Cards */}
        <div className="space-y-20 lg:space-y-28">
          {PROJECTS.map((project) => {
            return (
              <article
                key={project.id}
                className="glass-panel rounded-3xl overflow-hidden shadow-2xl transition-all duration-300 hover:border-white/20 group"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                  
                  {/* Left Column: Context, Problem, Roles, and Facts */}
                  <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10 bg-[#121218]/50">
                    <div>
                      {/* Project Header Meta */}
                      <div className="flex items-center justify-between mb-6">
                        <span className="font-mono text-2xl sm:text-3xl font-light text-[#71717A] group-hover:text-[#CCFF00] transition-colors">
                          {project.number}
                        </span>
                        <div className="flex items-center gap-2">
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 hover:border-white/25 text-[#D4D4D8] hover:text-[#CCFF00] text-[11px] font-mono transition-all"
                              title="View GitHub Repository"
                            >
                              <GithubIcon className="w-3.5 h-3.5 text-[#CCFF00]" />
                              <span>GitHub</span>
                              <ArrowUpRight className="w-3 h-3 text-[#A1A1AA]" />
                            </a>
                          )}
                          <span className="badge-lime text-[11px]">
                            {project.role.split('·')[0].trim()}
                          </span>
                        </div>
                      </div>

                      {/* Title & Subtitle */}
                      <h3 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight group-hover:text-[#CCFF00] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#A1A1AA] mt-2 font-normal leading-relaxed">
                        {project.subtitle}
                      </p>

                      {/* Problem Statement Box */}
                      <div className="mt-5 p-4 rounded-2xl bg-white/[0.02] border border-white/10 text-xs text-[#D4D4D8] leading-relaxed">
                        <span className="font-mono font-semibold text-[#CCFF00] block mb-1">
                          Core Problem Solved:
                        </span>
                        {project.problemStatement}
                      </div>

                      {/* Target Persona Snapshot */}
                      {project.targetUsers && (
                        <div className="mt-4 p-3.5 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-[#A1A1AA]">
                          <span className="font-mono text-[10px] text-[#71717A] uppercase tracking-wider block mb-1">
                            Primary User Persona:
                          </span>
                          <p className="font-medium text-white">
                            {project.targetUsers[0].persona} — {project.targetUsers[0].role}
                          </p>
                          <p className="text-[11px] italic text-[#A1A1AA] mt-1">
                            {project.targetUsers[0].quote}
                          </p>
                        </div>
                      )}

                      {/* Technical & Design Specs */}
                      <div className="mt-6 space-y-3 pt-5 border-t border-white/10 text-xs font-mono">
                        <div>
                          <span className="text-[11px] text-[#71717A] uppercase tracking-wider block mb-1.5">
                            Tools & Frameworks:
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {project.tools.slice(0, 4).map((t, idx) => (
                              <span
                                key={idx}
                                className="px-2.5 py-1 rounded-md bg-white/[0.04] text-[#D4D4D8] text-[11px] border border-white/10"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="pt-2">
                          <span className="text-[11px] text-[#71717A] uppercase tracking-wider block mb-1.5">
                            Verified Implementations:
                          </span>
                          <ul className="space-y-1 text-[11px] text-[#A1A1AA]">
                            {project.metricsOrFacts.slice(0, 2).map((fact, idx) => (
                              <li key={idx} className="flex items-start gap-1.5">
                                <span className="text-[#CCFF00] font-bold">•</span>
                                <span>{fact}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* CTA Trigger Buttons */}
                    <div className="mt-8 pt-5 border-t border-white/10 space-y-2.5">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="w-full py-3.5 px-5 rounded-2xl bg-[#CCFF00] text-[#0B0B0E] font-mono text-xs sm:text-sm font-bold flex items-center justify-between hover:bg-[#B8EE30] transition-all group/btn cursor-pointer shadow-[0_0_20px_rgba(204,255,0,0.2)]"
                      >
                        <span>Explore Full Case Study</span>
                        <div className="flex items-center gap-1 group-hover/btn:translate-x-1 transition-transform">
                          <span>Read Journey</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </div>
                      </button>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="w-full py-3 px-4 rounded-2xl bg-[#CCFF00] hover:bg-[#B8EE30] text-[#0B0B0E] font-mono text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-[0_0_20px_rgba(204,255,0,0.2)]"
                        >
                          <span>Open Live Demo</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="w-full py-3 px-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-white/20 text-[#D4D4D8] hover:text-white font-mono text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer group/gh"
                        >
                          <GithubIcon className="w-4 h-4 text-[#CCFF00]" />
                          <span>View Source Code on GitHub</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#71717A] group-hover/gh:text-[#CCFF00] transition-transform group-hover/gh:translate-x-0.5 group-hover/gh:-translate-y-0.5" />
                        </a>
                      )}

                      {project.disclaimer && (
                        <p className="mt-2 text-[10px] font-mono text-[#71717A] leading-tight">
                          * {project.disclaimer}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Right Column: Original, Realistic Product UI Visuals */}
                  <div className="lg:col-span-7 bg-[#0F0F14] p-6 sm:p-10 flex flex-col justify-center relative overflow-hidden">
                    
                    <div className="w-full bg-[#121218] border border-white/10 rounded-2xl p-4 sm:p-6 shadow-2xl relative transition-transform duration-300 group-hover:-translate-y-1">
                      
                      {/* Window Header */}
                      <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-white/10">
                        <div className="flex items-center gap-2">
                          <div className="flex gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                          </div>
                          <span className="text-[11px] font-mono text-[#71717A] ml-2">
                            {project.title.toLowerCase().replace(/\s+/g, '-')}.app
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-mono text-[#A1A1AA] hover:text-[#CCFF00] transition-colors"
                              title="Open GitHub Repository"
                            >
                              <GithubIcon className="w-3 h-3 text-[#CCFF00]" />
                              <span>Code</span>
                              <ArrowUpRight className="w-2.5 h-2.5" />
                            </a>
                          )}
                          <span className="badge-lime text-[10px]">
                            Interactive Specimen
                          </span>
                        </div>
                      </div>

                      {/* High-Fidelity Production UI Mockup Image */}
                      {project.image && (
                        <div
                          onClick={() => onSelectProject(project)}
                          className="relative rounded-xl overflow-hidden border border-white/10 mb-4 group/screen cursor-pointer shadow-xl bg-[#0B0B0E]"
                          title="Click to explore full case study"
                        >
                          <img
                            src={project.image}
                            alt={`${project.title} High-Fidelity UI`}
                            className="w-full h-auto object-cover group-hover/screen:scale-102 transition-transform duration-500 max-h-[290px]"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0E]/85 via-transparent to-transparent opacity-0 group-hover/screen:opacity-100 transition-opacity flex items-end justify-between p-3">
                            <span className="text-xs font-mono text-[#CCFF00] font-semibold flex items-center gap-1.5">
                              <span>Open Case Study Journey</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </span>
                            <span className="badge-lime text-[10px]">
                              Inspect Decisions
                            </span>
                          </div>
                        </div>
                      )}

                      {/* --- PREVIEW 01: AgriSense AI Dashboard --- */}
                      {project.previewType === 'agri' && (
                        <div className="space-y-4">
                          {/* Top Bar */}
                          <div className="bg-[#181822] p-3 rounded-xl border border-white/10 flex items-center justify-between text-xs">
                            <div className="flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full bg-[#CCFF00] shadow-[0_0_6px_#CCFF00]" />
                              <span className="font-semibold text-white">Plot 04 · Wheat Field Telemetry</span>
                            </div>
                            <span className="px-2 py-0.5 rounded-full bg-[#10B981]/20 text-[#10B981] text-[10px] font-mono font-medium border border-[#10B981]/30">
                              ESP32 Live Telemetry
                            </span>
                          </div>

                          {/* Actionable Priority Card */}
                          <div className="bg-gradient-to-br from-[#1C2014] to-[#14181E] rounded-xl p-4.5 border border-[#CCFF00]/30 space-y-2.5 shadow-lg">
                            <div className="flex items-center justify-between">
                              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-[#CCFF00]">
                                <AlertCircle className="w-3.5 h-3.5" />
                                Recommended Action Today
                              </span>
                              <span className="text-[10px] font-mono text-[#A1A1AA]">Optimal window: 6 PM</span>
                            </div>

                            <h4 className="text-sm font-semibold text-white leading-snug">
                              Initiate drip irrigation for North Plot (45 minutes)
                            </h4>
                            
                            <p className="text-xs text-[#A1A1AA] leading-relaxed">
                              Soil moisture at root depth dropped to 28%. Rain forecasted in 4 days, but immediate hydration prevents stress during flowering phase.
                            </p>

                            <div className="pt-2 flex items-center justify-between border-t border-white/10 text-xs">
                              <span className="text-[11px] text-[#10B981] font-medium flex items-center gap-1">
                                <ShieldCheck className="w-3.5 h-3.5" />
                                Expected water savings: ~1,800L
                              </span>
                              <span className="px-3 py-1 rounded-lg bg-[#CCFF00] text-[#0B0B0E] text-[11px] font-bold font-mono">
                                Confirm Schedule
                              </span>
                            </div>
                          </div>

                          {/* Telemetry Gauges */}
                          <div className="grid grid-cols-2 gap-3">
                            <div className="bg-[#181822] p-3 rounded-xl border border-white/10 space-y-1.5">
                              <div className="flex items-center justify-between text-xs text-[#A1A1AA]">
                                <span className="flex items-center gap-1 text-[11px]">
                                  <Droplets className="w-3 h-3 text-[#38BDF8]" />
                                  Soil Moisture
                                </span>
                                <span className="text-[10px] font-mono text-[#10B981]">Optimal</span>
                              </div>
                              <div className="text-base font-bold text-white font-mono">64% RH</div>
                              <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                                <div className="h-full bg-[#38BDF8] w-3/5" />
                              </div>
                            </div>

                            <div className="bg-[#181822] p-3 rounded-xl border border-white/10 space-y-1.5">
                              <div className="flex items-center justify-between text-xs text-[#A1A1AA]">
                                <span className="flex items-center gap-1 text-[11px]">
                                  <Thermometer className="w-3 h-3 text-[#F87171]" />
                                  Soil Temp
                                </span>
                                <span className="text-[10px] font-mono text-white">Normal</span>
                              </div>
                              <div className="text-base font-bold text-white font-mono">23.5° C</div>
                              <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                                <div className="h-full bg-[#F87171] w-1/2" />
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* --- PREVIEW 02: Trelloban Kanban Interface --- */}
                      {project.previewType === 'kanban' && (
                        <div className="space-y-4">
                          {/* Kanban Board Top Bar */}
                          <div className="flex items-center justify-between bg-[#181822] p-3 rounded-xl border border-white/10 text-xs">
                            <div className="flex items-center gap-2.5">
                              <span className="font-semibold text-white">Sprint 04 · Design Tokens</span>
                              <span className="text-[10px] font-mono bg-white/[0.06] px-2 py-0.5 rounded text-[#A1A1AA]">
                                12 Active Tasks
                              </span>
                            </div>
                            <div className="flex items-center -space-x-1.5">
                              <div className="w-6 h-6 rounded-full bg-[#CCFF00] text-[#0B0B0E] text-[10px] font-mono flex items-center justify-center font-bold ring-2 ring-[#121218]">
                                SY
                              </div>
                              <div className="w-6 h-6 rounded-full bg-[#8B5CF6] text-white text-[10px] font-mono flex items-center justify-center font-bold ring-2 ring-[#121218]">
                                PM
                              </div>
                              <div className="w-6 h-6 rounded-full bg-white/20 text-white text-[10px] font-mono flex items-center justify-center font-bold ring-2 ring-[#121218]">
                                +3
                              </div>
                            </div>
                          </div>

                          {/* Two Column Grid */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            
                            {/* Column 1: In Progress */}
                            <div className="bg-[#181822]/80 rounded-xl p-3 border border-white/10 space-y-3">
                              <div className="flex items-center justify-between text-xs font-semibold text-white pb-1 border-b border-white/10">
                                <span className="flex items-center gap-1.5">
                                  <span className="w-2 h-2 rounded-full bg-[#CCFF00]" />
                                  In Progress
                                </span>
                                <span className="text-[10px] font-mono text-[#71717A]">2</span>
                              </div>

                              {/* Interactive Card */}
                              <div className="bg-[#121218] rounded-xl p-3 border border-white/10 shadow-xs space-y-2.5">
                                <div className="flex items-center justify-between">
                                  <span className="badge-lime text-[9px]">
                                    UX Flow
                                  </span>
                                  <span className="text-[10px] font-mono text-[#71717A]">#TB-42</span>
                                </div>
                                <h5 className="text-xs font-semibold text-white leading-snug">
                                  Standardize drag & drop ghost feedback
                                </h5>

                                {/* Checklist Toggle inside Card */}
                                <div
                                  onClick={() => setTrelloCheckDone(!trelloCheckDone)}
                                  className="p-2 rounded-lg bg-white/[0.03] border border-white/10 flex items-center justify-between text-[11px] cursor-pointer hover:border-white/20 transition-colors"
                                >
                                  <div className="flex items-center gap-2">
                                    <div className={`w-3.5 h-3.5 rounded flex items-center justify-center border ${trelloCheckDone ? 'bg-[#CCFF00] border-[#CCFF00] text-[#0B0B0E]' : 'border-white/30'}`}>
                                      {trelloCheckDone && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                                    </div>
                                    <span className={trelloCheckDone ? 'line-through text-[#71717A]' : 'text-[#D4D4D8]'}>
                                      Audit ghost bounds
                                    </span>
                                  </div>
                                  <span className="text-[9px] font-mono text-[#CCFF00]">
                                    {trelloCheckDone ? '2/2' : '1/2'}
                                  </span>
                                </div>

                                <div className="flex items-center justify-between pt-1 text-[11px] text-[#A1A1AA]">
                                  <span className="flex items-center gap-1 text-[10px]">
                                    <Clock className="w-3 h-3 text-[#71717A]" />
                                    Due Today
                                  </span>
                                  <div className="w-5 h-5 rounded-full bg-[#CCFF00] text-[#0B0B0E] text-[9px] font-mono flex items-center justify-center font-bold">
                                    SY
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Column 2: Audit Stream */}
                            <div className="bg-[#181822]/80 rounded-xl p-3 border border-white/10 space-y-3">
                              <div className="flex items-center justify-between text-xs font-semibold text-white pb-1 border-b border-white/10">
                                <span className="flex items-center gap-1.5">
                                  <span className="w-2 h-2 rounded-full bg-[#8B5CF6]" />
                                  Audit Trail
                                </span>
                                <span className="text-[10px] font-mono text-[#71717A]">Sync</span>
                              </div>

                              <div className="bg-[#121218] rounded-xl p-3 border border-white/10 space-y-2 text-xs">
                                <span className="text-[10px] font-mono text-[#71717A] uppercase tracking-wider block">
                                  Real-Time Activity
                                </span>
                                
                                <div className="space-y-2 text-[11px]">
                                  <div className="flex items-start gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#CCFF00] mt-1.5 shrink-0" />
                                    <p className="text-[#A1A1AA] leading-snug">
                                      <strong className="text-white">Shruti Y.</strong> updated checklist on <span className="font-mono text-[10px]">#TB-42</span>
                                    </p>
                                  </div>
                                  <div className="flex items-start gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6] mt-1.5 shrink-0" />
                                    <p className="text-[#A1A1AA] leading-snug">
                                      <strong className="text-white">Shruti Y.</strong> linked Prisma relational schema
                                    </p>
                                  </div>
                                </div>

                                <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-[#71717A]">
                                  <span>WebSockets Connected</span>
                                  <span className="text-[#CCFF00]">● Online</span>
                                </div>
                              </div>
                            </div>

                          </div>
                        </div>
                      )}

                      {/* --- PREVIEW 03: Smart Attendance System --- */}
                      {project.previewType === 'attendance' && (
                        <div className="space-y-4">
                          {/* Top Bar */}
                          <div className="bg-[#181822] p-3 rounded-xl border border-white/10 flex items-center justify-between text-xs">
                            <div className="flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full bg-[#CCFF00]" />
                              <span className="font-semibold text-white">Lecture Hall B-201 · ECE Lecture</span>
                            </div>
                            <span className="badge-violet text-[10px]">
                              InsightFace 512D
                            </span>
                          </div>

                          {/* Camera Frame Preview */}
                          <div className="relative bg-[#000000] rounded-2xl p-6 border border-white/15 overflow-hidden text-center space-y-3">
                            <div className="w-32 h-36 mx-auto rounded-xl border-2 border-dashed border-[#CCFF00] flex flex-col items-center justify-center relative shadow-[0_0_20px_rgba(204,255,0,0.2)]">
                              <Camera className="w-8 h-8 text-[#CCFF00] mb-1 animate-pulse" />
                              <span className="text-[10px] font-mono text-[#CCFF00]">0.3s Match</span>

                              {/* Corner Alignment Markers */}
                              <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#CCFF00]" />
                              <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#CCFF00]" />
                              <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[#CCFF00]" />
                              <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[#CCFF00]" />
                            </div>

                            <div className="space-y-1">
                              <h5 className="text-sm font-semibold text-white flex items-center justify-center gap-1.5">
                                <UserCheck className="w-4 h-4 text-[#CCFF00]" />
                                <span>Aarav Gupta (Roll: 2023BEC042)</span>
                              </h5>
                              <p className="text-[11px] font-mono text-[#A1A1AA]">
                                Attendance Recorded: <strong className="text-[#CCFF00]">88.5%</strong> (Safe Threshold)
                              </p>
                            </div>
                          </div>

                          {/* Quick Admin Count */}
                          <div className="p-2.5 rounded-xl bg-[#181822] border border-white/10 flex items-center justify-between text-xs font-mono">
                            <span className="text-[#A1A1AA]">Active Headcount:</span>
                            <span className="text-[#CCFF00] font-bold">114 / 120 Present</span>
                            <span className="text-[#A78BFA] cursor-pointer hover:underline flex items-center gap-1">
                              <FileText className="w-3 h-3" />
                              CSV Export
                            </span>
                          </div>
                        </div>
                      )}

                      {/* Bottom Micro Banner */}
                      <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-[#71717A]">
                        <span className="font-mono text-[10px]">
                          Click to inspect full personas, flows & screens
                        </span>
                        <div className="flex items-center gap-1 text-[#CCFF00] font-mono text-[11px]">
                          <span>Read Case Study</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </div>
                      </div>

                    </div>
                  </div>

                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
};
