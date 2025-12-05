import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';

import Navbar from './components/Navbar';
import { Footer } from './components/Footer';

// user pages
import HomePage from './pages/HomePage';
import { ContactPage } from './pages/ContactPage';
import AboutPage from './pages/AboutPage';

// auth pages
import SignUpPage from './pages/auth/SignUpPage';
import SignInPage from './pages/auth/SignInPage';
import DashboardPage from './pages/DashboardPage';

// static pages
import FellowshipPage from './pages/static/FellowshipPage';
import MasteryPage from './pages/static/MasteryPage';
import ExamCoursesPage from './pages/static/ExamCoursesPage';
import StudentCoursesPage from './pages/static/StudentCoursesPage';
import ShortCoursesPage from './pages/static/ShortCoursesPage';

// fellowship pages
import FixedOrthodonticsPage from './pages/static/fellowships/FixedOrthodonticsPage';


// mastery pages
import FixedOrthodonticsMasteryPage from './pages/static/mastery/FixedOrthodonticsMasteryPage';


// online course pages
import OnlineFixedOrthodonticsPage from './pages/static/online/OnlineFixedOrthodonticsPage';


import SmoothScroll from './components/SmoothScroll';
import ScrollToTop from './components/ScrollToTop';

import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminLoginPage from './pages/admin/AdminLoginPage';
import ProfilePage from './pages/ProfilePage';

const ConditionalFooter = () => {
  const location = useLocation();
  const isAuthPage = location.pathname === '/signin' || location.pathname === '/signup';
  const isAdminPage = location.pathname.startsWith('/admin');
  return (!isAuthPage && !isAdminPage) ? <Footer /> : null;
};

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <SmoothScroll />
      <ScrollToTop />
      <Navbar />
      <main className="grow">
        <Routes>
          {/* ... routes ... */}
          <Route path="/" element={<HomePage />} />

          {/* static */}
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/about" element={<AboutPage />} />

          {/* Auth Routes */}
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/signin" element={<SignInPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/profile" element={<ProfilePage />} />

          {/* Static Course Categories */}
          <Route path="/courses/fellowship" element={<FellowshipPage />} />
          <Route path="/courses/mastery" element={<MasteryPage />} />
          <Route path="/courses/exam" element={<ExamCoursesPage />} />
          <Route path="/courses/short-courses" element={<ShortCoursesPage />} />

          {/* Static Course Details */}
          <Route path="/courses/fellowship/fixed-orthodontics" element={<FixedOrthodonticsPage />} />


          <Route path="/courses/mastery/fixed-orthodontics" element={<FixedOrthodonticsMasteryPage />} />


          {/* online courses */}
          <Route path="/courses/online/fixed-orthodontics" element={<OnlineFixedOrthodonticsPage />} />
          <Route path="/courses/online/student-orthodontics" element={<StudentCoursesPage />} />


          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <ConditionalFooter />
    </div>
  );
}

export default App;
