import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';
import SoundscapeToggle from './SoundscapeToggle';

import { useEstimator } from '../context/EstimatorContext';

export default function Navbar() {
  const { openEstimator } = useEstimator();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Featured Work', href: '#work' },
    { name: 'Capabilities', href: '#services' },
    { name: 'Process', href: '#process' },
    { name: 'Clients', href: '#testimonials' },
    { name: 'About Studio', href: '#about' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'py-3.5 bg-[#F7EADE]/90 backdrop-blur-md shadow-diffused border-b border-[#D4BCAA]'
          : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
        {/* Studio Logo */}
        <a href="#" className="group flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#EFE0D3] border border-[#D4BCAA] text-[#2C6A94] flex items-center justify-center font-display font-extrabold text-lg group-hover:bg-[#2A6E60] group-hover:text-[#F7EADE] transition-colors duration-300">
            A
          </div>
          <div className="flex flex-col">
            <span className="font-display font-extrabold tracking-wider text-lg text-[#182326] group-hover:text-[#2C6A94] transition-colors">
              ATELIER
            </span>
            <span className="text-[10px] tracking-widest text-[#48595E] uppercase font-sans-body">
              Digital Craft Studio
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-semibold text-[#48595E] hover:text-[#182326] hover-underline-draw transition-colors py-1"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right CTA Actions */}
        <div className="hidden md:flex items-center gap-4">
          <SoundscapeToggle />

          <button
            onClick={openEstimator}
            className="btn-pill-sweep text-xs font-bold uppercase tracking-wider bg-[#2A6E60] text-[#F7EADE] hover:text-[#F7EADE] px-5 py-2.5 rounded-full flex items-center gap-2 shadow-xs transition-transform active:scale-95"
            data-cursor="INQUIRE"
            title="Press 'E' to open estimator"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#FFB6A6]" />
            <span>Start Project</span>
            <span className="hidden lg:inline-block text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#F7EADE]/20 text-[#F7EADE] font-bold border border-[#F7EADE]/20">
              E
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-full text-[#182326] bg-[#EFE0D3] border border-[#D4BCAA] hover:bg-[#E5D3C3] transition-colors"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6 text-[#2C6A94]" /> : <Menu className="w-6 h-6 text-[#2C6A94]" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[65px] bg-[#F7EADE] border-b border-[#D4BCAA] shadow-2xl p-6 flex flex-col gap-5 animate-fade-in z-40">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-display font-semibold text-[#182326] hover:text-[#2C6A94] transition-colors py-1 border-b border-[#D4BCAA]/60 flex items-center justify-between"
              >
                <span>{link.name}</span>
                <ArrowUpRight className="w-4 h-4 text-[#2A6E60]" />
              </a>
            ))}
          </nav>
          <div className="pt-2 flex flex-col gap-3">
            <div className="flex items-center justify-between px-1">
              <span className="text-xs text-[#48595E] uppercase font-mono">Ambient Audio</span>
              <SoundscapeToggle />
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openEstimator();
              }}
              className="w-full btn-pill-sweep bg-[#2A6E60] text-[#F7EADE] font-bold py-3 rounded-full text-center text-sm flex items-center justify-center gap-2 shadow-sm"
            >
              <Sparkles className="w-4 h-4 text-[#FFB6A6]" />
              <span>Start Project Inquiry</span>
            </button>
            <div className="text-center text-xs text-[#48595E] pt-2 font-mono">
              Stockholm · Tokyo · London
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
