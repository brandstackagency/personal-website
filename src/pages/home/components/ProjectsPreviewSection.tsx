import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { loadBrands } from '@/pages/projects/brandsData';

interface BrandEntry {
  id: number;
  name: string;
  categories: string[];
  tagline: string;
  description: string;
  coverImage: string;
  achievements: string[];
  featured: boolean;
  keepColor?: boolean;
}

// Fallback brands if nothing is saved yet
const fallbackBrands: BrandEntry[] = [
  {
    id: 2,
    name: 'Announce Africa',
    categories: ['Community Building'],
    tagline: 'Event Ticketing Platform',
    description: 'GTM strategy, 5K+ community and 20+ events coordinated.',
    coverImage: 'https://readdy.ai/api/search-image?query=vibrant%20african%20event%20ticketing%20platform%20with%20diverse%20crowd%20at%20music%20festival%20energetic%20atmosphere%20with%20stage%20lights%20and%20excited%20attendees%20modern%20event%20experience%20professional%20event%20photography%20colorful%20and%20dynamic%20scene%20with%20african%20cultural%20elements&width=900&height=600&seq=announce-cover-v2&orientation=landscape',
    achievements: ['5,000+ community members', '20+ events coordinated', 'GTM strategy launched 2025'],
    featured: false,
  },
  {
    id: 4,
    name: 'JuliRose Hotel',
    categories: ['Brand Strategy'],
    tagline: 'Luxury Hospitality Brand, Port Harcourt',
    description: 'Launch strategy with premium brand partnerships and full PR campaign.',
    coverImage: 'https://readdy.ai/api/search-image?query=luxury%20boutique%20hotel%20interior%20with%20elegant%20restaurant%20and%20cafe%20sophisticated%20hospitality%20brand%20with%20premium%20spirits%20display%20featuring%20hennessy%20and%20moet%20champagne%20upscale%20modern%20design%20with%20warm%20lighting%20professional%20hospitality%20photography%20refined%20and%20welcoming%20atmosphere&width=900&height=600&seq=julirose-cover-v2&orientation=landscape',
    achievements: ['4 premium brand partnerships', 'Multi-city PR coverage', '120+ room hospitality brand'],
    featured: false,
  },
  {
    id: 6,
    name: 'Jazzy Burger',
    categories: ['Experiential'],
    tagline: 'Burger Brand by Don Jazzy',
    description: 'Experiential street activation and GTCO Food Festival presence.',
    coverImage: 'https://readdy.ai/api/search-image?query=street%20food%20activation%20with%20gourmet%20burger%20brand%20vibrant%20lagos%20street%20scene%20with%20food%20festival%20booth%20people%20enjoying%20burgers%20and%20engaging%20with%20brand%20ambassadors%20conducting%20voxpop%20interviews%20energetic%20urban%20atmosphere%20authentic%20street%20photography%20style%20colorful%20and%20lively%20scene&width=900&height=600&seq=jazzy-cover-v2&orientation=landscape',
    achievements: ['Multi-city activation', 'GTCO Food Festival', 'Thousands of touchpoints'],
    featured: false,
  },
];

