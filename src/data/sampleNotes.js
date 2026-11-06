export const SAMPLE_NOTES = [
  // 1. Computer Science
  {
    id: 'cs-tcp-ip',
    title: 'TCP/IP 3-Way Handshake & Connection Teardown',
    subject: 'Computer Networks',
    category: 'Computer Science & IT',
    difficulty: 'Intermediate',
    pages: 2,
    estimatedReadTime: '6 min',
    rating: 4.9,
    downloads: 3840,
    tags: ['Networking', 'Protocols', 'SYN-ACK', 'Exam Favorite'],
    paperStyle: 'ruled',
    inkColor: 'blue',
    font: 'kalam',
    summary: 'Comprehensive breakdown of SYN, SYN-ACK, ACK transmission sequence with sequence number math and TIME-WAIT state.',
    pageData: [
      {
        pageNumber: 1,
        headerTitle: 'Computer Networks // Unit 3',
        topicSubtitle: 'Topic: TCP 3-Way Handshake & State Machine',
        marginalia: [
          { text: '★ 10-Mark Question (Fall 2024)', top: '15%' },
          { text: 'Seq Number logic is tested!', top: '48%' },
          { text: 'Look at SYN flood attack', top: '75%' }
        ],
        sections: [
          {
            type: 'heading',
            title: '1. Why TCP 3-Way Handshake?',
            body: 'TCP is a connection-oriented, reliable transport protocol. Before exchanging payload data, both Client and Server must agree on initial sequence numbers (ISN) and allocate memory buffers.'
          },
          {
            type: 'diagram',
            caption: 'Fig 1.1: SYN → SYN-ACK → ACK Flowchart',
            svgType: 'handshake'
          },
          {
            type: 'bullet_list',
            title: 'Key Exchange Steps:',
            items: [
              'Step 1 (Client → Server): SYN flag = 1, Seq = x. (Client enters SYN-SENT state).',
              'Step 2 (Server → Client): SYN = 1, ACK = 1, Seq = y, Ack_No = x + 1. (Server enters SYN-RCVD).',
              'Step 3 (Client → Server): ACK = 1, Seq = x + 1, Ack_No = y + 1. (Both in ESTABLISHED state).'
            ]
          },
          {
            type: 'formula_box',
            title: 'Mathematical Rule for Sequence Numbers',
            content: 'Next Expected Ack = Received Seq + 1 (for SYN / FIN packets that consume 1 sequence space)'
          },
          {
            type: 'exam_tip',
            badge: 'EXAM WARNING',
            text: 'Common mistake: Forgetting that SYN packet itself consumes 1 sequence number even though it carries 0 bytes of application payload data!'
          }
        ]
      },
      {
        pageNumber: 2,
        headerTitle: 'Computer Networks // Connection Teardown',
        topicSubtitle: 'Topic: 4-Way FIN Teardown & TIME-WAIT State',
        marginalia: [
          { text: 'TIME-WAIT = 2 * MSL', top: '25%' },
          { text: 'MSL usually 30s-120s', top: '55%' }
        ],
        sections: [
          {
            type: 'heading',
            title: '2. Connection Termination (4-Way Handshake)',
            body: 'Unlike connection setup, termination is half-closed because one side can finish sending data while still reading responses from the other party.'
          },
          {
            type: 'bullet_list',
            title: 'Termination Sequence:',
            items: [
              '1. Client sends FIN (Seq = u). State → FIN-WAIT-1',
              '2. Server replies ACK (Ack = u + 1). State → CLOSE-WAIT',
              '3. Server finishes flush and sends its own FIN (Seq = w, Ack = u + 1). State → LAST-ACK',
              '4. Client sends ACK (Ack = w + 1) and enters TIME-WAIT state for 2*MSL duration.'
            ]
          },
          {
            type: 'callout',
            title: 'Why is TIME-WAIT state necessary?',
            body: 'To ensure the final ACK reaches the server! If final ACK is dropped, server retransmits FIN. If client had closed immediately, it would reject retransmitted FIN with an invalid RST error.'
          },
          {
            type: 'mnemonic',
            title: 'Quick Memory Mnemonic',
            body: '"Send Your Notes, Server Always Answers" → SYN, SYN-ACK, ACK.'
          }
        ]
      }
    ]
  },

  // 2. CS - Binary Search Tree & AVL
  {
    id: 'cs-bst-avl',
    title: 'Binary Search Trees & AVL Tree Rotations',
    subject: 'Data Structures & Algorithms',
    category: 'Computer Science & IT',
    difficulty: 'Advanced',
    pages: 2,
    estimatedReadTime: '7 min',
    rating: 5.0,
    downloads: 4120,
    tags: ['Trees', 'AVL', 'Rotations', 'Time Complexity'],
    paperStyle: 'grid',
    inkColor: 'navy',
    font: 'architect',
    summary: 'Clear handwritten visualization of Left-Left, Right-Right, Left-Right and Right-Left rotations with balance factor formula.',
    pageData: [
      {
        pageNumber: 1,
        headerTitle: 'DSA // Self-Balancing Binary Trees',
        topicSubtitle: 'Topic: BST Invariant & AVL Balance Factor',
        marginalia: [
          { text: 'BF in {-1, 0, 1} strictly', top: '20%' },
          { text: 'Height = O(log N)', top: '65%' }
        ],
        sections: [
          {
            type: 'heading',
            title: '1. The BST Property & Degeneration Problem',
            body: 'In standard BST, left subtree < node < right subtree. But inserting sorted data [1, 2, 3, 4, 5] yields a skewed tree of height O(N), degrading searches to O(N).'
          },
          {
            type: 'formula_box',
            title: 'AVL Balance Factor Definition',
            content: 'Balance Factor (BF) = Height(Left Subtree) - Height(Right Subtree)\nNode is BALANCED if BF ∈ {-1, 0, +1}'
          },
          {
            type: 'diagram',
            caption: 'Fig 1.2: AVL Tree Balance & Rotations',
            svgType: 'tree'
          },
          {
            type: 'comparison_table',
            title: '4 Rotation Types at a Glance:',
            headers: ['Imbalance Case', 'Pivot Node', 'Required Rotation'],
            rows: [
              ['Left-Left (LL)', 'Left child of A', 'Single Right Rotation on A'],
              ['Right-Right (RR)', 'Right child of A', 'Single Left Rotation on A'],
              ['Left-Right (LR)', 'Left child + right grandchild', 'Left on B, then Right on A'],
              ['Right-Left (RL)', 'Right child + left grandchild', 'Right on B, then Left on A']
            ]
          }
        ]
      },
      {
        pageNumber: 2,
        headerTitle: 'DSA // Complexity & Code Notes',
        topicSubtitle: 'Topic: AVL Operations & Complexity Proof',
        marginalia: [
          { text: 'Red-Black vs AVL comparison', top: '35%' },
          { text: 'AVL: faster lookups!', top: '70%' }
        ],
        sections: [
          {
            type: 'heading',
            title: '2. Time & Space Complexities',
            body: 'Because AVL strictly maintains |BF| ≤ 1, maximum height is bounded by 1.44 · log2(N). All standard operations guarantee logarithmic performance.'
          },
          {
            type: 'bullet_list',
            title: 'Operation Complexity Table:',
            items: [
              'Search: Best O(1), Worst O(log N)',
              'Insertion: O(log N) search + O(1) rotation',
              'Deletion: O(log N) search + up to O(log N) cascading rotations',
              'Space Complexity: O(N) auxiliary memory for tree nodes + balance integer.'
            ]
          },
          {
            type: 'exam_tip',
            badge: 'EXAM HIGHLIGHT',
            text: 'AVL trees are faster than Red-Black trees for search-heavy applications because they are more strictly balanced! Red-Black is preferred for write-heavy loads.'
          }
        ]
      }
    ]
  },

  // 3. Physics - Maxwell's Equations
  {
    id: 'phy-maxwell',
    title: "Maxwell's Equations & Electromagnetic Wave Propagation",
    subject: 'Electromagnetism',
    category: 'Physics & Electrical',
    difficulty: 'Advanced',
    pages: 2,
    estimatedReadTime: '8 min',
    rating: 4.8,
    downloads: 2950,
    tags: ['Gauss', 'Faraday', 'Ampere', 'Vector Calculus', 'Waves'],
    paperStyle: 'ruled',
    inkColor: 'blue',
    font: 'kalam',
    summary: 'The 4 fundamental laws of electromagnetism in differential & integral form with displacement current explanation.',
    pageData: [
      {
        pageNumber: 1,
        headerTitle: 'Physics III // Electrodynamics',
        topicSubtitle: "Topic: The 4 Maxwell Equations (Differential Form)",
        marginalia: [
          { text: 'Derivation appears in Section C', top: '18%' },
          { text: 'c = 1 / sqrt(mu_0 * eps_0)', top: '60%' }
        ],
        sections: [
          {
            type: 'heading',
            title: "1. The Unified Foundation of Classical Electrodynamics",
            body: "James Clerk Maxwell unified electric charges, currents, and magnetism into four coupled partial differential equations, predicting light as an electromagnetic disturbance."
          },
          {
            type: 'formula_box',
            title: "Maxwell's Equations (Differential Form in Free Space)",
            content: "1) ∇ · E = ρ / ε₀            (Gauss's Law for Electricity)\n2) ∇ · B = 0                 (Gauss's Law for Magnetism - No Monopoles)\n3) ∇ × E = -∂B / ∂t           (Faraday's Law of Induction)\n4) ∇ × B = μ₀J + μ₀ε₀(∂E/∂t)  (Ampère-Maxwell Law with Displacement)"
          },
          {
            type: 'diagram',
            caption: 'Fig 2.1: EM Wave E and B Perpendicular Oscillations',
            svgType: 'emwave'
          },
          {
            type: 'callout',
            title: "Crucial Insight: Displacement Current (J_d = ε₀ ∂E/∂t)",
            body: "Ampère's original law failed for charging capacitors (where J = 0 in gap). Maxwell added displacement current term to satisfy continuity equation ∇ · J + ∂ρ/∂t = 0."
          }
        ]
      },
      {
        pageNumber: 2,
        headerTitle: 'Physics III // Wave Equation',
        topicSubtitle: 'Topic: Speed of Light Derivation from Maxwell',
        marginalia: [
          { text: 'Poynting Vector S = (E x B)/mu_0', top: '30%' }
        ],
        sections: [
          {
            type: 'heading',
            title: '2. Electromagnetic Wave Equation in Vacuum (ρ = 0, J = 0)',
            body: 'Taking the curl of Faraday’s law: ∇ × (∇ × E) = -∂/∂t(∇ × B). Using vector identity ∇ × (∇ × E) = ∇(∇ · E) - ∇²E, since ∇ · E = 0 in vacuum:'
          },
          {
            type: 'formula_box',
            title: '3D Wave Equation',
            content: "∇²E = μ₀ε₀ (∂²E / ∂t²)\nComparing to general wave equation ∇²ψ = (1/v²) ∂²ψ/∂t² gives:\nv = 1 / √(μ₀ε₀) ≈ 3.00 × 10⁸ m/s = Speed of Light c !"
          },
          {
            type: 'exam_tip',
            badge: 'EXAM SHORTCUT',
            text: 'Ratio of electric field to magnetic field amplitude: E₀ / B₀ = c. Always check dimensions in exams!'
          }
        ]
      }
    ]
  },

  // 4. Biology - Photosynthesis
  {
    id: 'bio-photosynthesis',
    title: 'Photosynthesis: Light Reactions & Calvin Cycle',
    subject: 'Cellular Biology',
    category: 'Chemistry & Biology',
    difficulty: 'Intermediate',
    pages: 2,
    estimatedReadTime: '6 min',
    rating: 4.9,
    downloads: 5120,
    tags: ['Z-Scheme', 'ATP Synthase', 'Chloroplast', 'Calvin Cycle', 'Rubisco'],
    paperStyle: 'parchment',
    inkColor: 'blue',
    font: 'caveat',
    summary: 'Photolysis of water, non-cyclic electron transport Z-scheme, and 3 phases of Calvin cycle with RuBisCO enzyme mechanics.',
    pageData: [
      {
        pageNumber: 1,
        headerTitle: 'Botany // Plant Physiology',
        topicSubtitle: 'Topic: Light-Dependent Reactions (Thylakoid Membrane)',
        marginalia: [
          { text: 'Photolysis happens in PS II lumen', top: '22%' },
          { text: 'Chemiosmotic hypothesis', top: '55%' },
          { text: 'O2 is a byproduct!', top: '78%' }
        ],
        sections: [
          {
            type: 'heading',
            title: '1. Overall Equation & Localization',
            body: '6CO₂ + 6H₂O + Photons → C₆H₁₂O₆ + 6O₂. Light reactions occur across the thylakoid membrane, generating ATP and NADPH for dark reactions.'
          },
          {
            type: 'diagram',
            caption: 'Fig 3.1: Z-Scheme of Electron Transport',
            svgType: 'photosynthesis'
          },
          {
            type: 'bullet_list',
            title: 'Electron Flow Steps (Z-Scheme):',
            items: [
              '1. PS II (P680) absorbs light at 680nm; excited electron passes to pheophytin.',
              '2. Water-splitting complex replaces electron: 2H₂O → 4H⁺ + 4e⁻ + O₂.',
              '3. Plastoquinone (PQ) → Cytochrome b6f complex pumps protons into lumen.',
              '4. Plastocyanin (PC) transfers e⁻ to PS I (P700).',
              '5. Ferredoxin (Fd) and FNR reduce NADP⁺ into NADPH.'
            ]
          },
          {
            type: 'formula_box',
            title: 'Proton Motive Force (Chemiosmosis)',
            content: 'High H⁺ in Lumen (pH ~ 5) → Low H⁺ in Stroma (pH ~ 8)\nProtons drive ATP Synthase (F₀F₁ complex) to produce ATP!'
          }
        ]
      },
      {
        pageNumber: 2,
        headerTitle: 'Botany // Light-Independent Cycle',
        topicSubtitle: 'Topic: Calvin Cycle (C3 Pathway in Stroma)',
        marginalia: [
          { text: 'RuBisCO is most abundant protein on Earth!', top: '25%' },
          { text: 'For 1 Glucose: 18 ATP + 12 NADPH', top: '65%' }
        ],
        sections: [
          {
            type: 'heading',
            title: '2. The 3 Phases of Calvin Cycle',
            body: 'The dark reaction occurs in stroma, does not directly need photons but requires ATP and NADPH synthesized during light reactions.'
          },
          {
            type: 'bullet_list',
            title: 'Three Critical Steps:',
            items: [
              'Phase 1: Carbon Fixation. 3 RuBP (5C) + 3 CO₂ (1C) catalyzed by RuBisCO → 6 molecules of 3-PGA (3C).',
              'Phase 2: Reduction. 6 3-PGA + 6 ATP + 6 NADPH → 6 G3P (glyceraldehyde-3-phosphate). 1 net G3P leaves cycle.',
              'Phase 3: Regeneration of RuBP. 5 remaining G3P (15 carbons) + 3 ATP → 3 RuBP (15 carbons).'
            ]
          },
          {
            type: 'exam_tip',
            badge: 'EXAM SUMMARY',
            text: 'Net Balance Sheet for 1 Glucose (6C): Needs 6 turns of Calvin cycle, 6 CO₂, 18 ATP, and 12 NADPH.'
          }
        ]
      }
    ]
  },

  // 5. Mathematics - Calculus
  {
    id: 'math-integration-parts',
    title: 'Integration by Parts & Tabular DI Method',
    subject: 'Engineering Mathematics',
    category: 'Mathematics',
    difficulty: 'Intermediate',
    pages: 1,
    estimatedReadTime: '4 min',
    rating: 4.9,
    downloads: 3670,
    tags: ['Calculus', 'LIATE', 'Integration', 'Tabular Method'],
    paperStyle: 'ruled',
    inkColor: 'blue',
    font: 'patrick',
    summary: 'The LIATE rule, standard ∫ u dv derivation, and the lightning-fast tabular Differentiation-Integration method for exams.',
    pageData: [
      {
        pageNumber: 1,
        headerTitle: 'Calculus II // Integration Techniques',
        topicSubtitle: 'Topic: Integration by Parts & Tabular Shortcut',
        marginalia: [
          { text: 'L-I-A-T-E Priority rule', top: '15%' },
          { text: 'Tabular method saves 5 mins!', top: '50%' },
          { text: '+C at the end always!', top: '80%' }
        ],
        sections: [
          {
            type: 'heading',
            title: '1. Theoretical Derivation from Product Rule',
            body: 'd/dx [u · v] = u · (dv/dx) + v · (du/dx). Integrating both sides gives the standard formula:'
          },
          {
            type: 'formula_box',
            title: 'Standard Formula',
            content: '∫ u dv = u · v - ∫ v du'
          },
          {
            type: 'bullet_list',
            title: 'Choosing "u" using LIATE Order:',
            items: [
              'L - Logarithmic functions (ln x, log x)',
              'I - Inverse trigonometric functions (arctan x, arcsin x)',
              'A - Algebraic polynomials (x², 3x, etc.)',
              'T - Trigonometric functions (sin x, cos x)',
              'E - Exponential functions (eˣ, 2ˣ)'
            ]
          },
          {
            type: 'diagram',
            caption: 'Fig 4.1: Tabular DI Method for ∫ x³ e²ˣ dx',
            svgType: 'calculus'
          },
          {
            type: 'exam_tip',
            badge: 'EXAM SECRET',
            text: 'When polynomial degree is ≥ 2, use Tabular DI column method! Column 1: alternate signs (+, -, +, -). Column 2: differentiate u to 0. Column 3: integrate dv. Multiply along diagonal!'
          }
        ]
      }
    ]
  },

  // 6. Economics - Supply & Demand
  {
    id: 'econ-supply-demand',
    title: 'Market Equilibrium, Elasticity & Deadweight Loss',
    subject: 'Microeconomics',
    category: 'Economics & Business',
    difficulty: 'Beginner',
    pages: 2,
    estimatedReadTime: '5 min',
    rating: 4.7,
    downloads: 2430,
    tags: ['Equilibrium', 'Price Elasticity', 'Consumer Surplus', 'Tax Wedge'],
    paperStyle: 'parchment',
    inkColor: 'navy',
    font: 'kalam',
    summary: 'Clear graphical explanation of consumer/producer surplus, price ceilings, elasticity formula, and deadweight tax loss.',
    pageData: [
      {
        pageNumber: 1,
        headerTitle: 'Microeconomics // Price Theory',
        topicSubtitle: 'Topic: Equilibrium & Price Elasticity of Demand (PED)',
        marginalia: [
          { text: '|PED| > 1 → Elastic', top: '25%' },
          { text: 'Tax incidence falls on inelastic side', top: '70%' }
        ],
        sections: [
          {
            type: 'heading',
            title: '1. Law of Demand and Market Clearing Price',
            body: 'Market equilibrium occurs at price P* where Quantity Demanded (Q_D) equals Quantity Supplied (Q_S). Any excess supply drives price down; excess demand bids price up.'
          },
          {
            type: 'diagram',
            caption: 'Fig 5.1: Supply & Demand Curve with Consumer Surplus',
            svgType: 'supply_demand'
          },
          {
            type: 'formula_box',
            title: 'Price Elasticity of Demand (PED)',
            content: 'PED = (% Change in Quantity Demanded) / (% Change in Price)\nPED = (ΔQ / Q_avg) / (ΔP / P_avg)   [Midpoint Formula]'
          },
          {
            type: 'bullet_list',
            title: 'Key Elasticity Categories:',
            items: [
              '|PED| > 1: Elastic (luxuries, many substitutes) → Price cut increases total revenue.',
              '|PED| = 1: Unit Elastic → Total revenue is maximized.',
              '|PED| < 1: Inelastic (insulin, gasoline) → Price hike increases total revenue.'
            ]
          }
        ]
      },
      {
        pageNumber: 2,
        headerTitle: 'Microeconomics // Welfare & Taxation',
        topicSubtitle: 'Topic: Deadweight Loss (DWL) & Government Interventions',
        marginalia: [
          { text: 'DWL = Harberger Triangle', top: '35%' }
        ],
        sections: [
          {
            type: 'heading',
            title: '2. Economic Efficiency & Surplus Breakdown',
            body: 'Total Social Welfare = Consumer Surplus (CS) + Producer Surplus (PS). When markets are competitive without externalities, welfare is maximized.'
          },
          {
            type: 'callout',
            title: 'Deadweight Loss from Taxes',
            body: 'When a per-unit excise tax is imposed, a tax wedge is driven between price buyer pays and seller receives. Transactions that would have created surplus are eliminated, resulting in a deadweight welfare loss triangle.'
          },
          {
            type: 'exam_tip',
            badge: 'EXAM HINT',
            text: 'Deadweight loss is larger when supply and demand curves are more elastic, because the quantity traded drops more drastically in response to the price distortion!'
          }
        ]
      }
    ]
  },

  // 7. CS - Database Normalization
  {
    id: 'cs-dbms-normalization',
    title: 'Database Normalization: 1NF to BCNF with Functional Dependencies',
    subject: 'DBMS',
    category: 'Computer Science & IT',
    difficulty: 'Intermediate',
    pages: 2,
    estimatedReadTime: '6 min',
    rating: 4.9,
    downloads: 3200,
    tags: ['DBMS', '1NF', '2NF', '3NF', 'BCNF', 'Candidate Keys'],
    paperStyle: 'ruled',
    inkColor: 'blue',
    font: 'kalam',
    summary: 'Eliminate update anomalies, insertion anomalies, and transitive dependencies step-by-step with real schema decompositions.',
    pageData: [
      {
        pageNumber: 1,
        headerTitle: 'DBMS // Relational Database Design',
        topicSubtitle: 'Topic: Normal Forms Hierarchy (1NF, 2NF, 3NF)',
        marginalia: [
          { text: 'Look at prime vs non-prime attributes', top: '20%' },
          { text: '3NF allows A in Superkey OR B is prime', top: '65%' }
        ],
        sections: [
          {
            type: 'heading',
            title: '1. Why Normalization Matters?',
            body: 'Normalization organizes relational tables to minimize data redundancy and avoid insertion, deletion, and update anomalies.'
          },
          {
            type: 'comparison_table',
            title: 'Summary of Normal Forms:',
            headers: ['Form', 'Rule Requirement', 'Violations Eliminated'],
            rows: [
              ['1NF', 'Atomic column values only (no repeating groups/arrays)', 'Multi-valued attributes'],
              ['2NF', 'In 1NF + No partial dependencies (non-prime on part of key)', 'Partial key redundancy'],
              ['3NF', 'In 2NF + No transitive dependencies (X → Y where neither is key)', 'Non-key transitive chains'],
              ['BCNF', 'For EVERY functional dependency X → Y, X must be a Super Key', 'Overlapping candidate key anomalies']
            ]
          },
          {
            type: 'diagram',
            caption: 'Fig 6.1: Normalization Inclusions: 1NF ⊃ 2NF ⊃ 3NF ⊃ BCNF',
            svgType: 'venn'
          }
        ]
      },
      {
        pageNumber: 2,
        headerTitle: 'DBMS // Functional Dependency Checklist',
        topicSubtitle: 'Topic: BCNF vs 3NF Dependency Preservation Tradeoff',
        marginalia: [
          { text: 'BCNF: Lossless Join GUARANTEED', top: '25%' },
          { text: '3NF: Preserves all FDs always', top: '60%' }
        ],
        sections: [
          {
            type: 'heading',
            title: '2. The Fundamental Tradeoff in Decomposition',
            body: 'Every relation can be decomposed into 3NF such that the decomposition is both Lossless Join AND Dependency Preserving. However, decomposing into BCNF may lose dependency preservation!'
          },
          {
            type: 'exam_tip',
            badge: 'EXAM CHECKLIST',
            text: 'How to test 3NF in 5 seconds: For each FD X → Y: 1) Is X a superkey? (YES → Passes) 2) If NO, is every attribute in Y part of some candidate key (prime attribute)? (YES → Passes 3NF!).'
          }
        ]
      }
    ]
  },

  // 8. History - French Revolution
  {
    id: 'hist-french-rev',
    title: 'The French Revolution: Causes, Estates-General & Reign of Terror',
    subject: 'World History',
    category: 'History & Humanities',
    difficulty: 'Beginner',
    pages: 2,
    estimatedReadTime: '6 min',
    rating: 4.8,
    downloads: 1980,
    tags: ['Bastille', 'Robespierre', 'Jacobins', 'Estates-General', 'Enlightenment'],
    paperStyle: 'parchment',
    inkColor: 'navy',
    font: 'caveat',
    summary: 'Chronological timeline from the fiscal crisis of 1789 to the Storming of the Bastille, Declaration of the Rights of Man, and Thermidorian Reaction.',
    pageData: [
      {
        pageNumber: 1,
        headerTitle: 'Modern European History // 1789-1799',
        topicSubtitle: 'Topic: Structural Causes & The 1789 Turning Point',
        marginalia: [
          { text: '3rd Estate paid all taxes (Taille)', top: '20%' },
          { text: 'Tennis Court Oath (June 20, 1789)', top: '60%' }
        ],
        sections: [
          {
            type: 'heading',
            title: '1. The Ancien Régime: Three Estates Breakdown',
            body: 'France in 1780s was divided into Three Estates: 1st Estate (Clergy, 0.5% pop, 10% land, tax exempt), 2nd Estate (Nobility, 1.5% pop, feudal dues), 3rd Estate (Bourgeoisie, peasants, 98% pop carrying national tax burden).'
          },
          {
            type: 'bullet_list',
            title: 'Catalysts of the 1789 Crisis:',
            items: [
              'Fiscal Bankruptcy: Debt from American Revolutionary War + Seven Years War.',
              'Agricultural Disaster: Severe hailstorms and winter of 1788 caused bread prices to skyrocket.',
              'Enlightenment Ideals: Rousseau (Social Contract), Voltaire (Religious Tolerance), Montesquieu (Separation of Powers).'
            ]
          },
          {
            type: 'callout',
            title: 'Storming of the Bastille (July 14, 1789)',
            body: 'Parisian crowd attacked the medieval fortress-prison of the Bastille seeking gunpowder. It became the supreme symbol of the fall of royal despotism.'
          }
        ]
      },
      {
        pageNumber: 2,
        headerTitle: 'Modern European History // The Radical Phase',
        topicSubtitle: 'Topic: Reign of Terror & Rise of Napoleon',
        marginalia: [
          { text: 'Guillotine as "The National Razor"', top: '30%' },
          { text: 'Thermidor 1794: Robespierre fall', top: '70%' }
        ],
        sections: [
          {
            type: 'heading',
            title: '2. The Radical Republic & Committee of Public Safety',
            body: 'Faced with foreign invasion and internal counter-revolutions (Vendée), Maximilien Robespierre and the Jacobins established the Reign of Terror (1793-1794).'
          },
          {
            type: 'formula_box',
            title: 'Revolutionary Slogan & Legacy',
            content: '"Liberté, Égalité, Fraternité"\nLegacy: Ended feudalism, introduced metric system, established Napoleonic Code model worldwide.'
          },
          {
            type: 'exam_tip',
            badge: 'EXAM HIGHLIGHT',
            text: 'Key distinction: Girondins favored a moderate, federal republic with checks on Paris, while Jacobins (The Mountain) demanded centralized radical control and execution of Louis XVI.'
          }
        ]
      }
    ]
  }
];

