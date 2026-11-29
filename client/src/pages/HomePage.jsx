import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { ServicesSection } from '../components/ServicesSection';
import { PortfolioPreview } from '../components/PortfolioPreview';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { TeamSection } from '../components/TeamSection';
import { ContactSection } from '../components/ContactSection';

export const HomePage = () => {
  return (
    <div className="bg-black text-white">
      {/* Hero Section with Parallax Background & Red Particle Field */}
      <HeroSection />

      {/* 3 Core Services with 3D Tilt & Glow */}
      <ServicesSection />

      {/* Latest 6 Designs Showcase */}
      <PortfolioPreview />

      {/* Why Choose Us with Animated Count-Up Numbers */}
      <WhyChooseUs />

      {/* Meet Our Team Section */}
      <TeamSection />

      {/* Direct Contact & Quote Transmit Section */}
      <ContactSection />
    </div>
  );
};
