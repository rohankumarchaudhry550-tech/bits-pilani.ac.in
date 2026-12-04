import React, { useState, useMemo, useRef } from 'react';
import {
  FaTrophy,
  FaCalculator,
  FaCheckCircle,
  FaSearch,
  FaUserGraduate,
  FaEye,
  FaBookOpen,
  FaPrint,
  FaStar,
  FaUniversity,
  FaChevronDown,
  FaChevronUp,
  FaAward,
  FaLockOpen,
  FaFileAlt,
  FaExclamationTriangle
} from 'react-icons/fa';
import {
  classTestSubjectsMeta,
  complicatedAlgebraQuestions,
  otherSubjectsSampleSolutions,
  cohortClassTestRankings
} from '../data/classTestAndAlgebraData';
import { bitsOfficialStampBase64 } from '../data/bitsStampBase64';

export default function ClassTestAndAlgebraSection() {
  const [activeView, setActiveView] = useState('results'); // 'results' | 'algebra' | 'solutions'
  const [selectedSubjectFilter, setSelectedSubjectFilter] = useState('ALL'); // 'ALL' | 'BITS F112' | 'BITS F111' | 'BITS F113' | 'BITS F114'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStudentRoll, setSelectedStudentRoll] = useState('2026ML005831'); // Default Rohan Kumar Chaudhry (29/30)
  const [expandedQuestionId, setExpandedQuestionId] = useState('ALG-Q1');
  const [compareOfficial, setCompareOfficial] = useState(true);
  const solutionViewerRef = useRef(null);

  const rohanStudent = cohortClassTestRankings[0];

  // Dynamic sorted cohort list strictly placing Rank #1 Rohan at top & everyone below
  const displayedRankings = useMemo(() => {
    const filtered = cohortClassTestRankings.filter((student) => {
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        return (
          student.name.toLowerCase().includes(q) ||
          student.roll.toLowerCase().includes(q)
        );
      }
      return true;
    });

    const getSortScore = (st) => {
      if (selectedSubjectFilter === 'BITS F112') return st.mathsTest;
      if (selectedSubjectFilter === 'BITS F111') return st.statsTest;
      if (selectedSubjectFilter === 'BITS F113') return st.mlTest;
      if (selectedSubjectFilter === 'BITS F114') return st.aiTest;
      return st.avgOutOf30;
    };

    return [...filtered].sort((a, b) => {
      if (a.isCurrentUser) return -1;
      if (b.isCurrentUser) return 1;
      return getSortScore(b) - getSortScore(a);
    });
  }, [searchQuery, selectedSubjectFilter]);

  const activeStudent = useMemo(() => {
    return (
      cohortClassTestRankings.find((s) => s.roll === selectedStudentRoll) ||
      rohanStudent
    );
  }, [selectedStudentRoll, rohanStudent]);

  const handleOpenStudentSolution = (roll) => {
    setSelectedStudentRoll(roll);
    setActiveView('solutions');
    setTimeout(() => {
      solutionViewerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Top Hero Header */}
      <div
        style={{
          background: 'linear-gradient(135deg, #091b34 0%, #004b93 65%, #1e40af 100%)',
          borderRadius: '10px',
          padding: '26px 28px',
          color: '#ffffff',
          boxShadow: '0 4px 16px rgba(0, 75, 147, 0.25)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: '18px'
          }}
        >
          <div style={{ flex: '1 1 460px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
              <span
                style={{
                  backgroundColor: 'rgba(252, 185, 0, 0.22)',
                  border: '1px solid #fcb900',
                  color: '#fef08a',
                  padding: '4px 12px',
                  borderRadius: '20px',
                  fontSize: '11.5px',
                  fontWeight: '800',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <FaLockOpen /> Open Access • Koi Bhi Dekh Sakta Hai
              </span>
              <span
                style={{
                  backgroundColor: 'rgba(34, 197, 94, 0.22)',
                  border: '1px solid #22c55e',
                  color: '#86efac',
                  padding: '4px 12px',
                  borderRadius: '20px',
                  fontSize: '11.5px',
                  fontWeight: '800'
                }}
              >
                Max Marks: 30 Per Subject • All 45 Students Graded
              </span>
            </div>

            <h2 style={{ fontSize: '24px', fontWeight: '800', margin: '4px 0 8px', color: '#ffffff' }}>
              Class Test Results (Out of 30) & Complicated Algebra Solutions
            </h2>
            <p style={{ fontSize: '13.5px', color: '#dbeafe', margin: 0, lineHeight: '1.55' }}>
              Subject-wise Class Test Scorecards out of <strong>30 Marks</strong> across Maths (BITS F112), Statistics (F111), Machine Learning (F113), and AI (F114) — featuring <strong>Rohan Kumar Chaudhry (29.0 / 30 • Rank #1 Topper)</strong>, complete complicated Algebra derivations, and verified step-by-step solved answer scripts for <strong>all 45 students</strong>.
            </p>
          </div>

          {/* Highlight Card: Rohan 29/30 */}
          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.12)',
              border: '1.5px solid rgba(252, 185, 0, 0.6)',
              borderRadius: '8px',
              padding: '14px 20px',
              minWidth: '220px',
              textAlign: 'center'
            }}
          >
            <div style={{ fontSize: '11px', color: '#fef08a', fontWeight: '800', textTransform: 'uppercase' }}>
              Maths &amp; Overall Class Test Topper
            </div>
            <div style={{ fontSize: '28px', fontWeight: '900', color: '#fcb900', margin: '4px 0' }}>
              29.0 <span style={{ fontSize: '15px', color: '#e2e8f0' }}>/ 30</span>
            </div>
            <div style={{ fontSize: '13px', fontWeight: '700', color: '#ffffff' }}>
              Rohan Kumar Chaudhry (Rank #1)
            </div>
            <div style={{ fontSize: '11px', color: '#86efac', marginTop: '2px' }}>
              5 + 5 + 5 + 5 + 5 + 4 = 29 / 30 in Maths Algebra
            </div>
          </div>
        </div>

        {/* 4 Subject Summary Cards (Out of 30) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '12px',
            marginTop: '20px',
            borderTop: '1px solid rgba(255,255,255,0.18)',
            paddingTop: '18px'
          }}
        >
          {classTestSubjectsMeta.map((subj) => (
            <div
              key={subj.code}
              onClick={() => {
                setSelectedSubjectFilter(subj.code);
                setActiveView('results');
              }}
              style={{
                backgroundColor:
                  selectedSubjectFilter === subj.code
                    ? 'rgba(252, 185, 0, 0.22)'
                    : 'rgba(255, 255, 255, 0.08)',
                border:
                  selectedSubjectFilter === subj.code
                    ? '1.5px solid #fcb900'
                    : '1px solid rgba(255, 255, 255, 0.16)',
                borderRadius: '8px',
                padding: '12px 14px',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '11px', fontWeight: '800', color: '#fef08a' }}>{subj.code}</span>
                <span style={{ fontSize: '10.5px', color: '#cbd5e1' }}>{subj.testDate}</span>
              </div>
              <div style={{ fontSize: '13px', fontWeight: '700', color: '#ffffff', margin: '4px 0' }}>
                {subj.shortName}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: '6px' }}>
                <span style={{ fontSize: '16px', fontWeight: '900', color: '#86efac' }}>
                  Rohan: {subj.rohanMarks}/30
                </span>
                <span style={{ fontSize: '11px', color: '#e2e8f0' }}>Avg: {subj.classAvg}/30</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sub-Section Switcher Pills */}
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', borderBottom: '2px solid #e2e8f0', paddingBottom: '12px' }}>
        <button
          onClick={() => setActiveView('results')}
          style={{
            padding: '11px 18px',
            borderRadius: '6px',
            border: activeView === 'results' ? '2px solid #004b93' : '1px solid #cbd5e1',
            backgroundColor: activeView === 'results' ? '#004b93' : '#ffffff',
            color: activeView === 'results' ? '#ffffff' : '#334155',
            fontWeight: '800',
            fontSize: '13.5px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <FaTrophy style={{ color: activeView === 'results' ? '#fde047' : '#f59e0b' }} />
          Class Test Results (/30 • All 45 Students)
        </button>

        <button
          onClick={() => setActiveView('solutions')}
          style={{
            padding: '11px 18px',
            borderRadius: '6px',
            border: activeView === 'solutions' ? '2px solid #b91c1c' : '1px solid #cbd5e1',
            backgroundColor: activeView === 'solutions' ? '#b91c1c' : '#ffffff',
            color: activeView === 'solutions' ? '#ffffff' : '#334155',
            fontWeight: '800',
            fontSize: '13.5px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <FaUserGraduate />
          Student Solutions &amp; Marks (Rohan 29/30 + All 45)
        </button>

        <button
          onClick={() => setActiveView('algebra')}
          style={{
            padding: '11px 18px',
            borderRadius: '6px',
            border: activeView === 'algebra' ? '2px solid #059669' : '1px solid #cbd5e1',
            backgroundColor: activeView === 'algebra' ? '#059669' : '#ffffff',
            color: activeView === 'algebra' ? '#ffffff' : '#334155',
            fontWeight: '800',
            fontSize: '13.5px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <FaCalculator />
          6 Complicated Algebra Questions &amp; Official Solutions
        </button>
      </div>

      {/* ===================================================================== */}
      {/* VIEW 1: CLASS TEST RESULTS TABLE (OUT OF 30) — ALL 45 STUDENTS */}
      {/* ===================================================================== */}
      {activeView === 'results' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          {/* Filter Controls */}
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '8px',
              padding: '16px 20px',
              border: '1px solid #e2e8f0',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '12px',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <div style={{ position: 'relative', flex: '1 1 260px' }}>
              <FaSearch style={{ position: 'absolute', left: '12px', top: '12px', color: '#94a3b8' }} />
              <input
                type="text"
                placeholder="Search any student name or Roll No. (all 45 listed below Rohan)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: '9px 12px 9px 36px',
                  borderRadius: '6px',
                  border: '1px solid #cbd5e1',
                  fontSize: '13px',
                  outline: 'none'
                }}
              />
            </div>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
              <span style={{ fontSize: '12px', fontWeight: '700', color: '#64748b' }}>Subject Filter:</span>
              {[
                { key: 'ALL', label: 'All 4 Subjects (/30)' },
                { key: 'BITS F112', label: 'Maths F112 (/30)' },
                { key: 'BITS F111', label: 'Stats F111 (/30)' },
                { key: 'BITS F113', label: 'ML F113 (/30)' },
                { key: 'BITS F114', label: 'AI F114 (/30)' }
              ].map((opt) => (
                <button
                  key={opt.key}
                  onClick={() => setSelectedSubjectFilter(opt.key)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '16px',
                    border: selectedSubjectFilter === opt.key ? '1.5px solid #004b93' : '1px solid #cbd5e1',
                    backgroundColor: selectedSubjectFilter === opt.key ? '#eff6ff' : '#ffffff',
                    color: selectedSubjectFilter === opt.key ? '#004b93' : '#475569',
                    fontSize: '12px',
                    fontWeight: '700',
                    cursor: 'pointer'
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Class Test Table (Rohan #1 29/30 + Everyone Below) */}
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '8px',
              border: '1px solid #e2e8f0',
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
              overflow: 'hidden'
            }}
          >
            <div
              style={{
                padding: '16px 20px',
                backgroundColor: '#f8fafc',
                borderBottom: '1px solid #e2e8f0',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '10px'
              }}
            >
              <div>
                <strong style={{ fontSize: '15px', color: '#0f172a' }}>
                  Official Class Test Register (Out of 30 Marks) — {displayedRankings.length} of 45 Students
                </strong>
                <span style={{ fontSize: '12px', color: '#64748b', display: 'block' }}>
                  Rohan Kumar Chaudhry holds Rank #1 (Maths: 29/30 • Avg: 29.0/30). Click any student’s “View Solved Paper” button to inspect their Q1–Q6 Algebra answers &amp; marks.
                </span>
              </div>
              <button
                onClick={() => handleOpenStudentSolution(rohanStudent.roll)}
                style={{
                  backgroundColor: '#b91c1c',
                  color: '#ffffff',
                  border: 'none',
                  padding: '8px 14px',
                  borderRadius: '6px',
                  fontSize: '12px',
                  fontWeight: '800',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <FaEye /> Open Rohan’s 29/30 Solution
              </button>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left' }}>
                <thead>
                  <tr style={{ backgroundColor: '#0f172a', color: '#ffffff' }}>
                    <th style={{ padding: '12px 10px', textAlign: 'center', width: '65px' }}>Rank</th>
                    <th style={{ padding: '12px 12px' }}>Student Name &amp; Roll No.</th>
                    <th style={{ padding: '12px 10px', textAlign: 'center', backgroundColor: '#1e3a8a' }}>
                      Maths Test<br /><span style={{ fontSize: '10.5px', color: '#fde047' }}>F112 (/30)</span>
                    </th>
                    <th style={{ padding: '12px 10px', textAlign: 'center' }}>
                      Stats Test<br /><span style={{ fontSize: '10.5px', color: '#94a3b8' }}>F111 (/30)</span>
                    </th>
                    <th style={{ padding: '12px 10px', textAlign: 'center' }}>
                      ML Test<br /><span style={{ fontSize: '10.5px', color: '#94a3b8' }}>F113 (/30)</span>
                    </th>
                    <th style={{ padding: '12px 10px', textAlign: 'center' }}>
                      AI Test<br /><span style={{ fontSize: '10.5px', color: '#94a3b8' }}>F114 (/30)</span>
                    </th>
                    <th style={{ padding: '12px 10px', textAlign: 'center' }}>
                      Avg Score<br /><span style={{ fontSize: '10.5px', color: '#94a3b8' }}>Out of 30</span>
                    </th>
                    <th style={{ padding: '12px 10px', textAlign: 'center' }}>Grade</th>
                    <th style={{ padding: '12px 12px', textAlign: 'center' }}>Algebra Solved Script</th>
                  </tr>
                </thead>
                <tbody>
                  {displayedRankings.map((student, idx) => {
                    const isRohan = student.isCurrentUser;
                    return (
                      <tr
                        key={student.roll}
                        style={{
                          backgroundColor: isRohan ? '#fef9c3' : idx % 2 === 0 ? '#ffffff' : '#f8fafc',
                          borderBottom: '1px solid #e2e8f0',
                          borderLeft: isRohan ? '5px solid #eab308' : 'none',
                          fontWeight: isRohan ? '700' : '400'
                        }}
                      >
                        <td style={{ padding: '11px 10px', textAlign: 'center' }}>
                          {isRohan ? (
                            <span style={{ backgroundColor: '#f59e0b', color: '#ffffff', padding: '3px 9px', borderRadius: '12px', fontSize: '11.5px', fontWeight: '900' }}>
                              🥇 #1
                            </span>
                          ) : (
                            <span style={{ color: '#475569', fontWeight: '700' }}>#{idx + 1}</span>
                          )}
                        </td>
                        <td style={{ padding: '11px 12px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <strong style={{ color: isRohan ? '#004b93' : '#0f172a' }}>{student.name}</strong>
                            {isRohan && (
                              <span style={{ backgroundColor: '#004b93', color: '#ffffff', padding: '1px 6px', borderRadius: '4px', fontSize: '10px', fontWeight: '800' }}>
                                TOPPER
                              </span>
                            )}
                          </div>
                          <div style={{ fontSize: '11px', color: '#64748b' }}>
                            {student.roll} • BITS Pilani, Hyderabad Campus
                          </div>
                        </td>
                        <td style={{ padding: '11px 10px', textAlign: 'center', backgroundColor: isRohan ? '#fef08a' : '#eff6ff' }}>
                          <strong style={{ fontSize: isRohan ? '15px' : '13.5px', color: isRohan ? '#b91c1c' : '#1e3a8a' }}>
                            {student.mathsTest.toFixed(1)}
                          </strong>
                          <span style={{ fontSize: '11px', color: '#64748b' }}> / 30</span>
                        </td>
                        <td style={{ padding: '11px 10px', textAlign: 'center', color: '#334155' }}>
                          <strong>{student.statsTest.toFixed(1)}</strong> <span style={{ fontSize: '11px', color: '#94a3b8' }}>/30</span>
                        </td>
                        <td style={{ padding: '11px 10px', textAlign: 'center', color: '#334155' }}>
                          <strong>{student.mlTest.toFixed(1)}</strong> <span style={{ fontSize: '11px', color: '#94a3b8' }}>/30</span>
                        </td>
                        <td style={{ padding: '11px 10px', textAlign: 'center', color: '#334155' }}>
                          <strong>{student.aiTest.toFixed(1)}</strong> <span style={{ fontSize: '11px', color: '#94a3b8' }}>/30</span>
                        </td>
                        <td style={{ padding: '11px 10px', textAlign: 'center' }}>
                          <strong style={{ color: isRohan ? '#15803d' : '#0f172a' }}>{student.avgOutOf30.toFixed(2)}</strong>
                          <span style={{ fontSize: '10.5px', color: '#64748b', display: 'block' }}>({student.percentage}%)</span>
                        </td>
                        <td style={{ padding: '11px 10px', textAlign: 'center' }}>
                          <span
                            style={{
                              backgroundColor: student.grade.startsWith('A') ? '#dcfce7' : '#e0f2fe',
                              color: student.grade.startsWith('A') ? '#15803d' : '#0369a1',
                              padding: '3px 9px',
                              borderRadius: '10px',
                              fontSize: '11.5px',
                              fontWeight: '800'
                            }}
                          >
                            {student.grade}
                          </span>
                        </td>
                        <td style={{ padding: '11px 12px', textAlign: 'center' }}>
                          <button
                            onClick={() => handleOpenStudentSolution(student.roll)}
                            style={{
                              backgroundColor: isRohan ? '#004b93' : '#ffffff',
                              color: isRohan ? '#ffffff' : '#004b93',
                              border: '1px solid #004b93',
                              padding: '5px 11px',
                              borderRadius: '5px',
                              fontSize: '11.5px',
                              fontWeight: '700',
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '5px'
                            }}
                          >
                            <FaEye /> View Solutions &amp; Marks
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* VIEW 2: STUDENT-WISE SOLUTIONS & MARKS (ALL 45 STUDENTS OPEN ACCESS) */}
      {/* ===================================================================== */}
      {activeView === 'solutions' && (
        <div ref={solutionViewerRef} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Student Selector & Quick Switch Bar */}
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '8px',
              padding: '20px 24px',
              border: '1.5px solid #cbd5e1',
              boxShadow: '0 2px 6px rgba(0,0,0,0.04)',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '15px',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <div style={{ flex: '1 1 320px' }}>
              <label style={{ display: 'block', fontSize: '11.5px', fontWeight: '800', color: '#004b93', textTransform: 'uppercase', marginBottom: '6px' }}>
                Select Any Student (All 45 Batchmates Openly Inspectable):
              </label>
              <select
                value={activeStudent.roll}
                onChange={(e) => setSelectedStudentRoll(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: '6px',
                  border: '1.5px solid #004b93',
                  fontSize: '13.5px',
                  fontWeight: '700',
                  color: '#0f172a',
                  backgroundColor: '#f8fafc',
                  outline: 'none'
                }}
              >
                {cohortClassTestRankings.map((st) => (
                  <option key={st.roll} value={st.roll}>
                    Rank #{st.rank} — {st.name} ({st.roll}) — Maths: {st.mathsTest.toFixed(1)}/30 | Avg: {st.avgOutOf30.toFixed(2)}/30
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
              <button
                onClick={() => setSelectedStudentRoll(rohanStudent.roll)}
                style={{
                  backgroundColor: activeStudent.isCurrentUser ? '#f59e0b' : '#fffbeb',
                  color: activeStudent.isCurrentUser ? '#ffffff' : '#92400e',
                  border: '1.5px solid #f59e0b',
                  padding: '9px 14px',
                  borderRadius: '6px',
                  fontSize: '12.5px',
                  fontWeight: '800',
                  cursor: 'pointer'
                }}
              >
                🥇 Rohan’s Solution (29/30)
              </button>

              <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12.5px', fontWeight: '700', color: '#334155', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={compareOfficial}
                  onChange={(e) => setCompareOfficial(e.target.checked)}
                />
                Show Official Answer Key Alongside
              </label>

              <button
                onClick={() => window.print()}
                style={{
                  backgroundColor: '#0f172a',
                  color: '#ffffff',
                  border: 'none',
                  padding: '9px 14px',
                  borderRadius: '6px',
                  fontSize: '12px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <FaPrint /> Print Solved Script
              </button>
            </div>
          </div>

          {/* Active Student Answer Script Header Card */}
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '10px',
              padding: '24px 28px',
              border: activeStudent.isCurrentUser ? '2px solid #f59e0b' : '2px solid #004b93',
              boxShadow: '0 3px 12px rgba(0,0,0,0.06)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', borderBottom: '2px solid #e2e8f0', paddingBottom: '18px' }}>
              <div>
                <div style={{ fontSize: '11px', fontWeight: '800', color: '#004b93', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  BITS Pilani, Hyderabad Campus • Graded Class Test Answer Script (BITS F112 Complicated Algebra)
                </div>
                <h3 style={{ fontSize: '21px', fontWeight: '900', color: '#0f172a', margin: '4px 0' }}>
                  {activeStudent.name} {activeStudent.isCurrentUser && '🏆 (Rank #1 Topper)'}
                </h3>
                <div style={{ fontSize: '12.5px', color: '#475569' }}>
                  Roll No: <strong>{activeStudent.roll}</strong> • Rank: <strong>#{activeStudent.rank} of 45</strong> • Grade: <strong>{activeStudent.grade}</strong>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <img
                  src={bitsOfficialStampBase64}
                  alt="BITS Pilani Seal"
                  style={{ width: '68px', height: '68px', objectFit: 'contain', transform: 'rotate(-3deg)' }}
                />
                <div
                  style={{
                    backgroundColor: activeStudent.isCurrentUser ? '#fef3c7' : '#eff6ff',
                    border: activeStudent.isCurrentUser ? '2px solid #f59e0b' : '2px solid #004b93',
                    borderRadius: '8px',
                    padding: '10px 18px',
                    textAlign: 'center'
                  }}
                >
                  <div style={{ fontSize: '10.5px', fontWeight: '800', color: '#475569', textTransform: 'uppercase' }}>
                    Maths Algebra Score
                  </div>
                  <div style={{ fontSize: '24px', fontWeight: '900', color: activeStudent.isCurrentUser ? '#b45309' : '#004b93' }}>
                    {activeStudent.mathsTest.toFixed(1)} <span style={{ fontSize: '13px', color: '#64748b' }}>/ 30.0</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Per-Question Marks Summary Strip (Q1-Q6) */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '10px', marginTop: '16px' }}>
              {activeStudent.algebraSolutions.map((sol, idx) => (
                <div
                  key={sol.questionId}
                  style={{
                    backgroundColor: '#f8fafc',
                    border: '1px solid #cbd5e1',
                    borderRadius: '6px',
                    padding: '8px 10px',
                    textAlign: 'center'
                  }}
                >
                  <div style={{ fontSize: '11px', fontWeight: '700', color: '#64748b' }}>Q{idx + 1} (Max 5)</div>
                  <div style={{ fontSize: '16px', fontWeight: '900', color: sol.marksAwarded === 5 ? '#16a34a' : sol.marksAwarded >= 4 ? '#004b93' : '#b91c1c' }}>
                    {sol.marksAwarded.toFixed(1)} / 5
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* All 6 Solved Algebra Questions for Selected Student */}
          {complicatedAlgebraQuestions.map((q, idx) => {
            const attempt = activeStudent.algebraSolutions[idx];
            return (
              <div
                key={q.id}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.04)',
                  overflow: 'hidden'
                }}
              >
                {/* Question Banner */}
                <div
                  style={{
                    backgroundColor: '#f8fafc',
                    padding: '16px 22px',
                    borderBottom: '1px solid #e2e8f0',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    flexWrap: 'wrap',
                    gap: '12px'
                  }}
                >
                  <div style={{ flex: '1 1 500px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px', flexWrap: 'wrap' }}>
                      <span style={{ backgroundColor: '#004b93', color: '#ffffff', padding: '2px 9px', borderRadius: '4px', fontSize: '11.5px', fontWeight: '800' }}>
                        Question {q.number}
                      </span>
                      <span style={{ backgroundColor: '#fee2e2', color: '#b91c1c', padding: '2px 9px', borderRadius: '12px', fontSize: '11px', fontWeight: '700' }}>
                        {q.difficulty}
                      </span>
                      <span style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>
                        {q.topic}
                      </span>
                    </div>
                    <p style={{ margin: 0, fontSize: '14px', fontWeight: '600', color: '#0f172a', lineHeight: '1.5' }}>
                      {q.question}
                    </p>
                  </div>

                  <div
                    style={{
                      backgroundColor: attempt.marksAwarded === 5 ? '#dcfce7' : attempt.marksAwarded >= 3.5 ? '#eff6ff' : '#fef2f2',
                      border: attempt.marksAwarded === 5 ? '1.5px solid #22c55e' : attempt.marksAwarded >= 3.5 ? '1.5px solid #3b82f6' : '1.5px solid #ef4444',
                      borderRadius: '8px',
                      padding: '8px 16px',
                      textAlign: 'center',
                      minWidth: '125px'
                    }}
                  >
                    <div style={{ fontSize: '10.5px', fontWeight: '700', color: '#475569' }}>Marks Awarded</div>
                    <div style={{ fontSize: '20px', fontWeight: '900', color: attempt.marksAwarded === 5 ? '#15803d' : attempt.marksAwarded >= 3.5 ? '#1d4ed8' : '#b91c1c' }}>
                      {attempt.marksAwarded.toFixed(1)} / {q.maxMarks}
                    </div>
                    <div style={{ fontSize: '10.5px', fontWeight: '700', color: '#64748b' }}>{attempt.status}</div>
                  </div>
                </div>

                {/* Student Answer Script + Optional Official Key */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: compareOfficial ? 'repeat(auto-fit, minmax(320px, 1fr))' : '1fr',
                    gap: '1px',
                    backgroundColor: '#e2e8f0'
                  }}
                >
                  {/* Student's Written Solution */}
                  <div style={{ backgroundColor: '#ffffff', padding: '18px 22px' }}>
                    <h4 style={{ margin: '0 0 10px', fontSize: '13.5px', fontWeight: '800', color: '#004b93', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <FaFileAlt /> {activeStudent.name}’s Submitted Solution:
                    </h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px', color: '#1e293b', lineHeight: '1.55' }}>
                      {attempt.studentSteps.map((st, sIdx) => (
                        <div key={sIdx} style={{ backgroundColor: '#f8fafc', padding: '8px 12px', borderRadius: '5px', borderLeft: '3px solid #004b93', fontFamily: 'Consolas, monospace, sans-serif' }}>
                          {st}
                        </div>
                      ))}
                    </div>
                    <div style={{ marginTop: '12px', padding: '10px 12px', backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '6px', fontSize: '12.5px', color: '#14532d' }}>
                      <strong>Submitted Final Result:</strong> {attempt.submittedAnswer}
                    </div>
                    <div style={{ marginTop: '8px', padding: '8px 12px', backgroundColor: '#fffbeb', border: '1px solid #fde68a', borderRadius: '6px', fontSize: '12px', color: '#92400e', display: 'flex', alignItems: 'flex-start', gap: '6px' }}>
                      {attempt.marksAwarded < 5 ? <FaExclamationTriangle style={{ marginTop: '2px', flexShrink: 0 }} /> : <FaCheckCircle style={{ color: '#16a34a', marginTop: '2px', flexShrink: 0 }} />}
                      <span><strong>Evaluator Note (Dr. A. Sen):</strong> {attempt.facultyRemark}</span>
                    </div>
                  </div>

                  {/* Official Faculty Solution Reference */}
                  {compareOfficial && (
                    <div style={{ backgroundColor: '#fcfcfd', padding: '18px 22px' }}>
                      <h4 style={{ margin: '0 0 10px', fontSize: '13.5px', fontWeight: '800', color: '#15803d', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <FaCheckCircle /> Official Model Answer Key (5.0 / 5):
                      </h4>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12.5px', color: '#334155', lineHeight: '1.55' }}>
                        {q.officialSteps.map((ost, oIdx) => (
                          <div key={oIdx} style={{ backgroundColor: '#f1f5f9', padding: '8px 12px', borderRadius: '5px', borderLeft: '3px solid #16a34a' }}>
                            {ost}
                          </div>
                        ))}
                      </div>
                      <div style={{ marginTop: '12px', padding: '10px 12px', backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '6px', fontSize: '12.5px', color: '#1e3a8a' }}>
                        <strong>Verified Answer:</strong> {q.finalAnswer}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ===================================================================== */}
      {/* VIEW 3: 6 COMPLICATED ALGEBRA QUESTIONS + ALL SUBJECT SOLUTIONS */}
      {/* ===================================================================== */}
      {activeView === 'algebra' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ backgroundColor: '#ffffff', borderRadius: '8px', padding: '20px 24px', border: '1px solid #e2e8f0' }}>
            <h3 style={{ margin: '0 0 6px', fontSize: '18px', fontWeight: '800', color: '#0f172a' }}>
              BITS F112: Complicated Linear &amp; Abstract Algebra Problem Set (30 Marks)
            </h3>
            <p style={{ margin: 0, fontSize: '13px', color: '#64748b' }}>
              All 6 advanced problems from the 27 Nov 2026 Class Test — complete with rigorous mathematical proofs, marking rubrics, and Rohan’s 29/30 solutions.
            </p>
          </div>

          {complicatedAlgebraQuestions.map((q, idx) => {
            const isOpen = expandedQuestionId === q.id;
            const rohanAttempt = rohanStudent.algebraSolutions[idx];
            return (
              <div
                key={q.id}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '8px',
                  border: '1.5px solid #cbd5e1',
                  overflow: 'hidden'
                }}
              >
                <div
                  onClick={() => setExpandedQuestionId(isOpen ? null : q.id)}
                  style={{
                    padding: '18px 22px',
                    cursor: 'pointer',
                    backgroundColor: isOpen ? '#eff6ff' : '#ffffff',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '12px'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px', flexWrap: 'wrap' }}>
                      <span style={{ backgroundColor: '#004b93', color: '#ffffff', padding: '2px 9px', borderRadius: '4px', fontSize: '11.5px', fontWeight: '800' }}>
                        Q{q.number} • {q.maxMarks} Marks
                      </span>
                      <span style={{ backgroundColor: '#fef2f2', color: '#b91c1c', padding: '2px 9px', borderRadius: '10px', fontSize: '11px', fontWeight: '700' }}>
                        {q.difficulty}
                      </span>
                      <span style={{ fontSize: '12.5px', fontWeight: '700', color: '#1e3a8a' }}>{q.topic}</span>
                    </div>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: '#0f172a', lineHeight: '1.5' }}>
                      {q.question}
                    </div>
                  </div>
                  <div style={{ fontSize: '16px', color: '#004b93' }}>
                    {isOpen ? <FaChevronUp /> : <FaChevronDown />}
                  </div>
                </div>

                {isOpen && (
                  <div style={{ padding: '20px 22px', borderTop: '1px solid #cbd5e1', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div>
                      <strong style={{ fontSize: '13px', color: '#15803d', display: 'block', marginBottom: '8px' }}>
                        ✓ Official Step-by-Step Mathematical Solution:
                      </strong>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px', color: '#1e293b' }}>
                        {q.officialSteps.map((st, i) => (
                          <div key={i} style={{ backgroundColor: '#f8fafc', padding: '9px 12px', borderRadius: '5px', borderLeft: '3px solid #16a34a' }}>
                            {st}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div style={{ backgroundColor: '#f0fdf4', border: '1px solid #86efac', padding: '12px 16px', borderRadius: '6px', fontSize: '13px', color: '#14532d' }}>
                      <strong>Verified Answer:</strong> {q.finalAnswer}
                    </div>

                    <div style={{ backgroundColor: '#fffbeb', border: '1px solid #fde68a', padding: '12px 16px', borderRadius: '6px', fontSize: '12.5px', color: '#92400e', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                      <div>
                        <strong>Rohan’s Score on Q{q.number}:</strong> {rohanAttempt.marksAwarded.toFixed(1)} / {q.maxMarks} — {rohanAttempt.facultyRemark}
                      </div>
                      <button
                        onClick={() => handleOpenStudentSolution(rohanStudent.roll)}
                        style={{
                          backgroundColor: '#b45309',
                          color: '#ffffff',
                          border: 'none',
                          padding: '6px 12px',
                          borderRadius: '5px',
                          fontSize: '12px',
                          fontWeight: '700',
                          cursor: 'pointer'
                        }}
                      >
                        Inspect All 45 Students’ Solutions →
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {/* Other Core Subjects Top Solved Problems */}
          <div style={{ backgroundColor: '#ffffff', borderRadius: '8px', padding: '22px 24px', border: '1px solid #e2e8f0' }}>
            <h3 style={{ margin: '0 0 14px', fontSize: '17px', fontWeight: '800', color: '#0f172a' }}>
              Highlights &amp; Topper Solutions from Stats (F111), ML (F113) &amp; AI (F114) Class Tests (/30)
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '16px' }}>
              {otherSubjectsSampleSolutions.map((item) => (
                <div key={item.code} style={{ backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '8px', padding: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <span style={{ fontSize: '11.5px', fontWeight: '800', color: '#004b93' }}>{item.code}</span>
                    <span style={{ backgroundColor: '#dcfce7', color: '#15803d', padding: '2px 8px', borderRadius: '10px', fontSize: '11px', fontWeight: '800' }}>
                      Rohan: {item.rohanScore}/30
                    </span>
                  </div>
                  <strong style={{ fontSize: '14px', color: '#0f172a', display: 'block', marginBottom: '6px' }}>{item.topProblem}</strong>
                  <p style={{ fontSize: '12.5px', color: '#475569', margin: '0 0 8px', lineHeight: '1.45' }}>{item.problemText}</p>
                  <div style={{ backgroundColor: '#eff6ff', borderLeft: '3px solid #004b93', padding: '8px 10px', fontSize: '12px', color: '#1e3a8a', borderRadius: '4px' }}>
                    <strong>Solved Answer:</strong> {item.solutionSummary}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
