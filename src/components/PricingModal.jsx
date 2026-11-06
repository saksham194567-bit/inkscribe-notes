import React, { useState } from 'react';
import { 
  X, Check, ShieldCheck, Zap, Sparkles, Tag, 
  CreditCard, ArrowRight, History, Gift, HelpCircle 
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { redeemPromoCode, getTransactions } from '../utils/storage';

const PRICING_PACKS = [
  {
    id: 'starter',
    name: 'Starter Trial',
    priceInr: '₹19',
    priceUsd: '$0.49',
    credits: 2,
    pagesLabel: '2 PDF Pages',
    perPage: '₹9.5/pg',
    badge: 'Quick Test',
    isPopular: false,
    features: [
      '2 Full Handwritten PDF Pages',
      'Free Re-downloads Forever',
      'All 5 Paper Styles & Inks',
      'Never Expires'
    ]
  },
  {
    id: 'revision',
    name: 'Revision Pack',
    priceInr: '₹89',
    priceUsd: '$1.49',
    credits: 10,
    pagesLabel: '10 PDF Pages',
    perPage: '₹8.9/pg',
    badge: 'Student Choice',
    isPopular: false,
    features: [
      '10 Full Handwritten PDF Pages',
      'SVG Diagrams & Sketches',
      'Exam Warning Margin Notes',
      'Free Re-downloads Forever',
      'Never Expires'
    ]
  },
  {
    id: 'exam-cram',
    name: 'Exam Beast Pack',
    priceInr: '₹169',
    priceUsd: '$2.99',
    credits: 20,
    pagesLabel: '20 PDF Pages',
    perPage: '₹8.4/pg',
    badge: 'Most Popular',
    isPopular: true,
    features: [
      '20 Full Handwritten PDF Pages',
      'High-Yield Formula Box Callouts',
      'Tabular Comparison Matrices',
      'Full Multi-Page PDF Download',
      'Free Re-downloads Forever',
      'Never Expires'
    ]
  },
  {
    id: 'semester',
    name: 'Semester Pro',
    priceInr: '₹319',
    priceUsd: '$4.99',
    credits: 40,
    pagesLabel: '40 PDF Pages',
    perPage: '₹7.9/pg',
    badge: 'Best Value',
    isPopular: false,
    features: [
      '40 Full Handwritten PDF Pages',
      'Covers 4-5 Complete Subjects',
      'Priority Vector PDF Rendering',
      'Unlimited Re-downloads',
      'Never Expires'
    ]
  }
];

export default function PricingModal({
  isOpen,
  onClose,
  currentBalance,
  onAddCredits,
  showToast
}) {
  const [promoCode, setPromoCode] = useState('');
  const [promoStatus, setPromoStatus] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeTab, setActiveTab] = useState('packs'); // 'packs' | 'history'

  if (!isOpen) return null;

  const transactions = getTransactions();

  const handlePurchasePack = (pack) => {
    setIsProcessing(true);
    setTimeout(() => {
      onAddCredits(pack.credits, pack.name, pack.priceInr);
      setIsProcessing(false);
      try {
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.6 }
        });
      } catch (e) {}

      if (showToast) {
        showToast(`Successfully added ${pack.credits} credits to your account!`, 'success');
      }
      onClose();
    }, 700);
  };

  const handlePurchaseLaunchBundle = () => {
    setIsProcessing(true);
    setTimeout(() => {
      onAddCredits(30, 'Launch Ultimate Bundle (30 Credits + 750 Q&A Pack)', '₹299');
      setIsProcessing(false);
      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.5 }
        });
      } catch (e) {}

      if (showToast) {
        showToast('Launch Bundle activated! 30 credits + All 750 Q&A packs unlocked!', 'success');
      }
      onClose();
    }, 800);
  };

  const handleRedeemCode = (e) => {
    e.preventDefault();
    if (!promoCode.trim()) return;

    const res = redeemPromoCode(promoCode);
    if (res.success) {
      setPromoStatus({ type: 'success', text: `Success! Added +${res.credits} credits (${res.label})` });
      if (showToast) showToast(`Promo applied: +${res.credits} credits added!`, 'success');
      setPromoCode('');
      try {
        confetti({ particleCount: 60, spread: 50 });
      } catch (e) {}
    } else {
      setPromoStatus({ type: 'error', text: res.message });
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative bg-white dark:bg-slate-900 rounded-3xl max-w-4xl w-full border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden my-8">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-sky-700 p-6 md:p-8 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="bg-amber-400 text-slate-950 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-2">
                Pay-As-You-Go • No Monthly Subscriptions
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                Get Handwritten Study Credits
              </h3>
              <p className="text-blue-100 text-sm mt-1 max-w-lg">
                1 Credit = 1 Exam-Style Page. Credits never expire. Generated notes are free to re-download forever.
              </p>
            </div>

            <div className="bg-white/15 backdrop-blur-md border border-white/20 rounded-2xl p-4 text-center min-w-[140px]">
              <div className="text-xs text-blue-200 uppercase font-semibold">Current Balance</div>
              <div className="text-3xl font-black text-white mt-0.5">{currentBalance}</div>
              <div className="text-[11px] text-blue-200">credits available</div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex space-x-4 mt-6 border-t border-white/20 pt-4">
            <button
              onClick={() => setActiveTab('packs')}
              className={`text-xs font-bold pb-1 border-b-2 transition-colors ${
                activeTab === 'packs' ? 'border-amber-400 text-white' : 'border-transparent text-blue-200 hover:text-white'
              }`}
            >
              Credit Packs
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`text-xs font-bold pb-1 border-b-2 transition-colors flex items-center space-x-1 ${
                activeTab === 'history' ? 'border-amber-400 text-white' : 'border-transparent text-blue-200 hover:text-white'
              }`}
            >
              <History className="w-3.5 h-3.5" />
              <span>Credit Ledger ({transactions.length})</span>
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 md:p-8">
          {activeTab === 'packs' ? (
            <div className="space-y-8">
              
              {/* Highlight: Launch Offer Banner */}
              <div className="bg-gradient-to-r from-amber-500/15 via-orange-500/10 to-amber-500/15 border-2 border-amber-500/40 rounded-2xl p-5 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <span className="bg-amber-600 text-white text-[10px] font-black uppercase px-2 py-0.5 rounded tracking-wide">
                      LAUNCH BUNDLE SPECIAL
                    </span>
                    <span className="text-xs font-bold text-amber-700 dark:text-amber-400">Save 60%</span>
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
                    ₹299 for 30 Credits + All 750 Interview Q&A Packs
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                    Get 30 PDF page credits plus instant lifetime access to the 750 high-frequency tech, engineering & finance interview questions.
                  </p>
                </div>

                <button
                  onClick={handlePurchaseLaunchBundle}
                  disabled={isProcessing}
                  className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-transform active:scale-95 whitespace-nowrap"
                >
                  {isProcessing ? 'Activating...' : 'Get Launch Bundle (₹299)'}
                </button>
              </div>

              {/* Standard Credit Packs Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {PRICING_PACKS.map((pack) => (
                  <div
                    key={pack.id}
                    className={`rounded-2xl p-5 border-2 transition-all flex flex-col justify-between relative ${
                      pack.isPopular
                        ? 'border-blue-600 bg-blue-50/50 dark:bg-blue-950/30 shadow-md ring-2 ring-blue-600/30'
                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-blue-400'
                    }`}
                  >
                    {pack.badge && (
                      <span className={`absolute -top-3 left-4 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        pack.isPopular ? 'bg-blue-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                      }`}>
                        {pack.badge}
                      </span>
                    )}

                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-base mt-1">
                        {pack.name}
                      </h4>
                      <div className="mt-2 flex items-baseline space-x-1">
                        <span className="text-2xl font-black text-slate-900 dark:text-white">
                          {pack.priceInr}
                        </span>
                        <span className="text-xs text-slate-400 font-sans">
                          ({pack.priceUsd})
                        </span>
                      </div>
                      <div className="text-xs font-semibold text-blue-600 dark:text-blue-400 mt-0.5">
                        {pack.pagesLabel} • <span className="text-slate-500">{pack.perPage}</span>
                      </div>

                      <ul className="mt-4 space-y-2 text-xs text-slate-600 dark:text-slate-300 border-t border-slate-100 dark:border-slate-700/60 pt-3">
                        {pack.features.map((feat, fIdx) => (
                          <li key={fIdx} className="flex items-start space-x-2">
                            <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      onClick={() => handlePurchasePack(pack)}
                      disabled={isProcessing}
                      className={`mt-6 w-full py-2.5 rounded-xl font-bold text-xs transition-transform active:scale-95 ${
                        pack.isPopular
                          ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md'
                          : 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-100'
                      }`}
                    >
                      {isProcessing ? 'Processing...' : `Buy ${pack.credits} Credits`}
                    </button>
                  </div>
                ))}
              </div>

              {/* Redeem Promo Code Section */}
              <div className="border-t border-slate-200 dark:border-slate-800 pt-6">
                <div className="max-w-md">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5 flex items-center space-x-1">
                    <Gift className="w-3.5 h-3.5 text-amber-500" />
                    <span>Have a Student Voucher / Promo Code?</span>
                  </label>
                  
                  <form onSubmit={handleRedeemCode} className="flex gap-2">
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="e.g. BONUS5 or EXAMACE"
                      className="flex-1 px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white uppercase font-mono tracking-wider focus:ring-2 focus:ring-blue-600"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold transition-colors"
                    >
                      Apply Code
                    </button>
                  </form>

                  {promoStatus && (
                    <div className={`mt-2 text-xs font-medium ${
                      promoStatus.type === 'success' ? 'text-emerald-600' : 'text-red-500'
                    }`}>
                      {promoStatus.text}
                    </div>
                  )}

                  <p className="text-[11px] text-slate-400 mt-1">
                    Try demo codes: <code className="bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded font-bold text-blue-600">BONUS5</code> (+5 credits) or <code className="bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded font-bold text-blue-600">EXAMACE</code> (+10 credits)
                  </p>
                </div>
              </div>

              {/* Security & Guarantees */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-200 dark:border-slate-800 pt-5 text-xs text-slate-500 dark:text-slate-400">
                <div className="flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-blue-600" />
                  <span>No Auto-Renewals or Hidden Fees</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Zap className="w-4 h-4 text-amber-500" />
                  <span>Instant Credit Top-Up</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-emerald-500" />
                  <span>Credits Never Expire</span>
                </div>
              </div>

            </div>
          ) : (
            /* Credit Ledger / History Tab */
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Recent account activity & credit balance adjustments</span>
                <span>Total records: {transactions.length}</span>
              </div>

              <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-96 overflow-y-auto">
                {transactions.map((tx) => (
                  <div key={tx.id} className="py-3 flex items-center justify-between text-xs">
                    <div>
                      <div className="font-semibold text-slate-800 dark:text-slate-200">
                        {tx.description}
                      </div>
                      <div className="text-slate-400 text-[11px]">
                        {new Date(tx.date).toLocaleString()}
                      </div>
                    </div>
                    <div className={`font-mono font-bold text-sm ${
                      tx.type === 'credit' ? 'text-emerald-600' : 'text-slate-700 dark:text-slate-300'
                    }`}>
                      {tx.type === 'credit' ? `+${tx.amount}` : `-${tx.amount}`} credits
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

