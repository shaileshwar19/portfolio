import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface MarqueeItem {
  title: string;
  tag: string;
  image: string;
}

interface MarqueeRowProps {
  items: MarqueeItem[];
  direction: 'left' | 'right';
}

export const MarqueeRow: React.FC<MarqueeRowProps> = ({ items, direction }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll position of the marquee container relative to viewport
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Calculate translation offset based on scroll progress
  // Row 1 goes left to right, Row 2 goes right to left
  const xTranslation = useTransform(
    scrollYProgress,
    [0, 1],
    direction === 'left' ? [150, -250] : [-250, 150]
  );

  return (
    <div 
      ref={containerRef} 
      className="w-full overflow-hidden py-4 select-none pointer-events-auto"
    >
      <motion.div 
        style={{ x: xTranslation, willChange: 'transform' }} 
        className="flex gap-6 w-max px-4"
      >
        {items.map((item, idx) => (
          <div
            key={idx}
            className="group relative w-[320px] h-[200px] md:w-[420px] md:h-[270px] rounded-2xl overflow-hidden bg-black/40 border border-white/5 flex-shrink-0 cursor-pointer shadow-2xl transition-all duration-500 hover:border-teal-500/30"
          >
            {/* Lazy loaded image with cinematic hover scaling */}
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-hover:brightness-[0.8] brightness-[0.6]"
            />

            {/* Dark vignette gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C] via-black/20 to-transparent" />
            
            {/* Glow accent overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-teal-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            {/* Technical labeling */}
            <div className="absolute bottom-5 left-5 right-5 flex flex-col gap-1 z-10">
              <span className="text-[10px] tracking-wider uppercase font-semibold text-teal-400">
                {item.tag}
              </span>
              <h4 className="text-[#D7E2EA] font-semibold text-lg md:text-xl tracking-tight leading-tight">
                {item.title}
              </h4>
            </div>

            {/* High-tech telemetry overlays */}
            <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded text-[8px] tracking-[0.2em] font-mono text-[#8E9CA6] uppercase border border-white/5">
              SYS-ACT // 0{idx + 1}
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
};
