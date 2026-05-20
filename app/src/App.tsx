import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GiltchThreadMatrix from './components/GiltchThreadMatrix';
import Navigation from './components/Navigation';
import CustomCursor from './components/CustomCursor';
import HeroSection from './sections/HeroSection';
import ManifestoSection from './sections/ManifestoSection';
import ServicesSection from './sections/ServicesSection';
import ArchiveSection from './sections/ArchiveSection';
import FooterSection from './sections/FooterSection';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    // Sync Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf as unknown as gsap.TickerCallback);
    };
  }, []);

  return (
    <>
      {/* WebGL Background - Fixed behind everything */}
      <GiltchThreadMatrix />

      {/* Custom Cursor */}
      <CustomCursor />

      {/* Navigation */}
      <Navigation />

      {/* Page Content */}
      <main>
        <HeroSection />
        <ManifestoSection />
        <ServicesSection />
        <ArchiveSection />
        <FooterSection />
      </main>
    </>
  );
}
