import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, FileText, Cpu, Layers, Wrench } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { FadeIn } from '../components/FadeIn';
import { RadialOrbitalTimelineDemo } from '../components/ui/demo';

export const InventXSection: React.FC = () => {
  const cards = [
    {
      title: 'InventX 2025 Runner-Up',
      description: 'Secured runner-up position among 10 national teams at InventX 2025 India hosted at IIT Gandhinagar.',
      icon: Lightbulb,
      color: 'text-teal-400',
      glow: 'rgba(90, 200, 250, 0.2)',
    },
    {
      title: 'Dual Patent Filing',
      description: 'Successfully drafted and filed a provisional patent with both the USPTO and the Indian Patent Office for my invention.',
      icon: FileText,
      color: 'text-purple-400',
      glow: 'rgba(160, 90, 250, 0.2)',
    },
    {
      title: 'Rapid Prototyping',
      description: 'Constructed working lab photobioreactor mockups, testing under controlled chemical and biological conditions.',
      icon: Cpu,
      color: 'text-blue-400',
      glow: 'rgba(50, 150, 250, 0.2)',
    },
    {
      title: 'Product Design',
      description: 'Refined structural design specs, mechanical fittings, and ecological integrations for the Liquid Trees conceptual framework.',
      icon: Layers,
      color: 'text-pink-400',
      glow: 'rgba(250, 90, 160, 0.2)',
    },
    {
      title: 'Technical Pitching',
      description: 'Pitched deep-tech systems and scientific architectures directly to industrial experts, VC evaluators, and academic faculty.',
      icon: Wrench,
      color: 'text-cyan-400',
      glow: 'rgba(90, 250, 220, 0.2)',
    },
  ];

  const cardVariants: any = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.6,
        ease: [0.25, 0.1, 0.25, 1],
      },
    }),
  };

  return (
    <section
      id="inventx"
      className="relative w-full bg-[#0C0C0C] px-6 md:px-12 py-24 overflow-hidden border-b border-white/5"
    >
      {/* Background neon blurs */}
      <div className="absolute top-1/3 left-1/4 w-[40%] h-[40%] bg-[#5ac8fa]/3 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-[40%] h-[40%] bg-[#a05afa]/3 blur-[120px] rounded-full pointer-events-none" />

      <div className="w-full max-w-6xl mx-auto flex flex-col items-center">
        <SectionHeading title="InventX Journey" subtitle="MAKER BHAVAN FOUNDATION" />

        <FadeIn y={20} delay={0.2} className="w-full max-w-3xl text-center mb-16">
          <p className="text-sm md:text-lg text-[#8E9CA6] leading-relaxed font-light">
            InventX is an intensive innovation-focused ecosystem helping engineering students build patentable inventions through rapid prototyping, mentorship, engineering creativity, and real-world problem solving.
          </p>
        </FadeIn>

        {/* Responsive Grid for 5 cards */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 justify-center">
          {cards.map((card, index) => {
            const Icon = card.icon;
            // For the 5th card to stretch beautifully on desktop
            const isLastOnLarge = index === 4;

            return (
              <motion.div
                key={index}
                custom={index}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
                whileHover={{ y: -8, scale: 1.02 }}
                className={`relative group rounded-3xl p-8 border border-white/5 bg-white/[0.01] backdrop-blur-xl shadow-2xl transition-all duration-300 hover:border-white/10 ${
                  isLastOnLarge ? 'lg:col-span-3 lg:max-w-md lg:mx-auto lg:w-full' : ''
                }`}
                style={{
                  willChange: 'transform',
                }}
              >
                {/* Glow Mask behind card */}
                <div
                  className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none blur-xl -z-10"
                  style={{
                    background: `radial-gradient(circle at 50% 50%, ${card.glow}, transparent 70%)`,
                  }}
                />

                {/* Technical Index Header */}
                <div className="flex justify-between items-center mb-6">
                  <div className={`p-3 rounded-2xl bg-white/[0.03] border border-white/5 ${card.color} group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={24} />
                  </div>
                  <span className="text-[9px] font-mono text-[#646973] uppercase tracking-[0.2em]">
                    IX_CD // 0{index + 1}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold uppercase text-[#D7E2EA] tracking-wide mb-3 group-hover:text-white transition-colors">
                  {card.title}
                </h3>
                
                <p className="text-xs md:text-sm text-[#8E9CA6] leading-relaxed font-light group-hover:text-[#D7E2EA] transition-colors duration-300">
                  {card.description}
                </p>

                {/* Subtle cyber corner lines */}
                <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-white/10 rounded-tl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-white/10 rounded-br-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Radial Orbital Timeline Telemetry Pipeline */}
        <div className="w-full mt-24 z-30 relative">
          <div className="w-full text-center mb-12">
            <span className="text-[10px] md:text-xs font-mono font-bold tracking-[0.3em] text-teal-400 uppercase">
              TELEMETRY // INNOVATION MARQUEE PIPELINE
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold uppercase text-[#D7E2EA] mt-2 tracking-tight">
              Interactive Prototyping Orbit
            </h3>
          </div>
          <RadialOrbitalTimelineDemo />
        </div>
      </div>
    </section>
  );
};
