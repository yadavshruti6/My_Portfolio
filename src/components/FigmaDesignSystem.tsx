import React, { useState } from 'react';
import { MousePointer, Square, Frame, Type, Play, Check, AlertCircle, CheckCircle2, GripVertical } from 'lucide-react';

export const FigmaDesignSystem: React.FC = () => {
  const [wireframeMode, setWireframeMode] = useState(false);
  const [buttonState, setButtonState] = useState<'default' | 'hover' | 'pressed' | 'disabled'>('default');
  const [inputState, setInputState] = useState<'default' | 'focused' | 'error' | 'success'>('default');
  const [inputValue, setInputValue] = useState('shruti.design@lokal.in');
  const [taskCompleted, setTaskCompleted] = useState(false);

  return (
    <section id="toolkit" className="py-24 sm:py-32 border-b border-white/10 bg-[#0B0B0E] relative overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/3 w-[600px] h-[400px] bg-[#CCFF00]/[0.02] blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-[#A1A1AA] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#CCFF00]" />
              <span>Inside My Design Toolkit</span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold text-white tracking-tight">
              Figma & Design System
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-sm sm:text-base text-[#A1A1AA] max-w-md font-normal">
            A live, tokenized design system workspace demonstrating atomic components, variant states, wireframe transformations, and 8pt spatial rhythm.
          </p>
        </div>

        {/* Figma-Inspired Workspace Canvas Frame */}
        <div className="glass-panel rounded-3xl border border-white/15 overflow-hidden shadow-2xl">
          
          {/* Figma Workspace Top Bar */}
          <div className="bg-[#14141E] px-4 py-3 border-b border-white/10 flex items-center justify-between text-xs font-mono">
            {/* Tools Left */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 bg-white/[0.05] p-1 rounded-lg border border-white/10">
                <button className="p-1.5 rounded hover:bg-white/10 text-[#CCFF00]" title="Move Tool">
                  <MousePointer className="w-3.5 h-3.5" />
                </button>
                <button className="p-1.5 rounded hover:bg-white/10 text-[#A1A1AA]" title="Frame Tool">
                  <Frame className="w-3.5 h-3.5" />
                </button>
                <button className="p-1.5 rounded hover:bg-white/10 text-[#A1A1AA]" title="Rectangle Tool">
                  <Square className="w-3.5 h-3.5" />
                </button>
                <button className="p-1.5 rounded hover:bg-white/10 text-[#A1A1AA]" title="Text Tool">
                  <Type className="w-3.5 h-3.5" />
                </button>
              </div>

              <span className="text-[#71717A] hidden sm:inline">|</span>
              <span className="text-white hidden sm:inline font-semibold">
                Lokal_Design_System_v2.fig
              </span>
            </div>

            {/* Viewport Zoom & Mode Switcher */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Wireframe vs Hi-Fi Toggle */}
              <div className="flex items-center p-1 rounded-xl bg-white/[0.05] border border-white/10">
                <button
                  onClick={() => setWireframeMode(false)}
                  className={`px-3 py-1 rounded-lg text-[11px] font-mono transition-all cursor-pointer ${
                    !wireframeMode
                      ? 'bg-[#CCFF00] text-[#0B0B0E] font-bold shadow-xs'
                      : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  High-Fidelity
                </button>
                <button
                  onClick={() => setWireframeMode(true)}
                  className={`px-3 py-1 rounded-lg text-[11px] font-mono transition-all cursor-pointer ${
                    wireframeMode
                      ? 'bg-white text-[#0B0B0E] font-bold shadow-xs'
                      : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  Wireframe Mode
                </button>
              </div>

              <span className="px-2.5 py-1 rounded-lg bg-white/[0.04] text-[#71717A] text-[11px] hidden md:inline">
                100%
              </span>

              <button className="p-1.5 rounded-lg bg-[#CCFF00]/15 text-[#CCFF00] border border-[#CCFF00]/30 hover:bg-[#CCFF00]/25 transition-colors cursor-pointer">
                <Play className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Interactive Workspace Body */}
          <div className={`p-6 sm:p-10 transition-all ${wireframeMode ? 'bg-[#0E0E12] font-mono' : 'bg-[#0B0B0E]'}`}>
            
            {/* Rulers / Canvas Coordinates Header */}
            <div className="flex items-center justify-between pb-6 mb-8 border-b border-white/10 text-xs font-mono text-[#71717A]">
              <span>X: 1280px · Y: 720px · 8pt Grid</span>
              <span className="text-[#CCFF00]">
                {wireframeMode ? '// Wireframe Blueprint View' : '● Live Production Specimen'}
              </span>
            </div>

            {/* Visual Design System Overview Sheet Image */}
            <div className="rounded-2xl overflow-hidden border border-white/10 mb-8 shadow-2xl relative group bg-[#121218]">
              <img
                src="/images/figma-system.jpg"
                alt="Figma Design System Architecture & Tokens"
                className="w-full h-auto object-cover max-h-[380px] group-hover:scale-101 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute top-3 left-3 flex items-center gap-2">
                <span className="badge-lime text-[11px] backdrop-blur-md">
                  Design Tokens & Component Architecture
                </span>
                <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] font-mono text-white/80 border border-white/10">
                  Figma Component Sheet
                </span>
              </div>
            </div>

            {/* 3 Interactive Specimen Columns */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* SPECIMEN 01: Buttons & Interactive Feedback */}
              <div className="glass-panel rounded-2xl p-6 border border-white/10 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <h4 className="text-sm font-semibold text-white">
                    Buttons & State Machine
                  </h4>
                  <span className="text-[10px] font-mono text-[#71717A]">atom.button</span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {(['default', 'hover', 'pressed', 'disabled'] as const).map((st) => (
                    <button
                      key={st}
                      onClick={() => setButtonState(st)}
                      className={`px-2.5 py-1 text-[11px] font-mono rounded-lg border transition-all cursor-pointer capitalize ${
                        buttonState === st
                          ? 'bg-[#CCFF00] text-[#0B0B0E] border-[#CCFF00] font-bold'
                          : 'bg-white/[0.04] text-[#A1A1AA] border-white/10'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>

                <div className="p-6 rounded-xl bg-[#14141E] border border-white/10 flex items-center justify-center min-h-[120px]">
                  <button
                    disabled={buttonState === 'disabled'}
                    className={`px-5 py-2.5 rounded-xl font-mono text-xs font-bold transition-all duration-150 flex items-center gap-2 ${
                      wireframeMode
                        ? 'border-2 border-dashed border-white/40 text-white bg-transparent'
                        : buttonState === 'default'
                        ? 'bg-[#CCFF00] text-[#0B0B0E] shadow-[0_0_15px_rgba(204,255,0,0.2)]'
                        : buttonState === 'hover'
                        ? 'bg-[#B8EE30] text-[#0B0B0E] -translate-y-0.5 shadow-[0_0_25px_rgba(204,255,0,0.4)]'
                        : buttonState === 'pressed'
                        ? 'bg-[#99CC00] text-[#0B0B0E] scale-95'
                        : 'bg-white/10 text-white/30 border border-white/10 cursor-not-allowed'
                    }`}
                  >
                    <span>{wireframeMode ? '[BTN_PRIMARY]' : 'Confirm Booking'}</span>
                    <Check className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="text-[11px] font-mono text-[#71717A] flex justify-between">
                  <span>Variant State:</span>
                  <span className="text-[#CCFF00] font-bold">{buttonState}</span>
                </div>
              </div>

              {/* SPECIMEN 02: Input Fields & Microcopy */}
              <div className="glass-panel rounded-2xl p-6 border border-white/10 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <h4 className="text-sm font-semibold text-white">
                    Input & Validation State
                  </h4>
                  <span className="text-[10px] font-mono text-[#71717A]">atom.input</span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {(['default', 'focused', 'error', 'success'] as const).map((st) => (
                    <button
                      key={st}
                      onClick={() => setInputState(st)}
                      className={`px-2.5 py-1 text-[11px] font-mono rounded-lg border transition-all cursor-pointer capitalize ${
                        inputState === st
                          ? 'bg-[#8B5CF6] text-white border-[#8B5CF6] font-bold'
                          : 'bg-white/[0.04] text-[#A1A1AA] border-white/10'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>

                <div className="p-5 rounded-xl bg-[#14141E] border border-white/10 space-y-2 min-h-[120px]">
                  <label className="text-xs font-semibold text-white block">
                    {wireframeMode ? '// input_email_label' : 'Candidate Email'}
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      className={`w-full px-3.5 py-2 rounded-xl text-xs bg-[#0B0B0E] border font-mono transition-all ${
                        wireframeMode
                          ? 'border-dashed border-white/40 text-white'
                          : inputState === 'default'
                          ? 'border-white/20 text-white'
                          : inputState === 'focused'
                          ? 'border-[#CCFF00] ring-2 ring-[#CCFF00]/20 text-white'
                          : inputState === 'error'
                          ? 'border-red-500 bg-red-950/20 text-red-200'
                          : 'border-emerald-500 bg-emerald-950/20 text-emerald-200'
                      }`}
                    />
                    {inputState === 'error' && (
                      <AlertCircle className="w-4 h-4 text-red-400 absolute right-3 top-2.5" />
                    )}
                    {inputState === 'success' && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 absolute right-3 top-2.5" />
                    )}
                  </div>
                  {inputState === 'error' && (
                    <span className="text-[11px] text-red-400 font-mono block">
                      Invalid email syntax detected.
                    </span>
                  )}
                  {inputState === 'success' && (
                    <span className="text-[11px] text-emerald-400 font-mono block">
                      Email address verified.
                    </span>
                  )}
                </div>

                <div className="text-[11px] font-mono text-[#71717A] flex justify-between">
                  <span>Input Status:</span>
                  <span className="text-[#8B5CF6] font-bold">{inputState}</span>
                </div>
              </div>

              {/* SPECIMEN 03: Task Card Molecule with Progress */}
              <div className="glass-panel rounded-2xl p-6 border border-white/10 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <h4 className="text-sm font-semibold text-white">
                    Task Card Molecule
                  </h4>
                  <span className="text-[10px] font-mono text-[#71717A]">molecule.card</span>
                </div>

                <p className="text-xs text-[#A1A1AA]">
                  Interactive card with drag affordance, priority pill, and live subtask calculation.
                </p>

                <div className="p-4 rounded-xl bg-[#14141E] border border-white/10 min-h-[120px] flex items-center justify-center">
                  <div
                    onClick={() => setTaskCompleted(!taskCompleted)}
                    className={`w-full p-4 rounded-xl border transition-all cursor-pointer ${
                      wireframeMode
                        ? 'border-dashed border-white/40 bg-transparent text-white'
                        : taskCompleted
                        ? 'bg-[#181822] border-[#10B981]/50 shadow-md'
                        : 'bg-[#181822] border-white/15 hover:border-white/30'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono text-[#71717A] mb-1.5">
                      <span className="flex items-center gap-1">
                        <GripVertical className="w-3 h-3 text-[#71717A]" />
                        #LK-108
                      </span>
                      <span className="text-[#CCFF00] font-semibold">Sprint 02</span>
                    </div>

                    <h5 className={`text-xs font-semibold ${taskCompleted ? 'line-through text-[#71717A]' : 'text-white'}`}>
                      {wireframeMode ? '// wireframe_card_title_slot' : 'Design Figma component tokens for Lokal'}
                    </h5>

                    <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
                      <span className={taskCompleted ? 'text-[#10B981]' : 'text-[#A1A1AA]'}>
                        {taskCompleted ? '4/4 Completed' : '3/4 Subtasks'}
                      </span>
                      <div className="w-5 h-5 rounded-full bg-[#CCFF00] text-[#0B0B0E] text-[9px] font-mono flex items-center justify-center font-bold">
                        SY
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-[11px] font-mono text-[#71717A] flex justify-between">
                  <span>Interactive Action:</span>
                  <span className="text-[#CCFF00]">Tap card to toggle</span>
                </div>
              </div>

            </div>

            {/* Design Tokens Palette Bar */}
            <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono">
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 flex items-center gap-3">
                <span className="w-5 h-5 rounded-md bg-[#CCFF00] shadow-[0_0_8px_#CCFF00]" />
                <div>
                  <span className="text-white block font-bold">Electric Lime</span>
                  <span className="text-[#71717A]">#CCFF00 · Primary</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 flex items-center gap-3">
                <span className="w-5 h-5 rounded-md bg-[#8B5CF6] shadow-[0_0_8px_#8B5CF6]" />
                <div>
                  <span className="text-white block font-bold">Cyber Violet</span>
                  <span className="text-[#71717A]">#8B5CF6 · Secondary</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 flex items-center gap-3">
                <span className="w-5 h-5 rounded-md bg-[#121218] border border-white/20" />
                <div>
                  <span className="text-white block font-bold">Glass Surface</span>
                  <span className="text-[#71717A]">#121218 · Cards</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 flex items-center gap-3">
                <span className="w-5 h-5 rounded-md bg-[#0B0B0E] border border-white/20" />
                <div>
                  <span className="text-white block font-bold">Deep Canvas</span>
                  <span className="text-[#71717A]">#0B0B0E · Canvas</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
