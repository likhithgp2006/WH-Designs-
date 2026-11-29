import React, { useState } from 'react';
import { Phone, Mail, MessageSquare, MapPin, Send, CheckCircle2, Clock, Shield, Check, FileCheck, Layers, Sparkles } from 'lucide-react';
import { supabase } from '../supabase';
import api from '../services/api';
import { useToast } from '../context/ToastContext';

export const ContactSection = () => {
  const toast = useToast();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Bus Exterior Body Designs',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.phone.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error('Please fill in all required fields.');
      return;
    }

    setLoading(true);

    // 1. Direct insert into Supabase enquiries table
    try {
      await supabase.from('enquiries').insert([
        {
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim(),
          service: formData.service,
          message: formData.message.trim(),
        },
      ]);
    } catch (err) {
      console.warn('[Contact] Supabase direct connection:', err);
    }

    // 2. Also forward to API server
    try {
      await api.post('/contact', formData);
    } catch (_) {}

    toast.success('Your project brief has been transmitted! Bisaj and Anoop will reach out shortly.');
    setSubmitted(true);
    setFormData({
      name: '',
      phone: '',
      email: '',
      service: 'Bus Exterior Body Designs',
      message: '',
    });
    setLoading(false);
  };

  return (
    <section id="contact" className="relative py-28 bg-black overflow-hidden">
      {/* Background Red Ambient Glow */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#E10600]/10 blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-[#E10600] inline-block mb-3">
            GET IN TOUCH
          </span>
          <h2 className="text-3xl sm:text-5xl font-black uppercase text-white tracking-tight">
            COMMISSION YOUR <span className="text-[#E10600] text-glow">PROJECT</span>
          </h2>
          <div className="w-20 h-1 bg-[#E10600] mx-auto mt-4 mb-6 shadow-[0_0_12px_#E10600]"></div>
          <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
            Ready to give your bus or coach fleet the signature WH Designs aesthetic? Send us your requirements or reach out directly to Bisaj & Anoop.
          </p>
        </div>

        {/* 3 Animated Contact Details Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {/* Card 1: Direct Contact Numbers (Bisaj Gowda, Ayush, Anoop) */}
          <div className="group p-8 rounded-3xl bg-neutral-950 border border-neutral-800 hover:border-[#E10600] hover:shadow-[0_0_25px_rgba(225,6,0,0.3)] transition-all duration-300 flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-2xl bg-black border border-neutral-800 flex items-center justify-center text-[#E10600] mb-5 group-hover:scale-110 group-hover:bg-[#E10600] group-hover:text-white transition-all shadow-[0_0_15px_rgba(225,6,0,0.2)]">
              <Phone className="w-7 h-7" />
            </div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#E10600] mb-2">
              Call Direct
            </span>
            <div className="space-y-1 mb-2">
              <a
                href="tel:8050734895"
                className="block text-sm sm:text-base font-bold text-white hover:text-[#E10600] transition-colors"
              >
                +91 80507 34895 <span className="text-xs text-neutral-400 font-normal">(Bisaj Gowda)</span>
              </a>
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
            className="group p-8 rounded-3xl bg-neutral-950 border border-neutral-800 hover:border-[#E10600] hover:shadow-[0_0_25px_rgba(225,6,0,0.3)] transition-all duration-300 flex flex-col items-center text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-black border border-neutral-800 flex items-center justify-center text-[#E10600] mb-5 group-hover:scale-110 group-hover:bg-[#E10600] group-hover:text-white transition-all shadow-[0_0_15px_rgba(225,6,0,0.2)]">
              <Mail className="w-7 h-7" />
            </div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#E10600] mb-1">
              Email Studio
            </span>
            <h3 className="text-base sm:text-lg font-bold text-white mb-2 group-hover:text-[#E10600] transition-colors">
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
            className="group p-8 rounded-3xl bg-neutral-950 border border-neutral-800 hover:border-[#E10600] hover:shadow-[0_0_25px_rgba(225,6,0,0.3)] transition-all duration-300 flex flex-col items-center text-center"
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

        {/* Contact Form & Design Consultation Workflow */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Form (7 Cols) */}
          <div className="lg:col-span-7 bg-neutral-950 rounded-3xl border border-neutral-800 p-8 sm:p-12 relative shadow-2xl">
            <h3 className="text-2xl font-black uppercase text-white mb-2">
              PROJECT <span className="text-[#E10600]">ENQUIRY FORM</span>
            </h3>
            <p className="text-xs text-neutral-400 mb-8">
              Tell us about your fleet or individual coach. Bisaj and Anoop will review and prepare a custom concept proposal.
            </p>

            {submitted ? (
              <div className="py-12 text-center flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-[#E10600]/20 border border-[#E10600] flex items-center justify-center text-[#E10600] mb-4 shadow-[0_0_20px_#E10600]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold text-white mb-2">Enquiry Transmitted!</h4>
                <p className="text-neutral-400 text-sm max-w-md">
                  Thank you for reaching out to WH Designs. Our team will review your specifications and contact you shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 px-6 py-2.5 rounded-full border border-neutral-700 text-xs font-bold uppercase tracking-wider text-white hover:border-[#E10600] hover:text-[#E10600] transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2">
                      Your Name <span className="text-[#E10600]">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="e.g. Fleet Owner / Operator"
                      className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder-neutral-600 focus:outline-none focus:border-[#E10600] focus:ring-1 focus:ring-[#E10600] transition-all text-sm"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2">
                      Phone Number <span className="text-[#E10600]">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="+91 79758 41156"
                      className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder-neutral-600 focus:outline-none focus:border-[#E10600] focus:ring-1 focus:ring-[#E10600] transition-all text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Email */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2">
                      Email Address <span className="text-[#E10600]">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="youremail@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder-neutral-600 focus:outline-none focus:border-[#E10600] focus:ring-1 focus:ring-[#E10600] transition-all text-sm"
                    />
                  </div>

                  {/* Service Dropdown */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2">
                      Service Required
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white focus:outline-none focus:border-[#E10600] focus:ring-1 focus:ring-[#E10600] transition-all text-sm"
                    >
                      <option value="Bus Exterior Body Designs">Bus Exterior Body Designs (Full Livery & Wraps)</option>
                      <option value="Exterior Body Graphic Designs">Exterior Body Graphic Designs</option>
                      <option value="Digital Name Board Designs">Digital Name Board Designs (LED)</option>
                      <option value="Complete Fleet Package">Complete Fleet Package</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2">
                    Project Details / Coach Model <span className="text-[#E10600]">*</span>
                  </label>
                  <textarea
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Describe your bus chassis (e.g. Scania, Volvo 9600, BharatBenz, Ashok Leyland) and your branding preferences..."
                    className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder-neutral-600 focus:outline-none focus:border-[#E10600] focus:ring-1 focus:ring-[#E10600] transition-all text-sm"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-xl bg-[#E10600] text-white font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-[#ff201a] transition-all duration-300 shadow-[0_0_20px_#E10600] disabled:opacity-50 cursor-pointer"
                >
                  {loading ? (
                    <span>Transmitting Specifications...</span>
                  ) : (
                    <>
                      <span>Transmit Project Brief</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right Side: Professional Consultation & Delivery Process (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="rounded-3xl bg-neutral-950 border border-neutral-800 p-8 shadow-2xl flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-[#E10600]/20 border border-[#E10600]/40 text-[#E10600]">
                    Project Delivery Workflow
                  </span>
                  <Sparkles className="w-4 h-4 text-[#E10600]" />
                </div>

                <h4 className="text-xl font-black uppercase text-white mb-3">
                  How We Execute Your Fleet
                </h4>
                <p className="text-xs text-neutral-400 leading-relaxed mb-6">
                  Direct personal oversight from concept blueprinting to production-ready plotter file handoff.
                </p>

                {/* Step-by-step Execution Process */}
                <div className="space-y-4">
                  <div className="flex items-start gap-3.5">
                    <div className="w-7 h-7 rounded-full bg-black border border-neutral-800 text-[#E10600] font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                      1
                    </div>
                    <div>
                      <h5 className="text-xs font-bold uppercase tracking-wider text-white">
                        Blueprint Chassis Mapping
                      </h5>
                      <p className="text-[11px] text-neutral-400 leading-normal">
                        We acquire exact measurements and digital CAD templates for your specific chassis.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-7 h-7 rounded-full bg-black border border-neutral-800 text-[#E10600] font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                      2
                    </div>
                    <div>
                      <h5 className="text-xs font-bold uppercase tracking-wider text-white">
                        Multi-Angle Visual Proofs
                      </h5>
                      <p className="text-[11px] text-neutral-400 leading-normal">
                        Front cowl, side profiles, rear hood, and roof transitions rendered for your approval.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-7 h-7 rounded-full bg-black border border-neutral-800 text-[#E10600] font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                      3
                    </div>
                    <div>
                      <h5 className="text-xs font-bold uppercase tracking-wider text-white">
                        Turnkey Vector Handoff
                      </h5>
                      <p className="text-[11px] text-neutral-400 leading-normal">
                        Ready-to-cut vector files formatted for vinyl plotters and wrap applicators.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-neutral-900 flex items-center justify-between text-xs text-neutral-400">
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
      </div>
    </section>
  );
};
