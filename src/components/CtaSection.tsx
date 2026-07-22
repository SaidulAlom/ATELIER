import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowUpRight, Check, X, Send, Calculator, Clock, DollarSign } from 'lucide-react';

import { useEstimator } from '../context/EstimatorContext';

interface CtaSectionProps {}

export default function CtaSection({}: CtaSectionProps) {
  const { isOpen: isOpenEstimator, openEstimator: onOpenEstimator, closeEstimator: onCloseEstimator } = useEstimator();
  // Estimator Form State
  const [selectedServices, setSelectedServices] = useState<string[]>(['Brand Identity & Art Direction']);
  const [budgetRange, setBudgetRange] = useState<string>('$30,000 – $60,000');
  const [timeline, setTimeline] = useState<string>('1–2 Months');
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [projectDetails, setProjectDetails] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const availableServices = [
    'Brand Identity & Art Direction',
    '3D & Interactive WebGL',
    'Digital Product & Web App',
    'Editorial & Motion Design',
  ];

  const budgetOptions = [
    '$15,000 – $30,000',
    '$30,000 – $60,000',
    '$60,000 – $120,000',
    '$120,000+',
  ];

  const timelineOptions = ['Urgent (< 1 Month)', '1–2 Months', '3–4 Months', 'Flexible / Quarterly'];

  const toggleService = (srv: string) => {
    if (selectedServices.includes(srv)) {
      if (selectedServices.length > 1) {
        setSelectedServices(selectedServices.filter((s) => s !== srv));
      }
    } else {
      setSelectedServices([...selectedServices, srv]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      // Auto reset after 5 seconds if desired
    }, 5000);
  };

  return (
    <>
      {/* Primary CTA Banner Section */}
      <section className="py-24 lg:py-36 bg-[#F7EADE] text-[#182326] relative overflow-hidden border-t border-[#D4BCAA]">
        {/* Ambient Glows */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#2A6E60]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#C85C48]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 text-center md:text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 bg-[#EFE0D3] text-[#2C6A94] px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-6 border border-[#D4BCAA]">
                <Sparkles className="w-3.5 h-3.5 text-[#2A6E60]" />
                <span>Ready to Elevate Your Visual Footprint?</span>
              </div>

              <h2 className="text-4xl sm:text-6xl lg:text-7xl font-serif-editorial mb-6 leading-tight text-[#182326]">
                Let's build something enduring together.
              </h2>

              <p className="text-lg text-[#48595E] font-sans-body max-w-2xl leading-relaxed">
                Whether launch-ready or exploring strategic directions, we respond to every inquiry within 24 hours with a custom project proposal and estimation.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-center lg:items-end justify-center gap-4">
              <button
                onClick={onOpenEstimator}
                className="btn-pill-sweep w-full sm:w-auto bg-[#2A6E60] text-[#F7EADE] px-8 py-4 rounded-full font-bold text-sm tracking-wide shadow-diffused flex items-center justify-center gap-3 transition-transform active:scale-95"
                data-cursor="SCOPE"
              >
                <Calculator className="w-4 h-4 text-[#FFB6A6]" />
                <span>Launch Project Estimator</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <a
                href="mailto:commissions@atelier-studio.design"
                className="w-full sm:w-auto bg-[#EFE0D3] hover:bg-[#E5D3C3] border border-[#D4BCAA] text-[#182326] px-6 py-4 rounded-full font-medium text-xs tracking-wider uppercase text-center transition-colors"
              >
                Direct Email Inquiry
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Estimator Drawer Modal */}
      <AnimatePresence>
        {isOpenEstimator && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 lg:p-10 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseEstimator}
              className="fixed inset-0 bg-[#182326]/60 backdrop-blur-md"
            />

            {/* Modal Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="relative bg-[#F7EADE] text-[#182326] rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl p-6 sm:p-10 z-10 border border-[#D4BCAA]"
            >
              {/* Close Button */}
              <button
                onClick={onCloseEstimator}
                className="sticky top-0 float-right z-20 p-2.5 bg-[#EFE0D3] hover:bg-[#2A6E60] text-[#182326] hover:text-[#F7EADE] rounded-full transition-colors border border-[#D4BCAA]"
                aria-label="Close Estimator"
              >
                <X className="w-5 h-5" />
              </button>

              {isSubmitted ? (
                <div className="py-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-[#2A6E60] text-[#F7EADE] mx-auto flex items-center justify-center mb-6 shadow-lg">
                    <Check className="w-8 h-8 font-bold" />
                  </div>
                  <h3 className="text-3xl font-serif-editorial text-[#182326] mb-3">
                    Commission Request Received!
                  </h3>
                  <p className="text-sm text-[#48595E] max-w-md mx-auto mb-8 font-sans-body">
                    Thank you, <strong className="text-[#2C6A94]">{clientName || 'Partner'}</strong>. Our founding partners will review your scope ({selectedServices.join(', ')}) and contact you at <strong className="text-[#2C6A94]">{clientEmail}</strong> within 24 hours.
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      onCloseEstimator();
                    }}
                    className="btn-pill-sweep bg-[#2A6E60] text-[#F7EADE] px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider"
                  >
                    Close Window
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#2C6A94] font-display mb-2">
                      <Calculator className="w-4 h-4 text-[#2A6E60]" />
                      <span>Interactive Commission Calculator</span>
                    </div>
                    <h3 className="text-3xl font-serif-editorial text-[#182326]">
                      Configure your project scope.
                    </h3>
                  </div>

                  {/* 1. Services Selection */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#48595E] mb-3 font-display">
                      1. Select Required Capabilities (Multiple Allowed)
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {availableServices.map((srv) => {
                        const isSelected = selectedServices.includes(srv);
                        return (
                          <button
                            key={srv}
                            type="button"
                            onClick={() => toggleService(srv)}
                            className={`p-3.5 rounded-xl text-left text-xs font-semibold tracking-wide transition-all flex items-center justify-between border ${
                              isSelected
                                ? 'bg-[#2A6E60] text-[#F7EADE] font-bold border-[#2A6E60] shadow-xs'
                                : 'bg-[#EFE0D3] text-[#48595E] border-[#D4BCAA] hover:bg-[#E5D3C3] hover:text-[#182326]'
                            }`}
                          >
                            <span>{srv}</span>
                            {isSelected && <Check className="w-4 h-4 text-[#F7EADE]" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 2. Budget Range */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#48595E] mb-3 font-display">
                      2. Estimated Investment Range
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {budgetOptions.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setBudgetRange(opt)}
                          className={`p-3 rounded-xl text-center text-xs font-semibold transition-all border ${
                            budgetRange === opt
                              ? 'bg-[#2C6A94] text-[#F7EADE] font-bold border-[#2C6A94]'
                              : 'bg-[#EFE0D3] text-[#48595E] border-[#D4BCAA] hover:bg-[#E5D3C3] hover:text-[#182326]'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 3. Timeline */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#48595E] mb-3 font-display">
                      3. Target Timeline
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {timelineOptions.map((tl) => (
                        <button
                          key={tl}
                          type="button"
                          onClick={() => setTimeline(tl)}
                          className={`p-3 rounded-xl text-center text-xs font-semibold transition-all border ${
                            timeline === tl
                              ? 'bg-[#2A6E60] text-[#F7EADE] font-bold border-[#2A6E60]'
                              : 'bg-[#EFE0D3] text-[#48595E] border-[#D4BCAA] hover:bg-[#E5D3C3] hover:text-[#182326]'
                          }`}
                        >
                          {tl}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Contact Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#48595E] mb-1.5 font-display">
                        Your Name / Title *
                      </label>
                      <input
                        type="text"
                        required
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="e.g. Maya Lin, Founder"
                        className="w-full px-4 py-3 bg-[#EFE0D3] border border-[#D4BCAA] rounded-xl text-sm text-[#182326] focus:outline-none focus:border-[#2A6E60]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#48595E] mb-1.5 font-display">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={clientEmail}
                        onChange={(e) => setClientEmail(e.target.value)}
                        placeholder="maya@company.com"
                        className="w-full px-4 py-3 bg-[#EFE0D3] border border-[#D4BCAA] rounded-xl text-sm text-[#182326] focus:outline-none focus:border-[#2A6E60]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#48595E] mb-1.5 font-display">
                      Brief Project Overview / Objectives
                    </label>
                    <textarea
                      rows={3}
                      value={projectDetails}
                      onChange={(e) => setProjectDetails(e.target.value)}
                      placeholder="Tell us about your brand goals, target launch dates, or key deliverables..."
                      className="w-full px-4 py-3 bg-[#EFE0D3] border border-[#D4BCAA] rounded-xl text-sm text-[#182326] focus:outline-none focus:border-[#2A6E60]"
                    />
                  </div>

                  {/* Summary Box & Submit */}
                  <div className="p-4 bg-[#EFE0D3] rounded-2xl border border-[#D4BCAA] flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-xs text-[#48595E] font-mono">
                      Selected: <strong className="text-[#2C6A94]">{selectedServices.length} Services</strong> ({budgetRange})
                    </div>
                    <button
                      type="submit"
                      className="btn-pill-sweep w-full sm:w-auto bg-[#2A6E60] text-[#F7EADE] px-7 py-3 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
                    >
                      <Send className="w-3.5 h-3.5 text-[#FFB6A6]" />
                      <span>Submit Proposal Inquiry</span>
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
