import React, { useEffect, useState, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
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

// Global Copyright & Anti-Screenshot Guard: Restricts screenshots, screen capture, printing, and media saving across the entire webpage
function AntiTheftGuard() {
  const [captureRestricted, setCaptureRestricted] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    const activateShield = (duration = 3000) => {
      setCaptureRestricted(true);
      navigator.clipboard?.writeText?.('').catch(() => {});
      if (timerRef.current) clearTimeout(timerRef.current);
      if (duration > 0) {
        timerRef.current = setTimeout(() => {
          setCaptureRestricted(false);
        }, duration);
      }
    };

    // 1. Prevent dragging images/videos off page
    const handleDragStart = (e) => {
      if (e.target && (e.target.nodeName === 'IMG' || e.target.nodeName === 'VIDEO')) {
        e.preventDefault();
      }
    };

    // 2. Block right-click save on media elements globally
    const handleContextMenu = (e) => {
      if (e.target && (e.target.nodeName === 'IMG' || e.target.nodeName === 'VIDEO' || e.target.nodeName === 'CANVAS')) {
        e.preventDefault();
        activateShield(2000);
      }
    };

    // 3. Intercept PrintScreen on keyup & clear clipboard
    const handleKeyUp = (e) => {
      if (e.key === 'PrintScreen' || e.code === 'PrintScreen') {
        e.preventDefault();
        activateShield(3500);
      }
    };

    // 4. Block screenshot, print, save, view-source, and devtools shortcuts
    const handleKeyDown = (e) => {
      const key = e.key ? e.key.toLowerCase() : '';
      const isScreenshotCombo =
        e.key === 'PrintScreen' ||
        e.code === 'PrintScreen' ||
        (e.metaKey && e.shiftKey && (key === 's' || key === '3' || key === '4' || key === '5')) ||
        (e.ctrlKey && e.shiftKey && key === 's');

      const isPrintOrSave =
        (e.ctrlKey && (key === 's' || key === 'u' || key === 'p')) ||
        (e.metaKey && (key === 's' || key === 'p'));

      const isDevTools =
        e.key === 'F12' ||
        (e.ctrlKey && e.shiftKey && (key === 'i' || key === 'j' || key === 'c'));

      if (isScreenshotCombo) {
        e.preventDefault();
        activateShield(3500);
      } else if (isPrintOrSave || isDevTools) {
        e.preventDefault();
        activateShield(2500);
      }
    };

    // 5. Blackout page when Snipping Tool or external screen capture steals window focus
    const handleWindowBlur = () => {
      setCaptureRestricted(true);
    };

    const handleWindowFocus = () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setCaptureRestricted(false);
      }, 300);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        setCaptureRestricted(true);
      } else {
        setCaptureRestricted(false);
      }
    };

    window.addEventListener('dragstart', handleDragStart);
    window.addEventListener('contextmenu', handleContextMenu);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('blur', handleWindowBlur);
    window.addEventListener('focus', handleWindowFocus);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      window.removeEventListener('dragstart', handleDragStart);
      window.removeEventListener('contextmenu', handleContextMenu);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('blur', handleWindowBlur);
      window.removeEventListener('focus', handleWindowFocus);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  if (!captureRestricted) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-black/98 backdrop-blur-2xl flex flex-col items-center justify-center p-6 text-center select-none">
      <div className="w-20 h-20 rounded-2xl bg-neutral-950 border border-[#E10600]/60 flex items-center justify-center text-[#E10600] mb-5 shadow-[0_0_40px_rgba(225,6,0,0.5)]">
        <ShieldAlert className="w-10 h-10 animate-pulse" />
      </div>
      <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-widest text-white mb-2">
        SCREENSHOT <span className="text-[#E10600]">RESTRICTED</span>
      </h2>
      <p className="text-xs sm:text-sm text-neutral-400 max-w-md leading-relaxed">
        Screen capture, printing, and media extraction are restricted on WH Designs to protect proprietary automotive artwork and team privacy.
      </p>
      <span className="mt-6 text-[10px] font-mono uppercase tracking-[0.3em] text-[#E10600]">
        WH DESIGNS • PROTECTED INTELLECTUAL PROPERTY
      </span>
    </div>
  );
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
