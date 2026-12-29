import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export default function AboutSection() {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section id="about" ref={ref} className="py-24 sm:py-32 lg:py-40 bg-silver-50 overflow-x-hidden">
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        {/* About Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className={`${isVisible ? 'animate-slide-in-left' : 'opacity-0'} lg:col-span-5`}>
            <div className="w-full h-72 sm:h-[440px] lg:h-[520px] border border-silver-200 bg-silver-100 rounded-lg overflow-hidden">
              <img
                src="https://static.readdy.ai/image/f4a2a26b11f27f3319c3aa0e3efbc59d/1f0e42483867f2ca17da10e18274f985.jpeg"
                alt="About Genevieve Joan - The Strategy Queen"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Text */}
          <div className={`${isVisible ? 'animate-slide-in-right' : 'opacity-0'} lg:col-span-7`}>
            <span className="text-[11px] sm:text-xs tracking-[0.3em] text-silver-500 uppercase">About</span>

            <h2 className="font-display font-medium text-ink-gradient mt-5 mb-8 leading-[1.15]
              text-3xl sm:text-4xl lg:text-5xl">
              Crafting strategies that drive growth
            </h2>

            <p className="text-silver-600 leading-relaxed mb-5 text-sm sm:text-base">
              I'm a marketing communication professional and brand strategist with over <strong className="text-silver-900 font-medium">6 years of experience</strong> helping brands tell their stories and achieve meaningful growth.
            </p>
            <p className="text-silver-600 leading-relaxed mb-10 text-sm sm:text-base">
              My approach blends <strong className="text-silver-900 font-medium">data-driven insight</strong> with <strong className="text-silver-900 font-medium">creative storytelling</strong> to build authentic connections between brands and their audiences.
            </p>

            <div className="flex flex-wrap gap-2">
              {['Brand Strategy', 'Growth Marketing', 'Campaign Management', 'Community Building', 'Content Strategy', 'Experiential Marketing'].map((skill, index) => (
                <span
                  key={index}
                  className="px-4 py-1.5 border border-silver-200 bg-white text-silver-600 rounded-full text-xs tracking-wide hover:border-silver-400 hover:text-silver-950 transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}