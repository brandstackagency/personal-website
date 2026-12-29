import type { BrandData } from './components/BrandDetailModal';

export const STORAGE_KEY = 'genevieve_portfolio_brands';
export const BIO_STORAGE_KEY = 'genevieve_portfolio_bio';

export const DEFAULT_BIO = {
  headline: "Brands I've Worked With",
  subheadline: 'Marketing Communication Professional · Brand Strategist · Community Builder',
  bio: 'I help brands grow through strategic storytelling, community-led campaigns, and data-driven marketing. From go-to-market launches to experiential activations, every project is built around one goal - results that last.',
};

export const initialBrands: BrandData[] = [
  {
    id: 1,
    name: 'Tonivia Makeup',
    categories: ['Brand Strategy', 'Influencer Marketing', 'Experiential'],
    tagline: 'Makeup Brand',
    description: 'Positioning, creator-led UGC and five product launches that turned attention into sales.',
    fullDescription: 'Tonivia Makeup was a new private-label cosmetics brand entering a highly competitive beauty market with a growing portfolio of products. I led the Brandstack team in building its positioning, marketing infrastructure, and a repeatable go-to-market strategy across roughly five product launches - connecting digital discovery, community engagement, physical experiences, and e-commerce to turn attention into consistent sales.',
    logo: '',
    coverImage: 'https://storage.helloreaddy.io/project_files/704cdbcc-58e1-4abd-9d0c-a8130fbaca06/d11e94e5-15d4-4188-adf2-4de9ff587501_compressed_AZWQ2264.webp',
    keepColor: true,
    coverCaption: 'Tonivia Makeup - Product Launch Campaign',
    gallery: [
      { url: 'https://storage.helloreaddy.io/project_files/704cdbcc-58e1-4abd-9d0c-a8130fbaca06/0577b2fc-5a63-4203-8174-da1a609dec5d_compressed_AYGL8716.webp', caption: 'Matte Ambition foundation campaign' },
      { url: 'https://storage.helloreaddy.io/project_files/704cdbcc-58e1-4abd-9d0c-a8130fbaca06/5010054c-20fc-457e-8c19-e6246f9a3626_compressed_IMG_2277.webp', caption: 'Community activation and product giveaway' },
      { url: 'https://storage.helloreaddy.io/project_files/704cdbcc-58e1-4abd-9d0c-a8130fbaca06/cebd4b52-f35a-48ae-b46d-28e34eaf1fe1_compressed_IMG_9211.webp', caption: 'Eyeshadow palette launch' },
    ],
    videoGallery: [],
    website: 'https://www.instagram.com/toniviamakeup',
    featured: false,
    achievements: [
      'Supported ~5 product launches across categories',
      '~10K average reported units sold per launch',
      '~50K estimated units sold across launches',
      'Built a creator-led UGC and acquisition engine',
    ],
    caseStudy: {
      title: 'Building a beauty brand that could consistently turn attention into sales.',
      disciplines: ['Brand Positioning', 'Go-to-Market', 'UGC & Creator Marketing', 'Experiential Marketing', 'Performance Growth'],
      meta: [
        { label: 'My Role', value: 'Brand & Growth Strategy Lead' },
        { label: 'Industry', value: 'Beauty & Cosmetics' },
        { label: 'Business Model', value: 'Private-label cosmetics' },
        { label: 'Team', value: 'Brandstack' },
      ],
      sections: [
        {
          heading: 'The challenge',
          body: [
            'Tonivia Makeup was a new private-label cosmetics brand entering a highly competitive beauty market with a growing portfolio of products.',
            'The business needed more than awareness. It needed a recognizable brand, an engaged customer community, a reliable route to purchase, and a repeatable strategy for launching new products.',
            'Working with a limited marketing budget, I was responsible for leading the team in developing Tonivia\'s positioning, marketing infrastructure, and growth strategy across multiple product launches.',
            'The objective was to build a brand people could discover, trust, experience, and consistently buy from.',
          ],
        },
        {
          heading: 'My approach',
          body: [
            'I led the development of an integrated brand and growth strategy that connected digital discovery, customer engagement, physical experiences, and e-commerce.',
            'My first priority was establishing the marketing foundation. Working with the Brandstack team, we strengthened Tonivia\'s positioning, developed its communication direction, and incorporated e-commerce infrastructure to support purchases and sales tracking.',
            'Recognizing how strongly beauty purchases are influenced by demonstrations and relatable experiences, I prioritized user-generated content as a central part of our acquisition strategy.',
            'I directed the team in developing creator-led campaigns, product demonstrations, tutorials, and social content that showed Tonivia\'s products in everyday use.',
            'Instagram and TikTok became our primary digital growth channels, supported by paid advertising to increase reach and drive purchase intent.',
            'We also built community engagement into the strategy, using ongoing interactions and product-led content to strengthen customer familiarity and trust.',
          ],
        },
        {
          heading: 'Taking the brand beyond digital',
          body: [
            'One of my priorities was ensuring Tonivia\'s growth wasn\'t dependent on online marketing alone.',
            'I led the team in extending the brand into physical environments through experiential marketing activations at trade fairs.',
            'These activations brought Tonivia directly to prospective customers, allowing them to test products, ask questions, interact with the brand, and purchase on-site.',
            'This was particularly valuable for cosmetics, where seeing shades, exploring textures, and experiencing products firsthand can influence purchasing decisions.',
            'By connecting digital campaigns with physical experiences, we created more opportunities for customer acquisition, product discovery, and sales.',
          ],
        },
        {
          heading: 'Scaling across product launches',
          body: [
            'Across approximately five product launches, I oversaw the coordination of brand campaigns spanning foundations, lip glosses, eyeshadows, cluster lashes, and beauty accessories.',
            'Each product category required a different communication approach, so I worked with the team to adapt creative direction, UGC, advertising, and campaign execution to the specific product and its intended audience.',
            'Our approach combined organic content, community engagement, paid advertising, e-commerce, and experiential marketing into a repeatable go-to-market process.',
            'Rather than treating each launch as an isolated campaign, we focused on building a marketing system that could support Tonivia\'s expanding product portfolio.',
          ],
        },
      ],
      impact: {
        heading: 'The impact',
        stats: [
          { value: '~5', label: 'Product launches supported' },
          { value: '~10K', label: 'Average reported units sold per launch' },
          { value: '~50K', label: 'Estimated units sold across launches' },
        ],
        body: [
          'Tonivia experienced strong demand across its product portfolio, with several launches selling through available inventory.',
          'We measured performance using e-commerce sales records, advertising analytics, social platform insights, and campaign results to evaluate the relationship between marketing activity and commercial performance.',
          'The engagement demonstrates my ability to lead integrated marketing teams, manage multi-channel campaigns, build growth systems under budget constraints, and connect brand-building activities to business outcomes.',
        ],
      },
    },
  },
  {
    id: 2,
    name: 'Announce Africa',
    categories: ['Brand Strategy', 'Community Building', 'Performance Marketing'],
    tagline: 'Event Ticketing Platform',
    description: 'Beyond ticketing: on-site operations, partnerships and ~1M campaign impressions.',
    fullDescription: 'Announce Africa was a digital ticketing platform operating in a competitive event technology market. As Head of Marketing & Growth, I led the growth strategy, strengthened the commercial offering, and built a system that could attract, convert, and retain event partners - positioning the platform as an event organizer\'s growth and operations partner rather than just another ticketing tool.',
    logo: '',
    coverImage: 'https://storage.helloreaddy.io/project_files/704cdbcc-58e1-4abd-9d0c-a8130fbaca06/3a23efe7-6096-4e75-b38e-e05c8e1a2023_compressed_WhatsApp-Image-2025-02-13-at-18.22.08_105de2bd.webp',
    coverCaption: 'Announce Africa - Sound Eclipse Campaign',
    keepColor: true,
    gallery: [
      { url: 'https://storage.helloreaddy.io/project_files/704cdbcc-58e1-4abd-9d0c-a8130fbaca06/1f38155e-01e1-4417-8e3f-51f6a9a2479f_compressed_Announce-black-full.webp', caption: 'Announce Africa brand mark' },
      { url: 'https://storage.helloreaddy.io/project_files/704cdbcc-58e1-4abd-9d0c-a8130fbaca06/c6a3e20a-f804-40e2-9bcd-6b2e689fe07e_compressed_5-1.webp', caption: 'V3 by Group Collective - ticketed event campaign' },
      { url: 'https://storage.helloreaddy.io/project_files/704cdbcc-58e1-4abd-9d0c-a8130fbaca06/f49a90b0-562e-48a3-958a-a41854330d24_compressed_4-1.webp', caption: 'House Arrest: Owanbe - event campaign' },
      { url: 'https://storage.helloreaddy.io/project_files/704cdbcc-58e1-4abd-9d0c-a8130fbaca06/43e390a3-31c7-4020-b387-cde9d269064f_compressed_3-1.webp', caption: 'Sound Eclipse: Lunar Uprising - event campaign' },
    ],
    videoGallery: [],
    website: 'https://www.announce.africa',
    featured: false,
    achievements: [
      'Supported ~20 events with on-site operations',
      '5 key brand and event partnerships',
      '~1M reported combined campaign impressions',
      'Built a ~5K community audience',
    ],
    caseStudy: {
      title: 'Beyond ticketing: Building a growth engine for an event technology platform.',
      disciplines: ['Growth Strategy', 'Commercial Positioning', 'Strategic Partnerships', 'Performance Marketing', 'Experiential Operations'],
      meta: [
        { label: 'My Role', value: 'Head of Marketing & Growth' },
        { label: 'Industry', value: 'Event Technology' },
        { label: 'Business Model', value: 'Ticketing & Event Services' },
        { label: 'Core Focus', value: 'Commercial Growth & Market Positioning' },
      ],
      sections: [
        {
          heading: 'The challenge',
          body: [
            'Announce Africa was a digital ticketing platform operating in a competitive event technology market.',
            'While the platform enabled organizers to list events, sell tickets, and manage admissions, I recognized that ticketing functionality alone wasn\'t enough to create a strong competitive advantage.',
            'The business needed a clearer market position, stronger relationships with event organizers, and additional opportunities to generate revenue.',
            'As Head of Marketing & Growth, my responsibility was to lead the growth strategy, strengthen the brand\'s commercial offering, and build a system that could attract, convert, and retain event partners.',
            'My objective was to move Announce Africa from being just another ticketing platform to becoming an event organizer\'s preferred growth and operations partner.',
          ],
        },
        {
          heading: 'My approach',
          body: [
            'I developed a growth strategy built around three priorities: commercial positioning, strategic partnerships, and a stronger customer experience.',
            'Rather than competing primarily on ticketing features, I focused on understanding what organizers needed throughout the event lifecycle.',
            'This informed our decision to position Announce Africa as an event organizer\'s best friend, offering support that extended beyond ticket sales.',
            'I led the team in developing tailored partnership packages that combined ticketing services with promotional support, paid advertising, branded materials, and on-site event operations.',
            'We prioritized organizers with recurring events, recognizing the opportunity to build longer-term commercial relationships rather than relying entirely on one-off transactions.',
            'I also directed our partnership development efforts, including opportunities to connect organizers with potential sponsors and complementary brands.',
            'The goal was to make Announce Africa more valuable to its partners while creating additional opportunities for repeat business and revenue growth.',
          ],
        },
        {
          heading: 'Building a stronger event experience',
          body: [
            'One of the most significant initiatives I led was the development of Announce Africa\'s on-site ticketing experience.',
            'I coordinated the team responsible for sourcing and producing the physical infrastructure required to bring the brand into event spaces.',
            'This included branded gazebos, staff apparel, ticketing wristbands, event-day materials, and the recruitment and coordination of brand representatives.',
            'We developed an on-site service model that supported guest check-in, ticket verification, wristband tagging, and attendance tracking.',
            'I also introduced a more flexible approach to event staffing and presentation, allowing representatives to dress in ways that complemented the atmosphere of individual events while maintaining the brand\'s identity.',
            'This transformed Announce Africa\'s presence from a digital ticketing service into a more visible, hands-on event partner.',
            'It also strengthened our commercial proposition by giving organizers another practical reason to choose the platform.',
          ],
        },
        {
          heading: 'Driving acquisition and partnerships',
          body: [
            'Alongside the service expansion, I led the development and execution of marketing initiatives designed to attract both event organizers and ticket buyers.',
            'Instagram served as a key discovery and promotional channel, supported by paid advertising, event campaigns, and strategic partnerships.',
            'I coordinated marketing support for partner events, helping organizers increase visibility and encourage ticket purchases while strengthening Announce Africa\'s presence in the market.',
            'On the business development side, I focused on identifying high-potential organizers, structuring relevant offers, and maintaining relationships that could extend across multiple events.',
            'We also worked on building the platform\'s broader community, creating an audience that could engage with the brand beyond individual event campaigns.',
            'This approach connected marketing, partnerships, customer experience, and commercial growth into one strategy.',
          ],
        },
      ],
      impact: {
        heading: 'The impact',
        stats: [
          { value: '~20', label: 'Events supported with on-site operations' },
          { value: '5', label: 'Key brand and event partnerships' },
          { value: '~1M', label: 'Reported combined campaign impressions' },
          { value: '~5K', label: 'Community audience' },
        ],
        body: [
          'Approximate project-reported figures, subject to final verification. Revenue and ticket-sales figures remain confidential.',
          'Beyond these metrics, the work helped strengthen Announce Africa\'s commercial offering through on-site event services, tailored organizer packages, and partnership opportunities.',
          'We established a more recognizable presence at events, supported ticket sales across partner campaigns, and developed a growth approach focused on both customer acquisition and long-term relationships.',
        ],
      },
      closing: {
        heading: 'My leadership takeaway',
        body: [
          'Announce Africa was an opportunity to demonstrate how I approach growth beyond conventional marketing.',
          'I didn\'t see the challenge as simply getting more people to visit a ticketing website.',
          'I saw an opportunity to rethink the business\'s value proposition, develop additional services, and create stronger reasons for customers to choose and continue working with the platform.',
          'That required coordinating people across marketing, partnerships, creative production, event operations, and business development, while ensuring our activities supported the company\'s commercial objectives.',
          'The project reflects my ability to connect strategy with execution, lead multidisciplinary teams, and identify growth opportunities that extend beyond marketing campaigns into the business model itself.',
        ],
      },
    },
  },
  {
    id: 3,
    name: 'BOBL',
    categories: ['Brand Strategy', 'Community Building'],
    tagline: 'Social Networking Platform',
    description: 'Turning a location-based social networking concept into an active digital community.',
    fullDescription: 'Led the brand repositioning and go-to-market strategy for BOBL, a location-based social networking platform built around smaller, interconnected communities called bubbles. Worked with the Brandstack team to take the concept from an early-stage idea to a clearly positioned brand with an emerging user base and measurable participation.',
    logo: 'https://storage.helloreaddy.io/project_files/704cdbcc-58e1-4abd-9d0c-a8130fbaca06/47a3df22-b57b-482c-ae60-b1c20234a0bb_compressed_Bobl-Logomark-outlined.webp',
    coverImage: 'https://storage.helloreaddy.io/project_files/704cdbcc-58e1-4abd-9d0c-a8130fbaca06/1a137bd8-8a18-4246-aab8-3935dd3c4197_compressed_UNILAG-3b.webp',
    coverCaption: 'BOBL - Brand launch campaign at UNILAG',
    keepColor: true,
    gallery: [
      { url: 'https://storage.helloreaddy.io/project_files/704cdbcc-58e1-4abd-9d0c-a8130fbaca06/cf4127d7-fd1c-4804-bb38-a42415e51926_compressed_NYSC-2.webp', caption: 'NYSC early adopter campaign' },
      { url: 'https://storage.helloreaddy.io/project_files/704cdbcc-58e1-4abd-9d0c-a8130fbaca06/710c76a1-162b-43bc-a6ac-b49f0e17330e_compressed_u8132877994_put_a_blck_male_memoji_in_a_bubble_with_his_full__29caab1e-8bbd-4205-931c-4061d54bb3cd_1.webp', caption: 'Bubble character - community persona' },
      { url: 'https://storage.helloreaddy.io/project_files/704cdbcc-58e1-4abd-9d0c-a8130fbaca06/c4395abc-d581-4057-a802-70db1283ec45_compressed_u8132877994_put_a_blck_female_memoji_with_his_full_body_--v_7_a1a8572c-eb49-4bb6-bc1d-e3b0dc053b2d_3.webp', caption: 'Bubble character - community persona' },
    ],
    videoGallery: [],
    website: 'https://www.webobl.com',
    featured: false,
    achievements: [
      '850 users onboarded in ~1 month',
      '~95K reported platform activities',
      '4 core communities supported',
      '350 to 500 additional waitlist signups',
    ],
    caseStudy: {
      title: 'Turning a social networking concept into an active digital community.',
      disciplines: ['Brand Strategy', 'Creative Direction', 'Go-to-Market', 'Community Growth'],
      meta: [
        { label: 'My Role', value: 'Brand Strategist & Project Lead' },
        { label: 'Project Duration', value: '2.5 Months' },
        { label: 'Industry', value: 'Technology / Social Networking' },
        { label: 'Team', value: 'Brandstack' },
      ],
      sections: [
        {
          heading: 'The challenge',
          body: [
            'BOBL was an emerging location-based social networking platform built around the idea of smaller, interconnected communities called bubbles.',
            "The founder's vision was to help people discover and build meaningful connections within familiar locations, from university campuses to friendship groups and shared-interest communities.",
            "My responsibility was to lead the brand's repositioning and go-to-market strategy, with one primary objective: validate the concept by attracting early users and encouraging meaningful participation.",
            'We had a planned three-month engagement, which ultimately ran for approximately two and a half months.',
          ],
        },
        {
          heading: 'My approach',
          body: [
            'I led the Brandstack team through a brand and market assessment, identifying opportunities to make BOBL more relevant to a younger Nigerian audience.',
            'We developed a refreshed brand identity, expanding its existing sky-blue visual direction into a more expressive system built around bubbles, conversations, and community.',
            "I directed the strategic positioning and creative approach, ensuring that the brand's visual identity reflected the experience the founder wanted to create.",
            'For market entry, I developed a community-first growth strategy focused on Lagos, particularly UNILAG, LASU, NYSC members, and existing youth networks.',
            'My thinking was to start with smaller, highly connected audiences, establish participation within those communities, and gradually expand into larger networks.',
            "I coordinated the team's execution across Instagram marketing, paid advertising, community outreach, waitlist acquisition, and user engagement.",
          ],
        },
        {
          heading: 'Solving the onboarding challenge',
          body: [
            'Our initial acquisition efforts generated approximately 500 interested users in less than two days.',
            'While this demonstrated early demand, it also exposed limitations in the onboarding process.',
            'BOBL operated differently from traditional social platforms, and we needed to ensure users understood how to navigate and participate in the experience.',
            'I worked with the team to rethink the onboarding approach, introducing better user segmentation and a more structured, increasingly automated process to support adoption.',
            'We also supported four core communities and introduced interactive engagement initiatives to encourage activity beyond registration.',
          ],
        },
      ],
      impact: {
        heading: 'The impact',
        stats: [
          { value: '850', label: 'Users onboarded in approximately one month' },
          { value: '~95K', label: 'Reported platform activities' },
          { value: '4', label: 'Core communities supported' },
        ],
        body: [
          'Our work helped BOBL move from an early-stage concept to a more clearly positioned brand with an emerging user base and measurable participation.',
          'We also maintained an additional waitlist of approximately 350 to 500 prospective users as onboarding progressed.',
          "The project demonstrated my ability to lead cross-functional brand and growth initiatives, translate a founder's vision into an actionable market strategy, and adapt execution when operational challenges emerged.",
        ],
      },
    },
  },
  {
    id: 4,
    name: 'JuliRose Hotel',
    categories: ['Brand Strategy', 'PR & Media'],
    tagline: 'Luxury Hospitality Brand, Port Harcourt',
    description: 'Launch strategy with premium brand partnerships and full PR campaign.',
    fullDescription: 'Developed a comprehensive launch strategy for JuliRose Hotel, a hospitality brand with 120+ rooms in Port Harcourt, restaurant and cafe. Drove strategic partnerships with Singleton, Hennessy, Don Julio and Moet & Chandon. Launched a PR strategy creating buzz with The Sun, Vanguard, Guardian, and Business Day. Utilized UGC and influencer marketing for amplification. Created cohesive branding identity for the brand and all its sub-brands.',
    logo: '',
    coverImage: 'https://readdy.ai/api/search-image?query=luxury%20boutique%20hotel%20interior%20with%20elegant%20restaurant%20and%20cafe%20sophisticated%20hospitality%20brand%20with%20premium%20spirits%20display%20featuring%20hennessy%20and%20moet%20champagne%20upscale%20modern%20design%20with%20warm%20lighting%20professional%20hospitality%20photography%20refined%20and%20welcoming%20atmosphere&width=900&height=600&seq=julirose-cover-v2&orientation=landscape',
    coverCaption: 'JuliRose Hotel - Brand Launch',
    gallery: [
      { url: 'https://readdy.ai/api/search-image?query=luxury%20hotel%20lobby%20with%20premium%20spirits%20brands%20display%20hennessy%20singleton%20don%20julio%20moet%20chandon%20elegant%20event%20setup%20professional%20photography&width=800&height=600&seq=julirose-g1&orientation=landscape', caption: 'Premium spirits partnership display' },
      { url: 'https://readdy.ai/api/search-image?query=hotel%20pr%20launch%20event%20with%20media%20journalists%20and%20influencers%20at%20a%20luxury%20hospitality%20brand%20opening%20night%20professional%20event%20photography&width=800&height=600&seq=julirose-g2&orientation=landscape', caption: 'PR launch - media & influencer night' },
      { url: 'https://readdy.ai/api/search-image?query=luxury%20hotel%20restaurant%20interior%20with%20elegant%20table%20settings%20and%20warm%20ambient%20lighting%20professional%20interior%20photography&width=800&height=600&seq=julirose-g3&orientation=landscape', caption: 'Restaurant & cafe interior' },
    ],
    videoGallery: [],
    website: 'https://www.julirosehotel.com',
    featured: false,
    achievements: [
      'Partnerships with Singleton, Hennessy, Don Julio, Moet & Chandon',
      'PR coverage in Sun, Vanguard, Guardian, Business Day',
      'UGC and influencer marketing campaigns',
      'Full branding identity for brand and sub-brands',
      '120+ room hospitality brand launched',
    ],
  },
  {
    id: 5,
    name: 'H06 Rental',
    categories: ['Campaign', 'Performance Marketing'],
    tagline: 'Luxury Ride Service',
    description: 'Positioning a luxury car rental brand through cinematic storytelling.',
    fullDescription: 'H06 Rentals was a premium car rental brand offering luxury vehicles for executive travel, airport transfers, events, and personal occasions. I led the creative and strategic direction of its end-of-year campaign - translating the brand\'s premium positioning into cinematic storytelling and a reusable library of video and photographic assets.',
    logo: '',
    coverImage: 'https://storage.helloreaddy.io/project_files/704cdbcc-58e1-4abd-9d0c-a8130fbaca06/5b1e60db-20c9-46ea-b43a-de59ad05e3b2_compressed_DSC05328.webp',
    keepColor: true,
    coverCaption: 'H06 Rental - Brand Storytelling Identity',
    gallery: [
      { url: 'https://storage.helloreaddy.io/project_files/704cdbcc-58e1-4abd-9d0c-a8130fbaca06/d06f6fa6-418d-452c-9fee-3d8eb1c3eb9f_compressed_DSC05380.webp', caption: 'Executive travel and workday narrative' },
      { url: 'https://storage.helloreaddy.io/project_files/704cdbcc-58e1-4abd-9d0c-a8130fbaca06/3a1f1a76-6efc-4b00-a85d-58456beec356_compressed__NAS8302.webp', caption: 'In-vehicle lifestyle campaign' },
      { url: 'https://storage.helloreaddy.io/project_files/704cdbcc-58e1-4abd-9d0c-a8130fbaca06/2991931d-43f0-4bcf-a65f-aa7b7fd040c3_compressed__NAS7990.webp', caption: 'Fleet feature - Victoria Island, Lagos' },
      { url: 'https://storage.helloreaddy.io/project_files/704cdbcc-58e1-4abd-9d0c-a8130fbaca06/d83b32e7-4f51-427e-92ca-abf60f65b69d_compressed_DSC06241.webp', caption: 'Private aviation airport transfer' },
      { url: 'https://storage.helloreaddy.io/project_files/704cdbcc-58e1-4abd-9d0c-a8130fbaca06/e7e5af2d-acf4-406a-ba69-14c6d16144a3_compressed_DSC06113.webp', caption: 'Premium cabin experience' },
    ],
    videoGallery: [],
    website: undefined,
    featured: true,
    achievements: [
      'Led end-of-year cinematic brand campaign',
      'Developed multiple customer-lifestyle narratives',
      'Cinematic video and photography production',
      'Built a reusable marketing asset library',
    ],
    caseStudy: {
      title: 'Positioning a luxury car rental brand through cinematic storytelling.',
      disciplines: ['Brand Strategy', 'Creative Direction', 'Campaign Leadership', 'Content Production'],
      meta: [
        { label: 'My Role', value: 'Brand Strategy & Creative Lead' },
        { label: 'Industry', value: 'Luxury Mobility' },
        { label: 'Project', value: 'End-of-Year Brand Campaign' },
        { label: 'Team', value: 'Brandstack' },
      ],
      sections: [
        {
          heading: 'The challenge',
          body: [
            'H06 Rentals was a premium car rental brand offering luxury vehicles for executive travel, airport transfers, events, and personal occasions.',
            'The brand needed a stronger way to communicate its value beyond its fleet.',
            'For its end-of-year campaign, my responsibility was to lead the creative and strategic direction, developing a campaign that would reinforce H06\'s premium positioning while producing high-quality marketing assets for future use.',
            'I wanted to move the brand away from simply showing luxury vehicles and toward communicating the experience customers could expect when choosing H06.',
          ],
        },
        {
          heading: 'My approach',
          body: [
            'I developed a campaign concept built around the different lifestyles and occasions that bring customers to H06.',
            'Rather than creating a conventional car advertisement, I wanted to tell stories through the people using the service.',
            'Working with the Brandstack team, I developed creative scenarios covering executive travel, airport arrivals, private aviation-inspired experiences, social events, and dates.',
            'Each scenario was designed to communicate a different aspect of the customer\'s lifestyle while maintaining a consistent premium brand experience.',
            'I also placed particular emphasis on the service itself.',
            'From how staff welcomed customers to how vehicles were presented, I wanted the campaign to reflect the professionalism, comfort, and attention to detail associated with H06.',
            'My creative direction was built around one idea: the luxury wasn\'t just in the vehicle, but in the entire experience.',
          ],
        },
        {
          heading: 'Leading the campaign',
          body: [
            'I led the team in translating the campaign concept into a high-production visual experience.',
            'This involved aligning the creative direction, customer narratives, visual styling, and production requirements to ensure the final materials reflected the brand\'s positioning.',
            'We developed cinematic video content alongside a collection of professional photographs showcasing the fleet, customer experiences, and service interactions.',
            'I also ensured that the production served a purpose beyond the end-of-year campaign.',
            'The team created a reusable library of marketing assets that could support H06\'s ongoing social media content, brand communications, and future promotional activities.',
            'This allowed us to balance the creative ambition of the campaign with its longer-term commercial value.',
          ],
        },
      ],
      impact: {
        heading: 'The impact',
        stats: [],
        body: [
          'The campaign delivered a more cohesive visual expression of H06\'s premium positioning.',
          'By presenting the vehicles within realistic customer experiences, we helped communicate the brand\'s value beyond the physical product.',
          'The project produced a high-production brand campaign, multiple customer-focused narratives, and a reusable collection of video and photographic assets.',
          'It also gave H06 a stronger foundation for communicating the professionalism and lifestyle appeal of its service.',
        ],
      },
      closing: {
        heading: 'My leadership takeaway',
        body: [
          'H06 Rentals demonstrates my ability to translate a brand positioning objective into a complete creative campaign.',
          'I led the thinking behind the concept, coordinated the team\'s creative direction, and ensured that the production balanced storytelling, brand perception, and practical marketing needs.',
          'The experience reinforced my belief that strong creative work should do more than look impressive.',
          'It should communicate something meaningful about the business.',
          'For H06, I didn\'t want people to simply admire the cars. I wanted them to imagine themselves experiencing the brand.',
        ],
      },
    },
  },
  {
    id: 6,
    name: 'Jazzy Burger',
    categories: ['Experiential'],
    tagline: 'Burger Brand by Don Jazzy',
    description: 'Experiential street activation and GTCO Food Festival presence.',
    fullDescription: 'Developed and executed the experiential marketing campaign "Jazzy Burger on the Street" for Don Jazzy\'s burger brand. Conducted engaging voxpop interviews in Lagos streets and created a memorable brand activation at the GTCO Food Festival, connecting with thousands of food enthusiasts and creating authentic brand experiences that drove awareness and sales.',
    logo: '',
    coverImage: 'https://readdy.ai/api/search-image?query=street%20food%20activation%20with%20gourmet%20burger%20brand%20vibrant%20lagos%20street%20scene%20with%20food%20festival%20booth%20people%20enjoying%20burgers%20and%20engaging%20with%20brand%20ambassadors%20conducting%20voxpop%20interviews%20energetic%20urban%20atmosphere%20authentic%20street%20photography%20style%20colorful%20and%20lively%20scene&width=900&height=600&seq=jazzy-cover-v2&orientation=landscape',
    coverCaption: 'Jazzy Burger - Street Activation Campaign',
    gallery: [
      { url: 'https://readdy.ai/api/search-image?query=gtco%20food%20festival%20brand%20activation%20booth%20with%20burger%20brand%20display%20and%20excited%20crowd%20engaging%20with%20food%20samples%20professional%20event%20photography&width=800&height=600&seq=jazzy-g1&orientation=landscape', caption: 'GTCO Food Festival activation' },
      { url: 'https://readdy.ai/api/search-image?query=voxpop%20street%20interview%20in%20lagos%20with%20brand%20ambassador%20and%20local%20people%20engaging%20with%20burger%20brand%20fun%20and%20energetic%20street%20photography&width=800&height=600&seq=jazzy-g2&orientation=landscape', caption: 'Voxpop interviews across Lagos streets' },
    ],
    videoGallery: [],
    website: 'https://www.jazzyburger.com',
    featured: false,
    achievements: [
      '"Jazzy Burger on the Street" campaign',
      'Voxpop interviews across Lagos streets',
      'GTCO Food Festival brand activation',
      'Thousands of direct consumer touchpoints',
    ],
  },
  {
    id: 7,
    name: 'Eve After Dark',
    categories: ['Campaign', 'Influencer Marketing'],
    tagline: 'Lagos Cloud Kitchen',
    description: 'Sales amplification via UGC, influencers and unique content series.',
    fullDescription: 'Amplified sales for Eve After Dark, a Lagos cloud kitchen, through strategic marketing promotions featuring discounts, user-generated content (UGC), influencer partnerships, and unique content series. Created engaging campaigns that drove customer acquisition and repeat orders, building a loyal customer base for the brand.',
    logo: '',
    coverImage: 'https://readdy.ai/api/search-image?query=modern%20cloud%20kitchen%20food%20delivery%20brand%20with%20delicious%20gourmet%20meals%20beautifully%20plated%20dishes%20contemporary%20food%20photography%20vibrant%20social%20media%20content%20with%20influencer%20marketing%20aesthetic%20warm%20inviting%20atmosphere%20professional%20culinary%20presentation&width=900&height=600&seq=eve-cover-v2&orientation=landscape',
    coverCaption: 'Eve After Dark - UGC & Influencer Campaign',
    gallery: [
      { url: 'https://readdy.ai/api/search-image?query=food%20influencer%20content%20creation%20for%20cloud%20kitchen%20brand%20with%20beautifully%20styled%20food%20photography%20and%20social%20media%20aesthetic%20warm%20tones&width=800&height=600&seq=eve-g1&orientation=landscape', caption: 'Influencer content creation' },
      { url: 'https://readdy.ai/api/search-image?query=ugc%20campaign%20for%20food%20delivery%20brand%20with%20customers%20sharing%20meals%20on%20social%20media%20vibrant%20and%20authentic%20food%20content&width=800&height=600&seq=eve-g2&orientation=landscape', caption: 'UGC campaign - customer content' },
    ],
    videoGallery: [],
    website: 'https://www.eveafterdark.com',
    featured: false,
    achievements: [
      'UGC and influencer marketing campaigns',
      'Unique content series created',
      'Discount-driven promotional campaigns',
      'Increased customer acquisition and retention',
    ],
  },
  {
    id: 8,
    name: 'Elite Stans',
    categories: ['Brand Strategy'],
    tagline: 'Subscription-Based Creator Platform',
    description: 'Building the product experience and growth ecosystem behind a creator monetization platform.',
    fullDescription: 'Elite Stans was a creator monetization platform helping creators earn directly from their audiences through paid videos, exclusive content, and flexible payment options, including cryptocurrency. As Head of Marketing, I led the brand\'s positioning and growth initiatives - improving the product experience, building a creator network, and developing strategic partnerships that supported the platform\'s technical and commercial development.',
    logo: '',
    coverImage: 'https://storage.helloreaddy.io/project_files/704cdbcc-58e1-4abd-9d0c-a8130fbaca06/8d3fca0a-cb74-4530-83bf-582b846e6eba_compressed_WhatsApp-Image-2024-11-12-at-14.46.00_13348e8e.webp',
    coverCaption: 'Elite Stans - All-New Platform Launch',
    keepColor: true,
    gallery: [
      { url: 'https://storage.helloreaddy.io/project_files/704cdbcc-58e1-4abd-9d0c-a8130fbaca06/30d7867e-cdc7-492b-9aed-ea7c65ca8bde_compressed_WhatsApp-Image-2024-11-12-at-14.46.00_dd92344d.webp', caption: 'Call for all creators - brand campaign' },
      { url: 'https://storage.helloreaddy.io/project_files/704cdbcc-58e1-4abd-9d0c-a8130fbaca06/9f4a0078-960e-4c13-a749-6c989bfe2a45_compressed_WhatsApp-Image-2025-01-08-at-12.54.56_5b5358d7.webp', caption: 'Support creators - VIP experiences' },
      { url: 'https://storage.helloreaddy.io/project_files/704cdbcc-58e1-4abd-9d0c-a8130fbaca06/1b357043-e887-4843-a5c2-358826eb915a_compressed_WhatsApp-Image-2025-01-08-at-12.54.56_6e0c31d5.webp', caption: 'Bitcoin & crypto payments announcement' },
      { url: 'https://storage.helloreaddy.io/project_files/704cdbcc-58e1-4abd-9d0c-a8130fbaca06/6cbe2488-068a-4c8c-a619-b926f11c6e51_compressed_DSCF7916.jpg-g.webp', caption: 'Creator community campaign' },
    ],
    videoGallery: [],
    website: 'https://www.elitestans.com',
    featured: false,
    achievements: [
      'Full brand identity and landing-page experience reamplified',
      'Built and nurtured a growing creator network',
      'AWS partnership - cloud credits for product development',
      'Quidax partnership for crypto payment options',
      '~1M reported campaign impressions',
    ],
    caseStudy: {
      title: 'Building the product experience and growth ecosystem behind a creator monetization platform.',
      disciplines: ['Brand Strategy', 'Product Experience', 'Growth Marketing', 'Creator Acquisition', 'Strategic Partnerships'],
      meta: [
        { label: 'My Role', value: 'Head of Marketing' },
        { label: 'Industry', value: 'Creator Economy / Technology' },
        { label: 'Business Model', value: 'Paid Content & Subscriptions' },
        { label: 'Core Focus', value: 'Product Growth & Market Development' },
      ],
      sections: [
        {
          heading: 'The challenge',
          body: [
            'EliteStans was a creator monetization platform designed to help creators earn directly from their audiences through paid videos, exclusive content, and flexible payment options, including cryptocurrency.',
            'The opportunity was clear, but the business needed more than a functional platform to compete.',
            'It needed a stronger brand presence, a more intuitive product experience, a growing network of creators, and strategic relationships that could support its technical and commercial development.',
            'As Head of Marketing, I was responsible for leading the brand\'s positioning and growth initiatives while coordinating efforts across product experience, creator acquisition, campaigns, and partnerships.',
            'My objective was to make EliteStans easier to discover, easier to use, and more attractive to creators, audiences, and potential partners.',
          ],
        },
        {
          heading: 'My approach',
          body: [
            'I approached EliteStans as a product-led growth challenge rather than a conventional marketing assignment.',
            'My first priority was strengthening the experience people encountered when discovering and using the platform.',
            'I led the team in redesigning the landing page, improving how EliteStans communicated its offering, and supporting improvements to the platform\'s usability and navigation.',
            'The goal was to create a clearer journey for creators looking to monetize their content and audiences interested in accessing exclusive experiences.',
            'Alongside this, I developed a growth approach that connected brand visibility, creator acquisition, product engagement, and strategic partnerships.',
            'Rather than driving traffic for its own sake, I wanted our marketing efforts to support a platform that people could understand, adopt, and continue using.',
          ],
        },
        {
          heading: 'Building the creator ecosystem',
          body: [
            'For EliteStans, attracting users was only one part of the challenge.',
            'The platform needed creators who were willing to publish content and audiences who had reasons to pay for it.',
            'I coordinated creator outreach and onboarding initiatives, working with the team to attract creators and encourage consistent content production.',
            'Our approach focused on making the platform\'s monetization opportunity clearer while creating opportunities for creators to participate in campaigns and reach new audiences.',
            'I also directed the development of original awareness initiatives, including the Diva Mash Tournament, a Nigeria-versus-South Africa themed entertainment campaign.',
            'The campaign used creator-led content and friendly competition to introduce the platform to wider audiences and generate conversations around the brand.',
            'This allowed us to move beyond traditional product advertising and position EliteStans within entertainment and creator culture.',
          ],
        },
        {
          heading: 'Developing strategic partnerships',
          body: [
            'One of my priorities was positioning EliteStans for growth beyond its immediate marketing activities.',
            'I led business outreach and partnership development efforts, using technology and startup industry events such as Moonshot by TechCabal and the African Startup Festival to identify opportunities.',
            'These efforts contributed to securing an AWS-related partnership that provided cloud credits to support the platform\'s technical development.',
            'We also established a partnership with Quidax connected to EliteStans\' cryptocurrency payment offering.',
            'Both relationships supported important parts of the business.',
            'The cloud credits provided resources for product development, while the cryptocurrency partnership aligned with the platform\'s ambition to offer more flexible payment options.',
            'For me, this was an important part of the growth strategy: identifying opportunities that could strengthen the product and business infrastructure, not simply increase brand awareness.',
          ],
        },
        {
          heading: 'Leading across multiple growth priorities',
          body: [
            'One of the most demanding parts of the engagement was coordinating several interconnected priorities simultaneously.',
            'We were improving the brand experience, supporting product development, acquiring creators, building strategic partnerships, and executing awareness campaigns.',
            'I worked across these initiatives to keep the team\'s efforts aligned with the broader growth objectives.',
            'That meant connecting creative direction with product usability, acquisition with creator participation, and partnership development with the platform\'s operational needs.',
            'The experience reinforced the importance of treating marketing as part of a wider business system rather than an isolated department.',
          ],
        },
      ],
      impact: {
        heading: 'The impact',
        stats: [
          { value: '~1M', label: 'Reported campaign impressions' },
          { value: '~1K', label: 'Reported platform onboardings' },
          { value: 'AWS', label: 'Cloud-credit partnership secured' },
          { value: 'Quidax', label: 'Cryptocurrency-related partnership developed' },
        ],
        body: [
          'Approximate project-reported outcomes. Final figures and partnership descriptions should be verified before publication.',
          'Beyond the reported acquisition and campaign metrics, the engagement contributed to a clearer brand identity, an improved digital experience, stronger creator outreach, and relationships that supported the platform\'s development.',
        ],
      },
      closing: {
        heading: 'My leadership takeaway',
        body: [
          'EliteStans challenged me to think about growth as more than customer acquisition.',
          'A successful creator platform needs an experience people can navigate, creators who see value in participating, audiences willing to engage, and infrastructure that can support the business as it develops.',
          'My role was to connect those priorities and lead the people responsible for bringing them together.',
          'The project demonstrates my ability to lead multidisciplinary growth initiatives, contribute to product strategy, develop strategic partnerships, and coordinate execution across marketing, technology, and creator communities.',
          'I wasn\'t simply leading marketing campaigns. I was helping build the product experience, relationships, and ecosystem required for the platform to grow.',
        ],
      },
    },
  },
  {
    id: 9,
    name: 'Signova',
    categories: ['Brand Strategy', 'Content Creation'],
    tagline: 'Forex Trading Signals Platform',
    description: 'Making a complex trading product easier to understand through strategic storytelling.',
    fullDescription: 'Signova was an early-stage forex trading signals platform offering a limited number of selected trade setups each day, supported by a defined risk-to-reward approach. As Brand & Content Strategy Lead, I built a two-persona content strategy, directed the production of graphic and video assets, and supported the initial stages of its market introduction - translating a technical product into communication that met users wherever their trading knowledge sat.',
    logo: '',
    coverImage: 'https://readdy.ai/api/search-image?query=modern%20fintech%20forex%20trading%20signals%20platform%20interface%20with%20sleek%20dark%20charts%20candlestick%20graphs%20and%20clean%20financial%20dashboard%20on%20premium%20device%20screens%20professional%20financial%20technology%20aesthetic%20sophisticated%20dark%20navy%20and%20metallic%20tones%20minimal%20high-end%20product%20photography&width=900&height=600&seq=signova-cover-v2&orientation=landscape',
    coverCaption: 'Signova - Product Storytelling & Brand Introduction',
    keepColor: true,
    gallery: [
      { url: 'https://readdy.ai/api/search-image?query=forex%20trading%20education%20content%20with%20beginner%20friendly%20charts%20and%20clear%20explanatory%20graphics%20on%20clean%20interface%20professional%20fintech%20marketing%20visual&width=800&height=600&seq=signova-g1&orientation=landscape', caption: 'Beginner-focused educational content' },
      { url: 'https://readdy.ai/api/search-image?query=financial%20trading%20platform%20product%20demonstration%20video%20still%20with%20risk%20to%20reward%20charts%20and%20technical%20setups%20on%20dark%20UI%20modern%20fintech%20creative&width=800&height=600&seq=signova-g2&orientation=landscape', caption: 'Product demonstration & trading setups' },
    ],
    videoGallery: [
      { url: 'https://youtube.com/shorts/xeAHxvzlwPI', title: 'Signova brand reel', thumbnail: 'https://img.youtube.com/vi/xeAHxvzlwPI/maxresdefault.jpg', isLocal: false },
      { url: 'https://youtube.com/shorts/320U0fT4lCQ', title: 'Signova product story', thumbnail: 'https://img.youtube.com/vi/320U0fT4lCQ/maxresdefault.jpg', isLocal: false },
    ],
    website: 'https://signova.app',
    featured: false,
    achievements: [
      'Built a two-persona content strategy for beginners and confident traders',
      'Directed a graphic and video asset library',
      'Structured content system for product education',
      'Supported early-stage go-to-market and outreach',
    ],
    caseStudy: {
      title: 'Making a complex trading product easier to understand through strategic storytelling.',
      disciplines: ['Brand Strategy', 'Content Strategy', 'Product Marketing', 'Creative Direction', 'Early-Stage Go-to-Market'],
      meta: [
        { label: 'My Role', value: 'Brand & Content Strategy Lead' },
        { label: 'Industry', value: 'Fintech / Forex Trading' },
        { label: 'Product', value: 'Forex Trading Signals Platform' },
        { label: 'Core Focus', value: 'Product Storytelling & Market Introduction' },
      ],
      sections: [
        {
          heading: 'The challenge',
          body: [
            'Signova was an early-stage forex trading signals platform designed to provide users with a limited number of selected trade setups each day, supported by a defined risk-to-reward approach.',
            'The product had a technical offering, but needed a clearer way to communicate its functionality and value to prospective users.',
            'The challenge was that not everyone approaching forex trading had the same level of knowledge. Some were curious beginners, while others already understood trading terminology and wanted more structured information.',
            'My responsibility was to lead the brand\'s content strategy, direct creative production, and support its initial market introduction.',
            'The objective was to make Signova easier to understand, more relatable to different audiences, and better equipped for customer outreach and acquisition.',
          ],
        },
        {
          heading: 'My approach',
          body: [
            'I approached Signova as a product communication challenge.',
            'Rather than developing content that focused entirely on trading terminology and platform features, I wanted to understand the different motivations and knowledge levels of its potential users.',
            'Working with the Brandstack team, I developed a content strategy built around two distinct audience personas.',
            'The first was a young woman exploring forex trading for the first time. Through her perspective, we could introduce trading concepts, address beginner questions, and demonstrate how someone unfamiliar with the market might interact with Signova.',
            'The second was a more technically confident, tech-savvy trader who was interested in understanding trading setups, risk-to-reward ratios, and how the platform could fit into an existing trading process.',
            'This gave us two communication directions for the same product.',
            'One focused on accessibility and learning.',
            'The other focused on technical understanding and functionality.',
            'My thinking was to make the content meet users where they were, rather than expecting every user to understand the product immediately.',
          ],
        },
        {
          heading: 'Leading the content strategy and production',
          body: [
            'With the audience direction established, I led the team in developing graphic and video content that translated Signova\'s technical features into more understandable experiences.',
            'We produced product demonstrations, educational creatives, short-form videos, and social media assets that explained how the platform worked and how users could interact with its trading signals.',
            'I directed the creative approach to ensure the content balanced product education with audience relevance.',
            'For beginner-focused content, we prioritized relatable storytelling and simpler explanations.',
            'For technically experienced audiences, we focused more on product functionality, trading setups, and the platform\'s approach to risk and potential reward.',
            'I also ensured that the content could serve different marketing purposes, from building awareness and educating prospective users to supporting outreach and lead generation.',
            'Rather than producing disconnected social media posts, we developed a content system with a consistent strategic direction.',
          ],
        },
        {
          heading: 'Supporting the initial market push',
          body: [
            'Alongside content development, I coordinated the early stages of Signova\'s go-to-market activities.',
            'We developed marketing materials designed to introduce the product, generate awareness, and encourage prospective users to explore the platform.',
            'Our approach combined educational storytelling with product demonstrations and acquisition-focused messaging.',
            'However, the product\'s operating period was relatively short, and the full market activation was not completed.',
            'As a result, my most substantial contribution was establishing the content strategy, directing the production of marketing assets, and supporting the initial stages of market introduction.',
          ],
        },
      ],
      impact: {
        heading: 'The impact',
        stats: [],
        body: [
          'The engagement delivered a structured content strategy built around two distinct audience personas, supported by a library of graphic and video assets.',
          'These materials gave Signova a clearer way to communicate its product, demonstrate its functionality, and engage audiences with different levels of trading knowledge.',
          'We also developed content for early outreach and lead-generation activities.',
          'Although the engagement ended before the full go-to-market strategy could be executed, the work established a communication foundation that could support future marketing efforts.',
        ],
      },
      deliverables: [
        { title: '2 Audience Personas', description: 'Distinct communication directions for beginner and technically confident users' },
        { title: 'Content Strategy', description: 'A structured approach to product education and brand communication' },
        { title: 'Graphic & Video Assets', description: 'Product demonstrations, educational content, and social media creatives' },
        { title: 'Early GTM Support', description: 'Marketing assets and initial outreach and acquisition activities' },
      ],
      closing: {
        heading: 'My leadership takeaway',
        body: [
          'Signova demonstrated my ability to lead creative and strategic work in an industry where product communication requires clarity, precision, and an understanding of different audience needs.',
          'I led the thinking behind the audience segmentation, developed the content direction, and coordinated the creative team responsible for translating a technical product into accessible marketing materials.',
          'The project also reinforced the importance of separating a product\'s intended benefits from what can actually be demonstrated, particularly in financial services where understanding risk is essential.',
          'My role wasn\'t simply to make Signova\'s content look appealing. It was to make a complex product easier to understand and give the brand a clearer way to communicate with its intended market.',
        ],
      },
    },
  },
  {
    id: 10,
    name: 'Savor Restaurant',
    categories: ['Brand Strategy', 'Creative Direction', 'Campaign'],
    tagline: 'Upscale Fine Dining, Lagos',
    description: 'Turning an upscale dining experience into a distinctive visual identity.',
    fullDescription: 'Savor was an upscale restaurant in Lagos looking to strengthen its luxury positioning through brand development and high-quality campaign content. I developed the brand\'s creative direction and led the production of campaign assets across food, cocktails, and the dining environment - building a cohesive visual identity that communicated the experience of dining at Savor, and generating approximately one million reported campaign impressions.',
    logo: '',
    coverImage: 'https://storage.helloreaddy.io/project_files/704cdbcc-58e1-4abd-9d0c-a8130fbaca06/d5fc031d-42d1-4864-9a34-09c96b99dc93_compressed_DSCF0301.webp',
    coverCaption: 'Savor Restaurant - Signature Grill',
    keepColor: true,
    gallery: [
      { url: 'https://storage.helloreaddy.io/project_files/704cdbcc-58e1-4abd-9d0c-a8130fbaca06/fb869935-0f68-4485-bd9b-ae0d2c107d0f_compressed_DSCF1048.webp', caption: 'Signature cocktail service' },
      { url: 'https://storage.helloreaddy.io/project_files/704cdbcc-58e1-4abd-9d0c-a8130fbaca06/b2f0f27f-d3c6-4f65-b089-2b2e95af4c25_compressed_DSCF1009-1.webp', caption: 'Flamed cocktail preparation' },
      { url: 'https://storage.helloreaddy.io/project_files/704cdbcc-58e1-4abd-9d0c-a8130fbaca06/2b0bb982-6ca5-4703-ab69-20a15899f72e_compressed_DSCF1001.webp', caption: 'Cocktail craft & presentation' },
      { url: 'https://storage.helloreaddy.io/project_files/704cdbcc-58e1-4abd-9d0c-a8130fbaca06/299504e9-1514-43f7-98aa-f6775590f548_compressed_DSCF0277.webp', caption: 'Signature pepper beef - plated' },
      { url: 'https://storage.helloreaddy.io/project_files/704cdbcc-58e1-4abd-9d0c-a8130fbaca06/100f8065-ef26-4ce3-95c3-96fb4688dd1e_compressed_DSCF0150.webp', caption: 'Tropical cocktail styling' },
      { url: 'https://storage.helloreaddy.io/project_files/704cdbcc-58e1-4abd-9d0c-a8130fbaca06/e9467caf-82de-47de-8741-609b4ce6aecb_compressed_DSCF0110.webp', caption: 'Frozen berry cocktail' },
      { url: 'https://storage.helloreaddy.io/project_files/704cdbcc-58e1-4abd-9d0c-a8130fbaca06/c4ef63c1-cbc3-4e59-bcd5-106f6a5c9f19_compressed_DSCF0069.webp', caption: 'Slider plate & paired cocktail' },
    ],
    videoGallery: [],
    website: undefined,
    featured: false,
    achievements: [
      '~1M reported campaign impressions',
      'Cohesive visual identity across food, cocktails & space',
      'Full creative direction for luxury brand positioning',
      'Reusable menu & campaign imagery library',
    ],
    caseStudy: {
      title: 'Turning an upscale dining experience into a distinctive visual identity.',
      disciplines: ['Luxury Brand Positioning', 'Creative Direction', 'Campaign Strategy', 'Hospitality Marketing', 'Visual Storytelling'],
      meta: [
        { label: 'My Role', value: 'Brand Strategy & Creative Lead' },
        { label: 'Industry', value: 'Hospitality & Fine Dining' },
        { label: 'Location', value: 'Lagos, Nigeria' },
        { label: 'Core Focus', value: 'Luxury Branding & Campaign Development' },
      ],
      sections: [
        {
          heading: 'The challenge',
          body: [
            'Savor was an upscale restaurant in Lagos looking to strengthen its luxury positioning through brand development and high-quality campaign content.',
            'The restaurant had a distinctive offering across its food, cocktails, and dining environment, but needed a more cohesive visual identity that could communicate the experience to its intended audience.',
            'My responsibility was to develop the brand\'s creative direction and lead the production of campaign materials that reflected the restaurant\'s premium positioning.',
            'I wanted to create more than attractive food photography. The goal was to communicate the atmosphere, presentation, and feeling associated with dining at Savor.',
            'The challenge was to make the restaurant\'s experience desirable before a customer ever stepped through its doors.',
          ],
        },
        {
          heading: 'My approach',
          body: [
            'I approached Savor as an exercise in luxury storytelling.',
            'In hospitality, customers are not only choosing what to eat. They are choosing an environment, an occasion, and an experience.',
            'With that understanding, I developed a visual direction that brought together three important elements of the brand: its cuisine, cocktail offering, and physical atmosphere.',
            'Working with the Brandstack team, I guided the creative approach to ensure that each element felt like part of the same brand.',
            'For the food, we focused on presentation, texture, composition, and the details that made each dish visually appealing.',
            'For the cocktails, we emphasized styling, lighting, and craftsmanship.',
            'For the restaurant itself, we focused on capturing the environment and ambience that contributed to its upscale identity.',
            'Rather than treating these as separate content categories, I wanted them to work together to communicate one consistent experience.',
          ],
        },
        {
          heading: 'Leading the creative execution',
          body: [
            'I coordinated the creative direction for a collection of photographic and campaign assets designed to strengthen Savor\'s brand presentation.',
            'The team developed food and cocktail photography for the restaurant\'s menus, alongside imagery showcasing its space and wider dining experience.',
            'We also produced campaign content that could be used across the restaurant\'s marketing channels to build awareness and communicate its positioning.',
            'An important part of my approach was ensuring that the content worked beyond a single campaign.',
            'The imagery needed to serve multiple purposes, from presenting menu offerings to supporting promotional communications and maintaining a consistent visual identity.',
            'This meant balancing creative quality with the practical needs of the business.',
          ],
        },
      ],
      impact: {
        heading: 'The impact',
        stats: [
          { value: '~1M', label: 'Reported impressions generated' },
        ],
        body: [
          'Approximate reported campaign impressions, pending analytics verification.',
          'The campaign generated approximately one million reported impressions, increasing visibility for the restaurant and its dining experience.',
          'Beyond campaign reach, the project delivered a cohesive collection of professionally produced food, cocktail, and restaurant imagery.',
          'These assets supported Savor\'s menu presentation, promotional materials, and wider brand communications, creating a more consistent expression of its upscale positioning.',
        ],
      },
      closing: {
        heading: 'My leadership takeaway',
        body: [
          'Savor demonstrated my ability to translate a brand\'s positioning into a complete visual experience.',
          'I developed the creative direction, coordinated production, and guided the team in creating materials that balanced aesthetics with the restaurant\'s marketing needs.',
          'The project reinforced my understanding that luxury branding is often communicated through the smallest details, from lighting and composition to how a product or environment is presented.',
          'My goal wasn\'t simply to make Savor look beautiful. It was to make people imagine what experiencing Savor would feel like.',
        ],
      },
    },
  },
];

