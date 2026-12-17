import React from 'react';
import { motion } from 'motion/react';
import { useGuestName } from '../guest';

export const HeroContent: React.FC = () => {
  const guestName = useGuestName();

  return (
    <section aria-label="Hero — Save the Date" className="relative min-h-[100dvh] w-full overflow-hidden flex items-center justify-center bg-[#111111]">
      <div className="absolute inset-0 w-full h-full">
        <picture className="w-full h-full block">
          <source media="(max-width: 768px)" srcSet="/Elegant Calla Lily Gold Filigree Background.png" />
          <img 
            src="/Elegant Calla Lily Gold Filigree Background.png" 
            alt="Wedding Background" 
            className="w-full h-full absolute inset-0 object-cover object-left" 
            loading="eager" 
            decoding="async" 
            fetchpriority="high" 
          />
        </picture>
        {/* Light green tint, matches the global background */}
        <div className="absolute inset-0 bg-[#F1F7E4] mix-blend-multiply" />
        <div 
          className="absolute inset-0" 
          style={{
            background: `linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0) 60%, rgba(255,255,255,0.7) 100%)`
          }} 
        />
      </div>
      <motion.div 
        className="relative z-10 w-full flex justify-end px-8 md:px-[15vw] lg:px-[20vw] pt-20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <h1 className="flex flex-col items-center gap-3">
          {guestName && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="mb-8 flex flex-col items-center"
            >
              <span className="text-[#111111] uppercase tracking-widest text-xs sm:text-sm font-extrabold mb-3 bg-white/60 px-4 py-1 rounded-full backdrop-blur-sm border border-white/50 shadow-sm">We cordially invite</span>
              <span className="text-xl sm:text-3xl md:text-4xl font-serif text-[#111111] text-center px-4 leading-tight" style={{ textShadow: "0 0 20px rgba(255,255,255,1), 0 0 10px rgba(255,255,255,0.9)" }}>
                {guestName}
              </span>
              <span className="mt-3 text-sm sm:text-lg font-serif italic text-[#111111] text-center px-4" style={{ textShadow: "0 0 12px rgba(255,255,255,1)" }}>
                to celebrate our special day with us
              </span>
            </motion.div>
          )}
          <span className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif tracking-[0.15em] text-[#B8942A] uppercase drop-shadow-[0_1px_1px_rgba(0,0,0,0.15)]">
            DAMEEN
          </span>
          <div className="flex items-center gap-3 opacity-90">
            <div className="h-[1px] w-8 sm:w-16 bg-[#111111]"></div>
            <span className="text-2xl sm:text-4xl font-display italic text-[#111111] lowercase tracking-widest px-2">
              and
            </span>
            <div className="h-[1px] w-8 sm:w-16 bg-[#111111]"></div>
          </div>
          <span className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif tracking-[0.15em] text-[#B8942A] uppercase drop-shadow-[0_1px_1px_rgba(0,0,0,0.15)]">
            DESHIKA
          </span>
        </h1>
      </motion.div>
      <motion.div 
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5" 
        aria-hidden="true"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 1, repeat: Infinity, repeatType: "reverse" }}
      >
        <div className="w-px h-7" style={{ background: "linear-gradient(180deg, transparent, rgba(184,148,42,0.5))" }} />
        <div>
          <svg width="14" height="8" viewBox="0 0 14 8" fill="none">
            <path d="M1 1L7 7L13 1" stroke="#B8942A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.75" />
          </svg>
        </div>
      </motion.div>
    </section>
  );
};
