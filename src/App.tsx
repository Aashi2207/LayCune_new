import { EnquiryProvider } from './components/EnquiryProvider';
import HeroSection from './sections/HeroSection';
import MarqueeSection from './sections/MarqueeSection';
import AboutSection from './sections/AboutSection';
import ServicesSection from './sections/ServicesSection';
import BuildsSection from './sections/BuildsSection';
import ContactSection from './sections/ContactSection';

export default function App() {
  return (
    <EnquiryProvider>
      <main style={{ background: '#070C12', overflowX: 'clip' }}>
        <HeroSection />
        <MarqueeSection />
        <AboutSection />
        <ServicesSection />
        <BuildsSection />
        <ContactSection />
      </main>
    </EnquiryProvider>
  );
}
