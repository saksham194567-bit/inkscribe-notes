import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function Toast({ message, type = 'info', onClose, duration = 3500 }) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [message, duration, onClose]);

  if (!message) return null;

  const bgStyles = {
    success: 'bg-emerald-600 text-white',
    error: 'bg-rose-600 text-white',
    info: 'bg-blue-600 text-white'
  }[type] || 'bg-slate-800 text-white';

  const Icon = {
    success: CheckCircle2,
    error: AlertCircle,
    info: Info
  }[type] || Info;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center space-x-3 max-w-md px-4 py-3 rounded-2xl shadow-2xl transition-all duration-300 animate-bounce-subtle select-none">
      <div className={`flex items-center space-x-2.5 px-4 py-3 rounded-2xl shadow-2xl ${bgStyles}`}>
        <Icon className="w-5 h-5 flex-shrink-0" />
        <span className="text-xs sm:text-sm font-semibold">{message}</span>
        <button
          onClick={onClose}
          className="p-1 rounded-full hover:bg-white/20 transition-colors ml-2"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

