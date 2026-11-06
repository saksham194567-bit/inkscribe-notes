import React, { useState } from 'react';
import { 
  Feather, Sparkles, BookOpen, Bookmark, Coins, 
  Menu, X, Sun, Moon, HelpCircle, Layers 
} from 'lucide-react';

export default function Navbar({
  activeView,
  setActiveView,
  creditBalance,
  onOpenPricingModal,
  onOpenInterviewModal,
  savedNotesCount = 0,
  isDarkMode,
  setIsDarkMode
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'studio', label: 'Studio Generator', icon: Feather },
    { id: 'samples', label: '50+ Samples', icon: BookOpen },
    { id: 'vault', label: 'My Vault', icon: Bookmark, badge: savedNotesCount },
    { id: 'interview', label: '750 Q&A Pack', icon: Layers, isAction: true },
    { id: 'pricing', label: 'Pricing & Credits', icon: Coins, isAction: true }
  ];

  const handleNavClick = (item) => {
    if (item.id === 'pricing') {
      onOpenPricingModal();
    } else if (item.id === 'interview') {
      onOpenInterviewModal();
    } else {
      setActiveView(item.id);
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div 
          onClick={() => setActiveView('studio')}
          className="flex items-center space-x-2.5 cursor-pointer select-none group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
            <Feather className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="font-black text-lg tracking-tight text-slate-900 dark:text-white">
                InkScribe
              </span>
              <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.2 bg-blue-100 dark:bg-blue-900/70 text-blue-700 dark:text-blue-300 rounded">
                AI
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-medium leading-none hidden sm:block">
              Exam Notes & Study Packs
            </p>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-1 text-sm font-medium">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id && !item.isAction;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item)}
                className={`px-3 py-2 rounded-xl transition-colors flex items-center space-x-1.5 relative ${
                  isActive
                    ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 font-bold'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="ml-1 text-[10px] font-black bg-blue-600 text-white px-1.5 py-0.2 rounded-full">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Section: Credits & Dark Mode */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          
          {/* Credit Wallet Button */}
          <button
            onClick={onOpenPricingModal}
            className="flex items-center space-x-2 bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100 dark:hover:bg-amber-900/50 border border-amber-300 dark:border-amber-700/60 px-3 py-1.5 rounded-xl transition-all shadow-sm group"
            title="Manage Credits and Top-up"
          >
            <Coins className="w-4 h-4 text-amber-500 group-hover:rotate-12 transition-transform" />
            <div className="text-left text-xs font-bold text-amber-900 dark:text-amber-200">
              <span>{creditBalance}</span>
              <span className="font-normal text-[11px] text-amber-700 dark:text-amber-300 ml-1 hidden sm:inline">credits</span>
            </div>
          </button>

          {/* Dark Mode Switcher */}
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
          </button>

          {/* Quick Generate Action */}
          <button
            onClick={() => setActiveView('studio')}
            className="hidden sm:flex px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all shadow-md active:scale-95 items-center space-x-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>New Note</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pt-2 pb-6 space-y-1 shadow-xl">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id && !item.isAction;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item)}
                className={`w-full px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-between ${
                  isActive
                    ? 'bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="text-xs font-bold bg-blue-600 text-white px-2 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}

