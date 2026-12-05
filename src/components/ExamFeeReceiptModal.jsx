import React, { useState, useRef } from 'react';
import {
  FaTimes,
  FaDownload,
  FaPrint,
  FaCheckCircle,
  FaBarcode,
  FaQrcode,
  FaSpinner,
  FaRupeeSign,
  FaCalendarAlt,
  FaReceipt
} from 'react-icons/fa';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { bitsLogoBase64 } from '../data/bitsLogoBase64';
import { bitsOfficialStampBase64 } from '../data/bitsStampBase64';
import { finalExamScheduleData } from '../data/mstResultsData';

export default function ExamFeeReceiptModal({ isOpen, onClose, embedded = false }) {
  const [selectedDateKey, setSelectedDateKey] = useState('04dec'); // '04dec' (yesterday) | '06dec' (tomorrow)
  const [isGenerating, setIsGenerating] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const receiptRef = useRef(null);

  if (!isOpen && !embedded) return null;

  const isYesterday = selectedDateKey === '04dec';
  const submissionDateStr = isYesterday ? '04 December 2026' : '06 December 2026';
  const submissionTimeStr = isYesterday ? '04 December 2026 • 04:18 PM IST' : '06 December 2026 • 10:30 AM IST';
  const txnNumber = isYesterday ? 'TXN20261204BITS5831942' : 'TXN20261206BITS5831942';
  const receiptRefNo = isYesterday
    ? 'BITS/HYD/FIN/2026-27/EXM-3500-0412'
    : 'BITS/HYD/FIN/2026-27/EXM-3500-0612';

  const feeLineItems = [
    {
      sr: '01',
      particulars: 'Comprehensive Final Examination Registration & Paper Evaluation Fee (4 Courses @ ₹ 750.00 / Course)',
      subtext: 'Covers BITS F112, BITS F111, BITS F113, and BITS F114',
      amount: '3,000.00'
    },
    {
      sr: '02',
      particulars: 'Offline Examination Hall Allocation, Invigilation & Physical Answer Booklet Charges',
      subtext: 'Lecture Theatre Complex (LTC-101, 102, 103), BITS Pilani Hyderabad Campus',
      amount: '300.00'
    },
    {
      sr: '03',
      particulars: 'Official Institutional Grade Sheet, Security Seal & Transcript Authentication Fee',
      subtext: 'Division of Evaluation & Examinations • Digital + Hardcopy Processing',
      amount: '200.00'
    }
  ];

  const handleDownloadPdf = async () => {
    setIsGenerating(true);
    try {
      const element = receiptRef.current;
      if (!element) {
        throw new Error('Exam fee receipt container not found');
      }

      await new Promise((r) => setTimeout(r, 150));

      const canvas = await html2canvas(element, {
        scale: 2,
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
            clonedElement.style.padding = '24px 28px';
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
      const margin = 6;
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
      const fileName = `BITS_Pilani_Hyderabad_Exam_Fee_Receipt_3500_2026ML005831_${fileDateTag}.pdf`;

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
        borderRadius: embedded ? '10px' : '10px',
        width: '100%',
        maxWidth: '880px',
        maxHeight: embedded ? 'none' : '94vh',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.45)',
        margin: embedded ? '0 auto' : undefined
      }}
    >
      {/* Top Action Toolbar (Not Included in PDF Capture) */}
      <div
        style={{
          backgroundColor: '#0f172a',
          color: '#ffffff',
          padding: '14px 22px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <FaReceipt style={{ color: '#fcb900', fontSize: '20px' }} />
          <div>
            <h3 style={{ margin: 0, fontSize: '15px', fontWeight: '700' }}>
              Official Examination Fee Submission Receipt (₹ 3,500.00)
            </h3>
            <span style={{ fontSize: '11.5px', color: '#94a3b8' }}>
              Finance &amp; Accounts Cell • BITS Pilani, Hyderabad Campus
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          {/* Submission Date Selector */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: '#1e293b', borderRadius: '6px', padding: '4px 6px', border: '1px solid #475569' }}>
            <FaCalendarAlt style={{ color: '#94a3b8', fontSize: '11.5px', marginLeft: '4px' }} />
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
              title="Set Fee Submission Date to 04 Dec 2026"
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
              title="Set Fee Submission Date to 06 Dec 2026"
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
            {isGenerating ? 'Generating PDF...' : downloadSuccess ? 'Receipt PDF Downloaded!' : 'Download Fee Receipt (PDF)'}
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
              title="Close receipt modal"
            >
              <FaTimes />
            </button>
          )}
        </div>
      </div>

      {/* Scrollable Official Document Area */}
      <div style={{ overflowY: 'auto', padding: '24px', backgroundColor: '#f1f5f9' }}>
        <div
          id="bits-exam-fee-receipt"
          ref={receiptRef}
          style={{
            backgroundColor: '#ffffff',
            maxWidth: '780px',
            margin: '0 auto',
            padding: '28px 32px',
            boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
            border: '2px solid #004b93',
            borderRadius: '4px',
            position: 'relative',
            color: '#0f172a',
            fontFamily: "'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
          }}
        >
          {/* Subtle Diagonal Watermark */}
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%) rotate(-28deg)',
              fontSize: '78px',
              fontWeight: '900',
              color: 'rgba(22, 163, 74, 0.045)',
              pointerEvents: 'none',
              userSelect: 'none',
              whiteSpace: 'nowrap',
              letterSpacing: '6px',
              zIndex: 0
            }}
          >
            FEE PAID • ₹ 3,500
          </div>

          {/* Top Security Strip */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1px solid #cbd5e1',
              paddingBottom: '8px',
              marginBottom: '16px',
              fontSize: '10.5px',
              color: '#64748b',
              flexWrap: 'wrap',
              gap: '8px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <FaBarcode style={{ fontSize: '14px' }} />
              <span style={{ fontFamily: 'monospace', letterSpacing: '0.8px' }}>
                *BITS-HYD-FEE-3500-2026ML005831*
              </span>
            </div>
            <div>
              <strong>Receipt Ref:</strong> {receiptRefNo}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#15803d', fontWeight: '800' }}>
              <FaCheckCircle /> PAYMENT SETTLED &amp; VERIFIED
            </div>
          </div>

          {/* Institutional Header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              borderBottom: '3px double #004b93',
              paddingBottom: '16px',
              marginBottom: '18px'
            }}
          >
            <img
              src={bitsLogoBase64}
              alt="BITS Pilani Crest"
              style={{ width: '82px', height: '82px', objectFit: 'contain' }}
            />

            <div style={{ flex: 1, textAlign: 'center' }}>
              <div style={{ fontSize: '10.5px', fontWeight: '800', letterSpacing: '1.3px', color: '#b91c1c', textTransform: 'uppercase' }}>
                ज्ञानं परमं बलम् • BIRLA INSTITUTE OF TECHNOLOGY &amp; SCIENCE, PILANI
              </div>
              <h1 style={{ fontSize: '19.5px', fontWeight: '900', color: '#004b93', margin: '3px 0 2px', letterSpacing: '0.4px' }}>
                BITS PILANI, HYDERABAD CAMPUS
              </h1>
              <div style={{ fontSize: '11.5px', fontWeight: '700', color: '#334155' }}>
                FINANCE, ACCOUNTS &amp; EXAMINATION FEE CELL • HYDERABAD - 500078
              </div>
              <div
                style={{
                  display: 'inline-block',
                  backgroundColor: '#004b93',
                  color: '#ffffff',
                  padding: '4px 14px',
                  borderRadius: '3px',
                  fontSize: '11px',
                  fontWeight: '800',
                  letterSpacing: '0.7px',
                  marginTop: '6px',
                  textTransform: 'uppercase'
                }}
              >
                OFFICIAL EXAMINATION FEE SUBMISSION RECEIPT (COMPREHENSIVE FINAL EXAM)
              </div>
            </div>

            {/* QR Authentication Box */}
            <div
              style={{
                textAlign: 'center',
                padding: '6px',
                border: '1px solid #cbd5e1',
                borderRadius: '4px',
                backgroundColor: '#f8fafc',
                width: '82px'
              }}
            >
              <FaQrcode style={{ fontSize: '40px', color: '#004b93', margin: '0 auto' }} />
              <span style={{ fontSize: '8.5px', color: '#64748b', display: 'block', marginTop: '2px', fontWeight: '700' }}>
                Fee Verified
              </span>
            </div>
          </div>

          {/* Candidate & Payment Particulars Grid (Company-Free) */}
          <div
            style={{
              backgroundColor: '#f8fafc',
              border: '1.5px solid #cbd5e1',
              borderRadius: '6px',
              padding: '14px 18px',
              marginBottom: '18px',
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '10px 22px',
              fontSize: '12px'
            }}
          >
            <div>
              <span style={{ fontSize: '10px', color: '#64748b', textTransform: 'uppercase', fontWeight: '700', display: 'block' }}>
                Student / Candidate Name
              </span>
              <strong style={{ fontSize: '14px', color: '#0f172a' }}>Rohan Kumar Chaudhry</strong>
            </div>

            <div>
              <span style={{ fontSize: '10px', color: '#64748b', textTransform: 'uppercase', fontWeight: '700', display: 'block' }}>
                BITS Student ID / Roll Number
              </span>
              <strong style={{ fontSize: '14px', color: '#004b93' }}>2026ML005831</strong>
            </div>

            <div>
              <span style={{ fontSize: '10px', color: '#64748b', textTransform: 'uppercase', fontWeight: '700', display: 'block' }}>
                Programme &amp; Department
              </span>
              <strong style={{ color: '#1e293b' }}>M.Tech AI &amp; ML • Dept. of CSIS</strong>
            </div>

            <div>
              <span style={{ fontSize: '10px', color: '#64748b', textTransform: 'uppercase', fontWeight: '700', display: 'block' }}>
                Academic Session &amp; Exam Term
              </span>
              <strong style={{ color: '#1e293b' }}>First Semester 2026–27 (16–26 Dec Final)</strong>
            </div>

            <div>
              <span style={{ fontSize: '10px', color: '#64748b', textTransform: 'uppercase', fontWeight: '700', display: 'block' }}>
                Date &amp; Time of Fee Submission
              </span>
              <strong style={{ color: '#b91c1c', fontSize: '13px' }}>{submissionTimeStr}</strong>
            </div>

            <div>
              <span style={{ fontSize: '10px', color: '#64748b', textTransform: 'uppercase', fontWeight: '700', display: 'block' }}>
                Transaction / UTR Reference ID
              </span>
              <strong style={{ color: '#0f172a', fontFamily: 'monospace' }}>{txnNumber}</strong>
            </div>

            <div>
              <span style={{ fontSize: '10px', color: '#64748b', textTransform: 'uppercase', fontWeight: '700', display: 'block' }}>
                Payment Mode &amp; Gateway
              </span>
              <strong style={{ color: '#1e293b' }}>BITS Institutional Online Gateway (UPI / NetBanking)</strong>
            </div>

            <div>
              <span style={{ fontSize: '10px', color: '#64748b', textTransform: 'uppercase', fontWeight: '700', display: 'block' }}>
                Offline Examination Center
              </span>
              <strong style={{ color: '#1e293b' }}>Academic Block / LTC, BITS Pilani Hyderabad Campus</strong>
            </div>
          </div>

          {/* Itemized Exam Fee Breakdown Table */}
          <div style={{ marginBottom: '18px' }}>
            <div style={{ fontSize: '11.5px', fontWeight: '800', color: '#004b93', textTransform: 'uppercase', marginBottom: '6px', letterSpacing: '0.5px' }}>
              Itemized Examination Fee Particulars (INR ₹)
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px', textAlign: 'left', border: '1px solid #cbd5e1' }}>
              <thead>
                <tr style={{ backgroundColor: '#004b93', color: '#ffffff' }}>
                  <th style={{ padding: '9px 10px', width: '48px', textAlign: 'center' }}>Sr.</th>
                  <th style={{ padding: '9px 12px' }}>Fee Head &amp; Description</th>
                  <th style={{ padding: '9px 12px', width: '90px', textAlign: 'center' }}>Status</th>
                  <th style={{ padding: '9px 14px', width: '115px', textAlign: 'right' }}>Amount (₹)</th>
                </tr>
              </thead>
              <tbody>
                {feeLineItems.map((item, idx) => (
                  <tr key={item.sr} style={{ backgroundColor: idx % 2 === 0 ? '#ffffff' : '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                    <td style={{ padding: '9px 10px', textAlign: 'center', fontWeight: '700', color: '#64748b' }}>{item.sr}</td>
                    <td style={{ padding: '9px 12px' }}>
                      <strong style={{ color: '#0f172a', display: 'block' }}>{item.particulars}</strong>
                      <span style={{ fontSize: '10.5px', color: '#64748b' }}>{item.subtext}</span>
                    </td>
                    <td style={{ padding: '9px 12px', textAlign: 'center' }}>
                      <span style={{ backgroundColor: '#dcfce7', color: '#15803d', padding: '2px 8px', borderRadius: '10px', fontSize: '10.5px', fontWeight: '800' }}>
                        PAID
                      </span>
                    </td>
                    <td style={{ padding: '9px 14px', textAlign: 'right', fontWeight: '700', color: '#0f172a' }}>
                      ₹ {item.amount}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr style={{ backgroundColor: '#eff6ff', borderTop: '2px solid #004b93', fontWeight: '900' }}>
                  <td colSpan={2} style={{ padding: '11px 14px', color: '#004b93', fontSize: '13px' }}>
                    TOTAL EXAMINATION FEES SUBMITTED (INR THREE THOUSAND FIVE HUNDRED ONLY)
                  </td>
                  <td style={{ padding: '11px 12px', textAlign: 'center', color: '#15803d', fontSize: '12px' }}>
                    ✓ SETTLED
                  </td>
                  <td style={{ padding: '11px 14px', textAlign: 'right', color: '#15803d', fontSize: '16px' }}>
                    ₹ 3,500.00
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Registered Examination Papers Covered */}
          <div style={{ marginBottom: '20px' }}>
            <div style={{ fontSize: '11px', fontWeight: '800', color: '#334155', textTransform: 'uppercase', marginBottom: '6px' }}>
              Registered Examination Courses Cleared for Admit Card (16 Dec – 26 Dec 2026 • 06:00 PM – 09:00 PM IST)
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11px', border: '1px solid #cbd5e1' }}>
              <thead>
                <tr style={{ backgroundColor: '#f1f5f9', color: '#334155' }}>
                  <th style={{ padding: '6px 10px', textAlign: 'left', borderBottom: '1px solid #cbd5e1' }}>Course Code</th>
                  <th style={{ padding: '6px 10px', textAlign: 'left', borderBottom: '1px solid #cbd5e1' }}>Subject Title</th>
                  <th style={{ padding: '6px 10px', textAlign: 'center', borderBottom: '1px solid #cbd5e1' }}>Exam Date</th>
                  <th style={{ padding: '6px 10px', textAlign: 'left', borderBottom: '1px solid #cbd5e1' }}>Offline Hall</th>
                </tr>
              </thead>
              <tbody>
                {finalExamScheduleData.map((ex, i) => (
                  <tr key={ex.code} style={{ backgroundColor: i % 2 === 0 ? '#ffffff' : '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                    <td style={{ padding: '6px 10px', fontWeight: '800', color: '#004b93' }}>{ex.code}</td>
                    <td style={{ padding: '6px 10px', color: '#0f172a', fontWeight: '600' }}>{ex.subject}</td>
                    <td style={{ padding: '6px 10px', textAlign: 'center', color: '#475569' }}>{ex.date}</td>
                    <td style={{ padding: '6px 10px', color: '#15803d', fontWeight: '700' }}>
                      {ex.room.split('(')[0].trim()} (Cleared)
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Certification, Stamp, Paid Seal & Signatures Footer */}
          <div
            style={{
              borderTop: '2px solid #004b93',
              paddingTop: '16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '16px',
              fontSize: '11px'
            }}
          >
            <div>
              <div style={{ color: '#334155', marginBottom: '3px' }}>
                <strong>Submission Date:</strong> {submissionDateStr}
              </div>
              <div style={{ color: '#334155', marginBottom: '3px' }}>
                <strong>Balance Dues:</strong> ₹ 0.00 (No Dues Pending)
              </div>
              <div style={{ color: '#475569', marginBottom: '3px' }}>
                <strong>Campus:</strong> BITS Pilani, Hyderabad Campus
              </div>
              <div
                style={{
                  display: 'inline-block',
                  marginTop: '6px',
                  border: '2px solid #15803d',
                  color: '#15803d',
                  padding: '4px 12px',
                  borderRadius: '4px',
                  fontWeight: '900',
                  fontSize: '11.5px',
                  letterSpacing: '0.8px',
                  transform: 'rotate(-2deg)',
                  backgroundColor: 'rgba(22, 163, 74, 0.06)'
                }}
              >
                ★ FEE PAID IN FULL • ₹ 3,500 ★
              </div>
            </div>

            {/* BITS Pilani Cogwheel Seal */}
            <div style={{ textAlign: 'center' }}>
              <img
                src={bitsOfficialStampBase64}
                alt="BITS Pilani Seal"
                style={{
                  width: '88px',
                  height: '88px',
                  objectFit: 'contain',
                  transform: 'rotate(-3deg)',
                  filter: 'drop-shadow(0 1px 3px rgba(0, 75, 147, 0.25))'
                }}
              />
            </div>

            {/* Controller / Accounts Officer Signatures */}
            <div style={{ textAlign: 'center', minWidth: '205px' }}>
              <div style={{ fontFamily: "'Brush Script MT', cursive, sans-serif", fontSize: '21px', color: '#004b93', lineHeight: '1' }}>
                M. S. Radhakrishnan
              </div>
              <div style={{ borderTop: '1px solid #475569', marginTop: '4px', paddingTop: '4px', fontWeight: '700', color: '#0f172a' }}>
                Dr. M. S. Radhakrishnan
              </div>
              <div style={{ fontSize: '9.5px', color: '#475569', fontWeight: '600' }}>
                Controller of Examinations &amp; Finance Cell
              </div>
              <div style={{ fontSize: '9px', color: '#b91c1c', fontWeight: '700' }}>
                BITS Pilani, Hyderabad Campus
              </div>
            </div>
          </div>

          {/* Security Footnote */}
          <div
            style={{
              marginTop: '14px',
              borderTop: '1px solid #e2e8f0',
              paddingTop: '8px',
              fontSize: '9px',
              color: '#94a3b8',
              textAlign: 'center',
              lineHeight: '1.4'
            }}
          >
            This computer-generated Examination Fee Submission Receipt bears the verified digital seal of Birla Institute of Technology &amp; Science (BITS), Pilani — Hyderabad Campus and requires no physical counter-signature for examination hall entry. Ref: {receiptRefNo}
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
        backgroundColor: 'rgba(15, 23, 42, 0.82)',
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
