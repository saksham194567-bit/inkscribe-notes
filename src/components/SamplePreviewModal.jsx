import React, { useState } from 'react';
import { X, Sparkles, BookOpen, Download, ChevronLeft, ChevronRight, FileText } from 'lucide-react';
import NotebookRenderer from './NotebookRenderer';
import { exportNotesToPdf } from '../utils/pdfGenerator';
import { SAMPLE_NOTES } from '../data/sampleNotes';
import { generateNotesFromTopic } from '../utils/handwritingEngine';

export default function SamplePreviewModal({
  sampleNote,
  onClose,
  onOpenInStudio,
  showToast
}) {
  if (!sampleNote) return null;

  // If this was an extended directory item, synthesize full pageData
  const noteData = sampleNote.pageData ? sampleNote : (
    SAMPLE_NOTES.find(s => s.id === sampleNote.id) || generateNotesFromTopic({
      topic: sampleNote.title,
      packType: 'exam',
      paperStyle: sampleNote.paperStyle || 'ruled',
      inkColor: sampleNote.inkColor || 'blue',
      font: sampleNote.font || 'kalam'
    })
  );

  const [activePageIdx, setActivePageIdx] = useState(0);
  const [isExporting, setIsExporting] = useState(false);

  const totalPages = noteData.pageData ? noteData.pageData.length : 1;
  const currentPage = noteData.pageData ? noteData.pageData[activePageIdx] : null;

  const handleDownload = async () => {
    try {
      setIsExporting(true);
      if (showToast) showToast('Rendering sample PDF...', 'info');
      await exportNotesToPdf('sample-preview-container', noteData.title);
      if (showToast) showToast('Sample PDF downloaded successfully!', 'success');
    } catch (e) {
      if (showToast) showToast('Could not export PDF. Please use browser print.', 'error');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4">
      <div className="relative bg-white dark:bg-slate-900 rounded-3xl max-w-4xl w-full border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden my-4 flex flex-col max-h-[92vh]">
        
        {/* Modal Top Bar */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b border-slate-800 flex-shrink-0">
          <div className="flex items-center space-x-3">
            <span className="bg-blue-600 text-white text-[10px] font-extrabold uppercase px-2 py-0.5 rounded">
              FREE PREVIEW
            </span>
            <h3 className="font-bold text-base md:text-lg text-white truncate max-w-md">
              {noteData.title}
            </h3>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => {
                onOpenInStudio(noteData);
                onClose();
              }}
              className="hidden sm:flex px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold items-center space-x-1"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Customize in Studio</span>
            </button>

            <button
              onClick={handleDownload}
              disabled={isExporting}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium"
              title="Download Sample PDF"
            >
              <Download className="w-4 h-4" />
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Pagination Controls */}
        <div className="bg-slate-100 dark:bg-slate-850 px-6 py-2.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-600 dark:text-slate-300 flex-shrink-0">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setActivePageIdx(prev => Math.max(0, prev - 1))}
              disabled={activePageIdx === 0}
              className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-30"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-bold font-sans">
              Page {activePageIdx + 1} of {totalPages}
            </span>
            <button
              onClick={() => setActivePageIdx(prev => Math.min(totalPages - 1, prev + 1))}
              disabled={activePageIdx === totalPages - 1}
              className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-30"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-[11px] text-slate-500 font-medium">Authentic Handwriting Simulation</span>
          </div>
        </div>

        {/* Modal Note Sheet Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-100 dark:bg-slate-950 flex justify-center">
          <div id="sample-preview-container" className="w-full max-w-3xl">
            {currentPage && (
              <NotebookRenderer
                page={currentPage}
                paperStyle={noteData.paperStyle || 'ruled'}
                inkColor={noteData.inkColor || 'blue'}
                font={noteData.font || 'kalam'}
                isEditable={false}
                showSpiral={true}
              />
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs flex-shrink-0">
          <span className="text-slate-500">
            Like this format? Generate custom notes on any topic in the Studio.
          </span>
          <div className="flex items-center space-x-2 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="flex-1 sm:flex-none px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50"
            >
              Close
            </button>
            <button
              onClick={() => {
                onOpenInStudio(noteData);
                onClose();
              }}
              className="flex-1 sm:flex-none px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold flex items-center justify-center space-x-1.5 shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Edit / Customize in Studio</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

