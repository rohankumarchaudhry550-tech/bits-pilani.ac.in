import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const SECTION_CONTENT = {
  '/about': {
    title: 'About BITS Pilani & Institutional Heritage',
    breadcrumb: 'Home / About',
    cards: [
      {
        heading: 'Institute of Eminence Overview',
        body: 'Birla Institute of Technology and Science (BITS), Pilani is one of India’s premier institutes of higher education and research, recognized by the Government of India as an Institute of Eminence across its campuses in Pilani, K K Birla Goa, Hyderabad, Dubai, and Mumbai centres.'
      },
      {
        heading: 'Academic Autonomy & Innovation Culture',
        body: 'BITS Pilani pioneered flexible dual-degree curricula, continuous transparent evaluation, Practice School industry immersion, and merit-cum-need scholarship programmes enabling talented students across disciplines.'
      }
    ],
    stats: [
      { label: 'Founded', value: '1964 (Deemed Univ.)' },
      { label: 'Campuses', value: 'Pilani, Goa, Hyd, Dubai' },
      { label: 'Alumni Network', value: '1,80,000+ Global' }
    ]
  },
  '/wilp': {
    title: 'Work Integrated Learning Programmes (WILP)',
    breadcrumb: 'Home / WILP',
    cards: [
      {
        heading: 'M.Tech & B.Tech for Working Professionals',
        body: 'BITS Pilani WILP delivers accredited postgraduate M.Tech and B.Tech programmes across Artificial Intelligence & Machine Learning, Data Science, Software Systems, Civil & Infrastructure, and Manufacturing Engineering in collaboration with leading industry partners.'
      },
      {
        heading: 'Live Weekend/Evening Instruction & Labs',
        body: 'Courses combine evening/weekend interactive lectures (6:00 PM – 9:00 PM IST), cloud virtual simulation labs, assignments, MST evaluations, and Comprehensive Examinations.'
      }
    ],
    stats: [
      { label: 'Corporate Partners', value: '350+ Enterprises' },
      { label: 'Active Professionals', value: '45,000+ Learners' },
      { label: 'Degree Parity', value: 'UGC Approved M.Tech/B.Tech' }
    ]
  },
  '/placements': {
    title: 'Placements & Career Development',
    breadcrumb: 'Home / Placements',
    cards: [
      {
        heading: 'Global Industry Recruitment',
        body: 'BITS Pilani conducts structured campus placement drives across Pilani, Goa, Hyderabad, and Dubai campuses, hosting top technology, semiconductor, core engineering, consulting, and quant finance recruiters.'
      },
      {
        heading: 'Practice School Conversion Pipeline',
        body: 'A substantial proportion of B.E., M.E., and M.Tech students receive Pre-Placement Offers (PPOs) through the mandatory 6-month Practice School (PS-II) industrial internship semester.'
      }
    ],
    stats: [
      { label: 'Recruiting Partners', value: '400+ Organizations' },
      { label: 'Placement Cell', value: 'Centralized PU Team' },
      { label: 'PS-II Conversion', value: 'High PPO Rate' }
    ]
  },
  '/practice-school': {
    title: 'Practice School (PS-I & PS-II)',
    breadcrumb: 'Home / Practice School',
    cards: [
      {
        heading: 'Bridging University Theory & Real Industry',
        body: 'The signature Practice School programme embeds students directly inside partner corporations, national R&D laboratories, and engineering design centres for supervised real-world project delivery.'
      },
      {
        heading: 'Structured Evaluation & Mentorship',
        body: 'Every Practice School station pairs faculty instructors with senior industry mentors to evaluate problem formulation, technical depth, and deployment impact.'
      }
    ],
    stats: [
      { label: 'PS Stations', value: '500+ Global Orgs' },
      { label: 'PS-I Duration', value: '8 Weeks (Summer)' },
      { label: 'PS-II Duration', value: '5.5 Months Full Sem' }
    ]
  },
  '/departments': {
    title: 'Academic Departments Across Campuses',
    breadcrumb: 'Home / Departments',
    cards: [
      {
        heading: 'Engineering & Technology Departments',
        body: 'Core engineering departments include Computer Science & Information Systems, Artificial Intelligence & Machine Learning, Civil Engineering, Mechanical Engineering, Electrical & Electronics Engineering, and Chemical Engineering across Pilani, Hyderabad, K K Birla Goa, and Dubai.'
      },
      {
        heading: 'Sciences, Pharmacy & Interdisciplinary Studies',
        body: 'Research and degree programmes span Mathematics, Physics, Chemistry, Biological Sciences, Pharmacy, Economics & Finance, and Humanities & Social Sciences.'
      }
    ],
    stats: [
      { label: 'Engineering Streams', value: 'CS, AI/ML, Mech, Civil, EEE' },
      { label: 'Science Departments', value: 'Math, Physics, Chem, Bio' },
      { label: 'Faculty Strength', value: '950+ Ph.D. Faculty' }
    ]
  },
  '/faculty': {
    title: 'Faculty Directory & Research Leadership',
    breadcrumb: 'Home / Faculty',
    cards: [
      {
        heading: 'Distinguished Faculty Across 4 Campuses',
        body: 'BITS Pilani faculty members lead funded research in Machine Learning, Optimization, Structural Dynamics, Thermal Systems, Semiconductor Physics, and Computational Biology while teaching First Degree, Higher Degree, and WILP cohorts.'
      },
      {
        heading: 'Visiting Scholars & Professors of Practice',
        body: 'Industry leaders and international visiting faculty collaborate continuously through the Professor of Practice framework and joint doctoral supervisions.'
      }
    ],
    stats: [
      { label: 'Pilani Campus', value: '350+ Faculty' },
      { label: 'Hyderabad Campus', value: '300+ Faculty' },
      { label: 'Goa & Dubai', value: '380+ Faculty' }
    ]
  },
  '/alumni': {
    title: 'BITS Alumni Affairs (BITSAA)',
    breadcrumb: 'Home / Alumni',
    cards: [
      {
        heading: '1,80,000+ Global Leaders & Entrepreneurs',
        body: 'BITS Pilani alumni lead major global technology enterprises, unicorn startups, deep-tech research labs, and academic institutions worldwide, actively mentoring current students and funding endowment fellowships.'
      },
      {
        heading: 'Global Alumni Chapters & Mentorship',
        body: 'Chapters operate across Bengaluru, Hyderabad, Mumbai, Delhi NCR, San Francisco Bay Area, New York, London, and Dubai.'
      }
    ],
    stats: [
      { label: 'Global Chapters', value: '45+ Chapters' },
      { label: 'Unicorn Founders', value: '15+ Founded by BITSians' },
      { label: 'Endowment Grants', value: 'Research & Scholarships' }
    ]
  },
  '/bitsat': {
    title: 'BITSAT & Scholarships Portal (2026–2027)',
    breadcrumb: 'Home / BITSAT & Scholarships',
    cards: [
      {
        heading: 'Merit & Merit-Cum-Need Scholarships (BITSAT 2027)',
        body: 'BITS Pilani awards substantial tuition scholarships ranging from 15% up to 100% based on BITSAT performance and semester CGPA standing, supporting high-achieving undergraduate and postgraduate scholars.'
      },
      {
        heading: 'Admissions Process & Zero-Reservation Merit Policy',
        body: 'All admissions across Pilani, Goa, and Hyderabad campuses strictly follow computer-based aptitude entrance merit (BITSAT for First Degree and BITS HD / GATE for Higher Degree).'
      }
    ],
    stats: [
      { label: 'Merit Waiver', value: 'Up to 100% Tuition' },
      { label: 'MCN Waiver', value: 'Up to 80% Tuition' },
      { label: 'Exam Mode', value: 'Computer-Based Online Test' }
    ]
  },
  '/contact': {
    title: 'Contact BITS Pilani Campuses',
    breadcrumb: 'Home / Contact Us',
    cards: [
      {
        heading: 'Campus Administration & Admissions Desks',
        body: 'Pilani Campus: Vidya Vihar, Pilani, Rajasthan 333031 (+91-1596-242205). Hyderabad Campus: Jawahar Nagar, Kapra Mandal, Medchal District, Telangana 500078 (+91-40-66303830).'
      },
      {
        heading: 'Goa & Dubai Campuses',
        body: 'K K Birla Goa Campus: NH-17B Bypass Road, Zuarinagar, Goa 403726 (+91-832-2580126). Dubai Campus: Dubai International Academic City, PO Box 345055, UAE (+971-4-2753700).'
      }
    ],
    stats: [
      { label: 'Hyderabad Phone', value: '+91-40-66303830' },
      { label: 'Pilani Phone', value: '+91-1596-242205' },
      { label: 'Student Portal', value: 'Helpdesk Active' }
    ]
  },
  '/events': {
    title: 'Events, Symposia & Conferences',
    breadcrumb: 'Home / Events',
    cards: [
      {
        heading: 'Academic Conferences & Technical Festivals',
        body: 'Annual flagship events include APOGEE (Pilani Technical Fest), ATMOS (Hyderabad Technical Fest), Quark (Goa), SPREE, and international workshops in AI, Mechanical Automation, and Sustainable Civil Infrastructure.'
      },
      {
        heading: 'December 2026 Academic Schedule',
        body: 'Ongoing highlights include the Harmonic Analysis & PDE School (Dec 10–28, 2026) and Hyderabad Smart Automation workshops.'
      }
    ],
    stats: [
      { label: 'Flagship Tech Fests', value: 'APOGEE • ATMOS • Quark' },
      { label: 'Workshops', value: 'Year-Round FDPs' },
      { label: 'Campuses', value: 'All 4 Active' }
    ]
  },
  '/library': {
    title: 'BITS Central Library & Digital Archives',
    breadcrumb: 'Home / BITS Library',
    cards: [
      {
        heading: '24×7 Print & Electronic Research Access',
        body: 'Provides seamless institutional access to IEEE Xplore, ACM Digital Library, SpringerLink, Elsevier ScienceDirect, Scopus, and textbook archives for on-campus and WILP students.'
      }
    ],
    stats: [
      { label: 'Print Volumes', value: '2,50,000+ Books' },
      { label: 'E-Journals', value: '12,000+ Subscriptions' },
      { label: 'Remote Access', value: 'VPN & Portal Ready' }
    ]
  },
  '/careers': {
    title: 'Careers & Faculty Openings @ BITS Pilani',
    breadcrumb: 'Home / Careers',
    cards: [
      {
        heading: 'Faculty & Academic Staff Recruitment',
        body: 'Inviting applications across Assistant, Associate, and Professor ranks as well as Professor of Practice appointments across all four campuses in Computer Science, AI & ML, Civil, Mechanical, Electrical, and Sciences.'
      }
    ],
    stats: [
      { label: 'Tracks', value: 'Tenure & Research Track' },
      { label: 'Seed Grant', value: 'Up to ₹25 Lakhs' },
      { label: 'Locations', value: 'Pilani • Goa • Hyd • Dubai' }
    ]
  },
  '/internationalization': {
    title: 'International Programmes & Collaborations (IPCD)',
    breadcrumb: 'Home / Internationalization',
    cards: [
      {
        heading: 'Global University Partnerships & Dual Degrees',
        body: 'The International Programmes and Collaboration Division (IPCD) facilitates 2+2 undergraduate pathways, funded visiting research internships (ViSRI), and joint Ph.D. supervision with universities across North America, Europe, and APAC.'
      }
    ],
    stats: [
      { label: 'Partner Universities', value: '120+ Global MoUs' },
      { label: 'Exchange Tracks', value: 'RMIT • Iowa State • UB' },
      { label: 'Internships', value: 'ViSRI Open' }
    ]
  },
  '/student-arena': {
    title: 'Student Arena, Clubs & Campus Life',
    breadcrumb: 'Home / Student Arena',
    cards: [
      {
        heading: 'Student Societies, Hostels & Sports',
        body: 'Students actively run robotics teams, competitive coding chapters, entrepreneurship cells (CEL), music & dramatics societies, NSS outreach units, and inter-BITS sports championships across residential campuses.'
      }
    ],
    stats: [
      { label: 'Student Clubs', value: '60+ Technical & Cultural' },
      { label: 'Campus Housing', value: '100% Residential' },
      { label: 'Student Portal', value: 'Connected Services' }
    ]
  }
};

