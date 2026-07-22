import React from 'react';
import { CLIENT_LOGOS } from '../data/portfolioData';

export default function ClientLogos() {
  return (
    <section className="py-12 bg-[#EFE0D3]/50 border-y border-[#D4BCAA] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-6">
          <p className="text-[11px] uppercase tracking-widest font-bold text-[#2C6A94] font-display">
            PARTNERING WITH VISIONARY CREATORS & BRANDS GLOBALLY
          </p>
        </div>

        {/* Client Logos Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-6 sm:gap-8 items-center justify-items-center">
          {CLIENT_LOGOS.map((client) => (
            <div
              key={client.name}
              className="group flex flex-col items-center justify-center py-3 px-4 rounded-xl hover:bg-[#E5D3C3] transition-all duration-300 w-full text-center cursor-default"
            >
              <span className="font-display font-extrabold text-sm sm:text-base tracking-widest text-[#48595E] group-hover:text-[#182326] group-hover:scale-105 transition-all duration-300">
                {client.name}
              </span>
              <span className="text-[9px] uppercase tracking-wider text-[#2A6E60] font-mono mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                {client.industry}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
