import React, { useState } from 'react';
import { 
  Bookmark, Download, Trash2, ExternalLink, Calendar, 
  FileText, Search, Sparkles, AlertCircle, BookOpen 
} from 'lucide-react';
import { exportNotesToPdf } from '../utils/pdfGenerator';

export default function SavedVault({
  savedNotes,
  onOpenNote,
  onRemoveNote,
  onNavigateToStudio,
  showToast
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isExportingId, setIsExportingId] = useState(null);

  const filtered = savedNotes.filter(n => 
    n.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (n.subject && n.subject.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleDownload = async (note) => {
    try {
      setIsExportingId(note.id);
      if (showToast) showToast(`Preparing free PDF re-download for "${note.title}"...`, 'info');
      
      // Temporarily render to export or trigger note viewer
      onOpenNote(note);
      if (showToast) showToast('Opened in viewer. Click "Download PDF" to save the high-res file.', 'success');
    } catch (e) {
      if (showToast) showToast('Download failed. Please try opening the note first.', 'error');
    } finally {
      setIsExportingId(null);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider mb-2">
            <Bookmark className="w-3.5 h-3.5" />
            <span>My Study Vault</span>
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Saved & Generated Notes
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Re-download your generated study packs anytime without spending extra credits.
          </p>
        </div>

        {/* Quick Search */}
        {savedNotes.length > 0 && (
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search your notes..."
              className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
        )}
      </div>

      {/* Empty State */}
      {savedNotes.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-slate-300 dark:border-slate-800 p-12 text-center max-w-2xl mx-auto shadow-sm">
          <div className="w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 mx-auto flex items-center justify-center mb-4">
            <FileText className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
            Your Study Vault is Empty
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 max-w-md mx-auto">
            You haven't generated or saved any handwritten notes yet. Head over to the Studio or explore the 50+ free samples to start saving!
          </p>
          <button
            onClick={onNavigateToStudio}
            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-transform active:scale-95 inline-flex items-center space-x-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>Generate Your First Study Pack</span>
          </button>
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-12 text-slate-500">
          No saved notes match "{searchTerm}".
        </div>
      ) : (
        /* Notes Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((note) => (
            <div
              key={note.id}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all duration-200 flex flex-col justify-between overflow-hidden"
            >
              <div className="p-5">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                  <span className="font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider text-[10px]">
                    {note.subject || 'Academic Note'}
                  </span>
                  <span className="flex items-center space-x-1">
                    <Calendar className="w-3 h-3" />
                    <span>{note.createdAt ? new Date(note.createdAt).toLocaleDateString() : 'Recent'}</span>
                  </span>
                </div>

                <h4 
                  onClick={() => onOpenNote(note)}
                  className="text-lg font-bold text-slate-900 dark:text-white cursor-pointer hover:text-blue-600 transition-colors line-clamp-2"
                >
                  {note.title}
                </h4>

                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-2">
                  {note.summary || 'Custom generated handwritten study material.'}
                </p>

                <div className="mt-4 flex flex-wrap gap-2 text-[11px]">
                  <span className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded font-medium">
                    {note.pages || (note.pageData ? note.pageData.length : 1)} Pages
                  </span>
                  <span className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded font-medium capitalize">
                    {note.paperStyle} Paper
                  </span>
                  <span className="bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 px-2 py-0.5 rounded font-medium">
                    Free Re-download
                  </span>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="px-5 py-3.5 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <button
                  onClick={() => onOpenNote(note)}
                  className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 flex items-center space-x-1"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Open Reader</span>
                </button>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleDownload(note)}
                    disabled={isExportingId === note.id}
                    className="p-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-white text-xs font-medium"
                    title="Re-download PDF for free"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onRemoveNote && onRemoveNote(note.id)}
                    className="p-1.5 rounded-lg border border-red-200 dark:border-red-900/60 text-red-600 hover:bg-red-50 text-xs font-medium"
                    title="Remove from vault"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

