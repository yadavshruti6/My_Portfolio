import React, { useState, useEffect } from 'react';
import { ArrowDown, FileText, Send, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './icons/GithubIcon';
import { Scene3D } from './Scene3D';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  // Rotating Typewriter Effect
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = PERSONAL_INFO.typewriterRoles[roleIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting && displayText === currentRole) {
        setTimeout(() => setIsDeleting(true), 1400);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.typewriterRoles.length);
      } else {
        setDisplayText(
          isDeleting
            ? currentRole.substring(0, displayText.length - 1)
            : currentRole.substring(0, displayText.length + 1)
        );
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  const scrollToWork = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById('work');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-[92vh] flex flex-col justify-center pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden border-b border-white/10">
      
      {/* Background Cyber Grid & Ambient Lighting */}
      <div className="absolute inset-0 bg-grid-cyber opacity-70 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-[#CCFF00]/[0.04] blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[300px] bg-[#8B5CF6]/[0.05] blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
          
          {/* Left Column: Hero Narrative & Interactive CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6">
            
            {/* Top Availability Eyebrow */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-[#A1A1AA]">
              <span className="w-2 h-2 rounded-full bg-[#CCFF00] shadow-[0_0_8px_#CCFF00]" />
              <span>Available immediately for full-time roles · Open to relocate</span>
            </div>

            {/* Candidate Name & Title */}
            <div>
              <p className="text-xs sm:text-sm font-mono tracking-widest uppercase text-[#71717A] mb-2">
                {PERSONAL_INFO.name}
              </p>
              
              <h1 className="text-4xl sm:text-6xl lg:text-6.5xl font-display font-bold text-white tracking-tight leading-[1.08]">
                Building real <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#F4F3EF] to-[#A1A1AA]">
                  software.
                </span> <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#CCFF00] via-[#D4FF00] to-[#8B5CF6]">
                  Shipping
                </span> it to production.
              </h1>
            </div>

            {/* Rotating Typewriter Role */}
            <div className="flex items-center gap-2 font-mono text-sm sm:text-base text-[#A1A1AA]">
              <span className="text-[#71717A]">// Role:</span>
              <span className="text-[#CCFF00] font-semibold font-mono border-b border-[#CCFF00]/40 pb-0.5">
                {displayText}
              </span>
              <span className="w-2 h-4 bg-[#CCFF00] animate-pulse inline-block" />
            </div>

            {/* Subtitle & Supporting Text */}
            <p className="text-sm font-mono text-[#CCFF00]/90">
              {PERSONAL_INFO.subtagline}
            </p>

            <p className="text-base sm:text-lg text-[#A1A1AA] max-w-2xl leading-relaxed">
              “{PERSONAL_INFO.heroDescription}”
            </p>

            {/* Triple CTAs */}
            <div className="flex items-center gap-3 sm:gap-4 flex-wrap pt-2">
              <a
                href="#work"
                onClick={scrollToWork}
                className="px-6 py-3.5 rounded-2xl bg-[#CCFF00] text-[#0B0B0E] font-mono text-xs sm:text-sm font-bold hover:bg-[#B8EE30] transition-all flex items-center gap-2 shadow-[0_0_25px_rgba(204,255,0,0.3)] hover:scale-102 cursor-pointer"
              >
                <span>Explore My Work</span>
                <ArrowDown className="w-4 h-4 text-[#0B0B0E]" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="px-5 py-3.5 rounded-2xl bg-white/[0.05] border border-white/15 text-white font-mono text-xs sm:text-sm font-medium hover:bg-white/10 hover:border-white/30 transition-all flex items-center gap-2 cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[#A1A1AA]" />
                <span>View Resume</span>
              </button>

              <a
                href="#contact"
                onClick={scrollToContact}
                className="px-5 py-3.5 rounded-2xl bg-transparent border border-white/10 text-[#A1A1AA] font-mono text-xs sm:text-sm hover:text-white hover:border-[#CCFF00]/50 transition-all flex items-center gap-2 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Let's Connect</span>
              </a>
            </div>

            {/* Quick Social & Verified Presence Links */}
            <div className="flex items-center gap-3 pt-1 text-xs font-mono">
              <span className="text-[#71717A]">Profiles:</span>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 hover:border-[#CCFF00]/40 text-[#D4D4D8] hover:text-[#CCFF00] transition-all"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3 text-[#71717A]" />
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 hover:border-[#CCFF00]/40 text-[#D4D4D8] hover:text-[#CCFF00] transition-all"
              >
                <GithubIcon className="w-3.5 h-3.5 text-[#CCFF00]" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3 h-3 text-[#71717A]" />
              </a>
            </div>

          </div>

          {/* Right Column: Interactive 3D Canvas & LeetCode Card Overlay */}
          <div className="lg:col-span-5 relative w-full flex items-center justify-center">
            
            {/* Three.js Interactive 3D Canvas */}
            <Scene3D />

            {/* Floating Glassmorphism LeetCode Card Overlay */}
            <div className="absolute -bottom-4 right-2 sm:right-6 glass-panel rounded-2xl p-4 sm:p-5 shadow-2xl max-w-[280px] sm:max-w-[310px] space-y-3 pointer-events-auto border border-white/15 animate-fade-in">
              <div className="flex items-center justify-between text-[11px] font-mono pb-2 border-b border-white/10">
                <span className="flex items-center gap-1.5 text-[#CCFF00]">
                  <span className="w-2 h-2 rounded-full bg-[#CCFF00] shadow-[0_0_6px_#CCFF00]" />
                  LeetCode · 887 solved
                </span>
                <span className="text-[#71717A]">Top 60.58%</span>
              </div>

              <div className="space-y-1">
                <h5 className="text-xs font-semibold text-white">
                  425 Medium · 125 Hard · Contest rating 1,455
                </h5>
                <p className="text-[11px] text-[#A1A1AA] leading-snug">
                  Data structures &amp; algorithms in C++ — 1,408 submissions in the past year.
                </p>
              </div>

              <div className="flex items-center justify-between pt-1 text-[10px] font-mono text-[#71717A]">
                <span>Primary language: C++</span>
                <span className="text-[#A78BFA]">DSA · Verified</span>
              </div>
            </div>

          </div>

        </div>

        {/* Scroll Indicator */}
        <div className="pt-12 sm:pt-16 flex items-center justify-between text-xs font-mono text-[#71717A] border-t border-white/5 mt-8">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#CCFF00]" />
            <span>Software Engineer · Full-Stack Developer</span>
          </div>
          <a
            href="#work"
            onClick={scrollToWork}
            className="flex items-center gap-2 hover:text-[#CCFF00] transition-colors cursor-pointer"
          >
            <span>Scroll to explore projects</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </a>
        </div>

      </div>
    </section>
  );
};
