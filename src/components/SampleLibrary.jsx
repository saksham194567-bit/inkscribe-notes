import React, { useState } from 'react';
import { SAMPLE_NOTES, EXTENDED_TOPIC_DIRECTORY } from '../data/sampleNotes';
import { SUBJECT_CATEGORIES } from '../data/templates';
import { Search, Filter, BookOpen, Download, Star, Sparkles, FileText, ArrowRight, Eye } from 'lucide-react';
import NotebookRenderer from './NotebookRenderer';

export default function SampleLibrary({
  onSelectSampleForStudio,
  onOpenPreviewModal,
  showToast
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Subjects');
  const [difficultyFilter, setDifficultyFilter] = useState('All');

  // Combine full rich samples with extended topic directory to provide 50+ browseable items
  const fullDirectory = EXTENDED_TOPIC_DIRECTORY.map(item => {
    const richMatch = SAMPLE_NOTES.find(s => s.id === item.id);
    if (richMatch) {
      return richMatch;
    }
    // Synthesize preview metadata for extended directory topics
    return {
      id: item.id,
      title: item.title,
      subject: item.category.split('&')[0].trim(),
      category: item.category,
      difficulty: 'Exam Core',
      pages: item.pages || 2,
      estimatedReadTime: `${(item.pages || 2) * 3} min`,
      rating: 4.8,
      downloads: Math.floor(1200 + Math.random() * 2500),
      tags: ['Study Pack', 'Exam Prep', 'High Yield'],
      paperStyle: 'ruled',
      inkColor: 'blue',
      font: 'kalam',
      summary: `Comprehensive handwritten study pack covering essential proofs, exam questions and diagrams for ${item.title}.`,
      isSyntheticSample: true
    };
  });

  const filteredNotes = fullDirectory.filter(note => {
    const matchesSearch = 
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (note.tags && note.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())));

    const matchesCategory = 
      selectedCategory === 'All Subjects' || note.category === selectedCategory;

    const matchesDifficulty = 
      difficultyFilter === 'All' || note.difficulty === difficultyFilter;

    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-8">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wider mb-3">
          <BookOpen className="w-3.5 h-3.5" />
          <span>50+ Free Handwritten Previews</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Explore Ready-Made Study Notes
        </h2>
        <p className="text-base text-slate-600 dark:text-slate-400 mt-2">
          Preview authentic handwritten notes across STEM, Humanities, and Business. Read online or open directly in the Studio to customize.
        </p>
      </div>

      {/* Search and Filters Bar */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-sm mb-8 space-y-4">
        <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
          {/* Search Box */}
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search topics, subjects, or keywords..."
              className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          {/* Results count & stats */}
          <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center space-x-2">
            <span>Showing <strong>{filteredNotes.length}</strong> handwritten notes</span>
            <span>•</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-semibold">100% Free Previews</span>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {SUBJECT_CATEGORIES.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Notes Grid */}
      {filteredNotes.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-8">
          <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-slate-700 dark:text-slate-200">No notes found for "{searchQuery}"</h3>
          <p className="text-sm text-slate-500 mt-1">Try searching for "TCP", "Maxwell", "Calculus", or "Photosynthesis", or use the Studio to generate any topic!</p>
          <button
            onClick={() => { setSearchQuery(''); setSelectedCategory('All Subjects'); }}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNotes.map((note) => (
            <div
              key={note.id}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group"
            >
              {/* Card Header Thumbnail Simulation */}
              <div 
                onClick={() => onOpenPreviewModal && onOpenPreviewModal(note)}
                className="cursor-pointer h-44 bg-parchment-100 p-4 border-b border-slate-200 dark:border-slate-800 relative overflow-hidden flex flex-col justify-between group-hover:bg-parchment-200 transition-colors"
                style={{
                  backgroundImage: 'repeating-linear-gradient(transparent, transparent 19px, #bfdbfe 19px, #bfdbfe 20px)'
                }}
              >
                {/* Spiral binder imitation */}
                <div className="absolute top-2 left-3 flex space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-400/80 shadow-inner" />
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-400/80 shadow-inner" />
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-400/80 shadow-inner" />
                </div>

                <div className="pt-2 pl-4">
                  <span className="text-[10px] font-bold text-blue-700 uppercase tracking-widest font-sans">
                    {note.category}
                  </span>
                  <h4 
                    className="text-base md:text-lg font-bold text-slate-900 line-clamp-2 mt-1"
                    style={{ fontFamily: "'Kalam', cursive" }}
                  >
                    {note.title}
                  </h4>
                </div>

                {/* Snippet text */}
                <p 
                  className="text-xs text-slate-700 line-clamp-2 pl-4 italic"
                  style={{ fontFamily: "'Caveat', cursive" }}
                >
                  "{note.summary || 'Essential concepts, formulas, and verified exam breakdown.'}"
                </p>

                {/* Hover overlay preview button */}
                <div className="absolute inset-0 bg-blue-900/10 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-md flex items-center space-x-1">
                    <Eye className="w-3.5 h-3.5" />
                    <span>Quick Preview</span>
                  </span>
                </div>
              </div>

              {/* Card Meta & Actions */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-2 font-medium">
                    <span className="flex items-center space-x-1">
                      <FileText className="w-3.5 h-3.5 text-blue-600" />
                      <span>{note.pages} Page{note.pages > 1 ? 's' : ''}</span>
                    </span>
                    <span className="flex items-center space-x-1 text-amber-500">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span className="font-bold text-slate-700 dark:text-slate-300">{note.rating}</span>
                    </span>
                    <span>{note.estimatedReadTime} read</span>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 mt-1">
                    {note.summary}
                  </p>
                </div>

                {/* Card Action Buttons */}
                <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
                  <button
                    onClick={() => onOpenPreviewModal && onOpenPreviewModal(note)}
                    className="flex-1 py-2 px-3 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center justify-center space-x-1"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Preview</span>
                  </button>

                  <button
                    onClick={() => onSelectSampleForStudio && onSelectSampleForStudio(note)}
                    className="flex-1 py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors flex items-center justify-center space-x-1 shadow-sm"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Open in Studio</span>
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

