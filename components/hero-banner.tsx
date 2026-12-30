"use client";

import { useState, useEffect, useCallback } from "react";
import { Abril_Fatface } from "next/font/google";
import { ChevronLeft, ChevronRight } from "lucide-react";

const abrilFatface = Abril_Fatface({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

interface BannerSlide {
  headline: string;
  image: string;
  alt: string;
}

// Verbatim headlines from the archived skillkwiz.com home slider (Wayback Machine, 2025-03-15)
const slides: BannerSlide[] = [
  {
    headline: "The World\u2019s Largest Skill Assessment Library",
    image: "/images/homepage/Carousel/Skill Library-opt.jpg",
    alt: "Red Tested seal and stack of books topped with a graduation cap and diploma",
  },
  {
    headline: "Assessments in Secure Centers",
    image: "/images/homepage/Carousel/Secure Center-opt.jpg",
    alt: "Professionals with headsets completing assessments at secure testing center desks",
  },
  {
    headline: "Candidate Authentication Eliminating Fraud",
    image: "/images/homepage/Carousel/Drivers License-opt.jpg",
    alt: "Driving licence identity verification cards",
  },
  {
    headline: "Say Goodbye to Technical Interviews!",
    image: "/images/homepage/Carousel/Pick - Laptop-opt.jpg",
    alt: "Hand pointing to select the standout verified candidate among silhouettes",
  },
];

export default function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [isPaused, currentSlide, nextSlide]);

  return (
    <section
      className="relative w-full bg-white border-b border-gray-100 overflow-hidden"
      aria-label="Featured highlights"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 pt-6 sm:pt-8 md:pt-10 pb-10 sm:pb-12 relative">
        {/* Slides viewport */}
        <div className="relative w-full overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {slides.map((slide, index) => (
              <div
                key={slide.headline}
                className="w-full flex-shrink-0 flex flex-col items-center justify-between px-9 sm:px-12"
                aria-hidden={index !== currentSlide}
              >
                {/* Centered headline consistently positioned across every slide */}
                <div className="w-full max-w-4xl min-h-[4.5rem] sm:min-h-[5.5rem] flex items-center justify-center text-center mb-4 sm:mb-6">
                  <h1
                    className={`${abrilFatface.className} text-2xl sm:text-3xl md:text-[34px] lg:text-[38px] font-normal leading-tight text-[#823030]`}
                  >
                    {slide.headline}
                  </h1>
                </div>

                {/* Uncropped artwork container */}
                <div className="w-full h-[220px] sm:h-[300px] md:h-[360px] lg:h-[420px] flex items-center justify-center">
                  <img
                    src={slide.image}
                    alt={slide.alt}
                    className="max-h-full max-w-full w-auto h-auto object-contain select-none"
                    draggable={false}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Previous / Next Arrows */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="absolute left-1.5 sm:left-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-white/95 border border-gray-200 shadow-md flex items-center justify-center text-[#00418d] hover:bg-[#00418d] hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d]"
        >
          <ChevronLeft className="h-4 w-4 sm:h-6 sm:w-6" />
        </button>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute right-1.5 sm:right-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-white/95 border border-gray-200 shadow-md flex items-center justify-center text-[#00418d] hover:bg-[#00418d] hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d]"
        >
          <ChevronRight className="h-4 w-4 sm:h-6 sm:w-6" />
        </button>

        {/* Dot Indicators */}
        <div className="flex items-center justify-center gap-2.5 mt-4 sm:mt-6" role="tablist" aria-label="Slide indicators">
          {slides.map((slide, index) => (
            <button
              key={slide.headline}
              type="button"
              role="tab"
              aria-selected={index === currentSlide}
              aria-label={`Go to slide ${index + 1}: ${slide.headline}`}
              onClick={() => setCurrentSlide(index)}
              className={`h-2.5 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d] ${
                index === currentSlide
                  ? "w-8 bg-[#f73e5d]"
                  : "w-2.5 bg-gray-300 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
