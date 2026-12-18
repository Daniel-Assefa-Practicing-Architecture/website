import { CallToActionProps } from '~/shared/types';
import amCopy from '../copy-am.json';
import { pick } from '../locale';

export type ServiceItem = {
  id: string;
  title: string;
  description: string;
};

export type ServiceCategory = {
  id: string;
  title: string;
  lead: string;
  items: ServiceItem[];
};

export type ServicesBand = {
  label: string;
  title: string;
  subtitle: string;
  items: Array<{ title: string; description: string }>;
};

export type ServicesContent = {
  categories: ServiceCategory[];
  band: ServicesBand;
};

export function getServicesContent(locale = 'en'): ServicesContent {
  return {
    categories: [
      {
        id: 'design',
        title: pick(locale, 'Design & Planning', 'ንድፍ እና ዕቅድ'),
        lead: pick(
          locale,
          'Buildings and places shaped around climate, culture, and everyday life across Ethiopia.',
          'በኢትዮጵያ ውስጥ በአየር ንብረት፣ በባህል እና በዕለታዊ ሕይወት የሚቀረጹ ሕንፃዎች እና ቦታዎች።',
        ),
        items: [
          {
            id: 'architectural-design',
            title: pick(locale, 'Architectural design', amCopy.featDesign),
            description: pick(
              locale,
              'Functional, beautiful buildings for homes, campuses, churches, and civic life, from the first concept sketch to a complete set of construction drawings.',
              `${amCopy.featDesignDesc} ከመጀመሪያው የሐሳብ ሥዕል እስከ ሙሉ የግንባታ ሥዕሎች።`,
            ),
          },
          {
            id: 'urban-planning',
            title: pick(locale, 'Urban planning', amCopy.featUrban),
            description: pick(
              locale,
              'Master plans, site layouts, and urban frameworks that balance density, culture, and everyday movement.',
              'ዋና ዕቅዶች፣ የጣቢያ አቀማመጦች እና የከተማ ማዕቀፎች ጥግግትን፣ ባህልን እና ዕለታዊ እንቅስቃሴን ያመጣጠናሉ።',
            ),
          },
          {
            id: 'church-renovation',
            title: pick(locale, 'Church renovation', amCopy.featChurch),
            description: pick(
              locale,
              'Careful restoration and expansion that protects memory while making worship spaces livable, safe, and open today.',
              'ትውስታን የሚጠብቅ እና የአምልኮ ቦታዎችን ዛሬ ተግባራዊ፣ ደህንነቱ የተጠበቀ እና ክፍት የሚያደርግ ጥንቃቄ ያለው እድሳትና ማስፋፊያ።',
            ),
          },
        ],
      },
      {
        id: 'delivery',
        title: pick(locale, 'Construction & Delivery', 'ግንባታ እና አፈጻጸም'),
        lead: pick(
          locale,
          'Clear budgets, strong contracts, and careful supervision from first excavation to handover.',
          'ከመጀመሪያ ቁፋሮ እስከ ማስረከብ ግልጽ በጀቶች፣ ጠንካራ ውሎች እና ጥንቃቄ ያለው ክትትል።',
        ),
        items: [
          {
            id: 'construction-supervision',
            title: pick(locale, 'Construction supervision', amCopy.featSupervision),
            description: pick(
              locale,
              'Quality, safety, and contract administration on site from groundbreaking to handover, keeping the built work true to the design.',
              'ከመሠረት እስከ ማስረከብ በጣቢያ ላይ ጥራት፣ ደህንነት እና የውል አስተዳደር፣ ሥራው ከንድፉ ጋር ታማኝ ሆኖ እንዲጠናቀቅ።',
            ),
          },
          {
            id: 'contract-administration',
            title: pick(locale, 'Contract administration', amCopy.featContract),
            description: pick(
              locale,
              'Clear documents, fair negotiations, payment certification, and compliance through the life of a project.',
              'ግልጽ ሰነዶች፣ ፍትሐዊ ድርድር፣ የክፍያ ማረጋገጫ እና በፕሮጀክቱ ሕይወት ውስጥ ተገዢነት።',
            ),
          },
          {
            id: 'cost-estimation',
            title: pick(locale, 'Cost estimation', amCopy.featCost),
            description: pick(
              locale,
              'Practical budgets, quantity take-offs, and cost advice that keep ambition and construction reality in the same room.',
              'ራዕይን እና የግንባታ እውነታን በአንድ ጠረጴዛ የሚያቆዩ ተግባራዊ በጀቶች፣ የብዛት ቆጠራ እና የወጪ ምክር።',
            ),
          },
        ],
      },
      {
        id: 'stewardship',
        title: pick(locale, 'Stewardship & Leadership', 'እንክብካቤ እና አመራር'),
        lead: pick(
          locale,
          'Long-term care for buildings, assets, and the teams that deliver them.',
          'ለሕንፃዎች፣ ለንብረቶች እና ለሚያስረክቡት ቡድኖች የረጅም ጊዜ እንክብካቤ።',
        ),
        items: [
          {
            id: 'property-administration',
            title: pick(locale, 'Property administration', amCopy.featProperty),
            description: pick(
              locale,
              'Tenant relations, maintenance planning, and budgeting for residential and commercial assets.',
              'ለመኖሪያ እና ንግድ ንብረቶች የተከራይ ግንኙነት፣ የጥገና ዕቅድ እና በጀት።',
            ),
          },
          {
            id: 'team-leadership',
            title: pick(locale, 'Team leadership', amCopy.featTeam),
            description: pick(
              locale,
              'Mentoring junior architects and coordinating multidisciplinary delivery teams from concept to completion.',
              'ጁኒየር አርክቴክቶችን ማስተማር እና ብዙ ዘርፍ ቡድኖችን ከፅንሰ-ሐሳብ እስከ ማጠናቀቅ ማቀናጀት።',
            ),
          },
        ],
      },
    ],
    band: {
      label: pick(locale, 'How we work', 'እንዴት እንሠራለን'),
      title: pick(
        locale,
        'From the first sketch to the finished building',
        'ከመጀመሪያ ሥዕል እስከ የተጠናቀቀው ሕንፃ',
      ),
      subtitle: pick(
        locale,
        'More than 18 years of practice, grounded in Addis Ababa and working across Ethiopia.',
        'ከ18 ዓመት በላይ ልምድ፣ በአዲስ አበባ የተመሠረተና በመላው ኢትዮጵያ የሚሠራ።',
      ),
      items: [
        {
          title: pick(locale, 'Design-led', 'በንድፍ የሚመራ'),
          description: pick(
            locale,
            'Every engagement begins with the site, the brief, and the people who will use the building.',
            'እያንዳንዱ ሥራ በጣቢያው፣ በብሪፉ እና ሕንፃውን በሚጠቀሙ ሰዎች ይጀምራል።',
          ),
        },
        {
          title: pick(locale, 'Delivery-focused', 'በአፈጻጸም ላይ ያተኮረ'),
          description: pick(
            locale,
            'Drawings, budgets, and site decisions are coordinated so construction stays true to the design.',
            'ሥዕሎች፣ በጀቶች እና የጣቢያ ውሳኔዎች ተቀናጅተው ግንባታው ከንድፉ ጋር ታማኝ ሆኖ ይቆያል።',
          ),
        },
        {
          title: pick(locale, 'Rooted in place', 'በቦታ የተመሠረተ'),
          description: pick(
            locale,
            'More than 18 years of residential, sacred, educational, and civic work across Ethiopia.',
            'ከ18 ዓመት በላይ በመኖሪያ፣ በሃይማኖት፣ በትምህርት እና በሕዝባዊ ሥራዎች በኢትዮጵያ።',
          ),
        },
      ],
    },
  };
}

export function getCallToActionServices(locale = 'en'): CallToActionProps {
  return {
    title: pick(locale, 'Bring a vision into the world', amCopy.ctaTitle),
    subtitle: pick(
      locale,
      'Tell us about the site and the hope for the building. The studio in Addis Ababa is ready to begin.',
      amCopy.ctaSubtitle,
    ),
    callToAction: {
      text: pick(locale, 'Contact the studio', amCopy.ctaContact),
      href: '/contact',
    },
  };
}

export const callToActionServices = getCallToActionServices('en');
