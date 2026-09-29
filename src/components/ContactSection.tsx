import React, { useState } from 'react';
import { Phone, ArrowUpRight, Copy, Check, Send, Download, AlertCircle } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface ContactSectionProps {
  onOpenResume: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenResume }) => {
  const [copied, setCopied] = useState(false);
  
  // Contact Form State
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formEmail.trim() || !formMessage.trim()) {
      setFormError('Please fill out all fields before sending.');
      return;
    }
    if (!formEmail.includes('@') || !formEmail.includes('.')) {
      setFormError('Please provide a valid email address.');
      return;
    }
    setFormError('');

    // Open mailto with prefilled details directly from form
    const subject = encodeURIComponent(`Design Inquiry from ${formName} (Lokal)`);
    const body = encodeURIComponent(`Name: ${formName}\nEmail: ${formEmail}\n\nMessage:\n${formMessage}`);
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
    setFormSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 sm:py-36 border-b border-white/10 bg-[#0B0B0E] relative overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[400px] bg-[#CCFF00]/[0.03] blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-[#A1A1AA] mb-6">
          <span className="w-2 h-2 rounded-full bg-[#CCFF00] shadow-[0_0_8px_#CCFF00]" />
          <span>Available for 6-Month Onsite Internship in Bangalore</span>
        </div>

        {/* Large Headline */}
        <div className="max-w-4xl space-y-4 mb-16">
          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-display font-bold text-white tracking-tight leading-[1.05]">
            “Let’s create products <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#CCFF00] via-[#D4FF00] to-[#8B5CF6]">
              people love to use.”
            </span>
          </h2>

          <p className="text-base sm:text-xl text-[#A1A1AA] font-normal leading-relaxed max-w-2xl">
            Open to Product Design Internships and opportunities at the intersection of user experience and engineering craft.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left: Contact Info & Direct Channels */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Primary Email Card */}
            <div className="glass-panel rounded-3xl p-6 sm:p-7 border border-white/10 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[11px] font-mono text-[#71717A] uppercase tracking-wider block">
                  Direct Email
                </span>
                <a
                  href={`mailto:${PERSONAL_INFO.email}?subject=Product%20Design%20Internship%20Inquiry%20-%20Lokal`}
                  className="text-lg sm:text-xl font-medium text-white hover:text-[#CCFF00] transition-colors"
                >
                  {PERSONAL_INFO.email}
                </a>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-2.5 rounded-xl border border-white/15 text-[#A1A1AA] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  aria-label="Copy email"
                  title="Copy email to clipboard"
                >
                  {copied ? <Check className="w-4 h-4 text-[#CCFF00]" /> : <Copy className="w-4 h-4" />}
                </button>

                <a
                  href={`mailto:${PERSONAL_INFO.email}?subject=Product%20Design%20Internship%20Inquiry%20-%20Lokal`}
                  className="px-4 py-2.5 rounded-xl bg-[#CCFF00] text-[#0B0B0E] text-xs font-mono font-bold hover:bg-[#B8EE30] transition-all flex items-center gap-1.5 shadow-[0_0_15px_rgba(204,255,0,0.25)] cursor-pointer"
                >
                  <span>Send Email</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Direct Phone Card */}
            <div className="glass-panel rounded-3xl p-6 sm:p-7 border border-white/10 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[11px] font-mono text-[#71717A] uppercase tracking-wider block">
                  Telephone / WhatsApp
                </span>
                <a
                  href={`tel:${PERSONAL_INFO.phone}`}
                  className="text-lg sm:text-xl font-medium text-white hover:text-[#CCFF00] transition-colors"
                >
                  {PERSONAL_INFO.phone}
                </a>
              </div>

              <a
                href={`tel:${PERSONAL_INFO.phone}`}
                className="px-4 py-2.5 rounded-xl bg-white/[0.05] text-white text-xs font-mono font-medium hover:bg-white/10 border border-white/10 transition-colors flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
              >
                <Phone className="w-3.5 h-3.5 text-[#CCFF00]" />
                <span>Call Directly</span>
              </a>
            </div>

            {/* External Links & Resume Card */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="glass-panel p-4 rounded-2xl border border-white/10 flex items-center justify-between hover:border-white/30 transition-all group"
              >
                <div>
                  <span className="text-xs font-semibold text-white block">LinkedIn</span>
                  <span className="text-[10px] font-mono text-[#71717A]">shruti-yadav-57108a2a3</span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#71717A] group-hover:text-[#CCFF00] group-hover:translate-x-0.5 transition-all" />
              </a>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="glass-panel p-4 rounded-2xl border border-white/10 flex items-center justify-between hover:border-white/30 transition-all group"
              >
                <div>
                  <span className="text-xs font-semibold text-white block">GitHub</span>
                  <span className="text-[10px] font-mono text-[#71717A]">yadavshruti6</span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#71717A] group-hover:text-[#CCFF00] group-hover:translate-x-0.5 transition-all" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="glass-panel p-4 rounded-2xl border border-white/10 flex items-center justify-between hover:border-[#CCFF00]/40 transition-all group cursor-pointer text-left"
              >
                <div>
                  <span className="text-xs font-semibold text-[#CCFF00] block">Resume PDF</span>
                  <span className="text-[10px] font-mono text-[#71717A]">Download / View</span>
                </div>
                <Download className="w-3.5 h-3.5 text-[#CCFF00] group-hover:translate-y-0.5 transition-transform" />
              </button>
            </div>

          </div>

          {/* Right: Minimal, Accessible Contact Form */}
          <div className="lg:col-span-6 glass-panel rounded-3xl p-7 sm:p-9 border border-white/15 shadow-2xl">
            <h3 className="text-lg font-display font-bold text-white mb-2">
              Send a Direct Message
            </h3>
            <p className="text-xs text-[#A1A1AA] mb-6">
              Connect directly regarding the Lokal Product Design Intern opportunity or creative collaboration.
            </p>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-mono text-[#D4D4D8] block mb-1.5">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Design Lead @ Lokal"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0B0B0E] border border-white/15 text-xs text-white placeholder-white/30 font-mono focus:border-[#CCFF00] focus:ring-1 focus:ring-[#CCFF00]/30 transition-all"
                />
              </div>

              <div>
                <label className="text-xs font-mono text-[#D4D4D8] block mb-1.5">
                  Your Work Email *
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0B0B0E] border border-white/15 text-xs text-white placeholder-white/30 font-mono focus:border-[#CCFF00] focus:ring-1 focus:ring-[#CCFF00]/30 transition-all"
                />
              </div>

              <div>
                <label className="text-xs font-mono text-[#D4D4D8] block mb-1.5">
                  Message *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Hi Shruti, we'd like to discuss the Product Design Intern role..."
                  value={formMessage}
                  onChange={(e) => setFormMessage(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0B0B0E] border border-white/15 text-xs text-white placeholder-white/30 font-sans focus:border-[#CCFF00] focus:ring-1 focus:ring-[#CCFF00]/30 transition-all resize-none"
                />
              </div>

              {formError && (
                <div className="p-3 rounded-xl bg-red-950/40 border border-red-500/30 text-xs text-red-200 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              {formSubmitted && (
                <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-xs text-emerald-200 flex items-center gap-2">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>Email client opened with your message. Looking forward to speaking!</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-2xl bg-[#CCFF00] text-[#0B0B0E] font-mono text-xs font-bold hover:bg-[#B8EE30] transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(204,255,0,0.2)] cursor-pointer"
              >
                <span>Dispatch Email Message</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};
