import React, { useState, useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Compass, Layers, Sparkles, Rocket, Check, ArrowRight, Clock } from 'lucide-react';
import { PROCESS_STEPS } from '../data/portfolioData';
import { calculateReadingTime } from '../utils/readingTime';

export default function ProcessSection() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const readingTimeMinutes = calculateReadingTime([
    'Methodical rigor meets creative intuition.',
    'We operate in agile 4-phase cycles. No bloated committee meetings — just direct collaboration between senior craftsmen and visionary founders.',
    ...PROCESS_STEPS.flatMap((step) => [
      step.title,
      step.subtitle,
      step.description,
      ...step.deliverables,
    ]),
  ]);

  const getIcon = (iconType: string) => {
    switch (iconType) {
      case 'compass':
        return <Compass className="w-8 h-8 text-[#2C6A94]" />;
      case 'layers':
        return <Layers className="w-8 h-8 text-[#2A6E60]" />;
      case 'sparkles':
        return <Sparkles className="w-8 h-8 text-[#C85C48]" />;
      case 'rocket':
        return <Rocket className="w-8 h-8 text-[#2A6E60]" />;
      default:
        return <Compass className="w-8 h-8 text-[#2C6A94]" />;
    }
  };

  return (
    <section ref={sectionRef} id="process" className="py-24 lg:py-36 bg-[#F7EADE] border-y border-[#D4BCAA] relative overflow-hidden">
      {/* Decorative Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#D4BCAA_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 flex gap-12 items-start">
        {/* Sticky Reading Progress Sidebar (Desktop) */}
        <div className="hidden xl:flex flex-col items-center sticky top-36 h-fit shrink-0 py-4 group">
          <div className="text-[10px] font-mono text-[#48595E] uppercase tracking-widest -rotate-90 origin-center mb-8 whitespace-nowrap">
            PROCESS STEPS
          </div>

          {/* Progress Line Track */}
          <div className="relative w-0.5 h-48 bg-[#D4BCAA] my-2 rounded-full overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 right-0 bg-[#2A6E60] origin-top rounded-full shadow-xs"
              style={{ scaleY }}
            />
          </div>

          {/* Sub-step Dots */}
          <div className="flex flex-col gap-6 mt-4 items-center">
            {PROCESS_STEPS.map((step, idx) => {
              const isCurrent = idx === activeStepIndex;
              return (
                <button
                  key={step.number}
                  onClick={() => setActiveStepIndex(idx)}
                  className="group/dot relative flex items-center justify-center p-1"
                  title={`Select Phase ${step.number}: ${step.title}`}
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-full border border-[#F7EADE] shadow-xs transition-all duration-300 ${
                      isCurrent
                        ? 'bg-[#2C6A94] scale-125 ring-2 ring-[#2A6E60]'
                        : 'bg-[#D4BCAA] group-hover/dot:bg-[#2A6E60]'
                    }`}
                  />
                  <span className="absolute left-6 text-[10px] font-mono text-[#48595E] opacity-0 group-hover/dot:opacity-100 whitespace-nowrap transition-opacity bg-[#EFE0D3] px-2 py-0.5 rounded border border-[#D4BCAA]">
                    Phase {step.number}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Process Content Container */}
        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="max-w-3xl mb-16">
            <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-[#2C6A94] font-display mb-3">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#2A6E60]" />
                <span>Our Methodology & Process</span>
              </div>
              <span className="text-[#D4BCAA]">•</span>
              <div className="flex items-center gap-1.5 text-[#48595E] font-mono font-normal">
                <Clock className="w-3.5 h-3.5 text-[#2A6E60]" />
                <span>{readingTimeMinutes} MIN READ</span>
              </div>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif-editorial text-[#182326] mb-6">
              Methodical rigor meets creative intuition.
            </h2>
            <p className="text-base sm:text-lg text-[#48595E] font-sans-body leading-relaxed">
              We operate in agile 4-phase cycles. No bloated committee meetings — just direct collaboration between senior craftsmen and visionary founders.
            </p>
          </div>

          {/* Step Navigation Bar / Progress Line */}
          <div className="mb-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 relative">
              {/* Horizontal Connecting Line */}
              <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-[#D4BCAA] -translate-y-1/2 z-0" />

              {PROCESS_STEPS.map((step, idx) => {
                const isActive = idx === activeStepIndex;
                return (
                  <button
                    key={step.number}
                    onClick={() => setActiveStepIndex(idx)}
                    className={`relative z-10 p-4 rounded-2xl text-left transition-all duration-300 flex flex-col justify-between border ${
                      isActive
                        ? 'bg-[#EFE0D3] border-[#2A6E60] shadow-diffused scale-102'
                        : 'bg-[#EFE0D3]/50 border-[#D4BCAA] hover:bg-[#EFE0D3]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className={`text-2xl font-display font-extrabold ${
                          isActive ? 'text-[#2C6A94]' : 'text-[#48595E]/40'
                        }`}
                      >
                        {step.number}
                      </span>
                      <div
                        className={`p-2 rounded-full transition-transform ${
                          isActive ? 'scale-110 bg-[#2A6E60]/20' : 'opacity-40'
                        }`}
                      >
                        {getIcon(step.iconType)}
                      </div>
                    </div>
                    <span className="text-sm font-bold text-[#182326] truncate">
                      {step.title.split('&')[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Step Showcase Card */}
          <div className="bg-[#EFE0D3] rounded-3xl p-8 sm:p-12 border border-[#D4BCAA] shadow-diffused">
            <motion.div
              key={activeStepIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Step Content */}
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 bg-[#E5D3C3] px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-widest text-[#2C6A94] font-display mb-4 border border-[#D4BCAA]">
                  <span>Phase {PROCESS_STEPS[activeStepIndex].number}</span>
                </div>

                <h3 className="text-3xl sm:text-4xl font-serif-editorial text-[#182326] mb-3">
                  {PROCESS_STEPS[activeStepIndex].title}
                </h3>

                <p className="text-sm font-semibold text-[#2A6E60] uppercase tracking-wider mb-6 font-display">
                  {PROCESS_STEPS[activeStepIndex].subtitle}
                </p>

                <p className="text-base text-[#48595E] font-sans-body leading-relaxed mb-8">
                  {PROCESS_STEPS[activeStepIndex].description}
                </p>

                {/* Deliverables Checklist */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-[#48595E] mb-3 font-display">
                    Key Deliverables & Artifacts:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {PROCESS_STEPS[activeStepIndex].deliverables.map((item) => (
                      <div key={item} className="flex items-center gap-2.5 text-sm font-medium text-[#182326]">
                        <div className="w-5 h-5 rounded-full bg-[#2A6E60] text-[#F7EADE] flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 text-[#F7EADE] font-bold" />
                        </div>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Step Animated Graphic Box */}
              <div className="lg:col-span-5 bg-[#E5D3C3] p-8 rounded-2xl border border-[#D4BCAA] flex flex-col items-center justify-center text-center min-h-[280px]">
                {/* Animated Draw-in SVG Icon */}
                <motion.div
                  initial={{ scale: 0.8, rotate: -10 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.6, type: 'spring' }}
                  className="w-20 h-20 rounded-2xl bg-[#EFE0D3] shadow-xs flex items-center justify-center mb-6 border border-[#2A6E60]/30"
                >
                  {getIcon(PROCESS_STEPS[activeStepIndex].iconType)}
                </motion.div>

                <div className="text-xs font-mono text-[#48595E] uppercase tracking-widest mb-1">
                  EXECUTION FREQUENCY
                </div>
                <div className="text-xl font-display font-bold text-[#2C6A94]">
                  {activeStepIndex === 0 ? 'Week 1 - 2' : activeStepIndex === 1 ? 'Week 2 - 4' : activeStepIndex === 2 ? 'Week 4 - 8' : 'Ongoing Support'}
                </div>

                {/* Next Step Trigger */}
                <button
                  onClick={() => setActiveStepIndex((prev) => (prev + 1) % PROCESS_STEPS.length)}
                  className="mt-6 text-xs font-bold uppercase tracking-wider text-[#2A6E60] hover:text-[#2C6A94] inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Advance to Step 0{((activeStepIndex + 1) % PROCESS_STEPS.length) + 1}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
