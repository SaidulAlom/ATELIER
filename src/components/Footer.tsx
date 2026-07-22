import React, { useState, useEffect } from 'react';
import { ArrowUp, Mail, Sparkles, Heart, Copy, Check } from 'lucide-react';

export default function Footer() {
  const [stockholmTime, setStockholmTime] = useState('');
  const [tokyoTime, setTokyoTime] = useState('');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [copied, setCopied] = useState(false);

  const contactEmail = 'hello@atelier-studio.design';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    const updateClocks = () => {
      const now = new Date();
      setStockholmTime(
        now.toLocaleTimeString('en-GB', {
          timeZone: 'Europe/Stockholm',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      );
      setTokyoTime(
        now.toLocaleTimeString('en-GB', {
          timeZone: 'Asia/Tokyo',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      );
    };

    updateClocks();
    const timer = setInterval(updateClocks, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setNewsletterEmail('');
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#F7EADE] border-t border-[#D4BCAA] text-[#182326] pt-20 pb-12 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#D4BCAA]">
          {/* Brand Col */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-[#2A6E60] text-[#F7EADE] flex items-center justify-center font-display font-extrabold text-base">
                A
              </div>
              <span className="font-display font-extrabold tracking-widest text-lg text-[#182326]">ATELIER</span>
            </div>
            <p className="text-sm text-[#48595E] font-sans-body max-w-sm mb-5 leading-relaxed">
              Independent digital craft studio. Creating brand identities, 3D WebGL experiences, and spatial digital architecture.
            </p>

            {/* Click to Copy Email Utility */}
            <div className="mb-6 flex flex-col gap-2">
              <span className="text-[10px] uppercase font-mono tracking-widest text-[#48595E]">Direct Inquiry</span>
              <button
                onClick={handleCopyEmail}
                className="group flex items-center justify-between gap-3 px-3.5 py-2.5 bg-[#EFE0D3] hover:bg-[#E5D3C3] border border-[#D4BCAA] hover:border-[#2A6E60] text-[#182326] rounded-xl text-xs font-mono transition-all duration-300 w-fit"
                title="Click to copy studio contact email"
              >
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#2A6E60]" />
                  <span className="font-semibold text-[#182326]">{contactEmail}</span>
                </div>
                <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#E5D3C3] border border-[#D4BCAA] text-[10px] font-bold tracking-wider">
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-[#2A6E60]" />
                      <span className="text-[#2A6E60]">COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3 text-[#C85C48]" />
                      <span className="text-[#48595E] group-hover:text-[#C85C48]">COPY</span>
                    </>
                  )}
                </div>
              </button>
            </div>

            {/* Live Clocks */}
            <div className="flex flex-wrap items-center gap-6 text-xs font-mono text-[#48595E] bg-[#EFE0D3] p-3.5 rounded-2xl border border-[#D4BCAA] inline-flex">
              <div>
                <span className="text-[#2C6A94] font-bold">STOCKHOLM:</span> {stockholmTime || '18:44:00'}
              </div>
              <div className="h-3 w-px bg-[#D4BCAA]" />
              <div>
                <span className="text-[#2A6E60] font-bold">TOKYO:</span> {tokyoTime || '02:44:00'}
              </div>
            </div>
          </div>

          {/* Studio Links */}
          <div className="md:col-span-3 grid grid-cols-2 gap-6 text-xs">
            <div>
              <h4 className="font-display font-bold uppercase tracking-wider text-[#48595E] mb-3">
                Navigation
              </h4>
              <ul className="space-y-2.5 font-medium text-[#48595E]">
                <li><a href="#work" className="hover:text-[#2C6A94] transition-colors">Work</a></li>
                <li><a href="#services" className="hover:text-[#2C6A94] transition-colors">Capabilities</a></li>
                <li><a href="#process" className="hover:text-[#2C6A94] transition-colors">Process</a></li>
                <li><a href="#testimonials" className="hover:text-[#2C6A94] transition-colors">Clients</a></li>
                <li><a href="#about" className="hover:text-[#2C6A94] transition-colors">About</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-display font-bold uppercase tracking-wider text-[#48595E] mb-3">
                Social & Press
              </h4>
              <ul className="space-y-2.5 font-medium text-[#48595E]">
                <li><a href="https://instagram.com/atelier_craft" target="_blank" rel="noreferrer" className="hover:text-[#2C6A94] transition-colors">Instagram</a></li>
                <li><a href="https://twitter.com/atelier_craft" target="_blank" rel="noreferrer" className="hover:text-[#2C6A94] transition-colors">X / Twitter</a></li>
                <li><a href="https://linkedin.com/company/atelier-craft" target="_blank" rel="noreferrer" className="hover:text-[#2C6A94] transition-colors">LinkedIn</a></li>
                <li><a href="https://behance.net/atelier_craft" target="_blank" rel="noreferrer" className="hover:text-[#2C6A94] transition-colors">Behance</a></li>
                <li><a href="https://readcv.com/atelier_craft" target="_blank" rel="noreferrer" className="hover:text-[#2C6A94] transition-colors">Read.cv</a></li>
              </ul>
            </div>
          </div>

          {/* Newsletter Box */}
          <div className="md:col-span-4">
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-[#182326] mb-2">
              Studio Monograph
            </h4>
            <p className="text-xs text-[#48595E] font-sans-body mb-4">
              Subscribe to receive our quarterly release on 3D design trends, typography essays, and case studies.
            </p>

            {subscribed ? (
              <div className="p-3 bg-[#EFE0D3] text-[#2C6A94] rounded-xl text-xs font-semibold flex items-center gap-2 border border-[#2A6E60]">
                <Sparkles className="w-4 h-4 text-[#2A6E60]" />
                <span>Subscribed! Check your inbox for issue 04.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="enter email address"
                  className="w-full px-3.5 py-2.5 bg-[#EFE0D3] border border-[#D4BCAA] text-[#182326] rounded-xl text-xs focus:outline-none focus:border-[#2A6E60]"
                />
                <button
                  type="submit"
                  className="btn-pill-sweep bg-[#2A6E60] text-[#F7EADE] px-4 py-2.5 rounded-xl text-xs font-bold uppercase shrink-0"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#48595E] font-sans-body">
          <div className="flex items-center gap-1.5">
            <span>© {new Date().getFullYear()} Atelier Creative Studio AB. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-6">
            <span className="font-mono text-[#2C6A94]">SAND & SAGE LIGHT PALETTE</span>
            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-full bg-[#EFE0D3] hover:bg-[#2A6E60] text-[#182326] hover:text-[#F7EADE] transition-colors border border-[#D4BCAA] shadow-xs"
              aria-label="Scroll back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
