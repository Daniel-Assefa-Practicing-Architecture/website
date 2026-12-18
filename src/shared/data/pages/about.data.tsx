import { HeroProps, TeamProps } from '~/shared/types';
import { pick } from '../locale';

export function getHeroAbout(locale = 'en'): HeroProps {
  return {
    title: pick(locale, 'Our people', 'ሰዎቻችን'),
    subtitle: pick(
      locale,
      'The engineers, architects, and designers behind the practice in Addis Ababa. We have employed more than 100 people and offered internships to emerging professionals.',
      'በአዲስ አበባ ከልምዱ ጀርባ ያሉት መሐንዲሶች፣ አርክቴክቶች እና ንድፍ አውጪዎች። ከ100 በላይ ሰዎችን ቀጥረናል፣ ለታዳሽ ባለሙያዎችም የሥራ ልምምድ እድል ሰጥተናል።',
    ),
  };
}

export function getTeamAbout(locale = 'en'): TeamProps {
  return {
    id: 'team-on-about',
    hasBackground: false,
    teams: [
      {
        name: 'Daniel Assefa',
        occupation: pick(locale, 'CEO & Founder · Architect & Urban Planner', 'ዋና ሥራ አስፈጻሚ እና መሥራች · አርክቴክት እና የከተማ ዕቅድ ባለሙያ'),
        bio: pick(
          locale,
          'Leads the practice and its design, engineering, and construction teams.',
          'ልምዱን እና የንድፍ፣ የምህንድስና እና የግንባታ ቡድኖቹን ይመራል።',
        ),
        image: {
          src: '/images/people/daniel-assefa.jpg',
          alt: pick(locale, 'Portrait of Daniel Assefa', 'የዳንኤል አሰፋ ምስል'),
        },
      },
      {
        name: 'Yonas Abate',
        occupation: pick(locale, 'Civil Engineer', 'ሲቪል መሐንዲስ'),
        bio: pick(
          locale,
          'Works across site design, structures, and construction coordination.',
          'በጣቢያ ንድፍ፣ በአወቃቀር እና በግንባታ ቅንጅት ውስጥ ይሠራል።',
        ),
      },
      {
        name: 'Liya Daniel',
        occupation: pick(locale, 'Structural Engineer', 'የአወቃቀር መሐንዲስ'),
        bio: pick(
          locale,
          'Coordinates structural design and project documentation from concept through handover.',
          'ከፅንሰ-ሐሳብ እስከ ማስረከብ የአወቃቀር ንድፍን እና የፕሮጀክት ሰነዶችን ታስተባብራለች።',
        ),
      },
      {
        name: 'Tsehay Shume',
        occupation: pick(locale, 'Project Engineer', 'የፕሮጀክት መሐንዲስ'),
        bio: pick(
          locale,
          'Oversees site delivery, quality, and coordination with contractors.',
          'በጣቢያ አፈጻጸም፣ ጥራት እና ከተቋራጮች ጋር ቅንጅት ላይ ክትትል ያደርጋል።',
        ),
      },
    ],
  };
}

export const heroAbout = getHeroAbout('en');
export const teamAbout = getTeamAbout('en');
