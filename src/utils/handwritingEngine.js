import { SAMPLE_NOTES } from '../data/sampleNotes.js';

// Pre-indexed knowledge bank for high-yield exam subjects
const TOPIC_KNOWLEDGE_BASE = {
  // --- COMPUTER SCIENCE ---
  'recursion': {
    subject: 'Computer Science',
    category: 'Computer Science & IT',
    diagramType: 'flowchart',
    definition: 'Recursion is a programming paradigm where a function calls itself directly or indirectly to solve smaller subproblems of the same type until reaching a predefined terminating condition known as the base case.',
    axioms: [
      'Base Case Invariant: Every recursive call must strictly converge toward the terminating condition to prevent infinite stack overflow.',
      'Call Stack Memory: Each activation record allocates stack space for local variables and return addresses (Auxiliary Space O(N) without tail-call optimization).',
      'Divide-and-Conquer Recurrence: T(N) = a·T(N/b) + f(N) solvable via Master Theorem.',
      'Tail Call Optimization (TCO): When the recursive call is the final operation in the function, the compiler can reuse current stack frame in O(1) space.'
    ],
    formulaTitle: 'Master Theorem Recurrence Relation',
    formulaContent: 'T(n) = a·T(n/b) + O(n^d)\n• Case 1: If d < log_b(a) ⇒ T(n) = O(n^(log_b a))\n• Case 2: If d = log_b(a) ⇒ T(n) = O(n^d · log n)\n• Case 3: If d > log_b(a) ⇒ T(n) = O(n^d)',
    examTip: 'Examiners always check: 1) Did you verify n <= 0 base case before recursive calls? 2) State auxiliary stack space explicitly in Big-O analysis!',
    pitfalls: 'Forgetting to return the recursive call result (e.g. `return recurse(n-1)`) causing undefined behavior, or passing variables by reference unintentionally.',
    mnemonic: '"BRD" Rule: Base case first, Recursive step, Divide smaller!',
    comparisonHeaders: ['Aspect', 'Recursion', 'Iteration (Loops)'],
    comparisonRows: [
      ['State Management', 'Implicit in OS Call Stack', 'Explicit counter / pointer variables'],
      ['Space Complexity', 'O(Depth) stack memory overhead', 'O(1) in-place memory'],
      ['Code Readability', 'Natural for trees/graphs/backtracking', 'Can become cumbersome for nested trees'],
      ['Termination Risk', 'StackOverflowError on deep depth', 'Infinite loop consuming CPU clock cycles']
    ]
  },

  'binary search': {
    subject: 'Data Structures & Algorithms',
    category: 'Computer Science & IT',
    diagramType: 'tree',
    definition: 'Binary Search is an optimal divide-and-conquer search algorithm operating on sorted monotonic arrays or monotonic search spaces, reducing the search interval by half each iteration.',
    axioms: [
      'Monotonicity Requirement: Array must be sorted in non-decreasing order: A[i] ≤ A[i+1].',
      'Mid Calculation: Use `mid = low + (high - low) / 2` to prevent 32-bit signed integer overflow.',
      'Logarithmic Convergence: Array size halves each iteration: N, N/2, N/4, ..., 1 ⇒ Time Complexity = O(log₂ N).',
      'Boundary Invariant: Search space is strictly [low, high] or [low, high) based on loop conditional `while (low <= high)`.'
    ],
    formulaTitle: 'Search Space Reduction & Complexity',
    formulaContent: 'Search interval after k steps: L_k = N / 2^k\nHalts when L_k ≤ 1 ⇒ 2^k = N ⇒ k = ⌈log₂ N⌉\nWorst Case Comparisons: ⌊log₂ N⌋ + 1',
    examTip: 'Watch off-by-one errors! If `low <= high`, use `high = mid - 1` and `low = mid + 1`. If `low < high`, use `high = mid`.',
    pitfalls: 'Writing `mid = (low + high) / 2` which overflows to negative numbers when low + high > 2^31 - 1 in Java/C++.',
    mnemonic: '"Look Middle, Cut Half, Shift Bounds" (LMCS)',
    comparisonHeaders: ['Feature', 'Linear Search', 'Binary Search'],
    comparisonRows: [
      ['Precondition', 'Unsorted data allowed', 'Must be strictly sorted / monotonic'],
      ['Time Complexity', 'O(N) worst and average case', 'O(log N) worst and average case'],
      ['Data Structures', 'Arrays, Linked Lists, Streams', 'Random-access arrays only (O(1) indexing)'],
      ['Cache Locality', 'Excellent linear sequential access', 'Jumps across memory pages on large arrays']
    ]
  },

  'acid': {
    subject: 'Database Systems',
    category: 'Computer Science & IT',
    diagramType: 'venn',
    definition: 'ACID is the set of four standard transactional guarantees (Atomicity, Consistency, Isolation, Durability) ensuring reliable processing of database transactions despite crashes and concurrency.',
    axioms: [
      'Atomicity (All-or-Nothing): A transaction completes entirely or is rolled back with zero partial state changes (WAL / Undo Logs).',
      'Consistency: Data transitions only from one valid state to another, enforcing constraints, foreign keys, and triggers.',
      'Isolation: Concurrent execution yields identical outcome to serial execution (Concurrency Control via 2PL / MVCC).',
      'Durability: Once committed, state changes survive system crashes and power loss (Redo Logs / Fsync to non-volatile disk).'
    ],
    formulaTitle: 'Isolation Levels & Concurrency Anomalies',
    formulaContent: 'Read Uncommitted: Dirty Read ✓ | Non-Repeatable ✓ | Phantom ✓\nRead Committed:   Dirty Read ✗ | Non-Repeatable ✓ | Phantom ✓\nRepeatable Read:  Dirty Read ✗ | Non-Repeatable ✗ | Phantom ✓\nSerializable:     Dirty Read ✗ | Non-Repeatable ✗ | Phantom ✗',
    examTip: 'In exams, ACID is tested with real crash scenarios. Explain how WAL (Write-Ahead Logging) enables both Atomicity (undo) and Durability (redo).',
    pitfalls: 'Confusing Consistency in ACID with Consistency in CAP theorem. ACID consistency = schema integrity; CAP consistency = single-copy read equivalence.',
    mnemonic: '"ACID": All or none, Correct rules, Isolated reads, Durable on disk.',
    comparisonHeaders: ['Property', 'Enforcement Mechanism', 'Failure Prevented'],
    comparisonRows: [
      ['Atomicity', 'Undo Logs & Rollback Segments', 'Half-finished transactions leaving corrupted state'],
      ['Consistency', 'Schema declarative constraints & triggers', 'Invalid business rules or foreign key orphans'],
      ['Isolation', 'Locks (2PL) or MVCC snapshot read', 'Race conditions, dirty reads, lost updates'],
      ['Durability', 'Write-Ahead Log (WAL) flushed via fsync', 'In-memory buffer loss during sudden power outage']
    ]
  },

  // --- PHYSICS & ELECTRICAL ---
  'ohm': {
    subject: 'Electrical Engineering & Physics',
    category: 'Physics & Electrical',
    diagramType: 'circuit',
    definition: "Ohm's Law states that the current flowing through a metallic conductor between two points is directly proportional to the potential difference across the two points, provided physical conditions (temperature, pressure) remain constant.",
    axioms: [
      'Constitutive Relation: V = I · R (where V is Voltage in Volts, I is Current in Amperes, R is Resistance in Ohms).',
      'Linear I-V Characteristic: Ohmic conductors exhibit straight-line V vs I through origin with slope = R.',
      'Non-Ohmic Devices: Diodes, transistors, and filament lamps have non-linear dynamic resistance R_dyn = dV/dI.',
      'Joule Heating Law: Power dissipated as heat: P = V · I = I² · R = V² / R (Watts).'
    ],
    formulaTitle: "Ohm's Law & Kirchhoff's Laws (KVL & KCL)",
    formulaContent: '1) V = I · R  ⇒  I = V / R  ⇒  R = V / I\n2) KCL (Node Rule): Σ I_in = Σ I_out (Conservation of Charge)\n3) KVL (Loop Rule): Σ V_drops + Σ V_sources = 0 (Conservation of Energy)\n4) Equivalent Resistance: Series: R_eq = Σ R_i | Parallel: 1/R_eq = Σ (1/R_i)',
    examTip: 'State temperature constancy condition! Ohm\'s law fails if temperature rises because lattice vibrations increase resistivity: R(T) = R₀[1 + α(T - T₀)].',
    pitfalls: 'Applying V = IR directly to semiconductor junctions without accounting for threshold barrier potential (0.7V for Silicon).',
    mnemonic: '"V = I · R" (Voltage is on top of the Ohm triangle, I and R are side-by-side).',
    comparisonHeaders: ['Property', 'Series Circuit', 'Parallel Circuit'],
    comparisonRows: [
      ['Current (I)', 'Identical through all components', 'Splits at junctions: I_total = I₁ + I₂ + ...'],
      ['Voltage (V)', 'Splits across resistors: V = V₁ + V₂', 'Identical across all parallel branches'],
      ['Equivalent Resistance', 'R_eq = R₁ + R₂ (Always greater than largest)', '1/R_eq = 1/R₁ + 1/R₂ (Always less than smallest)'],
      ['Component Failure', 'Open circuit breaks entire loop', 'Other branches continue functioning normally']
    ]
  },

  'newton': {
    subject: 'Classical Mechanics',
    category: 'Physics & Electrical',
    diagramType: 'emwave',
    definition: "Newton's Laws of Motion form the foundation of classical mechanics, describing the relationship between the motion of a physical body and the forces acting upon it.",
    axioms: [
      '1st Law (Law of Inertia): An object remains at rest or in uniform velocity unless acted upon by a non-zero net external force.',
      '2nd Law (Fundamental Law): F_net = dp/dt = d(mv)/dt. For constant mass: F_net = m · a.',
      '3rd Law (Action-Reaction): For every action force F_AB, there is an equal and opposite reaction force F_BA = -F_AB acting on DIFFERENT bodies.',
      'Free-Body Diagram (FBD): Isolate body, draw all contact forces (Normal N, Friction f_s/f_k, Tension T) and field forces (Gravity mg).'
    ],
    formulaTitle: 'Equations of Motion & Force Resolutions',
    formulaContent: 'Σ F_x = m · a_x   and   Σ F_y = m · a_y\nFriction: Static f_s ≤ μ_s · N  |  Kinetic f_k = μ_k · N\nWork-Energy Theorem: W_net = ΔKE = ½ m(v_f² - v_i²)\nImpulse-Momentum: J = ∫ F dt = Δp = m·v_f - m·v_i',
    examTip: 'Action and reaction forces NEVER cancel each other out because they act on two different bodies! Always state target body in FBD.',
    pitfalls: 'Assuming Normal Force N always equals mg. On an incline of angle θ, N = mg · cos(θ)!',
    mnemonic: '"I-A-R": Inertia (1st), Acceleration proportional to Force (2nd), Reaction equal & opposite (3rd).',
    comparisonHeaders: ['Law', 'Core Principle', 'Governing Equation'],
    comparisonRows: [
      ['1st Law', 'Inertia / Equilibrium condition', 'If Σ F = 0 ⇒ a = 0 (v = const)'],
      ['2nd Law', 'Dynamic acceleration from net force', 'F_net = m · a (Vector sum)'],
      ['3rd Law', 'Pairwise interaction between bodies', 'F_12 = - F_21 (Simultaneous, opposite)'],
      ['Conservation', 'Conservation of linear momentum', 'If F_ext = 0 ⇒ p_total = const']
    ]
  },

  // --- CHEMISTRY & BIOLOGY ---
  'dna': {
    subject: 'Molecular Biology & Genetics',
    category: 'Chemistry & Biology',
    diagramType: 'dna',
    definition: 'Deoxyribonucleic Acid (DNA) is a double-stranded helical polymer composed of nucleotide monomers that encodes genetic information for biological development, functioning, and heredity.',
    axioms: [
      'Antiparallel Strands: One strand runs 5\' → 3\' (phosphate to hydroxyl), complementary strand runs 3\' → 5\'.',
      'Chargaff\'s Rules: In double-stranded DNA, molar ratio of Adenine equals Thymine (A = T, 2 hydrogen bonds), Guanine equals Cytosine (G ≡ C, 3 hydrogen bonds).',
      'Semi-Conservative Replication: Meselson-Stahl experiment proved each daughter helix contains one original parent strand and one newly synthesized strand.',
      'Polymerase Directionality: DNA Polymerase III synthesizes exclusively in 5\' → 3\' direction, producing a continuous Leading strand and discontinuous Okazaki fragments on the Lagging strand.'
    ],
    formulaTitle: 'Helical Dimensions & Chemical Bonding',
    formulaContent: '• Diameter of Double Helix: 2.0 nm (20 Å)\n• Distance per base pair: 0.34 nm (3.4 Å)\n• One complete helical turn (10 base pairs): 3.4 nm (34 Å)\n• Hydrogen bonds: A=T (2 H-bonds) | G≡C (3 H-bonds: higher Tm melting temp!)',
    examTip: 'High GC content increases DNA melting temperature (Tm) because G≡C triple bonds require significantly more thermal energy to denature than A=T double bonds!',
    pitfalls: 'Mixing up 5\' and 3\' ends: DNA Polymerase adds nucleotides strictly to the free 3\'-OH group of the preceding nucleotide!',
    mnemonic: '"Pure As Gold" = Purines (A, G - 2 rings); "CUT the Py" = Pyrimidines (C, U, T - 1 ring).',
    comparisonHeaders: ['Feature', 'DNA', 'RNA'],
    comparisonRows: [
      ['Sugar Unit', '2\'-Deoxyribose (lacks 2\'-OH)', 'Ribose (has reactive 2\'-OH)'],
      ['Nitrogenous Bases', 'Adenine, Guanine, Cytosine, Thymine', 'Adenine, Guanine, Cytosine, Uracil'],
      ['Strand Structure', 'Double helix (B-form standard)', 'Single-stranded (folds into hairpins/loops)'],
      ['Stability', 'Highly stable for long-term genome storage', 'Transient, rapidly degraded by RNases']
    ]
  },

  'respiration': {
    subject: 'Biochemistry & Cell Biology',
    category: 'Chemistry & Biology',
    diagramType: 'cell',
    definition: 'Cellular Respiration is the catabolic metabolic pathway by which biochemical energy is harvested from glucose through controlled oxidation, yielding ATP, water, and carbon dioxide.',
    axioms: [
      'Glycolysis (Cytoplasm): 1 Glucose (6C) → 2 Pyruvate (3C) + 2 net ATP (substrate-level) + 2 NADH (Anaerobic).',
      'Link Reaction (Mitochondrial Matrix): Pyruvate + CoA + NAD⁺ → Acetyl-CoA (2C) + CO₂ + NADH.',
      'Krebs Cycle / Citric Acid Cycle: Acetyl-CoA condenses with Oxaloacetate (4C) to form Citrate (6C), yielding 3 NADH, 1 FADH₂, 1 GTP/ATP per turn.',
      'Oxidative Phosphorylation (Inner Mitochondrial Membrane): Electron Transport Chain (Complexes I-IV) pumps H⁺ into intermembrane space; ATP Synthase drives chemiosmotic synthesis.'
    ],
    formulaTitle: 'Overall Reaction & ATP Energy Yield',
    formulaContent: 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ~30-32 ATP (ΔG° = -2870 kJ/mol)\n• Glycolysis: +2 ATP net + 2 NADH (~3-5 ATP)\n• Pyruvate Oxidation: 2 NADH (~5 ATP)\n• Citric Acid Cycle (2 turns): +2 ATP/GTP + 6 NADH (~15 ATP) + 2 FADH₂ (~3 ATP)\n• 1 NADH ≈ 2.5 ATP  |  1 FADH₂ ≈ 1.5 ATP',
    examTip: 'Oxygen is the FINAL electron acceptor in the ETC! In its absence, electrons back up, NAD⁺ is depleted, and cell shifts to lactic acid or ethanol fermentation.',
    pitfalls: 'Claiming exactly 36 or 38 ATP. Modern P/O ratios give ~30-32 ATP due to proton leakage and transport costs of pyruvate/ATP across inner membrane.',
    mnemonic: '"Can I Keep Selling Sex For Money, Officer?" (Citrate, Isocitrate, α-Ketoglutarate, Succinyl-CoA, Succinate, Fumarate, Malate, Oxaloacetate).',
    comparisonHeaders: ['Stage', 'Location', 'Key Products per Glucose'],
    comparisonRows: [
      ['Glycolysis', 'Cytoplasm (Cytosol)', '2 Pyruvate, 2 net ATP, 2 NADH'],
      ['Pyruvate Dehydrogenase', 'Mitochondrial Matrix', '2 Acetyl-CoA, 2 CO₂, 2 NADH'],
      ['Krebs Cycle', 'Mitochondrial Matrix', '4 CO₂, 2 ATP, 6 NADH, 2 FADH₂'],
      ['Oxidative Phosphorylation', 'Inner Mitochondrial Membrane', '~26-28 ATP, 6 H₂O (uses 6 O₂)']
    ]
  },

  // --- MATHEMATICS ---
  'eigen': {
    subject: 'Linear Algebra',
    category: 'Mathematics',
    diagramType: 'calculus',
    definition: 'An eigenvector of a square linear operator A is a non-zero vector v whose direction remains unchanged when A is applied, being scaled by a scalar factor λ called the eigenvalue: A·v = λ·v.',
    axioms: [
      'Characteristic Equation: det(A - λ·I) = 0. Roots of this polynomial of degree n give the eigenvalues.',
      'Eigenspace: For each eigenvalue λ_i, the eigenspace is the null space Null(A - λ_i·I).',
      'Trace and Determinant Invariants: Trace(A) = Σ λ_i (sum of eigenvalues), det(A) = Π λ_i (product of eigenvalues).',
      'Diagonalization Theorem: Matrix A is diagonalizable as A = P · D · P⁻¹ if and only if it has n linearly independent eigenvectors.'
    ],
    formulaTitle: 'Characteristic Polynomial & Spectral Decomposition',
    formulaContent: 'A · v = λ · v  ⇒  (A - λ·I) · v = 0\n1) Solve det(A - λ·I) = 0 for eigenvalues λ_i\n2) Substitute λ_i into (A - λ_i·I) · v = 0 to find eigenvectors\n3) If symmetric (A = A^T): all eigenvalues are REAL and eigenvectors are ORTHOGONAL!',
    examTip: 'Check your roots instantly: The sum of eigenvalues MUST equal the trace of A (sum of main diagonal elements), and their product MUST equal det(A)!',
    pitfalls: 'Forgetting that eigenvectors MUST be non-zero (v ≠ 0). The zero vector satisfies A·0 = λ·0 trivially, so it is never an eigenvector.',
    mnemonic: '"Trace is Sum, Det is Product" (TS-DP verification shortcut).',
    comparisonHeaders: ['Concept', 'Algebraic Multiplicity (AM)', 'Geometric Multiplicity (GM)'],
    comparisonRows: [
      ['Definition', 'Number of times root λ appears in det(A-λI)', 'Dimension of Null(A - λI), i.e., # of independent eigenvectors'],
      ['Inequality Bound', '1 ≤ GM(λ) ≤ AM(λ)', 'Always bounded above by AM'],
      ['Diagonalizability', 'If AM = GM for all eigenvalues', 'Matrix is diagonalizable iff GM = AM for all λ'],
      ['Defective Case', 'AM > GM occurs in shear matrices', 'Produces Jordan canonical blocks']
    ]
  },

  'bayes': {
    subject: 'Probability & Statistics',
    category: 'Mathematics',
    diagramType: 'venn',
    definition: "Bayes' Theorem provides a mathematical framework for updating prior probability estimates of a hypothesis H in light of newly observed evidence E.",
    axioms: [
      'Prior Probability P(H): Initial belief before observing evidence E.',
      'Likelihood P(E|H): Probability of observing evidence E given hypothesis H is true.',
      'Marginal Likelihood P(E): Total probability of evidence across all mutually exclusive hypotheses via Law of Total Probability.',
      'Posterior Probability P(H|E): Updated probability of hypothesis after observing evidence.'
    ],
    formulaTitle: "Bayes' Theorem & Law of Total Probability",
    formulaContent: 'P(H | E) = [ P(E | H) · P(H) ] / P(E)\nWhere P(E) = P(E | H)·P(H) + P(E | ¬H)·P(¬H)\nFor partition {A_1, ..., A_k}:\nP(A_i | B) = [ P(B | A_i) · P(A_i) ] / [ Σ P(B | A_j) · P(A_j) ]',
    examTip: 'Base Rate Fallacy! Even with a 99% accurate medical test (sensitivity), if the disease prevalence P(H) is 0.1%, the posterior P(Disease|Positive) may still be under 10%!',
    pitfalls: 'Confusing P(A|B) with P(B|A) (the Prosecutor\'s Fallacy). P(Spots|Measles) ≈ 1 does not mean P(Measles|Spots) ≈ 1.',
    mnemonic: '"Posterior = (Likelihood × Prior) ÷ Evidence" (PLE formula).',
    comparisonHeaders: ['Component', 'Notation', 'Meaning in Medical Diagnosis'],
    comparisonRows: [
      ['Prior', 'P(Disease)', 'Base rate prevalence in population'],
      ['Likelihood', 'P(+Test | Disease)', 'Test sensitivity (True Positive Rate)'],
      ['False Positive', 'P(+Test | No Disease)', '1 - Specificity (False Alarm Rate)'],
      ['Posterior', 'P(Disease | +Test)', 'Positive Predictive Value (PPV)']
    ]
  },

  // --- ECONOMICS ---
  'elasticity': {
    subject: 'Microeconomics',
    category: 'Economics & Business',
    diagramType: 'supply_demand',
    definition: 'Price Elasticity of Demand (PED) measures the responsiveness of the quantity demanded of a good to a change in its price, reflecting consumer sensitivity along a demand curve.',
    axioms: [
      'Law of Demand: PED is mathematically negative due to downward sloping demand curve; reported in absolute value |PED|.',
      'Elastic Demand (|PED| > 1): Quantity changes proportionally more than price; lowering price increases Total Revenue.',
      'Inelastic Demand (|PED| < 1): Quantity changes proportionally less than price (necessities); raising price increases Total Revenue.',
      'Unitary Elasticity (|PED| = 1): Percentage change in Q matches percentage change in P; Total Revenue is maximized.'
    ],
    formulaTitle: 'Midpoint Arc Elasticity & Total Revenue Test',
    formulaContent: 'PED = (% ΔQ_d) / (% ΔP)\nArc Formula: PED = [ (Q₂ - Q₁) / ((Q₁ + Q₂)/2) ] ÷ [ (P₂ - P₁) / ((P₁ + P₂)/2) ]\nTotal Revenue (TR) = Price · Quantity\n• |PED| > 1: P ↑ ⇒ TR ↓  |  P ↓ ⇒ TR ↑\n• |PED| < 1: P ↑ ⇒ TR ↑  |  P ↓ ⇒ TR ↓',
    examTip: 'Elasticity is NOT slope! On a linear downward demand curve, slope is constant everywhere, but elasticity changes from infinity at top, to 1 at midpoint, to 0 at bottom intercept.',
    pitfalls: 'Using standard percentage change instead of Midpoint formula. Midpoint ensures elasticity is identical whether moving from A to B or B to A.',
    mnemonic: '"Inelastic = I = Straight line like vertical stick" (Perfect inelasticity = vertical curve).',
    comparisonHeaders: ['Elasticity Value', 'Category', 'Total Revenue Impact of Price Hike'],
    comparisonRows: [
      ['|PED| = 0', 'Perfectly Inelastic (e.g. Life-saving Insulin)', 'TR rises by full percentage of price hike'],
      ['|PED| < 1', 'Relatively Inelastic (Gasoline, Salt)', 'TR rises (Q drops slightly)'],
      ['|PED| = 1', 'Unit Elastic', 'TR remains constant (Maximized)'],
      ['|PED| > 1', 'Relatively Elastic (Luxury Cars, Restaurant Meals)', 'TR falls (Q drops drastically)']
    ]
  }
};

