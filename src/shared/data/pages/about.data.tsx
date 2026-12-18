import { HeroProps, TeamProps } from '~/shared/types';
import { pick } from '../locale';

export function getHeroAbout(locale = 'en'): HeroProps {
  return {
    title: pick(locale, 'Our people', 'ሰዎቻችን'),
    subtitle: pick(
      locale,
      'The architects, supervisors, and designers behind the practice in Addis Ababa.',
      'በአዲስ አበባ ከልምዱ ጀርባ ያሉት አርክቴክቶች፣ ተቆጣጣሪዎች እና ንድፍ አውጪዎች።',
    ),
  };
}

export function getTeamAbout(locale = 'en'): TeamProps {
  return {
    id: 'team-on-about',
    hasBackground: false,
    teams: [
      {
        name: 'Yonas Abate',
        occupation: pick(locale, 'Associate Architect', 'ተባባሪ አርክቴክት'),
        bio: pick(
          locale,
          'Leads design for residential and community projects.',
          'የመኖሪያ እና የማኅበረሰብ ፕሮጀክቶች ንድፍ ያመራል።',
        ),
        image: {
          src: '/images/people/yonas-abate.jpg',
          alt: pick(locale, 'Portrait of Yonas Abate', 'የዮናስ አባቴ ምስል'),
        },
      },
      {
        name: 'Liya Daniel',
        occupation: pick(locale, 'Project Architect', 'የፕሮጀክት አርክቴክት'),
        bio: pick(
          locale,
          'Coordinates project documents from concept through handover.',
          'ከፅንሰ-ሐሳብ እስከ ማስረከብ የፕሮጀክት ሰነዶችን ታስተባብራለች።',
        ),
        image: {
          src: '/images/people/liya-daniel.jpg',
          alt: pick(locale, 'Portrait of Liya Daniel', 'የሊያ ዳንኤል ምስል'),
        },
      },
      {
        name: 'Samuel Bekele',
        occupation: pick(locale, 'Construction Supervisor', 'የግንባታ ተቆጣጣሪ'),
        bio: pick(
          locale,
          'Tracks quality, safety, and contract compliance on site.',
          'በጣቢያ ላይ ጥራት፣ ደህንነት እና የውል ተገዢነትን ይከታተላል።',
        ),
        image: {
          src: '/images/people/samuel-bekele.jpg',
          alt: pick(locale, 'Portrait of Samuel Bekele', 'የሳሙኤል በቀለ ምስል'),
        },
      },
    ],
  };
}

export const heroAbout = getHeroAbout('en');
export const teamAbout = getTeamAbout('en');
