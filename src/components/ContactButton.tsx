import React from 'react';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';

interface ContactButtonProps {
  onClick?: () => void;
  label?: string;
  className?: string;
  href?: string;
}

export const ContactButton: React.FC<ContactButtonProps> = ({
  onClick,
  label = 'Contact Me',
  className = '',
  href,
}) => {
  const content = (
    <motion.button
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`relative group px-8 py-3.5 rounded-full overflow-hidden flex items-center gap-2.5 font-medium tracking-wide text-sm bg-white/5 border border-white/10 text-[#D7E2EA] backdrop-blur-md transition-all duration-300 shadow-2xl hover:border-white/20 ${className}`}
    >
      {/* Dynamic gradient background */}
      <div className="absolute inset-0 bg-gradient-to-r from-[rgba(90,200,250,0.15)] to-[rgba(160,90,250,0.15)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out" />
      
      {/* Outer border glow */}
      <div className="absolute -inset-[1px] bg-gradient-to-r from-teal-500/30 to-purple-500/30 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />

      {/* Button content */}
      <Mail size={16} className="text-teal-400 group-hover:rotate-12 transition-transform duration-300" />
      <span className="relative z-10">{label}</span>
    </motion.button>
  );

  if (href) {
    return (
      <a href={href} className="inline-block decoration-none">
        {content}
      </a>
    );
  }

  return content;
};
