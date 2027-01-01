import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { MedicalCanvas } from './components/MedicalCanvas';
import { CustomCursor } from './components/CustomCursor';
import { Loader } from './components/Loader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { TechShowcase } from './components/TechShowcase';
import { Profile } from './components/Profile';
import { Contact } from './components/Contact';

gsap.registerPlugin(ScrollTrigger);

const STORAGE_KEY = 'rkm_portrait_data_url';

export function App() {
  const [portraitSrc, setPortraitSrc] = useState<string | null>(null);

  // Check for saved local portrait or public/portrait.jpg on load
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setPortraitSrc(saved);
        return;
      }
    } catch {
      // Ignore storage errors
    }

    const probe = new Image();
    probe.onload = () => setPortraitSrc('/portrait.jpg');
    probe.src = '/portrait.jpg';
  }, []);

  const handleUploadPortrait = (dataUrl: string) => {
    setPortraitSrc(dataUrl);
    try {
      window.localStorage.setItem(STORAGE_KEY, dataUrl);
    } catch {
      // Image may exceed localStorage quota; still shown in current session
    }
  };

  // Lenis smooth scrolling wired cleanly to GSAP ScrollTrigger
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen text-slate-100">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-lg focus:bg-electric focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Loader />
      <MedicalCanvas />
      <CustomCursor />
      <Navbar />

      <main>
        <Hero portraitSrc={portraitSrc} onUploadPortrait={handleUploadPortrait} />
        <About portraitSrc={portraitSrc} onUploadPortrait={handleUploadPortrait} />
        <Experience />
        <Skills />
        <Education />
        <TechShowcase />
        <Profile />
      </main>

      <Contact />
    </div>
  );
}

export default App;
