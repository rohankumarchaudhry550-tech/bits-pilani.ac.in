import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaUniversity } from 'react-icons/fa';
import PyqPapersSection from '../components/PyqPapersSection';

export default function PyqPapersPage() {
  return (
    <div style={{ backgroundColor: '#f4f5f8', padding: '30px 0 60px', minHeight: '80vh' }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '18px' }}>
          <Link
            to="/news"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              color: '#211d70',
              fontWeight: '700',
              fontSize: '13.5px'
            }}
          >
            <FaArrowLeft /> Back to BITS Pilani News
          </Link>
          <span style={{ fontSize: '12.5px', color: '#475569', fontWeight: '600', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <FaUniversity style={{ color: '#211d70' }} /> Open Academic PYQ Repository • 2021–2025 Combined Papers
          </span>
        </div>

        <PyqPapersSection />
      </div>
    </div>
  );
}
