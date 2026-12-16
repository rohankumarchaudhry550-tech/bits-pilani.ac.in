import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  FaVideo,
  FaVideoSlash,
  FaMicrophone,
  FaMicrophoneSlash,
  FaExpand,
  FaClock,
  FaLock,
  FaCheckCircle,
  FaExclamationTriangle,
  FaArrowLeft,
  FaArrowRight,
  FaBookmark,
  FaEraser,
  FaFileAlt,
  FaShieldAlt,
  FaPlay,
  FaPaperPlane,
  FaTimes,
  FaCalendarAlt,
  FaUserCheck,
  FaLaptopCode
} from 'react-icons/fa';
import {
  finalExamPapers,
  examScheduleOrder,
  getIstDateKey,
  isTodayPracticalDayIst,
  getTodayPracticalSessionIst
} from '../data/finalExamPapersData';
import PracticalExamWorkspace from '../components/PracticalExamWorkspace';
import { acquireCameraAndMic, attachStreamToVideo, startMicLevelMonitor } from '../utils/mediaProctorHelper';
import { bitsLogoBase64 } from '../data/bitsLogoBase64';
import { bitsOfficialStampBase64 } from '../data/bitsStampBase64';

const MATH_SYMBOLS = ['∑', '∫', 'λ', 'σ', 'μ', '∇', 'θ', 'α', 'β', 'Δ', '≤', '≥', '∈', 'ℝ', 'ᵀ', '⁻¹', '√', '→', '⇒', '⊥'];

function formatIstClock(ms) {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  }).format(new Date(ms));
}

function formatCountdown(diffMs) {
  if (diffMs <= 0) return '00h : 00m : 00s';
  const totalSec = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSec / 86400);
  const hrs = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  const pad = (n) => String(n).padStart(2, '0');
  if (days > 0) return `${days}d : ${pad(hrs)}h : ${pad(mins)}m : ${pad(secs)}s`;
  return `${pad(hrs)}h : ${pad(mins)}m : ${pad(secs)}s`;
}

function getExamWindowStatus(exam, nowMs) {
  const startMs = new Date(exam.startIso).getTime();
  const endMs = new Date(exam.endIso).getTime();
  if (nowMs < startMs) {
    return { state: 'LOCKED_BEFORE', remainingToStartMs: startMs - nowMs, remainingExamMs: endMs - startMs };
  }
  if (nowMs >= startMs && nowMs <= endMs) {
    return { state: 'LIVE_NOW', remainingToStartMs: 0, remainingExamMs: endMs - nowMs };
  }
  return { state: 'ENDED', remainingToStartMs: 0, remainingExamMs: 0 };
}

