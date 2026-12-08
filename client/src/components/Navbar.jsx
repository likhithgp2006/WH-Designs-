import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Shield, Phone, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  // Sliding indicator state for desktop navbar
  const navContainerRef = useRef(null);
  const [sliderStyle, setSliderStyle] = useState({ left: 0, width: 0, opacity: 0 });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Scroll-spy for homepage sections
      if (location.pathname === '/') {
        const nearBottom =
          window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 120;
        if (nearBottom && document.getElementById('contact')) {
          setActiveSection('contact');
          return;
        }

        const sectionIds = ['contact', 'team', 'why-us', 'services'];
        const triggerY = window.innerHeight * 0.42;
        let matched = 'home';

        for (const id of sectionIds) {
          const el = document.getElementById(id);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= triggerY && rect.bottom > 100) {
              matched = id;
              break;
            }
          }
        }
        setActiveSection(matched);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Services', path: '/#services' },
    { name: 'Why Us', path: '/#why-us' },
    { name: 'Team', path: '/#team' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  // Update sliding indicator position on route/hash change or window resize
  useEffect(() => {
    const updateSlider = () => {
      if (!navContainerRef.current) return;
      const activeEl = navContainerRef.current.querySelector('[data-active="true"]');
      if (activeEl) {
        const navRect = navContainerRef.current.getBoundingClientRect();
        const activeRect = activeEl.getBoundingClientRect();
        setSliderStyle({
          left: activeRect.left - navRect.left,
          width: activeRect.width,
          opacity: 1,
        });
      } else {
        setSliderStyle((prev) => ({ ...prev, opacity: 0 }));
      }
    };

    // Small delay to ensure layout computation
    const t = setTimeout(updateSlider, 50);
    window.addEventListener('resize', updateSlider);
    return () => {
      clearTimeout(t);
      window.removeEventListener('resize', updateSlider);
    };
  }, [location.pathname, location.hash, activeSection]);

  const handleNavClick = (e, path) => {
    setMobileMenuOpen(false);
    if (path.startsWith('/#')) {
      const hash = path.substring(1);
      if (location.pathname === '/') {
        e.preventDefault();
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          window.history.pushState(null, '', path);
        }
      }
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled
          ? 'bg-black/90 backdrop-blur-md border-b border-[#E10600]/30 py-3 shadow-[0_4px_20px_rgba(225,6,0,0.15)]'
          : 'bg-transparent py-5'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 sm:gap-3 group cursor-pointer shrink-0">
            <div className="relative flex items-center">
              <div className="absolute -inset-1 rounded-full bg-[#E10600]/25 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <img
                src="/assets/logo.png"
                alt="WH Designs Logo"
                className="h-9 sm:h-12 w-auto object-contain relative z-10 drop-shadow-[0_0_12px_rgba(225,6,0,0.5)] transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-sm sm:text-lg font-black text-white tracking-wider leading-none">
                WH <span className="text-[#E10600] text-glow">DESIGNS</span>
              </span>
              <span className="text-[8px] sm:text-[9px] tracking-[0.18em] sm:tracking-[0.25em] text-[#E10600] font-black uppercase mt-0.5">
                Automotive Studio
              </span>
            </div>
          </Link>

          {/* Desktop Navigation with Animated Sliding Bar Indicator */}
          <nav ref={navContainerRef} className="hidden md:flex items-center gap-7 relative py-1">
            {navLinks.map((link) => {
              let isActive = false;
              if (location.pathname === '/') {
                if (link.path === '/') isActive = activeSection === 'home';
                else if (link.path === '/#services') isActive = activeSection === 'services';
                else if (link.path === '/#why-us') isActive = activeSection === 'why-us';
                else if (link.path === '/#team') isActive = activeSection === 'team';
                else if (link.path === '/contact') isActive = activeSection === 'contact';
              } else {
                isActive = location.pathname === link.path;
              }

              return (
                <Link
                  key={link.name}
                  to={link.path}
                  data-active={isActive ? 'true' : 'false'}
                  onClick={(e) => handleNavClick(e, link.path)}
                  className={`text-sm uppercase tracking-wider font-semibold transition-all duration-200 py-1.5 cursor-pointer ${isActive
                      ? 'text-[#E10600] drop-shadow-[0_0_12px_rgba(225,6,0,0.95)]'
                      : 'text-neutral-300 hover:text-white'
                    }`}
                >
                  {link.name}
                </Link>
              );
            })}

            {/* Sliding Neon Underline Bar */}
            <span
              style={{
                left: `${sliderStyle.left}px`,
                width: `${sliderStyle.width}px`,
                opacity: sliderStyle.opacity,
              }}
              className="absolute bottom-0 h-[3px] bg-[#E10600] rounded-full shadow-[0_0_12px_#E10600,0_0_20px_rgba(225,6,0,0.8)] transition-all duration-300 ease-out pointer-events-none"
            />
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated ? (
              <Link
                to="/admin"
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#E10600] text-[#E10600] text-xs font-bold uppercase tracking-wider hover:bg-[#E10600] hover:text-white transition-all duration-300 shadow-[0_0_15px_rgba(225,6,0,0.3)] cursor-pointer"
              >
                <Shield className="w-3.5 h-3.5" />
                Admin Panel
              </Link>
            ) : (
              <Link
                to="/login"
                className="text-xs uppercase tracking-wider font-bold text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                Admin
              </Link>
            )}

            <Link
              to="/contact"
              className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E10600] text-white text-xs font-extrabold uppercase tracking-widest overflow-hidden transition-all duration-300 hover:bg-[#ff2620] shadow-[0_0_20px_rgba(225,6,0,0.5)] hover:shadow-[0_0_30px_rgba(225,6,0,0.8)] cursor-pointer"
            >
              <span>Get A Quote</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-3">
            <Link
              to="/contact"
              className="p-2 rounded-full bg-[#E10600] text-white shadow-[0_0_10px_#E10600] cursor-pointer"
              aria-label="Contact Studio"
            >
              <Phone className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-white hover:text-[#E10600] transition-colors focus:outline-none cursor-pointer"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pt-4 pb-6 px-4 rounded-3xl bg-neutral-950/95 border border-neutral-800 backdrop-blur-xl animate-fadeIn">
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => {
                let isActive = false;
                if (location.pathname === '/') {
                  if (link.path === '/') isActive = activeSection === 'home';
                  else if (link.path === '/#services') isActive = activeSection === 'services';
                  else if (link.path === '/#why-us') isActive = activeSection === 'why-us';
                  else if (link.path === '/#team') isActive = activeSection === 'team';
                  else if (link.path === '/contact') isActive = activeSection === 'contact';
                } else {
                  isActive = location.pathname === link.path;
                }

                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={(e) => handleNavClick(e, link.path)}
                    className={`px-4 py-2.5 rounded-xl text-sm font-bold uppercase tracking-wider transition-all ${isActive
                        ? 'bg-[#E10600] text-white shadow-[0_0_15px_rgba(225,6,0,0.4)]'
                        : 'text-neutral-300 hover:bg-neutral-900 hover:text-white'
                      }`}
                  >
                    {link.name}
                  </Link>
                );
              })}

              <div className="pt-4 mt-2 border-t border-neutral-800 flex flex-col gap-3">
                <Link
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-3 rounded-full bg-[#E10600] text-white text-xs font-black uppercase tracking-widest shadow-[0_0_15px_#E10600]"
                >
                  Get A Quote
                </Link>
                {isAuthenticated ? (
                  <Link
                    to="/admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full text-center py-2.5 rounded-full border border-neutral-700 text-neutral-300 text-xs font-bold uppercase tracking-wider"
                  >
                    Admin Dashboard
                  </Link>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full text-center py-2.5 rounded-full border border-neutral-800 text-neutral-400 text-xs font-bold uppercase tracking-wider"
                  >
                    Admin Login
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Full-width Neon Gradient Ambient Accent at Header Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#E10600]/40 to-transparent"></div>
    </header>
  );
};
