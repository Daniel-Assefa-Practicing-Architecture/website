import {
  IconClock,
  IconHeartHandshake,
  IconHomeEco,
  IconMail,
  IconMapPin,
  IconPhoneCall,
  IconRuler2,
  IconThumbUp,
} from '@tabler/icons-react';
import {
  CallToActionProps,
  ContactProps,
  ContentProps,
  FAQsProps,
  FeaturesProps,
  HeroProps,
  SocialProofProps,
  StatsProps,
} from '../../types';
import amCopy from '../copy-am.json';
import { pick } from '../locale';
import { mediaUrl } from '../media';
import { getFeaturedProjects } from '../projects';
import { STUDIO_ADDRESS_AM, STUDIO_ADDRESS_EN, STUDIO_MAP_EMBED, STUDIO_FAQ_START_AM, STUDIO_FAQ_START_EN, STUDIO_PHONES } from '../studio';

const logos = [
  { link: 'https://en.wikipedia.org/wiki/University_of_Gondar', src: mediaUrl('/images/logos/uo_gondar.png'), alt: 'University of Gondar' },
  { link: 'https://www.haramaya.edu.et', src: mediaUrl('/images/logos/haremaya.png'), alt: 'Haramaya University' },
  { link: 'https://totalenergies.com/ethiopia', src: mediaUrl('/images/logos/total.webp'), alt: 'Total Energies Ethiopia' },
  { link: 'https://ddgconstructions.com/', src: mediaUrl('/images/logos/dd.png'), alt: 'Diriba Defersha General Contractor' },
  { link: 'https://www.developmentaid.org/organizations/view/507840/great-land-motors-engineering-plc', src: mediaUrl('/images/logos/great_land.jpg'), alt: 'Great Land Motors' },
  { link: 'https://www.developmentaid.org/organizations/view/418699/meserete-kristos-college', src: mediaUrl('/images/logos/meserete.jpg'), alt: 'Meserete Kristos College' },
];

const ADDIS_MAP = STUDIO_MAP_EMBED;

export function getHeroHome(locale = 'en'): HeroProps {
  return {
    title: pick(locale, 'Daniel Assefa Building Consultant', amCopy.heroTitle),
    subtitle: pick(
      locale,
      'A design and construction practice creating durable buildings for communities across Ethiopia, from first sketch through supervision and handover.',
      amCopy.heroSubtitle,
    ),
    callToAction: { text: pick(locale, 'View portfolio', amCopy.viewPortfolio), href: '/portfolio' },
    callToAction2: {
      text: pick(locale, 'Our services', amCopy.ourServices),
      href: '/services',
    },
  };
}

export function getSocialProofHome(): SocialProofProps {
  return { id: 'socialProof-on-home', hasBackground: false, images: logos };
}

export function getFeaturesHome(locale = 'en'): FeaturesProps {
  return {
    id: 'features-on-home',
    hasBackground: false,
    columns: 3,
    header: {
      title: pick(locale, 'From first sketch to finished building', amCopy.featuresTitle),
      subtitle: pick(
        locale,
        'More than 18 years of architecture, urban design, construction supervision, and property administration across Ethiopia.',
        amCopy.featuresSubtitle,
      ),
    },
    items: [
      { title: pick(locale, 'Architectural design', amCopy.featDesign), description: pick(locale, 'Functional, beautiful buildings for homes, campuses, churches, and civic life.', amCopy.featDesignDesc) },
      { title: pick(locale, 'Urban planning', amCopy.featUrban), description: pick(locale, 'Master plans and layouts that balance density, culture, and everyday movement.', amCopy.featUrbanDesc) },
      { title: pick(locale, 'Construction supervision', amCopy.featSupervision), description: pick(locale, 'Quality, safety, and contract administration from groundbreaking to handover.', amCopy.featSupervisionDesc) },
      { title: pick(locale, 'Church renovation', amCopy.featChurch), description: pick(locale, 'Careful restoration that protects memory while making worship spaces livable today.', amCopy.featChurchDesc) },
      { title: pick(locale, 'Property administration', amCopy.featProperty), description: pick(locale, 'Tenant relations, maintenance, and budgeting for residential and commercial assets.', amCopy.featPropertyDesc) },
      { title: pick(locale, 'Team leadership', amCopy.featTeam), description: pick(locale, 'Mentoring junior architects and coordinating multidisciplinary delivery teams.', amCopy.featTeamDesc) },
      { title: pick(locale, 'Contract administration', amCopy.featContract), description: pick(locale, 'Clear documents, fair negotiations, and compliance through the life of a project.', amCopy.featContractDesc) },
      { title: pick(locale, 'Cost estimation', amCopy.featCost), description: pick(locale, 'Practical budgets that keep ambition and construction reality in the same room.', amCopy.featCostDesc) },
    ],
  };
}

