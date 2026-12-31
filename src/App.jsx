import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import NoteStudio from './components/NoteStudio';
import MultiPageViewer from './components/MultiPageViewer';
import SampleLibrary from './components/SampleLibrary';
import PricingModal from './components/PricingModal';
import InterviewPackModal from './components/InterviewPackModal';
import SavedVault from './components/SavedVault';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import Toast from './components/Toast';
import SamplePreviewModal from './components/SamplePreviewModal';

import { SAMPLE_NOTES } from './data/sampleNotes';
import { 
  getCreditBalance, deductCredits, addCredits, 
  getSavedNotes, saveNoteToVault, removeNoteFromVault 
} from './utils/storage';
import { generateNotesFromTopic } from './utils/handwritingEngine';

export default function App() {
  const [activeView, setActiveView] = useState('studio'); // 'studio' | 'samples' | 'vault'
  const [currentNote, setCurrentNote] = useState(SAMPLE_NOTES[0]); // Default to rich TCP/IP note for instant live preview
  const [creditBalance, setCreditBalance] = useState(getCreditBalance());
  const [savedNotes, setSavedNotes] = useState(getSavedNotes());

  const [isPricingModalOpen, setIsPricingModalOpen] = useState(false);
  const [isInterviewModalOpen, setIsInterviewModalOpen] = useState(false);
  const [previewingSample, setPreviewingSample] = useState(null);

  const [toast, setToast] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('inkscribe_theme') === 'dark';
  });

  // Track if current note is saved in vault
  const [isNoteSaved, setIsNoteSaved] = useState(() => {
    return savedNotes.some(n => n.id === currentNote?.id);
  });

  // Simple URL state routing
  useEffect(() => {
    const hash = window.location.hash.slice(1) || 'studio';
    if (hash === 'studio') setActiveView('studio');
    if (hash === 'samples') setActiveView('samples');
    if (hash === 'vault') setActiveView('vault');
  }, [activeView]);

  // Sync URL hash when view changes
  useEffect(() => {
    window.location.hash = activeView;
  }, [activeView]);

  // Apply dark mode class to document
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('inkscribe_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('inkscribe_theme', 'light');
    }
  }, [isDarkMode]);

  // Sync state on load
  useEffect(() => {
    setCreditBalance(getCreditBalance());
    setSavedNotes(getSavedNotes());
  }, [creditBalance, savedNotes]);

  const [toastDuration, setToastDuration] = useState(5000);

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    // Auto-dismiss after 5 seconds
    setTimeout(() => setToast(null), toastDuration);
  };

  const handleNoteGenerated = (newNote, costCredits) => {
    const success = deductCredits(costCredits, newNote.title);
    if (success) {
      setCreditBalance(getCreditBalance());
      setCurrentNote(newNote);
      // Automatically save to vault
      const updatedVault = saveNoteToVault(newNote);
      setSavedNotes(updatedVault);
      setActiveView('studio');
      
      // Scroll smoothly down to the viewer
      setTimeout(() => {
        const viewerEl = document.getElementById('note-viewer-anchor');
        if (viewerEl) {
          viewerEl.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  const handleAddCredits = (amount, packName, priceInr) => {
    const newBal = addCredits(amount, packName, priceInr);
    setCreditBalance(newBal);
  };

  const handleSaveToVault = (noteToSave) => {
    const updated = saveNoteToVault(noteToSave);
    setSavedNotes(updated);
    setIsNoteSaved(true);
    showToast(`Saved "${noteToSave.title}" to your Study Vault!`, 'success');
  };

  const handleRemoveFromVault = (noteId) => {
    const updated = removeNoteFromVault(noteId);
    setSavedNotes(updated);
    setIsNoteSaved(false);
    showToast('Note removed from vault.', 'info');
  };

  const handleRemoveFromVault = (noteId) => {
    const updated = removeNoteFromVault(noteId);
    setSavedNotes(updated);
    showToast('Note removed from vault.', 'info');
  };

  const handleOpenNoteFromVault = (note) => {
    setCurrentNote(note);
    setActiveView('studio');
    // Update saved state when opening from vault
    setIsNoteSaved(savedNotes.some(n => n.id === note.id));
    setTimeout(() => {
      const viewerEl = document.getElementById('note-viewer-anchor');
      if (viewerEl) {
        viewerEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handleSelectSampleForStudio = (sample) => {
    const fullNote = sample.pageData ? sample : generateNotesFromTopic({
      topic: sample.title,
      packType: 'exam',
      paperStyle: sample.paperStyle || 'ruled',
      inkColor: sample.inkColor || 'blue',
      font: sample.font || 'kalam'
    });
    setCurrentNote(fullNote);
    setActiveView('studio');
    showToast(`Loaded "${sample.title}" into the Studio!`, 'info');
    setTimeout(() => {
      const viewerEl = document.getElementById('note-viewer-anchor');
      if (viewerEl) {
        viewerEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handleHeroGenerateClick = (topicName) => {
    setActiveView('studio');
    const gen = generateNotesFromTopic({
      topic: topicName,
      packType: 'exam',
      paperStyle: 'ruled',
      inkColor: 'blue',
      font: 'kalam'
    });
    setCurrentNote(gen);
    setTimeout(() => {
      const viewerEl = document.getElementById('note-viewer-anchor');
      if (viewerEl) {
        viewerEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const isCurrentNoteSaved = savedNotes.some(n => n.id === currentNote?.id);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      
      {/* Toast notifications */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Main Navigation Bar */}
      <Navbar
        activeView={activeView}
        setActiveView={setActiveView}
        creditBalance={creditBalance}
        onOpenPricingModal={() => setIsPricingModalOpen(true)}
        onOpenInterviewModal={() => setIsInterviewModalOpen(true)}
        savedNotesCount={savedNotes.length}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
      />

      {/* Hero Section */}
      <Hero
        onGenerateClick={handleHeroGenerateClick}
        onBrowseSamplesClick={() => setActiveView('samples')}
        onOpenPricingClick={() => setIsPricingModalOpen(true)}
      />

      {/* Main Content Area based on Active View */}
      <main className="flex-1">
        {activeView === 'studio' && (
          <div className="py-10 space-y-12">
            
            {/* Note Generator Controls Card */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <NoteStudio
                onNoteGenerated={handleNoteGenerated}
                creditBalance={creditBalance}
                onOpenPricingModal={() => setIsPricingModalOpen(true)}
                showToast={showToast}
              />
            </div>

            {/* Live Interactive Notebook Reader & Exporter */}
            <div id="note-viewer-anchor" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
              <div className="text-center max-w-xl mx-auto mb-4">
                <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest font-sans">
                  Interactive Note Sheet
                </span>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-1">
                  {currentNote.title}
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Click 'Edit Note' to tweak text inline, switch paper or ink colors, and export as multi-page A4 PDF.
                </p>
              </div>

              <MultiPageViewer
                note={currentNote}
                onSaveVault={handleSaveToVault}
                isSaved={isNoteSaved}
                showToast={showToast}
              />
            </div>

          </div>
        )}

        {activeView === 'samples' && (
          <SampleLibrary
            onSelectSampleForStudio={handleSelectSampleForStudio}
            onOpenPreviewModal={(sample) => setPreviewingSample(sample)}
            showToast={showToast}
          />
        )}

        {activeView === 'vault' && (
          <SavedVault
            savedNotes={savedNotes}
            onOpenNote={handleOpenNoteFromVault}
            onRemoveNote={handleRemoveFromVault}
            onNavigateToStudio={() => setActiveView('studio')}
            showToast={showToast}
          />
        )}

        {/* Knowledge Base & FAQ Section */}
        <FaqSection />
      </main>

      {/* Pricing / Credit Top-Up Modal */}
      <PricingModal
        isOpen={isPricingModalOpen}
        onClose={() => setIsPricingModalOpen(false)}
        currentBalance={creditBalance}
        onAddCredits={handleAddCredits}
        showToast={showToast}
      />

      {/* 750 Interview Q&A Cards Modal */}
      <InterviewPackModal
        isOpen={isInterviewModalOpen}
        onClose={() => setIsInterviewModalOpen(false)}
        onSelectQuestionForStudio={handleHeroGenerateClick}
      />

      {/* Quick Sample Preview Modal */}
      <SamplePreviewModal
        sampleNote={previewingSample}
        onClose={() => setPreviewingSample(null)}
        onOpenInStudio={handleSelectSampleForStudio}
        showToast={showToast}
      />

      {/* Footer */}
      <Footer
        setActiveView={setActiveView}
        onOpenPricingModal={() => setIsPricingModalOpen(true)}
        onOpenInterviewModal={() => setIsInterviewModalOpen(true)}
      />

    </div>
  );
}

