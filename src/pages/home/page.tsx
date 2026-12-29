import { Suspense, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navigation from '../../components/feature/Navigation';
import ScrollProgress from '../../components/feature/ScrollProgress';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import MyBrandsSection from './components/MyBrandsSection';
import ProjectsPreviewSection from './components/ProjectsPreviewSection';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';

export default function HomePage() {
  const location = useLocation();

  // Scroll to section when arriving with a hash, e.g. /#about
  useEffect(() => {
    const hash = location.hash.replace('#', '');
    if (!hash) return;
    // Wait for DOM to settle, then scroll
    const tryScroll = (attempts = 0) => {
      const el = document.getElementById(hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else if (attempts < 10) {
        setTimeout(() => tryScroll(attempts + 1), 100);
      }
    };
    tryScroll();
  }, [location.hash]);

  return (
    <Suspense fallback={<div className="min-h-screen bg-silver-50"></div>}>
      <div className="min-h-screen bg-silver-50">
        <ScrollProgress />
        <Navigation />
        <HeroSection />
        <AboutSection />
        <MyBrandsSection />
        <ProjectsPreviewSection />
        <SkillsSection />
        <ContactSection />
      </div>
    </Suspense>
  );
}
