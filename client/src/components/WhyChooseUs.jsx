import React from 'react';
import { Layers, ShieldCheck, Flame, Compass, Palette, MonitorCheck } from 'lucide-react';

const studioValues = [
  {
    icon: Compass,
    title: 'Custom Blueprint Mapping',
    desc: 'Each exterior livery is drawn directly over real coach chassis measurements (Scania, Volvo, BharatBenz, Ashok Leyland) to guarantee accurate curve and window alignment.',
    highlight: 'Accurate Calibration',
  },
  {
    icon: Palette,
    title: 'Creative Livery Artistry',
    desc: 'Unique graphic schemes, bold racing ribbons, and distinctive typography tailored specifically to your bus fleet so every coach stands out on the highway.',
    highlight: 'Bespoke Concepts',
  },
  {
    icon: MonitorCheck,
    title: 'Digital LED Destination Boards',
    desc: 'High-visibility LED matrix programming featuring custom animated typography, regional font support, and easy over-the-air route schedule updates.',
    highlight: 'Next-Gen Display',
  },
  {
    icon: ShieldCheck,
    title: 'Print-Ready Vector Files',
    desc: 'Turnkey, layer-separated production vector files calibrated for professional automotive vinyl plotters and wrap applicators with zero pixelation.',
    highlight: 'Turnkey Delivery',
  },
];

export const WhyChooseUs = () => {
  return (
    <section id="why-us" className="relative py-16 sm:py-24 lg:py-28 bg-neutral-950 border-y border-neutral-900 overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-72 bg-[#E10600]/5 blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-20">
          <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-[#E10600] inline-block mb-3">
            THE WH DESIGNS DIFFERENCE
          </span>
          <h2 className="text-2xl sm:text-5xl font-black uppercase text-white tracking-tight">
            WHY FLEETS CHOOSE <span className="text-[#E10600] text-glow">WH DESIGNS</span>
          </h2>
          <div className="w-20 h-1 bg-[#E10600] mx-auto mt-4 mb-6 shadow-[0_0_12px_#E10600]"></div>
          <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
            We don't do generic templates. We build distinctive automotive exterior graphics with digital vector precision, premium vinyl calibration, and dynamic LED displays.
          </p>
        </div>

        {/* Studio Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {studioValues.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className="group relative p-6 sm:p-8 rounded-3xl bg-black border border-neutral-800 hover:border-[#E10600] transition-all duration-300 hover:shadow-[0_0_30px_rgba(225,6,0,0.25)] flex flex-col justify-between"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-[#E10600] mb-6 group-hover:bg-[#E10600] group-hover:text-white transition-all shadow-[0_0_15px_rgba(225,6,0,0.2)]">
                    <Icon className="w-7 h-7" />
                  </div>

                  <span className="text-[10px] font-black uppercase tracking-widest text-[#E10600] mb-2 block">
                    {item.highlight}
                  </span>

                  <h3 className="text-lg font-black uppercase tracking-wide text-white group-hover:text-[#E10600] transition-colors mb-3">
                    {item.title}
                  </h3>

                  <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-neutral-900 flex items-center gap-1.5 text-[11px] font-bold text-neutral-500 uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E10600]"></span>
                  <span>Direct Team Collaboration</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
