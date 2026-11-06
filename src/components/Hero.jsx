import React, { useState } from 'react';
import { 
  Sparkles, Feather, ArrowRight, ShieldCheck, Download, 
  CheckCircle2, Star, BookOpen, Layers, Zap 
} from 'lucide-react';

export default function Hero({
  onGenerateClick,
  onBrowseSamplesClick,
  onOpenPricingClick
}) {
  const [quickInput, setQuickInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (quickInput.trim()) {
      onGenerateClick(quickInput.trim());
    } else {
      onGenerateClick('TCP/IP 3-Way Handshake');
    }
  };

  return (
    <div className="relative overflow-hidden pt-10 pb-16 md:pt-16 md:pb-24 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-b from-blue-50/60 via-white to-slate-50 dark:from-slate-900/60 dark:via-slate-900 dark:to-slate-950">
      
      {/* Subtle background paper grid lines */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-30 dark:opacity-5"
        style={{
          backgroundImage: 'radial-gradient(#3b82f6 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headline, Description & Input */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top pill */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wider border border-blue-200 dark:border-blue-800">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Next-Gen AI Handwritten Study Packs</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.1]">
              Turn Any Topic into Realistic <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-600 bg-clip-text text-transparent">Handwritten Exam Notes</span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Ditch boring typed text. InkScribe transforms lectures, syllabi, and complex subjects into authentic handwritten notebook sheets with formulas, diagrams, and exam margin tips—instantly exportable as multi-page PDFs.
            </p>

            {/* Quick Generator Input Bar */}
            <form onSubmit={handleSubmit} className="max-w-xl mx-auto lg:mx-0">
              <div className="flex flex-col sm:flex-row gap-2 bg-white dark:bg-slate-800 p-2 rounded-2xl border-2 border-blue-500/40 shadow-xl shadow-blue-500/5 focus-within:border-blue-600 transition-all">
                <input
                  type="text"
                  value={quickInput}
                  onChange={(e) => setQuickInput(e.target.value)}
                  placeholder="Enter any topic (e.g. TCP Handshake, Photosynthesis, AVL Trees)..."
                  className="flex-1 px-4 py-2.5 text-sm bg-transparent text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all active:scale-95 flex items-center justify-center space-x-2"
                >
                  <Feather className="w-4 h-4" />
                  <span>Generate Notes</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Sample topic chips */}
              <div className="flex flex-wrap items-center gap-1.5 mt-3 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-medium">Try instant topics:</span>
                {['TCP 3-Way Handshake', "Maxwell's Equations", 'Photosynthesis Z-Scheme', 'Tabular Integration'].map((chip, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => { setQuickInput(chip); onGenerateClick(chip); }}
                    className="underline hover:text-blue-600 dark:hover:text-blue-400 font-medium"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </form>

            {/* Trust Badges */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-slate-200/80 dark:border-slate-800 text-left">
              <div>
                <div className="text-xl font-black text-slate-900 dark:text-white">50k+</div>
                <div className="text-[11px] text-slate-500">Pages Generated</div>
              </div>
              <div>
                <div className="text-xl font-black text-emerald-600 dark:text-emerald-400">₹0 Sub</div>
                <div className="text-[11px] text-slate-500">Pay-As-You-Go</div>
              </div>
              <div>
                <div className="text-xl font-black text-blue-600 dark:text-blue-400">100% Free</div>
                <div className="text-[11px] text-slate-500">Re-downloads</div>
              </div>
              <div>
                <div className="text-xl font-black text-amber-500 flex items-center">
                  4.9 <Star className="w-3.5 h-3.5 fill-current ml-0.5" />
                </div>
                <div className="text-[11px] text-slate-500">Student Reviews</div>
              </div>
            </div>

          </div>

          {/* Right Column: Live Interactive Handwritten Sheet Preview */}
          <div className="lg:col-span-5 relative flex justify-center">
            
            {/* Background glowing aura */}
            <div className="absolute -inset-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-3xl blur-2xl opacity-20 pointer-events-none" />

            {/* Realistic Mini Notebook Page Sample */}
            <div 
              className="relative w-full max-w-sm rounded-2xl bg-white shadow-2xl border border-slate-200 p-6 overflow-hidden transform rotate-1 hover:rotate-0 transition-transform duration-300"
              style={{
                backgroundImage: 'repeating-linear-gradient(transparent, transparent 23px, #bfdbfe 23px, #bfdbfe 24px)',
                lineHeight: '24px'
              }}
            >
              {/* College ruled red margin */}
              <div className="absolute top-0 bottom-0 left-10 w-0.5 bg-rose-400/80" />

              {/* Binder holes */}
              <div className="absolute top-0 bottom-0 left-2 flex flex-col justify-around py-4">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-300 border border-slate-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-slate-300 border border-slate-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-slate-300 border border-slate-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-slate-300 border border-slate-400" />
              </div>

              {/* Red margin text */}
              <div className="absolute left-2.5 top-20 -rotate-90 text-[10px] font-bold text-red-600 font-sans tracking-tight">
                ★ 100% Exam Match!
              </div>

              {/* Sample handwritten content */}
              <div className="pl-6 space-y-3" style={{ fontFamily: "'Kalam', cursive", color: '#1d4ed8' }}>
                <div className="flex items-center justify-between border-b border-slate-300 pb-1">
                  <span className="text-[11px] font-bold text-slate-600 font-sans uppercase">
                    Computer Networks // Final Prep
                  </span>
                  <span className="text-[10px] bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded font-sans">
                    Pg 1 of 2
                  </span>
                </div>

                <h3 className="text-lg font-bold text-blue-900 mt-2">
                  TCP 3-Way Handshake
                </h3>

                <p className="text-xs text-slate-800 leading-relaxed">
                  Before data is exchanged, client and server synchronize sequence numbers:
                </p>

                {/* Hand-drawn bullet points */}
                <div className="text-xs space-y-1 text-slate-900">
                  <p>☞ 1. <span className="highlight-yellow">SYN: Client sends Seq = x</span></p>
                  <p>☞ 2. <span className="highlight-green">SYN-ACK: Server replies Ack = x+1</span></p>
                  <p>☞ 3. <strong>ACK: Client confirms Seq = x+1</strong></p>
                </div>

                {/* Mini Formula Box */}
                <div className="p-2 rounded bg-blue-50/80 border border-dashed border-blue-400 text-xs text-blue-950 font-bold">
                  Rule: SYN packet consumes 1 sequence number space!
                </div>

                {/* Floating Exam Tip Stamp */}
                <div className="inline-block bg-rose-600 text-white text-[10px] font-bold font-sans uppercase px-2 py-0.5 rounded shadow-sm rotate-[-2deg]">
                  EXAM WARNING: Watch TIME-WAIT!
                </div>
              </div>

              {/* CTA Overlay */}
              <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between text-xs font-sans">
                <span className="text-slate-500 font-medium">Ready in 3 seconds</span>
                <button
                  onClick={() => onGenerateClick('TCP 3-Way Handshake & Teardown')}
                  className="text-blue-600 hover:text-blue-800 font-bold flex items-center space-x-1"
                >
                  <span>Open Full Pack</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

