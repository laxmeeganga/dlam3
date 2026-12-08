export type PageId =
  | 'home'
  | 'about'
  | 'programs'
  | 'building-futures'
  | 'stories'
  | 'accountability'
  | 'contact';

export type FundId =
  | 'building-futures'
  | 'education'
  | 'clean-water'
  | 'womens-empowerment'
  | 'elderly-care'
  | 'general';

export const MISSION_IMAGES = {
  heroStudents:
    'https://lh3.googleusercontent.com/aida/ALJJyrDrZj2rLl5atv8leM7csfX35wfnoqcdVj9Mo7XeS9y-Y0WZYpaUibdYb-3sX3xUlsLDXaq2QikTF1XhAtuNgtZnDyOoZSE2AKwV3H_kxb_om9MhCfTSEIbJ7zPZh012tNiG4XLpzbk9oTO_5oSNncFctdCE7-WkBBab3PQvIznchqvwqXbvDLe6FvYalJtFBRGoy2iRlANAScNfNf4lmIhgupgWQ47leOZICxzYIa8jC3kPIHCWLb68',
  aboutBoy:
    'https://lh3.googleusercontent.com/aida/ALJJyrBKzQm9J7UZwRfPEzCiKBuWoYLocEbBDUzy6XMYfZPvl8zGRTHKYt9wwhmq-JDwUUgA95vp8mOOp5UFz3OYjZgkVq3mRPu8bgyDJfTuW_9ni_1J4ChPq4EQjIwiGARlIAFQU9p6_EQfQ0DHVONbpNXDFUsdntG56P6kFxDPRsI6b50gDH7Wld3P4vhV2teTYLE4MQEUBdUa_QxN1fk8VEzVzrvivPVBsFLiVVVUnPQqG4hKKw',
  programEducation:
    'https://lh3.googleusercontent.com/aida/ALJJyrD7eLQzAQ-QqjFqsjeusZh-XZE3fhcdNSCxafcFFh5U7e0_LNhIyOhggJHFrP-hUZ6P-s1R0KFVs3IHsDgCvYTBkDS2-7FWW7iGVh9nPJHbXFyokl613pabcPqh1FVk-dHWnF17H--fHKAWbPZelJrhsj-KvUHOvxXQnaV9Qgg0Fd5ikIxQ_mnmXk81uy9vF1aQ_Gb7oMpjw7rI9tMP5LUrAIxhMqtAnp4jWNL6EA0ueRhYdBKphNJ1p0Vf7w',
  programWater:
    'https://lh3.googleusercontent.com/aida/ALJJyrBcSwWV6-SpXYn-N6arkstMUYzj3CK0ZARIc-CKH9aDMIJpTX0cjdEEKm-UmVfOTxI_c0iQIv-ranNKXlBdGWcp_6ZosmLecY-NFd1YQijgzpL412fLhzli7tbAAH-IsuZR1zWFEU5S9PKKgn4cQjpIhk-zaEdHSSax3PX5Qfc-4gsRQKLtbJI1LeuoudFlypdJJ8DCj2lIDceb29d82OMr1Y0iWaV_4OGqF8vID5PLyQhJ30cJEgSq',
  programWomen:
    'https://lh3.googleusercontent.com/aida/ALJJyrALU4OhNNNVqZV632fFYwXTABtrgiml7sGiL65PPvW1LnGM__V2-s4bp2awCEY3E8rg8bmHvQgg_EH9pA34qikTg992pqvt8FKj5AKszcHxNTBA3JODBNgD412O54fCbROrin53j93Ke-WM7w_HnvTynxJgEg0DOldgvuSNE7ANZUwRX6aPN7Hag7AZcRPolUtT7hzmI5fV5dNZordLT18qYPNRE1U_VNWaDC0laEhOkxxj767Qk_UT',
  programElderly:
    'https://lh3.googleusercontent.com/aida/ALJJyrBEtzXypSlq8nXsaCIZriUr3EIxoHONlwIIGxoObPR2qHHoHHc7MlzDX6wxwSNzUc6TijfBOK3NZEaW7VUvtYtDj1a7n6DonbLgAsf79AZwzHyIk-5BjtY8OeS6sGDoQzxRdZNmaHOegn1asyz583B-kxS4Y5xhgdG2XvPKygHUa5NSqEnHwZvcdpyI4XAY-kwSN42-hPnT0egwlr3nEfAgZwkH95o-dtigWzNxkLkvM5uAYUIOfyH2NBI',
  campaignCampus:
    'https://lh3.googleusercontent.com/aida/ALJJyrAvt77Lp8CsEIP0wkyAx39zxJ7QVhrenZ6VZ7D9iYHZeM_f_KjxuS7JBBpCT0SWSxBcFgN5HOVa6HSF-5E3YM0ST4HxPea0-YOw8WzVP_i-TY5pw9wJEq2FMwSf9xbZVT3s7vwOjHHu1I9bz-PdpL4hgouuFVbEz4U5JSjcnDj27wrmMToY_zlmFXMUWsaMuWK1XiD8i8g6TJg3Vnb18fcCzDl-kiGeS05c1Nr4TpWuPWUXu3_9hVyqA3I',
  supportChildren:
    'https://lh3.googleusercontent.com/aida/ALJJyrA5GzWYF_qWnJwiKGmyUeMRm3r6ciSxsMigE3YV0HhtPah6dqm_gblRh7e10XHuz6kYNxDMK9pcG--B4uI57LamRGe55p3UGuKriBojBsIqWV9D3tJJRk9dXVL5hcM6qH3VAcbnJNlrKMfuFwVFMc2Mq3_zarsqYlVmMI4fSZcIxJ6ulrTtArnRmrmbivdN2g0Sz1rgF1232e6hHrw0izq0jA6eujfRbw2PS0Oirq2Vaqb6n0ENt9uAMtQ',
  ctaGirls:
    'https://lh3.googleusercontent.com/aida/ALJJyrAjG-cSZD-BVmM6CnQujLIbXDXO2r84xdPxmQ6wdvgvNF6QW8cJUXFIe8ByNAqWpkAOqCvFdffXXL9DerwBXcGU1Thhoonh8O3hk3Zc1vD4KtES70wY6Ey0gqlNYA6pEebRC4SWgaP1ss8G09Jcjn1yDqlwmCvA3vswLaNDpQO3CxIUnvIf4rkn1BMifNsWhZduqfgR7TVbPt1iag1-k8K-kBPcS7N3zsTX2CMxYjTsBSSW',
} as const;

