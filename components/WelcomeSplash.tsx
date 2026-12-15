import React, { useState, useEffect, useCallback } from 'react';
import { HERO_IMAGES } from '../constants';

interface WelcomeSplashProps {
  onEnter: () => void;
  isDarkMode: boolean;
}

const WelcomeSplash: React.FC<WelcomeSplashProps> = ({ onEnter }) => {
  const [mounted, setMounted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [logoLoaded, setLogoLoaded] = useState(false);

  const triggerExit = useCallback(() => {
    setIsExiting((prev) => {
      if (prev) return prev;
      return true;
    });
  }, []);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Preload primary hero image while loading screen displays
    if (HERO_IMAGES[0]) {
      const preloadImg = new Image();
      preloadImg.referrerPolicy = 'no-referrer';
      preloadImg.src = HERO_IMAGES[0];
    }

    const mountTimer = window.setTimeout(() => setMounted(true), 40);

    if (prefersReducedMotion) {
      setProgress(100);
      const quickTimer = window.setTimeout(() => onEnter(), 600);
      return () => {
        window.clearTimeout(mountTimer);
        window.clearTimeout(quickTimer);
      };
    }

    // Smooth non-blocking progress indicator (completes in ~2.4s, max 3.2s)
    const start = performance.now();
    const duration = 2400;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      // Ease-out curve
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);

    const autoExitTimer = window.setTimeout(() => {
      setProgress(100);
      triggerExit();
    }, 2700);

    const completionTimer = window.setTimeout(() => {
      onEnter();
    }, 3400);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(mountTimer);
      window.clearTimeout(autoExitTimer);
      window.clearTimeout(completionTimer);
    };
  }, [onEnter, triggerExit]);

  const handleEnterClick = () => {
    setProgress(100);
    triggerExit();
    window.setTimeout(() => {
      onEnter();
    }, 650);
  };

  return (
    <div
      role="dialog"
      aria-label="Ecrã de boas-vindas Avaeventos"
      className={`fixed inset-0 z-[1000] flex flex-col items-center justify-center overflow-hidden transition-all duration-700 ease-out bg-[#080808] ${
        isExiting ? 'opacity-0 scale-[1.03] pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Subtle Ambient Gold Radial Backdrop */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,160,89,0.10)_0%,transparent_65%)]" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-lg flex flex-col items-center">
        {/* Official Brand Crest / Logo */}
        <div
          className={`mb-8 w-28 h-28 rounded-full border border-gold/40 flex items-center justify-center bg-black/50 backdrop-blur-md transition-all duration-1000 transform shadow-[0_0_50px_rgba(197,160,89,0.18)] overflow-hidden p-3 ${
            mounted ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
          }`}
        >
          <img
            src="https://i.imgur.com/GWHQ6Y2.png"
            alt="Avaeventos"
            referrerPolicy="no-referrer"
            onLoad={() => setLogoLoaded(true)}
            className={`w-full h-full object-contain brightness-125 contrast-125 transition-opacity duration-500 ${
              logoLoaded ? 'opacity-100' : 'opacity-0 absolute'
            }`}
          />
          {!logoLoaded && (
            <span className="font-serif text-gold text-4xl font-extrabold tracking-widest leading-none select-none">
              A
            </span>
          )}
        </div>

        {/* Brand Identity & Progress */}
        <div
          className={`space-y-4 transition-all duration-1000 delay-150 transform ${
            mounted ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
        >
          <span className="text-gold uppercase tracking-[0.35em] font-bold text-[11px] block">
            A preparar a experiência
          </span>
          <h1 className="text-4xl md:text-6xl font-black tracking-[0.15em] text-white font-serif leading-none select-none">
            AVA<span className="text-gold">EVENTOS</span>
          </h1>

          {/* Smooth Progress Bar + Percentage */}
          <div className="w-48 mx-auto pt-3 pb-1">
            <div className="relative h-[2px] w-full bg-white/10 overflow-hidden rounded-full">
              <div
                className="h-full bg-gradient-to-r from-amber-500 via-gold to-amber-400 transition-[width] duration-150 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex items-center justify-between mt-2 text-[10px] font-semibold tracking-[0.2em] text-gray-400 tabular-nums">
              <span>CURADORIA DE LUXO</span>
              <span className="text-gold">{progress}%</span>
            </div>
          </div>

          <p className="text-gray-400 font-light text-sm md:text-base max-w-sm mx-auto italic leading-relaxed">
            "A arte de conceber casamentos extraordinários, banquetes premium e eventos inesquecíveis em Angola."
          </p>
        </div>

        {/* Immediate Entry Button */}
        <div
          className={`mt-10 transition-all duration-1000 delay-300 transform ${
            mounted ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
        >
          <button
            type="button"
            onClick={handleEnterClick}
            className="group relative inline-flex items-center gap-3 px-10 py-4 overflow-hidden rounded-full font-bold uppercase text-[11px] tracking-[0.25em] text-white bg-transparent border border-gold/50 transition-all duration-300 hover:bg-gold hover:border-gold hover:text-black shadow-[0_0_25px_rgba(197,160,89,0.18)] active:scale-95 cursor-pointer"
          >
            <span>Entrar Agora</span>
            <svg
              className="w-4 h-4 text-gold group-hover:text-black transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </div>

      <div
        className={`absolute bottom-7 text-center transition-opacity duration-1000 z-10 ${
          mounted ? 'opacity-50' : 'opacity-0'
        }`}
      >
        <span className="text-[9px] text-gray-400 tracking-[0.3em] uppercase block">
          Luanda · Decoração & Eventos Exclusivos
        </span>
      </div>
    </div>
  );
};

export default WelcomeSplash;
