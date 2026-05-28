import React from 'react';
import { FadeIn } from './FadeIn';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
  align?: 'left' | 'center' | 'right';
  gradient?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  title,
  subtitle,
  className = '',
  align = 'center',
  gradient = true,
}) => {
  const alignmentClass = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  }[align];

  return (
    <div className={`flex flex-col ${alignmentClass} ${className} w-full mb-12 md:mb-20`}>
      {subtitle && (
        <FadeIn y={10} delay={0.1}>
          <span className="text-[10px] md:text-xs font-semibold tracking-[0.25em] text-teal-400 uppercase mb-3 block">
            {subtitle}
          </span>
        </FadeIn>
      )}
      <FadeIn y={20} delay={0.2}>
        <h2
          className={`font-black uppercase tracking-tighter leading-none ${
            gradient ? 'hero-heading' : 'text-[#D7E2EA]'
          }`}
          style={{
            fontSize: 'clamp(2.2rem, 6vw + 0.5rem, 5.5rem)',
          }}
        >
          {title}
        </h2>
      </FadeIn>
    </div>
  );
};
