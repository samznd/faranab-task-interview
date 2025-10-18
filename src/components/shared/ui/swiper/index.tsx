'use client';

import { ComponentType, useRef, useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
// import { Navigation } from 'swiper/modules';
import { SwiperOptions, Swiper as SwiperType } from 'swiper/types';
import { Pagination } from '@/components/shared/ui/pagination';

import 'swiper/css';
import 'swiper/css/navigation';

interface CustomSwiperProps extends SwiperOptions {
  slides: unknown[];
  renderSlide?: ComponentType<unknown>;
  slideClassName?: string;
}

export default function SwiperWrapper({
  slides,
  renderSlide: RenderSlide,
  slideClassName,
  slidesPerView = 1,
  pagination = false,
  ...rest
}: CustomSwiperProps) {
  const swiperRef = useRef<SwiperType | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentSlidesPerView, setCurrentSlidesPerView] = useState<number>(
    typeof slidesPerView === 'number' ? slidesPerView : 1
  );

  // Handle window resize to update slides per view
  useEffect(() => {
    const handleResize = () => {
      if (swiperRef.current) {
        const slidesPerViewValue = swiperRef.current.slidesPerViewDynamic();
        setCurrentSlidesPerView(
          typeof slidesPerViewValue === 'number' ? slidesPerViewValue : 1
        );
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className='w-full flex flex-col gap-6 items-center'>
      <Swiper
        {...rest}
        // modules={[Navigation]}
        navigation={false}
        slidesPerView={slidesPerView}
        spaceBetween={15}
        pagination={false}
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
            spaceBetween: 24,
            centeredSlides: false,
          },
          1280: {
            slidesPerView: 3,
            spaceBetween: 20,
            centeredSlides: false,
          },
        }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          // Get initial slides per view
          const slidesPerViewValue = swiper.slidesPerViewDynamic();
          setCurrentSlidesPerView(
            typeof slidesPerViewValue === 'number' ? slidesPerViewValue : 1
          );
        }}
        onSlideChange={(swiper) => {
          const newSlidesPerView = swiper.slidesPerViewDynamic();
          const slidesPerViewValue =
            typeof newSlidesPerView === 'number' ? newSlidesPerView : 1;
          setCurrentSlidesPerView(slidesPerViewValue);
          // Calculate page index based on current slide and slides per view
          const pageIndex = Math.ceil(swiper.activeIndex / slidesPerViewValue);
          setCurrentIndex(pageIndex);
        }}
        onBreakpoint={(swiper) => {
          const slidesPerViewValue = swiper.slidesPerViewDynamic();
          setCurrentSlidesPerView(
            typeof slidesPerViewValue === 'number' ? slidesPerViewValue : 1
          );
        }}
        className='w-full'
      >
        {slides.map((slide, idx) => (
          <SwiperSlide key={idx}>
            <div className={slideClassName}>
              {RenderSlide ? (
                <RenderSlide {...(slide as Record<string, unknown>)} />
              ) : (
                (slide as React.ReactNode)
              )}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      {pagination && (
        <Pagination
          totalSlides={slides.length}
          slidesPerView={currentSlidesPerView}
          currentIndex={currentIndex}
          onChangePage={(page) => {
            if (swiperRef.current) {
              // Calculate the slide index based on current slides per view
              const slideIndex = page * currentSlidesPerView;
              swiperRef.current.slideTo(slideIndex);
            }
          }}
        />
      )}
    </div>
  );
}
