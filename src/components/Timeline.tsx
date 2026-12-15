import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useMotionValueEvent } from 'motion/react';
import { Users, Car } from 'lucide-react';

// Image is 941 x 1671. Points trace the centre of the road (image pixel coords).
const W = 941;
const H = 1671;
const ROAD: [number, number][] = [
  [200, 175], [225, 300], [420, 410], [650, 480], [830, 580], [890, 720],
  [840, 850], [650, 920], [380, 960], [150, 1000], [50, 1100], [80, 1230],
  [250, 1330], [430, 1420], [560, 1520], [620, 1600],
];

// Smooth Catmull-Rom curve through the points.
const buildPath = (pts: [number, number][]) => {
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${c1[0]} ${c1[1]}, ${c2[0]} ${c2[1]}, ${p2[0]} ${p2[1]}`;
  }
  return d;
};

const CAR_W = 78;
const CAR_H = 139;

const RingsIcon = () => (
  <svg viewBox="0 0 32 20" className="w-8 h-5" fill="none" stroke="currentColor" strokeWidth="1.6">
    <circle cx="11" cy="10" r="7.5" />
    <circle cx="21" cy="10" r="7.5" />
  </svg>
);

const events = [
  { time: '10.00 AM', title: 'Arrival of Guests', Icon: () => <Users className="w-6 h-6" strokeWidth={1.5} />, pos: 'left-[11%] top-[19.5%]' },
  { time: '10.05 AM', title: 'Poruwa Ceremony', Icon: RingsIcon, pos: 'right-[3%] top-[37%]' },
  { time: '04.00 PM', title: 'Bride and Groom Departure', Icon: () => <Car className="w-6 h-6" strokeWidth={1.5} />, pos: 'left-[6%] top-[64%]' },
];

const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="relative px-3 py-2.5 sm:px-5 sm:py-4 text-center rounded-[1.25rem] bg-[#FBF5EA]/95 border-[1.5px] border-[#C9A24A] shadow-[0_6px_20px_rgba(120,80,20,0.25),inset_0_0_0_3px_#FBF5EA,inset_0_0_0_4px_rgba(201,162,74,0.55)]">
    <span className="absolute -top-[7px] left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 bg-[#FBF5EA] border-l-[1.5px] border-t-[1.5px] border-[#C9A24A]" />
    <span className="absolute -bottom-[7px] left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 bg-[#FBF5EA] border-r-[1.5px] border-b-[1.5px] border-[#C9A24A]" />
    {children}
  </div>
);

export const Timeline: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const d = useMemo(() => buildPath(ROAD), []);
  const [car, setCar] = useState({ x: ROAD[0][0], y: ROAD[0][1], a: 150 });

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start 0.75', 'end 0.6'] });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 22, mass: 0.4 });

  const place = (p: number) => {
    const path = pathRef.current;
    if (!path) return;
    const len = path.getTotalLength();
    const t = Math.min(Math.max(p, 0), 1) * len;
    const pt = path.getPointAtLength(t);
    const ahead = path.getPointAtLength(Math.min(t + 2, len));
    const behind = path.getPointAtLength(Math.max(t - 2, 0));
    // Car image faces up, so add 90deg to the travel direction.
    const a = (Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180) / Math.PI + 90;
    setCar({ x: pt.x, y: pt.y, a });
  };

  useEffect(() => place(progress.get()), []);
  useMotionValueEvent(progress, 'change', place);

  return (
    <section aria-label="Wedding Timeline" id="timeline" className="relative w-full flex justify-center py-12 sm:py-16 px-0 sm:px-6 bg-transparent">
      <div className="w-full max-w-[560px]">
        <div className="text-center mb-8 px-4">
          <h2 className="text-5xl sm:text-6xl font-display text-[#91763A] tracking-tight" style={{ textShadow: '0 2px 10px rgba(255,255,255,0.9)' }}>Timeline</h2>
          <div className="flex items-center justify-center mt-4 opacity-80" aria-hidden="true">
            <div className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#A68846]" />
            <svg width="9" height="9" viewBox="0 0 9 9" fill="none" className="mx-4">
              <polygon points="4.5,0 9,4.5 4.5,9 0,4.5" fill="#A68846" />
            </svg>
            <div className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#A68846]" />
          </div>
        </div>

        <div ref={sectionRef} className="relative w-full sm:rounded-3xl overflow-hidden shadow-[0_25px_60px_rgba(120,80,20,0.25)]" style={{ aspectRatio: `${W} / ${H}` }}>
          <img src="/Ramadia Grand Hotel Garden Sunset.png" alt="Ramadia Grand Hotel garden path" className="absolute inset-0 w-full h-full" loading="lazy" />

          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
            <path ref={pathRef} d={d} fill="none" stroke="none" />
            <g transform={`translate(${car.x} ${car.y}) rotate(${car.a})`}>
              <ellipse cx="4" cy="8" rx={CAR_W / 2} ry={CAR_H / 2} fill="rgba(60,30,0,0.25)" style={{ filter: 'blur(6px)' }} />
              <image href="/Top-Down Vintage Wedding Car.png" x={-CAR_W / 2} y={-CAR_H / 2} width={CAR_W} height={CAR_H} />
            </g>
          </svg>

          {events.map(({ time, title, Icon, pos }, i) => (
            <motion.div
              key={title}
              className={`absolute w-[40%] ${pos}`}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
            >
              <Frame>
                <div className="flex justify-center text-[#7A5A1E] mb-0.5"><Icon /></div>
                <p className="font-serif font-bold text-[#5C3F12] leading-tight" style={{ fontSize: 'clamp(1.1rem, 5.2vw, 1.9rem)' }}>{time}</p>
                <p className="font-serif text-[#5C3F12] leading-snug" style={{ fontSize: 'clamp(0.8rem, 3.6vw, 1.3rem)' }}>{title}</p>
              </Frame>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
