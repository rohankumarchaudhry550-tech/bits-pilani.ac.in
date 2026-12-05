import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaCalculator, FaBookOpen, FaVideo, FaLockOpen, FaArrowLeft, FaReceipt } from 'react-icons/fa';
import ClassTestAndAlgebraSection from '../components/ClassTestAndAlgebraSection';
import NotesSection from '../components/NotesSection';
import VideoLecturesSection from '../components/VideoLecturesSection';
import ExamFeeReceiptModal from '../components/ExamFeeReceiptModal';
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
            borderRadius: '8px',
            padding: '18px 24px',
            marginBottom: '22px',
            boxShadow: 'var(--shadow-sm)',
            borderLeft: '5px solid #004b93',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '14px'
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <span
                style={{
                  backgroundColor: '#dcfce7',
                  color: '#15803d',
                  padding: '3px 10px',
                  borderRadius: '12px',
                  fontSize: '11px',
                  fontWeight: '800',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px'
                }}
              >
                <FaLockOpen /> PUBLIC OPEN PORTAL (NO LOGIN REQUIRED)
              </span>
              <span style={{ fontSize: '12px', color: '#64748b', fontWeight: '600' }}>
                BITS Pilani, Hyderabad Campus • WILP M.Tech AI/ML
              </span>
            </div>
            <h1 style={{ fontSize: '22px', fontWeight: '800', color: '#0f172a', margin: 0 }}>
              Academic Results (/30), Algebra Solutions &amp; Complete Study Archives
            </h1>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <Link
              to="/"
              style={{
                padding: '8px 14px',
                borderRadius: '6px',
                border: '1px solid #cbd5e1',
                backgroundColor: '#ffffff',
                color: '#334155',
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
                borderRadius: '6px',
                backgroundColor: '#004b93',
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
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '22px' }}>
          <button
            onClick={() => setPublicTab('classtests')}
            style={{
              padding: '11px 18px',
              borderRadius: '6px',
              border: publicTab === 'classtests' ? '2px solid #b91c1c' : '1px solid #cbd5e1',
              backgroundColor: publicTab === 'classtests' ? '#b91c1c' : '#ffffff',
              color: publicTab === 'classtests' ? '#ffffff' : '#334155',
              fontWeight: '800',
              fontSize: '13.5px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <FaCalculator /> Class Tests (/30) &amp; All 45 Algebra Solutions
          </button>

          <button
            onClick={() => setPublicTab('notes')}
            style={{
              padding: '11px 18px',
              borderRadius: '6px',
              border: publicTab === 'notes' ? '2px solid #004b93' : '1px solid #cbd5e1',
              backgroundColor: publicTab === 'notes' ? '#004b93' : '#ffffff',
              color: publicTab === 'notes' ? '#ffffff' : '#334155',
              fontWeight: '800',
              fontSize: '13.5px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <FaBookOpen /> Lecture Notes (17 Aug – 04 Dec • {dailyNotes.length} Days)
          </button>

          <button
            onClick={() => setPublicTab('videos')}
            style={{
              padding: '11px 18px',
              borderRadius: '6px',
              border: publicTab === 'videos' ? '2px solid #059669' : '1px solid #cbd5e1',
              backgroundColor: publicTab === 'videos' ? '#059669' : '#ffffff',
              color: publicTab === 'videos' ? '#ffffff' : '#334155',
              fontWeight: '800',
              fontSize: '13.5px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <FaVideo /> Video Lectures ({videoStatistics.totalLectures} HD Sessions)
          </button>

          <button
            onClick={() => setPublicTab('fees')}
            style={{
              padding: '11px 18px',
              borderRadius: '6px',
              border: publicTab === 'fees' ? '2px solid #b45309' : '1px solid #cbd5e1',
              backgroundColor: publicTab === 'fees' ? '#b45309' : '#ffffff',
              color: publicTab === 'fees' ? '#ffffff' : '#334155',
              fontWeight: '800',
              fontSize: '13.5px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <FaReceipt /> Exam Fee Receipt (₹3,500 Paid • PDF)
          </button>
        </div>

        {publicTab === 'classtests' ? (
          <ClassTestAndAlgebraSection />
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
