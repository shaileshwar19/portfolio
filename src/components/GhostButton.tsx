import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface GhostButtonProps {
  label: string;
  onClick?: () => void;
  className?: string;
  href?: string;
}

export const GhostButton: React.FC<GhostButtonProps> = ({
  label,
  onClick,
  className = '',
  href,
}) => {
  const content = (
    <motion.button
      whileHover={{ y: -2, backgroundColor: 'rgba(215, 226, 234, 0.05)' }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`px-6 py-3 rounded-full border border-[#D7E2EA]/20 text-[#D7E2EA] font-medium text-sm tracking-wider flex items-center gap-2 transition-all duration-300 ${className}`}
    >
      <span>{label}</span>
      <ArrowUpRight size={16} className="text-[#D7E2EA]/60 group-hover:text-[#D7E2EA] transition-colors" />
    </motion.button>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="inline-block decoration-none">
        {content}
      </a>
    );
  }

  return content;
};