// Helper to get all 50+ subjects metadata
export const EXTENDED_TOPIC_DIRECTORY = [
  // CS & IT (10)
  { id: 'cs-tcp-ip', title: 'TCP/IP 3-Way Handshake & Connection Teardown', category: 'Computer Science & IT', pages: 2 },
  { id: 'cs-bst-avl', title: 'Binary Search Trees & AVL Tree Rotations', category: 'Computer Science & IT', pages: 2 },
  { id: 'cs-dbms-normalization', title: 'Database Normalization: 1NF to BCNF', category: 'Computer Science & IT', pages: 2 },
  { id: 'cs-os-scheduling', title: 'OS CPU Scheduling: Round Robin, SJF & Multilevel', category: 'Computer Science & IT', pages: 2 },
  { id: 'cs-system-design', title: 'System Design: Microservices, Sharding & Load Balancing', category: 'Computer Science & IT', pages: 3 },
  { id: 'cs-dp-memo', title: 'Dynamic Programming: Knapsack & Longest Common Subseq', category: 'Computer Science & IT', pages: 2 },
  { id: 'cs-graph-bfs-dfs', title: 'Graph Algorithms: BFS, DFS, Dijkstra & Topological Sort', category: 'Computer Science & IT', pages: 2 },
  { id: 'cs-git-internals', title: 'Git Internals: Blobs, Trees, Commits & DAG Merging', category: 'Computer Science & IT', pages: 1 },
  { id: 'cs-sql-windows', title: 'SQL Advanced: Window Functions, CTEs & Query Indexing', category: 'Computer Science & IT', pages: 2 },
  { id: 'cs-rest-graphql', title: 'API Architecture: RESTful Best Practices vs GraphQL', category: 'Computer Science & IT', pages: 2 },

  // Physics & Electrical (8)
  { id: 'phy-maxwell', title: "Maxwell's Equations & EM Wave Propagation", category: 'Physics & Electrical', pages: 2 },
  { id: 'phy-newton-laws', title: "Newtonian Mechanics: Free-Body Diagrams & Friction", category: 'Physics & Electrical', pages: 2 },
  { id: 'phy-quantum-intro', title: "Quantum Physics: Wave-Particle Duality & Schrödinger", category: 'Physics & Electrical', pages: 2 },
  { id: 'phy-kirchhoff-thevenin', title: "Circuit Analysis: Kirchhoff's Laws & Thévenin Equiv", category: 'Physics & Electrical', pages: 2 },
  { id: 'phy-thermo-carnot', title: "Thermodynamics: Carnot Cycle & Entropy Laws", category: 'Physics & Electrical', pages: 2 },
  { id: 'phy-pn-junction', title: "Semiconductors: PN Junction Diode & Band Gaps", category: 'Physics & Electrical', pages: 2 },
  { id: 'phy-special-relativity', title: "Special Relativity: Time Dilation & Lorentz Factor", category: 'Physics & Electrical', pages: 1 },
  { id: 'phy-optics-snell', title: "Wave Optics: Interference, Diffraction & Thin Lenses", category: 'Physics & Electrical', pages: 2 },

  // Mathematics (7)
  { id: 'math-integration-parts', title: 'Integration by Parts & Tabular DI Method', category: 'Mathematics', pages: 1 },
  { id: 'math-eigen-linear', title: 'Linear Algebra: Eigenvalues, Eigenvectors & Diagonalization', category: 'Mathematics', pages: 2 },
  { id: 'math-bayes-prob', title: "Probability: Bayes' Theorem & Conditional Distributions", category: 'Mathematics', pages: 1 },
  { id: 'math-ode-first-order', title: 'Differential Equations: First-Order ODEs & Integrating Factors', category: 'Mathematics', pages: 2 },
  { id: 'math-discrete-graphs', title: 'Discrete Math: Graph Theory, Euler Paths & Combinatorics', category: 'Mathematics', pages: 2 },
  { id: 'math-fourier-series', title: 'Fourier Series & Transform: Harmonic Analysis', category: 'Mathematics', pages: 2 },
  { id: 'math-multivar-gradient', title: 'Multivariable Calculus: Gradient, Divergence & Curl', category: 'Mathematics', pages: 2 },

  // Chemistry & Biology (8)
  { id: 'bio-photosynthesis', title: 'Photosynthesis: Light Reactions & Calvin Cycle', category: 'Chemistry & Biology', pages: 2 },
  { id: 'bio-dna-replication', title: 'Molecular Biology: DNA Replication & Transcription', category: 'Chemistry & Biology', pages: 2 },
  { id: 'bio-cellular-resp', title: 'Cellular Respiration: Glycolysis, Krebs & ATP Synthase', category: 'Chemistry & Biology', pages: 2 },
  { id: 'chem-sn1-sn2', title: 'Organic Chemistry: SN1 vs SN2 Nucleophilic Substitution', category: 'Chemistry & Biology', pages: 2 },
  { id: 'chem-periodic-trends', title: 'Inorganic Chemistry: Periodic Trends & Electronegativity', category: 'Chemistry & Biology', pages: 1 },
  { id: 'chem-kinetics-rate', title: 'Physical Chemistry: Chemical Kinetics & Arrhenius Eq', category: 'Chemistry & Biology', pages: 2 },
  { id: 'bio-cardiac-cycle', title: 'Human Physiology: Cardiac Cycle & ECG Waves', category: 'Chemistry & Biology', pages: 2 },
  { id: 'bio-enzyme-kinetics', title: 'Biochemistry: Michaelis-Menten Kinetics & Inhibition', category: 'Chemistry & Biology', pages: 2 },

  // Engineering & Tech (6)
  { id: 'eng-karnaugh-maps', title: 'Digital Logic: Karnaugh Maps (K-Maps) & Quine-McCluskey', category: 'Engineering & Tech', pages: 2 },
  { id: 'eng-pid-controllers', title: 'Control Engineering: PID Tuning & Bode Plots', category: 'Engineering & Tech', pages: 2 },
  { id: 'eng-stress-strain', title: 'Mechanics of Materials: Stress-Strain Diagram & Hooke', category: 'Engineering & Tech', pages: 2 },
  { id: 'eng-heat-transfer', title: 'Heat Transfer: Conduction, Convection & Radiation Laws', category: 'Engineering & Tech', pages: 2 },
  { id: 'eng-fluid-bernoulli', title: "Fluid Dynamics: Bernoulli's Principle & Navier-Stokes", category: 'Engineering & Tech', pages: 2 },
  { id: 'eng-opamp-circuits', title: 'Electronic Circuits: Operational Amplifiers (Inverting/Non-Inv)', category: 'Engineering & Tech', pages: 1 },

  // Economics & Business (6)
  { id: 'econ-supply-demand', title: 'Microeconomics: Supply, Demand & Elasticity', category: 'Economics & Business', pages: 2 },
  { id: 'econ-is-lm-model', title: 'Macroeconomics: IS-LM Curve & Monetary Policy', category: 'Economics & Business', pages: 2 },
  { id: 'econ-capm-wacc', title: 'Corporate Finance: CAPM, Beta & WACC Formula', category: 'Economics & Business', pages: 2 },
  { id: 'econ-financial-statements', title: 'Accounting: Balance Sheet, Income & Cash Flow Ties', category: 'Economics & Business', pages: 2 },
  { id: 'econ-game-theory', title: 'Microeconomics: Nash Equilibrium & Prisoner’s Dilemma', category: 'Economics & Business', pages: 1 },
  { id: 'econ-inflation-unemp', title: 'Macroeconomics: Phillips Curve & Stagflation', category: 'Economics & Business', pages: 2 },

  // History & Humanities (5)
  { id: 'hist-french-rev', title: 'World History: The French Revolution & Bastille', category: 'History & Humanities', pages: 2 },
  { id: 'hist-ww1-causes', title: 'World War I: MAIN Causes & Treaty of Versailles', category: 'History & Humanities', pages: 2 },
  { id: 'hist-cold-war', title: 'The Cold War: Cuban Missile Crisis, NATO & Berlin Wall', category: 'History & Humanities', pages: 2 },
  { id: 'hist-industrial-rev', title: 'Industrial Revolution: Steam Power, Labor & Capitalism', category: 'History & Humanities', pages: 2 },
  { id: 'hist-constitutional-amendments', title: 'Political Science: US & Indian Constitutional Rights', category: 'History & Humanities', pages: 2 }
];

