import React from 'react';
import { PAPER_STYLES, INK_COLORS, HANDWRITING_FONTS } from '../data/templates';
import { AlertCircle, Lightbulb, Bookmark, Star, Check } from 'lucide-react';

export default function NotebookRenderer({
  page,
  paperStyle = 'ruled',
  inkColor = 'blue',
  font = 'kalam',
  isEditable = false,
  onUpdateSection,
  showSpiral = true
}) {
  const paperConfig = PAPER_STYLES.find(p => p.id === paperStyle) || PAPER_STYLES[0];
  const inkConfig = INK_COLORS.find(c => c.id === inkColor) || INK_COLORS[0];
  const fontConfig = HANDWRITING_FONTS.find(f => f.id === font) || HANDWRITING_FONTS[0];

  const currentDate = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div 
      className={`handwritten-page-sheet relative mx-auto my-4 transition-all duration-200 select-text ${paperConfig.cssClass} shadow-page hover:shadow-page-lift`}
      style={{
        width: '100%',
        maxWidth: '820px',
        minHeight: '1120px',
        fontFamily: fontConfig.fontFamily,
        color: inkConfig.colorHex,
        borderRadius: '8px',
        overflow: 'hidden',
        border: '1px solid #e2e8f0',
        padding: '50px 35px 50px 75px'
      }}
    >
      {/* Optional Top or Left Spiral Binder Holes */}
      {showSpiral && (
        <div className="absolute left-2 top-0 bottom-0 flex flex-col justify-between py-8 pointer-events-none z-10">
          {Array.from({ length: 22 }).map((_, i) => (
            <div key={i} className="flex items-center space-x-1">
              <div className="w-3.5 h-3.5 rounded-full bg-slate-300 shadow-inner border border-slate-400" />
              <div className="w-2.5 h-1 bg-slate-400 rounded-sm opacity-60" />
            </div>
          ))}
        </div>
      )}

      {/* College Ruled Red Vertical Margin Line */}
      {paperConfig.hasMargin && (
        <div 
          className="absolute top-0 bottom-0 pointer-events-none z-0"
          style={{
            left: '68px',
            width: '2px',
            backgroundColor: paperConfig.marginColor,
            opacity: 0.85
          }}
        />
      )}

      {/* Left Margin Annotations / Marginalia */}
      {paperConfig.hasMargin && page.marginalia && page.marginalia.length > 0 && (
        <div className="absolute left-3 top-0 bottom-0 w-12 pointer-events-none z-10">
          {page.marginalia.map((m, idx) => (
            <div
              key={idx}
              className="absolute -rotate-90 text-[11px] font-bold tracking-tight whitespace-nowrap text-red-600 opacity-90"
              style={{
                top: m.top || `${20 + idx * 30}%`,
                left: '-20px',
                fontFamily: fontConfig.fontFamily
              }}
            >
              {m.text}
            </div>
          ))}
        </div>
      )}

      {/* Top Header Row with Date, Subject & Page Tag */}
      <div className="flex items-baseline justify-between border-b-2 border-slate-300 pb-2 mb-6">
        <div>
          <span className="text-sm font-semibold tracking-wide uppercase opacity-75">
            {page.headerTitle || 'InkScribe AI // Exam Notes'}
          </span>
          <h2 className="text-xl md:text-2xl font-bold tracking-tight mt-0.5" style={{ color: inkConfig.colorHex }}>
            {page.topicSubtitle || 'Subject Overview'}
          </h2>
        </div>
        <div className="text-right text-xs md:text-sm font-medium opacity-80 flex flex-col items-end">
          <span className="bg-amber-100/80 text-amber-900 px-2 py-0.5 rounded border border-amber-300/60 font-sans text-xs">
            Page {page.pageNumber || 1}
          </span>
          <span className="text-[11px] mt-1 text-slate-500 font-sans">
            Date: {currentDate}
          </span>
        </div>
      </div>

      {/* Main Content Sections */}
      <div className="space-y-6">
        {page.sections && page.sections.map((section, sIdx) => (
          <SectionRenderer
            key={sIdx}
            section={section}
            sIdx={sIdx}
            fontFamily={fontConfig.fontFamily}
            inkColor={inkConfig.colorHex}
            isEditable={isEditable}
            onUpdate={(newSec) => onUpdateSection && onUpdateSection(page.pageNumber, sIdx, newSec)}
          />
        ))}
      </div>

      {/* Footer stamp */}
      <div className="mt-12 pt-4 border-t border-slate-200/60 flex items-center justify-between text-xs opacity-60 font-sans">
        <span>Verified Academic Notes • InkScribe Studio</span>
        <span>Page {page.pageNumber}</span>
      </div>
    </div>
  );
}

