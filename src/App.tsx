import { HeroSection } from './sections/HeroSection';
import { InnovationMarqueeSection } from './sections/InnovationMarqueeSection';
import { AboutSection } from './sections/AboutSection';
import { SkillsSection } from './sections/SkillsSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { InventXSection } from './sections/InventXSection';
import { ContactSection } from './sections/ContactSection';

function App() {
  return (
    <div className="relative w-full overflow-x-clip bg-[#0C0C0C] min-h-screen text-[#D7E2EA] font-sans selection:bg-teal-500/25 selection:text-white">
      {/* Sections assembled in exact chronological layout orders */}
      <HeroSection />
      <InnovationMarqueeSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <InventXSection />
      <ContactSection />
    </div>
  );
}

export default App;
