export const INTERVIEW_PACKS = [
  {
    id: 'pack-cs-top50',
    title: 'Top 50 Software Engineering System Design & Coding Q&A',
    category: 'Computer Science & IT',
    questionsCount: 50,
    difficulty: 'All Levels',
    tags: ['System Design', 'Algorithms', 'Databases', 'Concurrency'],
    description: 'Concise handwritten answers to the most frequent interview questions asked at top tech companies.',
    items: [
      {
        id: 'q1',
        question: 'What is the difference between Process and Thread?',
        handwrittenAnswer: 'A Process is an executing program instance with its own isolated address space, heap, and file descriptors. A Thread is a lightweight dispatchable execution unit within a process that shares memory and open files with other threads in the same process, but retains its own stack and registers.',
        mnemonic: 'Process = Independent Household | Thread = Roommates sharing the kitchen and fridge.',
        examRating: 'Asked in 90% of OS interviews'
      },
      {
        id: 'q2',
        question: 'Explain CAP Theorem in Distributed Systems.',
        handwrittenAnswer: 'In an asynchronous network subject to partitions (P), a distributed data store can simultaneously provide at most two guarantees: Consistency (C - every read receives most recent write) or Availability (A - non-failing node returns valid non-error response). You CANNOT choose CA in real networks because partitions are inevitable.',
        mnemonic: 'Pick Partition Tolerance (P) first, then decide: Consistency (CP) or Availability (AP).',
        examRating: 'Core System Design concept'
      },
      {
        id: 'q3',
        question: 'How does indexing speed up database queries?',
        handwrittenAnswer: 'B-Tree indexes maintain sorted balanced tree structures (order ~100s). Instead of an O(N) full table scan, search complexity drops to O(log_B N) node lookups. Trade-off: INSERT/UPDATE operations become slightly slower due to tree rebalancing overhead.',
        mnemonic: 'Index = Table of contents in a 1,000-page book.',
        examRating: 'Database Architect favorite'
      },
      {
        id: 'q4',
        question: 'What happens when you type google.com and press enter?',
        handwrittenAnswer: '1) Browser checks local DNS cache → 2) OS resolver queries Recursive DNS → 3) TCP 3-way handshake over port 443 → 4) TLS 1.3 cryptographic handshake → 5) HTTP/2 GET request sent → 6) Reverse proxy (NGINX/CDN) forwards to backend → 7) Browser parses DOM, builds Render Tree, and repaints.',
        mnemonic: 'DNS → TCP → TLS → HTTP → DOM Render.',
        examRating: 'The classic full-stack question'
      }
    ]
  },
  {
    id: 'pack-quant-finance',
    title: 'Quantitative Finance & Economics Interview Drill',
    category: 'Economics & Business',
    questionsCount: 40,
    difficulty: 'Intermediate',
    tags: ['Black-Scholes', 'Derivatives', 'WACC', 'Portfolio Theory'],
    description: 'Worked handwritten solutions to derivatives pricing, risk metrics, and valuation models.',
    items: [
      {
        id: 'qf1',
        question: 'State the 5 key assumptions of the Black-Scholes Model.',
        handwrittenAnswer: '1) European-style exercise only. 2) Constant risk-free interest rate r and volatility σ. 3) Log-normally distributed stock prices with geometric Brownian motion. 4) No transaction fees or taxes. 5) Frictionless short selling and no arbitrage opportunities.',
        mnemonic: 'CELTS: Constant rates, European, Log-normal, Tax-free, Short-selling allowed.',
        examRating: 'Wall Street quant staple'
      },
      {
        id: 'qf2',
        question: 'How do you calculate Weighted Average Cost of Capital (WACC)?',
        handwrittenAnswer: 'WACC = (E/V * Re) + (D/V * Rd * (1 - Tc))\nWhere E = Market equity, D = Market debt, V = E + D, Re = Cost of equity (CAPM), Rd = Cost of debt, and Tc = Corporate tax rate (interest tax shield effect).',
        mnemonic: 'Equity share * Cost + Debt share * After-tax cost.',
        examRating: 'Corporate finance exam staple'
      }
    ]
  },
  {
    id: 'pack-neet-jee',
    title: 'High-Yield STEM Exam Formula Cram Cards',
    category: 'Physics & Electrical',
    questionsCount: 60,
    difficulty: 'Competitive Exam',
    tags: ['Mechanics', 'Thermodynamics', 'Calculus', 'Organic Mechanisms'],
    description: 'Fast-recall handwritten flashcards with must-memorize formulas and edge cases.',
    items: [
      {
        id: 'stem1',
        question: 'What is the condition for Resonance in a series RLC circuit?',
        handwrittenAnswer: 'At resonance, inductive reactance equals capacitive reactance: XL = XC → ωL = 1/(ωC). Resonant frequency f₀ = 1 / (2π√(LC)). Circuit impedance is purely resistive (Z = R) and current amplitude is at absolute maximum.',
        mnemonic: 'At f₀, L and C cancel each other out: pure resistor behavior.',
        examRating: 'Repeated in 85% of competitive entrance exams'
      },
      {
        id: 'stem2',
        question: 'State the First Law of Thermodynamics and sign convention.',
        handwrittenAnswer: 'ΔU = Q - W (or ΔU = Q + W_on_system). Change in internal energy equals heat added to system minus work done BY the system. Heat in is (+), work done by system is (+).',
        mnemonic: 'Energy can neither be created nor destroyed, only transformed.',
        examRating: 'High-frequency physics question'
      }
    ]
  }
];

