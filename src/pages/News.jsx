import React, { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FaArrowRight, FaTimes, FaRedo, FaThumbtack } from 'react-icons/fa';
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
        const itemExcerpt = item.excerpt.toLowerCase();
        if (!itemDept.includes(dLower) && !itemTitle.includes(dLower) && !itemExcerpt.includes(dLower)) {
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
      {/* 1. Official Top Hero Banner (.top-banner matching bits-pilani.ac.in/news/) */}
      <div className="top-banner">
        <div className="top_banner_bg">
          <img
            src="/news/news-banner.jpg"
            alt="BITS Pilani News"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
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
                aria-label="Campus"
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
                aria-label="All Departments"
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
                aria-label="Category"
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

      {/* 3. Results Count Bar & News Grid */}
      <div id="news-filters">
        <div className="container">
          <div className="filter-results-row">
            <div className="filter-results">
              RESULTS {startCount}–{endCount} OF {filteredItems.length}
              {textQuery ? ` • SEARCH: "${textQuery.toUpperCase()}"` : ''}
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
              <h3 style={{ color: '#211d70', marginBottom: '8px' }}>No matching news found</h3>
              <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '16px' }}>
                Try clearing your filters to view all BITS Pilani news updates.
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
                            background: 'linear-gradient(135deg, #13162f 0%, #211d70 100%)',
                            color: '#ffffff'
                          }}
                        >
                          <img
                            src="/bits-logo.webp"
                            alt="BITS Pilani"
                            style={{ height: '42px', width: 'auto', objectFit: 'contain', opacity: 0.95 }}
                          />
                        </div>
                      )}
                      {item.pinned && (
                        <span
                          title="Pinned Update"
                          style={{
                            position: 'absolute',
                            top: '10px',
                            right: '10px',
                            backgroundColor: '#ffffff',
                            color: '#ed1c24',
                            width: '28px',
                            height: '28px',
                            borderRadius: '50%',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.28)',
                            fontSize: '12px'
                          }}
                        >
                          <FaThumbtack style={{ transform: 'rotate(35deg)' }} />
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
          <Link to="/news">News</Link>
        </div>
        <div className="navfooter_link b_y">
          <a href="https://www.bits-pilani.ac.in/alumni/" target="_blank" rel="noopener noreferrer">
            Alumni
          </a>
        </div>
      </div>

      {/* 7. Clean News Article Reader Modal (Strictly News Only) */}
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
              maxWidth: '780px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              borderRadius: '4px',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35)',
              borderTop: '5px solid #211d70'
            }}
          >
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
                </div>
                <span className="date-news" style={{ marginBottom: '4px' }}>
                  {activeArticle.date}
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

            <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {activeArticle.image && !brokenImages[activeArticle.id] && (
                <img
                  src={activeArticle.image}
                  alt={activeArticle.title}
                  style={{ width: '100%', maxHeight: '300px', objectFit: 'cover', borderRadius: '4px' }}
                />
              )}

              {activeArticle.fullBody.map((para, pIdx) => (
                <p key={pIdx} style={{ fontSize: '15px', lineHeight: 1.8, color: '#334155', margin: 0 }}>
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
