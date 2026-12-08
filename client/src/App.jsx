import React, { useEffect, useState, useRef, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { IntroAnimation } from './components/IntroAnimation';
import { BackToTop } from './components/BackToTop';

import { HomePage } from './pages/HomePage';

// Lazy-load secondary routes so initial homepage loads instantaneously
const PortfolioPage = lazy(() => import('./pages/PortfolioPage').then((m) => ({ default: m.PortfolioPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const LoginPage = lazy(() => import('./pages/LoginPage').then((m) => ({ default: m.LoginPage })));
const ResetPasswordPage = lazy(() => import('./pages/ResetPasswordPage').then((m) => ({ default: m.ResetPasswordPage })));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard').then((m) => ({ default: m.AdminDashboard })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));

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

// Anti-Screenshot & Media Guard for all public pages & portfolio (disabled inside /admin & /login so file pickers work freely)
function PublicMediaCaptureGuard() {
  const { pathname } = useLocation();
  const isProtectedAdminRoute = pathname.startsWith('/admin') || pathname.startsWith('/login');
  const [captureBlocked, setCaptureBlocked] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (isProtectedAdminRoute) {
      setCaptureBlocked(false);
      return;
    }

    const triggerShield = (duration = 3200) => {
      setCaptureBlocked(true);
      navigator.clipboard?.writeText?.('').catch(() => {});
      if (timerRef.current) clearTimeout(timerRef.current);
      if (duration > 0) {
        timerRef.current = setTimeout(() => setCaptureBlocked(false), duration);
      }
    };

    const handleDragStart = (e) => {
      if (e.target && (e.target.nodeName === 'IMG' || e.target.nodeName === 'VIDEO')) {
        e.preventDefault();
      }
    };

    const handleContextMenu = (e) => {
      if (e.target && (e.target.nodeName === 'IMG' || e.target.nodeName === 'VIDEO' || e.target.nodeName === 'CANVAS')) {
        e.preventDefault();
        triggerShield(2200);
      }
    };

    const handleKeyUp = (e) => {
      if (e.key === 'PrintScreen' || e.code === 'PrintScreen') {
        e.preventDefault();
        triggerShield(3500);
      }
    };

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
        triggerShield(3500);
      } else if (isPrintOrSave || isDevTools) {
        e.preventDefault();
        triggerShield(2500);
      }
    };

    const handleWindowBlur = () => {
      setCaptureBlocked(true);
    };

    const handleWindowFocus = () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCaptureBlocked(false), 250);
    };

    const handleVisibilityChange = () => {
      setCaptureBlocked(Boolean(document.hidden));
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
  }, [isProtectedAdminRoute]);

  if (isProtectedAdminRoute || !captureBlocked) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-black/98 backdrop-blur-2xl flex flex-col items-center justify-center p-6 text-center select-none">
      <div className="w-20 h-20 rounded-2xl bg-neutral-950 border border-[#E10600]/60 flex items-center justify-center text-[#E10600] mb-5 shadow-[0_0_40px_rgba(225,6,0,0.5)]">
        <ShieldAlert className="w-10 h-10 animate-pulse" />
      </div>
      <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-widest text-white mb-2">
        SCREENSHOT <span className="text-[#E10600]">PROHIBITED</span>
      </h2>
      <p className="text-xs sm:text-sm text-neutral-400 max-w-md leading-relaxed">
        Screenshots, screen capture, printing, and image downloads are disabled to protect WH Designs portfolio artwork and team privacy.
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
          <PublicMediaCaptureGuard />
          {/* Full-screen Intro Animation */}
          <IntroAnimation />

          <div className="min-h-screen flex flex-col bg-black text-white selection:bg-[#E10600] selection:text-white">
            <Navbar />

            <main className="flex-1">
              <Suspense
                fallback={
                  <div className="min-h-screen bg-black flex items-center justify-center">
                    <div className="w-8 h-8 border-2 border-[#E10600] border-t-transparent rounded-full animate-spin"></div>
                  </div>
                }
              >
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
              </Suspense>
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