// Procedural academic content generator that produces realistic handwritten note structures
export function generateNotesFromTopic({
  topic = '',
  syllabusText = '',
  packType = 'exam', // 'summary' (1 page), 'exam' (2 pages), 'syllabus' (3 pages)
  paperStyle = 'ruled',
  inkColor = 'blue',
  font = 'kalam',
  includeDiagrams = true,
  includeMarginNotes = true
}) {
  const cleanTitle = topic.trim() || 'Exam Study Guide';
  const totalPages = packType === 'summary' ? 1 : packType === 'exam' ? 2 : 3;

  // 1. Check exact match in pre-curated sample notes (SAMPLE_NOTES)
  const matchedSample = SAMPLE_NOTES.find(s => 
    s.title.toLowerCase().includes(cleanTitle.toLowerCase()) ||
    cleanTitle.toLowerCase().includes(s.title.toLowerCase()) ||
    (s.tags && s.tags.some(t => cleanTitle.toLowerCase().includes(t.toLowerCase())))
  );

  if (matchedSample && !syllabusText) {
    const targetPages = Math.min(totalPages, matchedSample.pageData.length);
    return {
      id: 'gen-' + Date.now(),
      title: cleanTitle,
      subject: matchedSample.subject,
      category: matchedSample.category,
      difficulty: matchedSample.difficulty,
      pages: targetPages,
      estimatedReadTime: `${targetPages * 3} min`,
      rating: matchedSample.rating || 4.9,
      paperStyle,
      inkColor,
      font,
      summary: matchedSample.summary,
      pageData: matchedSample.pageData.slice(0, targetPages).map((p, idx) => ({
        ...p,
        pageNumber: idx + 1,
        marginalia: includeMarginNotes ? p.marginalia : []
      }))
    };
  }

  // 2. Check if topic matches knowledge base keywords
  const kbEntry = findKnowledgeBaseEntry(cleanTitle);

  // 3. If syllabusText is provided, synthesize directly from user notes
  if (syllabusText && syllabusText.trim().length > 30) {
    return synthesizeFromSyllabus({
      title: cleanTitle,
      syllabusText,
      kbEntry,
      totalPages,
      paperStyle,
      inkColor,
      font,
      includeDiagrams,
      includeMarginNotes
    });
  }

  // 4. Synthesize customized academic notes dynamically (KB-powered or Novel Semantic Engine)
  const domain = kbEntry || detectDomainSmart(cleanTitle);
  const pages = [];

  for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
    pages.push(createPageContentSmart({
      pageNum,
      totalPages,
      title: cleanTitle,
      domain,
      includeDiagrams,
      includeMarginNotes
    }));
  }

  return {
    id: 'gen-' + Date.now(),
    title: cleanTitle,
    subject: domain.subject || domain.subjectName || 'Academic Subject',
    category: domain.category || domain.categoryName || 'General Academic',
    difficulty: 'High Yield',
    pages: totalPages,
    estimatedReadTime: `${totalPages * 3} min`,
    rating: 4.9,
    paperStyle,
    inkColor,
    font,
    summary: `Complete handwritten revision sheet for ${cleanTitle} covering core theorems, worked methodologies, formulas, and exam pitfalls.`,
    pageData: pages
  };
}

