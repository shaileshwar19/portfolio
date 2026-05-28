import React from 'react';
import { MarqueeRow } from '../components/MarqueeRow';

export const InnovationMarqueeSection: React.FC = () => {
  const row1Items = [
    {
      title: 'AI Systems Integration',
      tag: 'Machine Learning',
      image: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Electronics Engineering',
      tag: 'Hardware Design',
      image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Robotics & Control Systems',
      tag: 'Cybernetics',
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'CAD Modeling & Blueprinting',
      tag: 'Industrial Design',
      image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Embedded System Architecture',
      tag: 'Firmware Development',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80',
    },
  ];

  const row2Items = [
    {
      title: 'Deep-Tech Startup Building',
      tag: 'Product Execution',
      image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Laser & Holographic Optics',
      tag: 'Applied Physics',
      image: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Futuristic Tech Interfaces',
      tag: 'UX / Human Interaction',
      image: 'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Patent Focused Innovations',
      tag: 'IP Strategy',
      image: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Rapid Prototyping Systems',
      tag: 'Speed To Market',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80',
    },
  ];

  return (
    <section className="w-full bg-[#0C0C0C] py-16 md:py-24 flex flex-col gap-4 overflow-hidden border-b border-white/5">
      {/* Visual background guide lines */}
      <div className="w-full max-w-7xl mx-auto px-6 mb-4 text-left">
        <span className="text-[10px] md:text-xs font-mono font-bold tracking-[0.3em] text-[#646973] uppercase">
          TELEMETRY // INNOVATION MARQUEE PIPELINE
        </span>
      </div>

      <MarqueeRow items={row1Items} direction="left" />
      <MarqueeRow items={row2Items} direction="right" />
    </section>
  );
};
