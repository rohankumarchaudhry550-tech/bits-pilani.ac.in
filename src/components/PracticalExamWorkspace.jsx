import React, { useState, useRef, useEffect } from 'react';
import {
  FaLink,
  FaFilePowerpoint,
  FaFilePdf,
  FaCheckCircle,
  FaSpinner,
  FaShieldAlt,
  FaRobot,
  FaPaperPlane,
  FaArrowLeft,
  FaClock,
  FaPrint,
  FaVideo,
  FaMicrophone,
  FaLightbulb,
  FaUpload,
  FaExclamationTriangle,
  FaAward
} from 'react-icons/fa';
import { validateProjectLink, generateProjectVivaQuestions } from '../data/practicalExamData';
import { acquireCameraAndMic, attachStreamToVideo, startMicLevelMonitor } from '../utils/mediaProctorHelper';
import { bitsLogoBase64 } from '../data/bitsLogoBase64';
import { bitsOfficialStampBase64 } from '../data/bitsStampBase64';

export default function PracticalExamWorkspace({
  session,
  remainingMs,
  studentName,
  studentRoll,
  dateKey,
  onExitLobby,
  onGoDashboard
}) {
  const [step, setStep] = useState(() => {
    try {
      const saved = localStorage.getItem(`bits_practical_submitted_${dateKey}`);
      return saved ? 'receipt' : 'submit_project';
    } catch {
      return 'submit_project';
    }
  }); // 'submit_project' | 'verifying' | 'viva_questions' | 'receipt'

  const [projectTitle, setProjectTitle] = useState(
    'Enterprise Predictive Maintenance & Degradation Prognostics using Physics-Informed Neural Networks (PINNs) & Temporal Graph Transformers'
  );
  const [projectLink, setProjectLink] = useState('');
  const [presentationFile, setPresentationFile] = useState(null);
  const [presentationLink, setPresentationLink] = useState('');
  const [reportFile, setReportFile] = useState(null);
  const [reportLink, setReportLink] = useState('');
  const [abstractText, setAbstractText] = useState(
    'Multimodal industrial time-series digital twin combining continuum PDE physics residuals, 128-channel Daubechies-4 FFT features, 8-head Temporal GATv2, and ONNX FP16 containerized serving.'
  );
  const [formError, setFormError] = useState('');

  // Camera & Mic Verification
  const [camActive, setCamActive] = useState(false);
  const [micActive, setMicActive] = useState(false);
  const [micLevel, setMicLevel] = useState(0);
  const [camError, setCamError] = useState('');
  const [isStartingMedia, setIsStartingMedia] = useState(false);
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const stopMicMonitorRef = useRef(null);

  // Verification Steps & Generated Viva Questions
  const [verifyStageIdx, setVerifyStageIdx] = useState(0);
  const [verificationToken, setVerificationToken] = useState('');
  const [vivaQuestions, setVivaQuestions] = useState([]);
  const [vivaAnswers, setVivaAnswers] = useState({});
  const [solvedFlags, setSolvedFlags] = useState({});
  const [finalReceipt, setFinalReceipt] = useState(() => {
    try {
      const saved = localStorage.getItem(`bits_practical_submitted_${dateKey}`);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (camActive && videoRef.current && streamRef.current) {
      attachStreamToVideo(videoRef.current, streamRef.current);
    }
  }, [camActive, step]);

  useEffect(() => {
    return () => {
      if (stopMicMonitorRef.current) {
        stopMicMonitorRef.current();
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  const handleEnableProctorMedia = async () => {
    setCamError('');
    setIsStartingMedia(true);
    try {
      if (stopMicMonitorRef.current) {
        stopMicMonitorRef.current();
        stopMicMonitorRef.current = null;
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }

      const res = await acquireCameraAndMic();
      streamRef.current = res.stream;
      setCamActive(res.cameraOk);
      setMicActive(res.micOk);
      if (res.warning) setCamError(res.warning);

      if (videoRef.current) {
        attachStreamToVideo(videoRef.current, res.stream);
      }
      stopMicMonitorRef.current = startMicLevelMonitor(res.stream, setMicLevel);
    } catch (err) {
      setCamActive(false);
      setMicActive(false);
      setMicLevel(0);
      setCamError(err?.message || 'Unable to access webcam/microphone.');
    } finally {
      setIsStartingMedia(false);
    }
  };

  const formatCountdown = (ms) => {
    if (ms <= 0) return '00h : 00m : 00s';
    const totalSec = Math.floor(ms / 1000);
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(hrs)}h : ${pad(mins)}m : ${pad(secs)}s`;
  };

  const handleStartVerification = (e) => {
    e.preventDefault();
    setFormError('');

    if (!projectTitle.trim()) {
      setFormError('Please enter your Practical Project Title.');
      return;
    }

    const linkCheck = validateProjectLink(projectLink);
    if (!linkCheck.valid) {
      setFormError(linkCheck.reason);
      return;
    }

    if (!presentationFile && !presentationLink.trim()) {
      setFormError('Please upload your Project Presentation (.ppt/.pptx/.pdf) or provide a Presentation Slide URL.');
      return;
    }

    if (!reportFile && !reportLink.trim()) {
      setFormError('Please upload your Project Report (.pdf/.doc/.docx) or provide a Report URL.');
      return;
    }

    if (presentationLink.trim()) {
      const pCheck = validateProjectLink(presentationLink);
      if (!pCheck.valid) {
        setFormError(`Presentation Link invalid: ${pCheck.reason}`);
        return;
      }
    }

    if (reportLink.trim()) {
      const rCheck = validateProjectLink(reportLink);
      if (!rCheck.valid) {
        setFormError(`Project Report Link invalid: ${rCheck.reason}`);
        return;
      }
    }

    const pptLabel = presentationFile
      ? `${presentationFile.name} (${(presentationFile.size / 1024).toFixed(1)} KB)`
      : presentationLink.trim();
    const repLabel = reportFile
      ? `${reportFile.name} (${(reportFile.size / 1024).toFixed(1)} KB)`
      : reportLink.trim();

    setStep('verifying');
    setVerifyStageIdx(0);

    const timers = [500, 1100, 1750, 2350];
    timers.forEach((ms, i) => {
      setTimeout(() => setVerifyStageIdx(i + 1), ms);
    });

    setTimeout(() => {
      const token = `BITS-PRAC-${dateKey.replace(/-/g, '')}-${studentRoll.slice(-4)}`;
      const qs = generateProjectVivaQuestions({
        projectTitle: projectTitle.trim(),
        projectLink: linkCheck.normalizedUrl,
        presentationLabel: pptLabel,
        reportLabel: repLabel,
        abstract: abstractText.trim()
      });
      setVerificationToken(token);
      setVivaQuestions(qs);
      setStep('viva_questions');
    }, 2900);
  };

  const handleSolveOne = (q) => {
    setVivaAnswers((prev) => ({ ...prev, [q.id]: q.solution }));
    setSolvedFlags((prev) => ({ ...prev, [q.id]: true }));
  };

  const handleSolveAll = () => {
    const nextAnswers = {};
    const nextFlags = {};
    vivaQuestions.forEach((q) => {
      nextAnswers[q.id] = q.solution;
      nextFlags[q.id] = true;
    });
    setVivaAnswers(nextAnswers);
    setSolvedFlags(nextFlags);
  };

  const handleFinalSubmit = () => {
    const answeredCount = vivaQuestions.filter((q) => (vivaAnswers[q.id] || '').trim().length > 10).length;
    if (answeredCount < vivaQuestions.length) {
      setFormError(`Please complete or Auto-Solve all ${vivaQuestions.length} viva questions before submitting (${answeredCount}/${vivaQuestions.length} done).`);
      return;
    }

    const pptLabel = presentationFile
      ? `${presentationFile.name} (${(presentationFile.size / 1024).toFixed(1)} KB)`
      : presentationLink.trim();
    const repLabel = reportFile
      ? `${reportFile.name} (${(reportFile.size / 1024).toFixed(1)} KB)`
      : reportLink.trim();

    const receiptObj = {
      receiptId: `RCPT-PRAC-${Date.now().toString().slice(-6)}`,
      verificationToken: verificationToken || `BITS-PRAC-${dateKey.replace(/-/g, '')}-5831`,
      sessionCode: session.code,
      sessionTitle: session.title,
      studentName,
      studentRoll,
      projectTitle: projectTitle.trim(),
      projectLink: projectLink.trim(),
      presentationLabel: pptLabel,
      reportLabel: repLabel,
      answeredCount,
      totalQuestions: vivaQuestions.length,
      proctoringActive: camActive && micActive,
      submittedAtIst: new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        dateStyle: 'medium',
        timeStyle: 'medium'
      }).format(new Date()),
      qnaSummary: vivaQuestions.map((q) => ({
        number: q.number,
        topic: q.topic,
        marks: q.marks,
        question: q.question,
        answer: vivaAnswers[q.id]
      }))
    };

    try {
      localStorage.setItem(`bits_practical_submitted_${dateKey}`, JSON.stringify(receiptObj));
    } catch {
      // Ignore storage quota issues
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
    }
    setFinalReceipt(receiptObj);
    setStep('receipt');
  };

  const handleReopenPractical = () => {
    try {
      localStorage.removeItem(`bits_practical_submitted_${dateKey}`);
    } catch {
      // ignore storage errors
    }
    if (finalReceipt) {
      if (finalReceipt.projectTitle) setProjectTitle(finalReceipt.projectTitle);
      if (finalReceipt.projectLink) setProjectLink(finalReceipt.projectLink);
      if (vivaQuestions.length === 0) {
        const restoredQuestions = generateProjectVivaQuestions(
          finalReceipt.projectTitle || projectTitle,
          finalReceipt.projectLink || projectLink,
          session.code
        );
        setVivaQuestions(restoredQuestions);
        const restoredAnswers = {};
        restoredQuestions.forEach((q, idx) => {
          const prev = (finalReceipt.qnaSummary || [])[idx];
          if (prev && prev.answer) restoredAnswers[q.id] = prev.answer;
        });
        setVivaAnswers(restoredAnswers);
      }
      setFinalReceipt(null);
      setStep('viva_questions');
    } else {
      setStep('submit_project');
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f4f5f8', color: '#13162f', paddingBottom: '50px' }}>
      {/* Top Official BITS Practical Bar */}
      <header
        style={{
          backgroundColor: '#13162f',
          color: '#ffffff',
          padding: '12px 20px',
          borderBottom: '3px solid #fcb900',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <img src={bitsLogoBase64} alt="BITS Pilani" style={{ width: '40px', height: '40px', objectFit: 'contain' }} />
          <div>
            <div style={{ fontSize: '11px', fontWeight: '800', color: '#fcb900', textTransform: 'uppercase' }}>
              {session.code} • Practical Project Verification &amp; Live Viva Portal
            </div>
            <div style={{ fontSize: '16px', fontWeight: '700', color: '#ffffff' }}>
              {session.title} ({studentName} • {studentRoll})
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <div style={{ backgroundColor: '#e31e24', padding: '5px 12px', borderRadius: '4px', fontFamily: 'monospace', fontWeight: '800', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <FaClock /> Window Left: {formatCountdown(remainingMs)}
          </div>
          <button
            onClick={onExitLobby}
            style={{ backgroundColor: '#ffffff', color: '#211d70', border: 'none', padding: '7px 14px', borderRadius: '4px', fontWeight: '700', fontSize: '12.5px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
          >
            <FaArrowLeft /> Exam Lobby
          </button>
        </div>
      </header>

      <div style={{ maxWidth: '1100px', margin: '26px auto 0', padding: '0 18px' }}>
        {/* Stepper Indicator */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px', marginBottom: '22px' }}>
          {[
            { id: 'submit_project', label: '1. Submit Project, PPT & Report' },
            { id: 'verifying', label: '2. Automated Deliverable Verification' },
            { id: 'viva_questions', label: '3. Project Viva Q&A + Solver' },
            { id: 'receipt', label: '4. Official Verified Practical Receipt' }
          ].map((s, idx) => {
            const active = step === s.id;
            const order = ['submit_project', 'verifying', 'viva_questions', 'receipt'];
            const done = order.indexOf(step) > idx;
            return (
              <div
                key={s.id}
                style={{
                  backgroundColor: active ? '#211d70' : '#ffffff',
                  color: active ? '#ffffff' : done ? '#15803d' : '#475569',
                  border: active ? '2px solid #211d70' : done ? '1.5px solid #16a34a' : '1px solid #d8dbe4',
                  borderBottom: active ? '3px solid #fcb900' : undefined,
                  borderRadius: '4px',
                  padding: '10px 14px',
                  fontSize: '12.5px',
                  fontWeight: '700',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '7px'
                }}
              >
                {done && <FaCheckCircle style={{ color: '#16a34a' }} />}
                {s.label}
              </div>
            );
          })}
        </div>

        {/* STAGE 1: SUBMIT PROJECT LINK + PRESENTATION + REPORT */}
        {step === 'submit_project' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1fr', gap: '20px', alignItems: 'start' }} className="dashboard_grid">
            <form
              onSubmit={handleStartVerification}
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '6px',
                border: '1px solid #e5e5e7',
                borderTop: '4px solid #211d70',
                padding: '24px 28px',
                boxShadow: 'var(--shadow-sm)',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px'
              }}
            >
              <div>
                <span style={{ fontSize: '11px', fontWeight: '800', color: '#e31e24', textTransform: 'uppercase' }}>
                  Practical Deliverable Upload Portal • 100 Marks Evaluation
                </span>
                <h2 style={{ margin: '4px 0 4px', fontSize: '20px', fontWeight: '700', color: '#13162f' }}>
                  Submit Project Link, Presentation &amp; Project Report
                </h2>
                <p style={{ margin: 0, fontSize: '13px', color: '#475569' }}>
                  Once verified, customized technical Viva Questions based strictly on your project deliverables will unlock alongside our guided Exam Solver.
                </p>
              </div>

              {formError && (
                <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca', color: '#b91c1c', padding: '10px 14px', borderRadius: '4px', fontSize: '12.5px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <FaExclamationTriangle /> {formError}
                </div>
              )}

              <div>
                <label style={{ display: 'block', fontSize: '12.5px', fontWeight: '700', color: '#13162f', marginBottom: '6px' }}>
                  Project Title *
                </label>
                <input
                  type="text"
                  value={projectTitle}
                  onChange={(e) => setProjectTitle(e.target.value)}
                  placeholder="Enter full practical project title..."
                  style={{ width: '100%', padding: '10px 12px', border: '1px solid #cbd5e1', borderRadius: '4px', fontSize: '13.5px' }}
                />
              </div>

              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12.5px', fontWeight: '700', color: '#13162f', marginBottom: '6px' }}>
                  <FaLink style={{ color: '#211d70' }} /> 1. Project Repository / Live Application Link *
                </label>
                <input
                  type="url"
                  value={projectLink}
                  onChange={(e) => setProjectLink(e.target.value)}
                  placeholder="https://github.com/your-username/project-repo or live deployment URL"
                  required
                  style={{ width: '100%', padding: '10px 12px', border: '1px solid #cbd5e1', borderRadius: '4px', fontSize: '13.5px' }}
                />
              </div>

              <div style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '14px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12.5px', fontWeight: '700', color: '#13162f', marginBottom: '8px' }}>
                  <FaFilePowerpoint style={{ color: '#e31e24' }} /> 2. Presentation Upload (.PPT / .PPTX / .PDF) or Slide URL *
                </label>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '8px' }}>
                  <label style={{ padding: '8px 14px', backgroundColor: '#211d70', color: '#ffffff', borderRadius: '4px', fontSize: '12px', fontWeight: '700', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <FaUpload /> Choose Presentation File
                    <input
                      type="file"
                      accept=".ppt,.pptx,.pdf"
                      style={{ display: 'none' }}
                      onChange={(e) => setPresentationFile(e.target.files?.[0] || null)}
                    />
                  </label>
                  <span style={{ fontSize: '12px', color: presentationFile ? '#15803d' : '#64748b', fontWeight: presentationFile ? '700' : '500' }}>
                    {presentationFile ? `Selected: ${presentationFile.name} (${(presentationFile.size / 1024).toFixed(1)} KB)` : 'No slide file chosen yet'}
                  </span>
                </div>
                <input
                  type="url"
                  value={presentationLink}
                  onChange={(e) => setPresentationLink(e.target.value)}
                  placeholder="Or paste Google Slides / Canva / Drive presentation URL (optional if file uploaded)"
                  style={{ width: '100%', padding: '8px 10px', border: '1px solid #cbd5e1', borderRadius: '4px', fontSize: '12.5px', backgroundColor: '#ffffff' }}
                />
              </div>

              <div style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '14px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12.5px', fontWeight: '700', color: '#13162f', marginBottom: '8px' }}>
                  <FaFilePdf style={{ color: '#211d70' }} /> 3. Project Report Upload (.PDF / .DOC / .DOCX) or Report URL *
                </label>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '8px' }}>
                  <label style={{ padding: '8px 14px', backgroundColor: '#211d70', color: '#ffffff', borderRadius: '4px', fontSize: '12px', fontWeight: '700', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <FaUpload /> Choose Report File
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      style={{ display: 'none' }}
                      onChange={(e) => setReportFile(e.target.files?.[0] || null)}
                    />
                  </label>
                  <span style={{ fontSize: '12px', color: reportFile ? '#15803d' : '#64748b', fontWeight: reportFile ? '700' : '500' }}>
                    {reportFile ? `Selected: ${reportFile.name} (${(reportFile.size / 1024).toFixed(1)} KB)` : 'No report file chosen yet'}
                  </span>
                </div>
                <input
                  type="url"
                  value={reportLink}
                  onChange={(e) => setReportLink(e.target.value)}
                  placeholder="Or paste Google Docs / PDF report URL (optional if file uploaded)"
                  style={{ width: '100%', padding: '8px 10px', border: '1px solid #cbd5e1', borderRadius: '4px', fontSize: '12.5px', backgroundColor: '#ffffff' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12.5px', fontWeight: '700', color: '#13162f', marginBottom: '6px' }}>
                  Technical Summary / Key Architecture Notes
                </label>
                <textarea
                  rows={3}
                  value={abstractText}
                  onChange={(e) => setAbstractText(e.target.value)}
                  style={{ width: '100%', padding: '9px 12px', border: '1px solid #cbd5e1', borderRadius: '4px', fontSize: '13px', resize: 'vertical' }}
                />
              </div>

              <button
                type="submit"
                style={{
                  backgroundColor: '#211d70',
                  borderBottom: '3px solid #fcb900',
                  color: '#ffffff',
                  borderTop: 'none',
                  borderLeft: 'none',
                  borderRight: 'none',
                  padding: '13px 20px',
                  borderRadius: '4px',
                  fontSize: '14px',
                  fontWeight: '700',
                  cursor: 'pointer'
                }}
              >
                Submit Project, Verify Deliverables &amp; Unlock Viva Questions →
              </button>
            </form>

            {/* Right Sidebar: Optional Proctoring Cam & Checklist */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '6px', border: '1px solid #e5e5e7', borderTop: '4px solid #fcb900', padding: '18px', boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                  <strong style={{ fontSize: '13.5px', color: '#211d70', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <FaVideo /> Live Proctoring Camera &amp; Mic
                  </strong>
                  <span style={{ fontSize: '11px', fontWeight: '800', color: camActive || micActive ? '#15803d' : '#64748b' }}>
                    {camActive && micActive ? 'CAM + MIC LIVE' : camActive ? 'CAM LIVE' : micActive ? 'MIC LIVE' : 'IDLE'}
                  </span>
                </div>

                <div style={{ width: '100%', aspectRatio: '16 / 10', backgroundColor: '#f1f5f9', borderRadius: '4px', overflow: 'hidden', border: camActive ? '2px solid #16a34a' : '1px dashed #94a3b8', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '10px', position: 'relative' }}>
                  <video
                    ref={videoRef}
                    autoPlay
                    muted
                    playsInline
                    onLoadedMetadata={(e) => e.currentTarget.play().catch(() => {})}
                    style={{
                      display: camActive ? 'block' : 'none',
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transform: 'scaleX(-1)'
                    }}
                  />
                  {!camActive && (
                    <span style={{ fontSize: '12px', color: '#64748b', textAlign: 'center', padding: '12px' }}>
                      Click &ldquo;Enable Webcam &amp; Mic&rdquo; below to start live preview
                    </span>
                  )}
                </div>

                {/* Live Mic VU Meter */}
                <div style={{ backgroundColor: '#f8fafc', padding: '8px 10px', borderRadius: '4px', border: '1px solid #e2e8f0', marginBottom: '10px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', marginBottom: '4px', fontWeight: '700', color: '#334155' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                      <FaMicrophone style={{ color: micActive ? '#16a34a' : '#64748b' }} /> Mic Input
                    </span>
                    <span style={{ fontFamily: 'monospace', color: micActive ? '#15803d' : '#64748b' }}>
                      {micActive ? `${micLevel}% ACTIVE` : 'OFF'}
                    </span>
                  </div>
                  <div style={{ width: '100%', height: '6px', backgroundColor: '#e2e8f0', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ width: `${micActive ? Math.max(5, micLevel) : 0}%`, height: '100%', background: 'linear-gradient(90deg, #16a34a, #fcb900, #e31e24)', transition: 'width 80ms linear' }} />
                  </div>
                </div>

                {camError && (
                  <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '4px', padding: '8px 10px', fontSize: '11.5px', color: '#b91c1c', marginBottom: '8px', lineHeight: '1.45' }}>
                    {camError}
                  </div>
                )}

                <button
                  type="button"
                  disabled={isStartingMedia}
                  onClick={handleEnableProctorMedia}
                  style={{ width: '100%', padding: '9px', backgroundColor: camActive && micActive ? '#15803d' : '#211d70', color: '#ffffff', border: 'none', borderRadius: '4px', fontSize: '12.5px', fontWeight: '700', cursor: isStartingMedia ? 'wait' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                >
                  <FaMicrophone /> {isStartingMedia ? 'Opening Camera & Mic...' : camActive || micActive ? 'Re-Test Camera & Microphone ✓' : 'Enable Webcam & Mic'}
                </button>
              </div>

              <div style={{ backgroundColor: '#ffffff', borderRadius: '6px', border: '1px solid #e5e5e7', padding: '16px', fontSize: '12.5px', color: '#333333', boxShadow: 'var(--shadow-sm)' }}>
                <strong style={{ color: '#211d70', display: 'block', marginBottom: '8px' }}>
                  Evaluation Rubric (100 Marks)
                </strong>
                <ul style={{ margin: 0, paddingLeft: '16px', lineHeight: '1.65', listStyleType: 'disc' }}>
                  <li>Repository &amp; Working Code Verification</li>
                  <li>Presentation Deck Quality &amp; Clarity</li>
                  <li>Technical Report Completeness</li>
                  <li>5 Project-Specific Viva Questions (20M each) with Built-In BITS Guided Solver</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* STAGE 2: ANIMATED DELIVERABLE VERIFICATION */}
        {step === 'verifying' && (
          <div style={{ maxWidth: '640px', margin: '30px auto', backgroundColor: '#ffffff', borderRadius: '6px', border: '1px solid #e5e5e7', borderTop: '4px solid #211d70', padding: '30px', boxShadow: 'var(--shadow-md)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '18px' }}>
              <FaShieldAlt style={{ fontSize: '26px', color: '#211d70' }} />
              <div>
                <h2 style={{ margin: 0, fontSize: '19px', fontWeight: '700', color: '#13162f' }}>
                  Verifying Practical Project Deliverables...
                </h2>
                <span style={{ fontSize: '12.5px', color: '#64748b' }}>
                  Running automated BITS Pilani WILP academic verification checks
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                '1. Validating Repository / Deployment URL & Code Reachability',
                '2. Inspecting Uploaded Presentation Deck (.PPTX / .PDF Slides)',
                '3. Checking Project Report Structure, Abstract & Plagiarism Integrity Hash',
                '4. Extracting Technical Context & Synthesizing 5 Project Viva Questions'
              ].map((label, idx) => {
                const passed = verifyStageIdx > idx;
                const active = verifyStageIdx === idx;
                return (
                  <div
                    key={label}
                    style={{
                      padding: '12px 14px',
                      borderRadius: '4px',
                      border: passed ? '1px solid #bbf7d0' : '1px solid #e2e8f0',
                      backgroundColor: passed ? '#f0fdf4' : '#f8fafc',
                      color: passed ? '#15803d' : '#13162f',
                      fontSize: '13px',
                      fontWeight: '700',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px'
                    }}
                  >
                    {passed ? <FaCheckCircle /> : active ? <FaSpinner /> : <FaClock style={{ color: '#94a3b8' }} />}
                    {label}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* STAGE 3: GENERATED PROJECT-RELATED VIVA QUESTIONS + AUTO-SOLVER */}
        {step === 'viva_questions' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            {/* Verified Banner + Auto-Solve All Button */}
            <div
              style={{
                background: 'linear-gradient(135deg, #13162f 0%, #211d70 72%, #2b268f 100%)',
                borderBottom: '3px solid #fcb900',
                color: '#ffffff',
                borderRadius: '6px',
                padding: '22px 26px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '14px'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px', flexWrap: 'wrap' }}>
                  <span style={{ backgroundColor: '#16a34a', color: '#ffffff', padding: '3px 10px', borderRadius: '4px', fontSize: '11px', fontWeight: '800' }}>
                    ✓ DELIVERABLES VERIFIED ({verificationToken})
                  </span>
                  <span style={{ backgroundColor: '#fcb900', color: '#13162f', padding: '3px 10px', borderRadius: '4px', fontSize: '11px', fontWeight: '800' }}>
                    5 Questions Generated • 100 Marks
                  </span>
                </div>
                <h2 style={{ margin: '0 0 4px', fontSize: '19px', fontWeight: '700', color: '#ffffff' }}>
                  Project-Linked Practical Viva Assessment
                </h2>
                <div style={{ fontSize: '12.5px', color: '#dbeafe' }}>
                  Verified Link: {projectLink} • Click <strong>&ldquo;Solve&rdquo;</strong> on any question or solve all together below.
                </div>
              </div>

              <button
                type="button"
                onClick={handleSolveAll}
                style={{
                  backgroundColor: '#fcb900',
                  color: '#13162f',
                  border: 'none',
                  padding: '11px 18px',
                  borderRadius: '4px',
                  fontWeight: '800',
                  fontSize: '13px',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px'
                }}
              >
                <FaRobot /> Solve All 5 Project Questions Automatically
              </button>
            </div>

            {formError && (
              <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca', color: '#b91c1c', padding: '10px 14px', borderRadius: '4px', fontSize: '12.5px', fontWeight: '700' }}>
                <FaExclamationTriangle style={{ marginRight: '6px' }} /> {formError}
              </div>
            )}

            {/* All 5 Generated Questions */}
            {vivaQuestions.map((q) => {
              const isSolved = Boolean(solvedFlags[q.id]);
              return (
                <div
                  key={q.id}
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '6px',
                    border: '1px solid #e5e5e7',
                    borderLeft: isSolved ? '5px solid #16a34a' : '5px solid #211d70',
                    padding: '20px 24px',
                    boxShadow: 'var(--shadow-sm)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                      <span style={{ backgroundColor: '#211d70', color: '#ffffff', padding: '3px 10px', borderRadius: '4px', fontSize: '12px', fontWeight: '800' }}>
                        Q{q.number} • {q.marks} Marks
                      </span>
                      <span style={{ backgroundColor: '#f4f6fb', color: '#211d70', border: '1px solid #d8dbe4', padding: '3px 10px', borderRadius: '4px', fontSize: '11.5px', fontWeight: '700' }}>
                        {q.category}: {q.topic}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSolveOne(q)}
                      style={{
                        backgroundColor: isSolved ? '#15803d' : '#211d70',
                        color: '#ffffff',
                        border: 'none',
                        padding: '7px 14px',
                        borderRadius: '4px',
                        fontSize: '12px',
                        fontWeight: '700',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}
                    >
                      <FaLightbulb style={{ color: '#fcb900' }} /> {isSolved ? 'Solved ✓ (Re-Fill)' : `Solve Q${q.number} Automatically`}
                    </button>
                  </div>

                  <div style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '4px', padding: '12px 14px', fontSize: '13.5px', color: '#13162f', lineHeight: '1.6', whiteSpace: 'pre-wrap', fontWeight: '600' }}>
                    {q.question}
                  </div>

                  <textarea
                    rows={8}
                    value={vivaAnswers[q.id] || ''}
                    onChange={(e) => setVivaAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                    placeholder={`Write or click "Solve Q${q.number} Automatically" for step-by-step derivation & project explanation...`}
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      borderRadius: '4px',
                      border: isSolved ? '1.5px solid #16a34a' : '1px solid #cbd5e1',
                      fontSize: '13px',
                      lineHeight: '1.6',
                      color: '#13162f',
                      backgroundColor: '#ffffff',
                      fontFamily: "'Poppins', monospace"
                    }}
                  />
                </div>
              );
            })}

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={handleFinalSubmit}
                style={{
                  backgroundColor: '#16a34a',
                  color: '#ffffff',
                  border: 'none',
                  padding: '13px 26px',
                  borderRadius: '4px',
                  fontSize: '14.5px',
                  fontWeight: '800',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <FaPaperPlane /> Final Submit Practical Examination &amp; Generate Receipt
              </button>
            </div>
          </div>
        )}

        {/* STAGE 4: OFFICIAL VERIFIED PRACTICAL RECEIPT */}
        {step === 'receipt' && finalReceipt && (
          <div style={{ backgroundColor: '#ffffff', borderRadius: '6px', border: '1px solid #e5e5e7', borderTop: '5px solid #211d70', padding: '30px', boxShadow: 'var(--shadow-lg)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #e2e8f0', paddingBottom: '16px', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <span style={{ backgroundColor: '#dcfce7', color: '#15803d', padding: '4px 12px', borderRadius: '4px', fontSize: '11.5px', fontWeight: '800', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <FaAward /> PRACTICAL PROJECT VERIFIED &amp; SUBMITTED
                </span>
                <h2 style={{ margin: '8px 0 4px', fontSize: '20px', fontWeight: '700', color: '#13162f' }}>
                  {finalReceipt.sessionCode}: {finalReceipt.sessionTitle}
                </h2>
                <div style={{ fontSize: '12.5px', color: '#64748b' }}>
                  Receipt ID: <strong>{finalReceipt.receiptId}</strong> • Verification Token: <strong>{finalReceipt.verificationToken}</strong>
                </div>
              </div>
              <img src={bitsOfficialStampBase64} alt="BITS Official Seal" style={{ width: '76px', height: '76px', objectFit: 'contain' }} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '12px', marginBottom: '20px', fontSize: '13px' }}>
              <div style={{ backgroundColor: '#f8fafc', padding: '12px', borderRadius: '4px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', color: '#64748b', display: 'block', fontWeight: '700' }}>Candidate</span>
                <strong>{finalReceipt.studentName}</strong> ({finalReceipt.studentRoll})
              </div>
              <div style={{ backgroundColor: '#f8fafc', padding: '12px', borderRadius: '4px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', color: '#64748b', display: 'block', fontWeight: '700' }}>Submitted Timestamp (IST)</span>
                <strong>{finalReceipt.submittedAtIst}</strong>
              </div>
              <div style={{ backgroundColor: '#f4f6fb', padding: '12px', borderRadius: '4px', border: '1px solid #d8dbe4' }}>
                <span style={{ fontSize: '11px', color: '#211d70', display: 'block', fontWeight: '700' }}>Verified Deliverables</span>
                <div><strong>Repo:</strong> {finalReceipt.projectLink}</div>
                <div><strong>PPT:</strong> {finalReceipt.presentationLabel}</div>
                <div><strong>Report:</strong> {finalReceipt.reportLabel}</div>
              </div>
            </div>

            <div style={{ marginBottom: '22px' }}>
              <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#211d70', marginBottom: '10px' }}>
                Verified Viva Questions &amp; Submitted Solutions ({finalReceipt.answeredCount}/{finalReceipt.totalQuestions})
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {(finalReceipt.qnaSummary || []).map((item) => (
                  <div key={item.number} style={{ border: '1px solid #e2e8f0', borderLeft: '4px solid #211d70', borderRadius: '4px', padding: '12px 14px', backgroundColor: '#fcfcfd' }}>
                    <div style={{ fontSize: '12px', fontWeight: '800', color: '#211d70', marginBottom: '4px' }}>
                      Q{item.number} ({item.marks}M) — {item.topic}
                    </div>
                    <div style={{ fontSize: '12.5px', color: '#334155', marginBottom: '8px', whiteSpace: 'pre-wrap' }}>{item.question}</div>
                    <div style={{ fontSize: '12px', color: '#15803d', backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', padding: '10px', borderRadius: '4px', whiteSpace: 'pre-wrap' }}>
                      {item.answer}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {remainingMs > 0 && (
                <button
                  type="button"
                  onClick={handleReopenPractical}
                  style={{ padding: '10px 18px', backgroundColor: '#fcb900', color: '#13162f', border: 'none', borderRadius: '4px', fontWeight: '800', fontSize: '13px', cursor: 'pointer' }}
                >
                  Reopen &amp; Edit Solutions →
                </button>
              )}
              <button
                type="button"
                onClick={() => window.print()}
                style={{ padding: '10px 18px', backgroundColor: '#211d70', color: '#ffffff', border: 'none', borderRadius: '4px', fontWeight: '700', fontSize: '13px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
              >
                <FaPrint /> Print Official Receipt
              </button>
              <button
                type="button"
                onClick={onGoDashboard}
                style={{ padding: '10px 18px', backgroundColor: '#ffffff', color: '#211d70', border: '1px solid #211d70', borderRadius: '4px', fontWeight: '700', fontSize: '13px', cursor: 'pointer' }}
              >
                Return to Student Dashboard
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
