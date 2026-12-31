import React, { useState } from 'react';
import NotebookRenderer from './NotebookRenderer';
import { 
  Download, Printer, Bookmark, Copy, Edit3, Eye, 
  ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Check, Palette, FileText, Share2
} from 'lucide-react';
import { exportNotesToPdf } from '../utils/pdfGenerator';
import { PAPER_STYLES, INK_COLORS, HANDWRITING_FONTS } from '../data/templates';

export default function MultiPageViewer({
  note,
  onSaveVault,
  isSaved = false,
  showToast
}) {
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [viewMode, setViewMode] = useState('single'); // 'single' | 'all'
  const [zoomLevel, setZoomLevel] = useState(100);
  const [isEditable, setIsEditable] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [copied, setCopied] = useState(false);

  // Local style overrides allowing instant real-time tweaking
  // Initialized from note props, synced on note change
  const [paperStyle, setPaperStyle] = useState(note.paperStyle || 'ruled');
  const [inkColor, setInkColor] = useState(note.inkColor || 'blue');
  const [font, setFont] = useState(note.font || 'kalam');
  const [showSpiral, setShowSpiral] = useState(true);

  // Local state for editable note content
  const [pageData, setPageData] = useState(note.pageData || []);

  // Sync local styles when note changes
  useEffect(() => {
    setPaperStyle(note.paperStyle || 'ruled');
    setInkColor(note.inkColor || 'blue');
    setFont(note.font || 'kalam');
  }, [note]);

  const totalPages = pageData.length;
  const activePage = pageData[currentPageIndex] || pageData[0];

  const handleUpdateSection = (pageNum, sectionIdx, updatedSection) => {
    setPageData(prev => {
      const copy = [...prev];
      const pIdx = copy.findIndex(p => p.pageNumber === pageNum);
      if (pIdx >= 0) {
        const pageCopy = { ...copy[pIdx] };
        const sectionsCopy = [...pageCopy.sections];
        sectionsCopy[sectionIdx] = updatedSection;
        pageCopy.sections = sectionsCopy;
        copy[pIdx] = pageCopy;
      }
      return copy;
    });
  };

  const handleDownloadPdf = async () => {
    try {
      setIsExporting(true);
      if (showToast) showToast('Rendering multi-page handwritten PDF...', 'info');
      
      const filename = await exportNotesToPdf('pdf-export-container', note.title);
      if (showToast) showToast(`Downloaded "${filename}" successfully!`, 'success');
    } catch (err) {
      console.error(err);
      if (showToast) showToast('Failed to generate PDF. You can also use Print → Save as PDF.', 'error');
    } finally {
      setIsExporting(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = () => {
    const textLines = [];
    textLines.push(`# ${note.title}`);
    textLines.push(`Subject: ${note.subject} | Level: ${note.difficulty}`);
    textLines.push('');

    pageData.forEach(p => {
      textLines.push(`--- PAGE ${p.pageNumber}: ${p.topicSubtitle} ---`);
      p.sections.forEach(s => {
        if (s.title) textLines.push(`\n## ${s.title}`);
        if (s.body) textLines.push(s.body);
        if (s.content) textLines.push(`[Formula]: ${s.content}`);
        if (s.items) s.items.forEach(item => textLines.push(`- ${item}`));
        if (s.text) textLines.push(`* ${s.text}`);
      });
      textLines.push('\n');
    });

    navigator.clipboard.writeText(textLines.join('\n'));
    setCopied(true);
    if (showToast) showToast('All note text copied to clipboard in Markdown format!', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full">
      {/* Interactive Controls Bar */}
      <div className="no-print sticky top-16 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-y border-slate-200 dark:border-slate-800 py-2.5 px-4 shadow-sm mb-6">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          
          {/* Left: Page Pagination & View Mode */}
          <div className="flex items-center space-x-2">
            <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-lg p-1 border border-slate-200 dark:border-slate-700">
              <button
                onClick={() => setCurrentPageIndex(prev => Math.max(0, prev - 1))}
                disabled={currentPageIndex === 0 || viewMode === 'all'}
                className="p-1.5 rounded hover:bg-white dark:hover:bg-slate-700 disabled:opacity-30 disabled:hover:bg-transparent text-slate-700 dark:text-slate-200"
                title="Previous Page"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              
              <span className="px-3 text-xs md:text-sm font-semibold text-slate-700 dark:text-slate-200 min-w-[5.5rem] text-center font-sans">
                {viewMode === 'all' ? `All ${totalPages} Pages` : `Page ${currentPageIndex + 1} of ${totalPages}`}
              </span>

              <button
                onClick={() => setCurrentPageIndex(prev => Math.min(totalPages - 1, prev + 1))}
                disabled={currentPageIndex === totalPages - 1 || viewMode === 'all'}
                className="p-1.5 rounded hover:bg-white dark:hover:bg-slate-700 disabled:opacity-30 disabled:hover:bg-transparent text-slate-700 dark:text-slate-200"
                title="Next Page"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Toggle View Mode */}
            <button
              onClick={() => setViewMode(prev => prev === 'single' ? 'all' : 'single')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                viewMode === 'all' 
                  ? 'bg-blue-600 text-white border-blue-600' 
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:bg-slate-50'
              }`}
            >
              {viewMode === 'all' ? 'Single Page' : 'Booklet View'}
            </button>
          </div>

          {/* Center: Style Customizers (Paper, Ink, Font) */}
          <div className="hidden lg:flex items-center space-x-3 text-xs">
            {/* Paper style */}
            <div className="flex items-center space-x-1.5">
              <span className="text-slate-500 font-medium">Paper:</span>
              <select
                value={paperStyle}
                onChange={(e) => setPaperStyle(e.target.value)}
                className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 rounded-md py-1 px-2 text-xs focus:ring-1 focus:ring-blue-500"
              >
                {PAPER_STYLES.map(p => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>

            {/* Ink color */}
            <div className="flex items-center space-x-1.5">
              <span className="text-slate-500 font-medium">Ink:</span>
              <div className="flex items-center space-x-1">
                {INK_COLORS.map(c => (
                  <button
                    key={c.id}
                    onClick={() => setInkColor(c.id)}
                    className={`w-5 h-5 rounded-full border-2 transition-transform ${
                      inkColor === c.id ? 'scale-125 border-amber-500 shadow-sm' : 'border-white opacity-80'
                    }`}
                    style={{ backgroundColor: c.colorHex }}
                    title={c.name}
                  />
                ))}
              </div>
            </div>

            {/* Font */}
            <div className="flex items-center space-x-1.5">
              <span className="text-slate-500 font-medium">Script:</span>
              <select
                value={font}
                onChange={(e) => setFont(e.target.value)}
                className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 rounded-md py-1 px-2 text-xs focus:ring-1 focus:ring-blue-500"
              >
                {HANDWRITING_FONTS.map(f => (
                  <option key={f.id} value={f.id}>{f.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Right: Actions (Edit, Save, Print, Download) */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsEditable(!isEditable)}
              className={`p-1.5 rounded-lg border text-xs font-medium flex items-center space-x-1 ${
                isEditable 
                  ? 'bg-amber-100 border-amber-400 text-amber-900' 
                  : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50'
              }`}
              title="Click on any text on the page to edit directly!"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isEditable ? 'Editing On' : 'Edit Note'}</span>
            </button>

            <button
              onClick={() => onSaveVault && onSaveVault({ ...note, pageData, paperStyle, inkColor, font })}
              className={`p-1.5 rounded-lg border text-xs font-medium flex items-center space-x-1 ${
                isSaved 
                  ? 'bg-emerald-50 border-emerald-400 text-emerald-800' 
                  : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50'
              }`}
              title="Save to My Study Vault"
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isSaved ? 'Saved' : 'Save'}</span>
            </button>

            <button
              onClick={handleCopyText}
              className="p-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 text-xs font-medium flex items-center space-x-1"
              title="Copy notes text"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">Copy</span>
            </button>

            <button
              onClick={handlePrint}
              className="p-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 text-xs font-medium flex items-center space-x-1"
              title="Print directly or save as PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print</span>
            </button>

            <button
              onClick={handleDownloadPdf}
              disabled={isExporting}
              className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs flex items-center space-x-1.5 shadow-sm transition-transform active:scale-95 disabled:opacity-50"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{isExporting ? 'Generating PDF...' : 'Download PDF'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Note Sheet Canvas Viewport */}
      <div 
        className="w-full flex justify-center px-2 py-4 overflow-x-auto transition-transform"
      >
        {/* Container for PDF export capture (always contains all pages) */}
        <div id="pdf-export-container" className="w-full max-w-4xl space-y-8">
          {viewMode === 'all' ? (
            pageData.map((page, idx) => (
              <div key={idx} className="print-page">
                <NotebookRenderer
                  page={page}
                  paperStyle={paperStyle}
                  inkColor={inkColor}
                  font={font}
                  isEditable={isEditable}
                  onUpdateSection={handleUpdateSection}
                  showSpiral={showSpiral}
                />
              </div>
            ))
          ) : (
            <div className="print-page">
              <NotebookRenderer
                page={activePage}
                paperStyle={paperStyle}
                inkColor={inkColor}
                font={font}
                isEditable={isEditable}
                onUpdateSection={handleUpdateSection}
                showSpiral={showSpiral}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

