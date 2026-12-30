"use client";

import HeroBanner from "@/components/hero-banner";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* 4-slide hero banner starting cleanly below the header */}
      <HeroBanner />

      {/* Brand tagline ribbon */}
      <div className="bg-white pt-6 pb-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-[#f6c648] text-[#00418d] py-3 px-6 sm:px-8 inline-block rounded-r-full shadow-sm">
            <h2 className="text-base sm:text-xl font-bold">
              SkillKwiz – Verified Skills, Simplified Hiring
            </h2>
          </div>
        </div>
      </div>

      {/* Main Homepage Sections */}
      <AuthenticateSkillsSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <LoginSection />
    </div>
  );
}
