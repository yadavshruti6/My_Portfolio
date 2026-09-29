import React from 'react';
import { X, Printer, ArrowLeft } from 'lucide-react';
import { PERSONAL_INFO, WORK_EXPERIENCE, PROJECTS } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/90 backdrop-blur-2xl animate-fade-in flex justify-center items-start p-2 sm:p-4 md:p-8"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl bg-[#121218] border border-white/15 rounded-3xl shadow-2xl overflow-hidden my-4 sm:my-8 text-[#F4F3EF] animate-scale-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Controls Bar */}
        <div className="sticky top-0 z-20 bg-[#121218]/95 backdrop-blur-md px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-white/10 text-[#A1A1AA] hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <span className="text-sm font-semibold font-mono text-white">
              Shruti_Yadav_Resume_Lokal.pdf
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 rounded-xl bg-[#CCFF00] text-[#0B0B0E] font-mono text-xs font-bold hover:bg-[#B8EE30] transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print / Save PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-white/10 text-[#A1A1AA] hover:text-[#CCFF00] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Clean, Professional Printable Resume Canvas */}
        <div id="printable-resume" className="p-6 sm:p-12 space-y-8 bg-[#0F0F14] text-[#F4F3EF]">
          
          {/* Header */}
          <div className="border-b border-white/10 pb-6">
            <h1 className="text-3xl font-display font-bold text-white tracking-tight">
              {PERSONAL_INFO.name}
            </h1>
            <p className="text-sm font-mono text-[#CCFF00] font-semibold mt-1">
              {PERSONAL_INFO.role} · IIIT Kota ’27
            </p>

            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs font-mono text-[#A1A1AA]">
              <span>📞 {PERSONAL_INFO.phone}</span>
              <span>✉️ {PERSONAL_INFO.email}</span>
              <span>📍 Kota / Bangalore, India</span>
              <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="text-[#CCFF00] underline">
                LinkedIn
              </a>
              <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="text-[#CCFF00] underline">
                GitHub
              </a>
            </div>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#CCFF00] font-semibold border-b border-white/10 pb-1">
              Education
            </h3>
            
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between text-xs">
              <div>
                <strong className="text-sm font-semibold text-white">
                  {PERSONAL_INFO.education.college}
                </strong>
                <p className="text-[#D4D4D8]">{PERSONAL_INFO.education.degree}</p>
              </div>
              <div className="font-mono text-[#A1A1AA] sm:text-right">
                <span>{PERSONAL_INFO.education.period}</span>
                <span className="block font-bold text-[#CCFF00]">CGPA: {PERSONAL_INFO.education.gpa}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between text-xs pt-1">
              <div>
                <strong className="text-sm font-semibold text-white">{PERSONAL_INFO.education.school}</strong>
                <p className="text-[#A1A1AA]">Senior Secondary (CBSE)</p>
              </div>
              <div className="font-mono text-[#A1A1AA]">
                Class XII: 94.8% · Class X: 93.6%
              </div>
            </div>
          </div>

          {/* Experience */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#CCFF00] font-semibold border-b border-white/10 pb-1">
              Internship Experience
            </h3>

            {WORK_EXPERIENCE.map((exp) => (
              <div key={exp.id} className="space-y-1.5 text-xs">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                  <div className="flex items-center gap-2">
                    <strong className="text-sm font-semibold text-white">{exp.company}</strong>
                    <span className="text-[#71717A]">·</span>
                    <span className="font-medium text-[#D4D4D8]">{exp.role}</span>
                  </div>
                  <span className="font-mono text-[#71717A]">{exp.period}</span>
                </div>
                <ul className="space-y-1 text-[#A1A1AA] list-disc list-inside">
                  {exp.highlights.map((h, i) => (
                    <li key={i} className="leading-relaxed">{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Key Projects */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#CCFF00] font-semibold border-b border-white/10 pb-1">
              Featured Case Studies & Applications
            </h3>

            {PROJECTS.map((proj) => (
              <div key={proj.id} className="space-y-1 text-xs">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                  <div className="flex items-center gap-2 flex-wrap">
                    <strong className="text-sm font-semibold text-white">
                      {proj.title}
                    </strong>
                    <span className="font-normal text-xs text-[#A1A1AA]">
                      ({proj.role.split('·')[0].trim()})
                    </span>
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#CCFF00] hover:underline font-mono text-[11px] inline-flex items-center gap-0.5"
                      >
                        [GitHub ↗]
                      </a>
                    )}
                  </div>
                  <span className="font-mono text-[11px] text-[#A78BFA]">
                    {proj.techStack?.slice(0, 3).join(', ')}
                  </span>
                </div>
                <p className="text-[#D4D4D8] leading-relaxed">
                  {proj.tagline}
                </p>
                <ul className="space-y-0.5 text-[#A1A1AA] list-disc list-inside">
                  {proj.metricsOrFacts.slice(0, 2).map((m, i) => (
                    <li key={i}>{m}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Technical & Design Toolkit */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#CCFF00] font-semibold border-b border-white/10 pb-1">
              Technical & Design Toolkit
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-mono">
              <div>
                <strong className="text-white">Product Design: </strong>
                <span className="text-[#A1A1AA]">Figma, User Flows, Wireframing, Prototyping, Visual Hierarchy, Design Systems, Interaction Design</span>
              </div>
              <div>
                <strong className="text-white">Frontend: </strong>
                <span className="text-[#A1A1AA]">React.js, Next.js, TypeScript, JavaScript, Tailwind CSS, Redux Toolkit</span>
              </div>
              <div>
                <strong className="text-white">Backend & DB: </strong>
                <span className="text-[#A1A1AA]">Python, Flask, Node.js, Express.js, MySQL, PostgreSQL, MongoDB, Prisma ORM, REST APIs</span>
              </div>
              <div>
                <strong className="text-white">AI/ML & Tools: </strong>
                <span className="text-[#A1A1AA]">scikit-learn, InsightFace, Git, GitHub, Postman, Docker, Render, Netlify</span>
              </div>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-[#14141E] border-t border-white/10 flex items-center justify-between">
          <span className="text-xs font-mono text-[#71717A]">
            Candidate for Product Design Intern · Lokal, Bangalore
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-white text-xs font-mono transition-colors cursor-pointer"
          >
            Done Reading
          </button>
        </div>

      </div>
    </div>
  );
};
