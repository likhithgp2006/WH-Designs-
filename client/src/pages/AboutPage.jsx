import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Cpu, Zap, ArrowRight } from 'lucide-react';
import { TeamSection } from '../components/TeamSection';

export const AboutPage = () => {
  return (
    <div className="bg-black text-white min-h-screen pt-24 sm:pt-32 pb-16 sm:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-20">
          <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-[#E10600] inline-block mb-3">
            OUR HERITAGE & MISSION
          </span>
          <h1 className="text-3xl sm:text-6xl font-black uppercase tracking-tight text-white">
            ABOUT <span className="text-[#E10600] text-glow">WH DESIGNS</span>
          </h1>
          <div className="w-20 h-1 bg-[#E10600] mx-auto mt-4 mb-6 shadow-[0_0_12px_#E10600]"></div>
          <p className="text-neutral-300 text-base sm:text-lg leading-relaxed">
            "WORK HITS DIFFERENT" isn't just our tagline — it's the standard we hold for every line, curve, and diode we deliver to the road.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center mb-16 sm:mb-28">
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden border border-[#E10600]/40 shadow-[0_0_40px_rgba(225,6,0,0.3)] bg-neutral-950">
              <img
                src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1000&q=80"
                alt="WH Designs Workshop"
                className="w-full h-auto object-cover filter brightness-90 hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-xs uppercase tracking-widest text-[#E10600] font-black">
                  ESTABLISHED TO TRANSFORM
                </span>
                <h3 className="text-xl font-black uppercase text-white mt-1">
                  Automotive Studio Grade Precision
                </h3>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs uppercase tracking-widest font-extrabold text-[#E10600]">
              THE STORY
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase text-white leading-tight">
              FROM HUMBLE BLUEPRINTS TO HIGHWAY ICONS
            </h2>
            <p className="text-sm text-neutral-300 leading-relaxed">
              WH Designs was born from a fundamental frustration with repetitive, flat bus stickering. Buses are majestic, aerodynamic machines that cruise cross-country day and night. They deserve livery and lighting that project power, prestige, and futuristic elegance.
            </p>
            <p className="text-sm text-neutral-300 leading-relaxed">
              We combined high-performance 3D automotive CAD mapping with master vinyl printing techniques, laser-cut acrylic craftsmanship, and smart LED matrix integration. Today, we are proud to style coaches for premier sleeper fleets and private collectors across the nation.
            </p>

            <div className="pt-4 grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-neutral-950 border border-neutral-800">
                <span className="block text-2xl font-black text-[#E10600] font-heading">
                  100%
                </span>
                <span className="text-xs uppercase tracking-wider text-neutral-400 font-semibold">
                  Original Livery Art
                </span>
              </div>
              <div className="p-4 rounded-2xl bg-neutral-950 border border-neutral-800">
                <span className="block text-2xl font-black text-[#E10600] font-heading">
                  0%
                </span>
                <span className="text-xs uppercase tracking-wider text-neutral-400 font-semibold">
                  Generic Templates
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Pillars of Craftsmanship */}
        <div className="mb-16 sm:mb-28">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
            <span className="text-xs uppercase tracking-widest font-extrabold text-[#E10600]">
              ENGINEERING EXCELLENCE
            </span>
            <h2 className="text-2xl sm:text-3xl font-black uppercase text-white mt-2">
              HOW WE DELIVER PERFECTION
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <div className="p-6 sm:p-8 rounded-3xl bg-neutral-950 border border-neutral-800 hover:border-[#E10600] transition-colors">
              <div className="w-14 h-14 rounded-2xl bg-black border border-neutral-800 flex items-center justify-center text-[#E10600] mb-6">
                <Cpu className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold uppercase text-white mb-3">
                1. 3D Digital Simulation
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                We build exact digital chassis twins of your vehicle (Volvo, Scania, BharatBenz, Ashok Leyland, Tata, Mercedes-Benz) to ensure design continuity over seams, doors, and luggage hatches.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-neutral-950 border border-neutral-800 hover:border-[#E10600] transition-colors">
              <div className="w-14 h-14 rounded-2xl bg-black border border-neutral-800 flex items-center justify-center text-[#E10600] mb-6">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold uppercase text-white mb-3">
                2. Automotive Grade Materials
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Utilizing cast polymeric films, high-density optical acrylics, and UV-resistant laminates that endure high speeds, monsoons, and extreme weather for 2+ years.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-neutral-950 border border-neutral-800 hover:border-[#E10600] transition-colors">
              <div className="w-14 h-14 rounded-2xl bg-black border border-neutral-800 flex items-center justify-center text-[#E10600] mb-6">
                <Zap className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold uppercase text-white mb-3">
                3. Pure Night Dominance
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                High-luminance LED matrix technology and ultra-bright digital destination boards bring the bus alive at night, capturing eyes at every toll booth and terminal.
              </p>
            </div>
          </div>
        </div>

        {/* Meet Our Team Section */}
        <div className="mb-28">
          <TeamSection />
        </div>

        {/* CTA Banner */}
        <div className="p-10 sm:p-14 rounded-3xl bg-gradient-to-r from-neutral-950 via-black to-neutral-950 border border-[#E10600]/40 text-center relative overflow-hidden shadow-[0_0_40px_rgba(225,6,0,0.2)]">
          <h2 className="text-3xl sm:text-4xl font-black uppercase text-white mb-4">
            LET'S MAKE YOUR FLEET AN UNSTOPPABLE ICON
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto text-sm mb-8 leading-relaxed">
            Direct personal attention from our lead automotive visualizers. Contact us today to discuss your next project.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#E10600] text-white font-black text-xs uppercase tracking-widest shadow-[0_0_20px_rgba(225,6,0,0.5)] hover:bg-[#ff2620] hover:shadow-[0_0_35px_rgba(225,6,0,0.8)] transition-all"
          >
            <span>COMMISSION A DESIGN NOW</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