export const ORG_INFO = {
  name: 'Divine Love American Mission',
  shortName: 'DLAM',
  partnerName: 'Divine Love Charitable Trust',
  partnerShortName: 'DLCT',
  tagline: 'American generosity. Local partnership. Lasting opportunity.',
  subtitle: 'A 501(c)(3) Charitable Organization',
  ein: '33-1648157',
  location: 'Florida, USA',
  partnerLocation: 'Tirupati District, Andhra Pradesh, India',
  email: 'info@DivineLoveAmericanMission.org',
  phone: '+1 (XXX) XXX-XXXX',
  copyrightYear: 2025,
} as const;

export interface NavItem {
  id: PageId;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'programs', label: 'Our Work' },
  { id: 'building-futures', label: 'Building Futures!' },
  { id: 'stories', label: 'Stories & Updates' },
  { id: 'accountability', label: 'Accountability' },
  { id: 'contact', label: 'Contact' },
];

export interface ImpactStat {
  id: string;
  icon: string;
  iconClass: string;
  value: string;
  valueIsTitle?: boolean;
  description: string;
}

export const IMPACT_STATS: ImpactStat[] = [
  {
    id: 'wells',
    icon: 'water_drop',
    iconClass: 'text-light-primary',
    value: '12',
    description: 'clean-water wells installed in rural communities.',
  },
  {
    id: 'students',
    icon: 'school',
    iconClass: 'text-light-primary',
    value: '1,000+',
    description: 'children enrolled in school programs.',
  },
  {
    id: 'women',
    icon: 'groups',
    iconClass: 'text-light-primary',
    value: '150',
    description: 'women trained in marketable trade skills.',
  },
  {
    id: 'opportunity',
    icon: 'eco',
    iconClass: 'text-success',
    value: 'More Opportunity',
    valueIsTitle: true,
    description: 'created for families through education, water access, and livelihoods.',
  },
];