export const ALL_CATEGORIES = ['All', 'Brand Strategy', 'Campaign', 'Experiential', 'Community Building', 'PR & Media', 'Influencer Marketing', 'Content Creation', 'Performance Marketing'];

// Light-theme category chip styling
export const categoryChipClass = 'bg-silver-100 text-silver-700 border border-silver-200';

// Load brands from storage, adopting any refreshed curated data not yet stored
export function loadBrands(): BrandData[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as BrandData[];
      const merged = parsed.map((b) => {
        const fresh = initialBrands.find((ib) => ib.id === b.id);
        if (!fresh) return b;
        // Treat an auto-generated (readdy.ai) or missing cover as "not user-customised"
        const mediaUntouched = !b.coverImage || b.coverImage.startsWith('https://readdy.ai/');
        if (mediaUntouched && fresh.caseStudy && !b.caseStudy) {
          return { ...b, ...fresh };
        }
        // Adopt refreshed curated media (imagery, logo, colour opt-in) while keeping other edits
        if (mediaUntouched && (fresh.coverImage !== b.coverImage || fresh.keepColor !== b.keepColor || fresh.logo !== b.logo)) {
          return {
            ...b,
            coverImage: fresh.coverImage,
            coverCaption: fresh.coverCaption,
            gallery: fresh.gallery,
            videoGallery: fresh.videoGallery,
            logo: fresh.logo,
            keepColor: fresh.keepColor,
            // A curated feature pin always leads the work preview
            featured: b.featured || fresh.featured,
          };
        }
        // A curated feature pin always leads the work preview
        if (fresh.featured && !b.featured) {
          return { ...b, featured: true };
        }
        return b;
      });
      // Append any newly curated brands that are not yet in storage
      const storedIds = new Set(parsed.map((b) => b.id));
      const addedBrands = initialBrands.filter((ib) => !storedIds.has(ib.id));
      return [...merged, ...addedBrands];
    }
  } catch (error) {
    console.error('Failed to load brands from localStorage:', error);
  }
  return initialBrands;
}

export function getBrandById(id: number): BrandData | undefined {
  return loadBrands().find((b) => b.id === id);
}