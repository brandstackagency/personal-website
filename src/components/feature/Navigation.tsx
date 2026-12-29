import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const scrollToSection = (sectionId: string) => {
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const handleProjectsClick = () => {
    navigate('/projects');
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { label: 'Home', action: () => scrollToSection('home') },
    { label: 'About', action: () => scrollToSection('about') },
    { label: 'Projects', action: handleProjectsClick },
  ];

  // ── Light vs dark surface awareness ──
  const path = location.pathname;
  const isDetailPage = /^\/projects\/[^/]+$/.test(path);
  const isProjectsSection = path === '/projects' || path.startsWith('/projects/');
  // The list page has a light background from the very top; the detail page opens on a dark hero
  const lightFromTop = isProjectsSection && !isDetailPage;

  let textColor: string;
  if (isProjectsSection && isScrolled) textColor = 'text-silver-900';
  else if (lightFromTop) textColor = 'text-silver-900';
  else if (isScrolled) textColor = 'text-silver-100';
  else textColor = 'text-white';

  const scrolledBg = isProjectsSection
    ? 'bg-silver-50/85 backdrop-blur-md border-b border-silver-200'
    : 'bg-[#0A0A0A]/85 backdrop-blur-md border-b border-silver-500/12';

  const ctaClass = isProjectsSection
    ? 'border-silver-400 text-silver-900 hover:bg-silver-950 hover:text-white hover:border-silver-950'
    : 'border-silver-400/50 text-silver-100 hover:bg-silver-200 hover:text-black hover:border-silver-200';

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? scrolledBg : 'bg-transparent'
      }`}
    >
      <div className="w-full px-6 lg:px-12 py-4 lg:py-5">
        <div className="flex items-center justify-between gap-6">
          {/* Logo */}
          <button
            onClick={() => scrollToSection('home')}
            className={`flex items-center gap-3 whitespace-nowrap transition-colors ${textColor}`}
          >
            <span className="w-9 h-9 flex items-center justify-center border border-silver-400/50 rounded-full text-[11px] font-medium tracking-widest transition-colors hover:bg-silver-200 hover:text-black">
              GJ
            </span>
            <span className="font-display text-lg tracking-wide">Genevieve Joan</span>
          </button>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-9">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={link.action}
                className={`text-sm tracking-wide transition-opacity hover:opacity-60 whitespace-nowrap cursor-pointer ${textColor}`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Nav CTA - outline contact button */}
          <div className="hidden lg:flex items-center">
            <button
              onClick={() => scrollToSection('contact')}
              className={`px-6 py-2.5 border rounded-full text-sm tracking-wide transition-all whitespace-nowrap cursor-pointer ${ctaClass}`}
            >
              Contact
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden w-10 h-10 flex items-center justify-center transition-colors flex-shrink-0 ${textColor}`}
            aria-label="Toggle menu"
          >
            <i className={`text-2xl ${isMobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'}`} />
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            isMobileMenuOpen ? 'max-h-[420px] opacity-100 mt-4' : 'max-h-0 opacity-0'
          }`}
        >
          <div className={`border-t pt-4 flex flex-col ${isProjectsSection ? 'border-silver-200' : 'border-silver-500/12'}`}>
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={link.action}
                className={`text-left px-1 py-3 text-sm transition-colors whitespace-nowrap cursor-pointer ${
                  isProjectsSection ? 'text-silver-600 hover:text-silver-950' : 'text-silver-400 hover:text-silver-100'
                }`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => scrollToSection('contact')}
              className={`mt-4 mb-2 px-6 py-3 border rounded-full text-sm tracking-wide transition-all whitespace-nowrap cursor-pointer ${ctaClass}`}
            >
              Contact
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}