export interface ProgramItem {
  id: FundId;
  title: string;
  footerLabel: string;
  category: 'Education' | 'Clean Water' | "Women's Empowerment" | 'Elderly Care';
  icon: string;
  iconColorClass: string;
  image: string;
  imageAlt: string;
  summary: string;
  milestone: string;
  milestoneLabel: string;
  fullDescription: string[];
  focusAreas: string[];
  suggestedGift: number;
  giftNote: string;
}

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'education',
    title: 'Education for Children',
    footerLabel: 'Education & Child Sponsorship',
    category: 'Education',
    icon: 'menu_book',
    iconColorClass: 'text-light-primary',
    image: MISSION_IMAGES.programEducation,
    imageAlt: 'Indian schoolgirl smiling at her classroom desk',
    summary:
      'We help children, especially orphans and disadvantaged youth, access schooling, educational resources, and encouragement to pursue their potential.',
    milestone: '1,000+',
    milestoneLabel: 'children enrolled in school programs',
    fullDescription: [
      'Across underserved rural communities in India, many children face barriers that keep them from consistent, supportive schooling. Through our partnership with Divine Love Charitable Trust (DLCT), DLAM helps connect vulnerable children—including orphans and youth from low-income households—with stable classrooms, learning materials, and caring mentors.',
      'Beyond classroom instruction, education programs encourage regular attendance, character development, and long-term academic readiness so families can break cycles of economic hardship with dignity.',
    ],
    focusAreas: [
      'School enrollment support for orphans and disadvantaged youth',
      'Textbooks, notebooks, uniforms, and essential classroom supplies',
      'Mentorship and encouragement grounded in compassion and respect',
      'Pathway toward our flagship Building Futures! K–12 campus in Tirupati District',
    ],
    suggestedGift: 75,
    giftNote: 'Helps provide school supplies, notebooks, and learning resources for enrolled students.',
  },
  {
    id: 'clean-water',
    title: 'Clean Water Access',
    footerLabel: 'Clean Water',
    category: 'Clean Water',
    icon: 'water_drop',
    iconColorClass: 'text-light-primary',
    image: MISSION_IMAGES.programWater,
    imageAlt: 'Clean water flowing from a rural village handpump',
    summary:
      'We support the installation and maintenance of wells and related water-access solutions that help rural communities obtain safer, more reliable water.',
    milestone: '12',
    milestoneLabel: 'clean-water wells installed in rural communities',
    fullDescription: [
      'Reliable access to clean drinking water protects community health, reduces daily time spent collecting water from distant sources, and helps children stay in school.',
      'Working alongside local leaders and DLCT field coordinators, we support rural well installations as well as ongoing maintenance planning so every water point remains dependable season after season.',
    ],
    focusAreas: [
      'Community site assessment with local village residents',
      'Drilling, handpump installation, and durable concrete drainage pads',
      'Ongoing maintenance and repair coordination through DLCT',
      'Improved daily access for families, schools, and elderly neighbors',
    ],
    suggestedGift: 150,
    giftNote: 'Supports well upkeep, filtration hardware, and new rural water-access installation funds.',
  },
  {
    id: 'womens-empowerment',
    title: "Women's Empowerment",
    footerLabel: "Women's Empowerment",
    category: "Women's Empowerment",
    icon: 'diversity_3',
    iconColorClass: 'text-light-secondary',
    image: MISSION_IMAGES.programWomen,
    imageAlt: 'Smiling Indian woman operating a sewing machine in a training workshop',
    summary:
      'We support practical training and small-enterprise initiatives that help women build skills, earn income, and contribute to their families.',
    milestone: '150',
    milestoneLabel: 'women trained in marketable trade skills',
    fullDescription: [
      'When women gain practical, marketable trade skills, the entire household grows more resilient. Income earned locally helps cover groceries, school fees, healthcare, and family savings.',
      'In partnership with DLCT, DLAM supports hands-on vocational cohorts—such as tailoring and garment craft—combined with guidance to launch or join small community enterprises.',
    ],
    focusAreas: [
      'Structured hands-on tailoring and vocational trade workshops',
      'Shared workshop equipment and sewing machine access',
      'Practical guidance for household income and small-enterprise readiness',
      'Peer encouragement groups connecting trainees across neighboring villages',
    ],
    suggestedGift: 100,
    giftNote: 'Helps fund vocational training materials, fabric kits, and shared workshop instruction.',
  },
  {
    id: 'elderly-care',
    title: 'Care for the Elderly',
    footerLabel: 'Elderly Care',
    category: 'Elderly Care',
    icon: 'volunteer_activism',
    iconColorClass: 'text-light-secondary',
    image: MISSION_IMAGES.programElderly,
    imageAlt: 'Warm portrait of a smiling elderly Indian man',
    summary:
      'Through support initiatives described by our local partner, we seek to help older people facing hardship meet essential needs with dignity.',
    milestone: 'Ongoing',
    milestoneLabel: 'community-led elder care outreach',
    fullDescription: [
      'Older adults in rural areas who lack family support or steady income often face quiet vulnerability. Inspired by the Christian call to honor and care for our neighbors, DLAM partners with DLCT to stand beside elderly community members experiencing hardship.',
      'Outreach initiatives focus on meeting practical daily needs—such as nutritious staples, basic essentials, and compassionate community presence—always affirming each person’s inherent worth.',
    ],
    focusAreas: [
      'Essential nutrition and household staple assistance for seniors in hardship',
      'Basic clothing, bedding, and seasonal comfort provisions',
      'Compassionate check-ins coordinated by trusted local DLCT volunteers',
      'Dignity-first care integrated with local community relationships',
    ],
    suggestedGift: 50,
    giftNote: 'Assists local elder outreach initiatives providing essential daily staples with dignity.',
  },
];

