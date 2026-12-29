import { useEffect, useState } from 'react';

const stats = [
  { value: '20M+', label: 'Total Reach' },
  { value: '8+', label: 'Brands Served' },
  { value: '20+', label: 'Events' },
  { value: '45%', label: 'Sales Growth' },
];

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 120);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="home" className="relative min-h-screen w-full overflow-hidden flex items-center">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://readdy.ai/api/search-image?query=abstract%20minimal%20black%20white%20and%20silver%20background%20with%20flowing%20metallic%20silk%20texture%20soft%20light%20gradients%20elegant%20monochrome%20editorial%20fashion%20aesthetic%20smooth%20deep%20tones%20high%20contrast%20subtle%20film%20grain&width=1920&height=1080&seq=hero-mono-silver-2026&orientation=landscape&nocache=true"
          alt="Genevieve Joan"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-black/80" />
        {/* Soft silver glow */}
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[640px] h-[640px] rounded-full bg-silver-200/10 blur-[140px]" />
        {/* Seamless fade into the light section below */}
        <div className="absolute bottom-0 left-0 right-0 h-40 md:h-72 bg-gradient-to-b from-transparent via-silver-50/45 to-silver-50 pointer-events-none" />
      </div>

      {/* Content - centered, airy, no CTAs */}
      <div className="relative z-10 w-full px-6 md:px-12 py-32 md:py-40">
        <div
          className={`mx-auto w-full max-w-3xl text-center transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Badge */}
          <span className="inline-block px-5 py-2 border border-silver-300/45 rounded-full text-[11px] tracking-[0.3em] text-silver-100 mb-10">
            THE STRATEGY QUEEN
          </span>

          {/* Name */}
          <h1 className="font-display font-medium text-shimmer leading-[1.05] mb-7
            text-5xl xs:text-6xl sm:text-7xl md:text-8xl">
            Genevieve Joan
          </h1>

          {/* Subtitle */}
          <p className="text-silver-300 font-light tracking-wide text-base sm:text-lg md:text-xl">
            Marketing Communication Professional
          </p>

          {/* Divider */}
          <div className="h-px w-40 mx-auto my-14 md:my-16 bg-gradient-to-r from-transparent via-silver-300/70 to-transparent" />

          {/* Stats strip - centered, minimal, thin separators */}
          <div
            className={`grid grid-cols-2 md:grid-cols-4 gap-y-12 transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center px-2">
                <span className="font-display text-3xl md:text-4xl text-silver-gradient leading-none mb-3">
                  {stat.value}
                </span>
                <span className="text-[10px] md:text-[11px] tracking-[0.25em] text-silver-500 uppercase text-center">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}