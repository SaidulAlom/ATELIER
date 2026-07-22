import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Palette, Box, Layout, Film, Plus, Minus, Check, ArrowUpRight } from 'lucide-react';
import { SERVICES_DATA } from '../data/portfolioData';

import { useEstimator } from '../context/EstimatorContext';

interface ServicesSectionProps {}

export default function ServicesSection({}: ServicesSectionProps) {
  const { openEstimator } = useEstimator();
  const [expandedId, setExpandedId] = useState<string>(SERVICES_DATA[0].id);

  const getServiceIcon = (icon: string) => {
    switch (icon) {
      case 'Palette':
        return <Palette className="w-6 h-6 text-[#2C6A94]" />;
      case 'Box':
        return <Box className="w-6 h-6 text-[#2A6E60]" />;
      case 'Layout':
        return <Layout className="w-6 h-6 text-[#2C6A94]" />;
      case 'Film':
        return <Film className="w-6 h-6 text-[#2A6E60]" />;
      default:
        return <Palette className="w-6 h-6 text-[#2C6A94]" />;
    }
  };

  return (
    <section id="services" className="py-24 lg:py-36 bg-[#F7EADE] border-t border-[#D4BCAA] relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#2C6A94] font-display mb-3">
              <span className="w-2 h-2 rounded-full bg-[#2A6E60]" />
              <span>Studio Capabilities & Expertise</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif-editorial text-[#182326]">
              Specialized craft for ambitious outcomes.
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#48595E] max-w-md font-sans-body">
            We avoid generic full-service bloat. We specialize strictly in identity, 3D WebGL, digital platform architecture, and editorial direction.
          </p>
        </div>

        {/* Accordion / Cards List */}
        <div className="space-y-4">
          {SERVICES_DATA.map((service, idx) => {
            const isExpanded = expandedId === service.id;
            return (
              <div
                key={service.id}
                className={`rounded-3xl transition-all duration-400 border ${
                  isExpanded
                    ? 'bg-[#EFE0D3] border-[#2A6E60]/40 shadow-diffused'
                    : 'bg-[#EFE0D3]/60 border-[#D4BCAA] hover:bg-[#EFE0D3]'
                }`}
              >
                {/* Clickable Header Row */}
                <button
                  onClick={() => setExpandedId(isExpanded ? '' : service.id)}
                  className="w-full p-6 sm:p-8 flex items-center justify-between text-left focus:outline-none"
                >
                  <div className="flex items-center gap-4 sm:gap-6">
                    <span className="font-display font-extrabold text-xl text-[#2C6A94]">
                      0{idx + 1}
                    </span>
                    <div className="p-3 rounded-2xl bg-[#E5D3C3] border border-[#D4BCAA]">
                      {getServiceIcon(service.icon)}
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-serif-editorial text-[#182326]">
                        {service.title}
                      </h3>
                      <p className="text-xs text-[#48595E] hidden sm:block font-sans-body mt-0.5">
                        {service.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="hidden md:flex items-center gap-2">
                      {service.tags.map((t) => (
                        <span
                          key={t}
                          className="text-[10px] font-mono uppercase tracking-wider bg-[#E5D3C3] text-[#48595E] px-2.5 py-1 rounded-full border border-[#D4BCAA]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="p-2.5 rounded-full bg-[#E5D3C3] text-[#2C6A94] border border-[#D4BCAA]">
                      {isExpanded ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </div>
                  </div>
                </button>

                {/* Expanded Content Details */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-8 sm:px-8 sm:pb-10 pt-2 border-t border-[#D4BCAA] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                        <div className="lg:col-span-7">
                          <p className="text-base text-[#48595E] leading-relaxed font-sans-body mb-6">
                            {service.description}
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {service.features.map((feat) => (
                              <div
                                key={feat}
                                className="flex items-center gap-2.5 text-xs font-semibold text-[#182326]"
                              >
                                <div className="w-4 h-4 rounded-full bg-[#2A6E60] text-[#F7EADE] flex items-center justify-center shrink-0">
                                  <Check className="w-2.5 h-2.5 font-bold" />
                                </div>
                                <span>{feat}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="lg:col-span-5 bg-[#E5D3C3] p-6 rounded-2xl border border-[#D4BCAA] flex flex-col justify-between h-full shadow-xs">
                          <span className="text-xs font-mono uppercase tracking-wider text-[#48595E] mb-2">
                            ESTIMATED TIMELINE
                          </span>
                          <div className="text-xl font-display font-bold text-[#2C6A94] mb-4">
                            4 to 8 Weeks Turnaround
                          </div>
                          <button
                            onClick={openEstimator}
                            className="btn-pill-sweep bg-[#2A6E60] text-[#F7EADE] py-3 px-5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
                          >
                            <span>Scope {service.title}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#FFB6A6]" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
