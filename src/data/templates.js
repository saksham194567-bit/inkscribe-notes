export const PAPER_STYLES = [
  {
    id: 'ruled',
    name: 'College Ruled',
    desc: 'Classic blue ruled lines with left red margin',
    cssClass: 'paper-ruled',
    hasMargin: true,
    bgTone: '#ffffff',
    marginColor: '#f87171'
  },
  {
    id: 'parchment',
    name: 'Vintage Manila',
    desc: 'Warm textured parchment for classic study notes',
    cssClass: 'paper-parchment',
    hasMargin: true,
    bgTone: '#fdfbf7',
    marginColor: '#d97706'
  },
  {
    id: 'grid',
    name: 'Engineering Grid',
    desc: 'Quadrille graph paper perfect for math & circuits',
    cssClass: 'paper-grid',
    hasMargin: false,
    bgTone: '#ffffff',
    marginColor: 'transparent'
  },
  {
    id: 'dot',
    name: 'Bullet Journal Dot',
    desc: 'Subtle dotted matrix for flexible notes & diagrams',
    cssClass: 'paper-dot',
    hasMargin: false,
    bgTone: '#ffffff',
    marginColor: 'transparent'
  },
  {
    id: 'plain',
    name: 'Ivory Unruled',
    desc: 'Clean blank canvas without distracting lines',
    cssClass: 'paper-plain',
    hasMargin: false,
    bgTone: '#fafaf9',
    marginColor: 'transparent'
  }
];

export const INK_COLORS = [
  {
    id: 'blue',
    name: 'Pilot Royal Blue',
    colorHex: '#1d4ed8',
    label: 'Standard Blue 0.5mm',
    cssColor: 'text-blue-700'
  },
  {
    id: 'navy',
    name: 'Midnight Gel Navy',
    colorHex: '#0f172a',
    label: 'Dark Ink Pen',
    cssColor: 'text-slate-900'
  },
  {
    id: 'black',
    name: 'Carbon Ballpoint',
    colorHex: '#18181b',
    label: 'Deep Black',
    cssColor: 'text-zinc-900'
  },
  {
    id: 'pencil',
    name: 'Graphite 2B Pencil',
    colorHex: '#475569',
    label: 'Soft Graphite',
    cssColor: 'text-slate-600'
  },
  {
    id: 'red',
    name: 'Revision Burgundy',
    colorHex: '#b91c1c',
    label: 'Teacher Red / Exam Key',
    cssColor: 'text-red-700'
  }
];

export const HANDWRITING_FONTS = [
  {
    id: 'caveat',
    name: 'Fluid Student Cursive',
    fontFamily: "'Caveat', cursive",
    desc: 'Natural, slightly expressive student handwriting',
    previewText: 'Photosynthesis occurs in chloroplasts'
  },
  {
    id: 'kalam',
    name: 'Textbook Ballpoint',
    fontFamily: "'Kalam', cursive",
    desc: 'Legible, rounded Indian exam note style',
    previewText: 'Theorem: Energy is conserved in closed systems'
  },
  {
    id: 'patrick',
    name: 'Clean Revision Print',
    fontFamily: "'Patrick Hand', cursive",
    desc: 'Crisp, highly readable compact handwriting',
    previewText: 'O(log N) search efficiency via binary tree'
  },
  {
    id: 'architect',
    name: 'Draftsman / Math Script',
    fontFamily: "'Architects Daughter', cursive",
    desc: 'Rigorous architectural block letters for formulas',
    previewText: 'F = m · a & Delta H = q_p'
  },
  {
    id: 'indie',
    name: 'Quick Lecture Scrawl',
    fontFamily: "'Indie Flower', cursive",
    desc: 'Dynamic quick scrawl with organic personality',
    previewText: 'Exam tip: Always verify boundary conditions!'
  }
];

export const STUDY_PACKS = [
  {
    id: 'summary',
    name: 'Quick Revision Sheet',
    pages: 1,
    credits: 1,
    desc: '1-page ultra-dense recap with core formulas & mnemonics',
    badge: 'Fast Recap'
  },
  {
    id: 'exam',
    name: 'Exam Cram Pack',
    pages: 2,
    credits: 2,
    desc: '2 pages covering high-yield questions, worked examples & warnings',
    badge: 'Most Popular'
  },
  {
    id: 'syllabus',
    name: 'Full Syllabus Breakdown',
    pages: 3,
    credits: 3,
    desc: '3 pages with thorough conceptual proofs, sketches & side annotations',
    badge: 'Comprehensive'
  }
];

export const SUBJECT_CATEGORIES = [
  'All Subjects',
  'Computer Science & IT',
  'Physics & Electrical',
  'Mathematics',
  'Chemistry & Biology',
  'Engineering & Tech',
  'Economics & Business',
  'History & Humanities'
];