export interface CampusHighlight {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  detail: string;
  phase: string;
}

export const CAMPUS_HIGHLIGHTS: CampusHighlight[] = [
  {
    id: 'students',
    icon: 'groups',
    title: 'Up to 1,200',
    subtitle: 'students',
    detail:
      'Designed to serve up to 1,200 kindergarten through 12th-grade students across underserved families in Tirupati District, Andhra Pradesh.',
    phase: 'Full Campus Capacity (Year 4)',
  },
  {
    id: 'classrooms',
    icon: 'meeting_room',
    title: '24',
    subtitle: 'classrooms',
    detail:
      'Well-lit, ventilated, dedicated K–12 classrooms structured for collaborative learning, attentive instruction, and safe daily study.',
    phase: 'Phases 1 & 2',
  },
  {
    id: 'labs',
    icon: 'science',
    title: '4',
    subtitle: 'science labs',
    detail:
      'Four purpose-built laboratories supporting hands-on experiments in physics, chemistry, biology, and foundational STEM inquiry.',
    phase: 'Phase 3',
  },
  {
    id: 'library',
    icon: 'local_library',
    title: 'Library',
    subtitle: 'reading center',
    detail:
      'A welcoming central library and quiet reading center stocked with textbooks, reference volumes, and age-appropriate literature.',
    phase: 'Phase 3',
  },
  {
    id: 'assembly',
    icon: 'stadium',
    title: 'Assembly Hall',
    subtitle: 'community space',
    detail:
      'A multi-purpose assembly hall hosting student gatherings, parent meetings, graduations, and neighborhood community events.',
    phase: 'Phase 4',
  },
  {
    id: 'kitchen',
    icon: 'restaurant',
    title: 'Meal Kitchen',
    subtitle: 'mid-day nutrition',
    detail:
      'A clean, dedicated campus kitchen equipped to prepare wholesome mid-day meals so every student can learn without hunger.',
    phase: 'Phase 3',
  },
];