function findKnowledgeBaseEntry(title) {
  const lower = title.toLowerCase();
  for (const [key, entry] of Object.entries(TOPIC_KNOWLEDGE_BASE)) {
    if (lower.includes(key)) {
      return entry;
    }
  }
  return null;
}

function detectDomainSmart(title) {
  const text = title.toLowerCase();

  if (text.match(/code|algorithm|tree|network|tcp|ip|database|sql|react|python|pointer|process|thread|cache|api|oop|git|dfs|bfs|sorting|hash|heap|stack|queue|queue/)) {
    return {
      category: 'Computer Science & IT',
      subject: 'Computer Science & Engineering',
      diagramType: text.match(/network|tcp|ip/) ? 'handshake' : text.match(/tree|graph/) ? 'tree' : 'flowchart',
      definition: `${title} is a core computational concept designed to structure state, coordinate execution, and achieve optimal algorithmic time/space bounds under defined memory and instruction constraints.`,
      axioms: [
        `Algorithmic Invariant: Preconditions and postconditions must remain preserved across all loop and state transitions.`,
        `Complexity Bounds: Execution time scales deterministically with input size N, constrained by memory bandwidth.`,
        `Edge Case Handling: Special conditions (empty set, single node, max/min limits) must be guarded before execution.`,
        `Resource Allocation: Memory footprints and stack buffers must be freed or garbage-collected to prevent memory leaks.`
      ],
      formulaTitle: 'Asymptotic Bounds & Recurrence Relation',
      formulaContent: `Time Complexity: T(N) = O(log N) optimal, O(N) linear scan\nSpace Complexity: S(N) = O(1) auxiliary auxiliary memory\nRecurrence: T(N) = 2·T(N/2) + O(N) ⇒ O(N log N) via Master Theorem`,
      examTip: `In coding/theory exams for ${title}, always state: 1) Base condition / boundary checks, 2) Time & Space complexities in Big-O notation!`,
      pitfalls: `Failing to handle null/empty inputs and off-by-one errors when updating indices or pointers.`,
      mnemonic: `"Input → Invariant → Iterate → Terminate" (IIIT Framework).`,
      comparisonHeaders: ['Aspect', 'Standard Case', 'Edge / Constrained Case'],
      comparisonRows: [
        ['Time Complexity', 'O(1) / O(log N)', 'Degrades to O(N) without balance'],
        ['Space Overhead', 'O(1) in-place pointers', 'O(N) recursive stack frames'],
        ['Input Boundary', 'Normal sorted array', 'Empty, duplicate or single-element']
      ]
    };
  } else if (text.match(/force|energy|electric|magnetic|newton|wave|light|gravity|thermo|circuit|voltage|ohm|flux|current|photon|quantum|relativity/)) {
    return {
      category: 'Physics & Electrical',
      subject: 'Physical Sciences & Engineering',
      diagramType: text.match(/circuit|current|voltage|ohm/) ? 'circuit' : text.match(/atom|quantum/) ? 'atom' : 'emwave',
      definition: `${title} is a fundamental physical law governing interactions of matter, energy, and fields, dictating conservation principles under closed thermodynamic and mechanical boundaries.`,
      axioms: [
        `Conservation Law: Total energy, momentum, and electric charge are conserved invariants across all isolated systems.`,
        `Field Invariance: Physical equations retain tensor symmetry and dimensional consistency across standard coordinate transformations.`,
        `Boundary Conditions: Normal and tangential field components must satisfy continuity equations across medium interfaces.`,
        `Gradient Principle: Natural transfer flows from high potential/concentration to lower potential states.`
      ],
      formulaTitle: 'Governing Physical Law & Invariant',
      formulaContent: `Constitutive Law: Φ = ∮ E · dA = Q_enclosed / ε₀\nEnergy Conservation: E_total = KE + PE = Constant\nPower & Work: W = ∫ F · ds = ΔE = P · t`,
      examTip: `Check your units! Write SI dimensions explicitly (Joules, Watts, Teslas, Farads) and verify limiting cases at zero and infinity.`,
      pitfalls: `Confusing scalar and vector quantities; forgetting sign conventions for work done by vs work done on a system.`,
      mnemonic: `"Define Law → State Assumptions → Draw Vector FBD → Box Units"`,
      comparisonHeaders: ['Scenario', 'Ideal Conditions', 'Real / Dissipative Case'],
      comparisonRows: [
        ['Energy Transfer', '100% reversible, zero entropy change', 'Frictional dissipation generates heat (ΔS > 0)'],
        ['Field Intensity', 'Uniform and infinite planar boundary', 'Fringing effects and edge divergence occur'],
        ['Governing Rule', 'Linear first-order approximation', 'Non-linear saturation occurs at high field strengths']
      ]
    };
  } else if (text.match(/dna|rna|cell|enzyme|protein|gene|mitosis|meiosis|respiration|photo|heart|blood|organ|bacteria|virus/)) {
    return {
      category: 'Chemistry & Biology',
      subject: 'Biological Sciences & Medicine',
      diagramType: text.match(/dna|gene/) ? 'dna' : text.match(/cell|mitochondria/) ? 'cell' : 'photosynthesis',
      definition: `${title} describes essential biochemical and physiological mechanisms that sustain metabolic equilibrium, catalyze biochemical conversions, and transmit biological information.`,
      axioms: [
        `Enzymatic Specificity: Lock-and-key / induced fit interaction lowers activation energy Ea without shifting ΔG.`,
        `Membrane Permeability: Selective lipid bilayer channels maintain strict intracellular vs extracellular ion gradients.`,
        `Homeostatic Regulation: Negative feedback loops reverse directional deviations to restore physiological setpoints.`,
        `Thermodynamic Coupling: Endergonic anabolic pathways are directly driven by exergonic ATP hydrolysis (ΔG° ≈ -30.5 kJ/mol).`
      ],
      formulaTitle: 'Biochemical Kinetics & Yield Balance',
      formulaContent: `Michaelis-Menten Equation: v = (V_max · [S]) / (K_m + [S])\nGibbs Free Energy: ΔG = ΔG° + RT ln(Q)\nATP Hydrolysis: ATP + H₂O → ADP + Pi (ΔG° = -30.5 kJ/mol)`,
      examTip: `State exact cellular localization! Specify whether process occurs in Cytoplasm, Mitochondrial Matrix, or Inner Membrane!`,
      pitfalls: `Confusing competitive inhibitors (K_m increases, V_max unchanged) with non-competitive inhibitors (V_max decreases, K_m unchanged).`,
      mnemonic: `"Structure Dictates Function" (SDF Universal Bio Rule).`,
      comparisonHeaders: ['Feature', 'Anabolic Pathway', 'Catabolic Pathway'],
      comparisonRows: [
        ['Energy Profile', 'Endergonic (Requires ATP input)', 'Exergonic (Releases ATP & reducing power)'],
        ['Molecule Size', 'Synthesizes complex polymers from monomers', 'Breaks complex polymers into simple monomers'],
        ['Examples', 'Protein synthesis, DNA replication, Calvin cycle', 'Glycolysis, Krebs cycle, Beta-oxidation']
      ]
    };
  } else if (text.match(/derivative|integral|matrix|vector|limit|calculus|probability|algebra|equation|theorem|eigen|fourier|laplace/)) {
    return {
      category: 'Mathematics',
      subject: 'Applied & Pure Mathematics',
      diagramType: 'calculus',
      definition: `${title} is a mathematical construct providing analytical methods to solve equations, evaluate continuous rates of change, and transform representations across coordinate spaces.`,
      axioms: [
        `Existence & Uniqueness: A solution exists and is unique if continuity and Lipschitz conditions are satisfied.`,
        `Linearity Operator: Transformation preserves additivity L(u + v) = L(u) + L(v) and scalar scaling L(c·u) = c·L(u).`,
        `Fundamental Duality: Differentiation and Integration are inverse operations on continuous functions.`,
        `Orthogonality Basis: Eigenvectors or Fourier harmonics form an orthogonal coordinate basis spanning the function space.`
      ],
      formulaTitle: 'Fundamental Theorem & Expansion Formula',
      formulaContent: `Fundamental Theorem: ∫ [a to b] f'(x) dx = f(b) - f(a)\nTaylor Expansion: f(x) = Σ [f^(n)(a) / n!] · (x - a)^n\nLinear System: A · x = b  ⇒  x = A⁻¹ · b = [adj(A) / det(A)] · b`,
      examTip: `Always check continuity and boundary domain before applying theorems (e.g. Rolle's Theorem, L'Hôpital's Rule)!`,
      pitfalls: `Forgetting the integration constant +C on indefinite integrals, or dividing by zero when evaluating limits without verifying indeterminate form 0/0.`,
      mnemonic: `"Check Domain → Verify Indeterminate Form → Apply Theorem → Simplify"`,
      comparisonHeaders: ['Parameter', 'Standard Form', 'Transformed / Dual Form'],
      comparisonRows: [
        ['Domain', 'Time / Spatial domain x(t)', 'Frequency / Spectral domain X(ω)'],
        ['Operation', 'Differential equation / Convolution', 'Algebraic polynomial multiplication'],
        ['Invertibility', 'Direct forward evaluation', 'Inverse transform via contour integration']
      ]
    };
  }

  return {
    category: 'General Academic',
    subject: 'Academic Concept Study',
    diagramType: 'timeline',
    definition: `${title} encompasses theoretical frameworks, historical precedents, and analytical principles required to evaluate core mechanisms and practical applications.`,
    axioms: [
      `Causal Dependency: Initial conditions and historical catalysts directly shape subsequent structural developments.`,
      `Systemic Equilibrium: Competing forces establish a dynamic balance that persists until external disruption occurs.`,
      `Qualitative & Quantitative Synthesis: Rigorous analysis balances descriptive evidence with empirical data.`,
      `Critical Evaluation: Distinguish direct causal relationships from mere coincidental correlation.`
    ],
    formulaTitle: 'Analytical Framework & Core Axiom',
    formulaContent: `Framework: Catalysts (C) + Structural Mechanisms (M) → Observable Impact (I)\nEquilibrium Condition: Inflow Rates = Outflow Rates (Steady State)\nComparative Metric: Outcome Index = (Observed Benefit - Cost) / Risk Factor`,
    examTip: `Organize your response with: 1) Formal Definition, 2) Three Core Pillars, 3) Real-world Example / Case Study!`,
    pitfalls: `Making unsupported generalizations without citing specific terminology, dates, or theoretical axioms.`,
    mnemonic: `"Define → Deconstruct → Demonstrate → Conclude" (3D-C Strategy).`,
    comparisonHeaders: ['Aspect', 'Classical / Standard View', 'Modern / Critical View'],
    comparisonRows: [
      ['Scope', 'Localized, deterministic parameters', 'Interconnected, multi-variable systems'],
      ['Mechanism', 'Direct top-down causality', 'Emergent bottom-up feedback loops'],
      ['Application', 'Traditional textbook scenarios', 'Real-world dynamic environments']
    ]
  };
}

