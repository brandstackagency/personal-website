import type { CaseStudy } from './BrandDetailModal';
import Reveal from '@/components/feature/Reveal';

interface CaseStudyBlogProps {
  caseStudy: CaseStudy;
  variant?: 'light' | 'dark';
}

export default function CaseStudyBlog({ caseStudy, variant = 'dark' }: CaseStudyBlogProps) {
  const light = variant === 'light';

  const leadClass = light
    ? 'text-silver-900'
    : 'text-shimmer';
  const headingClass = light
    ? 'text-silver-950'
    : 'text-silver-50';
  const bodyClass = light
    ? 'text-silver-600'
    : 'text-silver-400';
  const labelClass = light
    ? 'text-silver-500'
    : 'text-silver-500';
  const metaValueClass = light
    ? 'text-silver-900'
    : 'text-silver-100';
  const disciplineClass = light
    ? 'text-silver-600'
    : 'text-silver-500';
  const dividerClass = light
    ? 'border-silver-200'
    : 'border-silver-500/15';
  const leadBorder = light
    ? 'border-silver-300'
    : 'border-silver-500/30';
  const statCard = light
    ? 'border border-silver-200 rounded-lg p-5 bg-white'
    : 'border border-silver-500/15 rounded-lg p-5 bg-[#101216]';
  const statValue = light
    ? 'text-ink-gradient'
    : 'text-shimmer';

  return (
    <article className="mb-8">
      {/* Lead - editorial headline + disciplines */}
      <Reveal>
        <header className={`mb-9 border-l-2 pl-5 sm:pl-6 ${leadBorder}`}>
          <p className={`font-display text-lg sm:text-xl md:text-2xl font-medium leading-snug ${leadClass}`}>
            {caseStudy.title}
          </p>
          {caseStudy.disciplines.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 mt-4">
              {caseStudy.disciplines.map((discipline, index) => (
                <span key={discipline} className={`flex items-center gap-2 text-xs tracking-wide ${disciplineClass}`}>
                  <span>{discipline}</span>
                  {index < caseStudy.disciplines.length - 1 && <span className="text-silver-400">·</span>}
                </span>
              ))}
            </div>
          )}
        </header>
      </Reveal>

      {/* Meta grid */}
      <Reveal delay={80}>
        <div className={`grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-6 py-6 border-y mb-12 ${dividerClass}`}>
          {caseStudy.meta.map((item) => (
            <div key={item.label}>
              <div className={`text-[10px] sm:text-[11px] tracking-[0.2em] uppercase mb-2 ${labelClass}`}>{item.label}</div>
              <div className={`text-sm leading-snug ${metaValueClass}`}>{item.value}</div>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Narrative sections - blog style */}
      <div className="space-y-11">
        {caseStudy.sections.map((section, sectionIndex) => (
          <Reveal key={section.heading} delay={(sectionIndex % 2) * 60}>
            <section>
              <h3 className={`font-display text-xl sm:text-2xl font-medium mb-4 ${headingClass}`}>{section.heading}</h3>
              <div className="space-y-4">
                {section.body.map((paragraph, index) => (
                  <p key={index} className={`text-sm sm:text-base leading-relaxed ${bodyClass}`}>{paragraph}</p>
                ))}
              </div>
            </section>
          </Reveal>
        ))}

        {/* Impact */}
        <Reveal>
          <section>
            <h3 className={`font-display text-xl sm:text-2xl font-medium mb-6 ${headingClass}`}>{caseStudy.impact.heading}</h3>
            {caseStudy.impact.stats.length > 0 && (
              <div
                className={`grid gap-4 sm:gap-5 mb-7 ${
                  caseStudy.impact.stats.length >= 4
                    ? 'grid-cols-2 lg:grid-cols-4'
                    : 'grid-cols-1 sm:grid-cols-3'
                }`}
              >
                {caseStudy.impact.stats.map((stat) => (
                  <div key={stat.label} className={statCard}>
                    <div className={`font-display text-3xl sm:text-4xl leading-none mb-3 ${statValue}`}>{stat.value}</div>
                    <div className={`text-xs leading-snug ${light ? 'text-silver-500' : 'text-silver-500'}`}>{stat.label}</div>
                  </div>
                ))}
              </div>
            )}
            <div className="space-y-4">
              {caseStudy.impact.body.map((paragraph, index) => (
                <p key={index} className={`text-sm sm:text-base leading-relaxed ${bodyClass}`}>{paragraph}</p>
              ))}
            </div>
          </section>
        </Reveal>

        {/* Optional key deliverables */}
        {caseStudy.deliverables && caseStudy.deliverables.length > 0 && (
          <Reveal>
            <section>
              <h3 className={`font-display text-xl sm:text-2xl font-medium mb-6 ${headingClass}`}>Key Deliverables</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                {caseStudy.deliverables.map((item) => (
                  <div key={item.title} className={statCard}>
                    <div className={`font-display text-base sm:text-lg font-medium mb-2 ${metaValueClass}`}>{item.title}</div>
                    <p className={`text-xs sm:text-sm leading-relaxed ${bodyClass}`}>{item.description}</p>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>
        )}

        {/* Optional closing / takeaway */}
        {caseStudy.closing && (
          <Reveal>
            <section>
              <h3 className={`font-display text-xl sm:text-2xl font-medium mb-4 ${headingClass}`}>{caseStudy.closing.heading}</h3>
              <div className="space-y-4">
                {caseStudy.closing.body.map((paragraph, index) => (
                  <p key={index} className={`text-sm sm:text-base leading-relaxed ${bodyClass}`}>{paragraph}</p>
                ))}
              </div>
            </section>
          </Reveal>
        )}
      </div>
    </article>
  );
}