export interface CampaignPhase {
  year: string;
  title: string;
  focus: string;
  deliverables: string[];
  allocationLabel: string;
}

export const CAMPAIGN_PHASES: CampaignPhase[] = [
  {
    year: 'Year 1',
    title: 'Site Preparation & Core Foundation',
    focus: 'Establishing safe land readiness, engineering plans, boundary walls, utilities, and structural foundations in Tirupati District.',
    deliverables: [
      'Architectural & structural engineering finalization',
      'Clean-water borehole, sanitation infrastructure, and electrical hookup',
      'Primary block foundation and lower-level framing',
    ],
    allocationLabel: 'Phase I · Target $525,000',
  },
  {
    year: 'Year 2',
    title: 'Primary & Secondary Classroom Wings',
    focus: 'Constructing and furnishing the first wave of bright, ventilated classrooms to welcome growing K–12 cohorts.',
    deliverables: [
      '24-classroom academic wing construction & roofing',
      'Student desks, chalkboards/whiteboards, and teacher workstations',
      'Restroom blocks and shaded courtyard walkways',
    ],
    allocationLabel: 'Phase II · Target $625,000',
  },
  {
    year: 'Year 3',
    title: 'Science Labs, Library & Meal Kitchen',
    focus: 'Equipping dedicated spaces for hands-on discovery, reading fluency, and daily student nutrition.',
    deliverables: [
      '4 science laboratories with safety fixtures and lab benches',
      'Central library and reading room shelving & book catalog',
      'Hygienic mid-day meal kitchen and covered dining area',
    ],
    allocationLabel: 'Phase III · Target $525,000',
  },
  {
    year: 'Year 4',
    title: 'Assembly Hall & Full Campus Commissioning',
    focus: 'Completing the community assembly hall, outdoor play spaces, and full academic launch for up to 1,200 students.',
    deliverables: [
      'Multi-purpose assembly hall for school & community life',
      'Playground safety surfacing and campus landscaping',
      'Final inspection, teacher onboarding, and opening operations reserve',
    ],
    allocationLabel: 'Phase IV · Target $425,000',
  },
];

export interface StoryUpdate {
  id: string;
  title: string;
  category: 'Education' | 'Clean Water' | "Women's Empowerment" | 'Campaign';
  date: string;
  readTime: string;
  location: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  body: string[];
  relatedFund: FundId;
}

