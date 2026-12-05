import React, { useState, useRef, useMemo } from 'react';
import {
  FaTimes,
  FaDownload,
  FaPrint,
  FaCheckCircle,
  FaSpinner,
  FaCalendarAlt,
  FaReceipt
} from 'react-icons/fa';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { bitsLogoBase64 } from '../data/bitsLogoBase64';
import { bitsOfficialStampBase64 } from '../data/bitsStampBase64';
import { finalExamScheduleData } from '../data/mstResultsData';

// Deterministic 21x21 Institutional QR-Style Matrix SVG (Vector-sharp at any DPI)
function InstitutionalQrMatrix({ seedText }) {
  const modules = useMemo(() => {
    const size = 21;
    const grid = Array.from({ length: size }, () => Array(size).fill(false));

    const drawFinder = (r0, c0) => {
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 7; c++) {
          const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
          const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          grid[r0 + r][c0 + c] = isBorder || isCenter;
        }
      }
    };

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    let hash = 2166136261;
    for (let i = 0; i < seedText.length; i++) {
      hash ^= seedText.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const inTopLeft = r < 8 && c < 8;
        const inTopRight = r < 8 && c >= size - 8;
        const inBottomLeft = r >= size - 8 && c < 8;
        if (inTopLeft || inTopRight || inBottomLeft) continue;
        if (r === 6 || c === 6) {
          grid[r][c] = (r + c) % 2 === 0;
          continue;
        }
        hash ^= (r * 31 + c * 17);
        hash = Math.imul(hash, 16777619);
        grid[r][c] = (hash >>> 0) % 10 > 4;
      }
    }
    return grid;
  }, [seedText]);

  return (
    <svg width="62" height="62" viewBox="0 0 21 21" shapeRendering="crispEdges" style={{ display: 'block', margin: '0 auto' }}>
      <rect width="21" height="21" fill="#ffffff" />
      {modules.map((row, r) =>
        row.map((on, c) =>
          on ? <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" fill="#0f172a" /> : null
        )
      )}
    </svg>
  );
}

// Deterministic Code-128 Style Vector Barcode SVG
function InstitutionalBarcode({ code }) {
  const bars = useMemo(() => {
    const res = [];
    let x = 2;
    const widths = [2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 1, 2, 1, 3, 2, 1, 2, 1, 1, 3, 1, 2, 1, 2, 3, 1, 2, 1, 1, 2, 3, 1, 2];
    for (let i = 0; i < widths.length; i++) {
      const w = widths[i];
      if (i % 2 === 0) {
        res.push({ x, w });
      }
      x += w + 1;
    }
    return { res, totalWidth: x + 2 };
  }, [code]);

  return (
    <svg width="175" height="28" viewBox={`0 0 ${bars.totalWidth} 28`} shapeRendering="crispEdges" style={{ display: 'block' }}>
      <rect width={bars.totalWidth} height="28" fill="#ffffff" />
      {bars.res.map((b, i) => (
        <rect key={i} x={b.x} y="2" width={b.w} height="24" fill="#0f172a" />
      ))}
    </svg>
  );
}

