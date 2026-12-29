import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export default function MyBrandsSection() {
  const { ref: sectionRef, isVisible: sectionVisible } = useScrollAnimation(0.2);
  const { ref: card1Ref, isVisible: card1Visible } = useScrollAnimation(0.2);
  const { ref: card2Ref, isVisible: card2Visible } = useScrollAnimation(0.2);

  return (
    <section
      id="my-brands"
      ref={sectionRef}
      className="py-24 sm:py-32 lg:py-40 px-6 bg-silver-100 border-y border-silver-200"
    >
      <div className="max-w-6xl mx-auto">
        <div
          className={`text-center mb-20 sm:mb-24 transition-all duration-1000 ${
            sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-[11px] sm:text-xs tracking-[0.3em] text-silver-500 uppercase">Ventures</span>
          <h2 className="font-display font-medium text-ink-gradient mt-5 text-3xl sm:text-4xl lg:text-5xl">My Brands</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 max-w-5xl mx-auto">
          {/* Brandstack - boutique growth marketing agency */}
          <a
            href="https://www.brandstackagency.site"
            target="_blank"
            rel="noopener noreferrer"
            ref={card1Ref}
            className={`group relative flex flex-col border border-silver-200 rounded-lg p-8 sm:p-10 transition-all duration-500 hover:border-silver-400 cursor-pointer bg-white ${
              card1Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="w-12 h-12 flex items-center justify-center border border-silver-200 bg-silver-50 rounded-full mb-8 group-hover:border-silver-400 transition-colors duration-300">
              <i className="ri-line-chart-line text-xl text-silver-700"></i>
            </div>

            <h3 className="font-display text-2xl font-medium text-silver-950 mb-2">Brandstack</h3>
            <p className="text-sm tracking-wide text-silver-500 mb-6">Boutique Growth Marketing Agency</p>

            <p className="text-silver-600 text-sm leading-relaxed mb-8 flex-1">
              My boutique growth marketing agency - blending brand strategy, digital growth, and data-driven campaigns for ambitious brands.
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {['Brand Strategy', 'Growth Marketing', 'Digital Campaigns'].map((tag) => (
                <span key={tag} className="px-3 py-1.5 border border-silver-200 text-silver-600 text-xs rounded-full whitespace-nowrap">{tag}</span>
              ))}
            </div>

            <span className="flex items-center gap-2 text-sm text-silver-950 tracking-wide whitespace-nowrap">
              Visit Website
              <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform duration-300"></i>
            </span>
          </a>

          {/* CNXT Africa - creator community */}
          <a
            href="https://www.cnxtafrica.com"
            target="_blank"
            rel="noopener noreferrer"
            ref={card2Ref}
            className={`group relative flex flex-col border border-silver-200 rounded-lg p-8 sm:p-10 transition-all duration-500 hover:border-silver-400 cursor-pointer bg-white ${
              card2Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="w-12 h-12 flex items-center justify-center border border-silver-200 bg-silver-50 rounded-full mb-8 group-hover:border-silver-400 transition-colors duration-300">
              <i className="ri-team-line text-xl text-silver-700"></i>
            </div>

            <h3 className="font-display text-2xl font-medium text-silver-950 mb-2">CNXT Africa</h3>
            <p className="text-sm tracking-wide text-silver-500 mb-6">Creator Community</p>

            <p className="text-silver-600 text-sm leading-relaxed mb-8 flex-1">
              A creator community I'm building - empowering African creators with the tools, resources, and network to grow.
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {['Creator Economy', 'Community Building', 'Creator Network'].map((tag) => (
                <span key={tag} className="px-3 py-1.5 border border-silver-200 text-silver-600 text-xs rounded-full whitespace-nowrap">{tag}</span>
              ))}
            </div>

            <span className="flex items-center gap-2 text-sm text-silver-950 tracking-wide whitespace-nowrap">
              Visit Website
              <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform duration-300"></i>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}