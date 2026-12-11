import React from 'react';
import { Link } from 'react-router-dom';

export default function DropdownMenu({ menuId, onSelect }) {
  // 1. Sidebar-Tab Megamenus (Academics, Admission, Research) — Same-Tab Internal Routes
  const tabMenuData = {
    academics: {
      tabs: ['Integrated First Degree', 'Higher Degree', 'Doctoral Programmes', 'WILP', 'Dubai Campus'],
      content: [
        [
          { label: 'B.E. Computer Science', path: '/academics' },
          { label: 'B.E. Electrical & Electronics', path: '/academics' },
          { label: 'B.E. Mechanical Engineering', path: '/academics' },
          { label: 'B.E. Chemical Engineering', path: '/academics' },
          { label: 'B.E. Civil Engineering', path: '/academics' },
          { label: 'B.E. Biotechnology', path: '/academics' },
          { label: 'M.Sc. Biological Sciences', path: '/academics' },
          { label: 'M.Sc. Chemistry', path: '/academics' },
          { label: 'M.Sc. Mathematics', path: '/academics' },
          { label: 'M.Sc. Physics', path: '/academics' },
          { label: 'M.Sc. Economics', path: '/academics' },
          { label: 'B.Pharm. (Pharmacy)', path: '/academics' }
        ],
        [
          { label: 'M.E. Software Systems', path: '/academics' },
          { label: 'M.E. Microelectronics', path: '/academics' },
          { label: 'M.E. Embedded Systems', path: '/academics' },
          { label: 'M.E. Biotechnology', path: '/academics' },
          { label: 'M.E. Communication Engineering', path: '/academics' },
          { label: 'M.E. Design Engineering', path: '/academics' },
          { label: 'M.Pharm. (Pharmacy)', path: '/academics' },
          { label: 'MBA in Business Analytics', path: '/academics' },
          { label: 'Master in Public Health', path: '/academics' }
        ],
        [
          { label: 'PhD in Biological Sciences', path: '/research' },
          { label: 'PhD in Chemical Engineering', path: '/research' },
          { label: 'PhD in Chemistry', path: '/research' },
          { label: 'PhD in Civil Engineering', path: '/research' },
          { label: 'PhD in Computer Science', path: '/research' },
          { label: 'PhD in Electrical & Electronics', path: '/research' },
          { label: 'PhD in Humanities & Social Sciences', path: '/research' },
          { label: 'PhD in Mathematics', path: '/research' },
          { label: 'PhD in Management', path: '/research' }
        ],
        [
          { label: 'B.Tech for Working Professionals', path: '/wilp' },
          { label: 'M.Tech in Software Systems', path: '/wilp' },
          { label: 'M.Tech in Data Science', path: '/wilp' },
          { label: 'M.Tech in AI & ML', path: '/wilp' },
          { label: 'M.Tech in Manufacturing Systems', path: '/wilp' },
          { label: 'Post Graduate Diplomas', path: '/wilp' }
        ],
        [
          { label: 'Bachelor of Engineering (Dubai)', path: '/campus/dubai' },
          { label: 'Master of Engineering (Dubai)', path: '/campus/dubai' },
          { label: 'Master of Business Administration', path: '/campus/dubai' },
          { label: 'Doctor of Philosophy (Dubai)', path: '/campus/dubai' }
        ]
      ]
    },
    admission: {
      tabs: ['On Campus: India', 'Work Integrated Learning (WILP)', 'Dubai Campus', 'Mumbai Campus'],
      content: [
        [
          { label: 'BITSAT Admission Portal', path: '/bitsat' },
          { label: 'First Degree (B.E./M.Sc.) Admission', path: '/admissions' },
          { label: 'Higher Degree (M.E./M.Pharm.) Admission', path: '/admissions' },
          { label: 'Ph.D. Programme Admission', path: '/admissions' },
          { label: 'International Student Admissions', path: '/internationalization' },
          { label: 'MBA Business Analytics Admissions', path: '/admissions' }
        ],
        [
          { label: 'Admission Deadlines & Apply', path: '/wilp' },
          { label: 'Corporate Collaborations', path: '/wilp' },
          { label: 'Program Finder & Eligibility', path: '/wilp' }
        ],
        [
          { label: 'Bachelor of Engineering Admissions', path: '/campus/dubai' },
          { label: 'Master of Engineering Admissions', path: '/campus/dubai' },
          { label: 'MBA Admissions', path: '/campus/dubai' },
          { label: 'Doctoral Programme (Ph.D.) Admissions', path: '/campus/dubai' }
        ],
        [
          { label: 'BITS School of Management (BITSoM) MBA', path: '/campus/mumbai' },
          { label: 'BITS Law School (BITSLAW) BA/BBA LLB', path: '/campus/mumbai' },
          { label: 'BITS Design School (BITSDES) B.Des', path: '/campus/mumbai' }
        ]
      ]
    },
    research: {
      tabs: ['Research & Innovation Overview', 'Research Resources'],
      content: [
        [
          { label: 'Research Home & Impact', path: '/research' },
          { label: 'Sponsored Projects', path: '/research' },
          { label: 'Research Publications', path: '/research' },
          { label: 'Patents and IP Licensing', path: '/research' },
          { label: 'Centers of Excellence (CoE)', path: '/research' }
        ],
        [
          { label: 'Research Facilities', path: '/research' },
          { label: 'Institutional Ethics Committee', path: '/research' },
          { label: 'Technology Transfer Office (TTO)', path: '/research' },
          { label: 'Technology Business Incubator (TBI)', path: '/research' },
          { label: 'Outreach & Collaborations', path: '/outreach' },
          { label: 'Contacts & Office of Research', path: '/contact-us' }
        ]
      ]
    }
  };

  // 2. 4-Column Campus-Based Megamenus (Students, Department, Faculty)
  const campusMenuData = {
    students: [
      {
        campus: 'Pilani',
        links: [
          { label: 'Student Portal Login', path: '/studentlogin' },
          { label: 'Student Arena & Clubs', path: '/student-arena' },
          { label: 'BITS Library', path: '/library' }
        ]
      },
      {
        campus: 'Dubai',
        links: [
          { label: 'Student Facilities', path: '/campus/dubai' },
          { label: 'Photographic Views', path: '/campus/dubai' },
          { label: 'Events & Festivals', path: '/events' }
        ]
      },
      {
        campus: 'K K Birla Goa',
        links: [
          { label: 'Student Welfare', path: '/campus/goa' },
          { label: 'Campus Life', path: '/campus/goa' },
          { label: 'Events & Tech Fests', path: '/events' }
        ]
      },
      {
        campus: 'Hyderabad',
        links: [
          { label: 'Student Login / Dashboard', path: '/studentlogin' },
          { label: 'Events & Festivals', path: '/events' },
          { label: 'Campus News & Updates', path: '/news' }
        ]
      }
    ],
    department: [
      {
        campus: 'Pilani',
        links: [
          { label: 'Computer Science & IS', path: '/departments' },
          { label: 'Electrical & Electronics', path: '/departments' },
          { label: 'Mechanical Engineering', path: '/departments' }
        ]
      },
      {
        campus: 'Dubai',
        links: [
          { label: 'Computer Science (Dubai)', path: '/campus/dubai' },
          { label: 'Electrical Engineering (Dubai)', path: '/campus/dubai' },
          { label: 'Mechanical Engineering (Dubai)', path: '/campus/dubai' }
        ]
      },
      {
        campus: 'K K Birla Goa',
        links: [
          { label: 'Chemical Engineering (Goa)', path: '/departments' },
          { label: 'Chemistry (Goa)', path: '/departments' },
          { label: 'Physics (Goa)', path: '/departments' }
        ]
      },
      {
        campus: 'Hyderabad',
        links: [
          { label: 'Civil Engineering (Hyd)', path: '/departments' },
          { label: 'Mechanical Engineering (Hyd)', path: '/departments' },
          { label: 'CS & AI/ML (Hyd)', path: '/departments' }
        ]
      }
    ],
    faculty: [
      {
        campus: 'Pilani',
        links: [
          { label: 'Computer Science Faculty', path: '/faculty' },
          { label: 'Electrical Engineering Faculty', path: '/faculty' }
        ]
      },
      {
        campus: 'Dubai',
        links: [
          { label: 'Engineering Faculty (Dubai)', path: '/faculty' },
          { label: 'Management Studies (Dubai)', path: '/faculty' }
        ]
      },
      {
        campus: 'K K Birla Goa',
        links: [
          { label: 'Computer Science Faculty (Goa)', path: '/faculty' },
          { label: 'Economics Faculty (Goa)', path: '/faculty' }
        ]
      },
      {
        campus: 'Hyderabad',
        links: [
          { label: 'Computer Science Faculty (Hyd)', path: '/faculty' },
          { label: 'Engineering Faculty (Hyd)', path: '/faculty' }
        ]
      }
    ]
  };

  const [activeTab, setActiveTab] = React.useState(0);

  if (tabMenuData[menuId]) {
    const currentMenu = tabMenuData[menuId];
    return (
      <div className="submenu_panel">
        <ul className="submenu_tabs">
          {currentMenu.tabs.map((tab, idx) => (
            <li
              key={idx}
              className={activeTab === idx ? 'active' : ''}
              onMouseEnter={() => setActiveTab(idx)}
            >
              {tab}
            </li>
          ))}
        </ul>

        <div className="submenu_content">
          <div className="submenu_links_grid">
            {currentMenu.content[activeTab]?.map((link, idx) => (
              <Link key={idx} to={link.path} onClick={onSelect}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (campusMenuData[menuId]) {
    const columns = campusMenuData[menuId];
    return (
      <div className="submenu_panel campus_four_col_panel">
        {columns.map((col, idx) => (
          <div key={idx} className="campus_col">
            <div className={`campus_col_header_box ${col.campus === 'Hyderabad' ? 'active_red' : ''}`}>
              {col.campus}
            </div>

            <div className="campus_col_links_list">
              {col.links.map((link, lIdx) => (
                <Link
                  key={lIdx}
                  to={link.path}
                  onClick={onSelect}
                  className="campus_col_link_item"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return null;
}
