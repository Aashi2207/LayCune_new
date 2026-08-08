import HeroSection from './sections/HeroSection';
import MarqueeSection from './sections/MarqueeSection';
import AboutSection from './sections/AboutSection';
import ServicesSection from './sections/ServicesSection';
import WorkSection from './sections/WorkSection';
import ContactSection from './sections/ContactSection';

export default function App() {
  return (
    <main style={{ background: '#070C12', overflowX: 'clip' }}>
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ServicesSection />
      <WorkSection />
      <ContactSection />
    </main>
  );
}
