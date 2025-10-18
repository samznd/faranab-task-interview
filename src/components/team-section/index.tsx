'use client';

import { useRef } from 'react';
import { Swiper, SwiperRef, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { NavigationSlider } from '../navigation-slider';
import { teamsData } from '@/constants/teams';
import { TeamCard } from './card';
import { Button } from '../shared/ui/button';

export function TeamSection() {
  const swiperRef = useRef<SwiperRef>(null);

  const handlePrev = () => {
    if (swiperRef.current) {
      swiperRef.current.swiper.slidePrev();
    }
  };

  const handleNext = () => {
    if (swiperRef.current) {
      swiperRef.current.swiper.slideNext();
    }
  };
  return (
    <section className='py-20 w-full'>
      <div className='max-w-7xl mx-auto px-5'>
        {/* Header */}
        <div className='mb-12'>
          <span className='text-xs font-medium !text-dark-gray tracking-wider uppercase'>
            BEST PEOPLE
          </span>
          <h2 className='text-4xl lg:text-6xl font-bold leading-tight mt-4'>
            Our Team
          </h2>
          <div className='flex justify-between items-center gap-3 mt-8'>
            <p className='text-lg !text-dark-gray mt-6 max-w-3xl'>
              Our team is a group of experts who are dedicated to providing the
              best possible service to our clients.
            </p>
            <NavigationSlider
              handlePrev={handlePrev}
              handleNext={handleNext}
              prevClassName='swiper-team-button-prev'
              nextClassName='swiper-team-button-next'
            />
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      {/* Slider Section */}
      <div className='relative grid grid-cols-1 lg:grid-cols-12 gap-4'>
        <div className='lg:col-span-3'>
          <p className='text-sm !text-dark-gray mt-6 max-w-sm'>
            This refreshed content emphasizes speed, reliability, and global
            access for buyers — perfect for showcasing your platform’s strengths
            in fast property acquisition.
          </p>

          <Button className='mt-6'>Join Us</Button>
        </div>
        <div className='lg:col-span-9'>
          <Swiper
            ref={swiperRef}
            modules={[Navigation]}
            navigation={{
              prevEl: '.swiper-team-button-prev',
              nextEl: '.swiper-team-button-next',
            }}
            slidesPerView={3}
            spaceBetween={0}
            breakpoints={{
              320: {
                slidesPerView: 1,
                spaceBetween: 16,
                centeredSlides: true,
              },
              640: {
                slidesPerView: 1,
                spaceBetween: 10,
                centeredSlides: false,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 10,
                centeredSlides: false,
              },
            }}
            className='w-full'
          >
            {teamsData.map((team) => (
              <SwiperSlide key={team?.id}>
                <TeamCard team={team} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
