import React from 'react';
import { Magnet } from '../components/Magnet';
import { FadeIn } from '../components/FadeIn';
import { ContactButton } from '../components/ContactButton';
import { GhostButton } from '../components/GhostButton';

export const HeroSection: React.FC = () => {
  const navLinks = ['About', 'Skills', 'Projects', 'InventX', 'Contact'];

  const handleScroll = (id: string) => {
    const element = document.getElementById(id.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-between px-6 md:px-12 py-8 overflow-hidden bg-[#0C0C0C]">
      {/* Background Neon Grid / Ambient Blur glow */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#5ac8fa]/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#a05afa]/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Navbar */}
      <FadeIn y={-20} delay={0.1} className="w-full max-w-7xl mx-auto z-50">
        <nav className="flex justify-between items-center w-full bg-white/[0.02] border border-white/5 px-6 py-4 md:px-8 md:py-5 rounded-full backdrop-blur-xl">
          <div className="font-extrabold tracking-[0.2em] text-[#D7E2EA] cursor-pointer text-sm md:text-base hover:opacity-75 transition-all">
            SHAILESHWAR // INV
          </div>
          
          <ul className="hidden md:flex items-center gap-8 lg:gap-12">
            {navLinks.map((link) => (
              <li key={link}>
                <button
                  onClick={() => handleScroll(link)}
                  className="uppercase text-xs tracking-[0.2em] text-[#D7E2EA] font-semibold hover:text-white hover:opacity-70 transition-all duration-200 cursor-pointer"
                >
                  {link}
                </button>
              </li>
            ))}
          </ul>

          <div className="md:hidden">
            {/* Mobile simplified trigger - scrolls directly to contact */}
            <button
              onClick={() => handleScroll('contact')}
              className="uppercase text-[10px] tracking-wider text-teal-400 font-bold border border-teal-400/20 px-3 py-1 rounded-full bg-teal-400/5"
            >
              Contact
            </button>
          </div>
        </nav>
      </FadeIn>

      {/* Hero content block */}
      <div className="w-full max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center justify-center gap-12 lg:gap-20 my-auto py-12 md:py-20 z-10">
        
        {/* Left column: Text elements */}
        <div className="flex flex-col text-left lg:w-[60%] w-full">
          <FadeIn y={30} delay={0.3}>
            <h1 className="hero-heading font-black uppercase tracking-tighter leading-none mb-4"
                style={{ fontSize: 'clamp(2.8rem, 8vw + 0.5rem, 6.5rem)' }}>
              Hi, I’m Shaileshwar
            </h1>
          </FadeIn>

          <FadeIn y={25} delay={0.4}>
            <h2 className="text-xl md:text-2xl lg:text-3xl font-medium tracking-wide text-[#D7E2EA]/90 uppercase font-mono mb-4 border-l-2 border-teal-400 pl-4">
              Inventor • ECE @ NIT Warangal • Data Science @ IIT Madras
            </h2>
          </FadeIn>

          <FadeIn y={20} delay={0.5}>
            <p className="text-base md:text-lg text-[#8E9CA6] leading-relaxed max-w-xl font-light mb-8 md:mb-10">
              I build hardware-software architectures, cryptographic processors, and patentable deep-tech innovations. Space tech intern at ISL & InventX 2025 Runner-up.
            </p>
          </FadeIn>

          {/* CTA Actions */}
          <FadeIn y={15} delay={0.6} className="flex flex-wrap gap-4 items-center">
            <GhostButton 
              label="View Projects" 
              onClick={() => handleScroll('projects')} 
              className="border-[#D7E2EA]/30 hover:border-[#D7E2EA] px-8 py-4 text-sm"
            />
            <ContactButton 
              label="Contact Me" 
              onClick={() => handleScroll('contact')}
            />
          </FadeIn>
        </div>

        {/* Right column: Immersive magnetic graphic portrait */}
        <div className="flex items-center justify-center lg:w-[40%] w-full">
          <FadeIn y={40} delay={0.4}>
            <Magnet strength={0.25} padding={30}>
              <div className="relative w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] lg:w-[380px] lg:h-[380px] rounded-[50px] overflow-hidden border border-white/10 p-2 shadow-2xl bg-white/[0.02] backdrop-blur-3xl group">
                {/* Tech elements overlay */}
                <div className="absolute top-5 left-5 z-20 font-mono text-[8px] text-[#8E9CA6]/60 tracking-widest uppercase">
                  SYS-ID // 8121-NITW
                </div>
                <div className="absolute bottom-5 right-5 z-20 font-mono text-[8px] text-teal-400 tracking-widest uppercase bg-teal-400/10 px-2 py-0.5 rounded border border-teal-400/20">
                  SYSTEM READY
                </div>
                
                {/* Metallic holographic graphic */}
                <img
                  src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80"
                  alt="Futuristic engineering construct"
                  className="w-full h-full object-cover rounded-[42px] transition-transform duration-700 ease-out group-hover:scale-105 brightness-[0.7] group-hover:brightness-90"
                />
                
                {/* Animated border glow overlay */}
                <div className="absolute inset-0 border border-teal-400/20 rounded-[42px] pointer-events-none group-hover:border-teal-400/40 transition-colors duration-500 m-2" />
              </div>
            </Magnet>
          </FadeIn>
        </div>
      </div>

      {/* Bottom ticker banner */}
      <FadeIn y={10} delay={0.8} className="w-full max-w-7xl mx-auto flex justify-between items-center border-t border-white/5 pt-6 text-[10px] md:text-xs font-mono text-[#646973] uppercase tracking-widest">
        <div>NIT WARANGAL & IIT MADRAS // BTECH MAJOR + MINOR + BS DATA SCIENCE</div>
        <div className="hidden sm:block">STATUS: COLLABORATING ON NEXT-GEN DEEP TECH</div>
      </FadeIn>
    </section>
  );
};
