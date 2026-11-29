import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowRight, ShieldAlert } from 'lucide-react';

export const NotFoundPage = () => {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-4 pt-28 pb-20 relative overflow-hidden text-center">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 bg-radial-gradient opacity-90 pointer-events-none"></div>

      <div className="relative z-10 max-w-xl mx-auto p-8 sm:p-12 rounded-3xl bg-neutral-950 border border-[#E10600]/40 shadow-[0_0_40px_rgba(225,6,0,0.3)]">
        <div className="w-20 h-20 rounded-2xl bg-black border border-[#E10600]/40 text-[#E10600] flex items-center justify-center mx-auto mb-6 shadow-[0_0_25px_rgba(225,6,0,0.4)]">
          <Compass className="w-10 h-10 animate-spin-slow" />
        </div>

        <span className="text-xs font-black uppercase tracking-[0.3em] text-[#E10600] block mb-2">
          ERROR 404
        </span>

        <h1 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-white mb-4 text-glow">
          LOST ON THE <span className="text-[#E10600]">HIGHWAY</span>
        </h1>

        <p className="text-neutral-400 text-sm sm:text-base leading-relaxed mb-8 max-w-md mx-auto">
          The page or route you are searching for does not exist in the WH Designs workshop. Let's get you back on track.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#E10600] text-white font-extrabold text-xs uppercase tracking-widest hover:bg-[#ff2620] shadow-[0_0_20px_rgba(225,6,0,0.5)] transition-all cursor-pointer"
          >
            <span>RETURN HOME</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            to="/portfolio"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full border border-neutral-800 bg-neutral-900 text-neutral-300 font-bold text-xs uppercase tracking-widest hover:border-[#E10600] hover:text-white transition-all cursor-pointer"
          >
            <span>EXPLORE DESIGNS</span>
          </Link>
        </div>

        <div className="mt-8 pt-6 border-t border-neutral-900 text-[11px] text-neutral-500 uppercase tracking-widest font-black">
          WH DESIGNS • WORK HITS DIFFERENT
        </div>
      </div>
    </div>
  );
};
