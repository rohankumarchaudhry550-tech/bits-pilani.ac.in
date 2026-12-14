import React, { useState, useMemo, useEffect } from 'react';
import {
  FaCheckCircle,
  FaTimesCircle,
  FaClock,
  FaPlay,
  FaRedo,
  FaListOl,
  FaPenFancy,
  FaArrowLeft,
  FaArrowRight,
  FaBookmark,
  FaEraser,
  FaPaperPlane,
  FaChartBar,
  FaEye,
  FaEyeSlash,
  FaLaptopCode,
  FaGraduationCap
} from 'react-icons/fa';
import {
  practicalMockPresets,
  practicalMcqBank,
  practicalPracticeBank
} from '../data/practicalPrepData';
import {
  finalExamSubjects,
  finalExamMcqBank,
  finalTheoryPracticeBank
} from '../data/finalExamMockTestsData';

const LETTERS = ['A', 'B', 'C', 'D'];

function formatTimer(totalSec) {
  const s = Math.max(0, totalSec);
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}m : ${String(secs).padStart(2, '0')}s`;
}

export default function ExamPrepMockTestSection() {
  // Separation: 'final_exam' | 'practical'
  const [prepTrack, setPrepTrack] = useState('final_exam');
  // Sub-mode: 'mocks' | 'mcq_drill' | 'subjective_practice'
  const [subMode, setSubMode] = useState('mocks');

  // Final Exam Subject & Filters
  const [selectedSubjectCode, setSelectedSubjectCode] = useState('BITS F112');
  const [drillMockNum, setDrillMockNum] = useState('ALL');
  const [drillDiff, setDrillDiff] = useState('ALL');
  const [mcqSelected, setMcqSelected] = useState({});

  // Timed Mock CBT State (works cleanly for BOTH Practical Mocks & Final Subject Mocks 1..5)
  const [activeMockMeta, setActiveMockMeta] = useState(null);
  const [mockQuestions, setMockQuestions] = useState([]);
  const [mockStage, setMockStage] = useState('select'); // 'select' | 'running' | 'result'
  const [mockSecondsLeft, setMockSecondsLeft] = useState(0);
  const [mockInitialSeconds, setMockInitialSeconds] = useState(0);
  const [mockQIdx, setMockQIdx] = useState(0);
  const [mockAnswers, setMockAnswers] = useState({});
  const [mockReview, setMockReview] = useState({});
  const [mockVisited, setMockVisited] = useState({ 0: true });

  // Subjective Practice UI state
  const [openSolutions, setOpenSolutions] = useState({});
  const [scratchpad, setScratchpad] = useState({});
  const [pracSubjectFilter, setPracSubjectFilter] = useState('ALL');

  const switchTrack = (nextTrack) => {
    setPrepTrack(nextTrack);
    setMockStage('select');
    setActiveMockMeta(null);
    setMcqSelected({});
  };

  useEffect(() => {
    if (subMode !== 'mocks' || mockStage !== 'running') return undefined;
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
  }, [subMode, mockStage]);

  const startMockSession = (meta, questions) => {
    const secs = (meta.durationMinutes || 20) * 60;
    setActiveMockMeta(meta);
    setMockQuestions(questions);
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

  const currentSubjectObj = useMemo(
    () => finalExamSubjects.find((s) => s.code === selectedSubjectCode) || finalExamSubjects[0],
    [selectedSubjectCode]
  );

  // Instant Objective MCQ Drill Filtering
  const filteredDrillMcqs = useMemo(() => {
    if (prepTrack === 'practical') {
      return practicalMcqBank.filter((q) => {
        if (drillMockNum !== 'ALL' && String(q.mockNum) !== drillMockNum) return false;
        if (drillDiff !== 'ALL' && q.difficulty !== drillDiff) return false;
        return true;
      });
    }
    return finalExamMcqBank.filter((q) => {
      if (q.subjectCode !== selectedSubjectCode) return false;
      if (drillMockNum !== 'ALL' && String(q.mockNumber) !== drillMockNum) return false;
      if (drillDiff !== 'ALL' && q.difficulty !== drillDiff) return false;
      return true;
    });
  }, [prepTrack, selectedSubjectCode, drillMockNum, drillDiff]);

  const drillStats = useMemo(() => {
    let attempted = 0;
    let correct = 0;
    filteredDrillMcqs.forEach((q) => {
      if (mcqSelected[q.id] !== undefined) {
        attempted++;
        if (mcqSelected[q.id] === q.correctIndex) correct++;
      }
    });
    const accuracy = attempted > 0 ? ((correct / attempted) * 100).toFixed(1) : '0.0';
    return { attempted, correct, total: filteredDrillMcqs.length, accuracy };
  }, [filteredDrillMcqs, mcqSelected]);

  const mockResultMetrics = useMemo(() => {
    if (!activeMockMeta || mockQuestions.length === 0) return null;
    let correct = 0;
    let wrong = 0;
    let unattempted = 0;
    mockQuestions.forEach((q) => {
      const sel = mockAnswers[q.id];
      if (sel === undefined) unattempted++;
      else if (sel === q.correctIndex) correct++;
      else wrong++;
    });
    const maxMarks = mockQuestions.reduce((acc, q) => acc + q.marks, 0);
    const scoredMarks = mockQuestions.reduce(
      (acc, q) => (mockAnswers[q.id] === q.correctIndex ? acc + q.marks : acc),
      0
    );
    const pct = maxMarks > 0 ? ((scoredMarks / maxMarks) * 100).toFixed(1) : '0.0';
    const timeUsed = Math.max(0, mockInitialSeconds - mockSecondsLeft);
    return { correct, wrong, unattempted, maxMarks, scoredMarks, pct, timeUsed };
  }, [activeMockMeta, mockQuestions, mockAnswers, mockInitialSeconds, mockSecondsLeft]);

  const activePracticeList = useMemo(() => {
    if (prepTrack === 'practical') return practicalPracticeBank;
    return finalTheoryPracticeBank.filter(
      (p) => pracSubjectFilter === 'ALL' || p.subjectCode === pracSubjectFilter
    );
  }, [prepTrack, pracSubjectFilter]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', minWidth: 0 }}>
      {/* Unified BITS Header Banner */}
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
        <div style={{ flex: '1 1 540px' }}>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
            <span style={{ backgroundColor: '#fcb900', color: '#13162f', padding: '3px 10px', borderRadius: '4px', fontSize: '11px', fontWeight: '800', textTransform: 'uppercase' }}>
              Dedicated Practical + Exam Preparation
            </span>
            <span style={{ backgroundColor: 'rgba(255,255,255,0.16)', color: '#ffffff', padding: '3px 10px', borderRadius: '4px', fontSize: '11px', fontWeight: '700' }}>
              2 Practical Mocks + 5 Mock Tests Per Final Subject (20 Tests • 220 Balanced MCQs)
            </span>
          </div>
          <h2 style={{ margin: '0 0 6px', fontSize: '23px', fontWeight: '700', color: '#ffffff' }}>
            Separate Practical Viva Prep &amp; Comprehensive Final Exam Mock Suite
          </h2>
          <p style={{ margin: 0, fontSize: '13.5px', color: '#dbeafe', lineHeight: '1.5' }}>
            Practice separately for your <strong>Practical Capstone Exam (14–15 Dec)</strong> and your <strong>4 Final Theory Subjects (5 Distinct Mock Tests per Subject)</strong> with randomized balanced A/B/C/D answer choices and full step-by-step explanations.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => switchTrack('practical')}
            style={{
              padding: '11px 18px',
              borderRadius: '4px',
              border: prepTrack === 'practical' ? '2px solid #fcb900' : '1px solid rgba(255,255,255,0.35)',
              backgroundColor: prepTrack === 'practical' ? '#fcb900' : 'rgba(255,255,255,0.12)',
              color: prepTrack === 'practical' ? '#13162f' : '#ffffff',
              fontWeight: '800',
              fontSize: '13px',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px'
            }}
          >
            <FaLaptopCode /> Practical Exam Prep (14–15 Dec)
          </button>

          <button
            type="button"
            onClick={() => switchTrack('final_exam')}
            style={{
              padding: '11px 18px',
              borderRadius: '4px',
              border: prepTrack === 'final_exam' ? '2px solid #fcb900' : '1px solid rgba(255,255,255,0.35)',
              backgroundColor: prepTrack === 'final_exam' ? '#fcb900' : 'rgba(255,255,255,0.12)',
              color: prepTrack === 'final_exam' ? '#13162f' : '#ffffff',
              fontWeight: '800',
              fontSize: '13px',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px'
            }}
          >
            <FaGraduationCap /> Final Exam Prep (5 Mocks / Subject)
          </button>
        </div>
      </div>

      {/* FINAL EXAM SUBJECT PICKER (Shown only when prepTrack === 'final_exam' & not mid-test) */}
      {prepTrack === 'final_exam' && !(subMode === 'mocks' && mockStage === 'running') && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
          {finalExamSubjects.map((sub) => {
            const isSel = selectedSubjectCode === sub.code;
            return (
              <button
                key={sub.code}
                type="button"
                onClick={() => {
                  setSelectedSubjectCode(sub.code);
                  setDrillMockNum('ALL');
                  setMockStage('select');
                }}
                style={{
                  textAlign: 'left',
                  padding: '14px 16px',
                  borderRadius: '6px',
                  border: isSel ? '2px solid #211d70' : '1px solid #d8dbe4',
                  borderBottom: isSel ? '3px solid #fcb900' : '1px solid #d8dbe4',
                  backgroundColor: isSel ? '#211d70' : '#ffffff',
                  color: isSel ? '#ffffff' : '#13162f',
                  cursor: 'pointer',
                  boxShadow: 'var(--shadow-sm)',
                  transition: 'all 0.2s'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <span style={{ fontSize: '11.5px', fontWeight: '800', color: isSel ? '#fcb900' : '#211d70' }}>
                    {sub.code}
                  </span>
                  <span style={{ fontSize: '11px', fontWeight: '700', backgroundColor: isSel ? 'rgba(255,255,255,0.16)' : '#f4f6fb', color: isSel ? '#ffffff' : '#211d70', padding: '2px 7px', borderRadius: '4px' }}>
                    5 Mock Tests
                  </span>
                </div>
                <div style={{ fontSize: '14px', fontWeight: '700', marginBottom: '2px' }}>{sub.shortName}</div>
                <div style={{ fontSize: '11px', color: isSel ? '#dbeafe' : '#64748b' }}>
                  Exam: {sub.examDate} • {sub.faculty}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* SUB-MODE TABS */}
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', borderBottom: '2px solid #e2e8f0', paddingBottom: '12px' }}>
        {[
          {
            key: 'mocks',
            icon: <FaClock />,
            label:
              prepTrack === 'practical'
                ? 'Practical Timed Mock Tests (2 Tests • 20 MCQs)'
                : `${selectedSubjectCode}: 5 Distinct Mock Tests (50 MCQs)`
          },
          {
            key: 'mcq_drill',
            icon: <FaListOl />,
            label:
              prepTrack === 'practical'
                ? 'Practical Viva Objective MCQs (Instant Check)'
                : `${selectedSubjectCode} Objective MCQ Drill (Instant Check)`
          },
          {
            key: 'subjective_practice',
            icon: <FaPenFancy />,
            label:
              prepTrack === 'practical'
                ? `Practical Viva Practice Problems (${practicalPracticeBank.length})`
                : `Final Exam Handwritten Practice Bank (${finalTheoryPracticeBank.length})`
          }
        ].map((t) => {
          const active = subMode === t.key;
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => {
                setSubMode(t.key);
                if (t.key === 'mocks' && mockStage === 'result') setMockStage('select');
              }}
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

      {/* ===================== SUB-MODE 1: TIMED MOCK TESTS ===================== */}
      {subMode === 'mocks' && mockStage === 'select' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
          {prepTrack === 'practical'
            ? practicalMockPresets.map((preset) => {
                const qs = practicalMcqBank.filter((q) => q.mockNum === preset.mockNum);
                return (
                  <div
                    key={preset.id}
                    style={{
                      backgroundColor: '#ffffff',
                      borderRadius: '6px',
                      border: '1px solid #e5e5e7',
                      borderTop: '4px solid #e31e24',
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
                          {preset.dayLabel}
                        </span>
                        <span style={{ fontSize: '11.5px', fontWeight: '700', color: '#475569' }}>
                          {qs.length} MCQs • {preset.durationMinutes} Mins
                        </span>
                      </div>
                      <h3 style={{ margin: '0 0 6px', fontSize: '16px', fontWeight: '700', color: '#13162f' }}>
                        {preset.title}
                      </h3>
                      <p style={{ margin: 0, fontSize: '12.5px', color: '#475569', lineHeight: '1.5' }}>
                        {preset.subtitle}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => startMockSession(preset, qs)}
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
                      <FaPlay /> Start Practical Mock {preset.mockNum} →
                    </button>
                  </div>
                );
              })
            : currentSubjectObj.mocks.map((m) => {
                const qs = finalExamMcqBank.filter(
                  (q) => q.subjectCode === currentSubjectObj.code && q.mockNumber === m.mockNumber
                );
                return (
                  <div
                    key={`${currentSubjectObj.code}-M${m.mockNumber}`}
                    style={{
                      backgroundColor: '#ffffff',
                      borderRadius: '6px',
                      border: '1px solid #e5e5e7',
                      borderTop: `4px solid ${m.mockNumber === 5 ? '#e31e24' : '#211d70'}`,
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
                          {currentSubjectObj.code} • Mock {m.mockNumber} of 5
                        </span>
                        <span style={{ fontSize: '11.5px', fontWeight: '700', color: '#475569' }}>
                          {qs.length} MCQs • {m.durationMinutes} Mins ({qs.length * 2}M)
                        </span>
                      </div>
                      <h3 style={{ margin: '0 0 6px', fontSize: '16px', fontWeight: '700', color: '#13162f' }}>
                        {m.title}
                      </h3>
                      <p style={{ margin: 0, fontSize: '12.5px', color: '#475569', lineHeight: '1.5' }}>
                        <strong>Focus Topics:</strong> {m.focus}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        startMockSession(
                          { ...m, title: `${currentSubjectObj.code} — ${m.title}` },
                          qs
                        )
                      }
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
                      <FaPlay /> Start Mock Test {m.mockNumber} →
                    </button>
                  </div>
                );
              })}
        </div>
      )}

      {/* RUNNING MOCK CBT */}
      {subMode === 'mocks' && mockStage === 'running' && activeMockMeta && mockQuestions.length > 0 && (() => {
        const currentQ = mockQuestions[mockQIdx] || mockQuestions[0];
        return (
          <div style={{ backgroundColor: '#ffffff', borderRadius: '6px', border: '1px solid #d8dbe4', overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
            <div style={{ backgroundColor: '#13162f', borderBottom: '3px solid #fcb900', color: '#ffffff', padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <div style={{ fontSize: '11px', color: '#fcb900', fontWeight: '800', textTransform: 'uppercase' }}>
                  {prepTrack === 'practical' ? 'Practical Exam CBT Mock' : 'Final Exam Subject CBT Mock'}
                </div>
                <strong style={{ fontSize: '15.5px' }}>{activeMockMeta.title}</strong>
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
                  <FaPaperPlane /> Submit Mock
                </button>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 290px' }} className="dashboard_grid">
              <div style={{ padding: '22px 24px', borderRight: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                  <span style={{ backgroundColor: '#211d70', color: '#ffffff', padding: '4px 10px', borderRadius: '4px', fontSize: '12px', fontWeight: '800' }}>
                    Question {mockQIdx + 1} of {mockQuestions.length} • {currentQ.subjectCode}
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
                        if (mockQIdx < mockQuestions.length - 1) goToMockQ(mockQIdx + 1);
                      }}
                      style={{ padding: '8px 14px', borderRadius: '4px', border: '1px solid #211d70', backgroundColor: '#f4f6fb', color: '#211d70', fontWeight: '700', fontSize: '12.5px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '5px' }}
                    >
                      <FaBookmark /> Review &amp; Next
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (mockQIdx < mockQuestions.length - 1) goToMockQ(mockQIdx + 1);
                        else setMockStage('result');
                      }}
                      style={{ padding: '8px 18px', borderRadius: '4px', border: 'none', backgroundColor: '#211d70', color: '#ffffff', fontWeight: '700', fontSize: '12.5px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '5px' }}
                    >
                      {mockQIdx < mockQuestions.length - 1 ? <>Save &amp; Next <FaArrowRight /></> : 'Finish & Grade'}
                    </button>
                  </div>
                </div>
              </div>

              <div style={{ backgroundColor: '#f8fafc', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <strong style={{ fontSize: '13px', color: '#211d70' }}>Question Palette ({mockQuestions.length})</strong>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '6px' }}>
                  {mockQuestions.map((q, idx) => {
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

      {/* MOCK RESULTS & ANSWER KEY */}
      {subMode === 'mocks' && mockStage === 'result' && activeMockMeta && mockResultMetrics && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ backgroundColor: '#ffffff', borderRadius: '6px', border: '1px solid #e5e5e7', borderTop: '5px solid #211d70', padding: '26px', boxShadow: 'var(--shadow-md)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '18px' }}>
              <div>
                <span style={{ backgroundColor: '#fcb900', color: '#13162f', padding: '3px 10px', borderRadius: '4px', fontSize: '11px', fontWeight: '800', textTransform: 'uppercase' }}>
                  Mock Test Scorecard &amp; Explanations
                </span>
                <h3 style={{ margin: '6px 0 2px', fontSize: '20px', fontWeight: '700', color: '#13162f' }}>
                  {activeMockMeta.title}
                </h3>
                <div style={{ fontSize: '12.5px', color: '#475569' }}>Time Taken: {formatTimer(mockResultMetrics.timeUsed)}</div>
              </div>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => startMockSession(activeMockMeta, mockQuestions)}
                  style={{ padding: '9px 16px', backgroundColor: '#211d70', color: '#ffffff', border: 'none', borderRadius: '4px', fontWeight: '700', fontSize: '12.5px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                >
                  <FaRedo /> Re-Attempt Test
                </button>
                <button
                  type="button"
                  onClick={() => setMockStage('select')}
                  style={{ padding: '9px 16px', backgroundColor: '#ffffff', color: '#211d70', border: '1px solid #211d70', borderRadius: '4px', fontWeight: '700', fontSize: '12.5px', cursor: 'pointer' }}
                >
                  All Mock Tests
                </button>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '12px' }}>
              <div style={{ backgroundColor: '#f4f6fb', border: '1px solid #d8dbe4', padding: '14px', borderRadius: '6px' }}>
                <div style={{ fontSize: '11px', color: '#211d70', fontWeight: '700', textTransform: 'uppercase' }}>Final Score</div>
                <div style={{ fontSize: '24px', fontWeight: '900', color: '#211d70' }}>{mockResultMetrics.scoredMarks} / {mockResultMetrics.maxMarks}</div>
              </div>
              <div style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', padding: '14px', borderRadius: '6px' }}>
                <div style={{ fontSize: '11px', color: '#15803d', fontWeight: '700', textTransform: 'uppercase' }}>Accuracy %</div>
                <div style={{ fontSize: '24px', fontWeight: '900', color: '#16a34a' }}>{mockResultMetrics.pct}%</div>
              </div>
              <div style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', padding: '14px', borderRadius: '6px' }}>
                <div style={{ fontSize: '11px', color: '#475569', fontWeight: '700', textTransform: 'uppercase' }}>Right / Wrong / Skip</div>
                <div style={{ fontSize: '18px', fontWeight: '800', color: '#13162f', marginTop: '4px' }}>
                  <span style={{ color: '#16a34a' }}>{mockResultMetrics.correct}✓</span> /{' '}
                  <span style={{ color: '#e31e24' }}>{mockResultMetrics.wrong}✗</span> /{' '}
                  <span style={{ color: '#64748b' }}>{mockResultMetrics.unattempted}–</span>
                </div>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {mockQuestions.map((q, idx) => {
              const sel = mockAnswers[q.id];
              const ok = sel === q.correctIndex;
              return (
                <div key={q.id} style={{ backgroundColor: '#ffffff', borderRadius: '6px', border: '1px solid #e2e8f0', borderLeft: `4px solid ${sel === undefined ? '#94a3b8' : ok ? '#16a34a' : '#e31e24'}`, padding: '16px 20px' }}>
                  <div style={{ fontSize: '12px', fontWeight: '800', color: ok ? '#15803d' : sel === undefined ? '#475569' : '#e31e24', marginBottom: '4px' }}>
                    Q{idx + 1} — {ok ? `CORRECT (+${q.marks}M)` : sel === undefined ? 'UNATTEMPTED (0M)' : `WRONG (Selected ${LETTERS[sel]}, Correct ${LETTERS[q.correctIndex]})`}
                  </div>
                  <div style={{ fontSize: '13.5px', fontWeight: '600', color: '#13162f', marginBottom: '8px' }}>{q.question}</div>
                  <div style={{ fontSize: '12.5px', color: '#1e3a8a', backgroundColor: '#f8fafc', padding: '10px 12px', borderRadius: '4px', border: '1px solid #e2e8f0' }}>
                    <strong>Correct Option ({LETTERS[q.correctIndex]}):</strong> {q.options[q.correctIndex]}
                    <div style={{ marginTop: '4px', color: '#334155' }}><strong>Explanation:</strong> {q.explanation}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ===================== SUB-MODE 2: INSTANT OBJECTIVE MCQ DRILL ===================== */}
      {subMode === 'mcq_drill' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ backgroundColor: '#ffffff', borderRadius: '6px', border: '1px solid #e5e5e7', padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }}>
                <span style={{ fontSize: '12px', fontWeight: '700', color: '#475569' }}>Mock Set:</span>
                {(prepTrack === 'practical' ? ['ALL', '1', '2'] : ['ALL', '1', '2', '3', '4', '5']).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setDrillMockNum(m)}
                    style={{
                      padding: '5px 11px',
                      borderRadius: '4px',
                      border: drillMockNum === m ? '1.5px solid #211d70' : '1px solid #cbd5e1',
                      backgroundColor: drillMockNum === m ? '#211d70' : '#ffffff',
                      color: drillMockNum === m ? '#ffffff' : '#333333',
                      fontSize: '12px',
                      fontWeight: '700',
                      cursor: 'pointer'
                    }}
                  >
                    {m === 'ALL' ? (prepTrack === 'practical' ? 'All Practical MCQs' : 'All 5 Mocks (50 MCQs)') : `Mock ${m}`}
                  </button>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }}>
                <span style={{ fontSize: '12px', fontWeight: '700', color: '#475569' }}>Difficulty:</span>
                {['ALL', 'Easy', 'Moderate', 'Hard'].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setDrillDiff(lvl)}
                    style={{
                      padding: '5px 10px',
                      borderRadius: '4px',
                      border: drillDiff === lvl ? '1.5px solid #e31e24' : '1px solid #cbd5e1',
                      backgroundColor: drillDiff === lvl ? '#fef2f2' : '#ffffff',
                      color: drillDiff === lvl ? '#e31e24' : '#475569',
                      fontSize: '12px',
                      fontWeight: '700',
                      cursor: 'pointer'
                    }}
                  >
                    {lvl}
                  </button>
                ))}
                <span style={{ marginLeft: '10px', fontSize: '12px', fontWeight: '800', color: '#211d70' }}>
                  Accuracy: {drillStats.correct}/{drillStats.attempted} ({drillStats.accuracy}%)
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMcqSelected({})}
              style={{ padding: '8px 14px', borderRadius: '4px', border: '1px solid #211d70', backgroundColor: '#ffffff', color: '#211d70', fontSize: '12px', fontWeight: '700', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              <FaRedo /> Reset Drill
            </button>
          </div>

          {filteredDrillMcqs.map((q, idx) => {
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
                      Q#{idx + 1} • {q.subjectCode}
                    </span>
                    <span style={{ backgroundColor: '#f4f6fb', color: '#211d70', border: '1px solid #d8dbe4', padding: '3px 9px', borderRadius: '4px', fontSize: '11px', fontWeight: '700' }}>
                      {prepTrack === 'practical' ? q.topic : `Mock ${q.mockNumber} • ${q.pyqTag}`}
                    </span>
                  </div>
                  <span style={{ fontSize: '12px', fontWeight: '800', color: q.difficulty === 'Hard' ? '#e31e24' : '#475569' }}>
                    {q.difficulty} • +{q.marks}M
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
                        ? `Correct! Option (${LETTERS[q.correctIndex]}) (+${q.marks} Marks)`
                        : `Incorrect — Correct Option is (${LETTERS[q.correctIndex]})`}
                    </div>
                    <div><strong>Explanation:</strong> {q.explanation}</div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ===================== SUB-MODE 3: SUBJECTIVE & NUMERICAL PRACTICE ===================== */}
      {subMode === 'subjective_practice' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {prepTrack === 'final_exam' && (
            <div style={{ backgroundColor: '#ffffff', borderRadius: '6px', border: '1px solid #e5e5e7', padding: '14px 20px', display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
              <span style={{ fontSize: '12px', fontWeight: '700', color: '#475569' }}>Filter Subject:</span>
              {['ALL', 'BITS F112', 'BITS F111', 'BITS F113', 'BITS F114'].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setPracSubjectFilter(s)}
                  style={{
                    padding: '5px 11px',
                    borderRadius: '4px',
                    border: pracSubjectFilter === s ? '1.5px solid #211d70' : '1px solid #cbd5e1',
                    backgroundColor: pracSubjectFilter === s ? '#211d70' : '#ffffff',
                    color: pracSubjectFilter === s ? '#ffffff' : '#333333',
                    fontSize: '12px',
                    fontWeight: '700',
                    cursor: 'pointer'
                  }}
                >
                  {s === 'ALL' ? 'All 4 Subjects' : s}
                </button>
              ))}
            </div>
          )}

          {activePracticeList.map((p, idx) => {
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
                      {p.topic}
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
                  placeholder="Optional: Draft your steps or numerical working before viewing solution..."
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
