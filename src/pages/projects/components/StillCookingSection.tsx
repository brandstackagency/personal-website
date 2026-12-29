import Reveal from '@/components/feature/Reveal';
import type { BrandData } from '@/pages/projects/components/BrandDetailModal';
import { categoryChipClass } from '@/pages/projects/brandsData';

interface StillCookingSectionProps {
  brands: BrandData[];
  onOpen: (brand: BrandData) => void;
}

export default function StillCookingSection({ brands, onOpen }: StillCookingSectionProps) {
  if (brands.length === 0) return null;

  return (
    <Reveal>
      <section className="px-4 sm:px-6 lg:px-10 pb-16">
        <div className="max-w-7xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl border border-silver-200 bg-white p-6 sm:p-8 lg:p-10">
            {/* Warm ember wash */}
            <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-amber-100/50 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-orange-100/40 blur-3xl" />

            {/* Header */}
            <div className="relative flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-200 text-[11px] tracking-[0.2em] uppercase text-amber-800 mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                  In progress
                </span>
                <h2 className="font-display font-medium text-ink-gradient text-2xl sm:text-3xl lg:text-4xl leading-tight">
                  Still Cooking
                </h2>
                <p className="text-sm text-silver-600 mt-2 max-w-xl leading-relaxed">
                  Fresh work still in the kitchen. These projects are being written up right now - the full case studies will be served very soon.
                </p>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <div className="w-11 h-11 flex items-center justify-center rounded-full bg-amber-50 border border-amber-200">
                  <i className="ri-fire-line text-xl text-amber-600" />
                </div>
                <span className="text-sm text-silver-500 whitespace-nowrap">{brands.length} in the works</span>
              </div>
            </div>

            {/* Cards */}
            <div className="relative grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {brands.map((brand) => (
                <button
                  key={brand.id}
                  onClick={() => onOpen(brand)}
                  className="group text-left bg-silver-50 border border-silver-200 rounded-2xl overflow-hidden hover:-translate-y-1 hover:border-silver-400 transition-all duration-300 cursor-pointer flex flex-col"
                >
                  <div className={`relative w-full h-36 sm:h-40 overflow-hidden bg-silver-100 flex-shrink-0 ${brand.keepColor ? 'brand-color' : ''}`}>
                    <img
                      src={brand.coverImage}
                      alt={brand.name}
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    <span className="absolute top-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/90 text-[10px] font-semibold text-amber-700">
                      <i className="ri-fire-line text-[10px]" />
                      Cooking
                    </span>
                  </div>
                  <div className="p-4 flex flex-col flex-1">
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <h3 className="font-semibold text-silver-950 text-sm sm:text-base leading-tight group-hover:text-silver-600 transition-colors">
                        {brand.name}
                      </h3>
                      {brand.categories[0] && (
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium whitespace-nowrap flex-shrink-0 ${categoryChipClass}`}>
                          {brand.categories[0]}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-silver-500 font-medium mb-1.5">{brand.tagline}</p>
                    <p className="text-xs text-silver-600 line-clamp-2 leading-relaxed flex-1">{brand.description}</p>
                    <div className="mt-3 pt-3 border-t border-silver-200 flex items-center gap-1 text-amber-700 text-xs font-medium">
                      <i className="ri-fire-line text-sm" />
                      <span>Coming soon</span>
                      <i className="ri-arrow-right-line text-sm group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}