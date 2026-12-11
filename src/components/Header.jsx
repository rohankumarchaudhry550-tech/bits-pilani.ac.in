import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaSearch, FaCaretDown } from 'react-icons/fa';
import DropdownMenu from './DropdownMenu';

export default function Header() {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState(null);
  const [searchVal, setSearchVal] = useState('');
  const [campusMenuOpen, setCampusMenuOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);

  const mainNavItems = [
    { label: 'HOME', path: '/' },
    { label: 'ACADEMICS', id: 'academics' },
    { label: 'ADMISSION', id: 'admission' },
    { label: 'RESEARCH & INNOVATION', id: 'research' },
    { label: 'DEPARTMENT', id: 'department' },
    { label: 'FACULTY', id: 'faculty' },
    { label: 'STUDENTS', id: 'students' },
    { label: 'ALUMNI', path: '/alumni' }
  ];

  return (
    <header className={exploreOpen ? 'menu_open09' : ''}>
      {/* 1. Top Bar (All Internal Same-Tab Routes) */}
      <div className="h-links_row">
        <div className="container">
          <div className="top_nav">
            <Link to="/about">ABOUT</Link>
            <Link to="/wilp">WILP</Link>
            <Link to="/placements">PLACEMENTS</Link>
            <Link to="/bitsat" className="top_nav_bitsat">BITSAT</Link>
            <Link to="/practice-school">PRACTICE SCHOOL</Link>
            <Link to="/careers">CAREER</Link>
            <Link to="/internationalization">INTERNATIONALIZATION</Link>
            <Link to="/contact-us" className="top_nav_contact">CONTACT</Link>
          </div>
        </div>
      </div>

      {/* 2. Middle Row: Brand Logo, Select Campus, Search, Explore */}
      <div className="logo-row">
        <div className="container logo_row_container">
          <div className="logo_info_box">
            <Link to="/">
              <img
                src="/bits-logo.webp"
                onError={(e) => {
                  e.currentTarget.src = 'https://www.bits-pilani.ac.in/wp-content/uploads/bits-pillani-2-1.webp';
                }}
                alt="BITS Pilani - Institute of Eminence Logo"
                className="bits_colored_logo"
              />
            </Link>
          </div>

          {/* Select Campus (Same-Tab Internal Campus Portals) */}
          <div
            className="campus_dropdown_middle"
            onMouseEnter={() => setCampusMenuOpen(true)}
            onMouseLeave={() => setCampusMenuOpen(false)}
          >
            <button className="select_campus_pill_btn" type="button">
              SELECT CAMPUS <FaCaretDown className="red_caret" />
            </button>
            {campusMenuOpen && (
              <ul className="campus_menu_dropdown" onClick={() => setCampusMenuOpen(false)}>
                <li><Link to="/">University Home</Link></li>
                <li><Link to="/campus/pilani">Pilani Campus</Link></li>
                <li><Link to="/campus/goa">K K Birla Goa Campus</Link></li>
                <li><Link to="/campus/hyderabad">Hyderabad Campus</Link></li>
                <li><Link to="/campus/dubai">Dubai Campus</Link></li>
                <li><Link to="/campus/mumbai">BITSoM, Mumbai Campus</Link></li>
              </ul>
            )}
          </div>

          {/* Search bar & Explore on the right */}
          <div className="header_right_wrapper">
            <div className="search_pill_container">
              <input
                type="text"
                placeholder="Search news, courses, campuses..."
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && searchVal.trim()) {
                    navigate(`/news?q=${encodeURIComponent(searchVal.trim())}`);
                  }
                }}
              />
              <FaSearch
                className="search_icon_btn"
                onClick={() => navigate(searchVal.trim() ? `/news?q=${encodeURIComponent(searchVal.trim())}` : '/news')}
              />
            </div>

            <div
              className={`explore_hamburger_btn menu_btn sidemenu_btn ${exploreOpen ? 'click' : ''}`}
              onClick={() => setExploreOpen(!exploreOpen)}
            >
              <div className="burger_lines menu_btn_click">
                <span className="burger_line blue"></span>
                <span className="burger_line red"></span>
                <span className="burger_line gold"></span>
              </div>
              <span className="explore_text">EXPLORE</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Main Navigation Row */}
      <nav className="secondreader_nav">
        <div className="container">
          <ul className="header_nav">
            {mainNavItems.map((item, idx) => (
              <li
                key={idx}
                className="header_nav_lk"
                onMouseEnter={() => item.id && setActiveMenu(item.id)}
                onMouseLeave={() => item.id && setActiveMenu(null)}
              >
                {item.path ? (
                  <Link className="nav_indg" to={item.path}>
                    {item.label}
                  </Link>
                ) : (
                  <span className="nav_indg">{item.label}</span>
                )}

                {item.id && activeMenu === item.id && (
                  <DropdownMenu menuId={item.id} onSelect={() => setActiveMenu(null)} />
                )}
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* 4. Orange Scholarship Announcement Bar (Same-Tab Internal Link) */}
      <div className="scholarship_announcement_bar">
        <div className="container">
          <Link
            to="/bitsat"
            style={{ color: '#ffffff', textDecoration: 'none', fontWeight: '700' }}
          >
            New Scholarships BITSAT 2027
          </Link>
        </div>
      </div>

      {/* 5. Slide-down Explore Drawer (All Same-Tab Internal Routes) */}
      <div className={`sidebar09 ${exploreOpen ? 'show' : ''}`}>
        <div className="sidebar09_row">
          <div className="container sidebar_container_flex">
            {/* Left Column half */}
            <div className="sidebar09_col_sm">
              <div className="sidebar_inner_columns">
                {/* Campus Column */}
                <div className="innav_col">
                  <div className="innav_hd">Campus</div>
                  <div className="innav_l"><Link to="/campus/pilani" onClick={() => setExploreOpen(false)}>Pilani</Link></div>
                  <div className="innav_l"><Link to="/campus/dubai" onClick={() => setExploreOpen(false)}>Dubai</Link></div>
                  <div className="innav_l"><Link to="/campus/goa" onClick={() => setExploreOpen(false)}>K K Birla Goa</Link></div>
                  <div className="innav_l"><Link to="/campus/hyderabad" onClick={() => setExploreOpen(false)}>Hyderabad</Link></div>
                  <div className="innav_l"><Link to="/campus/mumbai" onClick={() => setExploreOpen(false)}>BITSoM, Mumbai</Link></div>
                  <div className="innav_l"><Link to="/campus/mumbai" onClick={() => setExploreOpen(false)}>BITSLAW, Mumbai</Link></div>
                  <div className="innav_l"><Link to="/campus/mumbai" onClick={() => setExploreOpen(false)}>BITSDES, Mumbai</Link></div>
                </div>

                {/* Links For Column */}
                <div className="innav_col">
                  <div className="innav_hd">Links For</div>
                  <div className="innav_l"><Link to="/library" onClick={() => setExploreOpen(false)}>BITS Library</Link></div>
                  <div className="innav_l"><Link to="/admissions" onClick={() => setExploreOpen(false)}>Admissions</Link></div>
                  <div className="innav_l"><Link to="/faculty" onClick={() => setExploreOpen(false)}>Faculty</Link></div>
                  <div className="innav_l"><Link to="/practice-school" onClick={() => setExploreOpen(false)}>Practice School</Link></div>
                  <div className="innav_l"><Link to="/placements" onClick={() => setExploreOpen(false)}>Placements</Link></div>
                  <div className="innav_l"><Link to="/student-arena" onClick={() => setExploreOpen(false)}>Student Arena</Link></div>
                  <div className="innav_l"><Link to="/careers" onClick={() => setExploreOpen(false)}>Career</Link></div>
                  <div className="innav_l"><Link to="/news" onClick={() => setExploreOpen(false)}>News</Link></div>
                  <div className="innav_l"><Link to="/alumni" onClick={() => setExploreOpen(false)}>Alumni</Link></div>
                  <div className="innav_l"><Link to="/internationalization" onClick={() => setExploreOpen(false)}>Internationalization</Link></div>
                  <div className="innav_l"><Link to="/events" onClick={() => setExploreOpen(false)}>Events</Link></div>
                  <div className="innav_l"><Link to="/mous" onClick={() => setExploreOpen(false)}>MOUs</Link></div>
                  <div className="innav_l"><Link to="/studentlogin" onClick={() => setExploreOpen(false)}>Current Students</Link></div>
                  <div className="innav_l"><Link to="/about" onClick={() => setExploreOpen(false)}>Invest in Leaders</Link></div>
                  <div className="innav_l"><Link to="/outreach" onClick={() => setExploreOpen(false)}>Outreach</Link></div>
                  <div className="innav_l"><Link to="/campus/hyderabad" onClick={() => setExploreOpen(false)}>Picture Gallery</Link></div>
                </div>

                {/* Admission Column */}
                <div className="innav_col">
                  <div className="innav_hd">Admission</div>
                  <div className="innav_l"><Link to="/admissions" onClick={() => setExploreOpen(false)}>Integrated first degree</Link></div>
                  <div className="innav_l"><Link to="/admissions" onClick={() => setExploreOpen(false)}>Higher degree</Link></div>
                  <div className="innav_l"><Link to="/admissions" onClick={() => setExploreOpen(false)}>Doctoral programmes</Link></div>
                  <div className="innav_l"><Link to="/internationalization" onClick={() => setExploreOpen(false)}>International Admissions</Link></div>
                  <div className="innav_l"><Link to="/wilp" onClick={() => setExploreOpen(false)}>Online Admissions</Link></div>
                </div>
              </div>
            </div>

            {/* Right Column half */}
            <div className="sidebar09_col_sm">
              <div className="sidebar_inner_columns">
                {/* BITSAT Column */}
                <div className="innav_col">
                  <div className="innav_hd"><Link to="/bitsat" onClick={() => setExploreOpen(false)} style={{ color: 'inherit', textDecoration: 'none' }}>BITSAT</Link></div>
                  <div className="innav_l" style={{ marginTop: '10px' }}>
                    <Link
                      to="/bitsat"
                      onClick={() => setExploreOpen(false)}
                      style={{ background: '#e31e24', color: '#ffffff', padding: '6px 12px', borderRadius: '3px', fontWeight: 'bold', textDecoration: 'none', display: 'inline-block' }}
                    >
                      Apply Now →
                    </Link>
                  </div>
                </div>

                {/* Important Contacts Column */}
                <div className="innav_col">
                  <div className="innav_hd">IMPORTANT CONTACTS</div>
                  <div className="innav_l"><Link to="/contact-us" onClick={() => setExploreOpen(false)}>Pilani</Link></div>
                  <div className="innav_l"><Link to="/contact-us" onClick={() => setExploreOpen(false)}>Dubai</Link></div>
                  <div className="innav_l"><Link to="/contact-us" onClick={() => setExploreOpen(false)}>Goa</Link></div>
                  <div className="innav_l"><Link to="/contact-us" onClick={() => setExploreOpen(false)}>Hyderabad</Link></div>
                </div>

                {/* Research & Innovation Column */}
                <div className="innav_col">
                  <div className="innav_hd">RESEARCH &amp; INNOVATION</div>
                  <div className="innav_l"><Link to="/research" onClick={() => setExploreOpen(false)}>R&amp;I Home</Link></div>
                  <div className="innav_l"><Link to="/research" onClick={() => setExploreOpen(false)}>Grants</Link></div>
                  <div className="innav_l"><Link to="/research" onClick={() => setExploreOpen(false)}>Publications</Link></div>
                  <div className="innav_l"><Link to="/research" onClick={() => setExploreOpen(false)}>Patents</Link></div>
                  <div className="innav_l"><Link to="/research" onClick={() => setExploreOpen(false)}>Facilities</Link></div>
                  <div className="innav_l"><Link to="/research" onClick={() => setExploreOpen(false)}>CoE</Link></div>
                  <div className="innav_l"><Link to="/research" onClick={() => setExploreOpen(false)}>IIC</Link></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
