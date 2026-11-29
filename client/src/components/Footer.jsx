import React from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  Shield,
  Award,
  Zap,
  Clock,
  Instagram,
  MessageSquare,
} from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-neutral-900 text-neutral-400 relative overflow-hidden">
      {/* Background Decorative Ambient Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-[#E10600]/10 blur-[120px] pointer-events-none"></div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Col 1: Brand Info */}
          <div className="space-y-6">
            <Link to="/" className="inline-block group">
              <div className="flex items-center gap-3">
                <img
                  src="/assets/logo.png"
                  alt="WH Designs"
                  className="h-10 sm:h-12 w-auto object-contain filter drop-shadow-[0_0_10px_rgba(225,6,0,0.6)] group-hover:scale-105 transition-transform"
                />
                <div>
                  <span className="text-xl font-black tracking-wider text-white">
                    WH <span className="text-[#E10600] text-glow">DESIGNS</span>
                  </span>
                  <span className="block text-[9px] uppercase tracking-[0.25em] text-neutral-500 font-bold">
                    Automotive Styling
                  </span>
                </div>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
              India's premier exterior bus body design studio. Elevating interstate fleets, sleeper coaches, and luxury buses into highway icons with aerodynamic livery wraps and digital name boards.
            </p>

            {/* Tagline highlight */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-neutral-950 border border-neutral-800 text-[11px] font-bold uppercase tracking-wider text-white">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E10600] animate-pulse"></span>
              <span>WORK HITS <strong className="text-[#E10600]">DIFFERENT</strong></span>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.instagram.com/itz_anoop_ca"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-neutral-950 border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-white hover:border-[#E10600] hover:bg-[#E10600]/10 transition-all shadow-[0_0_10px_rgba(0,0,0,0.5)] cursor-pointer"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/917975841156"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-neutral-950 border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-white hover:border-[#E10600] hover:bg-[#E10600]/10 transition-all shadow-[0_0_10px_rgba(0,0,0,0.5)] cursor-pointer"
                aria-label="WhatsApp Anoop"
                title="WhatsApp Anoop"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Services */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6 uppercase tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 bg-[#E10600] rounded-full inline-block"></span>
              Core Disciplines
            </h4>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li>
                <Link
                  to="/portfolio?category=bus-exterior"
                  className="hover:text-[#E10600] transition-colors flex items-center justify-between group"
                >
                  <span>Bus Exterior Body Design</span>
                  <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-[#E10600]" />
                </Link>
              </li>
              <li>
                <Link
                  to="/portfolio?category=bus-exterior"
                  className="hover:text-[#E10600] transition-colors flex items-center justify-between group"
                >
                  <span>Exterior Body Graphic Design</span>
                  <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-[#E10600]" />
                </Link>
              </li>
              <li>
                <Link
                  to="/portfolio?category=digital-name-board"
                  className="hover:text-[#E10600] transition-colors flex items-center justify-between group"
                >
                  <span>Digital LED Name Boards</span>
                  <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-[#E10600]" />
                </Link>
              </li>
              <li>
                <Link
                  to="/portfolio"
                  className="hover:text-[#E10600] transition-colors flex items-center justify-between group"
                >
                  <span>Full Fleet Branding Packages</span>
                  <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-[#E10600]" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Navigation */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6 uppercase tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 bg-[#E10600] rounded-full inline-block"></span>
              Studio Links
            </h4>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li>
                <Link to="/" className="hover:text-[#E10600] transition-colors">
                  Home Overview
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="hover:text-[#E10600] transition-colors">
                  Design Portfolio
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#E10600] transition-colors">
                  About WH Designs
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#E10600] transition-colors">
                  Contact & Inquiries
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-[#E10600] transition-colors text-xs text-neutral-500">
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Studio Contact */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6 uppercase tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 bg-[#E10600] rounded-full inline-block"></span>
              Get In Touch
            </h4>
            <ul className="space-y-4 text-xs sm:text-sm text-neutral-400">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#E10600] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <a href="tel:8050734895" className="hover:text-white transition-colors block">
                    +91 80507 34895 <span className="text-xs text-neutral-500">(Bisaj Gowda)</span>
                  </a>
                  <a href="tel:7975570965" className="hover:text-white transition-colors block text-neutral-300 text-xs">
                    +91 79755 70965 <span className="text-neutral-500">(Ayush)</span>
                  </a>
                  <a href="tel:7975841156" className="hover:text-white transition-colors block text-neutral-300 text-xs">
                    +91 79758 41156 <span className="text-neutral-500">(Anoop - Head Designer)</span>
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#E10600] shrink-0 mt-0.5" />
                <a href="mailto:witcherdesigne@gmail.com" className="hover:text-white transition-colors">
                  witcherdesigne@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#E10600] shrink-0 mt-0.5" />
                <span>
                  WH Designs Studio, Bangalore, Karnataka, India
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-neutral-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>
            &copy; {currentYear} <span className="text-white font-bold">WH Designs</span>. All rights reserved. Exterior Bus Body & Digital Name Board Specialists.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-neutral-400">
              Tagline: <strong className="text-[#E10600]">WORK HITS DIFFERENT</strong>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
