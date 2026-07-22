import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles } from 'lucide-react';

interface PreloaderProps {
  onComplete?: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    // Lock scroll during preloader
    document.body.style.overflow = 'hidden';

    // Wait for fonts & progress counter
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 12) + 6;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);

        // Ensure document.fonts ready
        if ('fonts' in document) {
          document.fonts.ready.then(() => {
            setTimeout(() => {
              setIsFinished(true);
              document.body.style.overflow = '';
              if (onComplete) onComplete();
            }, 300);
          });
        } else {
          setTimeout(() => {
            setIsFinished(true);
            document.body.style.overflow = '';
            if (onComplete) onComplete();
          }, 300);
        }
      }
      setProgress(currentProgress);
    }, 60);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = '';
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[9999] bg-[#F7EADE] text-[#182326] flex flex-col justify-between p-8 sm:p-12 select-none"
        >
          {/* Paper Grain Overlay */}
          <div className="grain-overlay pointer-events-none opacity-40" />

          {/* Top Bar Info */}
          <div className="flex items-center justify-between text-xs font-mono text-[#48595E]">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#C85C48] animate-ping" />
              <span className="font-bold text-[#2C6A94] tracking-widest uppercase">
                ATELIER C/O 2026
              </span>
            </div>
            <div className="hidden sm:block text-right tracking-widest">
              59.3293° N, 18.0686° E [STHLM] — 35.6762° N, 139.6503° E [TYO]
            </div>
          </div>

          {/* Center Brand Wordmark */}
          <div className="flex flex-col items-center justify-center my-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="flex flex-col items-center text-center gap-4"
            >
              {/* Minimalist Geometric Emblem */}
              <div className="w-12 h-12 rounded-full border border-[#2A6E60]/60 flex items-center justify-center bg-[#EFE0D3] shadow-diffused">
                <Sparkles className="w-5 h-5 text-[#C85C48] animate-spin-slow" />
              </div>

              {/* Wordmark */}
              <h1 className="text-5xl sm:text-7xl font-serif-editorial tracking-tight text-[#182326]">
                ATELIER
              </h1>

              <p className="text-xs font-mono uppercase tracking-[0.3em] text-[#48595E]">
                Digital Craft & Spatial Architecture
              </p>
            </motion.div>
          </div>

          {/* Bottom Bar Progress */}
          <div className="w-full max-w-xl mx-auto space-y-3">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-[#48595E] uppercase tracking-wider">
                Initializing Assets & Shaders
              </span>
              <span className="text-[#2C6A94] font-bold">{progress}%</span>
            </div>

            {/* Tactile Progress Bar */}
            <div className="w-full h-1.5 bg-[#E5D3C3] rounded-full overflow-hidden relative border border-[#D4BCAA]">
              <motion.div
                className="h-full bg-[#2A6E60]"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'linear' }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
