import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { Award, Compass, Eye, Heart, Sparkles, MapPin, Clock } from 'lucide-react';
import { calculateReadingTime } from '../utils/readingTime';

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const overviewRef = useRef<HTMLDivElement>(null);
  const locationsRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const values = [
    {
      title: 'Tactile Warmth Over Sterile Code',
      description: 'We believe digital products shouldn’t feel cold or machine-like. We infuse organic warmth through custom paper textures, physical shadow physics, and mineral-inspired color palettes.',
      icon: Heart,
    },
    {
      title: 'Optical Precision & Math',
      description: 'Every layout ratio, typography step, and motion duration is mathematically tuned using Fibonacci grids and optical padding formulas so every screen breathes naturally.',
      icon: Compass,
    },
    {
      title: 'Enduring Brand Equity',
      description: 'We design for longevity rather than ephemeral micro-trends. Our work is crafted to look as fresh 10 years from now as it does today.',
      icon: Eye,
    },
  ];

  const readingTimeMinutes = calculateReadingTime([
    'We are an independent studio of designers, 3D artists & engineers.',
    'Founded in Stockholm and expanded to Tokyo, Atelier operates at the intersection of Scandinavian structural order and Japanese physical craftsmanship. We keep our team intentionally small (under 14 specialists) to guarantee direct partner involvement on every commission.',
    'Stockholm Studio Södermalm Design Quarter Tokyo Studio Daikanyama Creative Hub',
    ...values.flatMap((v) => [v.title, v.description]),
  ]);

  const scrollToRef = (ref: React.RefObject<HTMLDivElement | null>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section ref={sectionRef} id="about" className="py-24 lg:py-36 bg-[#F7EADE] border-t border-[#D4BCAA] relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex gap-12 items-start">
        {/* Sticky Reading Progress Sidebar (Desktop) */}
        <div className="hidden xl:flex flex-col items-center sticky top-36 h-fit shrink-0 py-4 group">
          <div className="text-[10px] font-mono text-[#48595E] uppercase tracking-widest -rotate-90 origin-center mb-8 whitespace-nowrap">
            READING PROGRESS
          </div>

          {/* Progress Line Track */}
          <div className="relative w-0.5 h-48 bg-[#D4BCAA] my-2 rounded-full overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 right-0 bg-[#2A6E60] origin-top rounded-full shadow-xs"
              style={{ scaleY }}
            />
          </div>

          {/* Sub-section Navigation Dots */}
          <div className="flex flex-col gap-6 mt-4 items-center">
            <button
              onClick={() => scrollToRef(overviewRef)}
              className="group/dot relative flex items-center justify-center p-1"
              title="Jump to Overview & Vision"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#2A6E60] border border-[#F7EADE] shadow-xs group-hover/dot:scale-125 transition-transform" />
              <span className="absolute left-6 text-[10px] font-mono text-[#48595E] opacity-0 group-hover/dot:opacity-100 whitespace-nowrap transition-opacity bg-[#EFE0D3] px-2 py-0.5 rounded border border-[#D4BCAA]">
                01. Overview
              </span>
            </button>

            <button
              onClick={() => scrollToRef(locationsRef)}
              className="group/dot relative flex items-center justify-center p-1"
              title="Jump to Studio Locations"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#D4BCAA] group-hover/dot:bg-[#2C6A94] border border-[#F7EADE] shadow-xs group-hover/dot:scale-125 transition-all" />
              <span className="absolute left-6 text-[10px] font-mono text-[#48595E] opacity-0 group-hover/dot:opacity-100 whitespace-nowrap transition-opacity bg-[#EFE0D3] px-2 py-0.5 rounded border border-[#D4BCAA]">
                02. Locations
              </span>
            </button>

            <button
              onClick={() => scrollToRef(valuesRef)}
              className="group/dot relative flex items-center justify-center p-1"
              title="Jump to Core Values"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#D4BCAA] group-hover/dot:bg-[#2C6A94] border border-[#F7EADE] shadow-xs group-hover/dot:scale-125 transition-all" />
              <span className="absolute left-6 text-[10px] font-mono text-[#48595E] opacity-0 group-hover/dot:opacity-100 whitespace-nowrap transition-opacity bg-[#EFE0D3] px-2 py-0.5 rounded border border-[#D4BCAA]">
                03. Values
              </span>
            </button>
          </div>
        </div>

        {/* Main Section Content Container */}
        <div className="flex-1 min-w-0">
          {/* Section Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
            <div ref={overviewRef} className="lg:col-span-7">
              <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-[#2C6A94] font-display mb-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#2A6E60]" />
                  <span>About Atelier Digital Studio</span>
                </div>
                <span className="text-[#D4BCAA]">•</span>
                <div className="flex items-center gap-1.5 text-[#48595E] font-mono font-normal">
                  <Clock className="w-3.5 h-3.5 text-[#2A6E60]" />
                  <span>{readingTimeMinutes} MIN READ</span>
                </div>
              </div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif-editorial text-[#182326] mb-6 leading-tight">
                We are an independent studio of designers, 3D artists & engineers.
              </h2>
              <p className="text-lg text-[#48595E] font-sans-body leading-relaxed mb-6">
                Founded in Stockholm and expanded to Tokyo, Atelier operates at the intersection of Scandinavian structural order and Japanese physical craftsmanship. We keep our team intentionally small (under 14 specialists) to guarantee direct partner involvement on every commission.
              </p>
            </div>

            <div ref={locationsRef} className="lg:col-span-5 bg-[#EFE0D3] p-8 rounded-3xl border border-[#D4BCAA] shadow-diffused">
              <div className="flex items-center justify-between pb-4 border-b border-[#D4BCAA] mb-4">
                <span className="text-xs font-mono uppercase tracking-widest text-[#48595E]">STUDIO LOCATIONS</span>
                <span className="text-xs font-bold uppercase text-[#2C6A94]">EST. 2021</span>
              </div>

              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-display font-bold text-base text-[#182326] flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#2A6E60]" />
                      Stockholm Studio
                    </h4>
                    <p className="text-xs text-[#48595E] font-sans-body mt-0.5">Södermalm Design Quarter</p>
                  </div>
                  <span className="text-xs font-mono text-[#48595E]">UTC +1</span>
                </div>

                <div className="flex items-start justify-between pt-3 border-t border-[#D4BCAA]">
                  <div>
                    <h4 className="font-display font-bold text-base text-[#182326] flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#2C6A94]" />
                      Tokyo Studio
                    </h4>
                    <p className="text-xs text-[#48595E] font-sans-body mt-0.5">Daikanyama Creative Hub</p>
                  </div>
                  <span className="text-xs font-mono text-[#48595E]">UTC +9</span>
                </div>
              </div>
            </div>
          </div>

          {/* Studio Values Grid */}
          <div ref={valuesRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, i) => {
              const IconComp = v.icon;
              return (
                <div
                  key={v.title}
                  className="bg-[#EFE0D3] p-8 rounded-3xl border border-[#D4BCAA] shadow-xs flex flex-col justify-between hover:border-[#2A6E60]/60 transition-colors"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-[#E5D3C3] border border-[#D4BCAA] flex items-center justify-center mb-6 text-[#2C6A94]">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-serif-editorial text-[#182326] mb-3">
                      {v.title}
                    </h3>
                    <p className="text-sm text-[#48595E] font-sans-body leading-relaxed">
                      {v.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

