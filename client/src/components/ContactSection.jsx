import React from 'react';
import { Phone, Mail, MessageSquare, Shield, Check, Sparkles } from 'lucide-react';

export const ContactSection = () => {
  return (
    <section id="contact" className="relative py-16 sm:py-24 lg:py-28 bg-black overflow-hidden">
      {/* Background Red Ambient Glow */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#E10600]/10 blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-20">
          <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-[#E10600] inline-block mb-3">
            GET IN TOUCH
          </span>
          <h2 className="text-2xl sm:text-5xl font-black uppercase text-white tracking-tight">
            COMMISSION YOUR <span className="text-[#E10600] text-glow">PROJECT</span>
          </h2>
          <div className="w-20 h-1 bg-[#E10600] mx-auto mt-4 mb-6 shadow-[0_0_12px_#E10600]"></div>
          <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
            Ready to give your bus or coach fleet the signature WH Designs aesthetic? Send us your requirements or reach out directly to Bisaj & Anoop.
          </p>
        </div>

        {/* 3 Animated Contact Details Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 sm:mb-16">
          {/* Card 1: Direct Contact Numbers (Ayush & Anoop) */}
          <div className="group p-6 sm:p-8 rounded-3xl bg-neutral-950 border border-neutral-800 hover:border-[#E10600] hover:shadow-[0_0_25px_rgba(225,6,0,0.3)] transition-all duration-300 flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-2xl bg-black border border-neutral-800 flex items-center justify-center text-[#E10600] mb-5 group-hover:scale-110 group-hover:bg-[#E10600] group-hover:text-white transition-all shadow-[0_0_15px_rgba(225,6,0,0.2)]">
              <Phone className="w-7 h-7" />
            </div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#E10600] mb-2">
              Call Direct
            </span>
            <div className="space-y-2 mb-2">
              <a
                href="tel:7975570965"
                className="block text-sm sm:text-base font-bold text-white hover:text-[#E10600] transition-colors"
              >
                +91 79755 70965 <span className="text-xs text-neutral-400 font-normal">(Ayush)</span>
              </a>
              <a
                href="tel:7975841156"
                className="block text-sm sm:text-base font-bold text-white hover:text-[#E10600] transition-colors"
              >
                +91 79758 41156 <span className="text-xs text-neutral-400 font-normal">(Anoop - Head Designer)</span>
              </a>
            </div>
            <p className="text-xs text-neutral-400">
              Mon - Sat, 9:00 AM - 9:00 PM IST
            </p>
          </div>

          {/* Card 2: Email */}
          <a
            href="mailto:witcherdesigne@gmail.com"
            className="group p-6 sm:p-8 rounded-3xl bg-neutral-950 border border-neutral-800 hover:border-[#E10600] hover:shadow-[0_0_25px_rgba(225,6,0,0.3)] transition-all duration-300 flex flex-col items-center text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-black border border-neutral-800 flex items-center justify-center text-[#E10600] mb-5 group-hover:scale-110 group-hover:bg-[#E10600] group-hover:text-white transition-all shadow-[0_0_15px_rgba(225,6,0,0.2)]">
              <Mail className="w-7 h-7" />
            </div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#E10600] mb-1">
              Email Studio
            </span>
            <h3 className="text-sm sm:text-lg font-bold text-white mb-2 group-hover:text-[#E10600] transition-colors break-all sm:break-normal">
              witcherdesigne@gmail.com
            </h3>
            <p className="text-xs text-neutral-400">
              Direct response for quotes & requirements
            </p>
          </a>

          {/* Card 3: WhatsApp Chat (Anoop) */}
          <a
            href="https://wa.me/917975841156?text=Hello%20Anoop,%20I%20am%20interested%20in%20WH%20Designs%20bus%20exterior%20designs"
            target="_blank"
            rel="noreferrer"
            className="group p-6 sm:p-8 rounded-3xl bg-neutral-950 border border-neutral-800 hover:border-[#E10600] hover:shadow-[0_0_25px_rgba(225,6,0,0.3)] transition-all duration-300 flex flex-col items-center text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-black border border-neutral-800 flex items-center justify-center text-[#E10600] mb-5 group-hover:scale-110 group-hover:bg-[#E10600] group-hover:text-white transition-all shadow-[0_0_15px_rgba(225,6,0,0.2)]">
              <MessageSquare className="w-7 h-7" />
            </div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#E10600] mb-1">
              WhatsApp Chat
            </span>
            <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#E10600] transition-colors">
              +91 79758 41156
            </h3>
            <p className="text-xs text-neutral-400">
              Chat directly with Anoop on WhatsApp
            </p>
          </a>
        </div>

        {/* Design Consultation Workflow & Signature Guarantee */}
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="rounded-3xl bg-neutral-950 border border-neutral-800 p-6 sm:p-10 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-[#E10600]/20 border border-[#E10600]/40 text-[#E10600]">
                Project Delivery Workflow
              </span>
              <Sparkles className="w-4 h-4 text-[#E10600]" />
            </div>

            <h3 className="text-xl sm:text-2xl font-black uppercase text-white mb-2">
              How We Execute Your Fleet
            </h3>
            <p className="text-xs text-neutral-400 leading-relaxed mb-8">
              Direct personal oversight from concept blueprinting to production-ready plotter file handoff.
            </p>

            {/* Step-by-step Execution Process */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-5 rounded-2xl bg-black border border-neutral-900">
                <div className="w-8 h-8 rounded-full bg-neutral-950 border border-neutral-800 text-[#E10600] font-black text-xs flex items-center justify-center mb-3">
                  1
                </div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-1.5">
                  Blueprint Chassis Mapping
                </h4>
                <p className="text-[11px] text-neutral-400 leading-normal">
                  We acquire exact measurements and digital CAD templates for your specific chassis.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-black border border-neutral-900">
                <div className="w-8 h-8 rounded-full bg-neutral-950 border border-neutral-800 text-[#E10600] font-black text-xs flex items-center justify-center mb-3">
                  2
                </div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-1.5">
                  Multi-Angle Visual Proofs
                </h4>
                <p className="text-[11px] text-neutral-400 leading-normal">
                  Front cowl, side profiles, rear hood, and roof transitions rendered for your approval.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-black border border-neutral-900">
                <div className="w-8 h-8 rounded-full bg-neutral-950 border border-neutral-800 text-[#E10600] font-black text-xs flex items-center justify-center mb-3">
                  3
                </div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-1.5">
                  Turnkey Vector Handoff
                </h4>
                <p className="text-[11px] text-neutral-400 leading-normal">
                  Ready-to-cut vector files formatted for vinyl plotters and wrap applicators.
                </p>
              </div>
            </div>

            <div className="pt-6 mt-8 border-t border-neutral-900 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-400">
              <span className="flex items-center gap-1.5 text-white font-semibold">
                <Check className="w-4 h-4 text-[#E10600]" />
                Direct Designer Communication
              </span>
              <span className="text-[#E10600] font-bold">100% Custom</span>
            </div>
          </div>

          {/* SLA / Quality Card */}
          <div className="p-6 rounded-3xl bg-gradient-to-r from-neutral-950 via-black to-neutral-950 border border-neutral-800 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#E10600]/10 border border-[#E10600]/30 flex items-center justify-center text-[#E10600] shrink-0 shadow-[0_0_15px_rgba(225,6,0,0.2)]">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h5 className="text-xs font-bold uppercase tracking-wider text-white">
                Signature Guarantee
              </h5>
              <p className="text-[11px] text-neutral-400 mt-0.5">
                Every livery layout is custom calibrated to vehicle bodylines with turn-key print-ready vector delivery.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