export function getContentHomeOne(locale = 'en'): ContentProps {
  return {
    id: 'contentOne-on-home-one',
    hasBackground: true,
    header: {
      title: pick(locale, 'Spaces that serve people and place', amCopy.aboutTitle),
    },
    content: pick(
      locale,
      'Daniel Assefa Building Consultant leads design from first idea to completed building. The studio brings more than 18 years of residential, commercial, civic, and sacred work across Ethiopia, with a focus on careful construction, budgeting, and lasting craft. The practice has employed more than 100 people and offered internships to emerging engineers and architects.',
      `${amCopy.aboutLead} ልምዱ ከ100 በላይ ሰዎችን ቀጥሯል፣ ለቀጣዩ ትውልድ መሐንዲሶችና አርክቴክቶችም የሥራ ልምምድ እድል ሰጥቷል።`,
    ),
    image: { src: mediaUrl('/images/church.jpg'), alt: pick(locale, 'Architecture across Ethiopia', 'በኢትዮጵያ ሥነ ሕንፃ') },
    isReversed: false,
    isAfterContent: false,
  };
}

export function getStatsHome(locale = 'en'): StatsProps {
  return {
    id: 'stats-on-home',
    hasBackground: false,
    items: [
      { title: 18, description: pick(locale, 'Years of practice', amCopy.yearsPractice) },
      { title: 110, description: pick(locale, 'Projects', amCopy.projects) },
      { title: 50, description: pick(locale, 'Clients', amCopy.clients) },
      { title: 4, description: pick(locale, 'Church renovations', amCopy.churchRenovations) },
      {
        title: '100+',
        description: pick(locale, 'People employed & interns', 'የተቀጠሩ ሰዎች እና ተለማማጆች'),
      },
    ],
  };
}

export function getContentHomeTwo(locale = 'en'): ContentProps {
  const featured = getFeaturedProjects(locale);
  return {
    id: 'contentOne-on-home-two',
    hasBackground: false,
    header: {
      title: pick(locale, 'Design philosophy', amCopy.philosophyTitle),
      subtitle: pick(
        locale,
        'Architecture should inspire, protect, and connect people to their surroundings while respecting the natural world. That philosophy drives every decision, from first concept to final construction across Ethiopia.',
        amCopy.missionSubtitle,
      ),
    },
    content: pick(
      locale,
      'The practice teaches sustainable design, sits on architectural juries, and studies the quiet details that make a city feel like home. Architecture should inspire, protect, and connect people to their surroundings while respecting the natural world.',
      amCopy.philosophyLead,
    ),
    items: featured.slice(0, 6).map((project) => ({ title: project.title })),
    gallery: featured.slice(0, 3).map((project) => ({
      src: project.coverImage,
      alt: project.title,
    })),
    isReversed: true,
    isAfterContent: false,
  };
}

