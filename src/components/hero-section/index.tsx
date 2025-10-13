import { CompanyLogo, Play } from '../icons';
import { Button } from '../shared/ui/button';

export const HeroSection = () => {
  return (
    <section className='px-5 w-full relative flex flex-col lg:flex-row items-center justify-between max-w-7xl mx-auto'>
      <div className='flex flex-col items-start justify-center space-y-6 w-3/5'>
        <CompanyLogo />
        <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-7xl leading-tight text-bright-gray drop-shadow'>
          Construction <br />
          services for anyone.
        </h1>
        <Button variant='secondary'>Discover More</Button>
        <p className='text-base font-light !text-dark-gray max-w-3xl mt-6'>
          This refreshed content emphasizes speed, reliability, and global
          access for buyers — perfect for showcasing your platform’s strengths
          in fast property acquisition.
        </p>
      </div>
      <div className=' flex-1 relative h-full flex items-end self-end'>
        <div className='w-full flex justify-end items-center gap-3'>
          <span className='text-base'>Introduction</span>
          <Play className='w-10 h-10' />
        </div>
      </div>
    </section>
  );
};
