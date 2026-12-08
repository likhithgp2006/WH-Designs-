import React from 'react';
import { Link } from 'react-router-dom';
import { Truck, Sparkles, Monitor, ArrowRight, CheckCircle2 } from 'lucide-react';

const services = [
  {
    id: 'bus-exterior',
    title: 'Bus Exterior Body Design',
    tagline: 'Exterior Livery & Fleet Identity',
    icon: Truck,
    description:
      'Turn highway coaches into moving masterpieces. We sculpt full vehicle wraps, aggressive racing lines, and color schemes calibrated to the bus bodywork before a single roll of vinyl touches the metal.',
    features: [
      'Precision CAD vehicle mapping',
      'Multi-angle realistic 4K visual proofs',
      'Reflective and metallic vinyl layouts',
      'Turnkey print-ready vector delivery',
    ],
    badge: 'Flagship Service',
  },
  {
    id: 'exterior-graphic',
    title: 'Exterior Body Graphic Design',
    tagline: 'Bespoke Livery & Branding Aesthetics',
    icon: Sparkles,
    description:
      'Elevate your fleet’s highway presence. Specialized in creative bus body graphic design, custom vehicle wraps, high-contrast typography, and eye-catching branding layouts that give buses an unmistakable identity.',
    features: [
      'Aerodynamic speedlines & side panel wraps',
      'Custom typography & fleet serial numbering',
      'Weather-proof UV-resistant automotive vinyl',
      'Contour-aligned front cowl & rear bonnet graphics',
    ],
    badge: 'Craftsmanship',
  },
  {
    id: 'digital-name-board',
    title: 'Digital Name Board Designs',
    tagline: 'High-Luminance LED & Matrix Displays',
    icon: Monitor,
    description:
      'Dominate the night and glare. High-density, sunlight-readable LED destination boards engineered with custom animated typography, regional font support, and dynamic route programming.',
    features: [
      '6,500+ Nits daylight visibility',
      'Animated scrolling & transition effects',
      'Multi-language typography rendering',
      'Weather-sealed IP67 automotive casing',
    ],
    badge: 'Next-Gen Tech',
  },
];

export const ServicesSection = () => {
  return (
    <section id="services" className="relative py-16 sm:py-24 lg:py-28 bg-black overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#E10600]/10 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#E10600]/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-20">
          <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-[#E10600] inline-block mb-3">
            WHAT WE CREATE
          </span>
          <h2 className="text-2xl sm:text-5xl font-black uppercase text-white tracking-tight">
            SIGNATURE <span className="text-[#E10600] text-glow">SERVICES</span>
          </h2>
          <div className="w-20 h-1 bg-[#E10600] mx-auto mt-4 mb-6 shadow-[0_0_12px_#E10600]"></div>
          <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
            Every millimeter designed with an obsession for speed, aerodynamics, and unmatched road presence. Explore our core exterior design disciplines.
          </p>
        </div>

        {/* 3 Animated Service Cards with Tilt and Red Hover Glow */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="group relative rounded-3xl bg-neutral-950/80 border border-neutral-800 p-6 sm:p-10 transition-all duration-500 hover:border-[#E10600] hover:shadow-[0_0_35px_rgba(225,6,0,0.35)] hover:-translate-y-2 flex flex-col justify-between"
              >
                {/* Glow Background Gradient on Hover */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-[#E10600]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

                <div>
                  {/* Top Header */}
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-16 h-16 rounded-2xl bg-black border border-neutral-800 flex items-center justify-center text-[#E10600] shadow-[0_0_15px_rgba(225,6,0,0.2)] group-hover:border-[#E10600] group-hover:bg-[#E10600]/10 group-hover:scale-110 transition-all duration-300">
                      <Icon className="w-8 h-8" />
                    </div>
                    <span className="px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-extrabold bg-[#E10600]/20 text-[#E10600] border border-[#E10600]/30">
                      {service.badge}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-2xl font-black text-white group-hover:text-[#E10600] transition-colors mb-2 uppercase tracking-wide">
                    {service.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#E10600] uppercase tracking-widest mb-5">
                    {service.tagline}
                  </p>

                  {/* Description */}
                  <p className="text-sm text-neutral-300 leading-relaxed mb-8">
                    {service.description}
                  </p>

                  {/* Feature Checklist */}
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs text-neutral-300">
                        <CheckCircle2 className="w-4 h-4 text-[#E10600] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Action */}
                <div className="pt-6 border-t border-neutral-900">
                  <Link
                    to={`/portfolio?category=${service.id === 'digital-name-board' ? 'digital-name-board' : 'bus-exterior'}`}
                    className="inline-flex items-center justify-between w-full text-xs font-black uppercase tracking-widest text-neutral-300 group-hover:text-[#E10600] transition-colors cursor-pointer"
                  >
                    <span>View Showcase</span>
                    <div className="w-8 h-8 rounded-full bg-neutral-900 flex items-center justify-center text-white group-hover:bg-[#E10600] transition-colors">
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