function createPageContentSmart({
  pageNum,
  totalPages,
  title,
  domain,
  includeDiagrams,
  includeMarginNotes
}) {
  const marginalia = includeMarginNotes ? [
    { text: pageNum === 1 ? '★ Most Repeated Question in Finals' : 'Watch unit conversion & edge cases!', top: '18%' },
    { text: pageNum === 1 ? 'Definition must be verbatim!' : 'See 2023 Past Papers for variations', top: '55%' },
    { text: 'Score booster: Draw neat diagram!', top: '82%' }
  ] : [];

  if (pageNum === 1) {
    return {
      pageNumber: 1,
      headerTitle: `${domain.subject} // Exam Revision Pack`,
      topicSubtitle: `Module 1: Foundations & Core Principles of ${title}`,
      marginalia,
      sections: [
        {
          type: 'heading',
          title: `1. Definition & Theoretical Basis of ${title}`,
          body: domain.definition
        },
        ...(includeDiagrams ? [{
          type: 'diagram',
          caption: `Fig 1.1: Schematic Representation of ${title}`,
          svgType: domain.diagramType || 'venn'
        }] : []),
        {
          type: 'bullet_list',
          title: 'Core Axioms & Essential Invariants:',
          items: domain.axioms || [
            'Axiom 1: Governing conditions must be verified before applying formulas.',
            'Axiom 2: Steady-state equilibrium holds when input flows equal output rates.',
            'Axiom 3: Boundary limits define the valid operational region of this concept.'
          ]
        },
        {
          type: 'formula_box',
          title: domain.formulaTitle || 'Governing Formula & Key Invariant',
          content: domain.formulaContent || 'Governing Rule: Input (X) → Process (f) → Output (Y)'
        },
        {
          type: 'exam_tip',
          badge: 'HIGH YIELD EXAM TIP',
          text: domain.examTip || 'Examiners look for the exact definition terms and labeled diagrams before grading descriptive answers!'
        }
      ]
    };
  } else if (pageNum === 2) {
    return {
      pageNumber: 2,
      headerTitle: `${domain.subject} // Worked Methodology`,
      topicSubtitle: `Module 2: Analytical Derivations & Edge Cases for ${title}`,
      marginalia,
      sections: [
        {
          type: 'heading',
          title: `2. Step-by-Step Problem-Solving Protocol`,
          body: `When tackling numerical or theoretical exam problems regarding ${title}, apply the following sequential breakdown to eliminate redundant steps and avoid common traps.`
        },
        {
          type: 'bullet_list',
          title: 'Procedural Execution Steps:',
          items: [
            'Step 1: Identify given variables, state boundary limits, and define target unknowns.',
            'Step 2: Choose the appropriate governing formula; isolate the unknown term symbolically before substituting numbers.',
            'Step 3: Check dimensional consistency of units (SI units, byte counts, or sign polarities).',
            'Step 4: Verify limiting boundary conditions (e.g. at zero, at infinity, or under empty/null inputs).'
          ]
        },
        {
          type: 'callout',
          title: 'Common Pitfalls & Exam Traps',
          body: domain.pitfalls || 'Students frequently confuse transient states with steady-state equilibrium. Ensure you account for boundary setup latency!'
        },
        {
          type: 'mnemonic',
          title: 'Quick Memory Mnemonic',
          body: domain.mnemonic || '"Define → Differentiate → Deduce → Deliver"'
        }
      ]
    };
  } else {
    return {
      pageNumber: 3,
      headerTitle: `${domain.subject} // Summary Matrix`,
      topicSubtitle: `Module 3: Comparative Analysis & Past-Year Questions`,
      marginalia,
      sections: [
        {
          type: 'heading',
          title: `3. Comparative Matrix & Review Summary`,
          body: `Comparative analysis of high-frequency exam variations regarding ${title}. Compare standard scenarios against constrained edge cases.`
        },
        {
          type: 'comparison_table',
          title: domain.comparisonHeaders ? `${title} at a Glance:` : 'Comparative Criteria at a Glance:',
          headers: domain.comparisonHeaders || ['Parameter', 'Standard Scenario', 'Constrained / Edge Case'],
          rows: domain.comparisonRows || [
            ['Operational Complexity', 'Nominal O(1) / Direct Flow', 'O(log N) / Cascading overhead'],
            ['Error Tolerance', 'Graceful fallback', 'Requires explicit boundary check'],
            ['Resource Allocation', 'Shared buffer pool', 'Dedicated isolated partitions'],
            ['Exam Marks Allocation', '4 marks (Descriptive)', '8-10 marks (Full derivation)']
          ]
        },
        {
          type: 'exam_tip',
          badge: 'FINAL CHECKLIST',
          text: 'Spend 2 minutes reviewing: 1) Units and labels 2) Axis annotations on diagrams 3) Final answer boxed with +C or correct SI unit.'
        }
      ]
    };
  }
}

