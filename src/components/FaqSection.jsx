import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

const FAQS = [
  {
    question: 'How do the generated handwritten notes look so realistic?',
    answer: 'InkScribe combines dynamic typographic pen simulation, variable stroke pressure, organic slant jitter, authentic college ruled & parchment paper textures, and hand-drawn SVG diagrams. Unlike static cursive fonts, our layout engine aligns text precisely to the notebook lines with margin annotations and yellow marker highlights.'
  },
  {
    question: 'Do my purchased credits ever expire?',
    answer: 'No! Credits never expire and there are no monthly subscriptions, hidden fees, or auto-renewals. You buy credits only when you need them, and they remain in your wallet indefinitely until you use them.'
  },
  {
    question: 'Can I re-download notes I previously generated without paying again?',
    answer: 'Yes, 100% free! Every note you create is saved to your Study Vault. You can open, customize, and re-download the PDF as many times as you want at zero extra credit cost.'
  },
  {
    question: 'How does the credit calculation work?',
    answer: 'Our pricing is transparent and simple: 1 credit = 1 full page inside your generated PDF note. A Quick Revision Sheet (1 page) costs 1 credit, an Exam Cram Pack (2 pages) costs 2 credits, and a Full Syllabus Breakdown (3 pages) costs 3 credits.'
  },
  {
    question: 'Can I print these notes or save them as PDF on my phone/tablet?',
    answer: 'Yes! The downloaded PDFs are formatted to standard A4 portrait dimensions at crisp 2x retina resolution, making them perfect for printing out with a home printer, reading on tablets (GoodNotes, Notability), or binding into physical revision folders.'
  },
  {
    question: 'Can I enter my own lecture notes or syllabus outline?',
    answer: 'Absolutely. Click "+ Paste custom lecture notes" inside the Studio to paste raw text from lectures, teacher slides, or question banks. InkScribe will automatically synthesize the material into structured handwritten bullet points, formulas, and diagrams.'
  },
  {
    question: 'What subjects are supported?',
    answer: 'All subjects are supported! From Computer Science, Data Structures, Physics, Mathematics, Biology, Chemistry, and Electrical Engineering to Economics, Corporate Finance, World History, and Law. The AI engine adapts diagrams and formulas to the domain.'
  }
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex(prev => prev === idx ? null : idx);
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-16">
      <div className="text-center mb-10">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wider mb-2">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Frequently Asked Questions</span>
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Everything You Need to Know
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Learn how InkScribe turns academic topics into exam-ready handwritten PDF notes.
        </p>
      </div>

      <div className="space-y-3">
        {FAQS.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className={`rounded-2xl border transition-all overflow-hidden ${
                isOpen 
                  ? 'border-blue-500 bg-white dark:bg-slate-900 shadow-md' 
                  : 'border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 hover:border-slate-300'
              }`}
            >
              <button
                onClick={() => toggle(idx)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 select-none"
              >
                <span className="font-bold text-slate-900 dark:text-white text-base">
                  {faq.question}
                </span>
                <span className="text-slate-400 flex-shrink-0">
                  {isOpen ? <ChevronUp className="w-5 h-5 text-blue-600" /> : <ChevronDown className="w-5 h-5" />}
                </span>
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

