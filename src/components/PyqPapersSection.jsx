import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  FaFileAlt,
  FaFire,
  FaPrint,
  FaCheckCircle,
  FaSearch,
  FaTimes,
  FaLaptopCode,
  FaLightbulb,
  FaEye,
  FaEyeSlash,
  FaCalendarAlt,
  FaChartBar
} from 'react-icons/fa';
import { pyqSubjectsOrder, pyqCombinedPapers } from '../data/pyqPapersData';

export default function PyqPapersSection({ compactHeader = false }) {
  const [selectedCode, setSelectedCode] = useState('BITS F112');
  const [sectionFilter, setSectionFilter] = useState('ALL'); // ALL | HIGH_REPEAT | PART_A | PART_B
  const [searchQuery, setSearchQuery] = useState('');
  const [showSolutions, setShowSolutions] = useState(true);

  const paper = pyqCombinedPapers[selectedCode] || pyqCombinedPapers['BITS F112'];

  const filteredQuestions = useMemo(() => {
    return paper.questions.filter((q) => {
      if (sectionFilter === 'HIGH_REPEAT' && q.repeatScore < 4) return false;
      if (sectionFilter === 'PART_A' && !q.section.includes('Part A')) return false;
      if (sectionFilter === 'PART_B' && !q.section.includes('Part B')) return false;
      if (searchQuery.trim()) {
        const s = searchQuery.toLowerCase();
        if (
          !q.topic.toLowerCase().includes(s) &&
          !q.question.toLowerCase().includes(s) &&
          !q.pyqYears.join(' ').toLowerCase().includes(s)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [paper, sectionFilter, searchQuery]);

  const handlePrintPaper = () => {
    const printWin = window.open('', '_blank', 'width=900,height=750');
    if (!printWin) {
      window.print();
      return;
    }
    const questionsHtml = paper.questions
      .map(
        (q) => `
      <div style="border: 1px solid #cbd5e1; border-radius: 6px; padding: 14px 16px; margin-bottom: 14px; page-break-inside: avoid;">
        <div style="display:flex; justify-content:space-between; font-size:12px; color:#1e3a8a; font-weight:700; margin-bottom:6px;">
          <span>Q${q.number}. [${q.section}] • ${q.topic}</span>
          <span>[${q.marks} Marks • PYQ: ${q.pyqYears.join(', ')}]</span>
        </div>
        <div style="font-size:13.5px; color:#0f172a; line-height:1.6; white-space:pre-wrap;">${q.question}</div>
        ${
          showSolutions
            ? `<div style="margin-top:8px; padding:10px; background:#f0fdf4; border-left:3px solid #16a34a; font-size:12.5px; color:#14532d;"><strong>Key Solution:</strong> ${q.solutionOutline}</div>`
            : ''
        }
      </div>`
      )
      .join('');

    printWin.document.write(`
      <!doctype html>
      <html>
        <head>
          <title>${paper.code} - Last 5 Years Combined Important Paper (70 Marks)</title>
          <style>
            body { font-family: 'Segoe UI', Arial, sans-serif; padding: 28px; color: #0f172a; }
            @media print { body { padding: 14px; } }
          </style>
        </head>
        <body>
          <div style="border-bottom: 3px solid #211d70; padding-bottom: 14px; margin-bottom: 18px;">
            <h2 style="margin:0; color:#211d70;">BITS Pilani — Last 5 Years (2021–2025) Combined & Important Question Paper</h2>
            <p style="margin:6px 0 0; font-size:14px;"><strong>${paper.code}: ${paper.title}</strong> | Instructor: ${paper.instructor}</p>
            <p style="margin:4px 0 0; font-size:13px; color:#b91c1c;"><strong>Exam Date:</strong> ${paper.examDate} | <strong>Max Marks:</strong> 70 (Part A: 25M + Part B: 45M)</p>
          </div>
          ${questionsHtml}
        </body>
      </html>
    `);
    printWin.document.close();
    printWin.focus();
    setTimeout(() => printWin.print(), 350);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', minWidth: 0 }}>
      {/* Top Header Banner */}
      <div
        style={{
          background: 'linear-gradient(135deg, #13162f 0%, #211d70 72%, #2b268f 100%)',
          borderBottom: '3px solid #fcb900',
          color: '#ffffff',
          borderRadius: '8px',
          padding: compactHeader ? '20px 22px' : '24px 28px',
          boxShadow: 'var(--shadow-md)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px'
        }}
      >
        <div style={{ flex: '1 1 480px' }}>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
            <span style={{ backgroundColor: '#fcb900', color: '#0f172a', padding: '3px 10px', borderRadius: '100px', fontSize: '11px', fontWeight: '800', textTransform: 'uppercase' }}>
              Last 5 Years PYQ Combined (2021–2025)
            </span>
            <span style={{ backgroundColor: 'rgba(255,255,255,0.16)', color: '#ffffff', padding: '3px 10px', borderRadius: '100px', fontSize: '11px', fontWeight: '700' }}>
              All 4 Subjects • 70 Marks Blueprint
            </span>
          </div>
          <h2 style={{ fontSize: '23px', fontWeight: '800', margin: '0 0 6px', color: '#ffffff' }}>
            Last 5-Year Combined &amp; High-Importance Question Papers
          </h2>
          <p style={{ fontSize: '13.5px', color: '#e2e8f0', margin: 0, lineHeight: 1.55 }}>
            Consolidated from 2021–2025 BITS Pilani Comprehensive Exams — highlighting exact year-by-year repeat frequencies, topic weightage, and complete solution outlines across all 4 subjects.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={handlePrintPaper}
            style={{
              backgroundColor: '#ffffff',
              color: '#211d70',
              border: 'none',
              padding: '9px 16px',
              borderRadius: '5px',
              fontWeight: '800',
              fontSize: '12.5px',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <FaPrint /> Print / PDF Paper ({paper.code})
          </button>
          <Link
            to="/exam-portal"
            style={{
              backgroundColor: '#ed1c24',
              color: '#ffffff',
              padding: '9px 16px',
              borderRadius: '5px',
              fontWeight: '800',
              fontSize: '12.5px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <FaLaptopCode /> Exam Portal (Exam Day) →
          </Link>
        </div>
      </div>

      {/* Subject Tabs Across All 4 Courses */}
      <div className="dash_tabs_container" style={{ borderBottom: '2px solid #e2e8f0', paddingBottom: '10px' }}>
        {pyqSubjectsOrder.map((code) => {
          const item = pyqCombinedPapers[code];
          const isSel = selectedCode === code;
          return (
            <button
              key={code}
              type="button"
              onClick={() => {
                setSelectedCode(code);
                setSectionFilter('ALL');
                setSearchQuery('');
              }}
              style={{
                padding: '11px 18px',
                borderRadius: '6px',
                border: isSel ? '2px solid #211d70' : '1px solid #cbd5e1',
                backgroundColor: isSel ? '#211d70' : '#ffffff',
                color: isSel ? '#ffffff' : '#1e293b',
                fontWeight: '700',
                fontSize: '13px',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <FaFileAlt />
              <span>{item.code}: {item.title.split(' ').slice(0, 3).join(' ')}</span>
              <span
                style={{
                  backgroundColor: isSel ? '#fcb900' : '#eff6ff',
                  color: isSel ? '#0f172a' : '#1d4ed8',
                  padding: '2px 8px',
                  borderRadius: '10px',
                  fontSize: '11px',
                  fontWeight: '800'
                }}
              >
                70M
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Subject 5-Year Topic Frequency & Blueprint */}
      <div
        style={{
          backgroundColor: '#ffffff',
          borderRadius: '8px',
          padding: '22px 24px',
          boxShadow: 'var(--shadow-sm)',
          border: '1px solid #e2e8f0'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', marginBottom: '14px' }}>
          <div>
            <span style={{ fontSize: '11.5px', fontWeight: '800', color: '#b91c1c', textTransform: 'uppercase' }}>
              <FaCalendarAlt style={{ marginRight: '5px' }} /> {paper.examDate} • {paper.instructor}
            </span>
            <h3 style={{ fontSize: '20px', color: '#0f172a', fontWeight: '800', margin: '4px 0 6px' }}>
              {paper.code} — {paper.title} (70 Marks Combined PYQ Blueprint)
            </h3>
            <p style={{ fontSize: '13.5px', color: '#475569', margin: 0, lineHeight: 1.5 }}>
              {paper.highYieldSummary}
            </p>
          </div>
          <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '6px', padding: '10px 14px', textAlign: 'center' }}>
            <span style={{ fontSize: '10.5px', fontWeight: '800', color: '#991b1b', display: 'block', textTransform: 'uppercase' }}>
              Paper Pattern
            </span>
            <strong style={{ fontSize: '13.5px', color: '#7f1d1d' }}>
              Part A: 25M + Part B: 45M = 70M
            </strong>
          </div>
        </div>

        {/* 5-Year Weightage Bars */}
        <div style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '14px 16px' }}>
          <div style={{ fontSize: '12px', fontWeight: '800', color: '#1e3a8a', textTransform: 'uppercase', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <FaChartBar /> 5-Year Topic Repeat Frequency (2021–2025)
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {paper.topicWeightage.map((tw, idx) => (
              <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '6px', fontSize: '12.5px' }}>
                  <span style={{ fontWeight: '600', color: '#1e293b' }}>{tw.topic}</span>
                  <span style={{ fontWeight: '700', color: '#b91c1c' }}>
                    {tw.repeatCount} • {tw.avgMarks}
                  </span>
                </div>
                <div style={{ width: '100%', height: '7px', backgroundColor: '#e2e8f0', borderRadius: '10px', overflow: 'hidden' }}>
                  <div
                    style={{
                      width: `${tw.sharePct}%`,
                      height: '100%',
                      background: tw.sharePct >= 90 ? 'linear-gradient(90deg, #b91c1c, #ef4444)' : 'linear-gradient(90deg, #1d4ed8, #3b82f6)',
                      borderRadius: '10px'
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filters & Solution Toggle Toolbar */}
      <div
        style={{
          backgroundColor: '#ffffff',
          borderRadius: '8px',
          padding: '14px 18px',
          boxShadow: 'var(--shadow-sm)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px'
        }}
      >
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {[
            { id: 'ALL', label: `All Questions (${paper.questions.length})` },
            { id: 'HIGH_REPEAT', label: '🔥 Ultra-Important (4–5 Years)' },
            { id: 'PART_A', label: 'Part A (25M)' },
            { id: 'PART_B', label: 'Part B (45M)' }
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setSectionFilter(f.id)}
              style={{
                padding: '6px 12px',
                borderRadius: '100px',
                border: sectionFilter === f.id ? '1.5px solid #211d70' : '1px solid #cbd5e1',
                backgroundColor: sectionFilter === f.id ? '#eff6ff' : '#ffffff',
                color: sectionFilter === f.id ? '#1d4ed8' : '#475569',
                fontWeight: '700',
                fontSize: '12px',
                cursor: 'pointer'
              }}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap', flex: '1 1 240px', justifyContent: 'flex-end' }}>
          <div style={{ position: 'relative', minWidth: '200px', flex: '0 1 240px' }}>
            <FaSearch style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', fontSize: '12px' }} />
            <input
              type="text"
              placeholder="Search topic or year (e.g. 2024)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '7px 28px 7px 30px',
                border: '1px solid #cbd5e1',
                borderRadius: '6px',
                fontSize: '12.5px',
                outline: 'none'
              }}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                style={{ position: 'absolute', right: '8px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8' }}
              >
                <FaTimes />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setShowSolutions((s) => !s)}
            style={{
              padding: '7px 14px',
              borderRadius: '6px',
              border: '1.5px solid #16a34a',
              backgroundColor: showSolutions ? '#16a34a' : '#ffffff',
              color: showSolutions ? '#ffffff' : '#16a34a',
              fontWeight: '700',
              fontSize: '12px',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            {showSolutions ? <><FaEyeSlash /> Hide Solutions</> : <><FaEye /> Show Solution Outlines</>}
          </button>
        </div>
      </div>

      {/* Question Cards List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {filteredQuestions.map((q) => (
          <div
            key={q.id}
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '8px',
              padding: '20px 22px',
              boxShadow: 'var(--shadow-sm)',
              border: '1px solid #e2e8f0',
              borderLeft: q.repeatScore >= 5 ? '5px solid #dc2626' : '5px solid #211d70',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span style={{ backgroundColor: '#211d70', color: '#ffffff', padding: '3px 10px', borderRadius: '4px', fontSize: '12px', fontWeight: '800' }}>
                  Q{q.number}
                </span>
                <span style={{ backgroundColor: q.section.includes('Part A') ? '#eff6ff' : '#fef3c7', color: q.section.includes('Part A') ? '#1d4ed8' : '#b45309', padding: '3px 10px', borderRadius: '4px', fontSize: '11.5px', fontWeight: '700' }}>
                  {q.section}
                </span>
                <span style={{ backgroundColor: '#fef2f2', color: '#b91c1c', padding: '3px 10px', borderRadius: '100px', fontSize: '11px', fontWeight: '800', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <FaFire /> {q.frequencyTag}
                </span>
                <span style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>
                  • {q.topic}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ backgroundColor: '#f1f5f9', color: '#0f172a', padding: '3px 10px', borderRadius: '4px', fontSize: '11.5px', fontWeight: '700' }}>
                  PYQs: {q.pyqYears.join(', ')}
                </span>
                <span style={{ backgroundColor: '#16a34a', color: '#ffffff', padding: '3px 10px', borderRadius: '4px', fontSize: '12px', fontWeight: '800' }}>
                  {q.marks} Marks
                </span>
              </div>
            </div>

            <div style={{ fontSize: '14.5px', color: '#0f172a', lineHeight: 1.65, whiteSpace: 'pre-wrap', fontWeight: '500', wordBreak: 'break-word' }}>
              {q.question}
            </div>

            {showSolutions && (
              <div
                style={{
                  backgroundColor: '#f0fdf4',
                  border: '1px solid #bbf7d0',
                  borderRadius: '6px',
                  padding: '12px 16px',
                  fontSize: '13px',
                  color: '#14532d',
                  lineHeight: 1.6
                }}
              >
                <div style={{ fontWeight: '800', color: '#15803d', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <FaLightbulb style={{ color: '#eab308' }} /> Exam-Ready Key Solution &amp; Formula Hint:
                </div>
                <div style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{q.solutionOutline}</div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
