import React, { useState } from 'react';
import { 
  Sparkles, FileText, Settings, Layers, Feather, Palette, 
  HelpCircle, ChevronRight, CheckCircle2, AlertCircle, Coins 
} from 'lucide-react';
import { PAPER_STYLES, INK_COLORS, HANDWRITING_FONTS, STUDY_PACKS } from '../data/templates';
import { generateNotesFromTopic } from '../utils/handwritingEngine';

const POPULAR_TOPICS = [
  'TCP 3-Way Handshake & Teardown',
  'Binary Search Trees & AVL Rotations',
  "Maxwell's Equations & EM Waves",
  'Photosynthesis Z-Scheme & Calvin Cycle',
  'Integration by Parts & Tabular DI',
  'Database Normalization: 1NF to BCNF',
  'Supply, Demand & Price Elasticity',
  'Karnaugh Maps & Digital Logic'
];

export default function NoteStudio({
  onNoteGenerated,
  creditBalance,
  onOpenPricingModal,
  showToast
}) {
  const [topic, setTopic] = useState('');
  const [syllabusText, setSyllabusText] = useState('');
  const [showAdvancedInput, setShowAdvancedInput] = useState(false);
  const [packType, setPackType] = useState('exam'); // 'summary' | 'exam' | 'syllabus'
  const [paperStyle, setPaperStyle] = useState('ruled');
  const [inkColor, setInkColor] = useState('blue');
  const [font, setFont] = useState('kalam');
  const [includeDiagrams, setIncludeDiagrams] = useState(true);
  const [includeMarginNotes, setIncludeMarginNotes] = useState(true);

  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState(0);

  // Memoized study packs
  const studyPacks = useMemo(() => STUDY_PACKS, []);

  // Persist study pack selection
  useEffect(() => {
    localStorage.setItem('selectedPackType', packType);
  }, [packType]);

  // Load persisted pack type on mount
  useEffect(() => {
    const savedPack = localStorage.getItem('selectedPackType');
    if (savedPack) {
      setPackType(savedPack);
    }
  }, []);

  const selectedPack = studyPacks.find(p => p.id === packType) || studyPacks[1];
  const requiredCredits = selectedPack.credits;

  const steps = [
    'Parsing topic syllabus and exam requirements...',
    'Calibrating ink flow, pressure variations & slant...',
    'Rendering hand-drawn academic diagrams & formulas...',
    'Synthesizing high-yield margin annotations & warnings...',
    'Compiling ready-to-print multi-page notebook!'
  ];

  const handleGenerate = async (e) => {
    e?.preventDefault();
    const cleanTopic = topic.trim();
    if (!cleanTopic) {
      if (showToast) showToast('Please enter a topic, subject, or question to generate notes.', 'error');
      return;
    }

    // Ask for confirmation first
    const proceed = window.confirm(
      `Generate "${cleanTopic}" notes (${requiredCredits} credits deducted from your balance)?`
    );
    if (!proceed) return;

    if (creditBalance < requiredCredits) {
      if (showToast) showToast(`You need ${requiredCredits} credits to generate this pack (current: ${creditBalance}). Top up now!`, 'error');
      onOpenPricingModal && onOpenPricingModal();
      return;
    }

    setIsGenerating(true);
    setGenerationStep(0);

    // Step-by-step generation progression (faster)
    for (let i = 0; i < steps.length; i++) {
      setGenerationStep(i);
      await new Promise(r => setTimeout(r, 150));
    }

    let generatedNote;
    try {
      generatedNote = generateNotesFromTopic({
        topic: cleanTopic,
        syllabusText,
        packType,
        paperStyle,
        inkColor,
        font,
        includeDiagrams,
        includeMarginNotes
      });
    } catch (err) {
      setIsGenerating(false);
      if (showToast) showToast('Failed to generate notes. Please try again.', 'error');
      console.error('Generation error:', err);
      return;
    }

    setIsGenerating(false);
    onNoteGenerated && onNoteGenerated(generatedNote, requiredCredits);
    if (showToast) showToast(`Generated "${cleanTopic}" notes (${requiredCredits} credits deducted)`, 'success');
  };

  const handleSelectChip = (chipText) => {
    setTopic(chipText);
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
      {/* Studio Header */}
      <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-sky-700 p-6 text-white relative">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-blue-200 text-xs font-semibold uppercase tracking-wider mb-1">
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>AI Handwritten Note Studio</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              Create Your Exam Study Pack
            </h2>
            <p className="text-blue-100/90 text-sm mt-1 max-w-xl">
              Type any topic or paste a lecture outline. We transform it into realistic, printable handwritten notebook pages.
            </p>
          </div>

          {/* Credits Pill */}
          <div className="bg-white/15 backdrop-blur-md border border-white/20 rounded-xl px-4 py-2.5 flex items-center space-x-3 self-start sm:self-auto">
            <Coins className="w-5 h-5 text-amber-300" />
            <div>
              <div className="text-[11px] text-blue-200 uppercase font-bold tracking-wider">Your Balance</div>
              <div className="text-base font-extrabold text-white">
                {creditBalance} <span className="text-xs font-normal text-blue-200">credits</span>
              </div>
            </div>
            <button
              onClick={onOpenPricingModal}
              className="bg-amber-400 hover:bg-amber-300 text-slate-900 text-xs font-bold px-2.5 py-1 rounded-md transition-colors shadow-sm ml-2"
            >
              + Top Up
            </button>
          </div>
        </div>
      </div>

      {/* Main Studio Form */}
      <form onSubmit={handleGenerate} className="p-6 md:p-8 space-y-6">
        
        {/* Topic Input */}
        <div>
          <label className="block text-sm font-bold text-slate-800 dark:text-slate-100 mb-2">
            1. Enter Topic, Concept, or Exam Question <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., TCP/IP 3-Way Handshake, Photosynthesis Calvin Cycle, Maxwell's Equations..."
              maxLength={100}
              disabled={isGenerating}
              className="w-full px-4 py-3.5 text-base rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
            />
          </div>

          {/* Suggested quick chips */}
          <div className="mt-3">
            <div className="text-xs text-slate-500 dark:text-slate-400 mb-1.5 font-medium">
              Popular exam topics (click to fill):
            </div>
            <div className="flex flex-wrap gap-1.5">
              {POPULAR_TOPICS.map((chip, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => handleSelectChip(chip)}
                  disabled={isGenerating}
                  className="text-xs px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-900/40 text-slate-700 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-300 border border-slate-200 dark:border-slate-700 transition-colors"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Optional Syllabus or Lecture Notes Paste */}
        <div>
          <button
            type="button"
            onClick={() => setShowAdvancedInput(!showAdvancedInput)}
            className="text-xs text-blue-600 dark:text-blue-400 font-semibold hover:underline flex items-center space-x-1"
          >
            <span>{showAdvancedInput ? '− Hide lecture notes / syllabus text' : '+ Paste custom lecture notes or syllabus outline (optional)'}</span>
          </button>

          {showAdvancedInput && (
            <div className="mt-3">
              <textarea
                value={syllabusText}
                onChange={(e) => setSyllabusText(e.target.value)}
                placeholder="Paste raw lecture transcription, professor's slide points, or bullet points you want synthesized into handwritten notes..."
                rows={3}
                disabled={isGenerating}
                className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          )}
        </div>

        {/* Study Pack Selection (1, 2, or 3 Pages) */}
        <div>
          <label className="block text-sm font-bold text-slate-800 dark:text-slate-100 mb-2">
            2. Choose Note Format & Depth
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {studyPacks.map((pack) => (
              <div
                key={pack.id}
                onClick={() => !isGenerating && setPackType(pack.id)}
                className={`cursor-pointer rounded-xl p-4 border-2 transition-all relative ${
                  packType === pack.id
                    ? 'border-blue-600 bg-blue-50/60 dark:bg-blue-950/40 shadow-sm'
                    : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 bg-white dark:bg-slate-800'
                }`}
                aria-label={`Select ${pack.name} pack (${pack.credits} credits)`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/60 px-2 py-0.5 rounded">
                    {pack.badge}
                  </span>
                  <span className="text-xs font-extrabold text-slate-700 dark:text-slate-300">
                    {pack.credits} credit{pack.credits > 1 ? 's' : ''}
                  </span>
                </div>
                <h4 className="font-bold text-slate-900 dark:text-white text-base mt-2">
                  {pack.name}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {pack.desc}
                </p>
                <div className="mt-3 text-xs font-medium text-slate-600 dark:text-slate-400 flex items-center space-x-1">
                  <FileText className="w-3.5 h-3.5" />
                  <span>{pack.pages} Notebook Page{pack.pages > 1 ? 's' : ''}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Paper, Handwriting Font & Ink Customization */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          {/* Paper Style */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              Notebook Paper Style
            </label>
            <select
              value={paperStyle}
              onChange={(e) => setPaperStyle(e.target.value)}
              disabled={isGenerating}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 focus:ring-1 focus:ring-blue-600"
            >
              {PAPER_STYLES.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
            <p className="text-[11px] text-slate-500 mt-1">
              {PAPER_STYLES.find(p => p.id === paperStyle)?.desc}
            </p>
          </div>

          {/* Handwriting Font */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              Handwriting Pen Script
            </label>
            <select
              value={font}
              onChange={(e) => setFont(e.target.value)}
              disabled={isGenerating}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 focus:ring-1 focus:ring-blue-600"
            >
              {HANDWRITING_FONTS.map(f => (
                <option key={f.id} value={f.id}>{f.name}</option>
              ))}
            </select>
            <p className="text-[11px] text-slate-500 mt-1">
              {HANDWRITING_FONTS.find(f => f.id === font)?.desc}
            </p>
          </div>

          {/* Ink Color */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              Ink Color & Pen Flow
            </label>
            <div className="flex items-center space-x-2 pt-1">
              {INK_COLORS.map(c => (
                <button
                  type="button"
                  key={c.id}
                  onClick={() => setInkColor(c.id)}
                  disabled={isGenerating}
                  className={`w-7 h-7 rounded-full border-2 transition-transform ${
                    inkColor === c.id ? 'scale-125 border-blue-600 shadow-md ring-2 ring-blue-300' : 'border-slate-300 dark:border-slate-600 opacity-80'
                  }`}
                  style={{ backgroundColor: c.colorHex }}
                  aria-label={c.label}
                  title={c.name}
                  />
              ))}
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300 ml-1">
                {INK_COLORS.find(c => c.id === inkColor)?.label}
              </span>
            </div>
          </div>
        </div>

        {/* Enrichment toggles */}
        <div className="flex flex-wrap gap-4 pt-2 border-t border-slate-200 dark:border-slate-800 text-xs">
          <label className="flex items-center space-x-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={includeDiagrams}
              onChange={(e) => setIncludeDiagrams(e.target.checked)}
              disabled={isGenerating}
              className="rounded text-blue-600 focus:ring-blue-500 w-4 h-4"
            />
            <span className="font-medium text-slate-700 dark:text-slate-300">
              Draw Academic Sketches & SVG Diagrams
            </span>
          </label>

          <label className="flex items-center space-x-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={includeMarginNotes}
              onChange={(e) => setIncludeMarginNotes(e.target.checked)}
              disabled={isGenerating}
              className="rounded text-blue-600 focus:ring-blue-500 w-4 h-4"
            />
            <span className="font-medium text-slate-700 dark:text-slate-300">
              Add Red Exam Warning Stamps & Margin Notes
            </span>
          </label>
        </div>

        {/* Progress or Submit Bar */}
        {isGenerating ? (
          <div className="p-5 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-900 space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-blue-900 dark:text-blue-200">
              <span className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-ping inline-block" />
                <span>Simulating Hand-Drawn Notebook Pages...</span>
              </span>
              <span>{Math.round(((generationStep + 1) / steps.length) * 100)}%</span>
            </div>

            {/* Progress bar */}
            <div className="w-full bg-blue-200 dark:bg-blue-900 rounded-full h-2 overflow-hidden">
              <div 
                className="bg-blue-600 h-full rounded-full transition-all duration-300"
                style={{ width: `${((generationStep + 1) / steps.length) * 100}%` }}
              />
            </div>

            <p className="text-xs text-blue-700 dark:text-blue-300 italic font-mono">
              {steps[generationStep]}
            </p>
          </div>
        ) : (
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Cost: <strong className="text-slate-800 dark:text-slate-200">{requiredCredits} credits</strong> (1 credit = 1 page) • Free re-downloads forever
            </div>

            <button
              type="submit"
              disabled={!topic.trim()}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-700 hover:to-indigo-800 text-white font-bold text-sm shadow-lg hover:shadow-xl transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              <Feather className="w-4 h-4" />
              <span>Generate Handwritten Notes</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </form>
    </div>
  );
}

