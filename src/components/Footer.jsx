import React from 'react';
import { Feather, Shield, Heart, FileText, CheckCircle2 } from 'lucide-react';

export default function Footer({
  setActiveView,
  onOpenPricingModal,
  onOpenInterviewModal
}) {
  return (
    <footer className="no-print bg-slate-900 text-slate-300 border-t border-slate-800 pt-16 pb-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand & Bio */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white">
                <Feather className="w-4 h-4" />
              </div>
              <span className="font-extrabold text-xl text-white tracking-tight">
                InkScribe AI
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Transforming lectures and academic curricula into realistic handwritten study packs. Designed for high exam retention and effortless printable revision.
            </p>
            <div className="flex items-center space-x-2 text-xs text-emerald-400 font-semibold">
              <CheckCircle2 className="w-4 h-4" />
              <span>100% Private • Local Processing</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Study Tools
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button onClick={() => setActiveView('studio')} className="hover:text-white transition-colors">
                  AI Note Generator Studio
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('samples')} className="hover:text-white transition-colors">
                  50+ Free Sample Previews
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('vault')} className="hover:text-white transition-colors">
                  My Study Vault & Re-downloads
                </button>
              </li>
              <li>
                <button onClick={onOpenInterviewModal} className="hover:text-white transition-colors">
                  750 Exam & Interview Q&A Cards
                </button>
              </li>
              <li>
                <button onClick={onOpenPricingModal} className="hover:text-white transition-colors">
                  Pay-As-You-Go Credit Packs
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Academic Subjects */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Popular Disciplines
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>Computer Science & Algorithms</li>
              <li>Electromagnetism & Quantum Physics</li>
              <li>Calculus & Differential Equations</li>
              <li>Cell Biology & Organic Chemistry</li>
              <li>Microeconomics & Financial Models</li>
              <li>Modern History & Constitutional Law</li>
            </ul>
          </div>

          {/* Col 4: Ethics & Guarantee */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Student Commitments
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              InkScribe is built as an educational revision companion. No personal credentials or user notes are shared with external servers.
            </p>
            <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80 text-[11px] text-slate-300">
              💡 <strong>Guarantee:</strong> Credits never expire and previously generated notes remain free to re-download indefinitely.
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} InkScribe AI. All rights reserved. Crafted for focused studying.</p>
          <div className="flex space-x-6 text-slate-400">
            <span>Pay-As-You-Go</span>
            <span>•</span>
            <span>A4 Print Ready</span>
            <span>•</span>
            <span>Zero Subscriptions</span>
          </div>
        </div>

      </div>
    </footer>
  );
}

