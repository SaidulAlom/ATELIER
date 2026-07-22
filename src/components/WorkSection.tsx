import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Filter, Sparkles, Eye } from 'lucide-react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { Project } from '../types';
import CaseStudyModal from './CaseStudyModal';

import { useEstimator } from '../context/EstimatorContext';

interface WorkSectionProps {}

interface ProjectCardProps {
  project: Project;
  index: number;
  onSelectProject: (p: Project) => void;
}

// 3D Tilt Card Component
const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  onSelectProject,
}) => {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Soft 3D tilt calculation (max 10 degrees)
    const rotateXValue = ((y - centerY) / centerY) * -8;
    const rotateYValue = ((x - centerX) / centerX) * 8;

    setRotateX(rotateXValue);
    setRotateY(rotateYValue);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setIsHovered(false);
  };

  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-20 lg:mb-32 ${
        isEven ? '' : 'lg:flex-row-reverse'
      }`}
    >
      {/* Asymmetric Image Block with 3D Tilt & Duotone Overlay */}
      <div
        className={`lg:col-span-7 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}
        style={{ perspective: 1000 }}
      >
        <div
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={handleMouseLeave}
          onClick={() => onSelectProject(project)}
          className="relative group rounded-3xl overflow-hidden cursor-pointer shadow-diffused border border-[#D4BCAA] transition-transform duration-200 ease-out bg-[#EFE0D3]"
          style={{
            transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${
              isHovered ? 1.02 : 1
            }, ${isHovered ? 1.02 : 1}, 1)`,
            transformStyle: 'preserve-3d',
          }}
          data-cursor="CASE STUDY"
        >
          {/* Main Image */}
          <div className="relative aspect-[4/3] sm:aspect-[16/10] overflow-hidden">
            <img
              src={project.image}
              alt={project.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
            />

            {/* Teal/Pine Duotone Hover Overlay */}
            <div
              className="absolute inset-0 transition-opacity duration-500 opacity-0 group-hover:opacity-100 pointer-events-none"
              style={{
                background: `linear-gradient(135deg, rgba(239, 224, 211, 0.3) 0%, rgba(42, 110, 96, 0.4) 100%)`,
                mixBlendMode: 'multiply',
              }}
            />

            {/* Floating Quick Action Badge */}
            <div className="absolute bottom-6 right-6 z-10 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
              <span className="bg-[#2A6E60] text-[#F7EADE] px-4 py-2 rounded-full text-xs font-bold tracking-wider uppercase flex items-center gap-2 shadow-lg">
                <Eye className="w-3.5 h-3.5 text-[#FFB6A6]" />
                <span>View Case Study</span>
              </span>
            </div>

            {/* Client Pill */}
            <div className="absolute top-6 left-6 z-10">
              <span className="bg-[#EFE0D3]/90 backdrop-blur-md text-[#2C6A94] px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-xs border border-[#D4BCAA]">
                {project.client}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Text Info Block */}
      <div className={`lg:col-span-5 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
        <div className="flex items-center gap-3 mb-3">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#2C6A94] font-display">
            {project.category}
          </span>
          <span className="text-xs font-mono text-[#48595E]">/ {project.year}</span>
        </div>

        <h3
          onClick={() => onSelectProject(project)}
          className="text-3xl sm:text-4xl font-serif-editorial text-[#182326] hover:text-[#2C6A94] transition-colors cursor-pointer mb-4 leading-tight"
        >
          {project.title}
        </h3>

        <p className="text-base text-[#48595E] font-sans-body leading-relaxed mb-6">
          {project.description}
        </p>

        {/* Key Highlight Metric */}
        {project.impactMetrics?.[0] && (
          <div className="p-4 bg-[#EFE0D3] rounded-2xl border border-[#D4BCAA] inline-block mb-6 shadow-xs">
            <div className="text-2xl font-display font-extrabold text-[#2C6A94]">
              {project.impactMetrics[0].value}
            </div>
            <div className="text-xs text-[#48595E] uppercase tracking-wider font-medium mt-0.5">
              {project.impactMetrics[0].label}
            </div>
          </div>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-8">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs text-[#182326] bg-[#EFE0D3] px-3 py-1 rounded-full font-medium border border-[#D4BCAA]"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action Link */}
        <button
          onClick={() => onSelectProject(project)}
          className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#182326] hover:text-[#2A6E60] hover-underline-draw transition-colors py-1 group"
        >
          <span>Read Full Case Study</span>
          <ArrowUpRight className="w-4 h-4 text-[#2A6E60] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
}

export default function WorkSection({}: WorkSectionProps) {
  const { openEstimator } = useEstimator();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = ['All', 'Digital Products', 'Brand Identity', '3D & Spatial', 'Editorial'];

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === activeCategory);

  return (
    <section id="work" className="py-24 lg:py-36 bg-[#F7EADE] relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#2C6A94] font-display mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#2A6E60]" />
              <span>Selected Portfolio 2024–2026</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif-editorial text-[#182326]">
              Crafted with intention.
            </h2>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 bg-[#EFE0D3] p-1.5 rounded-full border border-[#D4BCAA]">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all ${
                  activeCategory === cat
                    ? 'bg-[#2A6E60] text-[#F7EADE] font-bold shadow-xs'
                    : 'text-[#48595E] hover:text-[#182326] hover:bg-[#E5D3C3]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects List */}
        <div>
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onSelectProject={(p) => setSelectedProject(p)}
            />
          ))}
        </div>

        {/* Bottom Commission Prompt */}
        <div className="mt-16 p-8 sm:p-12 bg-[#EFE0D3] rounded-3xl border border-[#D4BCAA] flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left shadow-diffused">
          <div>
            <h3 className="text-2xl font-serif-editorial text-[#182326] mb-2">
              Looking for tailored digital architecture?
            </h3>
            <p className="text-sm text-[#48595E]">
              We take on a limited number of high-impact brand and product commissions per quarter.
            </p>
          </div>
          <button
            onClick={openEstimator}
            className="btn-pill-sweep bg-[#2A6E60] text-[#F7EADE] px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 shrink-0 shadow-diffused"
          >
            <span>Request Proposal</span>
            <ArrowUpRight className="w-4 h-4 text-[#FFB6A6]" />
          </button>
        </div>
      </div>

      {/* Case Study Modal */}
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenEstimator={openEstimator}
      />
    </section>
  );
}
