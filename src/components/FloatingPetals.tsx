import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface Petal {
  id: number;
  src: string;
  x: number;
  size: number;
  rotation: number;
  spin: number;
  duration: number;
  delay: number;
  drift: number;
}

export const FloatingPetals: React.FC = () => {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    const newPetals = Array.from({ length: 8 }).map((_, i) => {
      // Every third flower is the full stem; the rest are single blooms
      const isStem = i % 3 === 2;
      return {
        id: i,
        src: isStem ? '/lily-stem.webp' : '/lily-petal.webp',
        x: Math.random() * 100,
        size: isStem ? Math.random() * 8 + 22 : Math.random() * 6 + 12,
        rotation: isStem ? Math.random() * 60 - 30 : Math.random() * 360,
        spin: (isStem ? 180 : 360) * (Math.random() < 0.5 ? -1 : 1),
        duration: Math.random() * 15 + 15,
        delay: Math.random() * 20,
        drift: Math.random() * 40 - 20,
      };
    });
    setPetals(newPetals);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-40">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute"
          initial={{
            x: `${petal.x}vw`,
            y: '-10vh',
            rotate: petal.rotation,
            opacity: 0
          }}
          animate={{
            y: '110vh',
            x: `${petal.x + petal.drift}vw`,
            rotate: petal.rotation + petal.spin,
            opacity: [0, 0.95, 0.95, 0]
          }}
          transition={{
            duration: petal.duration,
            repeat: Infinity,
            delay: petal.delay,
            ease: "linear"
          }}
        >
          <img
            src={petal.src}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="block max-w-none"
            style={{
              height: petal.size,
              width: 'auto',
              // Soft shadow keeps the white blooms visible on the ivory background
              filter: 'drop-shadow(0 1px 2px rgba(60, 50, 30, 0.35))'
            }}
          />
        </motion.div>
      ))}
    </div>
  );
};
