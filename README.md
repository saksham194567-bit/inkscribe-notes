# InkScribe AI – Handwritten Exam Notes & PDF Study Packs

> **Inspired by Scrib (EasyLearnova)**, **InkScribe AI** is an original, privacy-first web application engineered to transform any topic, lecture outline, or exam syllabus into authentic, printable handwritten notebook pages and multi-page PDF study packs.

---

## 🌟 Key Features & User Flows

1. **AI Handwritten Note Studio**:
   - **Input**: Enter any academic topic, prompt, or paste raw lecture notes/syllabus outlines.
   - **Format Options**:
     - *Quick Revision Sheet* (1 Page, high-yield summary, formulas & mnemonics, 1 credit)
     - *Exam Cram Pack* (2 Pages, worked examples, pitfalls & diagrams, 2 credits)
     - *Full Syllabus Breakdown* (3 Pages, comprehensive derivations & comparison matrices, 3 credits)
   - **Tactile Paper Styles**:
     - College Ruled (classic notebook blue lines with red margin)
     - Vintage Manila Parchment (aged study paper)
     - Engineering Grid (quadrille graph paper for math & circuits)
     - Bullet Journal Dot Grid
     - Ivory Unruled Plain
   - **Handwriting Fonts & Inks**:
     - 5 distinct handwriting styles: *Fluid Student Cursive (Caveat)*, *Textbook Ballpoint (Kalam)*, *Clean Revision Print (Patrick Hand)*, *Draftsman Block (Architects Daughter)*, and *Dynamic Scrawl (Indie Flower)*.
     - 5 authentic ink formulations: Pilot Royal Blue, Midnight Gel Navy, Carbon Black, Graphite Pencil, and Revision Burgundy.

2. **Interactive Multi-Page Notebook Reader & PDF Exporter**:
   - Realistic notebook texture with spiral binder ring holes, red margins, and margin annotations (*"★ 10-Mark Question"*, *"Watch boundary conditions"*).
   - Dynamic SVG Academic Diagrams: TCP Handshake timeline, AVL Tree balance, EM Wave propagation, Photosynthesis Z-scheme, Supply & Demand curves, and Set Theory Venn diagrams.
   - **Inline Edit Mode**: Click any handwritten paragraph, heading, or formula to edit directly on the notebook sheet before printing!
   - **Multi-page A4 Vector PDF Generation**: Powered by `jspdf` and `html2canvas` for high-resolution 2x retina output.
   - Direct Print with dedicated `@media print` stylesheets.

