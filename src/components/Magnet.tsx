import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

interface MagnetProps {
  children: React.ReactNode;
  strength?: number; // scale factor, e.g. 0.35
  padding?: number; // padding boundary check
  className?: string;
}

export const Magnet: React.FC<MagnetProps> = ({
  children,
  strength = 0.3,
  padding = 0,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);

  // Set up Framer Motion values for x and y
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Create smooth spring animations linked to the motion values
  // active transition 0.3s ease-out ~ stiffer spring
  // inactive transition 0.6s ease-in-out ~ softer spring
  const springConfigActive = { damping: 15, stiffness: 150, mass: 0.6 };
  const springConfigInactive = { damping: 20, stiffness: 80, mass: 1 };

  const [springConfig, setSpringConfig] = useState(springConfigActive);

  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    
    // Check if mouse is within rect + padding
    const isInside =
      e.clientX >= rect.left - padding &&
      e.clientX <= rect.right + padding &&
      e.clientY >= rect.top - padding &&
      e.clientY <= rect.bottom + padding;

    if (isInside) {
      setSpringConfig(springConfigActive);

      // Distance from center of element
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = (e.clientX - centerX) * strength;
      const deltaY = (e.clientY - centerY) * strength;

      x.set(deltaX);
      y.set(deltaY);
    } else {
      handleMouseLeave();
    }
  };

  const handleMouseLeave = () => {
    setSpringConfig(springConfigInactive);
    x.set(0);
    y.set(0);
  };

  useEffect(() => {
    // Add global listener to make tracking feel ultra smooth even when escaping bounding box
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [strength, padding]);

  return (
    <motion.div
      ref={ref}
      style={{
        x: springX,
        y: springY,
        willChange: 'transform',
      }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
};
