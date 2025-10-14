import { Header } from '@/components/layouts/header';
import { Intro } from '@/components/intro';
import { HeroSection } from '@/components/hero-section';
import OurPartners  from '@/components/our-partners';


export default function HomePage() {
  return (
    <div className='py-6 space-y-32'>
      <Header />
      <div className='px-5 space-y-32'>
        <HeroSection />
        <Intro />
        <OurPartners logos={[{
          src: '/images/ramp.png',
          alt: 'Logo',
          href: 'https://www.google.com',
          title: 'Logo',
          srcSet: '/images/ramp.png',
          sizes: '100px',
          width: 100,
          height: 100,
        }, {
          src: '/images/vercel.png',
          alt: 'Logo',
          href: 'https://www.google.com',
          title: 'Logo',
          srcSet: '/images/vercel.png',
          sizes: '100px',
          width: 100,
          height: 100,
        }, {
          src: '/images/runway.png',
          alt: 'Logo',
          href: 'https://www.google.com',
          title: 'Logo',
          srcSet: '/images/runway.png',
          sizes: '100px',
          width: 100,
          height: 100,
        }]} />
      </div>
    </div>
  );
}
