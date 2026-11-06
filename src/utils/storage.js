// LocalStorage manager for credits, saved notes, and transactions

const STORAGE_KEYS = {
  CREDITS: 'inkscribe_credits_balance',
  SAVED_NOTES: 'inkscribe_saved_notes',
  TRANSACTIONS: 'inkscribe_transactions',
  THEME: 'inkscribe_theme_mode'
};

const INITIAL_CREDITS = 12; // Free bonus welcome credits for new users

export const getCreditBalance = () => {
  try {
    const val = localStorage.getItem(STORAGE_KEYS.CREDITS);
    if (val === null) {
      localStorage.setItem(STORAGE_KEYS.CREDITS, String(INITIAL_CREDITS));
      return INITIAL_CREDITS;
    }
    return parseInt(val, 10) || 0;
  } catch (e) {
    return INITIAL_CREDITS;
  }
};

export const deductCredits = (amount, noteTitle) => {
  const current = getCreditBalance();
  if (current < amount) return false;

  const next = current - amount;
  try {
    localStorage.setItem(STORAGE_KEYS.CREDITS, String(next));
    addTransaction({
      type: 'debit',
      amount,
      description: `Generated: "${noteTitle.slice(0, 35)}..." (${amount} page${amount > 1 ? 's' : ''})`,
      date: new Date().toISOString()
    });
  } catch (e) {
    console.error('Storage write error', e);
  }
  return true;
};

export const addCredits = (amount, packName, priceInr) => {
  const current = getCreditBalance();
  const next = current + amount;
  try {
    localStorage.setItem(STORAGE_KEYS.CREDITS, String(next));
    addTransaction({
      type: 'credit',
      amount,
      description: `Top-up: ${packName} (${priceInr})`,
      date: new Date().toISOString()
    });
  } catch (e) {
    console.error('Storage write error', e);
  }
  return next;
};

export const redeemPromoCode = (code) => {
  const normalized = code.trim().toUpperCase();
  const validCodes = {
    'BONUS5': { credits: 5, label: 'Early Bird Student Bonus (+5 credits)' },
    'EXAMACE': { credits: 10, label: 'Exam Ace Booster (+10 credits)' },
    'FINALS2026': { credits: 15, label: 'Semester Finals Pass (+15 credits)' },
    'SCRIBPRO': { credits: 20, label: 'Creator Welcome Pass (+20 credits)' }
  };

  const redeemed = JSON.parse(localStorage.getItem('inkscribe_redeemed_codes') || '[]');
  if (redeemed.includes(normalized)) {
    return { success: false, message: 'This promo code has already been redeemed on this browser.' };
  }

  if (validCodes[normalized]) {
    const bonus = validCodes[normalized];
    addCredits(bonus.credits, `Promo Code: ${normalized}`, '₹0 Free');
    redeemed.push(normalized);
    localStorage.setItem('inkscribe_redeemed_codes', JSON.stringify(redeemed));
    return { success: true, credits: bonus.credits, label: bonus.label };
  }

  return { success: false, message: 'Invalid promo code. Try BONUS5 or EXAMACE' };
};

export const getTransactions = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
    return data ? JSON.parse(data) : [
      {
        id: 'tx-welcome',
        type: 'credit',
        amount: INITIAL_CREDITS,
        description: 'Welcome Bonus Credits (Free Tier)',
        date: new Date().toISOString()
      }
    ];
  } catch (e) {
    return [];
  }
};

const addTransaction = (entry) => {
  try {
    const txs = getTransactions();
    const updated = [{ id: 'tx-' + Date.now(), ...entry }, ...txs].slice(0, 50);
    localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(updated));
  } catch (e) {
    console.error(e);
  }
};

export const getSavedNotes = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.SAVED_NOTES);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
};

export const saveNoteToVault = (note) => {
  try {
    const notes = getSavedNotes();
    // Check if already saved by id
    const existingIndex = notes.findIndex(n => n.id === note.id);
    let updated;
    if (existingIndex >= 0) {
      updated = [...notes];
      updated[existingIndex] = { ...note, updatedAt: new Date().toISOString() };
    } else {
      updated = [{ ...note, createdAt: new Date().toISOString(), isSaved: true }, ...notes];
    }
    localStorage.setItem(STORAGE_KEYS.SAVED_NOTES, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error(e);
    return [];
  }
};

export const removeNoteFromVault = (noteId) => {
  try {
    const notes = getSavedNotes();
    const updated = notes.filter(n => n.id !== noteId);
    localStorage.setItem(STORAGE_KEYS.SAVED_NOTES, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error(e);
    return [];
  }
};

