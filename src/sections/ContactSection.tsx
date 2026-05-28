import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { Linkedin, Github } from '../components/SocialIcons';
import { FadeIn } from '../components/FadeIn';

export const ContactSection: React.FC = () => {
  const socialLinks = [
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com',
      icon: Linkedin,
      glow: 'rgba(90, 200, 250, 0.3)', // Cyber Blue/Teal glow
      borderHover: 'hover:border-[#5ac8fa]/50',
      iconColor: 'text-[#5ac8fa]',
    },
    {
      name: 'GitHub',
      url: 'https://github.com',
      icon: Github,
      glow: 'rgba(255, 255, 255, 0.15)', // Futuristic White glow
      borderHover: 'hover:border-white/45',
      iconColor: 'text-[#D7E2EA]',
    },
    {
      name: 'Email',
      url: 'mailto:bs23ecb0a28@student.nitw.ac.in', // customized ECE engineering mail
      icon: Mail,
      glow: 'rgba(160, 90, 250, 0.3)', // Purple glow
      borderHover: 'hover:border-[#a05afa]/50',
      iconColor: 'text-[#a05afa]',
    },
  ];

  return (
    <footer
      id="contact"
      className="relative w-full bg-[#0C0C0C] px-6 md:px-12 pt-28 pb-12 overflow-hidden"
    >
      {/* Background ambient light nodes */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] bg-teal-500/[0.02] blur-[150px] rounded-full pointer-events-none" />

      <div className="w-full max-w-5xl mx-auto flex flex-col items-center text-center">
        
        {/* Technical Call Sign */}
        <FadeIn y={10} delay={0.1}>
          <span className="text-[10px] md:text-xs font-mono font-bold tracking-[0.35em] text-teal-400 uppercase mb-4 block">
            TRANSMISSION // ESTABLISH PROTOCOL
          </span>
        </FadeIn>

        {/* Massive Footer Heading */}
        <FadeIn y={30} delay={0.2} className="mb-6">
          <h2
            className="hero-heading font-black uppercase tracking-tighter leading-none"
            style={{
              fontSize: 'clamp(2.4rem, 6vw + 0.5rem, 5.5rem)',
            }}
          >
            Let’s Build Something <br /> Impactful
          </h2>
        </FadeIn>

        {/* Technical Description */}
        <FadeIn y={20} delay={0.3} className="w-full max-w-2xl mb-12 md:mb-16">
          <p className="text-sm md:text-lg text-[#8E9CA6] leading-relaxed font-light">
            Open to collaborations, internships, engineering innovation projects, AI systems, startup opportunities, and product development.
          </p>
        </FadeIn>

        {/* Premium Social CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center w-full mb-20">
          {socialLinks.map((link, idx) => {
            const Icon = link.icon;
            return (
              <FadeIn
                key={idx}
                y={15}
                delay={0.4 + idx * 0.1}
                className="w-full sm:w-auto"
              >
                <motion.a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -6, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className={`relative group flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-4.5 rounded-full border border-white/5 bg-white/[0.01] backdrop-blur-xl transition-all duration-300 shadow-2xl ${link.borderHover} cursor-pointer`}
                  style={{
                    willChange: 'transform',
                  }}
                >
                  {/* Glowing background bubble */}
                  <div
                    className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none blur-md -z-10"
                    style={{
                      background: `radial-gradient(circle at 50% 50%, ${link.glow}, transparent 70%)`,
                    }}
                  />

                  {/* Icon + Label */}
                  <Icon size={18} className={`${link.iconColor} group-hover:rotate-6 transition-transform`} />
                  <span className="text-[#D7E2EA] font-semibold text-sm tracking-widest uppercase">
                    {link.name}
                  </span>
                </motion.a>
              </FadeIn>
            );
          })}
        </div>

        {/* Footer Technical Telemetry Branding */}
        <div className="w-full border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-mono text-[#646973] uppercase tracking-widest">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
            <span>SHAILESHWAR // ALL RIGHTS RESERVED © 2026</span>
          </div>
          <div className="flex gap-6">
            <span>LOC: NIT Warangal // IIT Madras</span>
            <span>NODE: ACT_V4.2</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