export default function ProjectsPreviewSection() {
  const navigate = useNavigate();
  const { ref: sectionRef, isVisible } = useScrollAnimation();

  const [displayBrands, setDisplayBrands] = useState<BrandEntry[]>(fallbackBrands);

  // Read from the same source the portfolio page uses, so a curated
  // feature pin reliably leads the preview
  useEffect(() => {
    try {
      const all = loadBrands();
      const featured = all.filter((b) => b.featured);
      const rest = all.filter((b) => !b.featured);
      const list = [...featured, ...rest].slice(0, 3).map((b) => ({
        id: b.id,
        name: b.name,
        categories: b.categories,
        tagline: b.tagline,
        description: b.description,
        coverImage: b.coverImage,
        achievements: b.achievements || [],
        featured: !!b.featured,
        keepColor: b.keepColor,
      }));
      if (list.length > 0) setDisplayBrands(list);
    } catch {
      // keep fallback
    }
  }, []);

  const handleViewCaseStudy = (brandId: number) => {
    navigate(`/projects/${brandId}`);
  };

  const hasFeatured = displayBrands.some((b) => b.featured);

  return (
    <section id="portfolio" className="py-24 sm:py-32 lg:py-40 px-6 bg-silver-50">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div
          ref={sectionRef}
          className={`text-center mb-20 sm:mb-24 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-[11px] sm:text-xs tracking-[0.3em] text-silver-500 uppercase">
            {hasFeatured ? 'Featured Work' : 'Selected Work'}
          </span>
          <h2 className="font-display font-medium text-ink-gradient mt-5 mb-5 leading-tight
            text-3xl sm:text-4xl lg:text-5xl">
            Highlight Reel
          </h2>
        </div>

        {/* Mobile: Horizontal scroll carousel */}
        <div className="lg:hidden flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 scrollbar-hide -mx-6 px-6">
          {displayBrands.map((brand, index) => (
            <div
              key={brand.id}
              className={`flex-shrink-0 w-[85vw] sm:w-[70vw] snap-center transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <FeaturedBrandCard brand={brand} onViewCaseStudy={handleViewCaseStudy} />
            </div>
          ))}
        </div>

        {/* Desktop: 3-column grid */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-8">
          {displayBrands.map((brand, index) => (
            <div
              key={brand.id}
              className={`transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <FeaturedBrandCard brand={brand} onViewCaseStudy={handleViewCaseStudy} />
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div
          className={`text-center mt-16 transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <button
            onClick={() => navigate('/projects')}
            className="inline-flex items-center gap-2 px-7 py-3 border border-silver-300 text-silver-950 rounded-full text-sm tracking-wide hover:bg-silver-950 hover:text-white hover:border-silver-950 transition-all cursor-pointer whitespace-nowrap group"
          >
            <span>View Full Portfolio</span>
            <i className="ri-arrow-right-line text-base group-hover:translate-x-1 transition-transform"></i>
          </button>
        </div>
      </div>
    </section>
  );
}

function FeaturedBrandCard({
  brand,
  onViewCaseStudy,
}: {
  brand: BrandEntry;
  onViewCaseStudy: (id: number) => void;
}) {
  return (
    <div className="group h-full flex flex-col border border-silver-200 rounded-lg overflow-hidden hover:border-silver-400 transition-all duration-400 cursor-pointer bg-white">
      {/* Cover Image */}
      <div className={`relative w-full h-56 sm:h-64 overflow-hidden bg-silver-100 ${brand.keepColor ? 'brand-color' : ''}`}>
        <img
          src={brand.coverImage}
          alt={brand.name}
          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"></div>

        {brand.featured && (
          <div className="absolute top-3 right-3 z-10 flex items-center gap-1 px-2.5 py-1 bg-silver-950 text-white text-[10px] font-semibold tracking-wide rounded-full whitespace-nowrap">
            <i className="ri-star-fill text-[10px]"></i>
            <span>Featured</span>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-lg font-medium text-silver-950 mb-2 group-hover:opacity-70 transition-opacity">
          {brand.name}
        </h3>
        <p className="text-xs tracking-wide text-silver-500 mb-4">{brand.tagline}</p>
        <p className="text-xs text-silver-600 leading-relaxed mb-6 line-clamp-2">
          {brand.description}
        </p>

        {/* Quick Stats */}
        <div className="space-y-2 mb-6 flex-1">
          {(brand.achievements ?? []).slice(0, 3).map((item, idx) => (
            <div key={idx} className="flex items-start gap-2.5">
              <div className="w-1 h-1 rounded-full bg-silver-500 mt-1.5 flex-shrink-0"></div>
              <p className="text-xs text-silver-600 leading-relaxed">{item}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <button
          onClick={() => onViewCaseStudy(brand.id)}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-silver-200 text-silver-950 rounded-full text-xs tracking-wide hover:border-silver-950 hover:bg-silver-950 hover:text-white transition-all group/btn cursor-pointer whitespace-nowrap"
        >
          <span>View Case Study</span>
          <i className="ri-arrow-right-line text-sm group-hover/btn:translate-x-1 transition-transform"></i>
        </button>
      </div>
    </div>
  );
}