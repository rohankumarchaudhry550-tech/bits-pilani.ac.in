import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaLockOpen } from 'react-icons/fa';
import ExamFeeReceiptModal from '../components/ExamFeeReceiptModal';

export default function ExamFeePage() {
  return (
    <div style={{ backgroundColor: '#f4f5f8', padding: '30px 0 60px', minHeight: '85svh' }}>
      <div className="container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            marginBottom: '20px'
          }}
        >
          <span
            style={{
              backgroundColor: '#dcfce7',
              color: '#15803d',
              padding: '5px 12px',
              borderRadius: '14px',
              fontSize: '12px',
              fontWeight: '800',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <FaLockOpen /> Official Examination Fee Submission Portal (₹ 3,500.00 Paid)
          </span>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <Link
              to="/class-tests"
              style={{
                padding: '7px 14px',
                borderRadius: '6px',
                border: '1px solid #cbd5e1',
                backgroundColor: '#ffffff',
                color: '#334155',
                fontSize: '12.5px',
                fontWeight: '700',
                textDecoration: 'none'
              }}
            >
              Class Tests (/30) &amp; Algebra Solutions
            </Link>
            <Link
              to="/dashboard"
              style={{
                padding: '7px 14px',
                borderRadius: '6px',
                backgroundColor: '#004b93',
                color: '#ffffff',
                fontSize: '12.5px',
                fontWeight: '700',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <FaArrowLeft /> Student Dashboard
            </Link>
          </div>
        </div>

        <ExamFeeReceiptModal embedded={true} isOpen={true} />
      </div>
    </div>
  );
}
