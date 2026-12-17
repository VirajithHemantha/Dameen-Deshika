import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

const P = '/pre/WhatsApp Image 2026-12-07 at ';
const images = [
  { src: '/WhatsApp Image 2026-12-15 at 15.24.13.jpeg', w: 'w-[78%] sm:w-[36%]', rot: -5, mRot: 0, cls: 'z-10 self-start sm:self-auto' },
  { src: `${P}12.27.00.jpeg`, w: 'w-[86%] sm:w-[46%]', rot: 4, mRot: 0, cls: 'z-20 -mt-5 sm:mt-14 self-end sm:self-auto sm:-ml-10' },
  { src: `${P}12.28.47.jpeg`, w: 'w-[80%] sm:w-[38%]', rot: 3, mRot: 0, cls: 'z-30 -mt-5 sm:-mt-16 self-start sm:self-auto sm:ml-[6%]' },
  { src: `${P}12.27.24.jpeg`, w: 'w-[76%] sm:w-[33%]', rot: -4, mRot: 0, cls: 'z-40 -mt-5 sm:-mt-4 self-end sm:self-auto sm:-ml-6' },
];

const useIsMobile = () => {
  const [m, setM] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 639px)').matches);
  useEffect(() => {
    const q = window.matchMedia('(max-width: 639px)');
    const on = () => setM(q.matches);
    q.addEventListener('change', on);
    return () => q.removeEventListener('change', on);
  }, []);
  return m;
};

export const Gallery: React.FC = () => {
  const isMobile = useIsMobile();

  return (
    <section id="gallery" aria-label="Gallery" className="relative py-20 sm:py-28 px-4 sm:px-6 bg-transparent">
      <div className="relative mx-auto max-w-5xl">
        <motion.div
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="uppercase tracking-[0.35em] text-[11px] font-bold text-[#91763A] mb-3" style={{ textShadow: '0 0 12px rgba(255,255,255,1)' }}>
            Moments of Love
          </p>
          <h2 className="font-display text-5xl sm:text-6xl text-[#91763A]" style={{ textShadow: '0 2px 10px rgba(255,255,255,0.9)' }}>
            Our Gallery
          </h2>
          <div className="flex items-center justify-center mt-4 opacity-80" aria-hidden="true">
            <div className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#A68846]" />
            <svg width="9" height="9" viewBox="0 0 9 9" fill="none" className="mx-4">
              <polygon points="4.5,0 9,4.5 4.5,9 0,4.5" fill="#A68846" />
            </svg>
            <div className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#A68846]" />
          </div>
        </motion.div>

        <div className="relative flex flex-col sm:flex-row sm:flex-wrap sm:justify-center sm:items-start px-2 sm:px-0">
          {images.map((img, i) => (
            <motion.div
              key={img.src}
              className={`relative block ${img.w} ${img.cls} bg-[#FFFDF8] p-2.5 sm:p-3 pb-7 sm:pb-10 shadow-[0_18px_40px_rgba(60,40,10,0.22)] hover:!z-50 transition-shadow duration-500 hover:shadow-[0_25px_60px_rgba(60,40,10,0.32)]`}
              initial={{ opacity: 0, y: 40, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: isMobile ? img.mRot : img.rot }}
              whileHover={isMobile ? undefined : { rotate: 0, scale: 1.04 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <img src={img.src} alt="Dameen and Deshika" loading="lazy" className="block w-full h-auto" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
