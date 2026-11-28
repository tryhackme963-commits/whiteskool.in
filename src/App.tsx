/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { COURSES, INCLUDED_SECTION } from './data/courses';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CourseCard } from './components/CourseCard';
import { BundleSection } from './components/BundleSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CyberBackground } from './components/CyberBackground';
import { ChevronLeft, ChevronRight, LayoutGrid, Smartphone } from 'lucide-react';
import { playCyberClick } from './utils/cyberAudio';

export default function App() {
  const [mobileViewMode, setMobileViewMode] = useState<'swipe' | 'grid'>('swipe');
  const [activeCourseIndex, setActiveCourseIndex] = useState(0);

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current;
      const index = Math.round(scrollLeft / (clientWidth * 0.85));
      setActiveCourseIndex(Math.min(Math.max(index, 0), COURSES.length - 1));
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    playCyberClick();
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -290 : 290;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#050811] text-slate-100 antialiased selection:bg-red-500/30 selection:text-red-300 overflow-x-hidden">
      
      {/* Smooth Floating Cyber Skulls & Particle System Background */}
      <CyberBackground />

      {/* 1. Header Navigation Bar */}
      <Navbar />

      {/* 2. Hero Section (#home) */}
      <Hero />

      {/* 3. Courses Section (#courses) */}
      <section id="courses" className="py-16 sm:py-24 bg-[#050811]/85 cyber-grid border-b border-white/10 relative z-10">
        {/* Subtle Ambient Red Glow */}
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-red-600/5 blur-[120px] pointer-events-none rounded-full" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
          
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 flex-wrap mb-3">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white">
                  Whitehatskool Courses
                </h2>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-red-400 bg-red-500/15 border border-red-500/30 px-3 py-1 rounded-full shadow-[0_0_10px_rgba(239,68,68,0.2)]">
                  Disclaimer
                </span>
              </div>
              <p className="text-sm sm:text-base md:text-lg text-slate-300 leading-relaxed">
                All these courses are designed strictly for educational awareness to demonstrate how real-world cyber attacks operate. We teach defensive mechanisms and vulnerability analysis solely so you can understand threats and secure your digital assets. Any misuse of this knowledge is strictly the user&apos;s sole responsibility; Whitehatskool holds no liability.
              </p>
            </div>

            {/* Mobile View Toggle: Swipe Carousel vs Vertical Grid */}
            <div className="flex md:hidden items-center justify-between pt-2 border-t border-white/10 mt-1">
              <div className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                <span>9 Courses</span>
                <span>·</span>
                <span className="text-red-400 font-semibold">Swipe to explore</span>
              </div>

              <div className="flex items-center gap-1 bg-slate-900/80 border border-white/10 p-1 rounded-xl">
                <button
                  onClick={() => {
                    playCyberClick();
                    setMobileViewMode('swipe');
                  }}
                  className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all ${
                    mobileViewMode === 'swipe'
                      ? 'bg-red-600 text-white shadow-xs'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                  title="Swipe Carousel"
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span className="text-[11px]">Swipe</span>
                </button>

                <button
                  onClick={() => {
                    playCyberClick();
                    setMobileViewMode('grid');
                  }}
                  className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all ${
                    mobileViewMode === 'grid'
                      ? 'bg-red-600 text-white shadow-xs'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                  title="Grid View"
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span className="text-[11px]">Grid</span>
                </button>
              </div>
            </div>
          </div>

          {/* Desktop & Tablet Grid View with 3D Tilt Glass Cards */}
          <div className="hidden md:grid mt-12 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {COURSES.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
              />
            ))}
          </div>

          {/* Mobile-Optimized View */}
          <div className="md:hidden mt-8">
            {mobileViewMode === 'swipe' ? (
              <div>
                {/* Horizontal Snap Swipe Container */}
                <div
                  ref={scrollContainerRef}
                  onScroll={handleScroll}
                  className="flex gap-4 overflow-x-auto pb-4 pt-2 snap-x snap-mandatory scroll-smooth scrollbar-none -mx-4 px-4"
                >
                  {COURSES.map((course) => (
                    <div
                      key={course.id}
                      className="w-[84vw] max-w-[325px] shrink-0 snap-center flex flex-col"
                    >
                      <CourseCard
                        course={course}
                        isCompact={true}
                      />
                    </div>
                  ))}
                </div>

                {/* Mobile Navigation Arrows & Indicator Dots */}
                <div className="flex items-center justify-between mt-3 px-1">
                  <div className="flex items-center gap-1.5">
                    {COURSES.map((_, idx) => (
                      <span
                        key={idx}
                        className={`h-1.5 rounded-full transition-all duration-200 ${
                          activeCourseIndex === idx
                            ? 'w-5 bg-red-500 shadow-[0_0_8px_#ef4444]'
                            : 'w-1.5 bg-slate-700'
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => scroll('left')}
                      className="p-2 rounded-full bg-slate-900 border border-white/10 text-slate-300 hover:text-white active:scale-95 shadow-md transition-transform"
                      aria-label="Previous Course"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => scroll('right')}
                      className="p-2 rounded-full bg-slate-900 border border-white/10 text-slate-300 hover:text-white active:scale-95 shadow-md transition-transform"
                      aria-label="Next Course"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* Mobile Vertical Grid Mode */
              <div className="grid grid-cols-1 gap-5">
                {COURSES.map((course) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Everything You Get Included Callout Box (Frosted Glassmorphism) */}
          <div className="mt-14 rounded-3xl border border-red-500/25 bg-slate-900/60 backdrop-blur-xl p-6 sm:p-10 text-center shadow-[0_15px_40px_-10px_rgba(220,38,38,0.15)] relative overflow-hidden">
            <h3 className="text-xl sm:text-2xl font-black text-white">
              {INCLUDED_SECTION.heading}
            </h3>
            <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
              {INCLUDED_SECTION.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap gap-3 justify-center">
              {INCLUDED_SECTION.items.map((item, idx) => (
                <div
                  key={idx}
                  className="inline-flex items-center gap-2 rounded-full bg-red-500/10 border border-red-500/30 px-4 py-2 text-xs sm:text-sm text-slate-200 font-semibold shadow-xs"
                >
                  <span className="text-red-400 font-bold">✓</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 4. Limited Offer Bundle Section (Rs 3999 PKR vs Rs 9500) */}
      <BundleSection />

      {/* 5. Direct WhatsApp Access & Contact Section (#contact) */}
      <ContactSection />

      {/* 7. Footer */}
      <Footer />

    </div>
  );
}
