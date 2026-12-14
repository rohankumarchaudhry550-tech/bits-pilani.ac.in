import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaClipboardCheck } from 'react-icons/fa';
import ExamPrepMockTestSection from '../components/ExamPrepMockTestSection';

export default function ExamPrepPage() {
  return (
    <div style={{ backgroundColor: '#f4f5f8', padding: '30px 0 60px', minHeight: '85svh' }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '18px' }}>
          <Link
            to="/dashboard"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              color: '#211d70',
              fontWeight: '700',
              fontSize: '13.5px',
              textDecoration: 'none'
            }}
          >
            <FaArrowLeft /> Back to Student Dashboard
          </Link>
          <span style={{ fontSize: '12.5px', color: '#211d70', fontWeight: '700', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <FaClipboardCheck style={{ color: '#e31e24' }} /> Open Exam Preparation Hub • 14 &amp; 15 Dec MCQ &amp; Mock Tests
          </span>
        </div>

        <ExamPrepMockTestSection />
      </div>
    </div>
  );
}