// Synthesizes notes directly from student's pasted syllabus or lecture transcript
function synthesizeFromSyllabus({
  title,
  syllabusText,
  kbEntry,
  totalPages,
  paperStyle,
  inkColor,
  font,
  includeDiagrams,
  includeMarginNotes
}) {
  const cleanLines = syllabusText
    .split('\n')
    .map(l => l.trim())
    .filter(l => l.length > 0);

  const bulletPoints = cleanLines
    .filter(l => l.startsWith('-') || l.startsWith('*') || l.startsWith('•') || /^\d+[\.\)]/.test(l))
    .map(l => l.replace(/^[-*•\d\.\)]+\s*/, ''));

  const paragraphs = cleanLines.filter(l => !l.startsWith('-') && !l.startsWith('*') && !l.startsWith('•') && !/^\d+[\.\)]/.test(l));

  const domain = kbEntry || detectDomainSmart(title);

  const pages = [];

  for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
    const pageBullets = bulletPoints.slice((pageNum - 1) * 4, pageNum * 4);
    const pagePara = paragraphs[pageNum - 1] || paragraphs[0] || domain.definition;

    const marginalia = includeMarginNotes ? [
      { text: `★ Sourced from lecture notes (Module ${pageNum})`, top: '20%' },
      { text: 'High probability exam question!', top: '60%' }
    ] : [];

    pages.push({
      pageNumber: pageNum,
      headerTitle: `${domain.subject || 'Lecture Notes'} // Synthesized Pack`,
      topicSubtitle: `Page ${pageNum}: ${title} - Part ${pageNum}`,
      marginalia,
      sections: [
        {
          type: 'heading',
          title: `${pageNum}. Core Concept Breakdown`,
          body: pagePara
        },
        ...(includeDiagrams && pageNum === 1 ? [{
          type: 'diagram',
          caption: `Fig 1.1: Schematic Concept for ${title}`,
          svgType: domain.diagramType || 'flowchart'
        }] : []),
        {
          type: 'bullet_list',
          title: 'Lecture Highlights & Key Invariants:',
          items: pageBullets.length > 0 ? pageBullets : (domain.axioms || [
            'Key point 1: Core mechanism as discussed in lecture slides.',
            'Key point 2: Operational boundaries and conditions.',
            'Key point 3: Critical distinction tested in exams.'
          ])
        },
        {
          type: 'formula_box',
          title: domain.formulaTitle || 'Important Formula / Law',
          content: domain.formulaContent || 'Key Rule: Process(Input) = Output'
        },
        {
          type: 'exam_tip',
          badge: 'PROFESSOR EMPHASIS',
          text: `Highlighted in lecture: Focus on exact terminology for "${title.split(' ')[0]}" and verify step-by-step reasoning.`
        }
      ]
    });
  }

  return {
    id: 'gen-' + Date.now(),
    title,
    subject: domain.subject || 'Lecture Notes',
    category: domain.category || 'Custom Syllabus',
    difficulty: 'Synthesized',
    pages: totalPages,
    estimatedReadTime: `${totalPages * 3} min`,
    rating: 5.0,
    paperStyle,
    inkColor,
    font,
    summary: `Handwritten lecture study notes synthesized from custom syllabus on ${title}.`,
    pageData: pages
  };
}