export default function PortalSectionPage({ pageKey }) {
  const { pathname } = useLocation();
  const key = pageKey || (pathname.startsWith('/contact') ? '/contact' : pathname);
  const data = SECTION_CONTENT[key] || {
    title: 'BITS Pilani Institutional Information',
    breadcrumb: `Home / ${pathname.replace(/^\//, '').replace(/-/g, ' ')}`,
    cards: [
      {
        heading: 'Institutional Overview',
        body: 'Birla Institute of Technology and Science (BITS), Pilani — Institute of Eminence — operates integrated academic, research, and professional education programmes across Pilani, K K Birla Goa, Hyderabad, Dubai, and Mumbai centres.'
      }
    ],
    stats: [
      { label: 'Campuses', value: '5 Learning Locations' },
      { label: 'Recognition', value: 'Institute of Eminence' },
      { label: 'Student Portal', value: 'Active Session Ready' }
    ]
  };

  return (
    <div style={{ backgroundColor: '#ffffff' }}>
      <div className="subpage_header">
        <div className="container">
          <h1>{data.title}</h1>
          <div className="subpage_breadcrumbs">{data.breadcrumb}</div>
        </div>
      </div>

      <div className="subpage_content">
        <div className="container">
          <div className="subpage_grid">
            <div>
              {data.cards.map((c, idx) => (
                <div key={idx} className="card_program">
                  <h3>{c.heading}</h3>
                  <p>{c.body}</p>
                </div>
              ))}
            </div>

            <div className="campus_sidebar">
              <div className="campus_sidebar_widget">
                <h4>Key Highlights</h4>
                <div className="campus_sidebar_list" style={{ fontSize: '13.5px' }}>
                  {data.stats.map((st, idx) => (
                    <p key={idx}>
                      <strong>{st.label}:</strong> {st.value}
                    </p>
                  ))}
                </div>
              </div>

              <div className="campus_sidebar_widget">
                <h4>Quick Navigation</h4>
                <div className="campus_sidebar_list">
                  <Link to="/academics">Academic Programmes</Link>
                  <Link to="/admissions">Admissions Overview</Link>
                  <Link to="/research">Research &amp; Innovation</Link>
                  <Link to="/news">Latest Campus News</Link>
                  <Link to="/studentlogin">Student Login Portal</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
