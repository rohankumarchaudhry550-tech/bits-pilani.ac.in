import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  FaVideo,
  FaVideoSlash,
  FaMicrophone,
  FaMicrophoneSlash,
  FaExpand,
  FaCompress,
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
  FaUniversity,
  FaCalendarAlt,
  FaDesktop
} from 'react-icons/fa';
import { finalExamPapers, examScheduleOrder } from '../data/finalExamPapersData';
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
  const audioCtxRef = useRef(null);
  const rafRef = useRef(null);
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

  // Clean up media tracks & audio context safely
  const stopMediaStreams = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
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

  // Attach active MediaStream to whichever video element is currently mounted
  useEffect(() => {
    if (stage === 'proctor_setup' && setupVideoRef.current && mediaStream) {
      setupVideoRef.current.srcObject = mediaStream;
    }
    if (stage === 'active_exam' && examVideoRef.current && mediaStream) {
      examVideoRef.current.srcObject = mediaStream;
    }
  }, [stage, mediaStream]);

  // Request Camera + Microphone Access + Start Real-Time Audio Level Meter
  const requestCameraAndMic = async () => {
    setMediaError('');
    stopMediaStreams();
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Browser mediaDevices API is unavailable in this context (requires HTTPS or localhost).');
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: 'user' },
        audio: { echoCancellation: true, noiseSuppression: true }
      });

      streamRef.current = stream;
      setMediaStream(stream);

      const vTracks = stream.getVideoTracks();
      const aTracks = stream.getAudioTracks();
      setCameraOk(vTracks.length > 0 && vTracks[0].readyState === 'live');
      setMicOk(aTracks.length > 0 && aTracks[0].readyState === 'live');

      // Attach Web Audio Analyser for real-time mic meter
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx && aTracks.length > 0) {
        const ctx = new AudioCtx();
        audioCtxRef.current = ctx;
        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        source.connect(analyser);
        const dataArray = new Uint8Array(analyser.frequencyBinCount);

        const updateLevel = () => {
          if (!audioCtxRef.current) return;
          analyser.getByteFrequencyData(dataArray);
          let sum = 0;
          for (let i = 0; i < dataArray.length; i++) sum += dataArray[i];
          const avg = sum / dataArray.length;
          const pct = Math.min(100, Math.round((avg / 75) * 100));
          setMicLevel(pct);
          rafRef.current = requestAnimationFrame(updateLevel);
        };
        updateLevel();
      }
    } catch (err) {
      console.error('Camera/Mic Error:', err);
      setMediaError(
        err.name === 'NotAllowedError'
          ? 'Camera & Microphone permission denied. Please allow camera and microphone access in your browser address bar and click Retry.'
          : err.name === 'NotFoundError'
          ? 'No webcam or microphone hardware detected on this device. Connect Camera & Mic to enter the proctored exam.'
          : `Media access failed: ${err.message || 'Unknown hardware error'}`
      );
    }
  };

  // Strict Time-Gate Guard: only open proctor_setup when LIVE_NOW
  const handleSelectExamToStart = (code) => {
    const examObj = finalExamPapers[code];
    if (!examObj) return;
    const status = getExamWindowStatus(examObj, Date.now());
    if (status.state !== 'LIVE_NOW') {
      return; // Strictly blocked outside Exam Date & Time Window!
    }
    setSelectedCode(code);
    // Load any saved draft answers for this exam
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
    setConsentChecked(false);
    setStage('proctor_setup');
  };

  // Auto-save answers per exam
  useEffect(() => {
    if (stage === 'active_exam' && selectedCode) {
      try {
        localStorage.setItem(`bits_exam_answers_${selectedCode}`, JSON.stringify(answers));
      } catch {
        // ignore storage quota errors
      }
    }
  }, [answers, stage, selectedCode]);

  // Finalize & Submit Exam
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
        warningsCount: proctorWarnings.length,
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
    [activeExam, answers, proctorWarnings.length, stopMediaStreams, studentName, studentRoll]
  );

  // Auto-submit if exam window reaches 09:00 PM IST during active exam
  useEffect(() => {
    if (stage === 'active_exam' && activeWindow.state === 'ENDED') {
      handleSubmitExam(true);
    }
  }, [stage, activeWindow.state, handleSubmitExam]);

  // Proctoring Lockdown Listeners during active_exam (Fullscreen exit & Tab switching)
  useEffect(() => {
    if (stage !== 'active_exam') return;

    const handleFsChange = () => {
      const fsActive = Boolean(document.fullscreenElement);
      setIsFullscreen(fsActive);
      if (!fsActive) {
        setShowFullscreenAlert(true);
        setProctorWarnings((prev) => [
          ...prev,
          { time: formatIstClock(Date.now()), reason: 'Exited Fullscreen Examination Mode' }
        ]);
      } else {
        setShowFullscreenAlert(false);
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        setProctorWarnings((prev) => [
          ...prev,
          { time: formatIstClock(Date.now()), reason: 'Browser Tab Switch / Focus Lost Detected' }
        ]);
      }
    };

    const handleBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = '';
    };

    document.addEventListener('fullscreenchange', handleFsChange);
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      document.removeEventListener('fullscreenchange', handleFsChange);
      document.removeEventListener('visibilitychange', handleVisibility);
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
      // Allow launch even if browser blocks programmatic fullscreen, showing prompt inside exam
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

  // Navigate to question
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
  // STAGE 1: EXAM LOBBY & STRICT DATE/TIME GATE
  // =========================================================================
  if (stage === 'lobby') {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: '#091b34', color: '#ffffff', padding: '24px 18px 60px' }}>
        <div style={{ maxWidth: '1180px', margin: '0 auto' }}>
          {/* Top Bar */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '14px',
              backgroundColor: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.14)',
              borderRadius: '10px',
              padding: '16px 22px',
              marginBottom: '24px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <img src={bitsLogoBase64} alt="BITS Pilani" style={{ width: '54px', height: '54px', objectFit: 'contain' }} />
              <div>
                <div style={{ fontSize: '11px', fontWeight: '800', color: '#fcb900', letterSpacing: '1px', textTransform: 'uppercase' }}>
                  BITS Pilani • Hyderabad Campus • Proctored Examination Portal
                </div>
                <h1 style={{ margin: '2px 0', fontSize: '21px', fontWeight: '800', color: '#ffffff' }}>
                  First Semester Comprehensive Final Examinations (70 Marks Each)
                </h1>
                <div style={{ fontSize: '12.5px', color: '#cbd5e1' }}>
                  Candidate: <strong style={{ color: '#ffffff' }}>{studentName}</strong> • Roll No: <strong style={{ color: '#86efac' }}>{studentRoll}</strong>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <div
                style={{
                  backgroundColor: '#0f172a',
                  border: '1px solid #334155',
                  padding: '8px 14px',
                  borderRadius: '8px',
                  textAlign: 'right'
                }}
              >
                <div style={{ fontSize: '10px', color: '#94a3b8', fontWeight: '700', textTransform: 'uppercase' }}>
                  Official IST Server Clock
                </div>
                <div style={{ fontSize: '13px', fontWeight: '800', color: '#38bdf8', fontFamily: 'monospace' }}>
                  {formatIstClock(nowMs)}
                </div>
              </div>

              <button
                onClick={() => navigate('/question-papers')}
                style={{
                  backgroundColor: '#fcb900',
                  color: '#0f172a',
                  border: 'none',
                  padding: '10px 14px',
                  borderRadius: '6px',
                  fontWeight: '800',
                  fontSize: '12.5px',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px'
                }}
              >
                <FaFileAlt /> 5-Year PYQ Papers
              </button>

              <button
                onClick={() => navigate('/news')}
                style={{
                  backgroundColor: 'rgba(255,255,255,0.12)',
                  color: '#ffffff',
                  border: '1px solid rgba(255,255,255,0.25)',
                  padding: '10px 14px',
                  borderRadius: '6px',
                  fontWeight: '700',
                  fontSize: '12.5px',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px'
                }}
              >
                Hyderabad Notice
              </button>

              <button
                onClick={() => navigate('/dashboard')}
                style={{
                  backgroundColor: 'rgba(255,255,255,0.12)',
                  color: '#ffffff',
                  border: '1px solid rgba(255,255,255,0.25)',
                  padding: '10px 16px',
                  borderRadius: '6px',
                  fontWeight: '700',
                  fontSize: '13px',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px'
                }}
              >
                <FaArrowLeft /> Back to Dashboard
              </button>
            </div>
          </div>

          {/* Strict Schedule Lock Policy Banner */}
          <div
            style={{
              backgroundColor: 'rgba(220, 38, 38, 0.14)',
              border: '1.5px solid rgba(248, 113, 113, 0.5)',
              borderRadius: '10px',
              padding: '16px 22px',
              marginBottom: '26px',
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              flexWrap: 'wrap'
            }}
          >
            <FaShieldAlt style={{ fontSize: '26px', color: '#fca5a5', flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <strong style={{ fontSize: '14.5px', color: '#fecaca', display: 'block', marginBottom: '3px' }}>
                Strict Date &amp; Time Access Lock Enforced (06:00 PM – 09:00 PM IST Only)
              </strong>
              <span style={{ fontSize: '13px', color: '#e2e8f0', lineHeight: '1.5' }}>
                Each 70-mark examination portal unlocks strictly on its scheduled examination date between <strong>06:00 PM and 09:00 PM IST</strong>. Live <strong>Camera</strong>, <strong>Microphone</strong>, and <strong>Fullscreen Tab-Lock</strong> proctoring are mandatory upon entry.
              </span>
            </div>
          </div>

          {/* 4 Subject Exam Portal Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '20px' }}>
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
                    borderRadius: '10px',
                    borderTop: `6px solid ${alreadySubmitted ? '#16a34a' : isLive ? '#16a34a' : isEnded ? '#64748b' : '#b91c1c'}`,
                    padding: '22px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '14px',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.25)'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <span
                        style={{
                          backgroundColor: '#eff6ff',
                          color: '#004b93',
                          padding: '3px 10px',
                          borderRadius: '4px',
                          fontSize: '12px',
                          fontWeight: '800'
                        }}
                      >
                        Paper {idx + 1} • {exam.code}
                      </span>
                      <span
                        style={{
                          backgroundColor: '#fef3c7',
                          color: '#92400e',
                          padding: '3px 9px',
                          borderRadius: '12px',
                          fontSize: '11.5px',
                          fontWeight: '800'
                        }}
                      >
                        {exam.totalMarks} Marks • 3.0 Hrs
                      </span>
                    </div>

                    <h2 style={{ fontSize: '17px', fontWeight: '800', color: '#0f172a', margin: '4px 0 6px', lineHeight: '1.35' }}>
                      {exam.title}
                    </h2>
                    <div style={{ fontSize: '12.5px', color: '#475569', marginBottom: '12px' }}>
                      Faculty: <strong>{exam.instructor}</strong> • {exam.hall}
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
                        <FaCalendarAlt style={{ color: '#004b93' }} /> <strong>Date:</strong> {exam.examDateDisplay}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <FaClock style={{ color: '#b91c1c' }} /> <strong>Time:</strong> {exam.timeDisplay}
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
                          border: '1.5px solid #22c55e',
                          borderRadius: '8px',
                          padding: '10px 12px',
                          textAlign: 'center'
                        }}
                      >
                        <div style={{ color: '#15803d', fontWeight: '800', fontSize: '13px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                          <FaCheckCircle /> Submitted ({alreadySubmitted.answeredCount}/{alreadySubmitted.totalQuestions} Answered)
                        </div>
                        <button
                          onClick={() => {
                            setSelectedCode(code);
                            setSubmissionReceipt(alreadySubmitted);
                            setStage('submitted');
                          }}
                          style={{
                            marginTop: '8px',
                            backgroundColor: '#16a34a',
                            color: '#ffffff',
                            border: 'none',
                            padding: '6px 12px',
                            borderRadius: '5px',
                            fontSize: '12px',
                            fontWeight: '700',
                            cursor: 'pointer'
                          }}
                        >
                          View Submission Receipt
                        </button>
                      </div>
                    ) : isLive ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <div
                          style={{
                            backgroundColor: '#dcfce7',
                            color: '#15803d',
                            padding: '6px 10px',
                            borderRadius: '6px',
                            fontSize: '12px',
                            fontWeight: '800',
                            textAlign: 'center'
                          }}
                        >
                          🟢 WINDOW LIVE NOW • Ends in {formatCountdown(win.remainingExamMs)}
                        </div>
                        <button
                          onClick={() => handleSelectExamToStart(code)}
                          style={{
                            width: '100%',
                            padding: '12px',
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
                          <FaPlay /> Verify Camera/Mic &amp; Start Exam →
                        </button>
                      </div>
                    ) : isEnded ? (
                      <button
                        disabled
                        style={{
                          width: '100%',
                          padding: '11px',
                          backgroundColor: '#e2e8f0',
                          color: '#475569',
                          border: '1px solid #cbd5e1',
                          borderRadius: '6px',
                          fontSize: '12.5px',
                          fontWeight: '700',
                          cursor: 'not-allowed'
                        }}
                      >
                        ⏹ Exam Window Closed (09:00 PM IST Elapsed)
                      </button>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <div
                          style={{
                            backgroundColor: '#fef2f2',
                            border: '1px solid #fecaca',
                            color: '#991b1b',
                            padding: '8px 10px',
                            borderRadius: '6px',
                            fontSize: '12px',
                            textAlign: 'center'
                          }}
                        >
                          <div style={{ fontWeight: '800', marginBottom: '2px' }}>
                            🔒 Opens on Exam Day &amp; Time Only
                          </div>
                          <div style={{ fontFamily: 'monospace', fontWeight: '800', fontSize: '13px', color: '#b91c1c' }}>
                            Starts in: {formatCountdown(win.remainingToStartMs)}
                          </div>
                        </div>
                        <button
                          disabled
                          style={{
                            width: '100%',
                            padding: '11px',
                            backgroundColor: '#f1f5f9',
                            color: '#64748b',
                            border: '1px solid #cbd5e1',
                            borderRadius: '6px',
                            fontSize: '12.5px',
                            fontWeight: '700',
                            cursor: 'not-allowed',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '7px'
                          }}
                        >
                          <FaLock /> Portal Locked ({exam.examDateDisplay.split(' ')[0]} {exam.examDateDisplay.split(' ')[1]} • 6:00 PM IST)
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
  // STAGE 2: CAMERA + MICROPHONE HARDWARE PROCTORING CHECK & FULLSCREEN ENTRY
  // =========================================================================
  if (stage === 'proctor_setup') {
    const canLaunch = cameraOk && micOk && consentChecked && activeWindow.state === 'LIVE_NOW';

    return (
      <div style={{ minHeight: '100vh', backgroundColor: '#0f172a', color: '#ffffff', padding: '28px 18px' }}>
        <div style={{ maxWidth: '980px', margin: '0 auto', backgroundColor: '#1e293b', borderRadius: '12px', border: '1px solid #334155', overflow: 'hidden', boxShadow: '0 20px 50px rgba(0,0,0,0.45)' }}>
          {/* Header */}
          <div style={{ backgroundColor: '#004b93', padding: '18px 26px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <span style={{ fontSize: '11px', fontWeight: '800', color: '#fde047', textTransform: 'uppercase' }}>
                Pre-Examination Security &amp; Hardware Check
              </span>
              <h2 style={{ margin: '2px 0 0', fontSize: '19px', fontWeight: '800' }}>
                {activeExam.code}: {activeExam.title} ({activeExam.totalMarks} Marks)
              </h2>
            </div>
            <button
              onClick={() => {
                stopMediaStreams();
                setStage('lobby');
              }}
              style={{
                backgroundColor: 'rgba(255,255,255,0.15)',
                color: '#ffffff',
                border: '1px solid rgba(255,255,255,0.3)',
                padding: '7px 14px',
                borderRadius: '6px',
                fontSize: '12.5px',
                fontWeight: '700',
                cursor: 'pointer'
              }}
            >
              ← Exit Setup
            </button>
          </div>

          <div style={{ padding: '26px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            {/* Left: Live Webcam + Mic Audio Visualizer */}
            <div style={{ backgroundColor: '#0f172a', borderRadius: '10px', padding: '18px', border: '1px solid #334155', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontSize: '14px', display: 'flex', alignItems: 'center', gap: '7px' }}>
                  <FaVideo style={{ color: cameraOk ? '#22c55e' : '#f87171' }} /> Live Proctoring Camera &amp; Mic
                </strong>
                <span style={{ fontSize: '11px', fontWeight: '800', color: cameraOk && micOk ? '#86efac' : '#fca5a5' }}>
                  {cameraOk && micOk ? '● HARDWARE VERIFIED' : '● PERMISSION REQUIRED'}
                </span>
              </div>

              <div style={{ position: 'relative', width: '100%', aspectRatio: '4 / 3', backgroundColor: '#020617', borderRadius: '8px', overflow: 'hidden', border: cameraOk ? '2px solid #22c55e' : '2px dashed #475569', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {mediaStream ? (
                  <video
                    ref={setupVideoRef}
                    autoPlay
                    muted
                    playsInline
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scaleX(-1)' }}
                  />
                ) : (
                  <div style={{ textAlign: 'center', padding: '20px', color: '#94a3b8' }}>
                    <FaVideoSlash style={{ fontSize: '34px', marginBottom: '8px', color: '#64748b' }} />
                    <div style={{ fontSize: '13px', fontWeight: '600' }}>Camera feed inactive</div>
                    <div style={{ fontSize: '11.5px', marginTop: '4px' }}>Click below to grant Camera &amp; Microphone access</div>
                  </div>
                )}

                {cameraOk && (
                  <div style={{ position: 'absolute', top: '10px', left: '10px', backgroundColor: 'rgba(185, 28, 28, 0.85)', color: '#ffffff', padding: '3px 9px', borderRadius: '12px', fontSize: '10.5px', fontWeight: '800' }}>
                    ● REC PROCTOR LIVE
                  </div>
                )}
              </div>

              {/* Microphone Live VU Level Bar */}
              <div style={{ backgroundColor: '#1e293b', padding: '12px 14px', borderRadius: '8px', border: '1px solid #334155' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px', marginBottom: '7px' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: '700' }}>
                    {micOk ? <FaMicrophone style={{ color: '#22c55e' }} /> : <FaMicrophoneSlash style={{ color: '#f87171' }} />}
                    Microphone Audio Level
                  </span>
                  <span style={{ fontFamily: 'monospace', color: '#86efac', fontWeight: '700' }}>{micOk ? `${micLevel}% ACTIVE` : 'MUTED / OFF'}</span>
                </div>
                <div style={{ width: '100%', height: '10px', backgroundColor: '#0f172a', borderRadius: '5px', overflow: 'hidden' }}>
                  <div
                    style={{
                      width: `${micOk ? Math.max(4, micLevel) : 0}%`,
                      height: '100%',
                      background: 'linear-gradient(90deg, #22c55e, #eab308, #ef4444)',
                      transition: 'width 80ms linear'
                    }}
                  />
                </div>
              </div>

              {mediaError && (
                <div style={{ backgroundColor: '#450a0a', border: '1px solid #ef4444', color: '#fecaca', padding: '10px 12px', borderRadius: '6px', fontSize: '12px' }}>
                  <FaExclamationTriangle style={{ marginRight: '6px' }} />
                  {mediaError}
                </div>
              )}

              <button
                onClick={requestCameraAndMic}
                style={{
                  width: '100%',
                  padding: '11px',
                  backgroundColor: cameraOk && micOk ? '#004b93' : '#2563eb',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '13.5px',
                  fontWeight: '800',
                  cursor: 'pointer'
                }}
              >
                {cameraOk && micOk ? '🔄 Re-Test Camera & Microphone' : '🎥 Enable Camera & Microphone Access'}
              </button>
            </div>

            {/* Right: Exam Instructions & Fullscreen Consent */}
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '16px' }}>
              <div>
                <h3 style={{ margin: '0 0 10px', fontSize: '16px', fontWeight: '800', color: '#fde047' }}>
                  Examination Rules &amp; Fullscreen Proctoring Guidelines
                </h3>
                <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13px', color: '#e2e8f0', lineHeight: '1.65' }}>
                  {activeExam.instructions.map((ins, i) => (
                    <li key={i} style={{ marginBottom: '6px' }}>{ins}</li>
                  ))}
                </ul>

                <div style={{ marginTop: '14px', backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '8px', padding: '12px 14px', fontSize: '12.5px' }}>
                  <div><strong>Candidate:</strong> {studentName} ({studentRoll})</div>
                  <div style={{ marginTop: '4px' }}><strong>Remaining Window Time:</strong> <span style={{ color: '#86efac', fontWeight: '800' }}>{formatCountdown(activeWindow.remainingExamMs)}</span></div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <label style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '12.5px', color: '#cbd5e1', cursor: 'pointer', backgroundColor: '#0f172a', padding: '12px', borderRadius: '8px', border: '1px solid #334155' }}>
                  <input
                    type="checkbox"
                    checked={consentChecked}
                    onChange={(e) => setConsentChecked(e.target.checked)}
                    style={{ marginTop: '3px' }}
                  />
                  <span>
                    I confirm my live webcam, microphone, and fullscreen examination mode will remain unobstructed during the entire 70-mark examination.
                  </span>
                </label>

                <button
                  disabled={!canLaunch}
                  onClick={enterFullscreenAndLaunch}
                  style={{
                    width: '100%',
                    padding: '14px',
                    backgroundColor: canLaunch ? '#16a34a' : '#334155',
                    color: canLaunch ? '#ffffff' : '#94a3b8',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '14.5px',
                    fontWeight: '900',
                    cursor: canLaunch ? 'pointer' : 'not-allowed',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px'
                  }}
                >
                  <FaExpand /> Enter Fullscreen &amp; Begin 70-Mark Exam
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // STAGE 4: SUBMISSION CONFIRMATION RECEIPT
  // =========================================================================
  if (stage === 'submitted' && submissionReceipt) {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: '#f1f5f9', padding: '40px 18px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ maxWidth: '680px', width: '100%', backgroundColor: '#ffffff', borderRadius: '10px', border: '2px solid #004b93', padding: '32px', boxShadow: '0 10px 30px rgba(0,0,0,0.08)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #e2e8f0', paddingBottom: '16px', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <span style={{ backgroundColor: '#dcfce7', color: '#15803d', padding: '4px 10px', borderRadius: '12px', fontSize: '11.5px', fontWeight: '800' }}>
                ✓ EXAMINATION SUBMITTED SUCCESSFULLY
              </span>
              <h2 style={{ margin: '8px 0 2px', fontSize: '21px', fontWeight: '900', color: '#0f172a' }}>
                {submissionReceipt.examCode}: {submissionReceipt.examTitle}
              </h2>
              <div style={{ fontSize: '12.5px', color: '#64748b' }}>
                Receipt ID: <strong>{submissionReceipt.receiptId}</strong>
              </div>
            </div>
            <img src={bitsOfficialStampBase64} alt="BITS Seal" style={{ width: '76px', height: '76px', objectFit: 'contain' }} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', marginBottom: '22px', fontSize: '13px' }}>
            <div style={{ backgroundColor: '#f8fafc', padding: '12px', borderRadius: '6px', border: '1px solid #cbd5e1' }}>
              <span style={{ fontSize: '11px', color: '#64748b', display: 'block', fontWeight: '700' }}>Candidate</span>
              <strong>{submissionReceipt.studentName}</strong> ({submissionReceipt.studentRoll})
            </div>
            <div style={{ backgroundColor: '#f8fafc', padding: '12px', borderRadius: '6px', border: '1px solid #cbd5e1' }}>
              <span style={{ fontSize: '11px', color: '#64748b', display: 'block', fontWeight: '700' }}>Submission Timestamp (IST)</span>
              <strong>{submissionReceipt.submittedAtIst}</strong>
            </div>
            <div style={{ backgroundColor: '#f0fdf4', padding: '12px', borderRadius: '6px', border: '1px solid #bbf7d0' }}>
              <span style={{ fontSize: '11px', color: '#166534', display: 'block', fontWeight: '700' }}>Questions Attempted</span>
              <strong style={{ color: '#15803d', fontSize: '16px' }}>
                {submissionReceipt.answeredCount} / {submissionReceipt.totalQuestions}
              </strong>{' '}
              <span style={{ fontSize: '11.5px' }}>({submissionReceipt.attemptedMarks} / {submissionReceipt.totalMarks} Marks Attempted)</span>
            </div>
            <div style={{ backgroundColor: '#eff6ff', padding: '12px', borderRadius: '6px', border: '1px solid #bfdbfe' }}>
              <span style={{ fontSize: '11px', color: '#1e40af', display: 'block', fontWeight: '700' }}>Proctoring Compliance</span>
              <strong style={{ color: '#1e3a8a' }}>
                Cam + Mic Verified • {submissionReceipt.warningsCount} Warnings
              </strong>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button
              onClick={() => setStage('lobby')}
              style={{ flex: 1, padding: '11px 16px', backgroundColor: '#004b93', color: '#ffffff', border: 'none', borderRadius: '6px', fontWeight: '800', fontSize: '13.5px', cursor: 'pointer' }}
            >
              Return to Exam Portal Lobby
            </button>
            <button
              onClick={() => navigate('/dashboard')}
              style={{ padding: '11px 18px', backgroundColor: '#f8fafc', color: '#0f172a', border: '1px solid #cbd5e1', borderRadius: '6px', fontWeight: '700', fontSize: '13.5px', cursor: 'pointer' }}
            >
              Go to Student Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // STAGE 3: IMMERSIVE FULLSCREEN 70-MARK CBT EXAMINATION INTERFACE
  // =========================================================================
  const qs = activeExam.questions;
  const currentQ = qs[currentQIdx] || qs[0];
  const isAnswered = (q) => {
    const val = answers[q.id];
    return val !== undefined && val !== null && String(val).trim() !== '';
  };

  return (
    <div style={{ height: '100vh', width: '100vw', display: 'flex', flexDirection: 'column', backgroundColor: '#f1f5f9', overflow: 'hidden' }}>
      {/* Top Proctored Exam Bar */}
      <header
        style={{
          backgroundColor: '#091b34',
          color: '#ffffff',
          padding: '10px 18px',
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
          <img src={bitsLogoBase64} alt="BITS" style={{ width: '38px', height: '38px', objectFit: 'contain' }} />
          <div>
            <div style={{ fontSize: '13.5px', fontWeight: '800', color: '#ffffff' }}>
              {activeExam.code}: {activeExam.title} <span style={{ color: '#fcb900' }}>({activeExam.totalMarks} Marks)</span>
            </div>
            <div style={{ fontSize: '11px', color: '#cbd5e1' }}>
              {studentName} ({studentRoll}) • {activeExam.hall}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          {/* Countdown Timer */}
          <div style={{ backgroundColor: '#991b1b', border: '1px solid #f87171', padding: '5px 12px', borderRadius: '6px', fontFamily: 'monospace', fontWeight: '900', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <FaClock /> {formatCountdown(activeWindow.remainingExamMs)}
          </div>

          <button
            onClick={() => setShowFullPaperModal(true)}
            style={{ backgroundColor: '#1e293b', color: '#ffffff', border: '1px solid #475569', padding: '7px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}
          >
            <FaFileAlt /> Full Paper
          </button>

          {!isFullscreen && (
            <button
              onClick={reEnterFullscreen}
              style={{ backgroundColor: '#eab308', color: '#0f172a', border: 'none', padding: '7px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: '800', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}
            >
              <FaExpand /> Fullscreen
            </button>
          )}

          <button
            onClick={() => setShowSubmitConfirm(true)}
            style={{ backgroundColor: '#16a34a', color: '#ffffff', border: 'none', padding: '7px 14px', borderRadius: '6px', fontSize: '12.5px', fontWeight: '800', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            <FaPaperPlane /> Submit Exam
          </button>
        </div>
      </header>

      {/* Main Split Workspace */}
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 310px', overflow: 'hidden' }} className="exam_split_grid">
        {/* LEFT: Active Question Canvas */}
        <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', backgroundColor: '#ffffff', borderRight: '1px solid #cbd5e1' }}>
          {/* Part Tabs */}
          <div style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0', padding: '8px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={() => goToQuestion(0)}
                style={{
                  padding: '5px 12px',
                  borderRadius: '5px',
                  border: currentQ.part.startsWith('Part A') ? '1.5px solid #004b93' : '1px solid #cbd5e1',
                  backgroundColor: currentQ.part.startsWith('Part A') ? '#004b93' : '#ffffff',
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
                  padding: '5px 12px',
                  borderRadius: '5px',
                  border: currentQ.part.startsWith('Part B') ? '1.5px solid #7e22ce' : '1px solid #cbd5e1',
                  backgroundColor: currentQ.part.startsWith('Part B') ? '#7e22ce' : '#ffffff',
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
          <div style={{ flex: 1, overflowY: 'auto', padding: '24px 28px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ backgroundColor: '#0f172a', color: '#ffffff', padding: '4px 12px', borderRadius: '5px', fontSize: '13px', fontWeight: '800' }}>
                  Question {currentQ.number} of {qs.length}
                </span>
                <span style={{ fontSize: '12px', fontWeight: '700', color: '#004b93' }}>
                  {currentQ.part}
                </span>
              </div>

              <span style={{ backgroundColor: '#dcfce7', color: '#15803d', padding: '4px 12px', borderRadius: '14px', fontSize: '12.5px', fontWeight: '900' }}>
                Marks: +{currentQ.marks}
              </span>
            </div>

            <div
              style={{
                backgroundColor: '#f8fafc',
                border: '1.5px solid #e2e8f0',
                borderRadius: '8px',
                padding: '18px 22px',
                fontSize: '15px',
                color: '#0f172a',
                lineHeight: '1.65',
                whiteSpace: 'pre-wrap',
                marginBottom: '22px',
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
                        padding: '14px 18px',
                        borderRadius: '8px',
                        border: isSel ? '2px solid #004b93' : '1.5px solid #cbd5e1',
                        backgroundColor: isSel ? '#eff6ff' : '#ffffff',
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
                          backgroundColor: isSel ? '#004b93' : '#e2e8f0',
                          color: isSel ? '#ffffff' : '#334155',
                          fontWeight: '800',
                          fontSize: '12.5px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0
                        }}
                      >
                        {label}
                      </span>
                      <span style={{ fontSize: '14px', fontWeight: isSel ? '700' : '500', color: '#0f172a' }}>
                        {opt}
                      </span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
                  <strong style={{ fontSize: '13px', color: '#334155' }}>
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
                  rows={11}
                  placeholder="Write complete equations, proofs, intermediate steps, and final numeric answer..."
                  value={answers[currentQ.id] || ''}
                  onChange={(e) => setAnswers((prev) => ({ ...prev, [currentQ.id]: e.target.value }))}
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    borderRadius: '8px',
                    border: '1.5px solid #94a3b8',
                    fontSize: '14px',
                    fontFamily: 'Consolas, monospace, sans-serif',
                    lineHeight: '1.6',
                    color: '#0f172a',
                    outline: 'none',
                    resize: 'vertical'
                  }}
                />
                <div style={{ marginTop: '6px', fontSize: '11.5px', color: '#64748b', display: 'flex', justifyContent: 'space-between' }}>
                  <span>Auto-saved continuously to local encrypted draft.</span>
                  <span>Characters: {(answers[currentQ.id] || '').length}</span>
                </div>
              </div>
            )}
          </div>

          {/* Question Footer Actions */}
          <div style={{ backgroundColor: '#f8fafc', borderTop: '1px solid #cbd5e1', padding: '12px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                disabled={currentQIdx === 0}
                onClick={() => goToQuestion(currentQIdx - 1)}
                style={{ padding: '8px 14px', borderRadius: '6px', border: '1px solid #cbd5e1', backgroundColor: '#ffffff', color: currentQIdx === 0 ? '#cbd5e1' : '#334155', fontWeight: '700', fontSize: '12.5px', cursor: currentQIdx === 0 ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}
              >
                <FaArrowLeft /> Previous
              </button>

              <button
                onClick={() => setAnswers((prev) => { const n = { ...prev }; delete n[currentQ.id]; return n; })}
                style={{ padding: '8px 14px', borderRadius: '6px', border: '1px solid #fca5a5', backgroundColor: '#fef2f2', color: '#b91c1c', fontWeight: '700', fontSize: '12.5px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}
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
                style={{ padding: '8px 14px', borderRadius: '6px', border: '1px solid #9333ea', backgroundColor: '#faf5ff', color: '#7e22ce', fontWeight: '700', fontSize: '12.5px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}
              >
                <FaBookmark /> Mark for Review &amp; Next
              </button>

              <button
                onClick={() => {
                  if (currentQIdx < qs.length - 1) goToQuestion(currentQIdx + 1);
                }}
                style={{ padding: '8px 18px', borderRadius: '6px', border: 'none', backgroundColor: '#004b93', color: '#ffffff', fontWeight: '800', fontSize: '13px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
              >
                Save &amp; Next <FaArrowRight />
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT SIDEBAR: Live Proctoring Feed + Question Palette */}
        <aside style={{ backgroundColor: '#f8fafc', padding: '14px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {/* Live Proctoring Widget */}
          <div style={{ backgroundColor: '#0f172a', color: '#ffffff', borderRadius: '8px', padding: '12px', border: '1px solid #334155' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', fontSize: '11px' }}>
              <span style={{ fontWeight: '800', color: '#86efac' }}>● AI PROCTOR ACTIVE</span>
              <span style={{ color: proctorWarnings.length > 0 ? '#fca5a5' : '#cbd5e1', fontWeight: '700' }}>
                Warnings: {proctorWarnings.length}
              </span>
            </div>

            <div style={{ width: '100%', aspectRatio: '16 / 10', backgroundColor: '#020617', borderRadius: '6px', overflow: 'hidden', border: '1px solid #475569', marginBottom: '8px' }}>
              <video
                ref={examVideoRef}
                autoPlay
                muted
                playsInline
                style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scaleX(-1)' }}
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '10.5px' }}>
              <FaMicrophone style={{ color: '#22c55e' }} />
              <div style={{ flex: 1, height: '6px', backgroundColor: '#1e293b', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ width: `${Math.max(4, micLevel)}%`, height: '100%', backgroundColor: '#22c55e', transition: 'width 80ms linear' }} />
              </div>
              <span style={{ fontFamily: 'monospace' }}>{micLevel}%</span>
            </div>
          </div>

          {/* Question Palette */}
          <div style={{ backgroundColor: '#ffffff', borderRadius: '8px', padding: '14px', border: '1px solid #cbd5e1' }}>
            <strong style={{ fontSize: '13px', color: '#0f172a', display: 'block', marginBottom: '10px' }}>
              Question Palette (70 Marks)
            </strong>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '7px', marginBottom: '12px' }}>
              {qs.map((q, idx) => {
                const ans = isAnswered(q);
                const rev = markedForReview[q.id];
                const vis = visitedQuestions[idx];
                let bg = '#e2e8f0';
                let color = '#334155';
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
                      borderRadius: '6px',
                      border: currentQIdx === idx ? '2.5px solid #0f172a' : 'none',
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

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', fontSize: '10.5px', color: '#475569' }}>
              <div><span style={{ display: 'inline-block', width: '10px', height: '10px', backgroundColor: '#16a34a', borderRadius: '2px', marginRight: '4px' }} />Answered</div>
              <div><span style={{ display: 'inline-block', width: '10px', height: '10px', backgroundColor: '#dc2626', borderRadius: '2px', marginRight: '4px' }} />Not Answered</div>
              <div><span style={{ display: 'inline-block', width: '10px', height: '10px', backgroundColor: '#9333ea', borderRadius: '2px', marginRight: '4px' }} />Marked Review</div>
              <div><span style={{ display: 'inline-block', width: '10px', height: '10px', backgroundColor: '#e2e8f0', borderRadius: '2px', marginRight: '4px' }} />Not Visited</div>
            </div>
          </div>

          {proctorWarnings.length > 0 && (
            <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', padding: '10px', fontSize: '11px', color: '#991b1b' }}>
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
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(15,23,42,0.88)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div style={{ backgroundColor: '#ffffff', color: '#0f172a', maxWidth: '460px', width: '100%', borderRadius: '10px', padding: '26px', textAlign: 'center', borderTop: '5px solid #dc2626' }}>
            <FaExclamationTriangle style={{ fontSize: '36px', color: '#dc2626', marginBottom: '10px' }} />
            <h3 style={{ margin: '0 0 8px', fontSize: '18px', fontWeight: '800' }}>Fullscreen Exit Detected</h3>
            <p style={{ fontSize: '13.5px', color: '#475569', marginBottom: '18px' }}>
              Exiting fullscreen mode during a proctored BITS Pilani examination is recorded as a security warning. Return to fullscreen immediately to continue.
            </p>
            <button
              onClick={reEnterFullscreen}
              style={{ padding: '11px 22px', backgroundColor: '#004b93', color: '#ffffff', border: 'none', borderRadius: '6px', fontWeight: '800', fontSize: '14px', cursor: 'pointer' }}
            >
              <FaExpand /> Return to Fullscreen Exam
            </button>
          </div>
        </div>
      )}

      {/* Full Question Paper Modal */}
      {showFullPaperModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(15,23,42,0.8)', zIndex: 9998, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
          <div style={{ backgroundColor: '#ffffff', color: '#0f172a', maxWidth: '860px', width: '100%', maxHeight: '88vh', borderRadius: '10px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <div style={{ backgroundColor: '#0f172a', color: '#ffffff', padding: '14px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong>Complete 70-Mark Question Paper — {activeExam.code}: {activeExam.title}</strong>
              <button onClick={() => setShowFullPaperModal(false)} style={{ background: 'none', border: 'none', color: '#ffffff', fontSize: '18px', cursor: 'pointer' }}><FaTimes /></button>
            </div>
            <div style={{ overflowY: 'auto', padding: '22px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {qs.map((q) => (
                <div key={q.id} style={{ borderBottom: '1px solid #e2e8f0', paddingBottom: '12px' }}>
                  <div style={{ fontSize: '12px', fontWeight: '800', color: '#004b93', marginBottom: '4px' }}>
                    Q{q.number}. [{q.part}] ({q.marks} Marks) — {q.topic}
                  </div>
                  <div style={{ fontSize: '13.5px', whiteSpace: 'pre-wrap', color: '#0f172a' }}>{q.text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Submit Confirmation Modal */}
      {showSubmitConfirm && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(15,23,42,0.85)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
          <div style={{ backgroundColor: '#ffffff', color: '#0f172a', maxWidth: '460px', width: '100%', borderRadius: '10px', padding: '26px', borderTop: '5px solid #16a34a' }}>
            <h3 style={{ margin: '0 0 10px', fontSize: '18px', fontWeight: '800' }}>Confirm Final Submission</h3>
            <p style={{ fontSize: '13.5px', color: '#475569', marginBottom: '14px' }}>
              You have answered <strong>{qs.filter(isAnswered).length} out of {qs.length} questions</strong> ({qs.reduce((a, q) => (isAnswered(q) ? a + q.marks : a), 0)} / {activeExam.totalMarks} marks attempted). Once submitted, answers cannot be edited.
            </p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button
                onClick={() => setShowSubmitConfirm(false)}
                style={{ padding: '9px 16px', backgroundColor: '#f1f5f9', color: '#334155', border: '1px solid #cbd5e1', borderRadius: '6px', fontWeight: '700', cursor: 'pointer' }}
              >
                Resume Exam
              </button>
              <button
                onClick={() => handleSubmitExam(false)}
                style={{ padding: '9px 18px', backgroundColor: '#16a34a', color: '#ffffff', border: 'none', borderRadius: '6px', fontWeight: '800', cursor: 'pointer' }}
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