function SectionRenderer({ section, sIdx, fontFamily, inkColor, isEditable, onUpdate }) {
  switch (section.type) {
    case 'heading':
      return (
        <div className="my-3">
          <h3 
            className="text-lg md:text-xl font-bold inline-block border-b-2 pb-0.5 cursor-text relative"
            style={{ borderColor: inkColor }}
            contentEditable={isEditable}
            suppressContentEditableWarning
            onBlur={(e) => onUpdate({ ...section, title: e.target.innerText })}
          >
            {section.title}
          </h3>
          <p 
            className="text-base md:text-lg leading-relaxed mt-2 text-justify cursor-text font-normal"
            contentEditable={isEditable}
            suppressContentEditableWarning
            onBlur={(e) => onUpdate({ ...section, body: e.target.innerText })}
          >
            {section.body}
          </p>
        </div>
      );

    case 'bullet_list':
      return (
        <div className="my-4 pl-1">
          {section.title && (
            <h4 className="text-base md:text-lg font-bold mb-2 underline decoration-wavy decoration-amber-400">
              {section.title}
            </h4>
          )}
          <ul className="space-y-2">
            {section.items.map((item, idx) => (
              <li key={idx} className="flex items-start text-base md:text-lg leading-relaxed">
                <span className="mr-2 text-amber-600 font-bold select-none text-xl leading-none">
                  ☞
                </span>
                <span
                  className="flex-1 cursor-text"
                  contentEditable={isEditable}
                  suppressContentEditableWarning
                  onBlur={(e) => {
                    const nextItems = [...section.items];
                    nextItems[idx] = e.target.innerText;
                    onUpdate({ ...section, items: nextItems });
                  }}
                >
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      );

    case 'formula_box':
      return (
        <div className="my-5 p-4 rounded-md border-2 border-dashed border-blue-500/60 bg-blue-50/50 relative shadow-sm">
          <div className="absolute -top-3 left-4 bg-white px-2 py-0.5 text-xs font-bold text-blue-800 uppercase tracking-wider rounded border border-blue-300 font-sans flex items-center space-x-1">
            <Bookmark className="w-3 h-3 text-blue-600" />
            <span>{section.title || 'Key Formula / Law'}</span>
          </div>
          <pre 
            className="text-base md:text-lg font-semibold tracking-wide whitespace-pre-wrap leading-relaxed cursor-text mt-1"
            style={{ fontFamily }}
            contentEditable={isEditable}
            suppressContentEditableWarning
            onBlur={(e) => onUpdate({ ...section, content: e.target.innerText })}
          >
            {section.content}
          </pre>
        </div>
      );

    case 'diagram':
      return (
        <div className="my-5 p-3 rounded-lg border border-slate-300 bg-white/70 shadow-sm flex flex-col items-center">
          <div className="w-full flex justify-center py-2 overflow-x-auto">
            <SvgDiagramRenderer svgType={section.svgType} inkColor={inkColor} />
          </div>
          <p className="text-xs md:text-sm italic text-slate-600 mt-2 text-center font-sans">
            {section.caption || 'Fig 1: Schematic Diagram'}
          </p>
        </div>
      );

    case 'callout':
      return (
        <div className="my-4 p-4 rounded-lg bg-amber-50/70 border-l-4 border-amber-500 shadow-sm">
          <div className="flex items-center space-x-2 text-amber-900 font-bold text-sm md:text-base font-sans mb-1">
            <Lightbulb className="w-4 h-4 text-amber-600 flex-shrink-0" />
            <span>{section.title || 'Important Note'}</span>
          </div>
          <p 
            className="text-base md:text-lg leading-relaxed text-amber-950 cursor-text"
            contentEditable={isEditable}
            suppressContentEditableWarning
            onBlur={(e) => onUpdate({ ...section, body: e.target.innerText })}
          >
            {section.body}
          </p>
        </div>
      );

    case 'exam_tip':
      return (
        <div className="my-4 p-3.5 rounded-md bg-rose-50 border border-rose-300/80 shadow-sm flex items-start space-x-3">
          <div className="bg-rose-600 text-white text-[11px] font-bold px-2 py-0.5 rounded tracking-wider font-sans uppercase flex-shrink-0 mt-0.5 flex items-center space-x-1">
            <AlertCircle className="w-3 h-3 mr-0.5" />
            <span>{section.badge || 'EXAM TIP'}</span>
          </div>
          <p 
            className="text-sm md:text-base text-rose-900 font-medium leading-normal cursor-text flex-1"
            contentEditable={isEditable}
            suppressContentEditableWarning
            onBlur={(e) => onUpdate({ ...section, text: e.target.innerText })}
          >
            {section.text}
          </p>
        </div>
      );

    case 'mnemonic':
      return (
        <div className="my-4 p-3.5 rounded-lg bg-emerald-50 border border-emerald-300 shadow-sm flex items-start space-x-3">
          <div className="bg-emerald-600 text-white text-xs font-bold px-2 py-0.5 rounded font-sans uppercase flex-shrink-0 mt-0.5">
            Mnemonic
          </div>
          <div className="flex-1">
            <h5 className="font-bold text-emerald-950 text-sm md:text-base font-sans">
              {section.title || 'Memory Aid'}
            </h5>
            <p 
              className="text-base md:text-lg text-emerald-900 italic font-semibold mt-0.5 cursor-text"
              contentEditable={isEditable}
              suppressContentEditableWarning
              onBlur={(e) => onUpdate({ ...section, body: e.target.innerText })}
            >
              {section.body}
            </p>
          </div>
        </div>
      );

    case 'comparison_table':
      return (
        <div className="my-5 overflow-x-auto">
          {section.title && (
            <h4 className="text-base md:text-lg font-bold mb-2">
              {section.title}
            </h4>
          )}
          <table className="w-full border-collapse border-2 border-slate-400 text-left text-sm md:text-base bg-white/50">
            <thead>
              <tr className="border-b-2 border-slate-400 bg-slate-100/60">
                {section.headers.map((head, hIdx) => (
                  <th key={hIdx} className="p-2 border-r border-slate-300 font-bold font-sans text-slate-800">
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.rows.map((row, rIdx) => (
                <tr key={rIdx} className="border-b border-slate-300">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="p-2 border-r border-slate-300 align-top">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    default:
      return null;
  }
}

// Visual Hand-drawn Academic SVG Diagrams
function SvgDiagramRenderer({ svgType, inkColor }) {
  switch (svgType) {
    case 'handshake':
      return (
        <svg viewBox="0 0 520 180" className="w-full max-w-lg h-auto text-slate-800" stroke={inkColor} fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {/* Columns */}
          <line x1="80" y1="20" x2="80" y2="160" strokeDasharray="4 4" stroke="#94a3b8" />
          <line x1="440" y1="20" x2="440" y2="160" strokeDasharray="4 4" stroke="#94a3b8" />
          <text x="80" y="16" textAnchor="middle" fill={inkColor} stroke="none" className="text-xs font-bold font-sans">CLIENT (SYN-SENT)</text>
          <text x="440" y="16" textAnchor="middle" fill={inkColor} stroke="none" className="text-xs font-bold font-sans">SERVER (LISTEN)</text>

          {/* 1. SYN */}
          <line x1="80" y1="45" x2="430" y2="70" />
          <polygon points="440,70 425,65 428,75" fill={inkColor} />
          <text x="240" y="50" fill="#2563eb" stroke="none" className="text-xs font-bold">1. SYN (Seq = x)</text>

          {/* 2. SYN-ACK */}
          <line x1="440" y1="85" x2="90" y2="110" />
          <polygon points="80,110 95,105 92,115" fill={inkColor} />
          <text x="240" y="93" fill="#16a34a" stroke="none" className="text-xs font-bold">2. SYN-ACK (Seq = y, Ack = x + 1)</text>

          {/* 3. ACK */}
          <line x1="80" y1="125" x2="430" y2="150" />
          <polygon points="440,150 425,145 428,155" fill={inkColor} />
          <text x="240" y="132" fill="#d97706" stroke="none" className="text-xs font-bold">3. ACK (Seq = x + 1, Ack = y + 1)</text>
        </svg>
      );

    case 'tree':
      return (
        <svg viewBox="0 0 460 170" className="w-full max-w-md h-auto" stroke={inkColor} fill="none" strokeWidth="2">
          {/* Node 50 (Root) */}
          <circle cx="230" cy="35" r="22" fill="#eff6ff" />
          <text x="230" y="40" textAnchor="middle" fill={inkColor} stroke="none" className="text-sm font-bold">50</text>
          <text x="262" y="30" fill="#dc2626" stroke="none" className="text-[10px] font-bold">BF=0</text>

          {/* Branches */}
          <line x1="214" y1="48" x2="136" y2="78" />
          <line x1="246" y1="48" x2="324" y2="78" />

          {/* Node 30 */}
          <circle cx="120" cy="90" r="20" fill="#eff6ff" />
          <text x="120" y="95" textAnchor="middle" fill={inkColor} stroke="none" className="text-sm font-bold">30</text>
          <text x="150" y="85" fill="#16a34a" stroke="none" className="text-[10px] font-bold">BF=-1</text>

          {/* Node 70 */}
          <circle cx="340" cy="90" r="20" fill="#eff6ff" />
          <text x="340" y="95" textAnchor="middle" fill={inkColor} stroke="none" className="text-sm font-bold">70</text>
          <text x="370" y="85" fill="#16a34a" stroke="none" className="text-[10px] font-bold">BF=0</text>

          {/* Leaves */}
          <line x1="108" y1="104" x2="62" y2="134" />
          <line x1="132" y1="104" x2="178" y2="134" />
          <circle cx="50" cy="145" r="16" fill="#f8fafc" />
          <text x="50" y="150" textAnchor="middle" fill={inkColor} stroke="none" className="text-xs font-bold">20</text>
          <circle cx="190" cy="145" r="16" fill="#f8fafc" />
          <text x="190" y="150" textAnchor="middle" fill={inkColor} stroke="none" className="text-xs font-bold">40</text>

          <line x1="340" y1="110" x2="340" y2="132" />
          <circle cx="340" cy="145" r="16" fill="#f8fafc" />
          <text x="340" y="150" textAnchor="middle" fill={inkColor} stroke="none" className="text-xs font-bold">85</text>
        </svg>
      );

    case 'emwave':
      return (
        <svg viewBox="0 0 480 150" className="w-full max-w-lg h-auto" stroke={inkColor} fill="none" strokeWidth="2">
          {/* Axis */}
          <line x1="40" y1="75" x2="440" y2="75" stroke="#64748b" strokeWidth="1.5" />
          <polygon points="440,75 430,70 430,80" fill="#64748b" stroke="none" />
          <text x="445" y="79" fill="#64748b" stroke="none" className="text-xs font-bold">z (c)</text>

          {/* E-field (Vertical Sinusoid in Blue) */}
          <path d="M 60,75 Q 110,15 160,75 Q 210,135 260,75 Q 310,15 360,75 Q 410,135 440,75" stroke="#2563eb" strokeWidth="2.5" />
          <text x="110" y="25" fill="#2563eb" stroke="none" className="text-xs font-bold font-sans">E-Field (y-axis)</text>

          {/* B-field (Perpendicular Sinusoid in Red/Dashed) */}
          <path d="M 60,75 Q 110,110 160,75 Q 210,40 260,75 Q 310,110 360,75 Q 410,40 440,75" stroke="#dc2626" strokeDasharray="5 3" strokeWidth="2" />
          <text x="210" y="130" fill="#dc2626" stroke="none" className="text-xs font-bold font-sans">B-Field (x-axis)</text>
        </svg>
      );

    case 'photosynthesis':
      return (
        <svg viewBox="0 0 460 140" className="w-full max-w-md h-auto" stroke={inkColor} fill="none" strokeWidth="2">
          {/* Chloroplast / Thylakoid bar */}
          <rect x="50" y="50" width="360" height="30" rx="8" fill="#dcfce7" stroke="#16a34a" />
          <text x="230" y="70" textAnchor="middle" fill="#15803d" stroke="none" className="text-xs font-bold font-sans">Thylakoid Membrane (Electron Transport Chain)</text>
          
          {/* Light Arrow into PSII */}
          <line x1="80" y1="15" x2="105" y2="45" stroke="#eab308" strokeWidth="2.5" />
          <polygon points="105,45 95,38 103,34" fill="#eab308" stroke="none" />
          <text x="65" y="18" fill="#ca8a04" stroke="none" className="text-[11px] font-bold">hν (Light)</text>

          {/* Water splitting */}
          <text x="75" y="110" fill="#0284c7" stroke="none" className="text-xs font-bold">H₂O → 2H⁺ + ½O₂</text>

          {/* ATP Synthase */}
          <circle cx="370" cy="65" r="18" fill="#fef08a" stroke="#ca8a04" />
          <text x="370" y="70" textAnchor="middle" fill="#854d0e" stroke="none" className="text-[10px] font-bold">ATP Gen</text>
          <text x="360" y="115" fill="#854d0e" stroke="none" className="text-xs font-bold">ADP + Pi → ATP</text>
        </svg>
      );

    case 'supply_demand':
      return (
        <svg viewBox="0 0 420 160" className="w-full max-w-md h-auto" stroke={inkColor} fill="none" strokeWidth="2">
          {/* Axes */}
          <line x1="50" y1="20" x2="50" y2="135" stroke="#475569" />
          <line x1="50" y1="135" x2="380" y2="135" stroke="#475569" />
          <text x="40" y="25" fill="#475569" stroke="none" className="text-xs font-bold">Price P</text>
          <text x="350" y="150" fill="#475569" stroke="none" className="text-xs font-bold">Quantity Q</text>

          {/* Demand curve (downward) */}
          <line x1="70" y1="35" x2="340" y2="125" stroke="#2563eb" strokeWidth="2.5" />
          <text x="345" y="125" fill="#2563eb" stroke="none" className="text-xs font-bold font-sans">Demand (D)</text>

          {/* Supply curve (upward) */}
          <line x1="70" y1="125" x2="340" y2="35" stroke="#dc2626" strokeWidth="2.5" />
          <text x="345" y="40" fill="#dc2626" stroke="none" className="text-xs font-bold font-sans">Supply (S)</text>

          {/* Equilibrium intersection */}
          <circle cx="205" cy="80" r="4" fill="#16a34a" stroke="none" />
          <line x1="50" y1="80" x2="205" y2="80" stroke="#16a34a" strokeDasharray="3 3" />
          <line x1="205" y1="80" x2="205" y2="135" stroke="#16a34a" strokeDasharray="3 3" />
          <text x="25" y="84" fill="#16a34a" stroke="none" className="text-xs font-bold">P*</text>
          <text x="200" y="150" fill="#16a34a" stroke="none" className="text-xs font-bold">Q*</text>
        </svg>
      );

    case 'venn':
    default:
      return (
        <svg viewBox="0 0 380 140" className="w-full max-w-sm h-auto" stroke={inkColor} fill="none" strokeWidth="2">
          {/* Nested Venn/Sets */}
          <ellipse cx="190" cy="70" rx="160" ry="58" fill="#f8fafc" stroke="#94a3b8" />
          <text x="75" y="40" fill="#64748b" stroke="none" className="text-xs font-bold font-sans">1NF (Atomic)</text>

          <ellipse cx="200" cy="74" rx="120" ry="44" fill="#eff6ff" stroke="#3b82f6" />
          <text x="130" y="55" fill="#2563eb" stroke="none" className="text-xs font-bold font-sans">2NF (No partial)</text>

          <ellipse cx="215" cy="78" rx="80" ry="32" fill="#ecfdf5" stroke="#10b981" />
          <text x="175" y="74" fill="#059669" stroke="none" className="text-xs font-bold font-sans">3NF</text>

          <ellipse cx="230" cy="82" rx="42" ry="20" fill="#fef3c7" stroke="#f59e0b" />
          <text x="215" y="87" fill="#d97706" stroke="none" className="text-[11px] font-bold font-sans">BCNF</text>
        </svg>
      );
  }
}
