import { Header } from '@/components/layouts/header';
import { Intro } from '@/components/intro';
import { HeroSection } from '@/components/hero-section';
import OurPartners  from '@/components/our-partners';
import { ourPartners } from '@/constants/our-partners';
import { BelievesSection } from '@/components/believes-section';
import { ServicesSection } from '@/components/services-section';
import { FaqSection } from '@/components/faq';
import { Footer } from '@/components/layouts/footer';


export default function HomePage() {
  return (
    <>
    <div className='py-6 space-y-32'>
      <Header />
      <div className='px-5 space-y-32'>
        <HeroSection />
        <Intro />
        <OurPartners logos={ourPartners} fadeOut={true} />
        <ServicesSection />
        <BelievesSection />
        <FaqSection />
      </div>
    </div>
    <Footer />
    </>
  );
}