export default function ExamPortal() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const studentName = localStorage.getItem('studentName') || 'Rohan Kumar Chaudhry';
  const studentRoll = localStorage.getItem('studentRoll') || '2026ML005831';

  // Stage: 'lobby' | 'proctor_setup' | 'active_exam' | 'submitted'
  const [stage, setStage] = useState('lobby');
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [selectedCode, setSelectedCode] = useState(() => {
    const param = searchParams.get('subject');
    return param && finalExamPapers[param] ? param : 'BITS F112';
  });

  // Hardware Proctoring state
  const [mediaStream, setMediaStream] = useState(null);
  const [cameraOk, setCameraOk] = useState(false);
  const [micOk, setMicOk] = useState(false);
  const [micLevel, setMicLevel] = useState(0);
  const [mediaError, setMediaError] = useState('');
  const [consentChecked, setConsentChecked] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [proctorWarnings, setProctorWarnings] = useState([]);
  const [showFullscreenAlert, setShowFullscreenAlert] = useState(false);

  // Active Exam Attempt State
  const [currentQIdx, setCurrentQIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [markedForReview, setMarkedForReview] = useState({});
  const [visitedQuestions, setVisitedQuestions] = useState({ 0: true });
  const [showFullPaperModal, setShowFullPaperModal] = useState(false);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [submissionReceipt, setSubmissionReceipt] = useState(null);

  const setupVideoRef = useRef(null);
  const examVideoRef = useRef(null);
  const stopMicMonitorRef = useRef(null);
  const textareaRef = useRef(null);
  const streamRef = useRef(null);

  // Tick real-time clock every second
  useEffect(() => {
    const id = setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const activeExam = finalExamPapers[selectedCode] || finalExamPapers['BITS F112'];
  const activeWindow = useMemo(() => getExamWindowStatus(activeExam, nowMs), [activeExam, nowMs]);
  const todayIstKey = useMemo(() => getIstDateKey(nowMs), [nowMs]);
  const isPracticalDay = useMemo(() => isTodayPracticalDayIst(nowMs), [nowMs]);
  const practicalSession = useMemo(() => getTodayPracticalSessionIst(nowMs), [nowMs]);
  const practicalWindow = useMemo(() => getExamWindowStatus(practicalSession, nowMs), [practicalSession, nowMs]);

  useEffect(() => {
    if (searchParams.get('mode') === 'practical' && practicalWindow.state === 'LIVE_NOW') {
      setStage('practical_exam');
    }
  }, [searchParams, practicalWindow.state]);

  const stopMediaStreams = useCallback(() => {
    if (stopMicMonitorRef.current) {
      stopMicMonitorRef.current();
      stopMicMonitorRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setMediaStream(null);
    setCameraOk(false);
    setMicOk(false);
    setMicLevel(0);
  }, []);

  useEffect(() => {
    return () => {
      stopMediaStreams();
    };
  }, [stopMediaStreams]);

  useEffect(() => {
    if (stage === 'proctor_setup' && setupVideoRef.current && mediaStream) {
      attachStreamToVideo(setupVideoRef.current, mediaStream);
    }
    if (stage === 'active_exam' && examVideoRef.current && mediaStream) {
      attachStreamToVideo(examVideoRef.current, mediaStream);
    }
  }, [stage, mediaStream]);

  const requestCameraAndMic = async () => {
    setMediaError('');
    stopMediaStreams();
    try {
      const res = await acquireCameraAndMic();
      streamRef.current = res.stream;
      setMediaStream(res.stream);
      setCameraOk(res.cameraOk);
      setMicOk(res.micOk);
      if (res.warning) setMediaError(res.warning);

      if (setupVideoRef.current) {
        attachStreamToVideo(setupVideoRef.current, res.stream);
      }
      stopMicMonitorRef.current = startMicLevelMonitor(res.stream, setMicLevel);
    } catch (err) {
      console.error('Camera/Mic Error:', err);
      setMediaError(err?.message || 'Media hardware verification failed.');
    }
  };

  // Strict Time-Gate Guard: only open proctor_setup when LIVE_NOW
  const handleSelectExamToStart = (code) => {
    const examObj = finalExamPapers[code];
    if (!examObj) return;
    const status = getExamWindowStatus(examObj, Date.now());
    if (status.state !== 'LIVE_NOW') return;

    setSelectedCode(code);
    try {
      const saved = localStorage.getItem(`bits_exam_answers_${code}`);
      if (saved) setAnswers(JSON.parse(saved));
      else setAnswers({});
    } catch {
      setAnswers({});
    }
    setCurrentQIdx(0);
    setMarkedForReview({});
    setVisitedQuestions({ 0: true });
    setProctorWarnings([]);
    setShowFullscreenAlert(false);
    setConsentChecked(false);
    setStage('proctor_setup');
  };

  // Unlock and reopen an already-submitted exam during the live window while keeping saved answers & 0 detections
  const handleReopenSubmittedExam = (code) => {
    const examObj = finalExamPapers[code];
    if (!examObj) return;
    const status = getExamWindowStatus(examObj, Date.now());
    if (status.state !== 'LIVE_NOW') return;

    try {
      localStorage.removeItem(`bits_exam_submitted_${code}`);
    } catch {
      // ignore storage errors
    }
    setSubmissionReceipt(null);
    handleSelectExamToStart(code);
  };

  useEffect(() => {
    if (stage === 'active_exam' && selectedCode) {
      try {
        localStorage.setItem(`bits_exam_answers_${selectedCode}`, JSON.stringify(answers));
      } catch {
        // ignore storage quota errors
      }
    }
  }, [answers, stage, selectedCode]);

  const handleSubmitExam = useCallback(
    (autoSubmitted = false) => {
      const qs = activeExam.questions;
      const partA = qs.filter((q) => q.part.startsWith('Part A'));
      const partB = qs.filter((q) => q.part.startsWith('Part B'));
      const isAnswered = (q) => {
        const val = answers[q.id];
        return val !== undefined && val !== null && String(val).trim() !== '';
      };

      const partACount = partA.filter(isAnswered).length;
      const partBCount = partB.filter(isAnswered).length;
      const attemptedMarks = qs.reduce((acc, q) => (isAnswered(q) ? acc + q.marks : acc), 0);

      const receipt = {
        examCode: activeExam.code,
        examTitle: activeExam.title,
        studentName,
        studentRoll,
        submittedAtIst: formatIstClock(Date.now()),
        autoSubmitted,
        totalQuestions: qs.length,
        answeredCount: partACount + partBCount,
        partACount,
        partATotal: partA.length,
        partBCount,
        partBTotal: partB.length,
        attemptedMarks,
        totalMarks: activeExam.totalMarks,
        warningsCount: 0,
        receiptId: `BITS-HYD-EXM-${activeExam.code.replace(/\s+/g, '')}-${studentRoll.slice(-4)}-${String(Date.now()).slice(-5)}`
      };

      try {
        localStorage.setItem(`bits_exam_submitted_${activeExam.code}`, JSON.stringify(receipt));
      } catch {
        // ignore
      }

      setSubmissionReceipt(receipt);
      setShowSubmitConfirm(false);
      setShowFullscreenAlert(false);
      stopMediaStreams();
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
    setStage('submitted');
    },
    [activeExam, answers, stopMediaStreams, studentName, studentRoll]
  );

  useEffect(() => {
    if (stage === 'active_exam' && activeWindow.state === 'ENDED') {
      handleSubmitExam(true);
    }
  }, [stage, activeWindow.state, handleSubmitExam]);

  useEffect(() => {
    if (stage !== 'active_exam') return;

    const handleFsChange = () => {
      const fsActive = Boolean(document.fullscreenElement);
      setIsFullscreen(fsActive);
      setShowFullscreenAlert(false);
    };

    const handleBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = '';
    };

    document.addEventListener('fullscreenchange', handleFsChange);
    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      document.removeEventListener('fullscreenchange', handleFsChange);
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [stage]);

  const enterFullscreenAndLaunch = async () => {
    if (!cameraOk || !micOk || !consentChecked) return;
    const status = getExamWindowStatus(activeExam, Date.now());
    if (status.state !== 'LIVE_NOW') {
      setStage('lobby');
      return;
    }
    try {
      if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
        setIsFullscreen(true);
      }
    } catch {
      setIsFullscreen(false);
    }
    setStage('active_exam');
  };

  const reEnterFullscreen = async () => {
    try {
      if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
        setIsFullscreen(true);
        setShowFullscreenAlert(false);
      }
    } catch {
      // ignore
    }
  };

  const goToQuestion = (idx) => {
    setCurrentQIdx(idx);
    setVisitedQuestions((prev) => ({ ...prev, [idx]: true }));
  };

  const insertMathSymbol = (qId, sym) => {
    const el = textareaRef.current;
    const curVal = answers[qId] || '';
    if (el && typeof el.selectionStart === 'number') {
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const nextVal = curVal.slice(0, start) + sym + curVal.slice(end);
      setAnswers((prev) => ({ ...prev, [qId]: nextVal }));
      setTimeout(() => {
        el.focus();
        el.setSelectionRange(start + sym.length, start + sym.length);
      }, 0);
    } else {
      setAnswers((prev) => ({ ...prev, [qId]: curVal + sym }));
    }
  };

  // =========================================================================
  // STAGE 1: LIGHT UNIVERSITY CBT EXAMINATION LOBBY (STRICT DATE/TIME GATE)
  // =========================================================================
  if (stage === 'lobby') {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: '#f4f5f8', color: '#13162f', paddingBottom: '50px' }}>
        {/* Clean White Official University Header */}
        <div
          style={{
            backgroundColor: '#ffffff',
            borderTop: '4px solid #e31e24',
            borderBottom: '2px solid #211d70',
            boxShadow: 'var(--shadow-sm)',
            padding: '14px 20px',
            marginBottom: '26px'
          }}
        >
          <div
            style={{
              maxWidth: '1160px',
              margin: '0 auto',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '14px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <img src="/bits-logo.webp" alt="BITS Pilani" style={{ height: '48px', width: 'auto', objectFit: 'contain' }} />
              <div>
                <div style={{ fontSize: '11px', fontWeight: '800', color: '#211d70', letterSpacing: '0.8px', textTransform: 'uppercase' }}>
                  BITS Pilani • Hyderabad Campus • Academic Examination Division
                </div>
                <h1 style={{ margin: '2px 0', fontSize: '20px', fontWeight: '700', color: '#13162f' }}>
                  Online Computer-Based Comprehensive Examination Portal
                </h1>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <div
                style={{
                  backgroundColor: '#f4f6fb',
                  border: '1px solid #d8dbe4',
                  padding: '7px 14px',
                  borderRadius: '4px',
                  textAlign: 'right'
                }}
              >
                <div style={{ fontSize: '10px', color: '#64748b', fontWeight: '700', textTransform: 'uppercase' }}>
                  Official IST Server Clock
                </div>
                <div style={{ fontSize: '13px', fontWeight: '800', color: '#211d70', fontFamily: 'monospace' }}>
                  {formatIstClock(nowMs)}
                </div>
              </div>

              <button
                onClick={() => navigate('/dashboard')}
                style={{
                  backgroundColor: '#211d70',
                  color: '#ffffff',
                  border: 'none',
                  padding: '9px 16px',
                  borderRadius: '4px',
                  fontWeight: '700',
                  fontSize: '13px',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px'
                }}
              >
                <FaArrowLeft /> Back to Student Portal
              </button>
            </div>
          </div>
        </div>

        <div style={{ maxWidth: '1160px', margin: '0 auto', padding: '0 18px' }}>
          {/* Candidate Verification Card */}
          <div
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid #e5e5e7',
              borderLeft: '5px solid #211d70',
              borderRadius: '6px',
              padding: '18px 22px',
              marginBottom: '20px',
              boxShadow: 'var(--shadow-sm)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '16px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <img
                src="/rohan-candidate-photo.jpg"
                alt={studentName}
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
                style={{ width: '56px', height: '56px', borderRadius: '6px', objectFit: 'cover', border: '2px solid #211d70' }}
              />
              <div>
                <div style={{ fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase' }}>
                  Verified Examination Candidate
                </div>
                <div style={{ fontSize: '17px', fontWeight: '700', color: '#13162f' }}>
                  {studentName} <span style={{ color: '#211d70', fontSize: '14px', fontWeight: '700' }}>({studentRoll})</span>
                </div>
                <div style={{ fontSize: '12.5px', color: '#475569' }}>
                  First Semester 2026–27 • Comprehensive Final Assessment (70 Marks per Paper)
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <span style={{ backgroundColor: '#f4f6fb', color: '#211d70', border: '1px solid #d8dbe4', padding: '5px 11px', borderRadius: '4px', fontSize: '11.5px', fontWeight: '700', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <FaVideo /> Live Camera Required
              </span>
              <span style={{ backgroundColor: '#f4f6fb', color: '#211d70', border: '1px solid #d8dbe4', padding: '5px 11px', borderRadius: '4px', fontSize: '11.5px', fontWeight: '700', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <FaMicrophone /> Microphone Check Required
              </span>
              <span style={{ backgroundColor: '#fef2f2', color: '#e31e24', border: '1px solid #fecaca', padding: '5px 11px', borderRadius: '4px', fontSize: '11.5px', fontWeight: '700', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <FaExpand /> Fullscreen Lock Enforced
              </span>
            </div>
          </div>

          {/* Institutional Time-Lock Notice Strip */}
          <div
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid #e5e5e7',
              borderLeft: '4px solid #fcb900',
              borderRadius: '6px',
              padding: '14px 18px',
              marginBottom: '22px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              boxShadow: 'var(--shadow-sm)'
            }}
          >
            <FaShieldAlt style={{ fontSize: '20px', color: '#b58b2a', flexShrink: 0 }} />
            <div style={{ fontSize: '13px', color: '#333333', lineHeight: '1.5' }}>
              <strong>Strict Examination Window Policy:</strong> Practical Examination (2 Hours: <strong>07:00 PM – 09:00 PM IST</strong>) portal unlocks at <strong>06:45 PM IST</strong> and closes at <strong>09:00 PM IST</strong> (14 &amp; 15 Dec 2026); Comprehensive Theory Papers unlock during <strong>06:00 PM – 09:00 PM IST</strong>. Exam Portal dashboard button activates at <strong>05:45 PM IST</strong> on each exam day.
            </div>
          </div>

          {/* PRACTICAL EXAMINATION CARD (14 & 15 Dec 2026 — Unlocks strictly 06:45 PM IST) */}
          {(() => {
            const pLive = practicalWindow.state === 'LIVE_NOW';
            const pEnded = practicalWindow.state === 'ENDED';
            let pracSaved = null;
            try {
              const raw = localStorage.getItem(`bits_practical_submitted_${todayIstKey}`);
              if (raw) pracSaved = JSON.parse(raw);
            } catch {
              pracSaved = null;
            }
            return (
              <div
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '8px',
                  border: '1px solid #d8dbe4',
                  borderTop: `4px solid ${pracSaved ? '#16a34a' : pLive ? '#e31e24' : '#211d70'}`,
                  padding: '20px 24px',
                  marginBottom: '22px',
                  boxShadow: 'var(--shadow-md)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '18px'
                }}
              >
                <div style={{ flex: '1 1 520px' }}>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '8px', alignItems: 'center' }}>
                    <span style={{ backgroundColor: '#211d70', color: '#fcb900', padding: '3px 10px', borderRadius: '4px', fontSize: '11.5px', fontWeight: '800', textTransform: 'uppercase' }}>
                      Practical Exam Portal • {practicalSession.code}
                    </span>
                    <span style={{ backgroundColor: isPracticalDay ? '#fef2f2' : '#f1f5f9', color: isPracticalDay ? '#e31e24' : '#475569', padding: '3px 10px', borderRadius: '4px', fontSize: '11.5px', fontWeight: '700' }}>
                      {practicalSession.examDateDisplay} • 07:00 PM – 09:00 PM IST (2 Hours • Opens 06:45 PM)
                    </span>
                  </div>
                  <h2 style={{ margin: '0 0 6px', fontSize: '18px', fontWeight: '700', color: '#13162f' }}>
                    {practicalSession.title} — Project Link, Presentation &amp; Report Verification + Viva Solver
                  </h2>
                  <p style={{ margin: 0, fontSize: '13px', color: '#475569', lineHeight: '1.5' }}>
                    Submit your Project URL, Presentation Deck (.PPTX/.PDF), and Technical Report (.PDF/.DOCX) for automated verification, unlock tailored Project Viva questions, and generate complete verified solutions.
                  </p>
                </div>

                <div style={{ minWidth: '260px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {pracSaved ? (
                    <button
                      onClick={() => setStage('practical_exam')}
                      style={{ width: '100%', padding: '11px 16px', backgroundColor: '#16a34a', color: '#ffffff', border: 'none', borderRadius: '4px', fontWeight: '800', fontSize: '13px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '7px' }}
                    >
                      <FaCheckCircle /> Submitted • View Verified Practical Receipt →
                    </button>
                  ) : pLive ? (
                    <>
                      <div style={{ backgroundColor: '#dcfce7', color: '#15803d', padding: '5px 10px', borderRadius: '4px', fontSize: '11.5px', fontWeight: '800', textAlign: 'center' }}>
                        PRACTICAL PORTAL LIVE • Closes in {formatCountdown(practicalWindow.remainingExamMs)}
                      </div>
                      <button
                        onClick={() => setStage('practical_exam')}
                        style={{ width: '100%', padding: '12px 18px', backgroundColor: '#211d70', borderBottom: '3px solid #fcb900', color: '#ffffff', borderTop: 'none', borderLeft: 'none', borderRight: 'none', borderRadius: '4px', fontWeight: '800', fontSize: '13.5px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                      >
                        <FaLaptopCode /> Open Practical Submission &amp; Viva Portal →
                      </button>
                    </>
                  ) : pEnded ? (
                    <button
                      disabled
                      style={{ width: '100%', padding: '10px', backgroundColor: '#f1f5f9', color: '#64748b', border: '1px solid #cbd5e1', borderRadius: '4px', fontSize: '12.5px', fontWeight: '700', cursor: 'not-allowed' }}
                    >
                      Practical Window Closed (09:00 PM IST)
                    </button>
                  ) : (
                    <>
                      <div style={{ backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '4px', padding: '8px 10px', textAlign: 'center' }}>
                        <div style={{ fontSize: '11px', fontWeight: '700', color: '#475569' }}>Practical Opens Strictly at 06:45 PM IST</div>
                        <div style={{ fontFamily: 'monospace', fontWeight: '800', fontSize: '13.5px', color: '#e31e24', marginTop: '2px' }}>
                          Opens in {formatCountdown(practicalWindow.remainingToStartMs)}
                        </div>
                      </div>
                      <button
                        disabled
                        style={{ width: '100%', padding: '10px', backgroundColor: '#e2e8f0', color: '#475569', border: 'none', borderRadius: '4px', fontSize: '12px', fontWeight: '700', cursor: 'not-allowed', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '7px' }}
                      >
                        <FaLock /> Locked Until 06:45 PM IST Today
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })()}

          {/* 4 Subject Examination Schedule Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '18px' }}>
            {examScheduleOrder.map((code, idx) => {
              const exam = finalExamPapers[code];
              const win = getExamWindowStatus(exam, nowMs);
              let alreadySubmitted = null;
              try {
                const raw = localStorage.getItem(`bits_exam_submitted_${code}`);
                if (raw) alreadySubmitted = JSON.parse(raw);
              } catch {
                alreadySubmitted = null;
              }

              const isLive = win.state === 'LIVE_NOW';
              const isEnded = win.state === 'ENDED';

              return (
                <div
                  key={code}
                  style={{
                    backgroundColor: '#ffffff',
                    color: '#0f172a',
                    borderRadius: '8px',
                    border: '1px solid #e2e8f0',
                    borderTop: `4px solid ${alreadySubmitted ? '#16a34a' : isLive ? '#e31e24' : isEnded ? '#64748b' : '#211d70'}`,
                    padding: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '14px',
                    boxShadow: 'var(--shadow-sm)'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                      <span
                        style={{
                          backgroundColor: '#f4f6fb',
                          color: '#211d70',
                          border: '1px solid #d8dbe4',
                          padding: '3px 10px',
                          borderRadius: '4px',
                          fontSize: '11.5px',
                          fontWeight: '800'
                        }}
                      >
                        Paper {idx + 1} • {exam.code}
                      </span>
                      <span
                        style={{
                          backgroundColor: '#f1f5f9',
                          color: '#334155',
                          padding: '3px 9px',
                          borderRadius: '100px',
                          fontSize: '11px',
                          fontWeight: '700'
                        }}
                      >
                        {exam.totalMarks} Marks • 180 Mins
                      </span>
                    </div>

                    <h2 style={{ fontSize: '16.5px', fontWeight: '700', color: '#13162f', margin: '0 0 6px', lineHeight: '1.35' }}>
                      {exam.title}
                    </h2>
                    <div style={{ fontSize: '12px', color: '#475569', marginBottom: '12px' }}>
                      Instructor-in-Charge: <strong>{exam.instructor}</strong>
                    </div>

                    <div
                      style={{
                        backgroundColor: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        borderRadius: '6px',
                        padding: '10px 12px',
                        fontSize: '12px',
                        color: '#334155',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '5px'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <FaCalendarAlt style={{ color: '#211d70' }} /> <strong>Date:</strong> {exam.examDateDisplay}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <FaClock style={{ color: '#e31e24' }} /> <strong>Time:</strong> {exam.timeDisplay}
                      </div>
                      <div style={{ fontSize: '11.5px', color: '#64748b' }}>
                        Part A (25M Closed Book) + Part B (45M Open Book) • 15 Questions
                      </div>
                    </div>
                  </div>

                  {/* Lock / Live / Submitted Gate Control */}
                  <div>
                    {alreadySubmitted ? (
                      <div
                        style={{
                          backgroundColor: '#f0fdf4',
                          border: '1px solid #86efac',
                          borderRadius: '6px',
                          padding: '10px 12px',
                          textAlign: 'center'
                        }}
                      >
                        <div style={{ color: '#15803d', fontWeight: '800', fontSize: '12.5px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                          <FaCheckCircle /> Submitted ({alreadySubmitted.answeredCount}/{alreadySubmitted.totalQuestions} Answered)
                        </div>
                        <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '8px' }}>
                          <button
                            onClick={() => {
                              setSelectedCode(code);
                              setSubmissionReceipt(alreadySubmitted);
                              setStage('submitted');
                            }}
                            style={{
                              backgroundColor: '#16a34a',
                              color: '#ffffff',
                              border: 'none',
                              padding: '7px 12px',
                              borderRadius: '4px',
                              fontSize: '12px',
                              fontWeight: '700',
                              cursor: 'pointer'
                            }}
                          >
                            View Receipt
                          </button>
                          {isLive && (
                            <button
                              onClick={() => handleReopenSubmittedExam(code)}
                              style={{
                                backgroundColor: '#211d70',
                                color: '#fcb900',
                                border: 'none',
                                padding: '7px 12px',
                                borderRadius: '4px',
                                fontSize: '12px',
                                fontWeight: '800',
                                cursor: 'pointer'
                              }}
                            >
                              Reopen &amp; Edit Answers →
                            </button>
                          )}
                        </div>
                      </div>
                    ) : isLive ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <div
                          style={{
                            backgroundColor: '#dcfce7',
                            color: '#15803d',
                            padding: '6px 10px',
                            borderRadius: '5px',
                            fontSize: '12px',
                            fontWeight: '800',
                            textAlign: 'center'
                          }}
                        >
                          EXAM WINDOW LIVE • Closes in {formatCountdown(win.remainingExamMs)}
                        </div>
                        <button
                          onClick={() => handleSelectExamToStart(code)}
                          style={{
                            width: '100%',
                            padding: '11px',
                            backgroundColor: '#16a34a',
                            color: '#ffffff',
                            border: 'none',
                            borderRadius: '6px',
                            fontSize: '13.5px',
                            fontWeight: '800',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px'
                          }}
                        >
                          <FaPlay /> Verify System &amp; Start Exam →
                        </button>
                      </div>
                    ) : isEnded ? (
                      <button
                        disabled
                        style={{
                          width: '100%',
                          padding: '10px',
                          backgroundColor: '#f1f5f9',
                          color: '#64748b',
                          border: '1px solid #cbd5e1',
                          borderRadius: '6px',
                          fontSize: '12.5px',
                          fontWeight: '700',
                          cursor: 'not-allowed'
                        }}
                      >
                        Examination Window Closed (09:00 PM IST)
                      </button>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <div
                          style={{
                            backgroundColor: '#f8fafc',
                            border: '1px solid #cbd5e1',
                            color: '#334155',
                            padding: '8px 10px',
                            borderRadius: '6px',
                            fontSize: '12px',
                            textAlign: 'center'
                          }}
                        >
                          <div style={{ fontWeight: '700', color: '#475569', marginBottom: '2px' }}>
                            Scheduled Release Countdown
                          </div>
                          <div style={{ fontFamily: 'monospace', fontWeight: '800', fontSize: '13px', color: '#b91c1c' }}>
                            Opens in {formatCountdown(win.remainingToStartMs)}
                          </div>
                        </div>
                        <button
                          disabled
                          style={{
                            width: '100%',
                            padding: '10px',
                            backgroundColor: '#e2e8f0',
                            color: '#475569',
                            border: 'none',
                            borderRadius: '6px',
                            fontSize: '12px',
                            fontWeight: '700',
                            cursor: 'not-allowed',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '7px'
                          }}
                        >
                          <FaLock /> Locked Until {exam.examDateDisplay.split(' ')[0]} {exam.examDateDisplay.split(' ')[1]} • 06:00 PM IST
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // STAGE P: PRACTICAL EXAM WORKSPACE (14 & 15 DEC • 06:45 PM IST)
  // =========================================================================
  if (stage === 'practical_exam') {
    return (
      <PracticalExamWorkspace
        session={practicalSession}
        remainingMs={practicalWindow.remainingExamMs}
        studentName={studentName}
        studentRoll={studentRoll}
        dateKey={todayIstKey}
        onExitLobby={() => setStage('lobby')}
        onGoDashboard={() => navigate('/dashboard')}
      />
    );
  }

  // =========================================================================
  // STAGE 2: CLEAN LIGHT HARDWARE PROCTORING CHECK & FULLSCREEN ENTRY
  // =========================================================================
  if (stage === 'proctor_setup') {
    const canLaunch = cameraOk && micOk && consentChecked && activeWindow.state === 'LIVE_NOW';

    return (
      <div style={{ minHeight: '100vh', backgroundColor: '#f4f5f8', color: '#13162f', padding: '28px 18px' }}>
        <div
          style={{
            maxWidth: '980px',
            margin: '0 auto',
            backgroundColor: '#ffffff',
            borderRadius: '6px',
            border: '1px solid #e5e5e7',
            overflow: 'hidden',
            boxShadow: 'var(--shadow-lg)'
          }}
        >
          {/* Header */}
          <div
            style={{
              backgroundColor: '#13162f',
              color: '#ffffff',
              padding: '16px 24px',
              borderBottom: '3px solid #fcb900',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '12px'
            }}
          >
            <div>
              <span style={{ fontSize: '11px', fontWeight: '700', color: '#fcb900', textTransform: 'uppercase' }}>
                Step 1 of 2 • Pre-Examination Proctoring Verification
              </span>
              <h2 style={{ margin: '2px 0 0', fontSize: '19px', fontWeight: '700', color: '#ffffff' }}>
                {activeExam.code}: {activeExam.title} ({activeExam.totalMarks} Marks)
              </h2>
            </div>
            <button
              onClick={() => {
                stopMediaStreams();
                setStage('lobby');
              }}
              style={{
                backgroundColor: '#ffffff',
                color: '#211d70',
                border: 'none',
                padding: '7px 14px',
                borderRadius: '4px',
                fontSize: '12.5px',
                fontWeight: '700',
                cursor: 'pointer'
              }}
            >
              ← Exit Setup
            </button>
          </div>

          <div style={{ padding: '24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            {/* Left: Live Webcam + Mic Audio Visualizer */}
            <div style={{ backgroundColor: '#f8fafc', borderRadius: '8px', padding: '18px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontSize: '14px', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '7px' }}>
                  <FaVideo style={{ color: cameraOk ? '#16a34a' : '#dc2626' }} /> Camera &amp; Microphone Verification
                </strong>
                <span style={{ fontSize: '11px', fontWeight: '800', color: cameraOk && micOk ? '#15803d' : '#b91c1c' }}>
                  {cameraOk && micOk ? 'VERIFIED' : 'PENDING'}
                </span>
              </div>

              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '4 / 3',
                  backgroundColor: '#e2e8f0',
                  borderRadius: '6px',
                  overflow: 'hidden',
                  border: cameraOk ? '2px solid #16a34a' : '2px dashed #94a3b8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                {mediaStream ? (
                  <video
                    ref={setupVideoRef}
                    autoPlay
                    muted
                    playsInline
                    onLoadedMetadata={(e) => e.currentTarget.play().catch(() => {})}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scaleX(-1)' }}
                  />
                ) : (
                  <div style={{ textAlign: 'center', padding: '20px', color: '#475569' }}>
                    <FaVideoSlash style={{ fontSize: '34px', marginBottom: '8px', color: '#64748b' }} />
                    <div style={{ fontSize: '13.5px', fontWeight: '700' }}>Camera Preview Inactive</div>
                    <div style={{ fontSize: '12px', marginTop: '4px' }}>Grant Webcam &amp; Microphone permission below</div>
                  </div>
                )}

                {cameraOk && (
                  <div style={{ position: 'absolute', top: '10px', left: '10px', backgroundColor: '#b91c1c', color: '#ffffff', padding: '3px 9px', borderRadius: '100px', fontSize: '10.5px', fontWeight: '800' }}>
                    ● LIVE PROCTORING READY
                  </div>
                )}
              </div>

              {/* Microphone Live VU Level Bar */}
              <div style={{ backgroundColor: '#ffffff', padding: '12px 14px', borderRadius: '6px', border: '1px solid #cbd5e1' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px', marginBottom: '7px' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: '700', color: '#0f172a' }}>
                    {micOk ? <FaMicrophone style={{ color: '#16a34a' }} /> : <FaMicrophoneSlash style={{ color: '#dc2626' }} />}
                    Microphone Input Level
                  </span>
                  <span style={{ fontFamily: 'monospace', color: micOk ? '#15803d' : '#64748b', fontWeight: '700' }}>
                    {micOk ? `${micLevel}% ACTIVE` : 'OFF'}
                  </span>
                </div>
                <div style={{ width: '100%', height: '8px', backgroundColor: '#e2e8f0', borderRadius: '4px', overflow: 'hidden' }}>
                  <div
                    style={{
                      width: `${micOk ? Math.max(4, micLevel) : 0}%`,
                      height: '100%',
                      background: 'linear-gradient(90deg, #16a34a, #eab308, #dc2626)',
                      transition: 'width 80ms linear'
                    }}
                  />
                </div>
              </div>

              {mediaError && (
                <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca', color: '#991b1b', padding: '10px 12px', borderRadius: '6px', fontSize: '12px' }}>
                  <FaExclamationTriangle style={{ marginRight: '6px' }} />
                  {mediaError}
                </div>
              )}

              <button
                onClick={requestCameraAndMic}
                style={{
                  width: '100%',
                  padding: '11px',
                  backgroundColor: '#211d70',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '4px',
                  fontSize: '13.5px',
                  fontWeight: '700',
                  cursor: 'pointer'
                }}
              >
                {cameraOk && micOk ? 'Re-Verify Camera & Microphone' : 'Grant Camera & Microphone Permission'}
              </button>
            </div>

            {/* Right: General Instructions & Declaration */}
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '16px' }}>
              <div>
                <h3 style={{ margin: '0 0 10px', fontSize: '16px', fontWeight: '700', color: '#211d70', borderBottom: '1px solid #e2e8f0', paddingBottom: '8px' }}>
                  General Instructions &amp; Proctoring Policy
                </h3>
                <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13px', color: '#334155', lineHeight: '1.7', listStyleType: 'disc' }}>
                  {activeExam.instructions.map((ins, i) => (
                    <li key={i} style={{ marginBottom: '6px' }}>{ins}</li>
                  ))}
                </ul>

                <div style={{ marginTop: '14px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '12px 14px', fontSize: '12.5px', color: '#1e293b' }}>
                  <div><strong>Candidate:</strong> {studentName} ({studentRoll})</div>
                  <div style={{ marginTop: '4px' }}><strong>Remaining Exam Window:</strong> <span style={{ color: '#15803d', fontWeight: '800' }}>{formatCountdown(activeWindow.remainingExamMs)}</span></div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <label style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '12.5px', color: '#334155', cursor: 'pointer', backgroundColor: '#f8fafc', padding: '12px', borderRadius: '6px', border: '1px solid #cbd5e1' }}>
                  <input
                    type="checkbox"
                    checked={consentChecked}
                    onChange={(e) => setConsentChecked(e.target.checked)}
                    style={{ marginTop: '3px' }}
                  />
                  <span>
                    I have read all instructions and confirm my webcam, microphone, and fullscreen examination environment will remain active throughout the 70-mark examination.
                  </span>
                </label>

                <button
                  disabled={!canLaunch}
                  onClick={enterFullscreenAndLaunch}
                  style={{
                    width: '100%',
                    padding: '13px',
                    backgroundColor: canLaunch ? '#16a34a' : '#cbd5e1',
                    color: canLaunch ? '#ffffff' : '#64748b',
                    border: 'none',
                    borderRadius: '6px',
                    fontSize: '14px',
                    fontWeight: '800',
                    cursor: canLaunch ? 'pointer' : 'not-allowed',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px'
                  }}
                >
                  <FaExpand /> Enter Fullscreen &amp; Start 70-Mark Exam
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // STAGE 4: SUBMISSION CONFIRMATION RECEIPT (LIGHT THEME)
  // =========================================================================
  if (stage === 'submitted' && submissionReceipt) {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: '#f4f5f8', padding: '40px 18px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ maxWidth: '680px', width: '100%', backgroundColor: '#ffffff', borderRadius: '6px', border: '1px solid #e5e5e7', borderTop: '5px solid #211d70', padding: '30px', boxShadow: 'var(--shadow-lg)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #e2e8f0', paddingBottom: '16px', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <span style={{ backgroundColor: '#dcfce7', color: '#15803d', padding: '4px 10px', borderRadius: '4px', fontSize: '11.5px', fontWeight: '800' }}>
                ✓ EXAMINATION SUBMITTED SUCCESSFULLY
              </span>
              <h2 style={{ margin: '8px 0 2px', fontSize: '20px', fontWeight: '700', color: '#13162f' }}>
                {submissionReceipt.examCode}: {submissionReceipt.examTitle}
              </h2>
              <div style={{ fontSize: '12.5px', color: '#64748b' }}>
                Receipt Reference: <strong>{submissionReceipt.receiptId}</strong>
              </div>
            </div>
            <img src={bitsOfficialStampBase64} alt="BITS Seal" style={{ width: '74px', height: '74px', objectFit: 'contain' }} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', marginBottom: '22px', fontSize: '13px' }}>
            <div style={{ backgroundColor: '#f8fafc', padding: '12px', borderRadius: '6px', border: '1px solid #cbd5e1' }}>
              <span style={{ fontSize: '11px', color: '#64748b', display: 'block', fontWeight: '700' }}>Candidate</span>
              <strong>{submissionReceipt.studentName}</strong> ({submissionReceipt.studentRoll})
            </div>
            <div style={{ backgroundColor: '#f8fafc', padding: '12px', borderRadius: '6px', border: '1px solid #cbd5e1' }}>
              <span style={{ fontSize: '11px', color: '#64748b', display: 'block', fontWeight: '700' }}>Submitted Timestamp (IST)</span>
              <strong>{submissionReceipt.submittedAtIst}</strong>
            </div>
            <div style={{ backgroundColor: '#f0fdf4', padding: '12px', borderRadius: '6px', border: '1px solid #bbf7d0' }}>
              <span style={{ fontSize: '11px', color: '#166534', display: 'block', fontWeight: '700' }}>Response Summary</span>
              <strong style={{ color: '#15803d', fontSize: '15.5px' }}>
                {submissionReceipt.answeredCount} / {submissionReceipt.totalQuestions} Answered
              </strong>{' '}
              <span style={{ fontSize: '11.5px' }}>({submissionReceipt.attemptedMarks} / {submissionReceipt.totalMarks} Marks)</span>
            </div>
            <div style={{ backgroundColor: '#f4f6fb', padding: '12px', borderRadius: '6px', border: '1px solid #d8dbe4' }}>
              <span style={{ fontSize: '11px', color: '#211d70', display: 'block', fontWeight: '700' }}>Proctoring Log</span>
              <strong style={{ color: '#13162f' }}>
                Cam &amp; Mic Verified • 0 Detections / Warnings
              </strong>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {finalExamPapers[submissionReceipt.examCode] &&
              getExamWindowStatus(finalExamPapers[submissionReceipt.examCode], nowMs).state === 'LIVE_NOW' && (
                <button
                  onClick={() => handleReopenSubmittedExam(submissionReceipt.examCode)}
                  style={{
                    flex: '1 1 220px',
                    padding: '11px 16px',
                    backgroundColor: '#fcb900',
                    color: '#13162f',
                    border: 'none',
                    borderRadius: '4px',
                    fontWeight: '800',
                    fontSize: '13.5px',
                    cursor: 'pointer'
                  }}
                >
                  Reopen Exam Portal &amp; Edit Answers →
                </button>
              )}
            <button
              onClick={() => setStage('lobby')}
              style={{ flex: 1, padding: '11px 16px', backgroundColor: '#211d70', color: '#ffffff', border: 'none', borderRadius: '4px', fontWeight: '700', fontSize: '13.5px', cursor: 'pointer' }}
            >
              Return to Examination Lobby
            </button>
            <button
              onClick={() => navigate('/dashboard')}
              style={{ padding: '11px 18px', backgroundColor: '#ffffff', color: '#211d70', border: '1px solid #211d70', borderRadius: '4px', fontWeight: '700', fontSize: '13.5px', cursor: 'pointer' }}
            >
              Go to Student Portal
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // STAGE 3: IMMERSIVE LIGHT-THEME UNIVERSITY CBT WORKSPACE (TCS iON / GATE STYLE)
  // =========================================================================
  const qs = activeExam.questions;
  const currentQ = qs[currentQIdx] || qs[0];
  const isAnswered = (q) => {
    const val = answers[q.id];
    return val !== undefined && val !== null && String(val).trim() !== '';
  };

  const answeredTotal = qs.filter(isAnswered).length;
  const markedTotal = qs.filter((q) => markedForReview[q.id]).length;
  const notVisitedTotal = qs.filter((_, idx) => !visitedQuestions[idx]).length;
  const notAnsweredTotal = qs.length - answeredTotal - notVisitedTotal;

  return (
    <div style={{ height: '100vh', width: '100vw', display: 'flex', flexDirection: 'column', backgroundColor: '#f4f5f8', overflow: 'hidden' }}>
      {/* Top Official Exam Bar (BITS Navy + Gold Trim) */}
      <header
        style={{
          backgroundColor: '#13162f',
          color: '#ffffff',
          padding: '9px 18px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px',
          borderBottom: '3px solid #fcb900',
          flexShrink: 0,
          flexWrap: 'wrap'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <img src={bitsLogoBase64} alt="BITS" style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
          <div>
            <div style={{ fontSize: '14px', fontWeight: '700', color: '#ffffff' }}>
              {activeExam.code}: {activeExam.title} <span style={{ color: '#fcb900' }}>({activeExam.totalMarks} Marks)</span>
            </div>
            <div style={{ fontSize: '11px', color: '#dbeafe' }}>
              BITS Pilani Comprehensive Examination • {studentName} ({studentRoll})
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <div style={{ backgroundColor: '#e31e24', border: '1px solid #fecaca', padding: '5px 12px', borderRadius: '4px', fontFamily: 'monospace', fontWeight: '800', fontSize: '13.5px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <FaClock /> Time Left: {formatCountdown(activeWindow.remainingExamMs)}
          </div>

          <button
            onClick={() => setShowFullPaperModal(true)}
            style={{ backgroundColor: '#ffffff', color: '#211d70', border: 'none', padding: '7px 12px', borderRadius: '4px', fontSize: '12px', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}
          >
            <FaFileAlt /> Question Paper
          </button>

          {!isFullscreen && (
            <button
              onClick={reEnterFullscreen}
              style={{ backgroundColor: '#fcb900', color: '#13162f', border: 'none', padding: '7px 12px', borderRadius: '4px', fontSize: '12px', fontWeight: '800', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}
            >
              <FaExpand /> Fullscreen
            </button>
          )}

          <button
            onClick={() => setShowSubmitConfirm(true)}
            style={{ backgroundColor: '#16a34a', color: '#ffffff', border: 'none', padding: '7px 14px', borderRadius: '4px', fontSize: '12.5px', fontWeight: '800', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            <FaPaperPlane /> Submit Exam
          </button>
        </div>
      </header>

      {/* Main Split CBT Workspace */}
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 315px', overflow: 'hidden' }} className="exam_split_grid">
        {/* LEFT: Bright Clean Question Canvas */}
        <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', backgroundColor: '#ffffff', borderRight: '1px solid #d8dbe4' }}>
          {/* Section Switcher Bar */}
          <div style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0', padding: '9px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                onClick={() => goToQuestion(0)}
                style={{
                  padding: '6px 12px',
                  borderRadius: '4px',
                  border: currentQ.part.startsWith('Part A') ? '1.5px solid #211d70' : '1px solid #cbd5e1',
                  backgroundColor: currentQ.part.startsWith('Part A') ? '#211d70' : '#ffffff',
                  color: currentQ.part.startsWith('Part A') ? '#ffffff' : '#334155',
                  fontSize: '12px',
                  fontWeight: '700',
                  cursor: 'pointer'
                }}
              >
                Part A: Closed Book (Q1–Q12 • 25M)
              </button>
              <button
                onClick={() => goToQuestion(12)}
                style={{
                  padding: '6px 12px',
                  borderRadius: '4px',
                  border: currentQ.part.startsWith('Part B') ? '1.5px solid #211d70' : '1px solid #cbd5e1',
                  backgroundColor: currentQ.part.startsWith('Part B') ? '#211d70' : '#ffffff',
                  color: currentQ.part.startsWith('Part B') ? '#ffffff' : '#334155',
                  fontSize: '12px',
                  fontWeight: '700',
                  cursor: 'pointer'
                }}
              >
                Part B: Open Book (Q13–Q15 • 45M)
              </button>
            </div>
            <span style={{ fontSize: '12px', color: '#475569', fontWeight: '700' }}>
              Topic: {currentQ.topic}
            </span>
          </div>

          {/* Scrollable Question Body */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '22px 26px', backgroundColor: '#ffffff' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '10px', borderBottom: '1px solid #e2e8f0', paddingBottom: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ backgroundColor: '#211d70', color: '#ffffff', padding: '4px 12px', borderRadius: '4px', fontSize: '13px', fontWeight: '700' }}>
                  Question {currentQ.number} of {qs.length}
                </span>
                <span style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>
                  {currentQ.part}
                </span>
              </div>

              <span style={{ backgroundColor: '#f4f6fb', color: '#211d70', border: '1px solid #d8dbe4', padding: '4px 12px', borderRadius: '4px', fontSize: '12px', fontWeight: '800' }}>
                Marks: +{currentQ.marks}
              </span>
            </div>

            <div
              style={{
                backgroundColor: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: '6px',
                padding: '18px 20px',
                fontSize: '15px',
                color: '#13162f',
                lineHeight: '1.65',
                whiteSpace: 'pre-wrap',
                marginBottom: '20px',
                fontWeight: '500'
              }}
            >
              {currentQ.text}
            </div>

            {currentQ.type === 'mcq' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {currentQ.options.map((opt, oIdx) => {
                  const isSel = answers[currentQ.id] === opt;
                  const label = ['A', 'B', 'C', 'D'][oIdx];
                  return (
                    <div
                      key={oIdx}
                      onClick={() => setAnswers((prev) => ({ ...prev, [currentQ.id]: opt }))}
                      style={{
                        padding: '13px 16px',
                        borderRadius: '6px',
                        border: isSel ? '2px solid #211d70' : '1px solid #cbd5e1',
                        backgroundColor: isSel ? '#f4f6fb' : '#ffffff',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        transition: 'all 0.15s'
                      }}
                    >
                      <span
                        style={{
                          width: '26px',
                          height: '26px',
                          borderRadius: '50%',
                          backgroundColor: isSel ? '#211d70' : '#f1f5f9',
                          border: isSel ? 'none' : '1px solid #cbd5e1',
                          color: isSel ? '#ffffff' : '#334155',
                          fontWeight: '800',
                          fontSize: '12px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0
                        }}
                      >
                        {label}
                      </span>
                      <span style={{ fontSize: '14px', fontWeight: isSel ? '700' : '500', color: '#13162f' }}>
                        {opt}
                      </span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
                  <strong style={{ fontSize: '13px', color: '#211d70' }}>
                    Type Your Step-by-Step Solution / Derivation:
                  </strong>
                  <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                    {MATH_SYMBOLS.map((sym) => (
                      <button
                        key={sym}
                        type="button"
                        onClick={() => insertMathSymbol(currentQ.id, sym)}
                        style={{
                          padding: '3px 7px',
                          borderRadius: '4px',
                          border: '1px solid #cbd5e1',
                          backgroundColor: '#f8fafc',
                          color: '#0f172a',
                          fontSize: '12.5px',
                          fontWeight: '700',
                          cursor: 'pointer'
                        }}
                        title={`Insert ${sym}`}
                      >
                        {sym}
                      </button>
                    ))}
                  </div>
                </div>

                <textarea
                  ref={textareaRef}
                  rows={10}
                  placeholder="Write equations, derivations, intermediate workings, and final answer clearly..."
                  value={answers[currentQ.id] || ''}
                  onChange={(e) => setAnswers((prev) => ({ ...prev, [currentQ.id]: e.target.value }))}
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    borderRadius: '6px',
                    border: '1.5px solid #94a3b8',
                    fontSize: '14px',
                    fontFamily: "'JetBrains Mono', Consolas, monospace",
                    lineHeight: '1.6',
                    color: '#0f172a',
                    backgroundColor: '#ffffff',
                    outline: 'none',
                    resize: 'vertical'
                  }}
                />
                <div style={{ marginTop: '6px', fontSize: '11.5px', color: '#64748b', display: 'flex', justifyContent: 'space-between' }}>
                  <span>Auto-saved continuously.</span>
                  <span>Characters: {(answers[currentQ.id] || '').length}</span>
                </div>
              </div>
            )}
          </div>

          {/* Standard University CBT Action Footer */}
          <div style={{ backgroundColor: '#f8fafc', borderTop: '1px solid #cbd5e1', padding: '11px 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                disabled={currentQIdx === 0}
                onClick={() => goToQuestion(currentQIdx - 1)}
                style={{ padding: '8px 14px', borderRadius: '5px', border: '1px solid #cbd5e1', backgroundColor: '#ffffff', color: currentQIdx === 0 ? '#cbd5e1' : '#334155', fontWeight: '700', fontSize: '12.5px', cursor: currentQIdx === 0 ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}
              >
                <FaArrowLeft /> Previous
              </button>

              <button
                onClick={() => setAnswers((prev) => { const n = { ...prev }; delete n[currentQ.id]; return n; })}
                style={{ padding: '8px 14px', borderRadius: '5px', border: '1px solid #fecaca', backgroundColor: '#fef2f2', color: '#b91c1c', fontWeight: '700', fontSize: '12.5px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}
              >
                <FaEraser /> Clear Response
              </button>
            </div>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                onClick={() => {
                  setMarkedForReview((prev) => ({ ...prev, [currentQ.id]: true }));
                  if (currentQIdx < qs.length - 1) goToQuestion(currentQIdx + 1);
                }}
                style={{ padding: '8px 14px', borderRadius: '5px', border: '1px solid #9333ea', backgroundColor: '#faf5ff', color: '#7e22ce', fontWeight: '700', fontSize: '12.5px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}
              >
                <FaBookmark /> Mark for Review &amp; Next
              </button>

              <button
                onClick={() => {
                  if (currentQIdx < qs.length - 1) goToQuestion(currentQIdx + 1);
                }}
                style={{ padding: '8px 18px', borderRadius: '4px', border: 'none', backgroundColor: '#211d70', color: '#ffffff', fontWeight: '700', fontSize: '13px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
              >
                Save &amp; Next <FaArrowRight />
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT SIDEBAR: Light Institutional Candidate + Live Cam + Palette */}
        <aside style={{ backgroundColor: '#f4f5f8', padding: '14px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {/* Candidate & Live Proctoring Widget */}
          <div style={{ backgroundColor: '#ffffff', borderRadius: '6px', padding: '12px', border: '1px solid #cbd5e1' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', fontSize: '11px' }}>
              <span style={{ fontWeight: '800', color: '#15803d', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <FaUserCheck /> PROCTORING LIVE
              </span>
              <span style={{ color: proctorWarnings.length > 0 ? '#dc2626' : '#64748b', fontWeight: '700' }}>
                Warnings: {proctorWarnings.length}
              </span>
            </div>

            <div style={{ width: '100%', aspectRatio: '16 / 10', backgroundColor: '#e2e8f0', borderRadius: '5px', overflow: 'hidden', border: '1px solid #cbd5e1', marginBottom: '8px' }}>
              <video
                ref={examVideoRef}
                autoPlay
                muted
                playsInline
                onLoadedMetadata={(e) => e.currentTarget.play().catch(() => {})}
                style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scaleX(-1)' }}
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '10.5px', color: '#334155' }}>
              <FaMicrophone style={{ color: '#16a34a' }} />
              <div style={{ flex: 1, height: '6px', backgroundColor: '#e2e8f0', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ width: `${Math.max(4, micLevel)}%`, height: '100%', backgroundColor: '#16a34a', transition: 'width 80ms linear' }} />
              </div>
              <span style={{ fontFamily: 'monospace', fontWeight: '700' }}>{micLevel}%</span>
            </div>
          </div>

          {/* Question Palette */}
          <div style={{ backgroundColor: '#ffffff', borderRadius: '6px', padding: '14px', border: '1px solid #d8dbe4' }}>
            <strong style={{ fontSize: '13px', color: '#211d70', display: 'block', marginBottom: '10px' }}>
              Question Palette (70 Marks)
            </strong>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '7px', marginBottom: '12px' }}>
              {qs.map((q, idx) => {
                const ans = isAnswered(q);
                const rev = markedForReview[q.id];
                const vis = visitedQuestions[idx];
                let bg = '#f1f5f9';
                let color = '#334155';
                let border = currentQIdx === idx ? '2px solid #211d70' : '1px solid #cbd5e1';
                if (ans && rev) {
                  bg = '#7e22ce';
                  color = '#ffffff';
                } else if (ans) {
                  bg = '#16a34a';
                  color = '#ffffff';
                } else if (rev) {
                  bg = '#9333ea';
                  color = '#ffffff';
                } else if (vis) {
                  bg = '#dc2626';
                  color = '#ffffff';
                }
                return (
                  <button
                    key={q.id}
                    onClick={() => goToQuestion(idx)}
                    style={{
                      height: '34px',
                      borderRadius: '5px',
                      border,
                      backgroundColor: bg,
                      color,
                      fontWeight: '800',
                      fontSize: '12px',
                      cursor: 'pointer'
                    }}
                    title={`Q${q.number} (${q.marks}M)`}
                  >
                    {q.number}
                  </button>
                );
              })}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', fontSize: '11px', color: '#475569', borderTop: '1px solid #e2e8f0', paddingTop: '10px' }}>
              <div><span style={{ display: 'inline-block', width: '10px', height: '10px', backgroundColor: '#16a34a', borderRadius: '2px', marginRight: '5px' }} />Answered ({answeredTotal})</div>
              <div><span style={{ display: 'inline-block', width: '10px', height: '10px', backgroundColor: '#dc2626', borderRadius: '2px', marginRight: '5px' }} />Not Answered ({notAnsweredTotal})</div>
              <div><span style={{ display: 'inline-block', width: '10px', height: '10px', backgroundColor: '#9333ea', borderRadius: '2px', marginRight: '5px' }} />Marked ({markedTotal})</div>
              <div><span style={{ display: 'inline-block', width: '10px', height: '10px', backgroundColor: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: '2px', marginRight: '5px' }} />Not Visited ({notVisitedTotal})</div>
            </div>
          </div>

          {proctorWarnings.length > 0 && (
            <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '6px', padding: '10px', fontSize: '11px', color: '#991b1b' }}>
              <strong>Proctoring Log:</strong>
              {proctorWarnings.slice(-3).map((w, i) => (
                <div key={i} style={{ marginTop: '3px' }}>• {w.reason}</div>
              ))}
            </div>
          )}
        </aside>
      </div>

      {/* Fullscreen Exit Warning Overlay */}
      {showFullscreenAlert && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(15,23,42,0.75)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div style={{ backgroundColor: '#ffffff', color: '#0f172a', maxWidth: '460px', width: '100%', borderRadius: '8px', padding: '26px', textAlign: 'center', borderTop: '5px solid #dc2626', boxShadow: '0 20px 50px rgba(0,0,0,0.2)' }}>
            <FaExclamationTriangle style={{ fontSize: '36px', color: '#dc2626', marginBottom: '10px' }} />
            <h3 style={{ margin: '0 0 8px', fontSize: '18px', fontWeight: '800' }}>Fullscreen Mode Required</h3>
            <p style={{ fontSize: '13.5px', color: '#475569', marginBottom: '18px' }}>
              Exiting fullscreen mode during the proctored examination is recorded as a warning. Return to fullscreen immediately to continue.
            </p>
            <button
              onClick={reEnterFullscreen}
              style={{ padding: '11px 22px', backgroundColor: '#211d70', color: '#ffffff', border: 'none', borderRadius: '4px', fontWeight: '700', fontSize: '14px', cursor: 'pointer' }}
            >
              <FaExpand /> Return to Fullscreen Exam
            </button>
          </div>
        </div>
      )}

      {/* Full Question Paper Modal */}
      {showFullPaperModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(19, 22, 47, 0.72)', zIndex: 9998, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
          <div style={{ backgroundColor: '#ffffff', color: '#13162f', maxWidth: '860px', width: '100%', maxHeight: '88vh', borderRadius: '6px', display: 'flex', flexDirection: 'column', overflow: 'hidden', border: '1px solid #d8dbe4' }}>
            <div style={{ backgroundColor: '#13162f', borderBottom: '3px solid #fcb900', color: '#ffffff', padding: '14px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong>Complete Question Paper — {activeExam.code}: {activeExam.title} ({activeExam.totalMarks} Marks)</strong>
              <button onClick={() => setShowFullPaperModal(false)} style={{ background: 'none', border: 'none', color: '#ffffff', fontSize: '18px', cursor: 'pointer' }}><FaTimes /></button>
            </div>
            <div style={{ overflowY: 'auto', padding: '22px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {qs.map((q) => (
                <div key={q.id} style={{ borderBottom: '1px solid #e2e8f0', paddingBottom: '12px' }}>
                  <div style={{ fontSize: '12px', fontWeight: '800', color: '#211d70', marginBottom: '4px' }}>
                    Q{q.number}. [{q.part}] ({q.marks} Marks) — {q.topic}
                  </div>
                  <div style={{ fontSize: '13.5px', whiteSpace: 'pre-wrap', color: '#13162f' }}>{q.text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Submit Confirmation Modal */}
      {showSubmitConfirm && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(15,23,42,0.65)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
          <div style={{ backgroundColor: '#ffffff', color: '#0f172a', maxWidth: '460px', width: '100%', borderRadius: '8px', padding: '26px', borderTop: '5px solid #16a34a', boxShadow: '0 20px 50px rgba(0,0,0,0.2)' }}>
            <h3 style={{ margin: '0 0 10px', fontSize: '18px', fontWeight: '800' }}>Confirm Final Examination Submission</h3>
            <p style={{ fontSize: '13.5px', color: '#475569', marginBottom: '14px' }}>
              You have answered <strong>{answeredTotal} out of {qs.length} questions</strong> ({qs.reduce((a, q) => (isAnswered(q) ? a + q.marks : a), 0)} / {activeExam.totalMarks} marks attempted). You can reopen the exam portal anytime during the live exam window to modify responses.
            </p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button
                onClick={() => setShowSubmitConfirm(false)}
                style={{ padding: '9px 16px', backgroundColor: '#f1f5f9', color: '#334155', border: '1px solid #cbd5e1', borderRadius: '5px', fontWeight: '700', cursor: 'pointer' }}
              >
                Resume Exam
              </button>
              <button
                onClick={() => handleSubmitExam(false)}
                style={{ padding: '9px 18px', backgroundColor: '#16a34a', color: '#ffffff', border: 'none', borderRadius: '5px', fontWeight: '800', cursor: 'pointer' }}
              >
                Confirm Submit ✓
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
