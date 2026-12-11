import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import FeedbackWidget from './components/FeedbackWidget';
import Home from './pages/Home';
import CampusDetail from './pages/CampusDetail';
import Admissions from './pages/Admissions';
import Academics from './pages/Academics';
import Research from './pages/Research';
import Login from './pages/Login';
import StudentDashboard from './pages/StudentDashboard';
import PublicTestResultsPortal from './pages/PublicTestResultsPortal';
import ExamFeePage from './pages/ExamFeePage';
import ExamPortal from './pages/ExamPortal';
import News from './pages/News';
import PyqPapersPage from './pages/PyqPapersPage';
import PortalSectionPage from './pages/PortalSectionPage';
import PageNotFound from './pages/PageNotFound';

function App() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const isExamFullscreenRoute =
    location.pathname.startsWith('/exam-portal') ||
    location.pathname.startsWith('/final-exam');

  return (
    <>
      {/* Global Header (Hidden inside Proctored Fullscreen Exam Portal) */}
      {!isExamFullscreenRoute && <Header />}

      {/* Main Content Router */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/campus/:id" element={<CampusDetail />} />
        <Route path="/admissions" element={<Admissions />} />
        <Route path="/academics" element={<Academics />} />
        <Route path="/research" element={<Research />} />
        <Route path="/studentlogin" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/student-login" element={<Login />} />
        <Route path="/portal" element={<Login />} />
        <Route path="/student" element={<Login />} />
        <Route path="/dashboard" element={<StudentDashboard />} />
        <Route path="/studentdashboard" element={<StudentDashboard />} />
        <Route path="/class-tests" element={<PublicTestResultsPortal />} />
        <Route path="/algebra-solutions" element={<PublicTestResultsPortal />} />
        <Route path="/results" element={<PublicTestResultsPortal />} />
        <Route path="/exam-fees" element={<ExamFeePage />} />
        <Route path="/fee-receipt" element={<ExamFeePage />} />
        <Route path="/exam-portal" element={<ExamPortal />} />
        <Route path="/final-exam" element={<ExamPortal />} />
        <Route path="/news" element={<News />} />
        <Route path="/question-papers" element={<PyqPapersPage />} />
        <Route path="/pyq-papers" element={<PyqPapersPage />} />
        <Route path="/about" element={<PortalSectionPage pageKey="/about" />} />
        <Route path="/wilp" element={<PortalSectionPage pageKey="/wilp" />} />
        <Route path="/placements" element={<PortalSectionPage pageKey="/placements" />} />
        <Route path="/practice-school" element={<PortalSectionPage pageKey="/practice-school" />} />
        <Route path="/careers" element={<PortalSectionPage pageKey="/careers" />} />
        <Route path="/internationalization" element={<PortalSectionPage pageKey="/internationalization" />} />
        <Route path="/contact" element={<PortalSectionPage pageKey="/contact" />} />
        <Route path="/contact-us" element={<PortalSectionPage pageKey="/contact" />} />
        <Route path="/alumni" element={<PortalSectionPage pageKey="/alumni" />} />
        <Route path="/faculty" element={<PortalSectionPage pageKey="/faculty" />} />
        <Route path="/departments" element={<PortalSectionPage pageKey="/departments" />} />
        <Route path="/events" element={<PortalSectionPage pageKey="/events" />} />
        <Route path="/bitsat" element={<PortalSectionPage pageKey="/bitsat" />} />
        <Route path="/library" element={<PortalSectionPage pageKey="/library" />} />
        <Route path="/student-arena" element={<PortalSectionPage pageKey="/student-arena" />} />
        <Route path="/mous" element={<PortalSectionPage pageKey="/research" />} />
        <Route path="/outreach" element={<PortalSectionPage pageKey="/about" />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>

      {/* Floating interactive feedback */}
      {!isExamFullscreenRoute && <FeedbackWidget />}

      {/* Global Footer */}
      {!isExamFullscreenRoute && <Footer />}
    </>
  );
}

export default App;
