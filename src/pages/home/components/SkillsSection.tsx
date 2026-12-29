import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const skillCategories = [
  {
    icon: 'ri-rocket-2-line',
    title: 'Strategy & GTM',
    skills: [
      { name: 'GTM Strategy', level: 95 },
      { name: 'Brand Positioning', level: 92 },
      { name: 'Market Research', level: 88 },
      { name: 'Competitive Analysis', level: 85 },
    ],
  },
  {
    icon: 'ri-group-line',
    title: 'Community & Growth',
    skills: [
      { name: 'Community Building', level: 97 },
      { name: 'Growth Hacking', level: 90 },
      { name: 'Performance Marketing', level: 88 },
      { name: 'Influencer Marketing', level: 93 },
    ],
  },
  {
    icon: 'ri-palette-line',
    title: 'Creative & Content',
    skills: [
      { name: 'Content Strategy', level: 94 },
      { name: 'Experiential Marketing', level: 96 },
      { name: 'Campaign Management', level: 91 },
      { name: 'PR & Communications', level: 89 },
    ],
  },
  {
    icon: 'ri-bar-chart-box-line',
    title: 'Digital & Analytics',
    skills: [
      { name: 'Digital Marketing', level: 92 },
      { name: 'Social Media Strategy', level: 95 },
      { name: 'Data-Driven Decisions', level: 87 },
      { name: 'Event Coordination', level: 90 },
    ],
  },
];

const tools = [
  { name: 'Meta Ads', icon: 'ri-facebook-box-line' },
  { name: 'Google Analytics', icon: 'ri-google-line' },
  { name: 'HubSpot', icon: 'ri-layout-line' },
  { name: 'Notion', icon: 'ri-file-text-line' },
  { name: 'Canva', icon: 'ri-image-edit-line' },
  { name: 'Mailchimp', icon: 'ri-mail-send-line' },
  { name: 'Hootsuite', icon: 'ri-share-line' },
  { name: 'Asana', icon: 'ri-task-line' },
  { name: 'Figma', icon: 'ri-pen-nib-line' },
  { name: 'TikTok Ads', icon: 'ri-tiktok-line' },
];

export default function SkillsSection() {
  const { ref, isVisible } = useScrollAnimation(0.15);

  return (
    <section
      id="skills"
      ref={ref}
      className="py-24 sm:py-32 lg:py-40 bg-white border-y border-silver-200"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className={`${isVisible ? 'animate-fade-in' : 'opacity-0'} text-center mb-20 lg:mb-28`}>
          <span className="text-[11px] sm:text-xs tracking-[0.3em] text-silver-500 uppercase">Expertise</span>
          <h2 className="font-display font-medium text-ink-gradient mt-5 leading-tight
            text-3xl sm:text-4xl lg:text-5xl">
            Skills &amp; Expertise
          </h2>
        </div>

        {/* Skill Category Cards - borderless, thin silver rules */}
        <div className={`${isVisible ? 'animate-slide-up' : 'opacity-0'} grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-14 mb-24 sm:mb-32`}>
          {skillCategories.map((category, idx) => (
            <div key={idx}>
              <div className="w-10 h-10 flex items-center justify-center border border-silver-200 bg-silver-50 rounded-full mb-6">
                <i className={`${category.icon} text-lg text-silver-700`}></i>
              </div>
              <h3 className="font-display text-lg font-medium text-silver-950 mb-6">
                {category.title}
              </h3>

              <div className="space-y-5">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx}>
                    <div className="flex justify-between items-baseline mb-2">
                      <span className="text-xs text-silver-500 tracking-wide">{skill.name}</span>
                      <span className="text-xs text-silver-600 tabular-nums">{skill.level}%</span>
                    </div>
                    <div className="h-px bg-silver-200 relative overflow-hidden">
                      <div
                        className="absolute inset-y-0 left-0 bg-gradient-to-r from-silver-400 to-silver-800 transition-all duration-1000"
                        style={{
                          width: isVisible ? `${skill.level}%` : '0%',
                          transitionDelay: `${idx * 100 + sIdx * 80}ms`,
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Core Competencies */}
        <div className={`${isVisible ? 'animate-fade-in' : 'opacity-0'} mb-20 sm:mb-24`}>
          <h3 className="text-center text-[11px] sm:text-xs tracking-[0.3em] text-silver-500 uppercase mb-9">
            Core Competencies
          </h3>
          <div className="flex flex-wrap justify-center gap-2.5">
            {[
              'GTM Strategy', 'Community Building', 'Performance Marketing', 'Brand Storytelling',
              'Influencer Strategy', 'Experiential Marketing', 'Content Creation', 'PR & Outreach',
              'Campaign Management', 'Social Media Growth', 'Growth Hacking', 'Event Production',
            ].map((tag, idx) => (
              <span
                key={idx}
                className="px-4 py-2 border border-silver-200 bg-silver-50 text-silver-600 rounded-full text-xs tracking-wide hover:border-silver-400 hover:text-silver-950 transition-colors cursor-default whitespace-nowrap"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Tools strip - borderless */}
        <div className={`${isVisible ? 'animate-slide-up' : 'opacity-0'} border-t border-silver-200 pt-14`}>
          <p className="text-center text-[11px] sm:text-xs tracking-[0.3em] text-silver-500 uppercase mb-12">
            Tools &amp; Platforms
          </p>
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-8">
            {tools.map((tool, idx) => (
              <div key={idx} className="flex flex-col items-center gap-2 group cursor-default">
                <i className={`${tool.icon} text-2xl text-silver-500 group-hover:text-silver-950 transition-colors duration-300`}></i>
                <span className="text-[11px] text-silver-600 tracking-wide whitespace-nowrap">{tool.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}