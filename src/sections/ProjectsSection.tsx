import React, { useRef } from 'react';
import { useScroll } from 'framer-motion';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectCard } from '../components/ProjectCard';

export const ProjectsSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Monitor the scroll progress of the entire projects sticky zone
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const projects = [
    {
      num: '01',
      category: 'Hardware Reliability',
      title: 'Soft Error Mitigation in Register Files',
      description:
        'Designed a Verilog-based solution for mitigating soft errors in register files using a Self Immunity Technique, improving overall CPU and system reliability under radiation and electrical stress.',
      images: [
        'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=600&q=80',
      ],
      range: [0, 0.3] as [number, number],
      targetScale: 0.85,
      stickyTop: 90,
    },
    {
      num: '02',
      category: 'Patent Filed / Eco-Tech',
      title: 'Liquid Trees & Blockchain Carbon Trading',
      description:
        'Developed a conceptual photobioreactor framework tailored to Indian environmental conditions and constructed a blockchain-based ledger for transparent carbon credits trading. Runner-up at InventX 2025!',
      images: [
        'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80',
      ],
      range: [0.25, 0.55] as [number, number],
      targetScale: 0.9,
      stickyTop: 130,
    },
    {
      num: '03',
      category: 'Cryptographic Processor',
      title: 'FPGA Implementation of SHA-256',
      description:
        'Designed and implemented a high-performance cryptographic processor executing the SHA-256 algorithm on FPGA hardware using Verilog HDL, optimizing resource utilization and data throughput.',
      images: [
        'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=600&q=80',
      ],
      range: [0.5, 0.8] as [number, number],
      targetScale: 0.95,
      stickyTop: 170,
    },
    {
      num: '04',
      category: 'AI & Data Science',
      title: 'KNIME Workflow for Predictive Analytics',
      description:
        'Developed an end-to-end machine learning pipeline in KNIME to analyze financial datasets, execute predictive analytics, and automate feature engineering workflows for forecasting trends.',
      images: [
        'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80',
      ],
      range: [0.75, 1.0] as [number, number],
      targetScale: 1.0,
      stickyTop: 210,
    },
  ];

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative w-full bg-[#0C0C0C] px-6 md:px-12 py-24 flex flex-col items-center"
    >
      <div className="w-full max-w-5xl">
        <SectionHeading title="Projects" subtitle="STICKY STACK SELECTION" />
        
        {/* Sticky Projects Container stack */}
        <div className="relative w-full flex flex-col gap-12 pb-24">
          {projects.map((project, idx) => (
            <ProjectCard
              key={idx}
              num={project.num}
              category={project.category}
              title={project.title}
              description={project.description}
              images={project.images}
              progress={scrollYProgress}
              range={project.range}
              targetScale={project.targetScale}
              stickyTop={project.stickyTop}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
