import React, { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  FaArrowRight,
  FaCalendarAlt,
  FaClock,
  FaLaptopCode,
  FaUniversity,
  FaTimes,
  FaFileAlt,
  FaCheckCircle,
  FaBookOpen,
  FaRedo
} from 'react-icons/fa';
import {
  bitsNewsItems,
  newsCampuses,
  newsDepartments,
  newsCategories
} from '../data/newsData';

const PAGE_SIZE = 9;

export default function News() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  // Pending dropdown values + Applied values on GO button (exact match to bits-pilani.ac.in/news/)
  const [draftCampus, setDraftCampus] = useState('');
  const [draftDept, setDraftDept] = useState('');
  const [draftCategory, setDraftCategory] = useState('');
  const [textQuery, setTextQuery] = useState(initialQuery);
  const [brokenImages, setBrokenImages] = useState({});

  useEffect(() => {
    const q = searchParams.get('q') || '';
    if (q !== textQuery) setTextQuery(q);
  }, [searchParams]);

  const [appliedFilters, setAppliedFilters] = useState({
    campus: '',
    department: '',
    category: ''
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [activeArticle, setActiveArticle] = useState(null);

  const handleApplyFilters = () => {
    setAppliedFilters({
      campus: draftCampus,
      department: draftDept,
      category: draftCategory
    });
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setDraftCampus('');
    setDraftDept('');
    setDraftCategory('');
    setTextQuery('');
    if (searchParams.get('q')) setSearchParams({});
    setAppliedFilters({ campus: '', department: '', category: '' });
    setCurrentPage(1);
  };

  const filteredItems = useMemo(() => {
    return bitsNewsItems.filter((item) => {
      if (appliedFilters.campus && item.campus !== appliedFilters.campus) {
        return false;
      }
      if (appliedFilters.department) {
        const dLower = appliedFilters.department.toLowerCase();
        const itemDept = item.department.toLowerCase();
        const itemTitle = item.title.toLowerCase();
        if (!itemDept.includes(dLower) && !itemTitle.includes(dLower)) {
          return false;
        }
      }
      if (appliedFilters.category && item.category !== appliedFilters.category) {
        return false;
      }
      if (textQuery.trim()) {
        const q = textQuery.trim().toLowerCase();
        const hay = `${item.title} ${item.excerpt} ${item.campus} ${item.department} ${item.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [appliedFilters, textQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE));
  const paginatedItems = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredItems.slice(start, start + PAGE_SIZE);
  }, [filteredItems, currentPage]);

  const startCount = filteredItems.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1;
  const endCount = Math.min(currentPage * PAGE_SIZE, filteredItems.length);

  return (
    <div style={{ backgroundColor: '#ffffff', minHeight: '80vh' }}>
      {/* 1. Official Top Hero Banner (Matches bits-pilani.ac.in/news/) */}
      <div className="top-banner">
        <div className="top_banner_bg">
          <img
            src="https://www.bits-pilani.ac.in/wp-content/uploads/news-2.jpg"
            alt="BITS Pilani Official News Banner"
          />
        </div>
        <div className="top-banner_hdg">
          <div className="top-banner_hdg_col">
            <h1 className="hdg_f">News</h1>
          </div>
        </div>
      </div>

      {/* 2. Official Filter Strip (.fliter_09) */}
      <section className="fliter_09">
        <div className="container">
          <div className="filter-row-nw">
            <div className="filter-col4">
              <select
                className="filter-field"
                value={draftCampus}
                onChange={(e) => setDraftCampus(e.target.value)}
                aria-label="Filter News by Campus"
              >
                {newsCampuses.map((c) => (
                  <option key={c.label} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-col4">
              <select
                className="filter-field"
                value={draftDept}
                onChange={(e) => setDraftDept(e.target.value)}
                aria-label="Filter News by Department"
              >
                {newsDepartments.map((d) => (
                  <option key={d.label} value={d.value}>
                    {d.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-col4">
              <select
                className="filter-field"
                value={draftCategory}
                onChange={(e) => setDraftCategory(e.target.value)}
                aria-label="Filter News by Category"
              >
                {newsCategories.map((cat) => (
                  <option key={cat.label} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-col-right" style={{ display: 'flex', gap: '8px' }}>
              <button
                type="button"
                className="filter-btn-red"
                onClick={handleApplyFilters}
              >
                GO <FaArrowRight />
              </button>
              {(appliedFilters.campus || appliedFilters.department || appliedFilters.category || textQuery) && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  title="Reset Filters"
                  style={{
                    background: '#ffffff',
                    border: '1px solid #cbd5e1',
                    color: '#334155',
                    padding: '10px 14px',
                    borderRadius: '2px',
                    fontSize: '12px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <FaRedo /> Reset
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Results Count Strip + Official Featured Hyderabad M.Tech Exam Banner */}
      <div id="news-filters">
        <div className="container">
          <div className="filter-results-row">
            <div className="filter-results">
              RESULTS {startCount}–{endCount} OF {filteredItems.length}
            </div>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => {
                  setDraftCampus('Hyderabad');
                  setDraftDept('');
                  setDraftCategory('Examinations');
                  setAppliedFilters({ campus: 'Hyderabad', department: '', category: 'Examinations' });
                  setCurrentPage(1);
                }}
                style={{
                  background: '#eff6ff',
                  border: '1px solid #93c5fd',
                  color: '#1d4ed8',
                  padding: '6px 14px',
                  borderRadius: '100px',
                  fontSize: '12px',
                  fontWeight: '700',
                  cursor: 'pointer'
                }}
              >
                📍 Hyderabad Exam Updates (16–26 Dec 2026)
              </button>
              <Link
                to="/exam-portal"
                style={{
                  background: '#211d70',
                  color: '#ffffff',
                  padding: '6px 14px',
                  borderRadius: '100px',
                  fontSize: '12px',
                  fontWeight: '700',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <FaLaptopCode /> Proctored Exam Portal (70M) →
              </Link>
            </div>
          </div>
        </div>

        {/* 4. Official 3-Column News Cards Grid (.news-inner-col3) */}
        <div className="container">
          {paginatedItems.length === 0 ? (
            <div
              style={{
                padding: '50px 24px',
                textAlign: 'center',
                backgroundColor: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: '4px',
                margin: '20px 0 40px'
              }}
            >
              <h3 style={{ color: '#211d70', marginBottom: '8px' }}>No matching news updates found</h3>
              <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '16px' }}>
                Try clearing one or more filters to view all BITS Pilani Hyderabad & Pilani notices.
              </p>
              <button type="button" className="filter-btn-red" onClick={handleResetFilters}>
                Show All News
              </button>
            </div>
          ) : (
            <div className="news-row">
              <div className="news-inner-col3">
                {paginatedItems.map((item) => (
                  <article
                    key={item.id}
                    className="news-box"
                    onClick={() => setActiveArticle(item)}
                    style={{
                      borderTop: item.featured ? '4px solid #ed1c24' : '1px solid #eceef2'
                    }}
                  >
                    <div className="news-box-thumb">
                      {item.image && !brokenImages[item.id] ? (
                        <img
                          src={item.image}
                          alt={item.title}
                          onError={() => setBrokenImages((prev) => ({ ...prev, [item.id]: true }))}
                        />
                      ) : (
                        <div
                          style={{
                            width: '100%',
                            height: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'center',
                            padding: '24px',
                            textAlign: 'center',
                            background:
                              item.campus === 'Hyderabad'
                                ? 'linear-gradient(135deg, #13162f 0%, #211d70 60%, #b91c1c 100%)'
                                : 'linear-gradient(135deg, #0b1a30 0%, #211d70 100%)',
                            color: '#ffffff'
                          }}
                        >
                          <img
                            src="https://www.bits-pilani.ac.in/wp-content/uploads/bits-pillani-white-2.webp"
                            alt="BITS Pilani"
                            style={{ height: '38px', width: 'auto', marginBottom: '12px', opacity: 0.92 }}
                          />
                          <span
                            style={{
                              fontSize: '11px',
                              fontWeight: '700',
                              letterSpacing: '1.2px',
                              color: '#fcb900',
                              textTransform: 'uppercase'
                            }}
                          >
                            {item.badgeText || `${item.campus} • ${item.category}`}
                          </span>
                        </div>
                      )}
                      {item.featured && (
                        <span
                          style={{
                            position: 'absolute',
                            top: '12px',
                            left: '12px',
                            backgroundColor: '#ed1c24',
                            color: '#ffffff',
                            fontSize: '10px',
                            fontWeight: '800',
                            padding: '4px 10px',
                            borderRadius: '2px',
                            letterSpacing: '0.6px',
                            textTransform: 'uppercase'
                          }}
                        >
                          OFFICIAL EXAM CIRCULAR • HYDERABAD
                        </span>
                      )}
                    </div>

                    <div className="news-txt">
                      <span className="date-news">{item.date}</span>
                      <div className="faculty-tags">
                        <span className="blue-tag">
                          <span>{item.campus}</span>
                        </span>
                        <span className="yellow-tag">
                          <span>{item.department}</span>
                        </span>
                      </div>

                      <h5>{item.title}</h5>
                      <p>{item.excerpt}</p>

                      {item.scheduleTable && (
                        <div
                          style={{
                            marginTop: '12px',
                            padding: '10px 12px',
                            backgroundColor: '#fef2f2',
                            borderLeft: '3px solid #ed1c24',
                            fontSize: '12px',
                            color: '#7f1d1d',
                            fontWeight: '600'
                          }}
                        >
                          📅 Dates: 16, 19, 22 & 26 Dec 2026 (06:00 PM – 09:00 PM IST) • Mode: Offline &amp; Online (70M)
                        </div>
                      )}

                      <div
                        style={{
                          marginTop: '14px',
                          paddingTop: '10px',
                          borderTop: '1px solid #f3f4f6',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          fontSize: '12px',
                          fontWeight: '700',
                          color: '#ed1c24'
                        }}
                      >
                        <span>{item.circularNo || item.category}</span>
                        <span>Read Official Notice →</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* 5. Official Pagination Bar (.pagination-nav) */}
          <div className="pagination-nav">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
              <button
                key={pageNum}
                type="button"
                className={`page-numbers ${currentPage === pageNum ? 'current' : ''}`}
                onClick={() => {
                  setCurrentPage(pageNum);
                  window.scrollTo({ top: 320, behavior: 'smooth' });
                }}
              >
                {pageNum}
              </button>
            ))}
            {currentPage < totalPages && (
              <button
                type="button"
                className="page-numbers"
                onClick={() => {
                  setCurrentPage((p) => Math.min(totalPages, p + 1));
                  window.scrollTo({ top: 320, behavior: 'smooth' });
                }}
              >
                Next &gt;
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 6. Official "Keep Exploring" Colored Strip (.navfooter matching bits-pilani.ac.in/news/) */}
      <div className="navfooter">
        <div className="navfooter_link b_bl">
          <h1>Keep Exploring</h1>
        </div>
        <div className="navfooter_link b_sb">
          <Link to="/admissions">Admission</Link>
        </div>
        <div className="navfooter_link b_r">
          <Link to="/exam-portal">Exam Portal</Link>
        </div>
        <div className="navfooter_link b_y">
          <Link to="/question-papers">5-Yr Papers</Link>
        </div>
      </div>

      {/* 7. Official Circular / News Article Reader Modal */}
      {activeArticle && (
        <div
          onClick={() => setActiveArticle(null)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.72)',
            zIndex: 3000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: '#ffffff',
              maxWidth: '860px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              borderRadius: '6px',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35)',
              borderTop: '5px solid #211d70'
            }}
          >
            {/* Modal Top Header */}
            <div
              style={{
                padding: '20px 24px',
                borderBottom: '1px solid #e5e7eb',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '14px',
                position: 'sticky',
                top: 0,
                backgroundColor: '#ffffff',
                zIndex: 2
              }}
            >
              <div>
                <div className="faculty-tags" style={{ paddingBottom: '6px' }}>
                  <span className="blue-tag">
                    <span>{activeArticle.campus}</span>
                  </span>
                  <span className="yellow-tag">
                    <span>{activeArticle.department}</span>
                  </span>
                  {activeArticle.circularNo && (
                    <span
                      style={{
                        backgroundColor: '#f1f5f9',
                        color: '#334155',
                        padding: '4px 12px',
                        borderRadius: '100px',
                        fontSize: '10px',
                        fontWeight: '700'
                      }}
                    >
                      Ref: {activeArticle.circularNo}
                    </span>
                  )}
                </div>
                <span className="date-news" style={{ marginBottom: '4px' }}>
                  Published: {activeArticle.date}
                </span>
                <h2 style={{ fontSize: '20px', color: '#0e0e0e', fontWeight: '700', margin: 0, lineHeight: 1.35 }}>
                  {activeArticle.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                style={{
                  background: '#f1f5f9',
                  border: 'none',
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: '#334155',
                  flexShrink: 0
                }}
              >
                <FaTimes />
              </button>
            </div>

            {/* Modal Body */}
            <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {activeArticle.fullBody.map((para, pIdx) => (
                <p key={pIdx} style={{ fontSize: '14.5px', lineHeight: 1.75, color: '#334155', margin: 0 }}>
                  {para}
                </p>
              ))}

              {/* Programmes Covered List for Hyderabad M.Tech Circular */}
              {activeArticle.programmesCovered && (
                <div
                  style={{
                    backgroundColor: '#eff6ff',
                    border: '1px solid #bfdbfe',
                    borderRadius: '6px',
                    padding: '16px 20px'
                  }}
                >
                  <h4 style={{ fontSize: '14px', color: '#1e3a8a', fontWeight: '700', margin: '0 0 10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <FaUniversity /> M.Tech Programmes Covered (Offline &amp; Online Mode — Hyderabad Campus):
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '8px' }}>
                    {activeArticle.programmesCovered.map((prog, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#1e293b', fontWeight: '600' }}>
                        <FaCheckCircle style={{ color: '#16a34a', flexShrink: 0 }} />
                        <span>{prog}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Exact Date Schedule Table */}
              {activeArticle.scheduleTable && (
                <div style={{ overflowX: 'auto' }}>
                  <h4 style={{ fontSize: '14px', color: '#0f172a', fontWeight: '700', margin: '0 0 10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <FaCalendarAlt style={{ color: '#ed1c24' }} /> Confirmed Examination Dates (Same Dates Across Offline Hall &amp; Online Portal)
                  </h4>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                    <thead>
                      <tr style={{ backgroundColor: '#211d70', color: '#ffffff', textAlign: 'left' }}>
                        <th style={{ padding: '10px 12px' }}>Exam Date</th>
                        <th style={{ padding: '10px 12px' }}>Time Window (IST)</th>
                        <th style={{ padding: '10px 12px' }}>Subject / Paper</th>
                        <th style={{ padding: '10px 12px' }}>Max Marks</th>
                        <th style={{ padding: '10px 12px' }}>Conduct Mode / Hall</th>
                      </tr>
                    </thead>
                    <tbody>
                      {activeArticle.scheduleTable.map((row, rIdx) => (
                        <tr key={rIdx} style={{ borderBottom: '1px solid #e5e7eb', backgroundColor: rIdx % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                          <td style={{ padding: '10px 12px', fontWeight: '700', color: '#b91c1c' }}>{row.date}</td>
                          <td style={{ padding: '10px 12px', fontWeight: '600' }}><FaClock style={{ marginRight: '4px', color: '#0284c7' }} /> {row.time}</td>
                          <td style={{ padding: '10px 12px', fontWeight: '600', color: '#1e293b' }}>{row.paper}</td>
                          <td style={{ padding: '10px 12px', fontWeight: '700' }}>{row.marks}</td>
                          <td style={{ padding: '10px 12px', color: '#475569' }}>{row.venue}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Quick Portal Action Links */}
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', borderTop: '1px solid #e5e7eb', paddingTop: '16px' }}>
                <Link
                  to="/exam-portal"
                  style={{
                    backgroundColor: '#211d70',
                    color: '#ffffff',
                    padding: '9px 16px',
                    borderRadius: '4px',
                    fontWeight: '700',
                    fontSize: '13px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <FaLaptopCode /> Open 70M Online Exam Portal
                </Link>
                <Link
                  to="/question-papers"
                  style={{
                    backgroundColor: '#ed1c24',
                    color: '#ffffff',
                    padding: '9px 16px',
                    borderRadius: '4px',
                    fontWeight: '700',
                    fontSize: '13px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <FaFileAlt /> Last 5-Year Combined Question Papers
                </Link>
                <Link
                  to="/studentdashboard"
                  style={{
                    backgroundColor: '#f1f5f9',
                    color: '#1e293b',
                    padding: '9px 16px',
                    borderRadius: '4px',
                    fontWeight: '700',
                    fontSize: '13px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    border: '1px solid #cbd5e1'
                  }}
                >
                  <FaBookOpen /> Student Portal &amp; Handwritten Notes
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
