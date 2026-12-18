import LocalePage from '~/components/common/LocalePage';

import ArchitecturalHero from '~/components/widgets/ArchitecturalHero';
import Certifications from '~/components/widgets/Certifications';
import SocialProof from '~/components/widgets/SocialProof';
import Content from '~/components/widgets/Content';
import Stats from '~/components/widgets/Stats';
import Features from '~/components/widgets/Features';
import Features4 from '~/components/widgets/Features4';
import FAQs2 from '~/components/widgets/FAQs2';
import CallToAction2 from '~/components/widgets/CallToAction2';
import Contact from '~/components/widgets/Contact';
import SelectedProjects from '~/components/widgets/SelectedProjects';
import {
  getCallToAction2Home,
  getCertificationsHome,
  getContactHome,
  getContentHomeOne,
  getContentHomeTwo,
  getFaqs2Home,
  getFeaturesHome,
  getHeroHome,
  getSelectedProjectsHome,
  getSocialProofHome,
  getStatsHome,
  getValuesHome,
} from '~/shared/data/pages/home.data';

export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  return (
    <LocalePage params={params}>
      {(locale) => (
        <>
          <ArchitecturalHero {...getHeroHome(locale)} />
          <Certifications {...getCertificationsHome(locale)} />
          <SocialProof {...getSocialProofHome()} />
          <Content {...getContentHomeOne(locale)} />
          <Stats {...getStatsHome(locale)} />
          <Content {...getContentHomeTwo(locale)} />
          <SelectedProjects locale={locale} {...getSelectedProjectsHome(locale)} />
          <Features {...getFeaturesHome(locale)} />
          <Features4 {...getValuesHome(locale)} />
          <FAQs2 {...getFaqs2Home(locale)} />
          <Contact {...getContactHome(locale)} />
          <CallToAction2 {...getCallToAction2Home(locale)} />
        </>
      )}
    </LocalePage>
  );
}
