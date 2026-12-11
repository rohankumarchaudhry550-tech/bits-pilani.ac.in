import React, { useState } from 'react';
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
    { label: 'ALUMNI', path: '/alumni', ext: 'https://www.bits-pilani.ac.in/alumni/' }
  ];

  return (
    <header className={exploreOpen ? 'menu_open09' : ''}>
      {/* 1. Top Bar */}
      <div className="h-links_row">
        <div className="container">
          <div className="top_nav">
            <a href="https://www.bits-pilani.ac.in/about/bits-foundation/">ABOUT</a>
            <a href="https://bits-pilani-wilp.ac.in/">WILP</a>
            <a href="https://www.bits-pilani.ac.in/placements/">PLACEMENTS</a>
            <a href="https://admissions.bits-pilani.ac.in/" className="top_nav_bitsat">BITSAT</a>
            <a href="https://www.bits-pilani.ac.in/practice-school/">PRACTICE SCHOOL</a>
            <a href="https://www.bits-pilani.ac.in/careers/">CAREER</a>
            <a href="https://www.bits-pilani.ac.in/ipcd-overview/">INTERNATIONALIZATION</a>
            <a href="https://www.bits-pilani.ac.in/contact-us/" className="top_nav_contact">CONTACT</a>
          </div>
        </div>
      </div>

      {/* 2. Middle Row: Brand Logo, Select Campus, Search, Explore */}
      <div className="logo-row">
        <div className="container logo_row_container">
          
          {/* Logo on the left with original BITS Campus Image Map */}
          <div className="logo_info_box">
            <img
              src="/bits-logo.webp"
              alt="BITS Pilani - Institute of Eminence Logo"
              className="bits_colored_logo"
              useMap="#bits-logo-image-map"
              style={{ width: '196px', height: '65px', cursor: 'pointer' }}
            />
            <map name="bits-logo-image-map">
              <area
                alt="Pilani"
                title="BITS Pilani, Pilani Campus"
                href="https://www.bits-pilani.ac.in/pilani/"
                coords="61,39,81,53"
                shape="rect"
              />
              <area
                alt="Dubai"
                title="BITS Pilani, Dubai Campus"
                href="https://www.bits-pilani.ac.in/dubai/"
                coords="84,39,104,53"
                shape="rect"
              />
              <area
                alt="Goa"
                title="BITS Pilani, K K Birla Goa Campus"
                href="https://www.bits-pilani.ac.in/goa/"
                coords="108,39,126,53"
                shape="rect"
              />
              <area
                alt="Hyderabad"
                title="BITS Pilani, Hyderabad Campus"
                href="https://www.bits-pilani.ac.in/hyderabad/"
                coords="129,39,165,53"
                shape="rect"
              />
              <area
                alt="Mumbai"
                title="BITS Pilani, Mumbai Campus"
                href="https://www.bits-pilani.ac.in/mumbai-campus/"
                coords="168,39,196,53"
                shape="rect"
              />
              <area
                alt="BITS Pilani Home"
                title="BITS Pilani University Home"
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/');
                }}
                coords="0,0,196,65"
                shape="rect"
              />
            </map>
          </div>

          {/* Select Campus (Middle Pill button) */}
          <div 
            className="campus_dropdown_middle"
            onMouseEnter={() => setCampusMenuOpen(true)}
            onMouseLeave={() => setCampusMenuOpen(false)}
          >
            <button className="select_campus_pill_btn">
              SELECT CAMPUS <FaCaretDown className="red_caret" />
            </button>
            {campusMenuOpen && (
              <ul className="campus_menu_dropdown">
                <li><Link to="/">University Home</Link></li>
                <li><a href="https://www.bits-pilani.ac.in/pilani/">Pilani Campus</a></li>
                <li><a href="https://www.bits-pilani.ac.in/goa/">K K Birla Goa Campus</a></li>
                <li><a href="https://www.bits-pilani.ac.in/hyderabad/">Hyderabad Campus</a></li>
                <li><a href="https://www.bits-pilani.ac.in/dubai/">Dubai Campus</a></li>
                <li><a href="https://www.bitsom.edu.in/">BITSoM, Mumbai Campus</a></li>
              </ul>
            )}
          </div>

          {/* Search bar & Explore on the right */}
          <div className="header_right_wrapper">
            {/* Search Pill Input */}
            <div className="search_pill_container">
              <input 
                type="text" 
                placeholder="Search news, PYQs, courses..." 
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

            {/* Hamburger Explore Menu (Toggles open/close state exactly like BITS) */}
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
                  item.ext ? (
                    <a className="nav_indg" href={item.ext}>
                      {item.label}
                    </a>
                  ) : (
                    <Link className="nav_indg" to={item.path}>
                      {item.label}
                    </Link>
                  )
                ) : (
                  <span className="nav_indg">
                    {item.label}
                  </span>
                )}

                {item.id && activeMenu === item.id && (
                  <DropdownMenu menuId={item.id} />
                )}
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* 4. Orange Scholarship Announcement Bar */}
      <div className="scholarship_announcement_bar">
        <div className="container">
          <a
            href="https://admissions.bits-pilani.ac.in/FD/scholarship.html?02122025"
            style={{ color: '#ffffff', textDecoration: 'none', fontWeight: '700' }}
          >
            New Scholarships BITSAT 2027
          </a>
        </div>
      </div>

      {/* 5. Slide-down Explore Drawer (sidebar09 - Covers page, opens below header) */}
      <div className={`sidebar09 ${exploreOpen ? 'show' : ''}`}>
        <div className="sidebar09_row">
          <div className="container sidebar_container_flex">
            
            {/* Left Column half */}
            <div className="sidebar09_col_sm">
              <div className="sidebar_inner_columns">
                
                {/* Campus Column */}
                <div className="innav_col">
                  <div className="innav_hd">Campus</div>
                  <div className="innav_l"><a href="https://www.bits-pilani.ac.in/pilani/">Pilani</a></div>
                  <div className="innav_l"><a href="https://www.bits-pilani.ac.in/dubai/">Dubai</a></div>
                  <div className="innav_l"><a href="https://www.bits-pilani.ac.in/goa/">K K Birla Goa</a></div>
                  <div className="innav_l"><a href="https://www.bits-pilani.ac.in/hyderabad/">Hyderabad</a></div>
                  <div className="innav_l"><a href="https://www.bitsom.edu.in/">BITSoM, Mumbai</a></div>
                  <div className="innav_l"><a href="https://www.bitslawschool.edu.in/">BITSLAW, Mumbai</a></div>
                  <div className="innav_l"><a href="https://www.bitsdesign.edu.in/">BITSDES, Mumbai</a></div>
                </div>

                {/* Links For Column */}
                <div className="innav_col">
                  <div className="innav_hd">Links For</div>
                  <div className="innav_l"><a href="https://www.bits-pilani.ac.in/bits-library/">BITS Library</a></div>
                  <div className="innav_l"><a href="https://www.bits-pilani.ac.in/admissions/">Admissions</a></div>
                  <div className="innav_l"><a href="https://www.bits-pilani.ac.in/faculty/">Faculty</a></div>
                  <div className="innav_l"><a href="https://www.bits-pilani.ac.in/practice-school/">Practice School</a></div>
                  <div className="innav_l"><a href="https://www.bits-pilani.ac.in/placements/">Placements</a></div>
                  <div className="innav_l"><a href="https://www.bits-pilani.ac.in/student-arena/">Student Arena</a></div>
                  <div className="innav_l"><a href="https://www.bits-pilani.ac.in/careers/">Career</a></div>
                  <div className="innav_l"><Link to="/news" onClick={() => setExploreOpen(false)}>News</Link></div>
                  <div className="innav_l"><a href="https://www.bits-pilani.ac.in/alumni/">Alumni</a></div>
                  <div className="innav_l"><a href="https://www.bits-pilani.ac.in/ipcd-overview/">Internationalization</a></div>
                  <div className="innav_l"><a href="https://www.bits-pilani.ac.in/events/">Events</a></div>
                  <div className="innav_l"><a href="https://www.bits-pilani.ac.in/mous/">MOUs</a></div>
                  <div className="innav_l"><a href="https://www.bits-pilani.ac.in/current-students/">Current Students</a></div>
                  <div className="innav_l"><a href="https://www.bits-pilani.ac.in/invest-in-leaders/">Invest in Leaders</a></div>
                  <div className="innav_l"><a href="https://www.bits-pilani.ac.in/outreach/">Outreach</a></div>
                  <div className="innav_l"><a href="https://www.bits-pilani.ac.in/picture-gallery/">Picture Gallery</a></div>
                </div>

                {/* Admission Column */}
                <div className="innav_col">
                  <div className="innav_hd">Admission</div>
                  <div className="innav_l"><a href="https://www.bits-pilani.ac.in/admissions/integrated-first-degree/">Integrated first degree</a></div>
                  <div className="innav_l"><a href="https://www.bits-pilani.ac.in/admissions/higher-degree-hd-program/">Higher degree</a></div>
                  <div className="innav_l"><a href="https://www.bits-pilani.ac.in/admissions/doctoral-program-phd/">Doctorol programmes</a></div>
                  <div className="innav_l"><a href="http://sites.bits-hyderabad.ac.in/internationalstuadm/">International Admissions</a></div>
                  <div className="innav_l"><a href="https://www.bits-pilani.ac.in/admissions/online-programme/bachelor-of-science-in-computer-science/">Online Admissions</a></div>
                </div>

              </div>
            </div>

            {/* Right Column half */}
            <div className="sidebar09_col_sm">
              <div className="sidebar_inner_columns">
                
                {/* BITSAT Column */}
                <div className="innav_col">
                  <div className="innav_hd"><a href="https://www.bits-pilani.ac.in/bitsat" style={{ color: 'inherit', textDecoration: 'none' }}>BITSAT</a></div>
                  <div className="innav_l" style={{ marginTop: '10px' }}>
                    <a href="https://www.bitsadmission.com/" style={{ background: '#e31e24', color: '#ffffff', padding: '6px 12px', borderRadius: '3px', fontWeight: 'bold', textDecoration: 'none', display: 'inline-block' }}>
                      Apply Now →
                    </a>
                  </div>
                </div>

                {/* Important Contacts Column */}
                <div className="innav_col">
                  <div className="innav_hd">IMPORTANT CONTACTS</div>
                  <div className="innav_l"><a href="https://www.bits-pilani.ac.in/contact-us-detail/?campus=pilani">Pilani</a></div>
                  <div className="innav_l"><a href="https://www.bits-pilani.ac.in/contact-us-detail/?campus=dubai">Dubai</a></div>
                  <div className="innav_l"><a href="https://www.bits-pilani.ac.in/contact-us-detail/?campus=goa">Goa</a></div>
                  <div className="innav_l"><a href="https://www.bits-pilani.ac.in/contact-us-detail/?campus=hyderabad">Hyderabad</a></div>
                </div>

                {/* Research & Innovation Column */}
                <div className="innav_col">
                  <div className="innav_hd">RESEARCH & INNOVATION</div>
                  <div className="innav_l"><a href="https://www.bits-pilani.ac.in/research/home/">R&I Home</a></div>
                  <div className="innav_l"><a href="https://www.bits-pilani.ac.in/research/grants/">Grants</a></div>
                  <div className="innav_l"><a href="https://www.bits-pilani.ac.in/research/research-publications/">Publications</a></div>
                  <div className="innav_l"><a href="https://www.bits-pilani.ac.in/research/patents/">Patents</a></div>
                  <div className="innav_l"><a href="https://www.bits-pilani.ac.in/research/facilities/">Facilities</a></div>
                  <div className="innav_l"><a href="https://www.bits-pilani.ac.in/research/coe/">CoE</a></div>
                  <div className="innav_l"><a href="https://www.bits-pilani.ac.in/research/iic/">IIC</a></div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </header>
  );
}
