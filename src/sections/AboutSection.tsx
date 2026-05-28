import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../components/SectionHeading';
import { AnimatedText } from '../components/AnimatedText';
import { ContactButton } from '../components/ContactButton';
import { FadeIn } from '../components/FadeIn';

export const AboutSection: React.FC = () => {
  const paragraphText =
    "I’m a B.Tech Electronics & Communication Engineering student at NIT Warangal (minoring in Applied Mathematics) and a B.S. Data Science student at IIT Madras. As a Space Tech Intern at ISL and InventX 2025 Runner-up, I build high-performance cryptographic FPGA systems, data analytics pipelines, and patent-focused deep-tech prototypes designed to solve real-world problems.";

  const handleContactScroll = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="about" 
      className="relative w-full min-h-screen flex flex-col justify-center items-center px-6 md:px-12 py-20 overflow-hidden bg-[#0C0C0C] border-b border-white/5"
    >
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-[#a05afa]/3 blur-[140px] rounded-full pointer-events-none" />

      {/* Floating 3D Futuristic Asset Top-Left */}
      <motion.div
        animate={{
          y: [0, -15, 0],
          rotate: [0, 360],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-16 left-8 md:top-24 md:left-24 w-16 h-16 md:w-24 md:h-24 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-md pointer-events-none hidden sm:block"
        style={{
          boxShadow: 'inset 0 0 20px rgba(90, 200, 250, 0.2), 0 0 30px rgba(90, 200, 250, 0.05)',
          transformStyle: 'preserve-3d',
        }}
      >
        <div className="absolute inset-2 border border-dashed border-teal-500/30 rounded-xl" />
        <div className="absolute inset-4 bg-gradient-to-br from-teal-500/10 to-transparent rounded-lg" />
      </motion.div>

      {/* Floating 3D Futuristic Asset Bottom-Right */}
      <motion.div
        animate={{
          y: [0, 15, 0],
          rotate: [360, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute bottom-16 right-8 md:bottom-24 md:right-24 w-20 h-20 md:w-32 md:h-32 rounded-full border border-white/10 bg-white/[0.02] backdrop-blur-md pointer-events-none hidden sm:block"
        style={{
          boxShadow: 'inset 0 0 20px rgba(160, 90, 250, 0.2), 0 0 30px rgba(160, 90, 250, 0.05)',
        }}
      >
        <div className="absolute inset-3 border border-dotted border-purple-500/30 rounded-full" />
        <div className="absolute inset-6 bg-gradient-to-tr from-purple-500/10 to-transparent rounded-full" />
      </motion.div>

      {/* Main Content Container */}
      <div className="w-full max-w-4xl flex flex-col items-center justify-center text-center z-10">
        <SectionHeading title="About Me" subtitle="FOUNDATION & ACADEMICS" />

        {/* Character-by-character reveal text */}
        <AnimatedText
          text={paragraphText}
          className="text-[#D7E2EA] font-light tracking-wide text-lg sm:text-2xl md:text-3xl lg:text-4xl text-center leading-[1.4] md:leading-[1.5] max-w-3xl mb-12 md:mb-16"
        />

        {/* CTA Contact Trigger */}
        <FadeIn y={20} delay={0.4}>
          <ContactButton label="Let's Connect" onClick={handleContactScroll} />
        </FadeIn>
      </div>
    </section>
  );
};
