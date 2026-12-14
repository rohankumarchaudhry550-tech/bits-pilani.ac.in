import React, { useState, useMemo, useEffect } from 'react';
import {
  FaCheckCircle,
  FaTimesCircle,
  FaClock,
  FaPlay,
  FaRedo,
  FaClipboardCheck,
  FaListOl,
  FaPenFancy,
  FaTrophy,
  FaArrowLeft,
  FaArrowRight,
  FaBookmark,
  FaEraser,
  FaPaperPlane,
  FaChartBar,
  FaEye,
  FaEyeSlash
} from 'react-icons/fa';
import {
  mockTestPresets,
  objectiveMcqBank,
  practiceQuestionsBank
} from '../data/mockTestAndPracticeData';

const LETTERS = ['A', 'B', 'C', 'D'];

function formatTimer(totalSec) {
  const s = Math.max(0, totalSec);
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}m : ${String(secs).padStart(2, '0')}s`;
}

export default function ExamPrepMockTestSection() {
  const [prepMode, setPrepMode] = useState('mcq'); // 'mcq' | 'mock' | 'practice'

  // 1. Objective MCQ Drill State
  const [dayFilter, setDayFilter] = useState('ALL');
  const [subjectFilter, setSubjectFilter] = useState('ALL');
  const [diffFilter, setDiffFilter] = useState('ALL');
  const [mcqSelected, setMcqSelected] = useState({}); // { [id]: idx }

  // 2. Timed Mock Test CBT State
  const [activePreset, setActivePreset] = useState(null);
  const [mockStage, setMockStage] = useState('select'); // 'select' | 'running' | 'result'
  const [mockSecondsLeft, setMockSecondsLeft] = useState(0);
  const [mockInitialSeconds, setMockInitialSeconds] = useState(0);
  const [mockQIdx, setMockQIdx] = useState(0);
  const [mockAnswers, setMockAnswers] = useState({});
  const [mockReview, setMockReview] = useState({});
  const [mockVisited, setMockVisited] = useState({ 0: true });

  // 3. Practice Subjective Questions State
  const [pracDayFilter, setPracDayFilter] = useState('ALL');
  const [pracSubjFilter, setPracSubjFilter] = useState('ALL');
  const [openSolutions, setOpenSolutions] = useState({});
  const [scratchpad, setScratchpad] = useState({});

  const filteredMcqs = useMemo(() => {
    return objectiveMcqBank.filter((q) => {
      if (dayFilter !== 'ALL' && q.dayTag !== dayFilter) return false;
      if (subjectFilter !== 'ALL' && q.subjectCode !== subjectFilter) return false;
      if (diffFilter !== 'ALL' && q.difficulty !== diffFilter) return false;
      return true;
    });
  }, [dayFilter, subjectFilter, diffFilter]);

  const mcqStats = useMemo(() => {
    let attempted = 0;
    let correct = 0;
    filteredMcqs.forEach((q) => {
      if (mcqSelected[q.id] !== undefined) {
        attempted++;
        if (mcqSelected[q.id] === q.correctIndex) correct++;
      }
    });
    const accuracy = attempted > 0 ? ((correct / attempted) * 100).toFixed(1) : '0.0';
    return { attempted, correct, total: filteredMcqs.length, accuracy };
  }, [filteredMcqs, mcqSelected]);

  const activeMockQuestions = useMemo(() => {
    if (!activePreset) return [];
    return objectiveMcqBank.filter((q) => activePreset.subjectFilter.includes(q.subjectCode));
  }, [activePreset]);

  // Countdown tick for active mock test
  useEffect(() => {
    if (prepMode !== 'mock' || mockStage !== 'running') return undefined;
    const id = setInterval(() => {
      setMockSecondsLeft((prev) => {
        if (prev <= 1) {
          setMockStage('result');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [prepMode, mockStage]);

  const startMockTest = (preset) => {
    const secs = preset.durationMinutes * 60;
    setActivePreset(preset);
    setMockInitialSeconds(secs);
    setMockSecondsLeft(secs);
    setMockQIdx(0);
    setMockAnswers({});
    setMockReview({});
    setMockVisited({ 0: true });
    setMockStage('running');
  };

  const goToMockQ = (idx) => {
    setMockQIdx(idx);
    setMockVisited((prev) => ({ ...prev, [idx]: true }));
  };

  const mockResultMetrics = useMemo(() => {
    if (!activePreset || activeMockQuestions.length === 0) return null;
    let correct = 0;
    let wrong = 0;
    let unattempted = 0;
    const perSubject = {};

    activeMockQuestions.forEach((q) => {
      if (!perSubject[q.subjectCode]) {
        perSubject[q.subjectCode] = { code: q.subjectCode, total: 0, correct: 0 };
      }
      perSubject[q.subjectCode].total++;
      const sel = mockAnswers[q.id];
      if (sel === undefined) {
        unattempted++;
      } else if (sel === q.correctIndex) {
        correct++;
        perSubject[q.subjectCode].correct++;
      } else {
        wrong++;
      }
    });

    const maxMarks = activeMockQuestions.reduce((acc, q) => acc + q.marks, 0);
    const scoredMarks = activeMockQuestions.reduce(
      (acc, q) => (mockAnswers[q.id] === q.correctIndex ? acc + q.marks : acc),
      0
    );
    const pct = maxMarks > 0 ? ((scoredMarks / maxMarks) * 100).toFixed(1) : '0.0';
    const timeUsed = Math.max(0, mockInitialSeconds - mockSecondsLeft);
    return {
      correct,
      wrong,
      unattempted,
      maxMarks,
      scoredMarks,
      pct,
      timeUsed,
      perSubject: Object.values(perSubject)
    };
  }, [activePreset, activeMockQuestions, mockAnswers, mockInitialSeconds, mockSecondsLeft]);

  const filteredPractice = useMemo(() => {
    return practiceQuestionsBank.filter((p) => {
      if (pracDayFilter !== 'ALL' && p.dayTag !== pracDayFilter) return false;
      if (pracSubjFilter !== 'ALL' && p.subjectCode !== pracSubjFilter) return false;
      return true;
    });
  }, [pracDayFilter, pracSubjFilter]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', minWidth: 0 }}>
      {/* Unified BITS Pilani Prep Header Banner */}
      <div
        style={{
          background: 'linear-gradient(135deg, #13162f 0%, #211d70 72%, #2b268f 100%)',
          borderBottom: '3px solid #fcb900',
          borderRadius: '8px',
          padding: '24px 28px',
          color: '#ffffff',
          boxShadow: 'var(--shadow-md)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px'
        }}
      >
        <div style={{ flex: '1 1 520px' }}>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
            <span style={{ backgroundColor: '#fcb900', color: '#13162f', padding: '3px 10px', borderRadius: '4px', fontSize: '11px', fontWeight: '800', textTransform: 'uppercase' }}>
              14 &amp; 15 Dec 2026 Preparation Hub
            </span>
            <span style={{ backgroundColor: 'rgba(255,255,255,0.16)', color: '#ffffff', padding: '3px 10px', borderRadius: '4px', fontSize: '11px', fontWeight: '700' }}>
              40 Objective MCQs • 7 Timed Mock Tests • 12 Worked Practice Problems
            </span>
          </div>
          <h2 style={{ margin: '0 0 6px', fontSize: '23px', fontWeight: '700', color: '#ffffff' }}>
            Exam Preparation: Objective MCQs, Timed Mock Tests &amp; Practice Bank
          </h2>
          <p style={{ margin: 0, fontSize: '13.5px', color: '#dbeafe', lineHeight: '1.5' }}>
            Targeted Day 1 (<strong>14 Dec Today: Maths F112 + ML F113</strong>) &amp; Day 2 (<strong>15 Dec Tomorrow: Stats F111 + AI F114</strong>) preparation with instant MCQ explanations, live CBT timed mock simulator, and handwritten practice solutions.
          </p>
        </div>

        <div style={{ backgroundColor: 'rgba(255,255,255,0.1)', border: '1.5px solid #fcb900', borderRadius: '6px', padding: '12px 18px', textAlign: 'center', minWidth: '180px' }}>
          <div style={{ fontSize: '11px', color: '#fcb900', fontWeight: '800', textTransform: 'uppercase' }}>Live MCQ Accuracy</div>
          <div style={{ fontSize: '24px', fontWeight: '900', color: '#ffffff' }}>
            {mcqStats.correct} / {mcqStats.attempted}
          </div>
          <div style={{ fontSize: '11.5px', color: '#dbeafe', fontWeight: '600' }}>{mcqStats.accuracy}% Accuracy</div>
        </div>
      </div>

      {/* Mode Switcher Tabs (Unified BITS Theme) */}
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', borderBottom: '2px solid #e2e8f0', paddingBottom: '12px' }}>
        {[
          { key: 'mcq', icon: <FaListOl />, label: `Objective MCQ Drill (${objectiveMcqBank.length} Questions)` },
          { key: 'mock', icon: <FaClock />, label: `Timed Mock Test CBT (${mockTestPresets.length} Tests)` },
          { key: 'practice', icon: <FaPenFancy />, label: `Practice Problems & Handwritten Solutions (${practiceQuestionsBank.length})` }
        ].map((t) => {
          const active = prepMode === t.key;
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => setPrepMode(t.key)}
              style={{
                padding: '10px 18px',
                borderRadius: '4px',
                border: active ? '2px solid #211d70' : '1px solid #d8dbe4',
                borderBottom: active ? '3px solid #fcb900' : '1px solid #d8dbe4',
                backgroundColor: active ? '#211d70' : '#ffffff',
                color: active ? '#ffffff' : '#333333',
                fontWeight: '700',
                fontSize: '13.5px',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <span style={{ color: active ? '#fcb900' : '#211d70', display: 'inline-flex' }}>{t.icon}</span>
              {t.label}
            </button>
          );
        })}
      </div>

      {/* ===================== MODE 1: OBJECTIVE MCQ DRILL ===================== */}
      {prepMode === 'mcq' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '6px',
              border: '1px solid #e5e5e7',
              padding: '16px 20px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '12px'
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }}>
                <span style={{ fontSize: '12px', fontWeight: '700', color: '#475569' }}>Prep Day:</span>
                {['ALL', '14 Dec (Today)', '15 Dec (Tomorrow)'].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDayFilter(d)}
                    style={{
                      padding: '5px 11px',
                      borderRadius: '4px',
                      border: dayFilter === d ? '1.5px solid #211d70' : '1px solid #cbd5e1',
                      backgroundColor: dayFilter === d ? '#211d70' : '#ffffff',
                      color: dayFilter === d ? '#ffffff' : '#333333',
                      fontSize: '12px',
                      fontWeight: '700',
                      cursor: 'pointer'
                    }}
                  >
                    {d === 'ALL' ? 'Both Days (14 & 15 Dec)' : d}
                  </button>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }}>
                <span style={{ fontSize: '12px', fontWeight: '700', color: '#475569' }}>Subject:</span>
                {['ALL', 'BITS F112', 'BITS F113', 'BITS F111', 'BITS F114'].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSubjectFilter(s)}
                    style={{
                      padding: '5px 11px',
                      borderRadius: '4px',
                      border: subjectFilter === s ? '1.5px solid #211d70' : '1px solid #cbd5e1',
                      backgroundColor: subjectFilter === s ? '#f4f6fb' : '#ffffff',
                      color: subjectFilter === s ? '#211d70' : '#475569',
                      fontSize: '12px',
                      fontWeight: '700',
                      cursor: 'pointer'
                    }}
                  >
                    {s === 'ALL' ? 'All 4 Subjects' : s}
                  </button>
                ))}

                <span style={{ fontSize: '12px', fontWeight: '700', color: '#475569', marginLeft: '6px' }}>Level:</span>
                {['ALL', 'Easy', 'Moderate', 'Hard'].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setDiffFilter(lvl)}
                    style={{
                      padding: '5px 10px',
                      borderRadius: '4px',
                      border: diffFilter === lvl ? '1.5px solid #e31e24' : '1px solid #cbd5e1',
                      backgroundColor: diffFilter === lvl ? '#fef2f2' : '#ffffff',
                      color: diffFilter === lvl ? '#e31e24' : '#475569',
                      fontSize: '12px',
                      fontWeight: '700',
                      cursor: 'pointer'
                    }}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMcqSelected({})}
              style={{
                padding: '8px 14px',
                borderRadius: '4px',
                border: '1px solid #211d70',
                backgroundColor: '#ffffff',
                color: '#211d70',
                fontSize: '12px',
                fontWeight: '700',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <FaRedo /> Reset All Attempts
            </button>
          </div>

          {/* MCQ Question List */}
          {filteredMcqs.map((q, idx) => {
            const chosen = mcqSelected[q.id];
            const isAnswered = chosen !== undefined;
            const isCorrect = chosen === q.correctIndex;
            return (
              <div
                key={q.id}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '6px',
                  border: '1px solid #e5e5e7',
                  borderLeft: `5px solid ${!isAnswered ? '#211d70' : isCorrect ? '#16a34a' : '#e31e24'}`,
                  padding: '20px 24px',
                  boxShadow: 'var(--shadow-sm)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                  <div style={{ display: 'flex', gap: '7px', flexWrap: 'wrap', alignItems: 'center' }}>
                    <span style={{ backgroundColor: '#211d70', color: '#fcb900', padding: '3px 9px', borderRadius: '4px', fontSize: '11.5px', fontWeight: '800' }}>
                      MCQ #{idx + 1} • {q.subjectCode}
                    </span>
                    <span style={{ backgroundColor: '#f4f6fb', color: '#211d70', border: '1px solid #d8dbe4', padding: '3px 9px', borderRadius: '4px', fontSize: '11px', fontWeight: '700' }}>
                      {q.dayTag}
                    </span>
                    <span style={{ backgroundColor: '#fef3c7', color: '#92400e', padding: '3px 9px', borderRadius: '4px', fontSize: '11px', fontWeight: '700' }}>
                      {q.pyqTag}
                    </span>
                  </div>
                  <span style={{ fontSize: '12px', fontWeight: '800', color: q.difficulty === 'Hard' ? '#e31e24' : '#475569' }}>
                    {q.difficulty} • +{q.marks} Marks
                  </span>
                </div>

                <div style={{ fontSize: '14.5px', fontWeight: '600', color: '#13162f', lineHeight: '1.55' }}>
                  {q.question}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '10px' }}>
                  {q.options.map((opt, oIdx) => {
                    const isThisChosen = chosen === oIdx;
                    const isRightOpt = oIdx === q.correctIndex;
                    let border = '1px solid #cbd5e1';
                    let bg = '#ffffff';
                    let badgeBg = '#f1f5f9';
                    let badgeColor = '#334155';

                    if (isAnswered) {
                      if (isRightOpt) {
                        border = '2px solid #16a34a';
                        bg = '#f0fdf4';
                        badgeBg = '#16a34a';
                        badgeColor = '#ffffff';
                      } else if (isThisChosen) {
                        border = '2px solid #e31e24';
                        bg = '#fef2f2';
                        badgeBg = '#e31e24';
                        badgeColor = '#ffffff';
                      }
                    }

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() => setMcqSelected((prev) => ({ ...prev, [q.id]: oIdx }))}
                        style={{
                          textAlign: 'left',
                          padding: '11px 14px',
                          borderRadius: '4px',
                          border,
                          backgroundColor: bg,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          fontSize: '13px',
                          color: '#13162f',
                          fontWeight: isAnswered && (isRightOpt || isThisChosen) ? '700' : '500'
                        }}
                      >
                        <span style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: badgeBg, color: badgeColor, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '11.5px', fontWeight: '800', flexShrink: 0 }}>
                          {LETTERS[oIdx]}
                        </span>
                        <span style={{ flex: 1 }}>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <div style={{ backgroundColor: isCorrect ? '#f0fdf4' : '#fffbeb', border: `1px solid ${isCorrect ? '#86efac' : '#fde68a'}`, borderRadius: '4px', padding: '12px 14px', fontSize: '13px', color: '#13162f', lineHeight: '1.55' }}>
                    <div style={{ fontWeight: '800', color: isCorrect ? '#15803d' : '#b45309', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      {isCorrect ? <FaCheckCircle /> : <FaTimesCircle />}
                      {isCorrect
                        ? `Correct! (+${q.marks} Marks)`
                        : `Incorrect — Correct Option is (${LETTERS[q.correctIndex]})`}
                    </div>
                    <div><strong>Worked Explanation:</strong> {q.explanation}</div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ===================== MODE 2: TIMED MOCK TEST CBT SIMULATOR ===================== */}
      {prepMode === 'mock' && mockStage === 'select' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '16px' }}>
          {mockTestPresets.map((preset) => {
            const count = objectiveMcqBank.filter((q) => preset.subjectFilter.includes(q.subjectCode)).length;
            return (
              <div
                key={preset.id}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '6px',
                  border: '1px solid #e5e5e7',
                  borderTop: `4px solid ${preset.id.startsWith('day') || preset.id === 'grand_mock' ? '#e31e24' : '#211d70'}`,
                  padding: '20px',
                  boxShadow: 'var(--shadow-sm)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '14px'
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span style={{ backgroundColor: '#211d70', color: '#fcb900', padding: '3px 9px', borderRadius: '4px', fontSize: '11px', fontWeight: '800' }}>
                      {preset.dayTag}
                    </span>
                    <span style={{ fontSize: '11.5px', fontWeight: '700', color: '#475569' }}>
                      {count} MCQs • {preset.durationMinutes} Mins
                    </span>
                  </div>
                  <h3 style={{ margin: '0 0 6px', fontSize: '16.5px', fontWeight: '700', color: '#13162f' }}>
                    {preset.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: '12.5px', color: '#475569', lineHeight: '1.5' }}>
                    {preset.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => startMockTest(preset)}
                  style={{
                    width: '100%',
                    padding: '10px 16px',
                    backgroundColor: '#211d70',
                    borderBottom: '3px solid #fcb900',
                    color: '#ffffff',
                    borderTop: 'none',
                    borderLeft: 'none',
                    borderRight: 'none',
                    borderRadius: '4px',
                    fontSize: '13px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '7px'
                  }}
                >
                  <FaPlay /> Start Timed Mock Test →
                </button>
              </div>
            );
          })}
        </div>
      )}

      {prepMode === 'mock' && mockStage === 'running' && activePreset && activeMockQuestions.length > 0 && (() => {
        const currentQ = activeMockQuestions[mockQIdx] || activeMockQuestions[0];
        return (
          <div style={{ backgroundColor: '#ffffff', borderRadius: '6px', border: '1px solid #d8dbe4', overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
            {/* Mock CBT Header */}
            <div style={{ backgroundColor: '#13162f', borderBottom: '3px solid #fcb900', color: '#ffffff', padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <div style={{ fontSize: '11px', color: '#fcb900', fontWeight: '800', textTransform: 'uppercase' }}>
                  Timed Mock CBT Mode • {activePreset.dayTag}
                </div>
                <strong style={{ fontSize: '15.5px' }}>{activePreset.title}</strong>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ backgroundColor: '#e31e24', padding: '5px 12px', borderRadius: '4px', fontFamily: 'monospace', fontWeight: '800', fontSize: '13.5px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <FaClock /> {formatTimer(mockSecondsLeft)}
                </span>
                <button
                  type="button"
                  onClick={() => setMockStage('result')}
                  style={{ backgroundColor: '#16a34a', color: '#ffffff', border: 'none', padding: '7px 14px', borderRadius: '4px', fontWeight: '800', fontSize: '12.5px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                >
                  <FaPaperPlane /> Submit Test
                </button>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 290px' }} className="dashboard_grid">
              {/* Question Canvas */}
              <div style={{ padding: '22px 24px', borderRight: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                  <span style={{ backgroundColor: '#211d70', color: '#ffffff', padding: '4px 10px', borderRadius: '4px', fontSize: '12px', fontWeight: '800' }}>
                    Question {mockQIdx + 1} of {activeMockQuestions.length} • {currentQ.subjectCode}
                  </span>
                  <span style={{ fontSize: '12px', fontWeight: '700', color: '#475569' }}>
                    +{currentQ.marks} Marks ({currentQ.difficulty})
                  </span>
                </div>

                <div style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '16px', fontSize: '15px', fontWeight: '600', color: '#13162f', lineHeight: '1.6' }}>
                  {currentQ.question}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {currentQ.options.map((opt, oIdx) => {
                    const selected = mockAnswers[currentQ.id] === oIdx;
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() => setMockAnswers((prev) => ({ ...prev, [currentQ.id]: oIdx }))}
                        style={{
                          textAlign: 'left',
                          padding: '12px 16px',
                          borderRadius: '4px',
                          border: selected ? '2px solid #211d70' : '1px solid #cbd5e1',
                          backgroundColor: selected ? '#f4f6fb' : '#ffffff',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          fontSize: '13.5px',
                          fontWeight: selected ? '700' : '500',
                          color: '#13162f',
                          cursor: 'pointer'
                        }}
                      >
                        <span style={{ width: '26px', height: '26px', borderRadius: '50%', backgroundColor: selected ? '#211d70' : '#f1f5f9', color: selected ? '#ffffff' : '#334155', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '12px', flexShrink: 0 }}>
                          {LETTERS[oIdx]}
                        </span>
                        {opt}
                      </button>
                    );
                  })}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', borderTop: '1px solid #e2e8f0', paddingTop: '14px' }}>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      type="button"
                      disabled={mockQIdx === 0}
                      onClick={() => goToMockQ(mockQIdx - 1)}
                      style={{ padding: '8px 14px', borderRadius: '4px', border: '1px solid #cbd5e1', backgroundColor: '#ffffff', color: mockQIdx === 0 ? '#cbd5e1' : '#13162f', fontWeight: '700', fontSize: '12.5px', cursor: mockQIdx === 0 ? 'not-allowed' : 'pointer', display: 'inline-flex', alignItems: 'center', gap: '5px' }}
                    >
                      <FaArrowLeft /> Prev
                    </button>
                    <button
                      type="button"
                      onClick={() => setMockAnswers((prev) => { const n = { ...prev }; delete n[currentQ.id]; return n; })}
                      style={{ padding: '8px 14px', borderRadius: '4px', border: '1px solid #fecaca', backgroundColor: '#fef2f2', color: '#e31e24', fontWeight: '700', fontSize: '12.5px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '5px' }}
                    >
                      <FaEraser /> Clear
                    </button>
                  </div>

                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      type="button"
                      onClick={() => {
                        setMockReview((prev) => ({ ...prev, [currentQ.id]: true }));
                        if (mockQIdx < activeMockQuestions.length - 1) goToMockQ(mockQIdx + 1);
                      }}
                      style={{ padding: '8px 14px', borderRadius: '4px', border: '1px solid #211d70', backgroundColor: '#f4f6fb', color: '#211d70', fontWeight: '700', fontSize: '12.5px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '5px' }}
                    >
                      <FaBookmark /> Review &amp; Next
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (mockQIdx < activeMockQuestions.length - 1) {
                          goToMockQ(mockQIdx + 1);
                        } else {
                          setMockStage('result');
                        }
                      }}
                      style={{ padding: '8px 18px', borderRadius: '4px', border: 'none', backgroundColor: '#211d70', color: '#ffffff', fontWeight: '700', fontSize: '12.5px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '5px' }}
                    >
                      {mockQIdx < activeMockQuestions.length - 1 ? <>Save &amp; Next <FaArrowRight /></> : 'Finish & Grade'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Palette Sidebar */}
              <div style={{ backgroundColor: '#f8fafc', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <strong style={{ fontSize: '13px', color: '#211d70' }}>Mock Question Palette</strong>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '6px' }}>
                  {activeMockQuestions.map((q, idx) => {
                    const ans = mockAnswers[q.id] !== undefined;
                    const rev = mockReview[q.id];
                    const vis = mockVisited[idx];
                    let bg = '#ffffff';
                    let color = '#334155';
                    if (ans && rev) { bg = '#fcb900'; color = '#13162f'; }
                    else if (ans) { bg = '#16a34a'; color = '#ffffff'; }
                    else if (rev) { bg = '#211d70'; color = '#ffffff'; }
                    else if (vis) { bg = '#e31e24'; color = '#ffffff'; }
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => goToMockQ(idx)}
                        style={{
                          height: '32px',
                          borderRadius: '4px',
                          border: mockQIdx === idx ? '2px solid #13162f' : '1px solid #cbd5e1',
                          backgroundColor: bg,
                          color,
                          fontWeight: '800',
                          fontSize: '12px',
                          cursor: 'pointer'
                        }}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
                <div style={{ fontSize: '11px', color: '#475569', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', borderTop: '1px solid #e2e8f0', paddingTop: '10px' }}>
                  <span>Green = Answered</span>
                  <span>Red = Visited</span>
                  <span>Gold/Navy = Review</span>
                  <span>White = Unvisited</span>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {prepMode === 'mock' && mockStage === 'result' && activePreset && mockResultMetrics && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ backgroundColor: '#ffffff', borderRadius: '6px', border: '1px solid #e5e5e7', borderTop: '5px solid #211d70', padding: '26px', boxShadow: 'var(--shadow-md)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '18px' }}>
              <div>
                <span style={{ backgroundColor: '#fcb900', color: '#13162f', padding: '3px 10px', borderRadius: '4px', fontSize: '11px', fontWeight: '800', textTransform: 'uppercase' }}>
                  Mock Test Scorecard &amp; Analytics
                </span>
                <h3 style={{ margin: '6px 0 2px', fontSize: '20px', fontWeight: '700', color: '#13162f' }}>
                  {activePreset.title}
                </h3>
                <div style={{ fontSize: '12.5px', color: '#475569' }}>
                  Time Taken: {formatTimer(mockResultMetrics.timeUsed)}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => startMockTest(activePreset)}
                  style={{ padding: '9px 16px', backgroundColor: '#211d70', color: '#ffffff', border: 'none', borderRadius: '4px', fontWeight: '700', fontSize: '12.5px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                >
                  <FaRedo /> Re-Attempt Test
                </button>
                <button
                  type="button"
                  onClick={() => setMockStage('select')}
                  style={{ padding: '9px 16px', backgroundColor: '#ffffff', color: '#211d70', border: '1px solid #211d70', borderRadius: '4px', fontWeight: '700', fontSize: '12.5px', cursor: 'pointer' }}
                >
                  Choose Another Mock
                </button>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '12px', marginBottom: '18px' }}>
              <div style={{ backgroundColor: '#f4f6fb', border: '1px solid #d8dbe4', padding: '14px', borderRadius: '6px' }}>
                <div style={{ fontSize: '11px', color: '#211d70', fontWeight: '700', textTransform: 'uppercase' }}>Final Score</div>
                <div style={{ fontSize: '24px', fontWeight: '900', color: '#211d70' }}>{mockResultMetrics.scoredMarks} / {mockResultMetrics.maxMarks}</div>
              </div>
              <div style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', padding: '14px', borderRadius: '6px' }}>
                <div style={{ fontSize: '11px', color: '#15803d', fontWeight: '700', textTransform: 'uppercase' }}>Percentage</div>
                <div style={{ fontSize: '24px', fontWeight: '900', color: '#16a34a' }}>{mockResultMetrics.pct}%</div>
              </div>
              <div style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', padding: '14px', borderRadius: '6px' }}>
                <div style={{ fontSize: '11px', color: '#475569', fontWeight: '700', textTransform: 'uppercase' }}>Correct / Wrong / Skip</div>
                <div style={{ fontSize: '18px', fontWeight: '800', color: '#13162f', marginTop: '4px' }}>
                  <span style={{ color: '#16a34a' }}>{mockResultMetrics.correct}✓</span> /{' '}
                  <span style={{ color: '#e31e24' }}>{mockResultMetrics.wrong}✗</span> /{' '}
                  <span style={{ color: '#64748b' }}>{mockResultMetrics.unattempted}–</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '10px' }}>
              {mockResultMetrics.perSubject.map((sub) => (
                <div key={sub.code} style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderLeft: '4px solid #211d70', padding: '10px 14px', borderRadius: '4px' }}>
                  <div style={{ fontSize: '12px', fontWeight: '800', color: '#211d70', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <FaChartBar /> {sub.code}
                  </div>
                  <div style={{ fontSize: '15px', fontWeight: '800', color: '#13162f', marginTop: '2px' }}>
                    {sub.correct} / {sub.total} Correct
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Complete Answer Key & Explanations Review */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {activeMockQuestions.map((q, idx) => {
              const sel = mockAnswers[q.id];
              const ok = sel === q.correctIndex;
              return (
                <div key={q.id} style={{ backgroundColor: '#ffffff', borderRadius: '6px', border: '1px solid #e2e8f0', borderLeft: `4px solid ${sel === undefined ? '#94a3b8' : ok ? '#16a34a' : '#e31e24'}`, padding: '16px 20px' }}>
                  <div style={{ fontSize: '12px', fontWeight: '800', color: ok ? '#15803d' : sel === undefined ? '#475569' : '#e31e24', marginBottom: '4px' }}>
                    Q{idx + 1} ({q.subjectCode}) — {ok ? `CORRECT (+${q.marks}M)` : sel === undefined ? 'UNATTEMPTED (0M)' : `WRONG (Selected ${LETTERS[sel]}, Correct ${LETTERS[q.correctIndex]})`}
                  </div>
                  <div style={{ fontSize: '13.5px', fontWeight: '600', color: '#13162f', marginBottom: '8px' }}>{q.question}</div>
                  <div style={{ fontSize: '12.5px', color: '#1e3a8a', backgroundColor: '#f8fafc', padding: '10px 12px', borderRadius: '4px', border: '1px solid #e2e8f0' }}>
                    <strong>Correct Answer ({LETTERS[q.correctIndex]}):</strong> {q.options[q.correctIndex]}
                    <div style={{ marginTop: '4px', color: '#334155' }}><strong>Explanation:</strong> {q.explanation}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ===================== MODE 3: SUBJECTIVE & NUMERICAL PRACTICE QUESTIONS ===================== */}
      {prepMode === 'practice' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ backgroundColor: '#ffffff', borderRadius: '6px', border: '1px solid #e5e5e7', padding: '14px 20px', display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', fontWeight: '700', color: '#475569' }}>Practice Day:</span>
            {['ALL', '14 Dec (Today)', '15 Dec (Tomorrow)'].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setPracDayFilter(d)}
                style={{ padding: '5px 11px', borderRadius: '4px', border: pracDayFilter === d ? '1.5px solid #211d70' : '1px solid #cbd5e1', backgroundColor: pracDayFilter === d ? '#211d70' : '#ffffff', color: pracDayFilter === d ? '#ffffff' : '#333333', fontSize: '12px', fontWeight: '700', cursor: 'pointer' }}
              >
                {d === 'ALL' ? 'All Days' : d}
              </button>
            ))}

            <span style={{ fontSize: '12px', fontWeight: '700', color: '#475569', marginLeft: '6px' }}>Subject:</span>
            {['ALL', 'BITS F112', 'BITS F113', 'BITS F111', 'BITS F114'].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setPracSubjFilter(s)}
                style={{ padding: '5px 11px', borderRadius: '4px', border: pracSubjFilter === s ? '1.5px solid #211d70' : '1px solid #cbd5e1', backgroundColor: pracSubjFilter === s ? '#f4f6fb' : '#ffffff', color: pracSubjFilter === s ? '#211d70' : '#475569', fontSize: '12px', fontWeight: '700', cursor: 'pointer' }}
              >
                {s === 'ALL' ? 'All Subjects' : s}
              </button>
            ))}
          </div>

          {filteredPractice.map((p, idx) => {
            const isOpen = Boolean(openSolutions[p.id]);
            return (
              <div
                key={p.id}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '6px',
                  border: '1px solid #e5e5e7',
                  borderLeft: '5px solid #211d70',
                  padding: '20px 24px',
                  boxShadow: 'var(--shadow-sm)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                    <span style={{ backgroundColor: '#211d70', color: '#fcb900', padding: '3px 9px', borderRadius: '4px', fontSize: '11.5px', fontWeight: '800' }}>
                      Practice #{idx + 1} • {p.subjectCode}
                    </span>
                    <span style={{ backgroundColor: '#f4f6fb', color: '#211d70', border: '1px solid #d8dbe4', padding: '3px 9px', borderRadius: '4px', fontSize: '11px', fontWeight: '700' }}>
                      {p.dayTag} • {p.topic}
                    </span>
                  </div>
                  <span style={{ fontSize: '12px', fontWeight: '800', color: '#e31e24' }}>[{p.marks} Marks]</span>
                </div>

                <div style={{ fontSize: '14.5px', fontWeight: '600', color: '#13162f', whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>
                  {p.question}
                </div>

                <textarea
                  rows={3}
                  value={scratchpad[p.id] || ''}
                  onChange={(e) => setScratchpad((prev) => ({ ...prev, [p.id]: e.target.value }))}
                  placeholder="Optional: Draft your steps or final numerical answer here before revealing solution..."
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '4px', border: '1px solid #cbd5e1', fontSize: '13px', fontFamily: "'Kalam', cursive, sans-serif", color: '#1e3a8a' }}
                />

                <div>
                  <button
                    type="button"
                    onClick={() => setOpenSolutions((prev) => ({ ...prev, [p.id]: !prev[p.id] }))}
                    style={{
                      padding: '8px 16px',
                      borderRadius: '4px',
                      border: 'none',
                      backgroundColor: isOpen ? '#13162f' : '#211d70',
                      color: '#ffffff',
                      fontWeight: '700',
                      fontSize: '12.5px',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '7px'
                    }}
                  >
                    {isOpen ? <FaEyeSlash /> : <FaEye />}
                    {isOpen ? 'Hide Step-by-Step Handwritten Solution' : 'Show Step-by-Step Handwritten Solution'}
                  </button>
                </div>

                {isOpen && (
                  <div className="handwritten_paper handwritten_font" style={{ borderRadius: '6px', padding: '18px 20px' }}>
                    <div className="handwritten_binder_holes" aria-hidden="true">
                      <span className="handwritten_hole" />
                      <span className="handwritten_hole" />
                      <span className="handwritten_hole" />
                    </div>
                    <div style={{ fontSize: '17px', fontWeight: '700', color: '#991b1b', marginBottom: '8px' }}>
                      Handwritten Solution Steps:
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '10px' }}>
                      {p.steps.map((st, sIdx) => (
                        <div key={sIdx} style={{ fontSize: '15.5px', color: '#1e3a8a', borderLeft: '3px solid #1e3a8a', paddingLeft: '10px', lineHeight: '1.55' }}>
                          {st}
                        </div>
                      ))}
                    </div>
                    <div style={{ backgroundColor: '#f0fdf4', border: '1.5px solid #86efac', padding: '10px 14px', borderRadius: '4px', fontSize: '16px', color: '#15803d', fontWeight: '700' }}>
                      ✓ Final Answer: {p.finalAnswer}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
