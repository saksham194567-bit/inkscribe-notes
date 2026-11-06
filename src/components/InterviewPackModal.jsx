import React, { useState } from 'react';
import { X, Sparkles, BookOpen, CheckCircle, ChevronDown, ChevronUp, Feather, Layers } from 'lucide-react';
import { INTERVIEW_PACKS } from '../data/interviewPacks';

export default function InterviewPackModal({
  isOpen,
  onClose,
  onSelectQuestionForStudio
}) {
  const [selectedPackId, setSelectedPackId] = useState(INTERVIEW_PACKS[0].id);
  const [expandedQuestions, setExpandedQuestions] = useState({});

  if (!isOpen) return null;

  const currentPack = INTERVIEW_PACKS.find(p => p.id === selectedPackId) || INTERVIEW_PACKS[0];

  const toggleExpand = (qId) => {
    setExpandedQuestions(prev => ({
      ...prev,
      [qId]: !prev[qId]
    }));
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative bg-white dark:bg-slate-900 rounded-3xl max-w-4xl w-full border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden my-8">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-800 via-blue-800 to-indigo-900 p-6 md:p-8 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>750 High-Yield Exam & Interview Q&A Cards</span>
          </div>

          <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight">
            Interview Study Vault
          </h3>
          <p className="text-blue-100 text-sm mt-1 max-w-xl">
            Concise, handwritten answers to the most frequent technical, engineering, and finance questions with memory mnemonics.
          </p>

          {/* Pack Selector Tabs */}
          <div className="flex gap-2 mt-6 overflow-x-auto pb-1 scrollbar-none">
            {INTERVIEW_PACKS.map((pack) => (
              <button
                key={pack.id}
                onClick={() => setSelectedPackId(pack.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors flex items-center space-x-1.5 ${
                  selectedPackId === pack.id
                    ? 'bg-white text-indigo-900 shadow-md'
                    : 'bg-white/15 text-white hover:bg-white/25'
                }`}
              >
                <span>{pack.title.split(' ')[0]} {pack.title.split(' ')[1]}</span>
                <span className="text-[10px] opacity-75 font-normal">({pack.questionsCount} Qs)</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 max-h-[65vh] overflow-y-auto space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800 pb-3">
            <div>
              <strong className="text-slate-800 dark:text-slate-200">{currentPack.title}</strong>
              <span className="ml-2">({currentPack.difficulty})</span>
            </div>
            <span>Click any question to view handwritten worked solution</span>
          </div>

          <div className="space-y-3">
            {currentPack.items.map((item, idx) => {
              const isExpanded = !!expandedQuestions[item.id];
              return (
                <div
                  key={item.id}
                  className={`rounded-2xl border transition-all overflow-hidden ${
                    isExpanded 
                      ? 'border-indigo-500 bg-indigo-50/20 dark:bg-indigo-950/20 shadow-sm' 
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-850 hover:border-slate-300'
                  }`}
                >
                  <div
                    onClick={() => toggleExpand(item.id)}
                    className="p-4 cursor-pointer flex items-center justify-between gap-3 select-none"
                  >
                    <div className="flex items-start space-x-3">
                      <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 mt-0.5 bg-indigo-100 dark:bg-indigo-900/60 px-2 py-0.5 rounded font-mono">
                        Q{idx + 1}
                      </span>
                      <div>
                        <h4 className="text-sm md:text-base font-bold text-slate-900 dark:text-white">
                          {item.question}
                        </h4>
                        <span className="text-[11px] text-amber-600 dark:text-amber-400 font-medium">
                          {item.examRating}
                        </span>
                      </div>
                    </div>

                    <div className="text-slate-400 hover:text-slate-600">
                      {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </div>
                  </div>

                  {/* Expanded Handwritten Answer */}
                  {isExpanded && (
                    <div className="px-5 pb-5 pt-2 border-t border-indigo-100 dark:border-indigo-900/50 space-y-4">
                      {/* Notebook paper imitation box */}
                      <div 
                        className="p-4 rounded-xl border border-slate-300 shadow-inner bg-parchment-50 relative"
                        style={{
                          backgroundImage: 'repeating-linear-gradient(transparent, transparent 23px, #cbd5e1 23px, #cbd5e1 24px)',
                          lineHeight: '24px'
                        }}
                      >
                        <div className="text-xs font-bold text-blue-700 uppercase tracking-widest font-sans mb-1">
                          Handwritten Answer Key:
                        </div>
                        <p 
                          className="text-base text-slate-900 whitespace-pre-wrap font-medium"
                          style={{ fontFamily: "'Kalam', cursive" }}
                        >
                          {item.handwrittenAnswer}
                        </p>
                      </div>

                      {/* Mnemonic callout */}
                      {item.mnemonic && (
                        <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-xs text-emerald-900 dark:text-emerald-200">
                          <strong>Memory Mnemonic:</strong> {item.mnemonic}
                        </div>
                      )}

                      {/* Action */}
                      <div className="flex justify-end">
                        <button
                          onClick={() => {
                            onSelectQuestionForStudio(item.question);
                            onClose();
                          }}
                          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center space-x-1.5 shadow-sm transition-transform active:scale-95"
                        >
                          <Feather className="w-3.5 h-3.5" />
                          <span>Generate Full Note in Studio</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 dark:bg-slate-800/60 p-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
          <span>750 Q&A Pack included in the ₹299 Launch Bundle</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold hover:bg-white"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