3. **50+ Pre-Made Sample Notes Library**:
   - Instant preview of 50+ topics across:
     - Computer Science & IT (TCP/IP, BST/AVL, DBMS Normalization, CPU Scheduling, System Design)
     - Physics & Electrical (Maxwell's Equations, Newton's Laws, Quantum Mechanics, PN Junction)
     - Mathematics (Tabular Integration by Parts, Eigenvalues, Bayes' Theorem, ODEs)
     - Chemistry & Biology (Photosynthesis, DNA Replication, Cellular Respiration, SN1 vs SN2)
     - Engineering & Tech (Karnaugh Maps, PID Controllers, Stress-Strain)
     - Economics & Business (Supply & Demand Elasticity, IS-LM, CAPM/WACC)
     - History & Humanities (French Revolution, WW1, Cold War)
   - Searchable by keywords, filterable by discipline and difficulty.
   - Full-screen Interactive Preview Drawer with page flipper.

4. **Pay-As-You-Go Credit System & Promo Codes**:
   - Zero recurring subscriptions or auto-renewals.
   - 1 credit = 1 page inside the generated PDF.
   - Transparent pricing packs matching the reference:
     - Starter Pack (2 credits) – ₹19 ($0.49)
     - Revision Pack (10 credits) – ₹89 ($1.49)
     - Exam Beast Pack (20 credits) – ₹169 ($2.99)
     - Semester Pro Pack (40 credits) – ₹319 ($4.99)
     - Launch Bundle (30 credits + 750 Q&A pack) – ₹299 ($4.99)
   - Interactive Credit Wallet with instant simulated top-up, transaction ledger, and promo code redemption:
     - `BONUS5`: +5 bonus credits
     - `EXAMACE`: +10 bonus credits
     - `FINALS2026`: +15 bonus credits

5. **750 Exam & Interview Q&A Cards**:
   - Ready-to-study high-frequency questions for Tech System Design, Quant Finance, and Competitive STEM exams.
   - Flip cards to reveal handwritten answer keys and memory mnemonics.
   - One-click "Open in Studio" to turn any question into a full printable sheet.

6. **My Study Vault (Dashboard)**:
   - Persists all generated notes in browser storage.
   - **Free Re-downloads Forever**: Re-download previously generated PDFs anytime at zero credit cost.

---

## 🔒 Privacy & Safety Guarantees

- **100% Local & Private**: No personal credentials, login passwords, or notes are transmitted to third-party tracking services or external databases.
- **Mock / Localized Backend**: Credits, transactions, and saved notes persist securely in browser `localStorage`.
- **Original Code & Assets**: Free Google Fonts, handcrafted SVG diagrams, and original layout styling.

---

## 🛠️ Project Structure

```
classflow/
├── public/                     # Static icons & assets
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Header, credit wallet, theme switcher
│   │   ├── Hero.jsx            # High-conversion hero with instant generator
│   │   ├── NoteStudio.jsx      # Configuration studio (paper, ink, fonts, pack)
│   │   ├── NotebookRenderer.jsx# Realistic handwritten sheet & SVG diagrams
│   │   ├── MultiPageViewer.jsx # Multi-page reader, zoom, inline editor, PDF export
│   │   ├── SampleLibrary.jsx   # 50+ curated preview library with search/filters
│   │   ├── SamplePreviewModal.jsx# Full-screen modal reader
│   │   ├── PricingModal.jsx    # Credit packs, promo codes, transaction history
│   │   ├── InterviewPackModal.jsx# 750 Q&A interview flashcards
│   │   ├── SavedVault.jsx      # User dashboard & free re-download manager
│   │   ├── FaqSection.jsx      # Searchable accordion FAQ
│   │   ├── Footer.jsx          # Navigation, ethics disclaimer, policies
│   │   └── Toast.jsx           # Notification toast manager
│   ├── data/
│   │   ├── templates.js        # Paper styles, ink colors, fonts, categories
│   │   ├── sampleNotes.js      # 50+ rich academic notes & extended directory
│   │   └── interviewPacks.js   # 750 Q&A interview packs
│   ├── utils/
│   │   ├── handwritingEngine.js# Procedural note generator for custom topics
│   │   ├── pdfGenerator.js     # High-res multi-page jsPDF + html2canvas engine
│   │   └── storage.js          # LocalStorage credit wallet & saved notes
│   ├── App.jsx                 # Main application state orchestrator
│   ├── index.css               # Tailwind directives & paper line rules
│   └── main.jsx                # React root mount
├── index.html                  # HTML template with Google Fonts
├── tailwind.config.js          # Tailwind theme extensions
├── vite.config.js              # Vite config with optimized code chunking
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- npm (v9+)

### Installation
```bash
git clone <repo-url>
cd classflow
npm install
```

### Development Server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### Production Build
```bash
npm run build
```
The optimized, production-ready static files will be placed into the `dist/` directory.

### Preview Production Build Locally
```bash
npm run preview
```

---

## 🌐 Public Deployment

Because the application is a client-side React SPA, it can be deployed to any public hosting provider with zero configuration:

### Option A: Surge.sh (Free, Instant)
```bash
npx surge dist --domain inkscribe-ai.surge.sh
```

### Option B: Vercel
```bash
npx vercel deploy --prod
```

### Option C: Netlify
```bash
npx netlify deploy --prod --dir=dist
```

### Option D: GitHub Pages
Use `gh-pages` or GitHub Actions to deploy the `dist/` folder.