export function getSelectedProjectsHome(locale = 'en') {
  return {
    title: pick(locale, 'Selected work', 'የተመረጡ ሥራዎች'),
    subtitle: pick(
      locale,
      'A few of the buildings and places shaped by the studio across Ethiopia, from churches and campuses to housing and civic life.',
      'በኢትዮጵያ በስቱዲዮው ከተነደፉና ከተሠሩ ሕንፃዎች የተወሰኑት፤ ከቤተ ክርስቲያንና ከካምፓስ እስከ መኖሪያና ሕዝባዊ ሕይወት።',
    ),
    ctaLabel: pick(locale, 'View all projects', 'ሁሉንም ፕሮጀክቶች ይመልከቱ'),
    projects: getFeaturedProjects(locale).slice(0, 4),
  };
}

export function getValuesHome(locale = 'en'): FeaturesProps {
  return {
    id: 'values-on-home',
    hasBackground: false,
    header: {
      title: pick(locale, 'Our values', amCopy.valuesTitle),
      subtitle: pick(
        locale,
        'How the studio works with clients, contractors, and communities in Ethiopia.',
        'ከደንበኞች፣ ከተቋራጮች እና ከማኅበረሰቦች ጋር በኢትዮጵያ እንዴት እንደምንሠራ።',
      ),
    },
    isAfterContent: true,
    columns: 2,
    items: [
      {
        title: pick(locale, 'Careful craft', amCopy.valueCraft),
        description: pick(locale, 'Detail, material, and construction quality matter at every stage.', amCopy.valueCraftDesc),
        icon: IconThumbUp,
      },
      {
        title: pick(locale, 'Respect for place', amCopy.valuePlace),
        description: pick(locale, 'Design responds to climate, culture, and the Ethiopian context.', amCopy.valuePlaceDesc),
        icon: IconHomeEco,
      },
      {
        title: pick(locale, 'Clarity', amCopy.valueClarity),
        description: pick(locale, 'Documents, budgets, and site decisions stay clear and actionable.', amCopy.valueClarityDesc),
        icon: IconRuler2,
      },
      {
        title: pick(locale, 'Stewardship', amCopy.valueSteward),
        description: pick(locale, 'We honour clients, contractors, and the people who will use the building.', amCopy.valueStewardDesc),
        icon: IconHeartHandshake,
      },
    ],
  };
}

export function getFaqs2Home(locale = 'en'): FAQsProps {
  return {
    id: 'faqsTwo-on-home',
    hasBackground: false,
    header: {
      title: pick(locale, 'Questions clients usually ask', amCopy.faqsTitle),
    },
    items: [
      { title: pick(locale, 'Where is the studio?', amCopy.faqWhere), description: pick(locale, 'Daniel Assefa Building Consultant is near Bole Michael Church, in front of the ring road in Addis Ababa, Ethiopia, and works on projects across the country.', amCopy.faqWhereAns) },
      { title: pick(locale, 'What kinds of buildings do you take on?', amCopy.faqTypes), description: pick(locale, 'Housing, churches, schools, hospitals, mixed-use, hotels, and civic buildings, from first sketch through supervision.', amCopy.faqTypesAns) },
      { title: pick(locale, 'Are you a registered practice?', amCopy.faqReg), description: pick(locale, 'Yes. Registered Architect and Professional Member of the Ethiopian Association of Architects, certified by the Ethiopian Engineering Council, and CPD accredited.', amCopy.faqRegAns) },
      { title: pick(locale, 'How do we start a conversation?', amCopy.faqStart), description: pick(locale, STUDIO_FAQ_START_EN, STUDIO_FAQ_START_AM) },
    ],
  };
}

export function getContactHome(locale = 'en'): ContactProps {
  return {
    hasBackground: true,
    header: {
      title: pick(locale, 'Visit the practice', amCopy.contactTitle),
      subtitle: pick(locale, 'Near Bole Michael Church, Addis Ababa, open to new commissions.', amCopy.contactSubtitle),
    },
    content: pick(locale, 'Find the studio on the map, or reach us directly by phone or email.', amCopy.contactLead),
    items: [
      { title: pick(locale, 'Studio', amCopy.studio), description: [pick(locale, STUDIO_ADDRESS_EN, STUDIO_ADDRESS_AM)], icon: IconMapPin },
      { title: pick(locale, 'Contact', amCopy.headerContact), description: [...STUDIO_PHONES, 'danassgebbal12@gmail.com'], icon: IconPhoneCall },
      { title: pick(locale, 'Hours', amCopy.hours), description: [pick(locale, 'By appointment', amCopy.hoursByAppt), pick(locale, 'Open to new commissions', amCopy.hoursOpen)], icon: IconClock },
    ],
    mapEmbedUrl: ADDIS_MAP,
    mapTitle: pick(locale, 'Studio near Bole Michael Church', amCopy.mapTitle),
  };
}

