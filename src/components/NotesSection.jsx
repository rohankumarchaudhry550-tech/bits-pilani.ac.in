import React, { useState, useMemo, useRef } from 'react';
import { 
  FaBookOpen, 
  FaSearch, 
  FaCalendarAlt, 
  FaClock, 
  FaCode, 
  FaCopy, 
  FaCheck, 
  FaPrint, 
  FaLightbulb, 
  FaTimes, 
  FaBookmark, 
  FaRegBookmark,
  FaArrowLeft,
  FaArrowRight,
  FaChalkboardTeacher,
  FaGraduationCap,
  FaCalculator,
  FaCheckCircle,
  FaBolt,
  FaListUl,
  FaLayerGroup,
  FaFileAlt,
  FaVideo,
  FaPenFancy,
  FaChevronDown,
  FaChevronUp
} from 'react-icons/fa';
import { courseSyllabus, dailyNotes } from '../data/notesData';
import { handwrittenPastYearsQa, pastYearsList } from '../data/handwrittenPastYearsQaData';
import { videoStatistics } from '../data/videoLecturesData';

export default function NotesSection({ onOpenVideoLectures }) {
  const [viewMode, setViewMode] = useState('reader'); // 'reader' | 'pyq_qa' | 'syllabus' | 'cheatsheet'
  const [isHandwritten, setIsHandwritten] = useState(true); // Authentic Handwritten Notebook Mode across ALL views
  const [qaYearFilter, setQaYearFilter] = useState('ALL');
  const [qaSubjectFilter, setQaSubjectFilter] = useState('ALL');
  const [showMobileSidebar, setShowMobileSidebar] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('ALL');
  const [selectedWeek, setSelectedWeek] = useState('ALL');
  const [selectedNoteId, setSelectedNoteId] = useState(dailyNotes[dailyNotes.length - 1]?.id || dailyNotes[0].id);
  const [selectedSyllabusCourse, setSelectedSyllabusCourse] = useState(courseSyllabus[0].code);
  const [showMstSolution, setShowMstSolution] = useState(true);
  const [copiedCodeId, setCopiedCodeId] = useState(null);
  const [copiedNoteId, setCopiedNoteId] = useState(null);
  const [bookmarkedIds, setBookmarkedIds] = useState([]);
  const readerTopRef = useRef(null);

  const selectNoteAndScroll = (noteId) => {
    setSelectedNoteId(noteId);
    setShowMobileSidebar(false);
    setTimeout(() => {
      readerTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  // Filter notes for the left sidebar
  const filteredNotes = useMemo(() => {
    return dailyNotes.filter((note) => {
      if (selectedSubject !== 'ALL' && note.subjectCode !== selectedSubject) {
        return false;
      }
      if (selectedWeek !== 'ALL' && note.week.toString() !== selectedWeek) {
        return false;
      }
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matchTitle = note.title.toLowerCase().includes(q);
        const matchTopic = note.module.toLowerCase().includes(q);
        const matchSummary = note.summary.toLowerCase().includes(q);
        const matchInstructor = note.instructor.toLowerCase().includes(q);
        const matchDate = note.date.toLowerCase().includes(q) || note.day.toLowerCase().includes(q);
        if (!matchTitle && !matchTopic && !matchSummary && !matchInstructor && !matchDate) {
          return false;
        }
      }
      return true;
    });
  }, [searchQuery, selectedSubject, selectedWeek]);

  // Current active lecture
  const currentNote = useMemo(() => {
    const found = dailyNotes.find(n => n.id === selectedNoteId);
    return found || dailyNotes[0];
  }, [selectedNoteId]);

  // Index in dailyNotes for Prev/Next
  const currentIndex = useMemo(() => {
    return dailyNotes.findIndex(n => n.id === currentNote.id);
  }, [currentNote]);

  const toggleBookmark = (id) => {
    if (bookmarkedIds.includes(id)) {
      setBookmarkedIds(bookmarkedIds.filter(item => item !== id));
    } else {
      setBookmarkedIds([...bookmarkedIds, id]);
    }
  };

  const copyCode = (id, code) => {
    navigator.clipboard.writeText(code);
    setCopiedCodeId(id);
    setTimeout(() => setCopiedCodeId(null), 2500);
  };

  const copyLectureText = (note) => {
    const text = `${note.title}\nDate: ${note.date} (${note.day}) | Timing: ${note.timing}\nSubject: ${note.subjectCode} - ${note.subjectName}\nFaculty: ${note.instructor}\n\nSUMMARY:\n${note.summary}\n\nDETAILED NOTES:\n${note.detailedNotes}\n\nWORKED EXAMPLE:\n${note.workedExample?.problem || ''}\n${note.workedExample?.finalAnswer || ''}\n\nMST REVIEW QUESTION:\n${note.mstReviewQuestion || ''}\n\nMODEL SOLUTION:\n${note.mstSolution?.modelAnswer || ''}`;
    navigator.clipboard.writeText(text);
    setCopiedNoteId(note.id);
    setTimeout(() => setCopiedNoteId(null), 2500);
  };

  const getSubjectColor = (code) => {
    switch(code) {
      case 'BITS F112': return { bg: '#eff6ff', text: '#1d4ed8', border: '#bfdbfe', badge: '#2563eb' };
      case 'BITS F111': return { bg: '#fef3c7', text: '#b45309', border: '#fde68a', badge: '#d97706' };
      case 'BITS F113': return { bg: '#f0fdf4', text: '#15803d', border: '#bbf7d0', badge: '#16a34a' };
      case 'BITS F114': return { bg: '#faf5ff', text: '#7e22ce', border: '#e9d5ff', badge: '#9333ea' };
      default: return { bg: '#f3f4f6', text: '#374151', border: '#e5e7eb', badge: '#4b5563' };
    }
  };

  // Clean converter turning raw LaTeX ($...$, \sum, \frac, \mathbb, \alpha) into crisp readable math
  const formatMathString = (raw) => {
    if (!raw || typeof raw !== 'string') return '';
    let s = raw;
    // Strip inline $ delimiters
    s = s.replace(/\$\$/g, '').replace(/\$/g, '');
    // Fractions \frac{a}{b} -> (a) / (b)
    for (let i = 0; i < 3; i++) {
      s = s.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '($1) / ($2)');
    }
    // Sqrt \sqrt{x} -> √(x)
    s = s.replace(/\\sqrt\{([^{}]+)\}/g, '√($1)').replace(/\\sqrt\b/g, '√');
    // Unwrap \text{}, \mathbf{}, \operatorname{}, \mathcal{}
    s = s.replace(/\\(?:text|mathbf|boldsymbol|mathrm|operatorname|hat|tilde|bar|vec)\{([^{}]+)\}/g, '$1');
    s = s.replace(/\\hat\{([^{}]+)\}/g, '$1̂');
    s = s.replace(/\\mathbb\{R\}/g, 'ℝ')
      .replace(/\\mathbb\{N\}/g, 'ℕ')
      .replace(/\\mathbb\{Z\}/g, 'ℤ')
      .replace(/\\mathbb\{E\}/g, '𝔼')
      .replace(/\\mathbb\{P\}/g, 'ℙ')
      .replace(/\\mathbb\{([A-Z])\}/g, '$1');
    // Symbols & Greek letters
    const map = {
      '\\implies': '⇒',
      '\\Rightarrow': '⇒',
      '\\Leftarrow': '⇐',
      '\\iff': '⇔',
      '\\rightarrow': '→',
      '\\leftarrow': '←',
      '\\to': '→',
      '\\forall': '∀',
      '\\exists': '∃',
      '\\in': '∈',
      '\\notin': '∉',
      '\\subseteq': '⊆',
      '\\subset': '⊂',
      '\\cup': '∪',
      '\\cap': '∩',
      '\\emptyset': '∅',
      '\\sum': '∑',
      '\\prod': '∏',
      '\\int': '∫',
      '\\partial': '∂',
      '\\nabla': '∇',
      '\\infty': '∞',
      '\\leq': '≤',
      '\\le': '≤',
      '\\geq': '≥',
      '\\ge': '≥',
      '\\neq': '≠',
      '\\approx': '≈',
      '\\equiv': '≡',
      '\\sim': '~',
      '\\times': '×',
      '\\cdot': '·',
      '\\pm': '±',
      '\\circ': '∘',
      '\\perp': '⊥',
      '\\|': '‖',
      '\\langle': '⟨',
      '\\rangle': '⟩',
      '\\dots': '…',
      '\\cdots': '⋯',
      '\\ldots': '…',
      '\\alpha': 'α',
      '\\beta': 'β',
      '\\gamma': 'γ',
      '\\delta': 'δ',
      '\\epsilon': 'ε',
      '\\varepsilon': 'ε',
      '\\zeta': 'ζ',
      '\\eta': 'η',
      '\\theta': 'θ',
      '\\kappa': 'κ',
      '\\lambda': 'λ',
      '\\mu': 'μ',
      '\\nu': 'ν',
      '\\xi': 'ξ',
      '\\pi': 'π',
      '\\rho': 'ρ',
      '\\sigma': 'σ',
      '\\tau': 'τ',
      '\\phi': 'φ',
      '\\varphi': 'φ',
      '\\chi': 'χ',
      '\\psi': 'ψ',
      '\\omega': 'ω',
      '\\Gamma': 'Γ',
      '\\Delta': 'Δ',
      '\\Theta': 'Θ',
      '\\Lambda': 'Λ',
      '\\Sigma': 'Σ',
      '\\Phi': 'Φ',
      '\\Psi': 'Ψ',
      '\\Omega': 'Ω',
      '\\ell': 'ℓ',
      '\\propto': '∝',
      '\\mid': ' | ',
      '\\exp': 'exp',
      '\\log': 'log',
      '\\ln': 'ln',
      '\\det': 'det',
      '\\max': 'max',
      '\\min': 'min',
      '\\arg': 'arg',
      '\\sin': 'sin',
      '\\cos': 'cos',
      '\\tanh': 'tanh',
      '\\left': '',
      '\\right': '',
      '\\mathcal': '',
      '\\quad': '  ',
      '\\qquad': '   ',
      '\\;': ' ',
      '\\,': ' ',
      '\\:': ' ',
      '\\{': '{',
      '\\}': '}'
    };
    for (const [k, v] of Object.entries(map)) {
      s = s.split(k).join(v);
    }
    // Strip leftover braces around simple sub/superscripts e.g. _{i=1} -> _i=1, ^{T} -> ^T
    s = s.replace(/\^\{([^{}]+)\}/g, '^($1)').replace(/_\{([^{}]+)\}/g, '_$1');
    s = s.replace(/\^\((T)\)/g, 'ᵀ').replace(/\^\((2)\)/g, '²').replace(/\^\((3)\)/g, '³');
    s = s.replace(/\^T\b/g, 'ᵀ');
    return s;
  };

  // Render inline **bold** highlights inside handwritten/typed lines without showing raw **
  const renderRichInline = (line) => {
    const clean = formatMathString(line);
    const segments = clean.split(/(\*\*[^*]+\*\*)/g);
    return segments.map((seg, i) => {
      if (seg.startsWith('**') && seg.endsWith('**')) {
        const inner = seg.slice(2, -2);
        return (
          <strong
            key={i}
            style={{
              color: isHandwritten ? '#991b1b' : '#0f172a',
              backgroundColor: isHandwritten ? 'rgba(253, 224, 71, 0.42)' : 'transparent',
              padding: isHandwritten ? '0 4px' : 0,
              borderRadius: '3px',
              fontWeight: '700'
            }}
          >
            {inner}
          </strong>
        );
      }
      return <React.Fragment key={i}>{seg}</React.Fragment>;
    });
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handlePrintCurrentNote = () => {
    const win = window.open('', '_blank', 'width=900,height=750');
    if (!win) {
      window.print();
      return;
    }
    const formulasHtml = (currentNote.keyFormulas || [])
      .map((f, idx) => `<div style="padding:8px 12px;border:1px dashed #1e3a8a;border-radius:6px;margin-bottom:8px;background:#fefce8;"><strong>Formula ${idx + 1}:</strong> ${formatMathString(f)}</div>`)
      .join('');
    win.document.write(`
      <!doctype html>
      <html>
        <head>
          <title>${currentNote.subjectCode} - ${currentNote.title}</title>
          <style>
            body { font-family: 'Segoe UI', Arial, sans-serif; padding: 28px; color: #1e293b; line-height: 1.65; }
            h1 { color: #1e3a8a; margin-bottom: 6px; font-size: 22px; }
            h2 { color: #991b1b; border-bottom: 1.5px solid #cbd5e1; padding-bottom: 4px; margin-top: 20px; font-size: 16px; }
            pre { background: #0f172a; color: #f8fafc; padding: 12px; border-radius: 6px; overflow-x: auto; font-size: 12px; }
          </style>
        </head>
        <body>
          <div style="font-size:12px;color:#475569;font-weight:700;">BITS PILANI WILP • ${currentNote.subjectCode} (${currentNote.subjectName}) • ${currentNote.date}</div>
          <h1>${currentNote.title}</h1>
          <p><strong>Instructor:</strong> ${currentNote.instructor} | <strong>Module:</strong> ${currentNote.module}</p>
          <h2>1. Summary</h2>
          <p>${formatMathString(currentNote.summary)}</p>
          <h2>2. Lecture Notes</h2>
          <div style="white-space:pre-wrap;">${formatMathString(currentNote.detailedNotes).replace(/\*\*/g, '')}</div>
          ${formulasHtml ? `<h2>3. Key Formulas</h2>${formulasHtml}` : ''}
          ${currentNote.workedExample ? `<h2>4. Worked Example</h2><p><strong>Q:</strong> ${formatMathString(currentNote.workedExample.problem)}</p><p>${(currentNote.workedExample.steps || []).map(st => formatMathString(st)).join('<br/>')}</p><p><strong>Ans:</strong> ${formatMathString(currentNote.workedExample.finalAnswer)}</p>` : ''}
        </body>
      </html>
    `);
    win.document.close();
    win.focus();
    setTimeout(() => win.print(), 350);
  };

  // Helper to parse detailed notes markdown + LaTeX into clean structured or Handwritten Notebook sections
  const renderFormattedNotes = (text) => {
    if (!text) return null;
    const parts = text.split(/(###\s+[^\n]+)/g);
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: isHandwritten ? '14px' : '18px' }}>
        {parts.map((part, idx) => {
          if (part.startsWith('###')) {
            const heading = formatMathString(part.replace(/^###\s+/, ''));
            return (
              <h4
                key={idx}
                className={isHandwritten ? 'handwritten_heading' : ''}
                style={{
                  fontSize: isHandwritten ? '21px' : '17px',
                  color: isHandwritten ? '#991b1b' : 'var(--primary-dark)',
                  fontWeight: '700',
                  margin: isHandwritten ? '14px 0 4px' : '18px 0 6px',
                  paddingBottom: '6px',
                  borderBottom: '2px solid #e2e8f0',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  flexWrap: 'wrap'
                }}
              >
                {isHandwritten ? (
                  <FaPenFancy style={{ color: '#b91c1c', fontSize: '15px', flexShrink: 0 }} />
                ) : (
                  <FaBookOpen style={{ color: 'var(--secondary-blue)', fontSize: '15px', flexShrink: 0 }} />
                )}
                <span>{heading}</span>
              </h4>
            );
          } else if (part.trim()) {
            const lines = part.trim().split('\n');
            return (
              <div
                key={idx}
                className={isHandwritten ? 'handwritten_body' : ''}
                style={
                  isHandwritten
                    ? { wordBreak: 'break-word', display: 'flex', flexDirection: 'column', gap: '4px' }
                    : {
                        fontSize: '14.5px',
                        color: '#334155',
                        lineHeight: '1.75',
                        wordBreak: 'break-word',
                        backgroundColor: '#f8fafc',
                        padding: '16px 20px',
                        borderRadius: '6px',
                        border: '1px solid #f1f5f9',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '6px'
                      }
                }
              >
                {lines.map((line, lIdx) => {
                  const trimmed = line.trim();
                  if (!trimmed) return <div key={lIdx} style={{ height: '6px' }} />;
                  if (trimmed.startsWith('- ')) {
                    return (
                      <div key={lIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', paddingLeft: '6px' }}>
                        <span style={{ color: isHandwritten ? '#b91c1c' : '#2563eb', fontWeight: '800' }}>•</span>
                        <span style={{ flex: 1 }}>{renderRichInline(trimmed.slice(2))}</span>
                      </div>
                    );
                  }
                  return <div key={lIdx}>{renderRichInline(trimmed)}</div>;
                })}
              </div>
            );
          }
          return null;
        })}
      </div>
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', minWidth: 0 }}>
      
      {/* Top Academic Header & View Mode Switcher */}
      <div
        className="notes_header_card"
        style={{
          backgroundColor: '#ffffff',
          borderRadius: '6px',
          padding: '24px 30px',
          boxShadow: 'var(--shadow-sm)',
          borderTop: '4px solid #211d70',
          borderLeft: '5px solid #fcb900',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '20px'
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px', flexWrap: 'wrap' }}>
            <span style={{ backgroundColor: '#f4f6fb', border: '1px solid #d8dbe4', color: '#211d70', padding: '3px 10px', borderRadius: '4px', fontSize: '11.5px', fontWeight: '700', textTransform: 'uppercase' }}>
              BITS Pilani WILP M.Tech AI/ML
            </span>
            <span style={{ backgroundColor: '#fef2f2', color: '#e31e24', padding: '3px 10px', borderRadius: '4px', fontSize: '11.5px', fontWeight: '700' }}>
              First Semester 2026-27
            </span>
          </div>
          <h2 style={{ fontSize: '24px', color: '#13162f', fontWeight: '700', margin: '4px 0 6px' }}>
            Comprehensive Day-by-Day Course Notes &amp; Study Portal
          </h2>
          <p style={{ fontSize: '13.5px', color: 'var(--text-gray)', margin: 0 }}>
            Official textbook-grade lecture archives covering <strong>17 August 2026 to 04 December 2026 ({dailyNotes.length} Total Sessions)</strong> with complete mathematical derivations, worked numerical examples, and high-yield exam model answers.
          </p>
        </div>

        {/* View Switcher Pills */}
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            onClick={() => setViewMode('reader')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 18px',
              borderRadius: '4px',
              border: viewMode === 'reader' ? '2px solid #211d70' : '1px solid #d8dbe4',
              borderBottom: viewMode === 'reader' ? '3px solid #fcb900' : '1px solid #d8dbe4',
              backgroundColor: viewMode === 'reader' ? '#211d70' : '#ffffff',
              color: viewMode === 'reader' ? '#ffffff' : '#333333',
              fontWeight: '700',
              fontSize: '13px',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            <FaBookOpen /> Handwritten Notes ({dailyNotes.length} Days)
          </button>

          <button
            onClick={() => setViewMode('pyq_qa')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 18px',
              borderRadius: '4px',
              border: viewMode === 'pyq_qa' ? '2px solid #211d70' : '1px solid #d8dbe4',
              borderBottom: viewMode === 'pyq_qa' ? '3px solid #fcb900' : '1px solid #d8dbe4',
              backgroundColor: viewMode === 'pyq_qa' ? '#211d70' : '#ffffff',
              color: viewMode === 'pyq_qa' ? '#ffffff' : '#333333',
              fontWeight: '700',
              fontSize: '13px',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            <FaPenFancy /> Past Years Solved Q&amp;A (2018–2025)
          </button>

          <button
            onClick={() => setIsHandwritten((h) => !h)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 16px',
              borderRadius: '4px',
              border: isHandwritten ? '2px solid #211d70' : '1px solid #d8dbe4',
              backgroundColor: isHandwritten ? '#f4f6fb' : '#ffffff',
              color: isHandwritten ? '#211d70' : '#333333',
              fontWeight: '700',
              fontSize: '13px',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            <FaPenFancy /> {isHandwritten ? 'Handwritten Notebook: ON' : 'Enable Handwritten Copy'}
          </button>

          <button
            onClick={() => setViewMode('syllabus')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 18px',
              borderRadius: '4px',
              border: viewMode === 'syllabus' ? '2px solid #211d70' : '1px solid #d8dbe4',
              borderBottom: viewMode === 'syllabus' ? '3px solid #fcb900' : '1px solid #d8dbe4',
              backgroundColor: viewMode === 'syllabus' ? '#211d70' : '#ffffff',
              color: viewMode === 'syllabus' ? '#ffffff' : '#333333',
              fontWeight: '700',
              fontSize: '13px',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            <FaGraduationCap /> Official Syllabus &amp; Curriculum
          </button>

          <button
            onClick={() => setViewMode('cheatsheet')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 18px',
              borderRadius: '4px',
              border: viewMode === 'cheatsheet' ? '2px solid #211d70' : '1px solid #d8dbe4',
              borderBottom: viewMode === 'cheatsheet' ? '3px solid #fcb900' : '1px solid #d8dbe4',
              backgroundColor: viewMode === 'cheatsheet' ? '#211d70' : '#ffffff',
              color: viewMode === 'cheatsheet' ? '#ffffff' : '#333333',
              fontWeight: '700',
              fontSize: '13px',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            <FaBolt /> MST Quick Revision Cheat Sheet
          </button>

          {onOpenVideoLectures && (
            <button
              onClick={onOpenVideoLectures}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 18px',
                borderRadius: '4px',
                border: '1px solid #211d70',
                backgroundColor: '#ffffff',
                color: '#211d70',
                fontWeight: '700',
                fontSize: '13px',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              <FaVideo style={{ color: '#211d70' }} /> Topic Video Lectures ({videoStatistics.totalLectures}) →
            </button>
          )}
        </div>
      </div>

      {/* ===================== VIEW 1: INTERACTIVE LECTURE WORKSPACE ===================== */}
      {viewMode === 'reader' && (
        <div className="notes_workspace_grid">
          {/* Mobile Session Selector Accordion Button (Only visible below 960px) */}
          <button
            type="button"
            className="notes_mobile_selector_btn"
            onClick={() => setShowMobileSidebar((s) => !s)}
          >
            <span>
              📚 Session Index ({filteredNotes.length} Days) • Current: {currentNote.subjectCode} ({currentNote.date.split(' ').slice(0, 2).join(' ')})
            </span>
            {showMobileSidebar ? <FaChevronUp /> : <FaChevronDown />}
          </button>
          
          {/* LEFT SIDEBAR: Lecture Navigator & Timeline (Static on mobile so notes never scroll behind it) */}
          <div className={`notes_sidebar ${showMobileSidebar ? '' : 'mobile_collapsed'}`}>
            {/* Search Input */}
            <div style={{ position: 'relative' }}>
              <FaSearch style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', fontSize: '13px' }} />
              <input
                type="text"
                placeholder="Search by topic, formula, faculty..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 14px 10px 38px',
                  border: '1.5px solid #e2e8f0',
                  borderRadius: '6px',
                  fontSize: '13px',
                  color: '#1e293b',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8' }}
                >
                  <FaTimes />
                </button>
              )}
            </div>

            {/* Subject Filters */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              <button
                onClick={() => setSelectedSubject('ALL')}
                style={{
                  padding: '4px 10px',
                  borderRadius: '14px',
                  fontSize: '11px',
                  fontWeight: '700',
                  border: 'none',
                  backgroundColor: selectedSubject === 'ALL' ? 'var(--secondary-blue)' : '#f1f5f9',
                  color: selectedSubject === 'ALL' ? '#ffffff' : '#475569',
                  cursor: 'pointer'
                }}
              >
                All ({dailyNotes.length})
              </button>
              {courseSyllabus.map(c => {
                const isSel = selectedSubject === c.code;
                const count = dailyNotes.filter(n => n.subjectCode === c.code).length;
                return (
                  <button
                    key={c.code}
                    onClick={() => setSelectedSubject(c.code)}
                    style={{
                      padding: '4px 10px',
                      borderRadius: '14px',
                      fontSize: '11px',
                      fontWeight: '700',
                      border: 'none',
                      backgroundColor: isSel ? 'var(--secondary-blue)' : '#f1f5f9',
                      color: isSel ? '#ffffff' : '#475569',
                      cursor: 'pointer'
                    }}
                  >
                    {c.code.split(' ')[1]} ({count})
                  </button>
                );
              })}
            </div>

            {/* Week Selector */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase' }}>Week:</span>
              <select
                value={selectedWeek}
                onChange={(e) => setSelectedWeek(e.target.value)}
                style={{
                  flex: 1,
                  padding: '6px 10px',
                  borderRadius: '4px',
                  border: '1px solid #cbd5e1',
                  fontSize: '12px',
                  color: '#334155',
                  backgroundColor: '#ffffff',
                  outline: 'none'
                }}
              >
                <option value="ALL">All Weeks (1 to 16 • 17 Aug – 04 Dec)</option>
                <option value="1">Week 1 (17 Aug – 22 Aug)</option>
                <option value="2">Week 2 (24 Aug – 29 Aug)</option>
                <option value="3">Week 3 (31 Aug – 05 Sep)</option>
                <option value="4">Week 4 (07 Sep – 12 Sep)</option>
                <option value="5">Week 5 (14 Sep – 19 Sep)</option>
                <option value="6">Week 6 (21 Sep – 26 Sep)</option>
                <option value="7">Week 7 (28 Sep – 03 Oct • Pre-MST)</option>
                <option value="8">Week 8 (05 Oct – 10 Oct • MST-1 Results)</option>
                <option value="9">Week 9 (12 Oct – 17 Oct)</option>
                <option value="10">Week 10 (19 Oct – 24 Oct)</option>
                <option value="11">Week 11 (26 Oct – 31 Oct)</option>
                <option value="12">Week 12 (02 Nov – 07 Nov)</option>
                <option value="13">Week 13 (09 Nov – 14 Nov • MST-2 Declared)</option>
                <option value="14">Week 14 (16 Nov – 21 Nov • Offline MSTs)</option>
                <option value="15">Week 15 (23 Nov – 28 Nov • Class Tests /30)</option>
                <option value="16">Week 16 (30 Nov – 04 Dec • Today & Final Prep)</option>
              </select>
            </div>

            <button
              onClick={() => {
                setSelectedSubject('ALL');
                setSelectedWeek('ALL');
                setSearchQuery('');
                selectNoteAndScroll(dailyNotes[dailyNotes.length - 1].id);
              }}
              style={{
                width: '100%',
                padding: '7px 10px',
                borderRadius: '6px',
                border: '1px solid #bfdbfe',
                backgroundColor: '#eff6ff',
                color: '#1d4ed8',
                fontSize: '11.5px',
                fontWeight: '800',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px'
              }}
            >
              <FaCalendarAlt /> Jump to Latest Session (04 Dec 2026)
            </button>

            {/* Timeline Session List */}
            <div className="notes_sidebar_list">
              {filteredNotes.map((note) => {
                const isActive = note.id === currentNote.id;
                const subjColor = getSubjectColor(note.subjectCode);
                const isBookmarked = bookmarkedIds.includes(note.id);

                return (
                  <div
                    key={note.id}
                    onClick={() => selectNoteAndScroll(note.id)}
                    style={{
                      padding: '12px 14px',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      border: isActive ? `2px solid ${subjColor.badge}` : '1px solid #e2e8f0',
                      backgroundColor: isActive ? '#eff6ff' : '#ffffff',
                      borderLeft: `4px solid ${subjColor.badge}`,
                      transition: 'all 0.15s ease',
                      position: 'relative'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span style={{ fontSize: '11px', fontWeight: '800', color: subjColor.text }}>
                          {note.subjectCode}
                        </span>
                        <span style={{ fontSize: '10.5px', color: '#64748b' }}>
                          • Wk {note.week}
                        </span>
                      </div>
                      <span style={{ fontSize: '11px', fontWeight: '600', color: '#475569' }}>
                        {note.date.split(' ').slice(0, 2).join(' ')}
                      </span>
                    </div>

                    <h5 style={{
                      fontSize: '12.5px',
                      color: isActive ? '#0f172a' : '#334155',
                      fontWeight: isActive ? '700' : '600',
                      margin: '2px 0 4px',
                      lineHeight: '1.4'
                    }}>
                      {note.title.split(': ')[1] || note.title}
                    </h5>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '10.5px', color: '#64748b' }}>
                      <span>{note.day} • {note.sessionType.split(' ')[0]}</span>
                      {isBookmarked && <FaBookmark style={{ color: '#eab308' }} />}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT CANVAS: Handwritten Notebook / Textbook Lecture Document */}
          <div
            ref={readerTopRef}
            className={`notes_reader_card ${isHandwritten ? 'handwritten_paper' : ''}`}
          >
            {isHandwritten && (
              <div className="handwritten_binder_holes" aria-hidden="true">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((h) => (
                  <span key={h} className="handwritten_hole" />
                ))}
              </div>
            )}
            
            {/* Top Toolbar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: isHandwritten ? '2px dashed rgba(30, 58, 138, 0.25)' : '1px solid #e2e8f0', paddingBottom: '14px', flexWrap: 'wrap', gap: '12px' }}>
              <div style={{ fontSize: '12px', color: isHandwritten ? '#991b1b' : '#64748b', fontWeight: isHandwritten ? '700' : '400' }}>
                <span style={{ fontWeight: '700', color: isHandwritten ? '#1e3a8a' : 'var(--secondary-blue)' }}>
                  {isHandwritten ? '✍️ Rohan Handwritten Notebook' : 'BITS Pilani WILP'}
                </span> &gt; {currentNote.subjectCode} &gt; {currentNote.date}
              </div>

              <div className="notes_toolbar_actions" style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <button
                  disabled={currentIndex === 0}
                  onClick={() => selectNoteAndScroll(dailyNotes[currentIndex - 1].id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '6px 12px',
                    borderRadius: '4px',
                    border: '1px solid #cbd5e1',
                    backgroundColor: '#f8fafc',
                    color: currentIndex === 0 ? '#cbd5e1' : '#334155',
                    fontSize: '12px',
                    fontWeight: '600',
                    cursor: currentIndex === 0 ? 'not-allowed' : 'pointer'
                  }}
                >
                  <FaArrowLeft /> Prev Day
                </button>

                <button
                  disabled={currentIndex === dailyNotes.length - 1}
                  onClick={() => selectNoteAndScroll(dailyNotes[currentIndex + 1].id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '6px 12px',
                    borderRadius: '4px',
                    border: '1px solid #cbd5e1',
                    backgroundColor: '#f8fafc',
                    color: currentIndex === dailyNotes.length - 1 ? '#cbd5e1' : '#334155',
                    fontSize: '12px',
                    fontWeight: '600',
                    cursor: currentIndex === dailyNotes.length - 1 ? 'not-allowed' : 'pointer'
                  }}
                >
                  Next Day <FaArrowRight />
                </button>

                <button
                  onClick={() => copyLectureText(currentNote)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '6px 14px',
                    borderRadius: '4px',
                    border: '1px solid #cbd5e1',
                    backgroundColor: copiedNoteId === currentNote.id ? '#15803d' : '#f1f5f9',
                    color: copiedNoteId === currentNote.id ? '#ffffff' : '#334155',
                    fontSize: '12px',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  {copiedNoteId === currentNote.id ? <><FaCheck /> Notes Copied!</> : <><FaCopy /> Copy Notes</>}
                </button>

                <button
                  onClick={() => toggleBookmark(currentNote.id)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '4px',
                    border: '1px solid #cbd5e1',
                    backgroundColor: '#ffffff',
                    color: bookmarkedIds.includes(currentNote.id) ? '#eab308' : '#64748b',
                    fontSize: '13px',
                    cursor: 'pointer'
                  }}
                  title="Bookmark"
                >
                  {bookmarkedIds.includes(currentNote.id) ? <FaBookmark /> : <FaRegBookmark />}
                </button>

                <button
                  onClick={handlePrintCurrentNote}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '6px 14px',
                    borderRadius: '4px',
                    backgroundColor: 'var(--primary-dark)',
                    color: '#ffffff',
                    border: 'none',
                    fontSize: '12px',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  <FaPrint /> Print
                </button>

                {onOpenVideoLectures && (
                  <button
                    onClick={onOpenVideoLectures}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '6px 14px',
                      borderRadius: '4px',
                      backgroundColor: '#004b93',
                      color: '#ffffff',
                      border: 'none',
                      fontSize: '12px',
                      fontWeight: '700',
                      cursor: 'pointer'
                    }}
                  >
                    <FaVideo /> Watch Video Lecture
                  </button>
                )}
              </div>
            </div>

            {/* Lecture Hero Header */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px', flexWrap: 'wrap' }}>
                <span style={{ ...getSubjectColor(currentNote.subjectCode), padding: '4px 12px', borderRadius: '4px', fontSize: '12px', fontWeight: '800' }}>
                  {currentNote.subjectCode} • {currentNote.subjectName}
                </span>
                <span style={{ backgroundColor: '#eff6ff', color: '#1d4ed8', padding: '4px 10px', borderRadius: '4px', fontSize: '12px', fontWeight: '700' }}>
                  Week {currentNote.week}
                </span>
                <span style={{ backgroundColor: '#f1f5f9', color: '#334155', padding: '4px 10px', borderRadius: '4px', fontSize: '12px', fontWeight: '600' }}>
                  {currentNote.sessionType}
                </span>
                <span style={{ backgroundColor: '#fef2f2', color: '#b91c1c', padding: '4px 10px', borderRadius: '4px', fontSize: '11.5px', fontWeight: '700' }}>
                  MST High-Yield Topic
                </span>
              </div>

              <h1
                className={isHandwritten ? 'handwritten_font' : ''}
                style={{
                  fontSize: isHandwritten ? '31px' : '26px',
                  color: isHandwritten ? '#1e3a8a' : 'var(--primary-dark)',
                  fontWeight: '800',
                  margin: '8px 0 10px',
                  lineHeight: '1.25'
                }}
              >
                {currentNote.title}
              </h1>

              <div
                className={isHandwritten ? 'handwritten_font' : ''}
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '14px',
                  fontSize: isHandwritten ? '15.5px' : '13px',
                  color: isHandwritten ? '#1e3a8a' : '#475569',
                  backgroundColor: isHandwritten ? 'rgba(255,255,255,0.68)' : '#f8fafc',
                  padding: '12px 16px',
                  borderRadius: '6px',
                  border: isHandwritten ? '1.5px dashed rgba(30, 58, 138, 0.3)' : '1px solid #e2e8f0'
                }}
              >
                <span>📅 <strong>Date:</strong> {currentNote.date} ({currentNote.day})</span>
                <span>⏰ <strong>Timing:</strong> {currentNote.timing}</span>
                <span>👨‍🏫 <strong>Faculty:</strong> {currentNote.instructor}</span>
                <span>📖 <strong>Module:</strong> {currentNote.module}</span>
              </div>
            </div>

            {/* Quick Section Anchor Jumper (Smooth JS scroll without breaking hash) */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', padding: '10px 14px', backgroundColor: isHandwritten ? 'rgba(241, 245, 249, 0.85)' : '#f1f5f9', borderRadius: '6px' }}>
              <span style={{ fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', marginRight: '6px', alignSelf: 'center' }}>
                Jump to:
              </span>
              {[
                { id: 'section-overview', label: '1. Overview' },
                { id: 'section-theory', label: '2. Theory & Concepts' },
                { id: 'section-formulas', label: '3. Key Formulas' },
                { id: 'section-worked', label: '4. Worked Numerical' },
                { id: 'section-code', label: '5. Python Code' },
                { id: 'section-mst', label: '6. MST Exam Solution', red: true }
              ].map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => scrollToSection(sec.id)}
                  style={{
                    color: sec.red ? '#b91c1c' : '#1e293b',
                    fontSize: '11.5px',
                    fontWeight: sec.red ? '700' : '600',
                    backgroundColor: sec.red ? '#fef2f2' : '#ffffff',
                    padding: '4px 9px',
                    borderRadius: '4px',
                    border: sec.red ? '1px solid #fecaca' : '1px solid #cbd5e1',
                    cursor: 'pointer'
                  }}
                >
                  {sec.label}
                </button>
              ))}
            </div>

            {/* SECTION 1: Overview & Learning Goals */}
            <div id="section-overview">
              <h3 className={isHandwritten ? 'handwritten_heading' : ''} style={{ fontSize: isHandwritten ? '21px' : '17px', color: 'var(--primary-dark)', fontWeight: '700', borderBottom: '2px solid #e2e8f0', paddingBottom: '6px', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <FaCheckCircle style={{ color: '#16a34a' }} /> 1. Executive Summary & Learning Objectives
              </h3>
              <p
                className={isHandwritten ? 'handwritten_callout' : ''}
                style={{ fontSize: isHandwritten ? '16.5px' : '14.5px', color: '#334155', lineHeight: '1.7', backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', padding: '14px 18px', borderRadius: '6px', margin: '0 0 14px' }}
              >
                {currentNote.summary}
              </p>
              {currentNote.objectives && (
                <div
                  className={isHandwritten ? 'handwritten_font' : ''}
                  style={{
                    backgroundColor: isHandwritten ? 'rgba(255,255,255,0.65)' : '#ffffff',
                    border: isHandwritten ? '1px dashed rgba(30,58,138,0.28)' : '1px solid #e2e8f0',
                    borderRadius: '6px',
                    padding: '14px 18px'
                  }}
                >
                  <span style={{ fontSize: '12px', fontWeight: '700', color: isHandwritten ? '#991b1b' : '#475569', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>
                    ★ Key Learning Outcomes:
                  </span>
                  <ul style={{ margin: 0, paddingLeft: '20px', fontSize: isHandwritten ? '16px' : '13.5px', color: isHandwritten ? '#1e3a8a' : '#334155', lineHeight: '1.65', listStyleType: 'disc' }}>
                    {currentNote.objectives.map((obj, oIdx) => (
                      <li key={oIdx}>{obj}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* SECTION 2: Comprehensive Theoretical Notes & Proofs */}
            <div id="section-theory">
              <h3 className={isHandwritten ? 'handwritten_heading' : ''} style={{ fontSize: isHandwritten ? '21px' : '17px', color: 'var(--primary-dark)', fontWeight: '700', borderBottom: '2px solid #e2e8f0', paddingBottom: '6px', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <FaBookOpen style={{ color: 'var(--secondary-blue)' }} /> 2. Lecture Class Notes &amp; Derivations
              </h3>
              {renderFormattedNotes(currentNote.detailedNotes)}
            </div>

            {/* SECTION 3: Mathematical Formulations */}
            {currentNote.keyFormulas && currentNote.keyFormulas.length > 0 && (
              <div id="section-formulas">
                <h3 className={isHandwritten ? 'handwritten_heading' : ''} style={{ fontSize: isHandwritten ? '21px' : '17px', color: 'var(--primary-dark)', fontWeight: '700', borderBottom: '2px solid #e2e8f0', paddingBottom: '6px', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <FaLightbulb style={{ color: '#eab308' }} /> 3. Key Boxed Formulas (Must Memorize)
                </h3>
                <div className="notes_formula_grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '12px' }}>
                  {currentNote.keyFormulas.map((formula, fIdx) => (
                    <div
                      key={fIdx}
                      className={isHandwritten ? 'handwritten_formula_card' : ''}
                      style={{ backgroundColor: '#f8fafc', border: '1.5px solid #cbd5e1', borderRadius: '6px', padding: '14px 16px' }}
                    >
                      <span style={{ fontSize: '11px', color: isHandwritten ? '#991b1b' : '#64748b', fontWeight: '700', textTransform: 'uppercase', display: 'block', marginBottom: '6px' }}>
                        Formula #{fIdx + 1}:
                      </span>
                      <code
                        className={isHandwritten ? 'handwritten_font' : ''}
                        style={{
                          fontSize: isHandwritten ? '16.5px' : '13.5px',
                          color: isHandwritten ? '#1e3a8a' : '#0f172a',
                          fontFamily: isHandwritten ? "'Kalam', cursive" : 'monospace',
                          whiteSpace: 'pre-wrap',
                          wordBreak: 'break-word',
                          fontWeight: '700',
                          backgroundColor: isHandwritten ? 'rgba(253, 224, 71, 0.35)' : 'transparent',
                          padding: isHandwritten ? '2px 4px' : 0,
                          borderRadius: '3px'
                        }}
                      >
                        {formatMathString(formula)}
                      </code>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SECTION 4: Step-by-Step Worked Numerical Problem */}
            {currentNote.workedExample && (
              <div
                id="section-worked"
                className={isHandwritten ? 'handwritten_font' : ''}
                style={{
                  backgroundColor: isHandwritten ? 'rgba(255, 251, 235, 0.72)' : '#fffdf5',
                  border: isHandwritten ? '1.5px dashed #d97706' : '1.5px solid #fde68a',
                  borderRadius: '8px',
                  padding: '18px 20px'
                }}
              >
                <h3 className={isHandwritten ? 'handwritten_heading' : ''} style={{ fontSize: isHandwritten ? '21px' : '17px', color: '#92400e', fontWeight: '700', borderBottom: '2px solid #fde68a', paddingBottom: '8px', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <FaCalculator style={{ color: '#d97706' }} /> 4. Solved Numerical (Handwritten Workings)
                </h3>
                
                <h4 style={{ fontSize: isHandwritten ? '17.5px' : '15px', color: '#78350f', fontWeight: '700', margin: '0 0 10px' }}>
                  {currentNote.workedExample.title}
                </h4>

                <div style={{ backgroundColor: 'rgba(255,255,255,0.85)', border: '1px solid #fde68a', padding: '12px 16px', borderRadius: '6px', marginBottom: '12px', fontSize: isHandwritten ? '16px' : '13.5px', color: '#1f2937', fontWeight: '600', lineHeight: '1.55', wordBreak: 'break-word' }}>
                  <strong>Q:</strong> {formatMathString(currentNote.workedExample.problem)}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '14px' }}>
                  {currentNote.workedExample.steps.map((step, sIdx) => (
                    <div key={sIdx} style={{ backgroundColor: isHandwritten ? 'rgba(255,255,255,0.7)' : '#ffffff', border: '1px solid #f1f5f9', borderLeft: isHandwritten ? '3px solid #1e3a8a' : '1px solid #f1f5f9', padding: '10px 14px', borderRadius: '4px', fontSize: isHandwritten ? '15.5px' : '13px', color: isHandwritten ? '#1e3a8a' : '#334155', lineHeight: '1.55', wordBreak: 'break-word' }}>
                      {renderRichInline(step)}
                    </div>
                  ))}
                </div>

                <div style={{ backgroundColor: '#f0fdf4', border: '1.5px solid #86efac', padding: '12px 16px', borderRadius: '6px', fontSize: isHandwritten ? '16px' : '13.5px', color: '#15803d', fontWeight: '700', wordBreak: 'break-word' }}>
                  ✓ Final Ans: {formatMathString(currentNote.workedExample.finalAnswer)}
                </div>
              </div>
            )}

            {/* SECTION 5: Practical Computational Implementation */}
            {currentNote.codeSnippet && (
              <div id="section-code" style={{ minWidth: 0, maxWidth: '100%' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #e2e8f0', paddingBottom: '6px', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
                  <h3 style={{ fontSize: '17px', color: 'var(--primary-dark)', fontWeight: '700', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <FaCode style={{ color: '#059669' }} /> 5. Practical Python / Computational Implementation
                  </h3>
                  <button
                    onClick={() => copyCode(currentNote.id, currentNote.codeSnippet)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '5px 12px',
                      backgroundColor: copiedCodeId === currentNote.id ? '#15803d' : '#f1f5f9',
                      color: copiedCodeId === currentNote.id ? '#ffffff' : '#334155',
                      border: 'none',
                      borderRadius: '4px',
                      fontSize: '12px',
                      fontWeight: '600',
                      cursor: 'pointer'
                    }}
                  >
                    {copiedCodeId === currentNote.id ? <><FaCheck /> Copied!</> : <><FaCopy /> Copy Python Script</>}
                  </button>
                </div>

                <pre style={{
                  backgroundColor: '#0f172a',
                  color: '#f8fafc',
                  padding: '14px 16px',
                  borderRadius: '6px',
                  fontSize: '12.5px',
                  lineHeight: '1.55',
                  overflowX: 'auto',
                  maxWidth: '100%',
                  fontFamily: "'JetBrains Mono', Consolas, Monaco, monospace",
                  boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.5)'
                }}>
                  <code>{currentNote.codeSnippet}</code>
                </pre>
              </div>
            )}

            {/* SECTION 6: High-Yield MST Exam Question & Model Solution */}
            {currentNote.mstReviewQuestion && (
              <div
                id="section-mst"
                className={isHandwritten ? 'handwritten_font' : ''}
                style={{
                  backgroundColor: isHandwritten ? 'rgba(254, 242, 242, 0.72)' : '#fef2f2',
                  border: isHandwritten ? '1.5px dashed #b91c1c' : '1.5px solid #fecaca',
                  borderRadius: '8px',
                  padding: '18px 18px',
                  minWidth: 0,
                  maxWidth: '100%'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #fecaca', paddingBottom: '8px', marginBottom: '14px', flexWrap: 'wrap', gap: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ backgroundColor: '#b91c1c', color: '#ffffff', padding: '3px 10px', borderRadius: '12px', fontSize: '11px', fontWeight: '800' }}>
                      MST High-Yield Question
                    </span>
                    <h3 className={isHandwritten ? 'handwritten_heading' : ''} style={{ fontSize: isHandwritten ? '21px' : '17px', color: '#991b1b', fontWeight: '800', margin: 0 }}>
                      6. Official Examination Review Problem &amp; Scoring Rubric
                    </h3>
                  </div>

                  <button
                    onClick={() => setShowMstSolution(!showMstSolution)}
                    style={{
                      padding: '5px 12px',
                      backgroundColor: '#ffffff',
                      color: '#b91c1c',
                      border: '1px solid #fecaca',
                      borderRadius: '4px',
                      fontSize: '12px',
                      fontWeight: '700',
                      cursor: 'pointer'
                    }}
                  >
                    {showMstSolution ? 'Hide Model Solution' : 'Show Official Model Answer'}
                  </button>
                </div>

                <div style={{ backgroundColor: 'rgba(255,255,255,0.88)', border: '1px solid #fecaca', padding: '14px 16px', borderRadius: '6px', marginBottom: '14px', fontSize: isHandwritten ? '16.5px' : '14px', color: '#7f1d1d', fontWeight: '700', lineHeight: '1.55', wordBreak: 'break-word' }}>
                  <strong>Exam Question [{currentNote.mstSolution?.marks || '10 Marks'}]:</strong> {formatMathString(currentNote.mstReviewQuestion)}
                </div>

                {showMstSolution && currentNote.mstSolution && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div style={{ backgroundColor: 'rgba(255,255,255,0.88)', border: isHandwritten ? '1.5px dashed rgba(30,58,138,0.35)' : '1px solid #e2e8f0', padding: '14px 16px', borderRadius: '6px' }}>
                      <span style={{ fontSize: '11px', fontWeight: '800', color: '#15803d', textTransform: 'uppercase', display: 'block', marginBottom: '6px' }}>
                        ✓ Official BITS Model Answer:
                      </span>
                      <p style={{ fontSize: isHandwritten ? '16px' : '13.5px', color: isHandwritten ? '#1e3a8a' : '#1e293b', lineHeight: '1.7', margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                        {formatMathString(currentNote.mstSolution.modelAnswer)}
                      </p>
                    </div>

                    {currentNote.mstSolution.rubric && (
                      <div style={{ backgroundColor: 'rgba(248,250,252,0.88)', border: '1px solid #cbd5e1', padding: '12px 18px', borderRadius: '6px' }}>
                        <span style={{ fontSize: '11px', fontWeight: '700', color: '#475569', textTransform: 'uppercase', display: 'block', marginBottom: '6px' }}>
                          Examination Marking Rubric:
                        </span>
                        <ul style={{ margin: 0, paddingLeft: '20px', fontSize: isHandwritten ? '15px' : '12.5px', color: isHandwritten ? '#1e3a8a' : '#475569', lineHeight: '1.5' }}>
                          {currentNote.mstSolution.rubric.map((r, rIdx) => (
                            <li key={rIdx}>{r}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* SECTION 6B: Handwritten Past-Year University Questions (2018–2025) for This Subject */}
            {(() => {
              const subjectPastQa = handwrittenPastYearsQa.filter(
                (q) => q.subjectCode === currentNote.subjectCode
              );
              if (subjectPastQa.length === 0) return null;
              return (
                <div
                  className={isHandwritten ? 'handwritten_font' : ''}
                  style={{
                    backgroundColor: isHandwritten ? 'rgba(255, 255, 255, 0.72)' : '#f8fafc',
                    border: isHandwritten ? '1.5px dashed #1e3a8a' : '1px solid #cbd5e1',
                    borderRadius: '8px',
                    padding: '18px 20px'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', borderBottom: '2px solid rgba(30, 58, 138, 0.25)', paddingBottom: '8px', marginBottom: '14px' }}>
                    <h3 className={isHandwritten ? 'handwritten_heading' : ''} style={{ fontSize: isHandwritten ? '21px' : '17px', color: '#1e3a8a', fontWeight: '800', margin: 0 }}>
                      6B. Multi-Year Past Exam Q&amp;A (2018–2025) — {currentNote.subjectCode}
                    </h3>
                    <button
                      type="button"
                      onClick={() => {
                        setQaSubjectFilter(currentNote.subjectCode);
                        setViewMode('pyq_qa');
                      }}
                      style={{ backgroundColor: '#211d70', color: '#ffffff', border: 'none', padding: '5px 12px', borderRadius: '4px', fontSize: '11.5px', fontWeight: '700', cursor: 'pointer' }}
                    >
                      Open Full 2018–2025 Q&amp;A Notebook →
                    </button>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    {subjectPastQa.map((qa) => (
                      <div key={qa.id} style={{ backgroundColor: 'rgba(255,255,255,0.85)', border: '1px dashed rgba(30,58,138,0.35)', borderRadius: '6px', padding: '14px 16px' }}>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '6px' }}>
                          <span style={{ backgroundColor: '#211d70', color: '#fcb900', padding: '2px 9px', borderRadius: '4px', fontSize: '11px', fontWeight: '800' }}>
                            Year {qa.year} • {qa.marks}M
                          </span>
                          <span style={{ backgroundColor: '#fef3c7', color: '#92400e', padding: '2px 9px', borderRadius: '4px', fontSize: '11px', fontWeight: '700' }}>
                            {qa.frequencyTag}
                          </span>
                        </div>
                        <div style={{ fontSize: isHandwritten ? '16px' : '13.5px', color: '#991b1b', fontWeight: '700', marginBottom: '8px' }}>
                          Q: {qa.question}
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', marginBottom: '8px' }}>
                          {qa.handwrittenSteps.map((st, idx) => (
                            <div key={idx} style={{ fontSize: isHandwritten ? '15.5px' : '13px', color: '#1e3a8a', borderLeft: '2.5px solid #1e3a8a', paddingLeft: '10px', lineHeight: '1.55' }}>
                              {st}
                            </div>
                          ))}
                        </div>
                        <div style={{ fontSize: isHandwritten ? '15.5px' : '13px', color: '#15803d', fontWeight: '700', backgroundColor: '#f0fdf4', border: '1px solid #86efac', padding: '8px 12px', borderRadius: '4px' }}>
                          ✓ Ans: {qa.finalAnswer}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })()}

            {/* SECTION 7: Reference Textbooks */}
            {currentNote.readings && (
              <div className={isHandwritten ? 'handwritten_font' : ''} style={{ backgroundColor: 'rgba(255,255,255,0.75)', border: isHandwritten ? '1px dashed rgba(30,58,138,0.3)' : '1px solid #e2e8f0', borderRadius: '6px', padding: '16px 20px' }}>
                <span style={{ fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>
                  Prescribed Textbook Reference &amp; Recommended Reading:
                </span>
                <p style={{ fontSize: isHandwritten ? '15.5px' : '13.5px', color: isHandwritten ? '#1e3a8a' : '#334155', margin: 0, fontWeight: '600' }}>
                  {currentNote.readings}
                </p>
              </div>
            )}

            {/* Bottom Next/Prev Pagination Card */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '2px solid #e2e8f0', paddingTop: '20px', flexWrap: 'wrap', gap: '15px' }}>
              {currentIndex > 0 ? (
                <div 
                  onClick={() => selectNoteAndScroll(dailyNotes[currentIndex - 1].id)}
                  style={{ cursor: 'pointer', maxWidth: '300px' }}
                >
                  <span style={{ fontSize: '11px', color: '#64748b', display: 'block' }}>← Previous Session</span>
                  <strong style={{ fontSize: '13.5px', color: 'var(--secondary-blue)' }}>{dailyNotes[currentIndex - 1].title}</strong>
                </div>
              ) : <div />}

              {currentIndex < dailyNotes.length - 1 && (
                <div 
                  onClick={() => selectNoteAndScroll(dailyNotes[currentIndex + 1].id)}
                  style={{ cursor: 'pointer', textAlign: 'right', maxWidth: '300px' }}
                >
                  <span style={{ fontSize: '11px', color: '#64748b', display: 'block' }}>Next Session →</span>
                  <strong style={{ fontSize: '13.5px', color: 'var(--secondary-blue)' }}>{dailyNotes[currentIndex + 1].title}</strong>
                </div>
              )}
            </div>

          </div>

        </div>
      )}

      {/* ===================== VIEW 1B: MULTI-YEAR HANDWRITTEN SOLVED Q&A ARCHIVE (2018–2025) ===================== */}
      {viewMode === 'pyq_qa' && (
        <div
          className={`notes_reader_card ${isHandwritten ? 'handwritten_paper handwritten_font' : ''}`}
          style={{
            backgroundColor: isHandwritten ? undefined : '#ffffff',
            borderRadius: '8px',
            boxShadow: 'var(--shadow-sm)',
            padding: isHandwritten ? undefined : '30px',
            display: 'flex',
            flexDirection: 'column',
            gap: '22px'
          }}
        >
          {isHandwritten && (
            <div className="handwritten_binder_holes" aria-hidden="true">
              {Array.from({ length: 12 }).map((_, i) => (
                <span key={i} className="handwritten_hole" />
              ))}
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', borderBottom: '2px dashed rgba(30,58,138,0.28)', paddingBottom: '14px' }}>
            <div>
              <span style={{ backgroundColor: '#211d70', color: '#fcb900', padding: '3px 10px', borderRadius: '4px', fontSize: '11.5px', fontWeight: '800', textTransform: 'uppercase' }}>
                Handwritten Multi-Year Solved Archive • 2018–2025 (8 Years)
              </span>
              <h3 className={isHandwritten ? 'handwritten_heading' : ''} style={{ fontSize: isHandwritten ? '26px' : '21px', color: '#1e3a8a', fontWeight: '800', margin: '8px 0 4px' }}>
                BITS Pilani Past-Years Solved Question &amp; Answer Notebook
              </h3>
              <p style={{ fontSize: isHandwritten ? '16px' : '13.5px', color: isHandwritten ? '#1e3a8a' : '#475569', margin: 0 }}>
                Complete step-by-step handwritten derivations across 2018, 2019, 2020, 2021, 2022, 2023, 2024 &amp; 2025 papers for all 4 core subjects.
              </p>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              style={{ padding: '8px 16px', backgroundColor: '#211d70', color: '#ffffff', border: 'none', borderRadius: '4px', fontWeight: '700', fontSize: '12.5px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              <FaPrint /> Print Handwritten Q&amp;A
            </button>
          </div>

          {/* Year & Subject Filters */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', backgroundColor: 'rgba(255,255,255,0.72)', padding: '12px 14px', borderRadius: '6px', border: '1px dashed rgba(30,58,138,0.28)' }}>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }}>
              <strong style={{ fontSize: '12px', color: '#991b1b', marginRight: '4px' }}>Exam Year:</strong>
              {pastYearsList.map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setQaYearFilter(yr)}
                  style={{
                    padding: '4px 10px',
                    borderRadius: '4px',
                    border: qaYearFilter === yr ? '1.5px solid #211d70' : '1px solid #cbd5e1',
                    backgroundColor: qaYearFilter === yr ? '#211d70' : '#ffffff',
                    color: qaYearFilter === yr ? '#ffffff' : '#333333',
                    fontSize: '12px',
                    fontWeight: '700',
                    cursor: 'pointer'
                  }}
                >
                  {yr === 'ALL' ? 'All Years (2018–2025)' : yr}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }}>
              <strong style={{ fontSize: '12px', color: '#991b1b', marginRight: '4px' }}>Subject:</strong>
              {['ALL', 'BITS F112', 'BITS F111', 'BITS F113', 'BITS F114'].map((subj) => (
                <button
                  key={subj}
                  type="button"
                  onClick={() => setQaSubjectFilter(subj)}
                  style={{
                    padding: '4px 10px',
                    borderRadius: '4px',
                    border: qaSubjectFilter === subj ? '1.5px solid #211d70' : '1px solid #cbd5e1',
                    backgroundColor: qaSubjectFilter === subj ? '#211d70' : '#ffffff',
                    color: qaSubjectFilter === subj ? '#ffffff' : '#333333',
                    fontSize: '12px',
                    fontWeight: '700',
                    cursor: 'pointer'
                  }}
                >
                  {subj === 'ALL' ? 'All 4 Subjects' : subj}
                </button>
              ))}
            </div>
          </div>

          {/* Solved Q&A Cards on Handwritten Ruled Paper */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            {handwrittenPastYearsQa
              .filter((q) => (qaYearFilter === 'ALL' || q.year === qaYearFilter) && (qaSubjectFilter === 'ALL' || q.subjectCode === qaSubjectFilter))
              .map((qa, idx) => (
                <div
                  key={qa.id}
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.78)',
                    border: '1.5px dashed rgba(30, 58, 138, 0.35)',
                    borderRadius: '8px',
                    padding: '18px 20px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                      <span style={{ backgroundColor: '#211d70', color: '#fcb900', padding: '3px 10px', borderRadius: '4px', fontSize: '11.5px', fontWeight: '800' }}>
                        #{idx + 1} • Year {qa.year} ({qa.semester})
                      </span>
                      <span style={{ backgroundColor: '#f4f6fb', color: '#211d70', border: '1px solid #d8dbe4', padding: '3px 10px', borderRadius: '4px', fontSize: '11.5px', fontWeight: '700' }}>
                        {qa.subjectCode} • {qa.topic}
                      </span>
                      <span style={{ backgroundColor: '#fef3c7', color: '#92400e', padding: '3px 9px', borderRadius: '4px', fontSize: '11px', fontWeight: '700' }}>
                        {qa.frequencyTag}
                      </span>
                    </div>
                    <span style={{ fontSize: '12px', fontWeight: '800', color: '#991b1b' }}>
                      [{qa.marks} Marks]
                    </span>
                  </div>

                  <div style={{ fontSize: isHandwritten ? '16.5px' : '14px', color: '#991b1b', fontWeight: '700', lineHeight: '1.55', backgroundColor: 'rgba(254, 242, 242, 0.65)', padding: '10px 14px', borderRadius: '6px', borderLeft: '3.5px solid #991b1b' }}>
                    Q: {qa.question}
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {qa.handwrittenSteps.map((st, sIdx) => (
                      <div key={sIdx} style={{ fontSize: isHandwritten ? '16px' : '13.5px', color: '#1e3a8a', borderLeft: '3px solid #1e3a8a', padding: '6px 12px', backgroundColor: 'rgba(255,255,255,0.75)', borderRadius: '4px', lineHeight: '1.55' }}>
                        {st}
                      </div>
                    ))}
                  </div>

                  <div style={{ backgroundColor: '#f0fdf4', border: '1.5px solid #86efac', padding: '10px 14px', borderRadius: '6px', fontSize: isHandwritten ? '16px' : '13.5px', color: '#15803d', fontWeight: '700' }}>
                    ✓ Final Answer: {qa.finalAnswer}
                  </div>

                  <div style={{ fontSize: isHandwritten ? '14.5px' : '12px', color: '#78350f', backgroundColor: 'rgba(253, 224, 71, 0.25)', padding: '7px 12px', borderRadius: '4px', borderLeft: '3px solid #fcb900' }}>
                    <strong>Exam Trick:</strong> {qa.keyTrick}
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* ===================== VIEW 2: OFFICIAL COURSE SYLLABUS (HANDWRITTEN NOTEBOOK) ===================== */}
      {viewMode === 'syllabus' && (
        <div
          className={`notes_reader_card ${isHandwritten ? 'handwritten_paper handwritten_font' : ''}`}
          style={{
            backgroundColor: isHandwritten ? undefined : '#ffffff',
            borderRadius: '8px',
            boxShadow: 'var(--shadow-sm)',
            padding: isHandwritten ? undefined : '30px',
            display: 'flex',
            flexDirection: 'column',
            gap: '25px'
          }}
        >
          {isHandwritten && (
            <div className="handwritten_binder_holes" aria-hidden="true">
              {Array.from({ length: 10 }).map((_, i) => (
                <span key={i} className="handwritten_hole" />
              ))}
            </div>
          )}
          <div>
            <span style={{ backgroundColor: '#eff6ff', color: 'var(--secondary-blue)', padding: '4px 12px', borderRadius: '12px', fontSize: '12px', fontWeight: '800' }}>
              Academic Year 2026-27 • First Semester
            </span>
            <h3 style={{ fontSize: '22px', color: 'var(--primary-dark)', fontWeight: '800', margin: '8px 0 6px' }}>
              Official BITS Pilani M.Tech AI/ML Course Curriculum & Grading Structure
            </h3>
            <p style={{ fontSize: '14px', color: 'var(--text-gray)', margin: 0 }}>
              Complete course structure, credits, faculty directory, module outlines, and reference books across all 4 core subjects.
            </p>
          </div>

          {/* Course Tabs */}
          <div style={{ display: 'flex', borderBottom: '2px solid #e2e8f0', gap: '8px', overflowX: 'auto' }}>
            {courseSyllabus.map(course => (
              <button
                key={course.code}
                onClick={() => setSelectedSyllabusCourse(course.code)}
                style={{
                  padding: '12px 20px',
                  border: 'none',
                  borderBottom: selectedSyllabusCourse === course.code ? '3px solid var(--secondary-blue)' : '3px solid transparent',
                  backgroundColor: 'transparent',
                  color: selectedSyllabusCourse === course.code ? 'var(--secondary-blue)' : '#64748b',
                  fontWeight: '700',
                  fontSize: '13.5px',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap'
                }}
              >
                {course.code}: {course.title}
              </button>
            ))}
          </div>

          {/* Course Content */}
          {(() => {
            const course = courseSyllabus.find(c => c.code === selectedSyllabusCourse) || courseSyllabus[0];
            return (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '15px', backgroundColor: '#f8fafc', padding: '20px 24px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                  <div>
                    <h4 style={{ fontSize: '20px', color: 'var(--primary-dark)', fontWeight: '800', margin: '0 0 6px' }}>
                      {course.code}: {course.title}
                    </h4>
                    <p style={{ fontSize: '13.5px', color: '#475569', margin: '0 0 10px', maxWidth: '800px', lineHeight: '1.5' }}>
                      {course.description}
                    </p>
                    <div style={{ display: 'flex', gap: '20px', fontSize: '13px', color: '#334155' }}>
                      <span>👨‍🏫 <strong>Instructor-in-Charge:</strong> {course.faculty}</span>
                      <span>🎓 <strong>Course Units:</strong> {course.credits} Credits</span>
                      <span>📅 <strong>Class Schedule:</strong> 6:00 PM – 9:00 PM</span>
                    </div>
                  </div>

                  <div style={{ backgroundColor: '#ffffff', padding: '12px 18px', borderRadius: '6px', border: '1.5px solid #cbd5e1', textAlign: 'center' }}>
                    <span style={{ fontSize: '11px', color: '#64748b', fontWeight: '700', textTransform: 'uppercase' }}>Weightage</span>
                    <div style={{ fontSize: '13px', fontWeight: '700', color: '#1e293b', marginTop: '4px' }}>
                      MST: <strong>30%</strong> | Assgn: <strong>30%</strong> | Final: <strong>40%</strong>
                    </div>
                  </div>
                </div>

                {/* Modules Grid */}
                <h4 style={{ fontSize: '17px', color: 'var(--primary-dark)', fontWeight: '700', margin: 0 }}>
                  Detailed Course Modules (MST Coverage: Modules 1 to 4)
                </h4>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '18px' }}>
                  {course.modules.map(mod => (
                    <div key={mod.moduleNumber} style={{ border: '1px solid #e2e8f0', borderRadius: '8px', padding: '20px', backgroundColor: '#ffffff', borderTop: '4px solid var(--secondary-blue)' }}>
                      <span style={{ fontSize: '11px', fontWeight: '800', color: 'var(--secondary-blue)', textTransform: 'uppercase' }}>
                        Module {mod.moduleNumber}
                      </span>
                      <h5 style={{ fontSize: '16px', color: 'var(--primary-dark)', fontWeight: '700', margin: '4px 0 10px' }}>
                        {mod.title}
                      </h5>
                      <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '13px', color: '#334155', lineHeight: '1.6' }}>
                        {mod.topics.map((t, tIdx) => (
                          <li key={tIdx}>{t}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Prescribed Books */}
                <div style={{ backgroundColor: '#f8fafc', padding: '20px 24px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                  <h4 style={{ fontSize: '16px', color: 'var(--primary-dark)', fontWeight: '700', margin: '0 0 10px' }}>
                    Prescribed Textbooks and Reference Literature
                  </h4>
                  <ol style={{ margin: 0, paddingLeft: '22px', fontSize: '13.5px', color: '#334155', lineHeight: '1.7' }}>
                    {course.referenceBooks.map((book, bIdx) => (
                      <li key={bIdx}><strong>{book}</strong></li>
                    ))}
                  </ol>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* ===================== VIEW 3: MST QUICK REVISION CHEAT SHEET (HANDWRITTEN NOTEBOOK) ===================== */}
      {viewMode === 'cheatsheet' && (
        <div
          className={`notes_reader_card ${isHandwritten ? 'handwritten_paper handwritten_font' : ''}`}
          style={{
            backgroundColor: isHandwritten ? undefined : '#ffffff',
            borderRadius: '8px',
            boxShadow: 'var(--shadow-sm)',
            padding: isHandwritten ? undefined : '30px',
            display: 'flex',
            flexDirection: 'column',
            gap: '25px'
          }}
        >
          {isHandwritten && (
            <div className="handwritten_binder_holes" aria-hidden="true">
              {Array.from({ length: 10 }).map((_, i) => (
                <span key={i} className="handwritten_hole" />
              ))}
            </div>
          )}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px', borderBottom: '2px solid #e2e8f0', paddingBottom: '14px' }}>
            <div>
              <span style={{ backgroundColor: '#fef2f2', color: '#b91c1c', padding: '3px 10px', borderRadius: '12px', fontSize: '11px', fontWeight: '800' }}>
                Pre-Exam Rapid Revision
              </span>
              <h3 style={{ fontSize: '22px', color: 'var(--primary-dark)', fontWeight: '800', margin: '6px 0 4px' }}>
                Mid-Semester Test (MST) High-Yield Formula Cheat Sheet
              </h3>
              <p style={{ fontSize: '13.5px', color: 'var(--text-gray)', margin: 0 }}>
                Essential formulas, theorems, and convergence rates across all 4 subjects for tomorrow's examinations.
              </p>
            </div>
            <button
              onClick={() => window.print()}
              style={{ padding: '8px 16px', backgroundColor: '#b91c1c', color: '#ffffff', border: 'none', borderRadius: '4px', fontWeight: '700', fontSize: '13px', cursor: 'pointer' }}
            >
              <FaPrint /> Print Cheat Sheet
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            
            {/* Card 1: Math Foundations */}
            <div style={{ border: '1.5px solid #bfdbfe', borderRadius: '8px', padding: '20px', backgroundColor: '#f8fafc', borderTop: '4px solid #2563eb' }}>
              <span style={{ backgroundColor: '#eff6ff', color: '#1d4ed8', padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: '800' }}>BITS F112</span>
              <h4 style={{ fontSize: '16px', color: '#1e3a8a', fontWeight: '800', margin: '6px 0 12px' }}>
                Mathematical Foundations for ML
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12.5px' }}>
                <div><strong>Orthogonal Projection:</strong> <code>P = A(A^T A)^(-1) A^T</code> (P^2 = P, P^T = P)</div>
                <div><strong>Gram-Schmidt:</strong> <code>u_k = v_k - sum (v_k . u_j / ||u_j||^2) u_j</code></div>
                <div><strong>Spectral Theorem:</strong> <code>A = Q Lambda Q^T</code> (for real symmetric A)</div>
                <div><strong>SVD:</strong> <code>A = U Sigma V^T = sum sigma_i u_i v_i^T</code> (sigma_i = sqrt(lambda_i(A^T A)))</div>
                <div><strong>Hessian Curvature:</strong> H &gt; 0 =&gt; local min, H &lt; 0 =&gt; local max, indef =&gt; saddle</div>
                <div><strong>KKT Conditions:</strong> Stationarity + Primal Feas + Dual Feas (lambda &gt;= 0) + Slackness (lambda_i * g_i = 0)</div>
              </div>
            </div>

            {/* Card 2: Statistical Methods */}
            <div style={{ border: '1.5px solid #fde68a', borderRadius: '8px', padding: '20px', backgroundColor: '#fffdf5', borderTop: '4px solid #d97706' }}>
              <span style={{ backgroundColor: '#fef3c7', color: '#b45309', padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: '800' }}>BITS F111</span>
              <h4 style={{ fontSize: '16px', color: '#78350f', fontWeight: '800', margin: '6px 0 12px' }}>
                Introduction to Statistical Methods
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12.5px' }}>
                <div><strong>Bayes Theorem:</strong> <code>P(A|B) = [P(B|A) P(A)] / sum P(B|A_i) P(A_i)</code></div>
                <div><strong>Poisson PMF:</strong> <code>P(X=k) = (lambda^k e^(-lambda)) / k!</code> (E[X] = Var(X) = lambda)</div>
                <div><strong>CLT:</strong> <code>Z = (X_bar - mu) / (sigma / sqrt(n)) ~ N(0, 1)</code> for n &gt;= 30</div>
                <div><strong>Student's t-test:</strong> <code>t = (X_bar - mu_0) / (S / sqrt(n)) ~ t_(n-1)</code></div>
                <div><strong>Chi-Square:</strong> <code>chi^2 = sum (O_i - E_i)^2 / E_i</code> with df = (r-1)(c-1)</div>
                <div><strong>ANOVA F-test:</strong> <code>F = MS_Between / MS_Within = (SS_B / (k-1)) / (SS_W / (N-k))</code></div>
              </div>
            </div>

            {/* Card 3: Machine Learning */}
            <div style={{ border: '1.5px solid #bbf7d0', borderRadius: '8px', padding: '20px', backgroundColor: '#f0fdf4', borderTop: '4px solid #16a34a' }}>
              <span style={{ backgroundColor: '#dcfce7', color: '#15803d', padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: '800' }}>BITS F113</span>
              <h4 style={{ fontSize: '16px', color: '#14532d', fontWeight: '800', margin: '6px 0 12px' }}>
                Machine Learning Algorithms
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12.5px' }}>
                <div><strong>OLS Closed Form:</strong> <code>theta = (X^T X)^(-1) X^T y</code></div>
                <div><strong>Ridge (L2):</strong> <code>theta = (X^T X + lambda*I)^(-1) X^T y</code></div>
                <div><strong>Logistic Sigmoid:</strong> <code>sigma(z) = 1 / (1 + e^(-z))</code>, <code>sigma' = sigma(1 - sigma)</code></div>
                <div><strong>Cross-Entropy:</strong> <code>Loss = -(1/m) sum [y ln(p) + (1-y) ln(1-p)]</code></div>
                <div><strong>Shannon Entropy:</strong> <code>H(S) = - sum p_i log2(p_i)</code> | <strong>Gini:</strong> <code>1 - sum p_i^2</code></div>
                <div><strong>SVM Margin:</strong> <code>gamma = 1 / ||w||</code> | <strong>Dual:</strong> <code>max sum alpha_i - (1/2) sum alpha_i alpha_j y_i y_j K(x_i, x_j)</code></div>
              </div>
            </div>

            {/* Card 4: AI & Computational Intelligence */}
            <div style={{ border: '1.5px solid #e9d5ff', borderRadius: '8px', padding: '20px', backgroundColor: '#faf5ff', borderTop: '4px solid #9333ea' }}>
              <span style={{ backgroundColor: '#f3e8ff', color: '#7e22ce', padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: '800' }}>BITS F114</span>
              <h4 style={{ fontSize: '16px', color: '#581c87', fontWeight: '800', margin: '6px 0 12px' }}>
                Artificial and Computational Intelligence
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12.5px' }}>
                <div><strong>A* Search:</strong> <code>f(n) = g(n) + h(n)</code> (Admissible: <code>h(n) &lt;= h*(n)</code>, Consistent: <code>h(n) &lt;= c + h(n')</code>)</div>
                <div><strong>IDA* Space:</strong> <code>O(bd)</code> memory, cutoffs updated to min f(n) &gt; current cutoff</div>
                <div><strong>Minimax:</strong> MAX takes max child, MIN takes min child</div>
                <div><strong>Alpha-Beta Pruning:</strong> Prune child if <code>alpha &gt;= beta</code> (Optimal move ordering: <code>O(b^(m/2))</code>)</div>
                <div><strong>Resolution Rule:</strong> <code>(A or B) and (~B or C) =&gt; (A or C)</code></div>
                <div><strong>Heuristic Dominance:</strong> If <code>h2(n) &gt;= h1(n)</code> for all n, h2 never expands more nodes than h1</div>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
