import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Eye, Sparkles, Zap } from 'lucide-react';

export const HeroSection = () => {
  const canvasRef = useRef(null);

  // High performance particle canvas for floating red energy particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Lightweight particle pool (no expensive shadowBlur per frame)
    const particleCount = 24;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 2 + 0.8,
      speedX: (Math.random() - 0.5) * 0.4,
      speedY: -Math.random() * 0.8 - 0.2,
      opacity: Math.random() * 0.65 + 0.25,
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;

        if (p.y < 0) {
          p.y = canvas.height;
          p.x = Math.random() * canvas.width;
        }
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(225, 6, 0, ${p.opacity})`;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section className="relative min-h-[calc(100vh-1rem)] sm:min-h-screen flex items-center justify-center overflow-hidden bg-black pt-24 pb-14 sm:pt-28 sm:pb-20">
      {/* 
        BACKGROUND IMAGE / PARALLAX ASSET:
        Replace background at: /client/public/assets/background.png
        Shown faded behind the hero with slow floating animation
      */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          src="/assets/background.png"
          alt="Automotive Ambient Background"
          className="w-full h-full object-cover opacity-35 filter brightness-75 scale-105 animate-float transition-all duration-1000"
          onError={(e) => {
            e.target.style.display = 'none';
          }}
        />
        {/* Dark Vignette Overlay */}
        <div className="absolute inset-0 bg-radial-gradient"></div>
        <div className="absolute inset-0 bg-automotive-grid opacity-30"></div>
      </div>

      {/* Floating Red Energy Particle Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-1 pointer-events-none opacity-70"
      />

      {/* Hero Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
        {/* Studio Badge */}
        <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-[#E10600]/40 bg-black/60 backdrop-blur-md mb-6 sm:mb-8 shadow-[0_0_20px_rgba(225,6,0,0.25)] max-w-full">
          <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E10600] shrink-0" />
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.25em] font-extrabold text-neutral-200 text-center">
            ELITE BUS EXTERIOR BODY DESIGN STUDIO
          </span>
        </div>

        {/* Main Red Glowing Headline */}
        <h1 className="text-[1.75rem] leading-[1.12] sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tight uppercase sm:leading-[1.08] text-[#E10600] text-glow max-w-5xl break-words">
          CRAFTING HIGH-IMPACT AUTOMOTIVE DESIGN
        </h1>

        {/* Tagline Prominent Display */}
        <div className="mt-4 sm:mt-6 mb-5 sm:mb-6 inline-block max-w-full">
          <span className="text-base sm:text-2xl md:text-4xl font-black uppercase tracking-[0.12em] sm:tracking-[0.2em] text-white border-b-2 border-[#E10600] pb-1.5 sm:pb-2 drop-shadow-[0_4px_15px_rgba(0,0,0,0.9)]">
            "WORK HITS DIFFERENT"
          </span>
        </div>

        {/* Subtitle / Description */}
        <p className="max-w-2xl text-sm sm:text-lg md:text-xl text-neutral-300 font-normal leading-relaxed mb-8 sm:mb-10 px-1 sm:px-0">
          Transforming luxury sleeper coaches, interstate fleets, and transit lines with bespoke exterior body designs, custom fleet liveries, and ultra-bright digital LED displays.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-5 w-full sm:w-auto">
          <Link
            to="/portfolio"
            className="w-full sm:w-auto group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#E10600] text-white font-extrabold text-sm uppercase tracking-widest shadow-[0_0_25px_rgba(225,6,0,0.6)] hover:shadow-[0_0_40px_rgba(225,6,0,0.9)] hover:bg-[#ff2620] transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
          >
            <Eye className="w-5 h-5" />
            <span>View Designs</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
          </Link>

          <a
            href="#contact"
            onClick={(e) => {
              const el = document.getElementById('contact');
              if (el) {
                e.preventDefault();
                el.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="w-full sm:w-auto group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full border border-neutral-700 bg-black/60 backdrop-blur-md text-white font-bold text-sm uppercase tracking-widest hover:border-[#E10600] hover:text-[#E10600] hover:shadow-[0_0_20px_rgba(225,6,0,0.3)] transition-all duration-300 cursor-pointer"
          >
            <span>Commission A Project</span>
            <Sparkles className="w-4 h-4 text-[#E10600]" />
          </a>
        </div>

        {/* Feature Badges / Trust points */}
        <div className="mt-12 sm:mt-20 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 w-full max-w-4xl text-left">
          <div className="p-4 rounded-2xl bg-neutral-950/70 border border-neutral-900 backdrop-blur-sm hover:border-[#E10600]/40 transition-colors">
            <span className="block text-xl sm:text-2xl font-black text-[#E10600] text-glow-subtle font-heading">
              1:1 Scale
            </span>
            <span className="text-xs uppercase tracking-wider text-neutral-400 font-medium">
              Precision Blueprint Mapping
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-neutral-950/70 border border-neutral-900 backdrop-blur-sm hover:border-[#E10600]/40 transition-colors">
            <span className="block text-xl sm:text-2xl font-black text-[#E10600] text-glow-subtle font-heading">
              2+ Yrs
            </span>
            <span className="text-xs uppercase tracking-wider text-neutral-400 font-medium">
              Automotive Grade Vinyl
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-neutral-950/70 border border-neutral-900 backdrop-blur-sm hover:border-[#E10600]/40 transition-colors">
            <span className="block text-xl sm:text-2xl font-black text-[#E10600] text-glow-subtle font-heading">
              LED Matrix
            </span>
            <span className="text-xs uppercase tracking-wider text-neutral-400 font-medium">
              Daylight-Visible Displays
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-neutral-950/70 border border-neutral-900 backdrop-blur-sm hover:border-[#E10600]/40 transition-colors">
            <span className="block text-xl sm:text-2xl font-black text-[#E10600] text-glow-subtle font-heading">
              Turnkey
            </span>
            <span className="text-xs uppercase tracking-wider text-neutral-400 font-medium">
              Print-Ready Vector Files
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black to-transparent pointer-events-none"></div>
    </section>
  );
};
