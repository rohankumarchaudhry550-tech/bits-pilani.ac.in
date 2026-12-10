import React from 'react';
import { Link } from 'react-router-dom';

export default function NewsMarquee() {
  const newsItems = [
    { title: 'Hyderabad Campus Update: Both Offline & Online Exams for M.Tech (Civil, Mechanical, CS & AI/ML) Will Be Conducted Online — 16–26 Dec 2026 (06:00–09:00 PM IST)', date: '10 Dec, 2026', campus: 'Hyderabad Campus', path: '/news' },
    { title: 'Last 5-Year Combined & Important Question Papers (2021–2025) Published for All 4 Subjects (/question-papers)', date: '10 Dec, 2026', campus: 'All Campuses', path: '/question-papers' },
    { title: 'Class Test Results (Out of 30) & Complicated Algebra Solutions Declared — Rohan Rank #1 (29/30) • Open Access at /class-tests', date: '04 Dec, 2026', campus: 'Hyderabad Campus', path: '/class-tests' },
    { title: 'All Lecture Notes (Handwritten Mode) & HD Video Archives Updated through 04 December 2026 (95 Sessions)', date: '04 Dec, 2026', campus: 'WILP AI/ML', path: '/studentdashboard' },
    { title: 'Faculty Recruitment: Professor of Practice (POP)', date: '15 July, 2026', campus: 'Pilani', path: '/news' },
    { title: 'Convocation 2026, BITS Pilani details announced', date: '22 June, 2026', campus: 'Pilani', path: '/news' },
    { title: 'BITS Pilani ranked #1 in three categories by THE WEEK–Hansa Survey 2026', date: '18 May, 2026', campus: 'National', path: '/news' },
    { title: 'PhD Position Announcement (Dual Degree Program – India & USA)', date: '12 April, 2026', campus: 'University', path: '/news' }
  ];

  // Double the list to make seamless scrolling marquee
  const trackItems = [...newsItems, ...newsItems];

  return (
    <div className="marquee_container">
      <Link to="/news" className="marquee_title" style={{ textDecoration: 'none' }}>
        LATEST UPDATES
      </Link>
      <div className="marquee_track">
        {trackItems.map((item, idx) => (
          <Link key={idx} to={item.path || '/news'} className="marquee_item" style={{ textDecoration: 'none' }}>
            <h4>{item.title}</h4>
            <p>{item.date} | {item.campus}</p>
            <span style={{ color: 'var(--accent-gold)', fontWeight: 'bold', marginLeft: '20px' }}>•</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
