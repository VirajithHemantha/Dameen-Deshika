import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

const P = '/pre/WhatsApp Image 2026-12-07 at ';
const images = [
  { src: `${P}12.26.38.jpeg`, cls: 'col-span-2 md:col-span-1 md:row-span-2', pos: 'object-top' },
  { src: `${P}12.27.24.jpeg`, cls: 'md:col-span-2', pos: 'object-center' },
  { src: `${P}12.27.00.jpeg`, cls: '', pos: 'object-center' },
  { src: `${P}12.28.47.jpeg`, cls: 'col-span-2 md:col-span-1', pos: 'object-top' },
];

export const Gallery: React.FC = () => {
  const [active, setActive] = useState<string | null>(null);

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

        <div className="columns-1 sm:columns-2 gap-4 sm:gap-6">
          {images.map((img, i) => (
            <motion.button
              key={img.src}
              type="button"
              onClick={() => setActive(img.src)}
              className="group relative block w-full mb-4 sm:mb-6 break-inside-avoid overflow-hidden rounded-2xl p-1.5 bg-white/70 border border-[#A68846]/30 shadow-[0_15px_40px_rgba(0,0,0,0.08)]"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
            >
              <div className="relative w-full overflow-hidden rounded-xl">
                <img
                  src={img.src}
                  alt="Dameen and Deshika"
                  loading="lazy"
                  className={`block w-full h-auto`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute inset-2 border border-white/0 group-hover:border-white/60 rounded-lg transition-colors duration-500" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <button className="absolute top-5 right-5 text-white/80 hover:text-white" aria-label="Close">
              <X className="w-8 h-8" />
            </button>
            <motion.img
              src={active}
              alt="Dameen and Deshika"
              className="max-h-[90vh] max-w-full rounded-xl shadow-2xl border-4 border-white/90"
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.92 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
