import { SAMPLE_NOTES } from '../data/sampleNotes.js';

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
  const cleanTitle = topic.trim() || 'Key Exam Concepts & Summary Guide';
  
  // Check if there is an exact or close match in pre-curated sample notes
  const matchedSample = SAMPLE_NOTES.find(s => 
    s.title.toLowerCase().includes(cleanTitle.toLowerCase()) ||
    cleanTitle.toLowerCase().includes(s.subject.toLowerCase()) ||
    s.tags.some(t => cleanTitle.toLowerCase().includes(t.toLowerCase()))
  );

  if (matchedSample && !syllabusText) {
    // Return a clone customized with user's selected styles
    const targetPages = packType === 'summary' ? 1 : packType === 'exam' ? 2 : Math.min(3, matchedSample.pageData.length);
    return {
      id: 'gen-' + Date.now(),
      title: matchedSample.title,
      subject: matchedSample.subject,
      category: matchedSample.category,
      difficulty: matchedSample.difficulty,
      pages: targetPages,
      estimatedReadTime: `${targetPages * 3} min`,
      rating: matchedSample.rating,
      paperStyle,
      inkColor,
      font,
      summary: matchedSample.summary,
      pageData: matchedSample.pageData.slice(0, targetPages).map(p => ({
        ...p,
        marginalia: includeMarginNotes ? p.marginalia : []
      }))
    };
  }

  // Synthesize customized academic notes dynamically
  const domain = detectDomain(cleanTitle, syllabusText);
  const totalPages = packType === 'summary' ? 1 : packType === 'exam' ? 2 : 3;
  const pages = [];

  for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
    pages.push(createPageContent({
      pageNum,
      totalPages,
      title: cleanTitle,
      syllabusText,
      domain,
      includeDiagrams,
      includeMarginNotes
    }));
  }

  return {
    id: 'gen-' + Date.now(),
    title: cleanTitle,
    subject: domain.subjectName,
    category: domain.categoryName,
    difficulty: 'Exam Ready',
    pages: totalPages,
    estimatedReadTime: `${totalPages * 3} min`,
    rating: 4.9,
    paperStyle,
    inkColor,
    font,
    summary: `Tailored handwritten study notes on ${cleanTitle} structured for high retention and rapid exam recall.`,
    pageData: pages
  };
}

function detectDomain(title, syllabus) {
  const text = `${title} ${syllabus}`.toLowerCase();

  if (text.match(/code|algorithm|tree|network|tcp|ip|database|sql|react|python|pointer|process|thread|cache|api/)) {
    return {
      categoryName: 'Computer Science & IT',
      subjectName: 'Computer Science',
      diagramType: 'tree',
      formulaTitle: 'Algorithmic Complexity & Bounds',
      formulaContent: 'Time: O(log N) average, O(N) worst case\nSpace Complexity: O(1) auxiliary auxiliary memory stack',
      mnemonic: '"Always Check Null Pointers First" (ACNP)'
    };
  } else if (text.match(/force|energy|electric|magnetic|newton|wave|light|gravity|thermo|circuit|voltage|ohm/)) {
    return {
      categoryName: 'Physics & Electrical',
      subjectName: 'Physics',
      diagramType: 'emwave',
      formulaTitle: 'Governing Physical Law & Invariant',
      formulaContent: 'F_net = m · (dv/dt)  &  E_total = KE + PE = Constant',
      mnemonic: '"V = I · R" - Remember current flows through, voltage drops across.'
    };
  } else if (text.match(/cell|dna|rna|protein|enzyme|bio|heart|plant|photo|organ|blood|gene|membrane/)) {
    return {
      categoryName: 'Chemistry & Biology',
      subjectName: 'Biological Sciences',
      diagramType: 'photosynthesis',
      formulaTitle: 'Biochemical Yield & Stoichiometry',
      formulaContent: 'Substrate [S] + Enzyme [E] ⇌ [ES] → Product [P] + [E]\nNet ATP Yield = +2 Glycolysis + 32 Oxidative Phosphorylation',
      mnemonic: '"PMAT" for Mitosis: Prophase, Metaphase, Anaphase, Telophase'
    };
  } else if (text.match(/derivative|integral|matrix|vector|limit|calculus|probability|algebra|equation|theorem/)) {
    return {
      categoryName: 'Mathematics',
      subjectName: 'Mathematics',
      diagramType: 'calculus',
      formulaTitle: 'Fundamental Theorem & Expansion',
      formulaContent: '∫ [a to b] f\'(x) dx = f(b) - f(a)\nTaylor Series: f(x) = Σ [f^(n)(a)/n!] · (x - a)^n',
      mnemonic: 'LIATE rule for integration: Log, Inverse, Algebraic, Trig, Exponential'
    };
  } else if (text.match(/market|price|demand|supply|inflation|gdp|finance|cost|revenue|bank|asset|stock/)) {
    return {
      categoryName: 'Economics & Business',
      subjectName: 'Economics',
      diagramType: 'supply_demand',
      formulaTitle: 'Market Equilibrium & Surplus Condition',
      formulaContent: 'Marginal Revenue (MR) = Marginal Cost (MC)\nProfit π = Total Revenue (P · Q) - Total Cost (TC)',
      mnemonic: '"Buy Low, Sell High" & MR=MC maximizes firm profit'
    };
  }

  return {
    categoryName: 'General Academic',
    subjectName: 'Concept Analysis',
    diagramType: 'venn',
    formulaTitle: 'Core Axiomatic Relationship',
    formulaContent: 'Input Factors (X) → Transformative Process (f) → Output Equilibrium (Y)',
    mnemonic: '"Define → Differentiate → Deduce → Deliver"'
  };
}

