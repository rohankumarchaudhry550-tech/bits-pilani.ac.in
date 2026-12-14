import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaCalculator, FaBookOpen, FaVideo, FaLockOpen, FaArrowLeft, FaReceipt, FaClipboardCheck } from 'react-icons/fa';
import ClassTestAndAlgebraSection from '../components/ClassTestAndAlgebraSection';
import NotesSection from '../components/NotesSection';
import VideoLecturesSection from '../components/VideoLecturesSection';
import ExamFeeReceiptModal from '../components/ExamFeeReceiptModal';
import ExamPrepMockTestSection from '../components/ExamPrepMockTestSection';
import { dailyNotes } from '../data/notesData';
import { videoStatistics } from '../data/videoLecturesData';

export default function PublicTestResultsPortal() {
  const [publicTab, setPublicTab] = useState('classtests'); // 'classtests' | 'notes' | 'videos'

  return (
    <div style={{ backgroundColor: '#f4f5f8', padding: '32px 0 60px', minHeight: '80svh' }}>
      <div className="container">
        {/* Open-Access Top Navigation Strip */}
        <div
          style={{
            backgroundColor: '#ffffff',
            borderRadius: '6px',
            padding: '18px 24px',
            marginBottom: '22px',
            boxShadow: 'var(--shadow-sm)',
            borderTop: '4px solid #211d70',
            borderLeft: '5px solid #fcb900',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '14px'
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px', flexWrap: 'wrap' }}>
              <span
                style={{
                  backgroundColor: '#f4f6fb',
                  border: '1px solid #fcb900',
                  color: '#211d70',
                  padding: '3px 10px',
                  borderRadius: '4px',
                  fontSize: '11px',
                  fontWeight: '800',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px'
                }}
              >
                <FaLockOpen /> PUBLIC OPEN PORTAL (NO LOGIN REQUIRED)
              </span>
              <span style={{ fontSize: '12px', color: 'var(--text-gray)', fontWeight: '600' }}>
                BITS Pilani, Hyderabad Campus • WILP M.Tech AI/ML
              </span>
            </div>
            <h1 style={{ fontSize: '22px', fontWeight: '700', color: '#13162f', margin: 0 }}>
              Academic Results (/30), Algebra Solutions &amp; Complete Study Archives
            </h1>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <Link
              to="/"
              style={{
                padding: '8px 14px',
                borderRadius: '4px',
                border: '1px solid #cbd5e1',
                backgroundColor: '#ffffff',
                color: '#211d70',
                fontSize: '12.5px',
                fontWeight: '700',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <FaArrowLeft /> University Home
            </Link>
            <Link
              to="/studentlogin"
              style={{
                padding: '8px 16px',
                borderRadius: '4px',
                backgroundColor: '#211d70',
                color: '#ffffff',
                fontSize: '12.5px',
                fontWeight: '700',
                textDecoration: 'none'
              }}
            >
              Student Dashboard Login →
            </Link>
          </div>
        </div>

        {/* Public Portal Section Tabs */}
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '22px', borderBottom: '2px solid #e2e8f0', paddingBottom: '12px' }}>
          {[
            { key: 'classtests', icon: <FaCalculator />, label: 'Class Tests (/30) & All 45 Algebra Solutions' },
            { key: 'examprep', icon: <FaClipboardCheck />, label: 'Practical & Exam Mock Tests (5/Subject)' },
            { key: 'notes', icon: <FaBookOpen />, label: `Lecture Notes (17 Aug – 04 Dec • ${dailyNotes.length} Days)` },
            { key: 'videos', icon: <FaVideo />, label: `Video Lectures (${videoStatistics.totalLectures} HD Sessions)` },
            { key: 'fees', icon: <FaReceipt />, label: 'Exam Fee Receipt (₹3,500 Paid • PDF)' }
          ].map((tab) => {
            const isActive = publicTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setPublicTab(tab.key)}
                style={{
                  padding: '10px 18px',
                  borderRadius: '4px',
                  border: isActive ? '2px solid #211d70' : '1px solid #d8dbe4',
                  borderBottom: isActive ? '3px solid #fcb900' : '1px solid #d8dbe4',
                  backgroundColor: isActive ? '#211d70' : '#ffffff',
                  color: isActive ? '#ffffff' : '#333333',
                  fontWeight: '700',
                  fontSize: '13.5px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'all 0.2s'
                }}
              >
                <span style={{ color: isActive ? '#fcb900' : '#211d70', display: 'inline-flex' }}>{tab.icon}</span>
                {tab.label}
              </button>
            );
          })}
        </div>

        {publicTab === 'classtests' ? (
          <ClassTestAndAlgebraSection />
        ) : publicTab === 'examprep' ? (
          <ExamPrepMockTestSection />
        ) : publicTab === 'notes' ? (
          <NotesSection onOpenVideoLectures={() => setPublicTab('videos')} />
        ) : publicTab === 'videos' ? (
          <VideoLecturesSection onOpenNotes={() => setPublicTab('notes')} />
        ) : (
          <ExamFeeReceiptModal embedded={true} isOpen={true} />
        )}
      </div>
    </div>
  );
}
