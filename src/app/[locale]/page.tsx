import { Header } from '@/components/layouts/header';
import { Intro } from '@/components/intro';
import { HeroSection } from '@/components/hero-section';

export default function HomePage() {
  return (
    <div className='py-6 space-y-32'>
      <Header />
      <div className='px-5 space-y-32'>
        <HeroSection />
        <Intro />
      </div>
    </div>
  );
}
