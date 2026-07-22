import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowUpRight, CheckCircle2, Sparkles, MapPin, Calendar, Tag } from 'lucide-react';
import { Project } from '../types';
import { useEstimator } from '../context/EstimatorContext';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const { openEstimator } = useEstimator();
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-10 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#101417]/80 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative bg-[#101417] border border-[#1E2A32] rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-soft-float z-10 p-6 sm:p-10 text-[#FFEBD3]"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="sticky top-0 float-right z-20 p-2.5 bg-[#1E2A32] hover:bg-[#9BCEC1] text-[#FFEBD3] hover:text-[#101417] rounded-full transition-colors shadow-xs"
            aria-label="Close Case Study Modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Category & Location Badges */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="bg-[#9BCEC1] text-[#101417] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider font-display">
              {project.category}
            </span>
            <span className="flex items-center gap-1.5 text-xs text-[#A6C1BE] font-medium bg-[#1E2A32]/50 px-3 py-1 rounded-full border border-[#1E2A32]">
              <MapPin className="w-3.5 h-3.5 text-[#67A2C5]" />
              {project.location}
            </span>
            <span className="flex items-center gap-1.5 text-xs text-[#A6C1BE] font-medium bg-[#1E2A32]/50 px-3 py-1 rounded-full border border-[#1E2A32]">
              <Calendar className="w-3.5 h-3.5 text-[#9BCEC1]" />
              {project.year}
            </span>
          </div>

          {/* Title & Tagline */}
          <h2 className="text-3xl sm:text-5xl font-serif-editorial text-[#FFEBD3] mb-3 leading-tight">
            {project.title}
          </h2>
          <p className="text-lg text-[#A6C1BE] font-sans-body mb-8 max-w-2xl font-normal leading-relaxed">
            {project.tagline}
          </p>

          {/* Hero Featured Image */}
          <div className="rounded-2xl overflow-hidden mb-10 border border-[#1E2A32] shadow-xs">
            <img
              src={project.image}
              alt={project.title}
              referrerPolicy="no-referrer"
              className="w-full h-[320px] sm:h-[420px] object-cover"
            />
          </div>

          {/* Impact Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 p-6 bg-[#1E2A32]/30 rounded-2xl border border-[#1E2A32]">
            {project.impactMetrics.map((metric, idx) => (
              <div key={idx} className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-display font-extrabold text-[#67A2C5]">
                  {metric.value}
                </span>
                <span className="text-xs text-[#A6C1BE] font-medium uppercase tracking-wider mt-1">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>

          {/* Challenge & Solution Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            <div className="p-6 bg-[#1E2A32]/20 rounded-2xl border border-[#1E2A32]">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#67A2C5] mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#67A2C5]" />
                The Challenge
              </h3>
              <p className="text-sm text-[#A6C1BE] leading-relaxed font-sans-body">
                {project.challenge}
              </p>
            </div>

            <div className="p-6 bg-[#1E2A32]/30 rounded-2xl border border-[#9BCEC1]/40">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#9BCEC1] mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#9BCEC1]" />
                Our Solution
              </h3>
              <p className="text-sm text-[#A6C1BE] leading-relaxed font-sans-body">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Secondary Visual Gallery */}
          {project.secondaryImages && project.secondaryImages.length > 0 && (
            <div className="mb-10">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#A6C1BE] mb-4 font-display">
                Visual Artifacts & Spatial Renders
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.secondaryImages.map((img, i) => (
                  <div key={i} className="rounded-xl overflow-hidden border border-[#1E2A32]">
                    <img
                      src={img}
                      alt={`${project.title} detail ${i}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-56 object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tags */}
          <div className="flex flex-wrap items-center gap-2 mb-10 pt-4 border-t border-[#1E2A32]">
            <Tag className="w-3.5 h-3.5 text-[#A6C1BE] mr-1" />
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-medium text-[#A6C1BE] bg-[#1E2A32]/50 border border-[#1E2A32] px-3 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Footer CTA */}
          <div className="p-6 bg-[#1E2A32] text-[#FFEBD3] rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 border border-[#9BCEC1]/30">
            <div>
              <h4 className="text-lg font-display font-bold">Have a similar project in mind?</h4>
              <p className="text-xs text-[#A6C1BE] mt-1">Let's build something enduring together.</p>
            </div>
            <button
              onClick={() => {
                onClose();
                openEstimator();
              }}
              className="btn-pill-sweep bg-[#9BCEC1] text-[#101417] px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FFB6A6]" />
              <span>Inquire for {project.client}</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
