import React from 'react';
import { motion } from 'framer-motion';

export const SkillsSection: React.FC = () => {
  const skills = [
    {
      num: '01',
      title: 'Electronics & Digital Systems',
      description:
        'Analog and Digital Circuit Design, Circuit Analysis, LT Spice simulation, ECAD, DCD, FPGA architecture, and CMOS VLSI design.',
    },
    {
      num: '02',
      title: 'Software & Hardware Description',
      description:
        'Verilog HDL cryptographic processors, Python development, C/C++ programming, MATLAB modeling, and network engineering via Cisco Packet Tracker.',
    },
    {
      num: '03',
      title: 'AI, ML & Automations',
      description:
        'Machine Learning algorithms, predictive analytics, Agent AI architectures, MCP node creation, and n8n workflow automations.',
    },
    {
      num: '04',
      title: 'Space Tech & Prototyping',
      description:
        'Gained drone engineering, rocketry systems, Cansat, Cubesat, and space astronomy telemetry skills as a Space Tech Intern at Indian Space Lab.',
    },
    {
      num: '05',
      title: 'Mathematics & Research',
      description:
        'Linear Algebra, Discrete Mathematics, Probability & Random Processes, and blockchain-based environmental trading architectures.',
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const rowVariants: any = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.1, 0.25, 1],
      },
    },
  };

  return (
    <section
      id="skills"
      className="relative w-full bg-white text-[#0C0C0C] rounded-t-[40px] md:rounded-t-[80px] px-6 md:px-12 py-24 md:py-32 overflow-hidden z-20 shadow-2xl"
    >
      <div className="w-full max-w-6xl mx-auto flex flex-col items-center">
        
        {/* Section Header */}
        <div className="w-full text-left mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-black/10 pb-8">
          <div className="flex flex-col">
            <span className="text-[10px] md:text-xs font-semibold tracking-[0.25em] text-teal-600 uppercase mb-3 block">
              EXPERTISE & ARCHITECTURE
            </span>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-extrabold uppercase tracking-tighter text-[#0C0C0C] leading-none">
              Skills & Expertise
            </h2>
          </div>
          <div className="max-w-xs text-xs md:text-sm text-[#0C0C0C]/60 font-light leading-relaxed">
            A cohesive integration of electronics, hardware description languages, data science models, and space tech telemetry.
          </div>
        </div>

        {/* Skill Rows */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="w-full flex flex-col"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              variants={rowVariants}
              whileHover={{ x: 15 }}
              className="group w-full flex flex-col md:flex-row items-start md:items-center py-8 md:py-12 border-b border-black/10 transition-all duration-300 cursor-pointer"
            >
              {/* Huge Number */}
              <div className="text-5xl md:text-7xl font-black font-mono tracking-tighter text-black/10 group-hover:text-teal-600 transition-colors duration-300 w-full md:w-[20%] mb-4 md:mb-0">
                {skill.num}
              </div>

              {/* Title & Description Column */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center w-full md:w-[80%] gap-4 md:gap-12">
                <h3 className="text-xl md:text-3xl font-bold uppercase tracking-tight text-[#0C0C0C] group-hover:text-teal-600 transition-colors duration-300 md:w-[45%]">
                  {skill.title}
                </h3>
                
                <p className="text-sm md:text-base text-[#0C0C0C]/60 group-hover:text-[#0C0C0C] transition-colors duration-300 font-light leading-relaxed md:w-[50%]">
                  {skill.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
