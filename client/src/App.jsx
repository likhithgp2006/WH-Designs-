import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { IntroAnimation } from './components/IntroAnimation';
import { BackToTop } from './components/BackToTop';

import { HomePage } from './pages/HomePage';
import { PortfolioPage } from './pages/PortfolioPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { LoginPage } from './pages/LoginPage';
import { ResetPasswordPage } from './pages/ResetPasswordPage';
import { AdminDashboard } from './pages/AdminDashboard';
import { NotFoundPage } from './pages/NotFoundPage';

// Helper to scroll to top on route change or jump to hash with retry
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const scrollTarget = () => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          return true;
        }
        return false;
      };

      if (!scrollTarget()) {
        const timer = setTimeout(scrollTarget, 100);
        return () => clearTimeout(timer);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pathname, hash]);

  return null;
}

// Global Copyright & Anti-Theft Guard: Blocks image dragging, context menus, and screenshot shortcuts
function AntiTheftGuard() {
  useEffect(() => {
    // 1. Prevent dragging images off page
    const handleDragStart = (e) => {
      if (e.target && e.target.nodeName === 'IMG') {
        e.preventDefault();
      }
    };

    // 2. Clear clipboard if user presses PrintScreen
    const handleKeyUp = (e) => {
      if (e.key === 'PrintScreen') {
        navigator.clipboard?.writeText?.('').catch(() => {});
      }
    };

    // 3. Block keyboard shortcuts for save (Ctrl+S), screenshot tools, and view-source
    const handleKeyDown = (e) => {
      if (
        (e.ctrlKey && e.key === 's') ||
        (e.ctrlKey && e.key === 'u') ||
        (e.ctrlKey && e.shiftKey && e.key === 's')
      ) {
        e.preventDefault();
      }
    };

    window.addEventListener('dragstart', handleDragStart);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('dragstart', handleDragStart);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return null;
}

export function App() {
  return (
    <Router>
      <AuthProvider>
        <ToastProvider>
          <ScrollToTop />
          <AntiTheftGuard />
          {/* Full-screen Intro Animation */}
          <IntroAnimation />

          <div className="min-h-screen flex flex-col bg-black text-white selection:bg-[#E10600] selection:text-white">
            <Navbar />

            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/portfolio" element={<PortfolioPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/reset-password/:token" element={<ResetPasswordPage />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </main>

            <BackToTop />
            <Footer />
          </div>
        </ToastProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
