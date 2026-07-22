import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowDownRight, Sparkles, Globe, ArrowRight, Layers, Compass, Code, ShieldCheck } from 'lucide-react';
import { useEstimator } from '../context/EstimatorContext';

interface HeroSectionProps {
  onExploreWork: () => void;
}

export default function HeroSection({ onExploreWork }: HeroSectionProps) {
  const { openEstimator } = useEstimator();
  const [activeTab, setActiveTab] = useState<number>(0);

  const disciplines = [
    {
      id: 'brand',
      number: '01',
      title: 'Digital Architecture',
      subtitle: 'High-Performance Web Platforms',
      description: 'Engineering responsive, ultra-fast web experiences with micro-interactions, flawless typography, and tactile precision.',
      tags: ['Next.js', 'Tailwind', 'Motion', 'Design Systems'],
      metric: '99/100 Lighthouse Performance',
      icon: Code,
    },
    {
      id: 'systems',
      number: '02',
      title: 'Brand Systems',
      subtitle: 'Visual Identity & Positioning',
      description: 'Crafting timeless brand guidelines, typography hierarchies, and bespoke visual languages for forward-thinking companies.',
      tags: ['Brand Identity', 'Typography', 'Styleguides', 'Motion Guidelines'],
      metric: '32 International Awards',
      icon: Layers,
    },
    {
      id: 'spatial',
      number: '03',
      title: 'Spatial Computing',
      subtitle: 'Interactive & Generative Media',
      description: 'Bridging physical space and digital interfaces through interactive generative visuals, audio reactive canvases, and immersive direction.',
      tags: ['Generative Art', 'WebGL Concepts', 'Spatial UI', 'Creative Direction'],
      metric: 'Global Client Roster',
      icon: Compass,
    },
  ];

  // Line-by-line mask clip-path wipe animation variants
  const lineVariants = {
    hidden: {
      clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)',
      y: 40,
      opacity: 0,
    },
    visible: (i: number) => ({
      clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
      y: 0,
      opacity: 1,
      transition: {
        duration: 1.1,
        delay: 0.2 + i * 0.18,
        ease: [0.215, 0.61, 0.355, 1], // easeOutCubic
      },
    }),
  };

  const badgeVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 15 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.8, delay: 0.1, ease: 'easeOut' },
    },
  };

  return (
    <section className="relative min-h-screen pt-28 pb-16 lg:pt-36 lg:pb-24 flex flex-col justify-between overflow-hidden bg-[#F7EADE]">
      {/* Soft Ambient Background Gradients & Blurred Blobs */}
      <div className="absolute top-12 left-1/4 w-[500px] h-[500px] bg-[#EFE0D3]/80 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-[#2A6E60]/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-1/4 w-[350px] h-[350px] bg-[#2C6A94]/10 rounded-full blur-[100px] pointer-events-none -z-10" />

      {/* Refined Geometric Hairline Grid Background Pattern */}
      <div className="absolute inset-0 opacity-[0.12] pointer-events-none bg-[radial-gradient(#2A6E60_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full my-auto relative z-10">
        {/* Top Status Pill Bar */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={badgeVariants}
          className="flex flex-wrap items-center gap-3 mb-8"
        >
          <div className="inline-flex items-center gap-2 bg-[#EFE0D3] border border-[#D4BCAA] px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase text-[#182326] shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#C85C48] animate-pulse" />
            <span>Accepting Selected Q3/Q4 Projects</span>
          </div>

          <div className="hidden sm:inline-flex items-center gap-2 bg-[#EFE0D3]/60 border border-[#D4BCAA] px-3.5 py-1.5 rounded-full text-xs font-medium text-[#48595E]">
            <Globe className="w-3.5 h-3.5 text-[#2C6A94]" />
            <span>Stockholm & Tokyo Studio HQ</span>
          </div>
        </motion.div>

        {/* Hero Grid: Left Content, Right Aesthetic Craft Card Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Text Block */}
          <div className="lg:col-span-7">
            {/* Main Animated Line-by-Line Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl xl:text-[5rem] font-serif-editorial leading-[1.05] tracking-tight text-[#182326] mb-6">
              <span className="block overflow-hidden">
                <motion.span
                  custom={0}
                  initial="hidden"
                  animate="visible"
                  variants={lineVariants}
                  className="block"
                >
                  We craft <span className="italic font-normal text-[#C85C48]">tactile</span> digital
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  custom={1}
                  initial="hidden"
                  animate="visible"
                  variants={lineVariants}
                  className="block"
                >
                  experiences for brands
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  custom={2}
                  initial="hidden"
                  animate="visible"
                  variants={lineVariants}
                  className="block text-[#2A6E60]"
                >
                  that shape culture.
                </motion.span>
              </span>
            </h1>

            {/* Subtitle Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="text-lg sm:text-xl text-[#48595E] font-sans-body max-w-2xl leading-relaxed mb-10"
            >
              Atelier is an independent creative studio bridging Scandinavian architectural minimalism with Japanese digital precision. We design brand identities, high-performance platforms, and tactile digital products.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="flex flex-wrap items-center gap-4"
            >
            <button
              onClick={openEstimator}
              className="btn-pill-sweep bg-[#2A6E60] text-[#F7EADE] px-7 py-3.5 rounded-full font-bold text-sm tracking-wide shadow-diffused flex items-center gap-3 transition-transform active:scale-95"
              data-cursor="CREATE"
            >
              <span>Initiate Commission</span>
              <Sparkles className="w-4 h-4 text-[#FFB6A6]" />
            </button>

              <a
                href="#work"
                onClick={onExploreWork}
                className="btn-pill-sweep-dark bg-[#EFE0D3] text-[#182326] hover:text-[#2C6A94] border border-[#D4BCAA] px-6 py-3.5 rounded-full font-semibold text-sm flex items-center gap-2 transition-transform active:scale-95"
                data-cursor="VIEW"
              >
                <span>Explore Featured Work</span>
                <ArrowDownRight className="w-4 h-4 text-[#2C6A94]" />
              </a>
            </motion.div>

            {/* Key Stats Teaser */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.1 }}
              className="mt-14 pt-8 border-t border-[#D4BCAA] grid grid-cols-3 gap-6 max-w-lg"
            >
              <div>
                <div className="text-2xl sm:text-3xl font-display font-extrabold text-[#182326]">32+</div>
                <div className="text-xs text-[#48595E] font-medium uppercase tracking-wider mt-1">Design Awards</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-display font-extrabold text-[#2C6A94]">100%</div>
                <div className="text-xs text-[#48595E] font-medium uppercase tracking-wider mt-1">Independent</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-display font-extrabold text-[#2A6E60]">$140M+</div>
                <div className="text-xs text-[#48595E] font-medium uppercase tracking-wider mt-1">Client Value Created</div>
              </div>
            </motion.div>
          </div>

          {/* Right Minimalist Aesthetic Craft Showcase Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            {/* Outer Frame Container */}
            <div className="bg-[#EFE0D3] border border-[#D4BCAA] hover:border-[#2A6E60]/50 rounded-3xl p-6 sm:p-8 shadow-diffused transition-all duration-500 group relative overflow-hidden">
              {/* Corner Architectural Crop Accents */}
              <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-[#2A6E60]/60 rounded-tl-3xl pointer-events-none" />
              <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-[#2A6E60]/60 rounded-tr-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-[#2A6E60]/60 rounded-bl-3xl pointer-events-none" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-[#2A6E60]/60 rounded-br-3xl pointer-events-none" />

              {/* Top Header Card Bar */}
              <div className="flex items-center justify-between pb-5 border-b border-[#D4BCAA] mb-6">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#2A6E60]" />
                  <span className="text-xs font-mono uppercase tracking-widest text-[#2C6A94] font-bold">
                    CRAFT FOCUS MATRIX
                  </span>
                </div>
                <span className="text-[10px] font-mono text-[#48595E] bg-[#E5D3C3] px-2.5 py-1 rounded-full border border-[#D4BCAA]">
                  SELECT DISCIPLINE
                </span>
              </div>

              {/* Discipline Switcher Tabs */}
              <div className="grid grid-cols-3 gap-2 mb-6">
                {disciplines.map((disc, idx) => {
                  const isActive = idx === activeTab;
                  return (
                    <button
                      key={disc.id}
                      onClick={() => setActiveTab(idx)}
                      className={`py-2.5 px-2 rounded-xl text-xs font-mono transition-all duration-300 text-center flex flex-col items-center gap-1 border ${
                        isActive
                          ? 'bg-[#2A6E60] border-[#2A6E60] text-[#F7EADE] shadow-xs'
                          : 'bg-[#E5D3C3]/60 border-[#D4BCAA]/60 text-[#48595E] hover:text-[#182326] hover:bg-[#E5D3C3]'
                      }`}
                    >
                      <span className="text-[10px] opacity-80 font-bold">{disc.number}</span>
                      <span className="font-semibold text-[11px] truncate w-full">{disc.title.split(' ')[0]}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Discipline Card Feature Showcase */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="bg-[#E5D3C3] rounded-2xl p-6 border border-[#D4BCAA] relative overflow-hidden"
                >
                  {/* Subtle Background Glow inside Card */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#2A6E60]/10 rounded-full blur-2xl pointer-events-none" />

                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-[#2A6E60] uppercase tracking-wider block mb-1">
                        PHASE {disciplines[activeTab].number} // DISCIPLINE
                      </span>
                      <h3 className="text-xl font-serif-editorial text-[#182326]">
                        {disciplines[activeTab].title}
                      </h3>
                      <p className="text-xs text-[#2C6A94] font-sans-body font-medium mt-0.5">
                        {disciplines[activeTab].subtitle}
                      </p>
                    </div>

                    <div className="w-10 h-10 rounded-xl bg-[#EFE0D3] border border-[#2A6E60]/40 flex items-center justify-center text-[#2C6A94] shrink-0">
                      {React.createElement(disciplines[activeTab].icon, { className: 'w-5 h-5' })}
                    </div>
                  </div>

                  <p className="text-xs text-[#48595E] font-sans-body leading-relaxed mb-6">
                    {disciplines[activeTab].description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {disciplines[activeTab].tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-mono bg-[#EFE0D3] text-[#48595E] px-2.5 py-1 rounded-md border border-[#D4BCAA]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Card Bottom Metric Footer */}
                  <div className="pt-4 border-t border-[#D4BCAA] flex items-center justify-between text-xs font-mono">
                    <div className="flex items-center gap-1.5 text-[#2A6E60]">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span className="text-[11px] font-bold">{disciplines[activeTab].metric}</span>
                    </div>
                    <button
                      onClick={openEstimator}
                      className="text-[11px] font-bold text-[#2C6A94] hover:text-[#182326] flex items-center gap-1 transition-colors"
                    >
                      <span>Inquire</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Interactive Micro-Detail Badge Footer */}
              <div className="mt-5 flex items-center justify-between text-[11px] font-mono text-[#48595E]">
                <span>ESTIMATED DELIVERY: 4 - 8 WEEKS</span>
                <span className="text-[#2A6E60] font-bold">PARTNER LED</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full pt-8 flex items-center justify-between text-xs text-[#48595E] font-sans-body">
        <span className="uppercase tracking-widest">[ SCROLL TO DISCOVER CRAFT ]</span>
        <span className="hidden sm:inline tracking-wider">CRAFTING DIGITAL MONUMENTS · 2026 EDITION</span>
      </div>
    </section>
  );
}

