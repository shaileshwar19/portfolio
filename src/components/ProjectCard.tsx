import React, { useRef } from 'react';
import { motion, MotionValue, useTransform } from 'framer-motion';
import { GhostButton } from './GhostButton';

interface ProjectCardProps {
  num: string;
  category: string;
  title: string;
  description: string;
  images: string[];
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
  stickyTop: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  num,
  category,
  title,
  description,
  images,
  progress,
  range,
  targetScale,
  stickyTop,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Transform scale and opacity dynamically based on section scroll progress
  const scale = useTransform(progress, range, [1, targetScale]);
  
  return (
    <div
      ref={containerRef}
      className="w-full flex items-center justify-center min-h-[75vh] md:min-h-screen sticky"
      style={{ top: `${stickyTop}px` }}
    >
      <motion.div
        style={{
          scale,
          willChange: 'transform',
        }}
        className="w-full max-w-5xl rounded-[40px] md:rounded-[50px] border border-[#D7E2EA]/10 bg-[#121212]/95 backdrop-blur-2xl p-6 md:p-12 flex flex-col lg:flex-row gap-8 md:gap-12 shadow-3xl select-none"
      >
        {/* Left Side Info Panel */}
        <div className="flex flex-col justify-between w-full lg:w-[40%] text-left">
          <div>
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
              <span className="text-4xl md:text-6xl font-black text-[#D7E2EA]/10 font-mono tracking-tighter">
                {num}
              </span>
              <span className="text-[10px] md:text-xs font-semibold tracking-widest text-teal-400 uppercase bg-teal-400/10 px-3 py-1 rounded-full border border-teal-400/20">
                {category}
              </span>
            </div>

            <h3 className="text-2xl md:text-4xl font-extrabold uppercase text-[#D7E2EA] tracking-tight leading-none mb-4 md:mb-6">
              {title}
            </h3>

            <p className="text-sm md:text-base text-[#8E9CA6] leading-relaxed font-light mb-8">
              {description}
            </p>
          </div>

          <div>
            <GhostButton label="Explore Document" href="#" />
          </div>
        </div>

        {/* Right Side 3-Image Cinematic Grid */}
        <div className="w-full lg:w-[60%] grid grid-cols-3 gap-3 md:gap-4 h-[220px] sm:h-[300px] md:h-[380px]">
          {/* Main Large Image */}
          <div className="col-span-2 rounded-2xl md:rounded-3xl overflow-hidden relative group">
            <img
              src={images[0]}
              alt={`${title} design`}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 brightness-[0.8] group-hover:brightness-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-4 left-4 text-[8px] font-mono text-white/40 uppercase tracking-widest">
              GRID // ELEM_01
            </div>
          </div>

          {/* Double Column Stacked Right Images */}
          <div className="col-span-1 flex flex-col gap-3 md:gap-4">
            <div className="h-1/2 rounded-2xl md:rounded-3xl overflow-hidden relative group">
              <img
                src={images[1]}
                alt={`${title} detail 1`}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 brightness-[0.7]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-3 left-3 text-[8px] font-mono text-white/40 uppercase tracking-widest">
                SYS // L2
              </div>
            </div>
            
            <div className="h-1/2 rounded-2xl md:rounded-3xl overflow-hidden relative group">
              <img
                src={images[2]}
                alt={`${title} detail 2`}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 brightness-[0.7]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-3 left-3 text-[8px] font-mono text-white/40 uppercase tracking-widest">
                PRT // X3
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
