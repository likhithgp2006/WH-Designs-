import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FastForward } from 'lucide-react';

// Exactly 3 seconds display duration before transitioning to Home
const INTRO_DURATION = 3000;

export const IntroAnimation = () => {
  const navigate = useNavigate();
  const [visible, setVisible] = useState(true);
  const [animatingOut, setAnimatingOut] = useState(false);
  const [hasVideoError, setHasVideoError] = useState(false);

  const videoRef = useRef(null);
  const timerRef = useRef(null);
  const isClosingRef = useRef(false);

  // Smooth fade/slide out to reveal Home page
  const dismissIntro = () => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;

    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    // Re-enable document scrolling
    document.body.style.overflow = '';

    setAnimatingOut(true);
    setTimeout(() => {
      setVisible(false);
      // Ensure landing on home page
      navigate('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 400);
  };

  useEffect(() => {
    isClosingRef.current = false;
    setVisible(true);
    setAnimatingOut(false);

    // Disable page scrolling while intro is displaying
    document.body.style.overflow = 'hidden';

    // Start video animation immediately
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.muted = true;
      videoRef.current.play().catch(() => {});
    }

    // Fixed duration timer (safety fallback included)
    timerRef.current = setTimeout(() => {
      dismissIntro();
    }, INTRO_DURATION);

    // Handle pageshow event (browser back/forward cache restore)
    const handlePageShow = (e) => {
      if (e.persisted) {
        isClosingRef.current = false;
        setVisible(true);
        setAnimatingOut(false);
        document.body.style.overflow = 'hidden';
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => {
          dismissIntro();
        }, INTRO_DURATION);
        if (videoRef.current) {
          videoRef.current.currentTime = 0;
          videoRef.current.play().catch(() => {});
        }
      }
    };
    window.addEventListener('pageshow', handlePageShow);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      window.removeEventListener('pageshow', handlePageShow);
      document.body.style.overflow = '';
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-50 bg-black flex flex-col items-center justify-center transition-all duration-500 ease-in-out ${
        animatingOut
          ? 'opacity-0 scale-105 pointer-events-none'
          : 'opacity-100 scale-100'
      }`}
    >
      {/* Background Visual Video */}
      {!hasVideoError ? (
        <div className="absolute inset-0 overflow-hidden flex items-center justify-center pointer-events-none">
          <video
            ref={videoRef}
            src="/assets/intro.mp4"
            autoPlay
            loop
            muted
            playsInline
            onError={() => setHasVideoError(true)}
            className="w-full h-full object-cover filter brightness-90 contrast-125"
          />
          <div className="absolute inset-0 bg-radial-gradient opacity-60"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black"></div>
        </div>
      ) : (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img
            src="/assets/streak-animation.png"
            alt="Laser streaks"
            className="w-full h-full object-cover opacity-60 animate-pulse-slow scale-110"
          />
          <div className="absolute inset-0 bg-radial-gradient opacity-90"></div>
        </div>
      )}

      {/* Floating Center Overlay Branding */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-lg pointer-events-none">
        {/* Glow halo */}
        <div className="absolute -inset-10 bg-[#E10600]/25 rounded-full blur-[60px] animate-pulse"></div>

        {/* Logo */}
        <div className="relative mb-4 transform transition-transform duration-1000 animate-float">
          <img
            src="/assets/logo.png"
            alt="WH Designs"
            className="w-40 sm:w-52 h-auto object-contain drop-shadow-[0_0_35px_rgba(225,6,0,0.8)]"
            onError={(e) => {
              e.target.style.display = 'none';
              if (e.target.nextSibling) e.target.nextSibling.style.display = 'block';
            }}
          />
          <h1 className="hidden text-4xl sm:text-5xl font-black text-[#E10600] tracking-wider text-glow">
            WH DESIGNS
          </h1>
        </div>

        {/* Tagline Reveal */}
        <div className="overflow-hidden">
          <h2 className="text-lg sm:text-2xl font-black tracking-[0.3em] uppercase text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
            WORK HITS <span className="text-[#E10600] text-glow">DIFFERENT</span>
          </h2>
        </div>

        {/* Red Neon Laser Line */}
        <div className="w-48 sm:w-64 h-[2px] bg-gradient-to-r from-transparent via-[#E10600] to-transparent mt-4 shadow-[0_0_15px_#E10600] animate-pulse"></div>
      </div>

      {/* Skip Button */}
      <div className="absolute bottom-8 right-8 z-20 flex items-center">
        <button
          type="button"
          onClick={dismissIntro}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-neutral-800 bg-black/80 backdrop-blur-md text-xs font-bold uppercase tracking-wider text-neutral-300 hover:text-white hover:border-[#E10600] hover:bg-[#E10600]/20 transition-all duration-300 shadow-[0_0_15px_rgba(225,6,0,0.3)] cursor-pointer"
        >
          <span>Skip Intro</span>
          <FastForward className="w-3.5 h-3.5 text-[#E10600]" />
        </button>
      </div>
    </div>
  );
};