function createPageContent({
  pageNum,
  totalPages,
  title,
  syllabusText,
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
      headerTitle: `${domain.subjectName} // Comprehensive Guide`,
      topicSubtitle: `Module 1: Fundamental Principles of ${title}`,
      marginalia,
      sections: [
        {
          type: 'heading',
          title: `1. Definition & Core Tenets of ${title}`,
          body: syllabusText 
            ? `Based on provided curriculum outline: ${syllabusText.slice(0, 240)}... The central objective is understanding foundational mechanisms and boundary assumptions.`
            : `Understanding ${title} requires mastering both theoretical foundations and practical applications. It describes how elementary components interact within an integrated system to maintain predictable equilibrium under varying stress parameters.`
        },
        ...(includeDiagrams ? [{
          type: 'diagram',
          caption: `Fig 1.1: Schematic Representation of ${title}`,
          svgType: domain.diagramType
        }] : []),
        {
          type: 'bullet_list',
          title: 'Essential Characteristics & Invariants:',
          items: [
            `Primary Axiom: First-order dependencies dictate global behavior under steady-state conditions.`,
            `Conservation Principle: Mass, energy, or information buffers must balance across system interfaces.`,
            `Limiting Boundary: Non-linear divergence occurs when thresholds exceed calibrated design tolerances.`,
            `Practical Rule: Always verify initial boundary conditions prior to multi-step execution.`
          ]
        },
        {
          type: 'formula_box',
          title: domain.formulaTitle,
          content: domain.formulaContent
        },
        {
          type: 'exam_tip',
          badge: 'HIGH YIELD EXAM TIP',
          text: `In written exams, examiners specifically look for the correct definition of "${title.split(' ')[0]}" plus the accompanying diagram before grading descriptive paragraphs!`
        }
      ]
    };
  } else if (pageNum === 2) {
    return {
      pageNumber: 2,
      headerTitle: `${domain.subjectName} // Worked Methodology`,
      topicSubtitle: `Module 2: Analytical Derivations & Edge Cases for ${title}`,
      marginalia,
      sections: [
        {
          type: 'heading',
          title: `2. Systematic Step-by-Step Breakdown`,
          body: `When tackling numerical or conceptual questions regarding ${title}, apply the following sequential breakdown to eliminate redundant iterations and minimize calculation errors.`
        },
        {
          type: 'bullet_list',
          title: 'Algorithmic Problem-Solving Protocol:',
          items: [
            'Step 1: Identify all known variables, boundary limits, and required target unknowns.',
            'Step 2: Select the appropriate governing formula; isolate terms before substituting numerical constants.',
            'Step 3: Check dimensional consistency of units (e.g., SI units, byte orders, or sign polarities).',
            'Step 4: Verify limiting cases (e.g. at zero, at infinity, or under empty array inputs).'
          ]
        },
        {
          type: 'callout',
          title: 'Common Pitfalls & Exam Traps',
          body: `Students often confuse transient states with steady-state equilibrium. Make sure to distinguish between initial setup latency and long-run sustainable throughput.`
        },
        {
          type: 'mnemonic',
          title: 'Exam Quick-Recall Mnemonic',
          body: domain.mnemonic
        }
      ]
    };
  } else {
    return {
      pageNumber: 3,
      headerTitle: `${domain.subjectName} // Summary Matrix`,
      topicSubtitle: `Module 3: Comparative Analysis & Past-Year Questions`,
      marginalia,
      sections: [
        {
          type: 'heading',
          title: `3. Comparative Matrix & Review Summary`,
          body: `Review of high-frequency exam variations on ${title}. Contrast standard approaches with edge cases.`
        },
        {
          type: 'comparison_table',
          title: 'Comparative Criteria at a Glance:',
          headers: ['Parameter', 'Standard Scenario', 'Constrained / Edge Case'],
          rows: [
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
