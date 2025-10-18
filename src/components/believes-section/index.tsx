'use client';

import { useState } from 'react';
import SplitText from '@/components/shared/ui/text-split';
import { cn } from '@/shared/lib/utils';
import { ImageSlider } from '../shared/ui/image-slider';
import Image from 'next/image';

interface BeliefContent {
  id: string;
  title: string;
  description: string;
  gallery: string[];
  primary_image: string;
}

const beliefsData: BeliefContent[] = [
  {
    id: 'mission',
    title: 'Mission',
    description:
      'At Fago, we are committed to revolutionizing the automotive tuning industry through innovative solutions and exceptional craftsmanship. Our mission drives us to deliver cutting-edge products that enhance performance while maintaining the highest standards of quality and reliability.',
    gallery: ['/images/dashboard-laptop.png', '/images/dashboard-product.png'],
    primary_image: '/images/Believes.png',
  },
  {
    id: 'vision',
    title: 'Vision',
    description:
      'At Fago, we envision a world where automotive innovation meets uncompromising quality. Driven by passion and precision, we strive to redefine the global tuning experience—delivering premium products that inspire confidence and performance.',
    gallery: ['/images/dashboard-laptop.png', '/images/dashboard-product.png'],
    primary_image: '/images/Believes.png',
  },
  {
    id: 'goals',
    title: 'Goals',
    description:
      'Our goal is to establish Fago as the premier destination for automotive enthusiasts seeking superior tuning solutions. We aim to expand our global presence while maintaining our commitment to innovation, quality, and customer satisfaction.',
    gallery: ['/images/dashboard-laptop.png', '/images/dashboard-product.png'],
    primary_image: '/images/Believes.png',
  },
  {
    id: 'values',
    title: 'Values',
    description:
      'Integrity, innovation, and excellence form the foundation of everything we do at Fago. We believe in transparent communication, continuous improvement, and building lasting relationships with our customers and partners.',
    gallery: ['/images/dashboard-laptop.png', '/images/dashboard-product.png'],
    primary_image: '/images/Believes.png',
  },
];

export function BelievesSection() {
  const [activeBelief, setActiveBelief] = useState('mission');

  const currentContent = beliefsData.find(
    (belief) => belief.id === activeBelief
  );

  const handleBeliefChange = (beliefId: string) => {
    // if (beliefId === activeBelief) return
    setActiveBelief(beliefId);
  };
  console.log(currentContent);
  return (
    <section className='py-20 w-full'>
      <div className='max-w-7xl mx-auto'>
        <span className='text-xs font-medium !text-dark-gray tracking-wider uppercase'>
          FAGO
        </span>
        <h2 className='text-4xl lg:text-6xl font-bold  leading-tight mt-4'>
          Believes
        </h2>
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mt-12'>
          <div className='lg:col-span-4'>
            <div className='space-y-8'>
              <nav className='relative'>
                <div className='absolute left-0 top-0 bottom-0 w-px rounded-full bg-dark-gray' />
                <ul className='space-y-6'>
                  {beliefsData.map((belief) => (
                    <li
                      key={belief.id}
                      className={cn(
                        'pl-6 relative transition-all',
                        activeBelief === belief.id
                          ? 'border-l border-primary'
                          : 'border-l border-dark-gray'
                      )}
                    >
                      <button
                        onClick={() => handleBeliefChange(belief.id)}
                        className={cn(
                          'text-left transition-all duration-300 cursor-pointer',
                          activeBelief === belief.id
                            ? 'text-lg'
                            : 'text-dark-gray hover:text-primary  text-sm'
                        )}
                      >
                        {belief.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className='lg:col-span-8'>
            <div className='text-2xl lg:text-5xl font-medium leading-relaxed'>
              <SplitText
                key={currentContent?.id}
                text={currentContent?.description || ''}
                splitType='words'
                delay={50}
                duration={0.6}
                from={{ opacity: 0, y: 20 }}
                to={{ opacity: 1, y: 0 }}
                tag='p'
                textAlign='left'
              />
            </div>
          </div>
        </div>
      </div>
      <div className='grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-4 mt-16'>
        <div className='lg:col-span-4'>
          <ImageSlider images={currentContent?.gallery || []} />
        </div>
        <div className='lg:col-span-8'>
          <Image
            src={currentContent?.primary_image || ''}
            alt='slider'
            width={1000}
            height={1000}
            className='w-full h-full object-cover'
          />
        </div>
      </div>
    </section>
  );
}
