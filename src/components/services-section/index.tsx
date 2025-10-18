'use client';

import { useRef, useState } from 'react';
import { Swiper, SwiperRef, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { servicesData } from '@/constants/services';
import { NavigationSlider } from '../navigation-slider';
import { ServiceCard } from './card';

import 'swiper/css';
import 'swiper/css/navigation';

export function ServicesSection() {
  const swiperRef = useRef<SwiperRef>(null);
  const [activeService, setActiveService] = useState('design');

  const handleServiceChange = (serviceId: string) => {
    setActiveService(serviceId);
    // Find the index of the service and slide to it
    const serviceIndex = servicesData.findIndex(
      (service) => service.id === serviceId
    );
    if (swiperRef.current && serviceIndex !== -1) {
      swiperRef.current.swiper.slideTo(serviceIndex);
    }
  };

  const handlePrev = () => {
    const currentIndex = servicesData.findIndex(
      (service) => service.id === activeService
    );
    if (currentIndex > 0) {
      const newIndex = currentIndex - 1;
      setActiveService(servicesData[newIndex].id);

      // Slide to the new index
      if (swiperRef.current) {
        swiperRef.current.swiper.slideTo(newIndex);
      }
    }
  };

  const handleNext = () => {
    const currentIndex = servicesData.findIndex(
      (service) => service.id === activeService
    );
    if (currentIndex < servicesData.length - 1) {
      const newIndex = currentIndex + 1;
      setActiveService(servicesData[newIndex].id);

      // Slide to the new index
      if (swiperRef.current) {
        swiperRef.current.swiper.slideTo(newIndex);
      }
    }
  };

  const handleSlideChange = (swiper: { activeIndex: number }) => {
    const activeIndex = swiper.activeIndex;
    if (servicesData[activeIndex]) {
      setActiveService(servicesData[activeIndex].id);
    }
  };

  return (
    <section className='py-20 w-full'>
      <div className='max-w-7xl mx-auto px-5'>
        {/* Header */}
        <div className='mb-12'>
          <span className='text-xs font-medium !text-dark-gray tracking-wider uppercase'>
            FAGO
          </span>
          <h2 className='text-4xl lg:text-6xl font-bold leading-tight mt-4'>
            Services
          </h2>
          <div className='flex justify-between items-center gap-3 mt-8'>
            <p className='text-lg text-dark-gray mt-6 max-w-3xl'>
              This refreshed content emphasizes speed, reliability, and global
              access for buyers — perfect for showcasing your platform&apos;s
              strengths in fast property acquisition.
            </p>
            <NavigationSlider
              handlePrev={handlePrev}
              handleNext={handleNext}
              disabledPrev={activeService === servicesData[0].id}
              disabledNext={activeService === servicesData[servicesData.length - 1].id}
            />
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      {/* Slider Section */}
      <div className='relative'>
        <Swiper
          ref={swiperRef}
          modules={[Navigation]}
          navigation={false}
          slidesPerView={3}
          spaceBetween={0}
          onSlideChange={handleSlideChange}
          breakpoints={{
            320: {
              slidesPerView: 1,
              spaceBetween: 16,
              centeredSlides: true,
            },
            640: {
              slidesPerView: 1,
              spaceBetween: 20,
              centeredSlides: true,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 46,
              centeredSlides: false,
            },
          }}
          className='w-full'
        >
           {servicesData.map((service) => (
             <SwiperSlide key={service.id}>
               <ServiceCard
                 service={service}
                 isActive={activeService === service.id}
                 onClick={() => handleServiceChange(service.id)}
               />
             </SwiperSlide>
           ))}
        </Swiper>
      </div>
    </section>
  );
}
