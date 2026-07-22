import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/portfolioData';

export default function TestimonialsSection() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToCard = (index: number) => {
    setActiveIndex(index);
    if (!carouselRef.current) return;
    const card = carouselRef.current.children[index] as HTMLElement;
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  };

  const handleNext = () => {
    const nextIdx = (activeIndex + 1) % TESTIMONIALS_DATA.length;
    scrollToCard(nextIdx);
  };

  const handlePrev = () => {
    const prevIdx = (activeIndex - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length;
    scrollToCard(prevIdx);
  };

  return (
    <section id="testimonials" className="py-24 lg:py-36 bg-[#F7EADE] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#2C6A94] font-display mb-3">
              <Quote className="w-3.5 h-3.5 text-[#2A6E60]" />
              <span>Partner Testimonials & Endorsements</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-serif-editorial text-[#182326]">
              Words from creative visionaries.
            </h2>
          </div>

          {/* Carousel Arrows */}
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrev}
              className="p-3 rounded-full bg-[#EFE0D3] hover:bg-[#2A6E60] text-[#182326] hover:text-[#F7EADE] transition-colors border border-[#D4BCAA] shadow-xs"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="p-3 rounded-full bg-[#EFE0D3] hover:bg-[#2A6E60] text-[#182326] hover:text-[#F7EADE] transition-colors border border-[#D4BCAA] shadow-xs"
              aria-label="Next Testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Drag-to-scroll Carousel Container */}
        <div
          ref={carouselRef}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-8 scrollbar-none cursor-grab active:cursor-grabbing"
          data-cursor="DRAG"
        >
          {TESTIMONIALS_DATA.map((t, idx) => (
            <div
              key={t.id}
              className="snap-center shrink-0 w-full sm:w-[480px] lg:w-[560px] bg-[#EFE0D3] p-8 sm:p-10 rounded-3xl border border-[#D4BCAA] shadow-diffused flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
            >
              <div>
                {/* 5-Star Rating & Project Ref */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1 text-[#C85C48]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  {t.projectRef && (
                    <span className="text-[11px] font-mono text-[#48595E] uppercase tracking-widest bg-[#E5D3C3] px-2.5 py-1 rounded-full border border-[#D4BCAA]">
                      {t.projectRef}
                    </span>
                  )}
                </div>

                {/* Quote Text */}
                <p className="text-base sm:text-lg font-serif-editorial text-[#182326] leading-relaxed mb-8 italic">
                  "{t.quote}"
                </p>
              </div>

              {/* Author Row */}
              <div className="flex items-center gap-4 pt-6 border-t border-[#D4BCAA]">
                <img
                  src={t.avatar}
                  alt={t.author}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#2A6E60]"
                />
                <div className="flex flex-col">
                  <span className="font-display font-bold text-sm text-[#182326]">
                    {t.author}
                  </span>
                  <span className="text-xs text-[#48595E] font-sans-body">
                    {t.role}, <strong className="text-[#2A6E60]">{t.company}</strong>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Carousel Indicators */}
        <div className="flex justify-center items-center gap-2 mt-4">
          {TESTIMONIALS_DATA.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollToCard(i)}
              className={`h-2 rounded-full transition-all ${
                activeIndex === i ? 'w-8 bg-[#2A6E60]' : 'w-2 bg-[#D4BCAA]'
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