export function getCallToAction2Home(locale = 'en'): CallToActionProps {
  return {
    title: pick(locale, 'Bring a vision into the world', amCopy.ctaTitle),
    subtitle: pick(
      locale,
      'Whether you need a church restored, a campus library, or a careful house, the practice is ready to hear the story of the place.',
      amCopy.ctaSubtitle,
    ),
    callToAction: { text: pick(locale, 'Contact the studio', amCopy.ctaContact), href: '/contact', icon: IconMail },
    items: [
      { title: pick(locale, 'Portfolio', amCopy.headerPortfolio), description: pick(locale, 'Built and designed works across Ethiopia.', amCopy.ctaPortfolioDesc), href: '/portfolio' },
      { title: pick(locale, 'Resume', amCopy.downloadResume), description: pick(locale, 'Download the principal architect CV as PDF.', amCopy.ctaResumeDesc), href: mediaUrl('/images/Daniel-Gebre-Resume.pdf') },
      {
        title: pick(locale, 'Email', amCopy.ctaEmail),
        description: pick(locale, 'Send a brief and we will reply from the studio.', amCopy.ctaEmailDesc),
        href: 'mailto:danassgebbal12@gmail.com',
      },
    ],
  };
}

export function getCertificationsHome(locale = 'en'): FeaturesProps & { callToAction: { text: string; href: string } } {
  return {
    id: 'certifications-on-home',
    hasBackground: true,
    header: {
      title: pick(locale, 'Certifications & Recognitions', amCopy.certsTitle),
      subtitle: pick(
        locale,
        'A registered architectural practice serving clients across Ethiopia.',
        amCopy.certsSubtitle,
      ),
    },
    items: [
      {
        title: pick(locale, 'Registered Architect', amCopy.certRegistered),
        description: pick(locale, 'Ethiopian Association of Architects (EAA)', amCopy.certRegisteredOrg),
      },
      {
        title: pick(locale, 'Professional Member', amCopy.certMember),
        description: pick(locale, 'Ethiopian Association of Architects (EAA)', amCopy.certMemberOrg),
      },
      {
        title: pick(locale, 'Certified Engineer', amCopy.certEngineer),
        description: pick(locale, 'Ethiopian Engineering Council', amCopy.certEngineerOrg),
      },
      {
        title: pick(locale, 'CPD Accredited', amCopy.certCpd),
        description: pick(locale, 'EAA Continuing Professional Development', amCopy.certCpdOrg),
      },
    ],
    callToAction: {
      text: pick(locale, 'View portfolio', amCopy.viewPortfolio),
      href: '/portfolio',
    },
  };
}

export const heroHome = getHeroHome('en');
export const socialProofHome = getSocialProofHome();
export const featuresHome = getFeaturesHome('en');
export const contentHomeOne = getContentHomeOne('en');
export const statsHome = getStatsHome('en');
export const valuesHome = getValuesHome('en');
export const contentHomeTwo = getContentHomeTwo('en');
export const faqs2Home = getFaqs2Home('en');
export const contactHome = getContactHome('en');
export const callToAction2Home = getCallToAction2Home('en');
export const certificationsHome = getCertificationsHome('en');
export const pricingHome = { id: 'pricing-on-home', hasBackground: true, header: { title: '' }, prices: [] };
export const teamHome = { id: 'team-on-home', hasBackground: false, header: { title: '' }, teams: [] };
export const testimonialsHome = { id: 'testimonials-on-home', hasBackground: true, header: { title: '' }, testimonials: [] };
