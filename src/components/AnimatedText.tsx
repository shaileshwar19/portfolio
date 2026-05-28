import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({ text, className = '' }) => {
  const containerRef = useRef<HTMLParagraphElement>(null);
  
  // Track scroll position of the text block
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const chars = text.split('');
  const totalChars = chars.length;

  return (
    <p 
      ref={containerRef} 
      className={`relative leading-relaxed select-none ${className}`}
    >
      {/* Invisible placeholder to reserve exact layout footprint */}
      <span className="opacity-0 select-none pointer-events-none" aria-hidden="true">
        {text}
      </span>

      {/* Absolute layering overlay that aligns characters exactly */}
      <span className="absolute inset-0 flex flex-wrap select-none pointer-events-none">
        {chars.map((char, index) => {
          const start = index / totalChars;
          const end = Math.min(1, (index + 4) / totalChars); // slight overlap for smoothness
          return (
            <Char 
              key={index} 
              char={char} 
              progress={scrollYProgress} 
              range={[start, end]} 
            />
          );
        })}
      </span>
    </p>
  );
};

interface CharProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

const Char: React.FC<CharProps> = ({ char, progress, range }) => {
  const opacity = useTransform(progress, range, [0.2, 1]);
  
  return (
    <motion.span 
      style={{ opacity, willChange: 'opacity' }} 
      className="inline-block whitespace-pre"
    >
      {char}
    </motion.span>
  );
};