export const STORY_UPDATES: StoryUpdate[] = [
  {
    id: 'building-futures-vision',
    title: 'Advancing the Four-Year Vision for Building Futures! in Tirupati District',
    category: 'Campaign',
    date: 'Spring 2025',
    readTime: '3 min read',
    location: 'Tirupati District, Andhra Pradesh',
    image: MISSION_IMAGES.campaignCampus,
    imageAlt: 'Architectural view of the Building Futures K-12 School campus',
    excerpt:
      'Together with Divine Love Charitable Trust, DLAM is planning a Christian values-based K–12 campus designed to serve up to 1,200 students.',
    body: [
      'A school can change more than a child’s day—it can change the direction of a life. Over the coming four years, Divine Love American Mission (DLAM) and Divine Love Charitable Trust (DLCT) are working side by side to advance BUILDING FUTURES!, our $2.1 million campaign to establish a permanent K–12 campus in Tirupati District, Andhra Pradesh, India.',
      'Architectural plans prioritize practical durability, natural light, and welcoming community spaces: 24 classrooms, 4 science laboratories, a central library reading center, an assembly hall, and a dedicated meal kitchen supporting mid-day nutrition.',
      'As funds are raised and local milestones progress, DLAM is committed to sharing transparent updates with donors, partner churches, and families supporting the initiative.',
    ],
    relatedFund: 'building-futures',
  },
  {
    id: 'twelve-rural-wells',
    title: 'Twelve Rural Clean-Water Wells Serving Communities with Safer Daily Access',
    category: 'Clean Water',
    date: 'Winter 2025',
    readTime: '3 min read',
    location: 'Rural Andhra Pradesh',
    image: MISSION_IMAGES.programWater,
    imageAlt: 'Clean water flowing from a rural village handpump',
    excerpt:
      'A look at how local site selection and maintenance partnerships turn donor generosity into dependable village water access.',
    body: [
      'Reliable water transforms the rhythm of a rural household. Through joint efforts carried out by DLAM and DLCT with donor support, 12 clean-water wells have been installed in rural communities where families previously navigated unsafe or distant sources.',
      'Each well project begins with listening to local residents and coordinating with DLCT teams on site suitability, drainage, and practical maintenance routines. Keeping a handpump working year after year is just as important as the day water first flows.',
      'With safer water nearby, children spend less time carrying containers and more time focusing on their studies.',
    ],
    relatedFund: 'clean-water',
  },
  {
    id: 'women-trade-skills',
    title: '150 Women Equipped with Practical Trade Skills for Family Livelihoods',
    category: "Women's Empowerment",
    date: 'Autumn 2024',
    readTime: '2 min read',
    location: 'Partner Training Workshops',
    image: MISSION_IMAGES.programWomen,
    imageAlt: 'Smiling Indian woman operating a sewing machine in a training workshop',
    excerpt:
      'Hands-on sewing and small-enterprise training helps mothers and young women earn dependable income with confidence.',
    body: [
      'Sustainable opportunity starts within the household. Reaching the milestone of 150 women trained in marketable trade skills reflects years of patient mentorship and practical instruction guided by DLCT.',
      'Participants learn garment measurement, stitching, repairs, and foundational business habits inside supportive peer workshops. Graduates use their skills to serve neighbors, fulfill local school-uniform and tailoring orders, and contribute directly to family stability.',
      'Donor contributions keep workshop equipment maintained and open doors for the next cohort of trainees.',
    ],
    relatedFund: 'womens-empowerment',
  },
  {
    id: 'students-enrolled-milestone',
    title: 'Surpassing 1,000+ Children Enrolled Across Partner School Programs',
    category: 'Education',
    date: 'Summer 2024',
    readTime: '3 min read',
    location: 'Andhra Pradesh, India',
    image: MISSION_IMAGES.supportChildren,
    imageAlt: 'Four smiling Indian schoolchildren standing together in blue uniforms',
    excerpt:
      'How consistent encouragement, classroom resources, and community trust keep vulnerable students learning and hopeful.',
    body: [
      'Every number represents a student with unique curiosity, gifts, and dreams. Together with DLCT, donor generosity has helped enroll more than 1,000 children—including orphans and disadvantaged youth—into supportive school programs.',
      'Local educators emphasize both academic fundamentals and character formation, creating classrooms where children feel known, safe, and encouraged to persevere.',
      'This growing community of learners is the very inspiration behind our Building Futures! four-year K–12 campus vision.',
    ],
    relatedFund: 'education',
  },
];

export interface GivingFundOption {
  id: FundId;
  label: string;
  shortDesc: string;
  impacts: Record<number, string>;
}

