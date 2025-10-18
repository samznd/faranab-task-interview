import { Header } from '@/components/layouts/header';
import { HeroSection } from '@/components/hero-section';
import { Intro } from '@/components/intro';
import { OurPartners } from '@/components/our-partners';
import { ServicesSection } from '@/components/services-section';
import { BelievesSection } from '@/components/believes-section';
import { TeamSection } from '@/components/team-section';
import { ContactSection } from '@/components/contact-section';
import { FaqSection } from '@/components/faq';
import { Footer } from '@/components/layouts/footer';

import { ourPartnersData } from '@/constants/our-partners';

export default function HomePage() {
  return (
    <>
    <div className='py-6 space-y-32'>
      <Header />
      <div className='px-5 space-y-32'>
        <HeroSection />
        <Intro />
        <OurPartners logos={ourPartnersData} fadeOut={true} />
        <ServicesSection />
        <BelievesSection />
        <TeamSection />
        <FaqSection />
        <ContactSection />
      </div>
    </div>
    <Footer />
    </>
  );
}
