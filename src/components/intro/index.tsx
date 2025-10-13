import Image from 'next/image';
import { Badge } from '../shared/ui/badge';
import { Button } from '../shared/ui/button';
export const Intro = () => {
  return (
    <section className='w-full relative h-[600px] lg:h-[800px] rounded-2xl overflow-hidden'>
      <div className='absolute top-6 left-6 lg:top-12 lg:left-12 z-10 space-y-11 max-w-sm'>
        <Badge className='bg-orange !text-bright-gray'>
          New
        </Badge>
        <h3 className='text-2xl sm:text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-[400] !text-bright-gray leading-none '>
          Fago web Dashboard
        </h3>
        <p className='text-base !text-bright-gray opacity-80 max-w-3/5'>
          Intelligent algorithms match you with ideal properties based on preferences.
        </p>
        <Button variant='light'>
          Open
        </Button>
      </div>
      <Image
        src='/images/dashboard-product.png'
        alt='Intro'
        fill
        className='object-cover object-center lg:object-top'
        priority
        quality={100}
        sizes='100vw'
      />
    </section>
  );
};