export default function ExamFeeReceiptModal({ isOpen, onClose, embedded = false }) {
  const [selectedDateKey, setSelectedDateKey] = useState('04dec'); // '04dec' | '06dec'
  const [isGenerating, setIsGenerating] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const receiptRef = useRef(null);

  if (!isOpen && !embedded) return null;

  const isYesterday = selectedDateKey === '04dec';
  const submissionDateStr = isYesterday ? '04 December 2026' : '06 December 2026';
  const submissionShortDate = isYesterday ? '04 DEC 2026' : '06 DEC 2026';
  const submissionTimestamp = isYesterday
    ? '04 Dec 2026, 16:18:42 IST'
    : '06 Dec 2026, 10:30:15 IST';
  const txnNumber = isYesterday ? 'HDFC63420261204583194' : 'HDFC63420261206583194';
  const receiptRefNo = isYesterday
    ? 'BPHC/FIN/2026-27/EXM-3500/0412'
    : 'BPHC/FIN/2026-27/EXM-3500/0612';
  const authDigest = isYesterday
    ? 'SHA256: 7D92E8F1A4C05831...B430'
    : 'SHA256: 9F14B2C8E7D15831...E812';

  const feeLineItems = [
    {
      code: 'EXM-REG-01',
      particulars: 'Comprehensive Final Examination Registration & Evaluation Fee (4 Courses @ ₹ 750.00)',
      subtext: 'BITS F112 (MFML), BITS F111 (Stats), BITS F113 (ML), BITS F114 (AI)',
      sac: '999293',
      tax: 'Exempt (0%)',
      amount: '3,000.00'
    },
    {
      code: 'EXM-HAL-02',
      particulars: 'Offline Examination Hall Infrastructure, Invigilation & Physical Answer Script Fee',
      subtext: 'Lecture Theatre Complex (LTC-101, 102, 103), Desk #42 — Hyderabad Campus',
      sac: '999293',
      tax: 'Exempt (0%)',
      amount: '300.00'
    },
    {
      code: 'EXM-TRN-03',
      particulars: 'Official Grade Sheet, Digital Cryptographic Seal & Transcript Processing Charges',
      subtext: 'Division of Evaluation & Examinations • First Semester 2026–27',
      sac: '999293',
      tax: 'Exempt (0%)',
      amount: '200.00'
    }
  ];

  const handleDownloadPdf = async () => {
    setIsGenerating(true);
    try {
      const element = receiptRef.current;
      if (!element) throw new Error('Receipt container not found');

      await new Promise((r) => setTimeout(r, 150));

      const canvas = await html2canvas(element, {
        scale: 2.2,
        useCORS: true,
        allowTaint: false,
        logging: false,
        backgroundColor: '#ffffff',
        windowWidth: 1200,
        scrollX: 0,
        scrollY: 0,
        onclone: (clonedDoc) => {
          const clonedElement = clonedDoc.getElementById('bits-exam-fee-receipt');
          if (clonedElement) {
            clonedElement.style.width = '800px';
            clonedElement.style.minWidth = '800px';
            clonedElement.style.maxWidth = '800px';
            clonedElement.style.padding = '16px';
            clonedElement.style.margin = '0 auto';
            clonedElement.style.boxSizing = 'border-box';
            clonedElement.style.boxShadow = 'none';
          }
        }
      });

      const imgData = canvas.toDataURL('image/png', 1.0);
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const pageWidth = pdf.internal.pageSize.getWidth(); // 210mm
      const pageHeight = pdf.internal.pageSize.getHeight(); // 297mm
      const margin = 7;
      const printableWidth = pageWidth - margin * 2;
      const printableHeight = (canvas.height * printableWidth) / canvas.width;

      if (printableHeight <= pageHeight - margin * 2) {
        const yOffset = margin + Math.max(0, (pageHeight - margin * 2 - printableHeight) / 2);
        pdf.addImage(imgData, 'PNG', margin, yOffset, printableWidth, printableHeight);
      } else {
        const scaledHeight = pageHeight - margin * 2;
        const scaledWidth = (canvas.width * scaledHeight) / canvas.height;
        const xOffset = margin + (printableWidth - scaledWidth) / 2;
        pdf.addImage(imgData, 'PNG', xOffset, margin, scaledWidth, scaledHeight);
      }

      const fileDateTag = isYesterday ? '04Dec2026' : '06Dec2026';
      const fileName = `BITS_Pilani_Hyderabad_Official_Fee_Receipt_3500_2026ML005831_${fileDateTag}.pdf`;

      try {
        const blob = pdf.output('blob');
        const blobUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        setTimeout(() => {
          document.body.removeChild(link);
          URL.revokeObjectURL(blobUrl);
        }, 3000);
      } catch (e) {
        pdf.save(fileName);
      }

      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 3500);
    } catch (err) {
      console.error('Error generating Exam Fee PDF:', err);
      window.print();
    } finally {
      setIsGenerating(false);
    }
  };

  const receiptBody = (
    <div
      style={{
        backgroundColor: '#ffffff',
        borderRadius: '10px',
        width: '100%',
        maxWidth: '900px',
        maxHeight: embedded ? 'none' : '94vh',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.45)',
        margin: embedded ? '0 auto' : undefined
      }}
    >
      {/* Top Action Toolbar */}
      <div
        style={{
          backgroundColor: '#0f172a',
          color: '#ffffff',
          padding: '13px 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <FaReceipt style={{ color: '#fcb900', fontSize: '18px' }} />
          <div>
            <h3 style={{ margin: 0, fontSize: '14.5px', fontWeight: '700' }}>
              BITS Pilani ERP Finance — Examination Fee Receipt (₹ 3,500.00)
            </h3>
            <span style={{ fontSize: '11px', color: '#94a3b8' }}>
              Office of Finance &amp; Accounts • Hyderabad Campus
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          {/* Submission Date Switcher */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', backgroundColor: '#1e293b', borderRadius: '6px', padding: '3px 6px', border: '1px solid #475569' }}>
            <FaCalendarAlt style={{ color: '#94a3b8', fontSize: '11px', margin: '0 4px' }} />
            <button
              onClick={() => setSelectedDateKey('04dec')}
              style={{
                padding: '4px 10px',
                borderRadius: '4px',
                border: 'none',
                backgroundColor: isYesterday ? '#004b93' : 'transparent',
                color: isYesterday ? '#ffffff' : '#cbd5e1',
                fontSize: '11px',
                fontWeight: '700',
                cursor: 'pointer'
              }}
            >
              04 Dec 2026
            </button>
            <button
              onClick={() => setSelectedDateKey('06dec')}
              style={{
                padding: '4px 10px',
                borderRadius: '4px',
                border: 'none',
                backgroundColor: !isYesterday ? '#004b93' : 'transparent',
                color: !isYesterday ? '#ffffff' : '#cbd5e1',
                fontSize: '11px',
                fontWeight: '700',
                cursor: 'pointer'
              }}
            >
              06 Dec 2026
            </button>
          </div>

          <button
            onClick={handleDownloadPdf}
            disabled={isGenerating}
            style={{
              backgroundColor: downloadSuccess ? '#16a34a' : '#b91c1c',
              color: '#ffffff',
              border: 'none',
              padding: '8px 16px',
              borderRadius: '6px',
              fontSize: '12.5px',
              fontWeight: '800',
              cursor: isGenerating ? 'wait' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              boxShadow: '0 2px 6px rgba(0,0,0,0.25)'
            }}
          >
            {isGenerating ? <FaSpinner className="fa-spin" /> : downloadSuccess ? <FaCheckCircle /> : <FaDownload />}
            {isGenerating ? 'Generating A4 PDF...' : downloadSuccess ? 'PDF Downloaded!' : 'Download Official PDF'}
          </button>

          <button
            onClick={() => window.print()}
            style={{
              backgroundColor: '#ffffff',
              color: '#0f172a',
              border: 'none',
              padding: '8px 12px',
              borderRadius: '6px',
              fontSize: '12px',
              fontWeight: '700',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '5px'
            }}
          >
            <FaPrint /> Print
          </button>

          {!embedded && onClose && (
            <button
              onClick={onClose}
              style={{
                backgroundColor: 'transparent',
                border: 'none',
                color: '#94a3b8',
                fontSize: '18px',
                cursor: 'pointer',
                padding: '4px 8px',
                display: 'flex',
                alignItems: 'center'
              }}
              title="Close modal"
            >
              <FaTimes />
            </button>
          )}
        </div>
      </div>

      {/* Scrollable Workspace */}
      <div style={{ overflowY: 'auto', padding: '22px', backgroundColor: '#e2e8f0' }}>
        {/* Double-Framed Formal Institutional Receipt Canvas */}
        <div
          id="bits-exam-fee-receipt"
          ref={receiptRef}
          style={{
            backgroundColor: '#ffffff',
            maxWidth: '800px',
            margin: '0 auto',
            padding: '14px',
            boxShadow: '0 6px 24px rgba(15, 23, 42, 0.12)',
            border: '1.5px solid #0f172a',
            color: '#0f172a',
            fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
            fontVariantNumeric: 'tabular-nums',
            position: 'relative'
          }}
        >
          {/* Inner Formal Frame */}
          <div style={{ border: '2px solid #004b93', padding: '18px 22px', position: 'relative' }}>
            {/* Subtle Institutional Watermark */}
            <div
              style={{
                position: 'absolute',
                top: '52%',
                left: '50%',
                transform: 'translate(-50%, -50%) rotate(-28deg)',
                fontSize: '64px',
                fontWeight: '900',
                color: 'rgba(0, 75, 147, 0.032)',
                pointerEvents: 'none',
                userSelect: 'none',
                whiteSpace: 'nowrap',
                letterSpacing: '8px',
                zIndex: 0
              }}
            >
              BITS PILANI • HYDERABAD
            </div>

            {/* 1. Micro-Print Control Header */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '1px solid #94a3b8',
                paddingBottom: '6px',
                marginBottom: '14px',
                fontSize: '9.5px',
                color: '#475569',
                letterSpacing: '0.4px',
                fontWeight: '700'
              }}
            >
              <span>FORM FIN-EXM/2026-R1 • FY 2026–27</span>
              <span>RECEIPT NO: {receiptRefNo}</span>
              <span style={{ color: '#15803d', fontWeight: '800' }}>CANDIDATE / ORIGINAL COPY</span>
            </div>

            {/* 2. Official University Masthead */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                borderBottom: '2.5px solid #0f172a',
                paddingBottom: '14px',
                marginBottom: '16px',
                position: 'relative',
                zIndex: 1
              }}
            >
              <img
                src={bitsLogoBase64}
                alt="BITS Pilani Emblem"
                style={{ width: '76px', height: '76px', objectFit: 'contain', flexShrink: 0 }}
              />

              <div style={{ flex: 1, textAlign: 'center' }}>
                <div style={{ fontSize: '9.5px', fontWeight: '800', letterSpacing: '1.2px', color: '#b91c1c', textTransform: 'uppercase' }}>
                  ज्ञानं परमं बलम् • INSTITUTION OF EMINENCE (UGC ACT SEC. 3)
                </div>
                <div style={{ fontSize: '15.5px', fontWeight: '900', color: '#0f172a', margin: '2px 0', letterSpacing: '0.3px', textTransform: 'uppercase' }}>
                  BIRLA INSTITUTE OF TECHNOLOGY AND SCIENCE, PILANI
                </div>
                <div style={{ fontSize: '13.5px', fontWeight: '800', color: '#004b93', letterSpacing: '0.5px' }}>
                  HYDERABAD CAMPUS — OFFICE OF FINANCE &amp; ACCOUNTS
                </div>
                <div style={{ fontSize: '9.5px', color: '#475569', marginTop: '2px' }}>
                  Jawahar Nagar, Kapra Mandal, Medchal-Malkajgiri, Hyderabad – 500078, Telangana, India
                </div>
                <div
                  style={{
                    display: 'inline-block',
                    marginTop: '7px',
                    backgroundColor: '#0f172a',
                    color: '#ffffff',
                    padding: '3px 14px',
                    fontSize: '10.5px',
                    fontWeight: '800',
                    letterSpacing: '1px',
                    textTransform: 'uppercase'
                  }}
                >
                  ELECTRONIC EXAMINATION FEE RECEIPT &amp; CLEARANCE CHALLAN
                </div>
              </div>

              <div
                style={{
                  border: '1px solid #94a3b8',
                  padding: '4px 6px',
                  textAlign: 'center',
                  backgroundColor: '#ffffff',
                  flexShrink: 0
                }}
              >
                <InstitutionalQrMatrix seedText={`${receiptRefNo}-${txnNumber}`} />
                <span style={{ fontSize: '7.5px', fontWeight: '800', color: '#334155', display: 'block', marginTop: '3px', letterSpacing: '0.3px' }}>
                  VERIFIED E-RECEIPT
                </span>
              </div>
            </div>

            {/* 3. Candidate & Transaction ERP Ledger Grid */}
            <div style={{ marginBottom: '14px', position: 'relative', zIndex: 1 }}>
              <div style={{ fontSize: '10px', fontWeight: '800', color: '#004b93', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '4px' }}>
                Section A — Candidate &amp; Payment Settlement Ledger
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11px', border: '1px solid #64748b' }}>
                <tbody>
                  <tr>
                    <td style={{ width: '18%', padding: '6px 8px', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', color: '#475569', fontWeight: '700' }}>Candidate Name</td>
                    <td style={{ width: '32%', padding: '6px 8px', border: '1px solid #cbd5e1', fontWeight: '800', color: '#0f172a', fontSize: '12px' }}>ROHAN KUMAR CHAUDHRY</td>
                    <td style={{ width: '19%', padding: '6px 8px', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', color: '#475569', fontWeight: '700' }}>BITS ID / Roll No.</td>
                    <td style={{ width: '31%', padding: '6px 8px', border: '1px solid #cbd5e1', fontWeight: '800', color: '#004b93', fontSize: '12px' }}>2026ML005831</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '6px 8px', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', color: '#475569', fontWeight: '700' }}>Programme</td>
                    <td style={{ padding: '6px 8px', border: '1px solid #cbd5e1', fontWeight: '600', color: '#1e293b' }}>M.Tech (AI &amp; Machine Learning)</td>
                    <td style={{ padding: '6px 8px', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', color: '#475569', fontWeight: '700' }}>Department</td>
                    <td style={{ padding: '6px 8px', border: '1px solid #cbd5e1', fontWeight: '600', color: '#1e293b' }}>Computer Science &amp; Info. Systems (CSIS)</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '6px 8px', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', color: '#475569', fontWeight: '700' }}>Academic Term</td>
                    <td style={{ padding: '6px 8px', border: '1px solid #cbd5e1', fontWeight: '600', color: '#1e293b' }}>First Semester 2026–27</td>
                    <td style={{ padding: '6px 8px', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', color: '#475569', fontWeight: '700' }}>Examination Cycle</td>
                    <td style={{ padding: '6px 8px', border: '1px solid #cbd5e1', fontWeight: '700', color: '#1e293b' }}>Comprehensive Final (16–26 Dec 2026)</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '6px 8px', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', color: '#475569', fontWeight: '700' }}>Submission Date</td>
                    <td style={{ padding: '6px 8px', border: '1px solid #cbd5e1', fontWeight: '800', color: '#b91c1c' }}>{submissionTimestamp}</td>
                    <td style={{ padding: '6px 8px', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', color: '#475569', fontWeight: '700' }}>Bank / UTR Ref.</td>
                    <td style={{ padding: '6px 8px', border: '1px solid #cbd5e1', fontWeight: '700', fontFamily: 'monospace', color: '#0f172a' }}>{txnNumber}</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '6px 8px', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', color: '#475569', fontWeight: '700' }}>Payment Channel</td>
                    <td style={{ padding: '6px 8px', border: '1px solid #cbd5e1', fontWeight: '600', color: '#1e293b' }}>BITS ERP Gateway (Online UPI / NetBanking)</td>
                    <td style={{ padding: '6px 8px', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', color: '#475569', fontWeight: '700' }}>Settlement Status</td>
                    <td style={{ padding: '6px 8px', border: '1px solid #cbd5e1', fontWeight: '800', color: '#15803d', backgroundColor: '#f0fdf4' }}>SUCCESSFUL — ZERO BALANCE DUE</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* 4. Itemized Accounting Fee Schedule */}
            <div style={{ marginBottom: '14px', position: 'relative', zIndex: 1 }}>
              <div style={{ fontSize: '10px', fontWeight: '800', color: '#004b93', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '4px' }}>
                Section B — Official Accounting Schedule of Examination Fees
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11px', border: '1px solid #64748b' }}>
                <thead>
                  <tr style={{ backgroundColor: '#004b93', color: '#ffffff' }}>
                    <th style={{ padding: '7px 8px', width: '92px', textAlign: 'left', borderRight: '1px solid rgba(255,255,255,0.2)' }}>Acc. Code</th>
                    <th style={{ padding: '7px 10px', textAlign: 'left', borderRight: '1px solid rgba(255,255,255,0.2)' }}>Particulars / Fee Head Description</th>
                    <th style={{ padding: '7px 8px', width: '68px', textAlign: 'center', borderRight: '1px solid rgba(255,255,255,0.2)' }}>SAC</th>
                    <th style={{ padding: '7px 8px', width: '82px', textAlign: 'center', borderRight: '1px solid rgba(255,255,255,0.2)' }}>GST Tax</th>
                    <th style={{ padding: '7px 10px', width: '105px', textAlign: 'right' }}>Amount (INR)</th>
                  </tr>
                </thead>
                <tbody>
                  {feeLineItems.map((item, idx) => (
                    <tr key={item.code} style={{ backgroundColor: idx % 2 === 0 ? '#ffffff' : '#f8fafc', borderBottom: '1px solid #cbd5e1' }}>
                      <td style={{ padding: '7px 8px', fontFamily: 'monospace', fontWeight: '700', color: '#334155', borderRight: '1px solid #e2e8f0' }}>{item.code}</td>
                      <td style={{ padding: '7px 10px', borderRight: '1px solid #e2e8f0' }}>
                        <strong style={{ color: '#0f172a', display: 'block' }}>{item.particulars}</strong>
                        <span style={{ fontSize: '9.5px', color: '#64748b' }}>{item.subtext}</span>
                      </td>
                      <td style={{ padding: '7px 8px', textAlign: 'center', color: '#475569', borderRight: '1px solid #e2e8f0' }}>{item.sac}</td>
                      <td style={{ padding: '7px 8px', textAlign: 'center', color: '#64748b', fontSize: '10px', borderRight: '1px solid #e2e8f0' }}>{item.tax}</td>
                      <td style={{ padding: '7px 10px', textAlign: 'right', fontWeight: '700', color: '#0f172a' }}>₹ {item.amount}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr style={{ backgroundColor: '#f1f5f9', borderTop: '1.5px solid #0f172a' }}>
                    <td colSpan={4} style={{ padding: '8px 10px', fontSize: '11px', color: '#0f172a', borderRight: '1px solid #cbd5e1' }}>
                      <strong>Amount in Words:</strong> Rupees Three Thousand Five Hundred Only (Tax Exempt u/s 12/2017 Educational Services)
                    </td>
                    <td style={{ padding: '8px 10px', textAlign: 'right', backgroundColor: '#eff6ff', color: '#004b93', fontWeight: '900', fontSize: '14.5px' }}>
                      ₹ 3,500.00
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>

            {/* 5. Registered Examination Schedule Clearance Table */}
            <div style={{ marginBottom: '16px', position: 'relative', zIndex: 1 }}>
              <div style={{ fontSize: '10px', fontWeight: '800', color: '#004b93', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '4px' }}>
                Section C — Registered Offline Examination Courses Cleared (18:00 – 21:00 IST Daily)
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '10.5px', border: '1px solid #64748b' }}>
                <thead>
                  <tr style={{ backgroundColor: '#f1f5f9', color: '#0f172a', borderBottom: '1.5px solid #64748b' }}>
                    <th style={{ padding: '5px 8px', textAlign: 'left', width: '85px' }}>Course</th>
                    <th style={{ padding: '5px 8px', textAlign: 'left' }}>Subject Title</th>
                    <th style={{ padding: '5px 8px', textAlign: 'center', width: '115px' }}>Exam Date</th>
                    <th style={{ padding: '5px 8px', textAlign: 'left', width: '155px' }}>Allocated Center &amp; Hall</th>
                    <th style={{ padding: '5px 8px', textAlign: 'center', width: '90px' }}>Clearance</th>
                  </tr>
                </thead>
                <tbody>
                  {finalExamScheduleData.map((ex, i) => (
                    <tr key={ex.code} style={{ backgroundColor: i % 2 === 0 ? '#ffffff' : '#f8fafc', borderBottom: '1px solid #cbd5e1' }}>
                      <td style={{ padding: '5px 8px', fontWeight: '800', color: '#004b93' }}>{ex.code}</td>
                      <td style={{ padding: '5px 8px', color: '#0f172a', fontWeight: '600' }}>{ex.subject}</td>
                      <td style={{ padding: '5px 8px', textAlign: 'center', color: '#334155' }}>{ex.date}</td>
                      <td style={{ padding: '5px 8px', color: '#334155' }}>{ex.room.split('(')[0].replace('Offline Exam Hall ', '')} • Desk #42</td>
                      <td style={{ padding: '5px 8px', textAlign: 'center', color: '#15803d', fontWeight: '800' }}>ELIGIBLE</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* 6. Institutional Authentication, Ink Stamp & Vector Signatures */}
            <div
              style={{
                borderTop: '2px solid #0f172a',
                paddingTop: '12px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '12px',
                position: 'relative',
                zIndex: 1
              }}
            >
              {/* Left: Barcode & Digital Verification Hash */}
              <div style={{ minWidth: '200px' }}>
                <InstitutionalBarcode code={receiptRefNo} />
                <div style={{ fontSize: '8.5px', fontFamily: 'monospace', color: '#334155', marginTop: '3px', fontWeight: '700' }}>
                  *2026ML005831-EXM-FEE-3500*
                </div>
                <div style={{ fontSize: '8px', color: '#64748b', marginTop: '2px' }}>
                  {authDigest}
                </div>
                <div style={{ fontSize: '9px', color: '#0f172a', marginTop: '3px', fontWeight: '700' }}>
                  Submitted: {submissionDateStr} • Balance Due: ₹ 0.00
                </div>
              </div>

              {/* Center: Authentic BITS Cogwheel Seal + Finance PAID Impression Stamp */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <img
                  src={bitsOfficialStampBase64}
                  alt="BITS Pilani Seal"
                  style={{
                    width: '82px',
                    height: '82px',
                    objectFit: 'contain',
                    transform: 'rotate(-4deg)',
                    opacity: 0.92
                  }}
                />
                <div
                  style={{
                    border: '2px solid #15803d',
                    outline: '1px solid #15803d',
                    outlineOffset: '2px',
                    padding: '4px 9px',
                    textAlign: 'center',
                    transform: 'rotate(-5deg)',
                    color: '#15803d',
                    backgroundColor: 'rgba(22, 163, 74, 0.03)'
                  }}
                >
                  <div style={{ fontSize: '10px', fontWeight: '900', letterSpacing: '1px', lineHeight: '1.1' }}>
                    FEE PAID • ₹ 3,500
                  </div>
                  <div style={{ fontSize: '7.5px', fontWeight: '800', borderTop: '1px solid #15803d', marginTop: '2px', paddingTop: '2px' }}>
                    {submissionShortDate} • BPHC FIN
                  </div>
                </div>
              </div>

              {/* Right: Dual Vector Calligraphic Signatures */}
              <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-end' }}>
                {/* Finance Officer Signature */}
                <div style={{ textAlign: 'center', minWidth: '125px' }}>
                  <svg width="110" height="30" viewBox="0 0 120 36" style={{ display: 'block', margin: '0 auto' }}>
                    <path
                      d="M 8 28 C 14 10, 26 6, 28 22 C 29 29, 20 31, 18 24 C 24 22, 34 15, 42 20 C 46 23, 50 14, 56 20 C 62 25, 68 12, 76 19 C 82 24, 92 17, 108 16"
                      fill="none"
                      stroke="#1e3a8a"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <div style={{ borderTop: '1px solid #475569', paddingTop: '3px', fontSize: '9.5px', fontWeight: '800', color: '#0f172a' }}>
                    CA R. Venkateshwar Rao
                  </div>
                  <div style={{ fontSize: '8px', color: '#475569', fontWeight: '600' }}>
                    Accounts Officer (Finance Cell)
                  </div>
                </div>

                {/* Controller of Examinations Signature */}
                <div style={{ textAlign: 'center', minWidth: '135px' }}>
                  <svg width="120" height="30" viewBox="0 0 130 36" style={{ display: 'block', margin: '0 auto' }}>
                    <path
                      d="M 6 27 C 10 8, 22 7, 22 25 C 22 14, 34 9, 36 24 C 42 18, 48 16, 54 22 C 62 27, 68 8, 76 18 C 82 25, 88 15, 96 20 C 103 23, 112 18, 122 17"
                      fill="none"
                      stroke="#004b93"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <div style={{ borderTop: '1px solid #475569', paddingTop: '3px', fontSize: '9.5px', fontWeight: '800', color: '#0f172a' }}>
                    Dr. M. S. Radhakrishnan
                  </div>
                  <div style={{ fontSize: '8px', color: '#475569', fontWeight: '600' }}>
                    Controller of Examinations
                  </div>
                </div>
              </div>
            </div>

            {/* 7. Bottom Compliance Micro-Footer */}
            <div
              style={{
                marginTop: '10px',
                borderTop: '1px solid #cbd5e1',
                paddingTop: '6px',
                fontSize: '8px',
                color: '#64748b',
                textAlign: 'center',
                lineHeight: '1.35'
              }}
            >
              This electronic Examination Fee Receipt is issued from the BITS Pilani ERP Finance &amp; Accounts Cell (Hyderabad Campus) against successful realization of ₹ 3,500.00. No physical counter-signature is required. Verify online at https://bits-pilani.ac.in/exam-fees • Helpline: +91-40-6630-3999.
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  if (embedded) return receiptBody;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.84)',
        backdropFilter: 'blur(5px)',
        zIndex: 9999,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '12px',
        overflowY: 'auto'
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget && onClose) onClose();
      }}
    >
      {receiptBody}
    </div>
  );
}
