import React from 'react';
import { ContactSection } from '../components/ContactSection';
import { HelpCircle, ChevronRight } from 'lucide-react';

const faqs = [
  {
    q: 'How long does a full exterior bus body design project take?',
    a: 'Initial concept drafts and color schemes are delivered within 48 to 72 hours. Final print-ready vector wrap files and branding layouts are typically ready within 4 to 5 working days.',
  },
  {
    q: 'Can you work with any bus chassis or bodybuilder model?',
    a: 'Yes! We create custom exterior layouts for all major bus chassis and builders including Volvo 9600/9400, Scania Metroliner, BharatBenz, Ashok Leyland, Tata, and custom sleeper coaches.',
  },
  {
    q: 'What type of graphics and wraps do you specify?',
    a: 'We design high-resolution vector artwork optimized for cast automotive vinyl, reflective prismatic films, and UV-resistant laminates that maintain vibrant color under intense highway sun and rain.',
  },
  {
    q: 'How do we update the text on Digital LED Name Boards?',
    a: 'Our digital destination boards include companion smartphone app control with Wi-Fi/Bluetooth connectivity, allowing operators to change route text, destinations, and messages in seconds.',
  },
];

export const ContactPage = () => {
  return (
    <div className="bg-black text-white min-h-screen pt-20">
      {/* Main Contact Section */}
      <ContactSection />

      {/* Frequently Asked Questions */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-28">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest font-extrabold text-[#E10600]">
            QUICK ANSWERS
          </span>
          <h2 className="text-3xl font-black uppercase text-white mt-2">
            FREQUENTLY ASKED QUESTIONS
          </h2>
          <div className="w-16 h-1 bg-[#E10600] mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-neutral-950 border border-neutral-800 hover:border-[#E10600]/40 transition-colors"
            >
              <h3 className="text-base font-bold text-white mb-2 flex items-start gap-2">
                <HelpCircle className="w-5 h-5 text-[#E10600] shrink-0 mt-0.5" />
                <span>{faq.q}</span>
              </h3>
              <p className="text-neutral-400 text-xs sm:text-sm pl-7 leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