export const GIVING_FUNDS: GivingFundOption[] = [
  {
    id: 'building-futures',
    label: 'Building Futures! K–12 Campaign',
    shortDesc: 'Supports the $2.1M four-year school campus in Tirupati District.',
    impacts: {
      35: 'Contributes toward foundational building materials for the 24-classroom wing.',
      75: 'Helps outfit classroom learning fixtures and shared student library shelving.',
      150: 'Supports desks, benches, and furnishings for student learning spaces.',
      500: 'Advances laboratory benchwork for the 4 science labs and meal kitchen.',
      1000: 'Directly strengthens a major milestone of the four-year campus build.',
    },
  },
  {
    id: 'education',
    label: 'Education for Children',
    shortDesc: 'School access, supplies, and encouragement for disadvantaged youth.',
    impacts: {
      35: 'Provides notebooks, writing tools, and foundational study materials.',
      75: 'Helps cover textbooks, school bag supplies, and classroom resources.',
      150: 'Supports ongoing school enrollment resources for vulnerable students.',
      500: 'Equips a group of students with annual educational supplies and uniforms.',
      1000: 'Broadens classroom resources and mentoring across partner school programs.',
    },
  },
  {
    id: 'clean-water',
    label: 'Clean Water Access',
    shortDesc: 'Rural well installation and long-term maintenance solutions.',
    impacts: {
      35: 'Helps fund water-quality checks and minor handpump seal replacements.',
      75: 'Supports preventive maintenance tools for installed village wells.',
      150: 'Contributes toward piping, concrete drainage pads, and hardware.',
      500: 'Meaningfully accelerates preparation for the next rural community well.',
      1000: 'Major contribution toward installing and sustaining a new village well.',
    },
  },
  {
    id: 'womens-empowerment',
    label: "Women's Empowerment",
    shortDesc: 'Practical vocational training and small-enterprise initiatives.',
    impacts: {
      35: 'Supplies practice fabric, thread, shears, and tailoring patterns.',
      75: 'Supports a trainee’s hands-on workshop instruction materials.',
      150: 'Helps maintain shared sewing machines and vocational workshop space.',
      500: 'Equips a cohort of women with essential trade training kits.',
      1000: 'Expands small-enterprise training access for women across rural villages.',
    },
  },
  {
    id: 'elderly-care',
    label: 'Care for the Elderly',
    shortDesc: 'Helping older neighbors facing hardship meet essential needs with dignity.',
    impacts: {
      35: 'Helps provide nutritious household staples for an elderly neighbor.',
      75: 'Supports seasonal comfort essentials and regular local volunteer visits.',
      150: 'Extends practical food and daily-need support across multiple seniors.',
      500: 'Strengthens community-led elder care outreach over multiple months.',
      1000: 'Sustains broad dignity-centered assistance coordinated with DLCT.',
    },
  },
  {
    id: 'general',
    label: 'Where Most Needed (DLAM Mission Fund)',
    shortDesc: 'Flexible support directed to the highest-priority DLAM & DLCT programs.',
    impacts: {
      35: 'Directs immediate practical care wherever needs are most urgent.',
      75: 'Supports classrooms, clean water upkeep, or family training programs.',
      150: 'Provides adaptable funding across DLAM and DLCT community initiatives.',
      500: 'Strengthens multi-program continuity for children, women, and elders.',
      1000: 'Empowers strategic partnership grants vetted by DLAM leadership.',
    },
  },
];

export interface SavedPledge {
  reference: string;
  amount: number;
  frequency: 'one-time' | 'monthly';
  fundId: FundId;
  fundLabel: string;
  donorName: string;
  donorEmail: string;
  tribute?: string;
  createdAt: string;
}

export const FAQ_ITEMS = [
  {
    question: 'Are donations to Divine Love American Mission tax-deductible?',
    answer:
      'Yes. Divine Love American Mission (DLAM) is an IRS-recognized 501(c)(3) charitable organization based in Florida, USA (EIN 33-1648157). Contributions are tax-deductible to the fullest extent permitted by U.S. law.',
  },
  {
    question: 'How does DLAM partner with Divine Love Charitable Trust (DLCT)?',
    answer:
      'DLAM serves as the U.S.-based charitable bridge connecting American donors with trusted local leadership in India. DLCT implements education, clean water, women’s empowerment, elder care, and the Building Futures! K–12 school initiative on the ground, sharing project progress back with DLAM.',
  },
  {
    question: 'What is the goal and timeline for Building Futures!?',
    answer:
      'Building Futures! is a four-year, $2.1 million campaign to build a Christian values-based K–12 school campus in Tirupati District, Andhra Pradesh, India—serving up to 1,200 students with 24 classrooms, 4 science labs, a library reading center, an assembly hall, and a mid-day meal kitchen.',
  },
  {
    question: 'How can my church, business, or family group get involved?',
    answer:
      'Community groups can sponsor a specific program area, host an awareness gathering for Building Futures!, or coordinate recurring group gifts. Reach out through our Contact page or email info@DivineLoveAmericanMission.org.',
  },
];
