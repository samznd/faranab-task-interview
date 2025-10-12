'use client';

import { useState, useRef, useEffect, ReactNode } from 'react';
import { useLocale } from 'next-intl';
import Image from 'next/image';
import { SwiperPagination } from '../swiper/pagination';

interface ImageSliderProps {
  images: string[];
  alt?: string;
  className?: string;
  showPagination?: boolean;
  autoPlay?: boolean;
  autoPlayInterval?: number;
  children?: ReactNode;
}

export const ImageSlider = ({
  images,
  alt = 'Slider image',
  className = '',
  showPagination = true,
  autoPlay = false,
  autoPlayInterval = 5000,
  children,
}: ImageSliderProps) => {
  const locale = useLocale();
  const isRTL = locale === 'fa';
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [currentX, setCurrentX] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [imageErrors, setImageErrors] = useState<Set<number>>(new Set());
  const [imageLoading, setImageLoading] = useState<Set<number>>(new Set());
  const sliderRef = useRef<HTMLDivElement>(null);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-play functionality
  useEffect(() => {
    if (autoPlay && images.length > 1) {
      autoPlayRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
      }, autoPlayInterval);
    }

    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [autoPlay, autoPlayInterval, images.length]);

  // Touch and mouse event handlers
  const handleStart = (clientX: number) => {
    setIsDragging(true);
    setStartX(clientX);
    setCurrentX(clientX);
    setDragOffset(0);

    // Pause auto-play when user starts interacting
    if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current);
    }
  };

  const handleMove = (clientX: number) => {
    if (!isDragging) return;

    const deltaX = clientX - startX;
    setCurrentX(clientX);
    setDragOffset(deltaX);
  };

  const handleEnd = () => {
    if (!isDragging) return;

    setIsDragging(false);
    const deltaX = currentX - startX;
    const threshold = 50; // Minimum drag distance to trigger slide change

    if (Math.abs(deltaX) > threshold) {
      if (isRTL) {
        // RTL mode: swipe right goes to next slide, swipe left goes to previous slide
        if (deltaX > 0 && currentIndex < images.length - 1) {
          // Swipe right - go to next slide
          setCurrentIndex(currentIndex + 1);
        } else if (deltaX < 0 && currentIndex > 0) {
          // Swipe left - go to previous slide
          setCurrentIndex(currentIndex - 1);
        }
      } else {
        // LTR mode: swipe right goes to previous slide, swipe left goes to next slide
        if (deltaX > 0 && currentIndex > 0) {
          // Swipe right - go to previous slide
          setCurrentIndex(currentIndex - 1);
        } else if (deltaX < 0 && currentIndex < images.length - 1) {
          // Swipe left - go to next slide
          setCurrentIndex(currentIndex + 1);
        }
      }
    }

    setDragOffset(0);

    // Resume auto-play after interaction
    if (autoPlay && images.length > 1) {
      autoPlayRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
      }, autoPlayInterval);
    }
  };

  // Mouse events
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    handleStart(e.clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    handleEnd();
  };

  const handleMouseLeave = () => {
    if (isDragging) {
      handleEnd();
    }
  };

  // Touch events
  const handleTouchStart = (e: React.TouchEvent) => {
    handleStart(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const handleTouchEnd = () => {
    handleEnd();
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isRTL) {
        // RTL mode: left arrow goes to next slide, right arrow goes to previous slide
        if (e.key === 'ArrowLeft' && currentIndex < images.length - 1) {
          setCurrentIndex(currentIndex + 1);
        } else if (e.key === 'ArrowRight' && currentIndex > 0) {
          setCurrentIndex(currentIndex - 1);
        }
      } else {
        // LTR mode: left arrow goes to previous slide, right arrow goes to next slide
        if (e.key === 'ArrowLeft' && currentIndex > 0) {
          setCurrentIndex(currentIndex - 1);
        } else if (e.key === 'ArrowRight' && currentIndex < images.length - 1) {
          setCurrentIndex(currentIndex + 1);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, images.length, isRTL]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  // const nextSlide = () => {
  //   setCurrentIndex((prev) => (prev + 1) % images.length);
  // };

  // const prevSlide = () => {
  //   setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  // };

  return (
    <div className={`relative w-full h-full overflow-hidden ${className}`}>
      {/* Main slider container */}
      <div
        ref={sliderRef}
        className='relative w-full h-full min-h-[200px]'
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{ 
          userSelect: 'none',
          aspectRatio: '16/9', // Default aspect ratio if no height is provided
        }}
      >
        {/* Images container */}
        <div
          className='flex transition-transform duration-300 ease-out h-full'
          style={{
            transform: isRTL 
              ? `translateX(${currentIndex * 100}%) translateX(${-dragOffset}px)`
              : `translateX(-${currentIndex * 100}%) translateX(${dragOffset}px)`,
          }}
        >
          {images.map((image, index) => (
            <div key={index} className='w-full flex-shrink-0 relative h-full'>
              {imageErrors.has(index) ? (
                <div className='w-full h-full bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center'>
                  <span className='text-gray-500 dark:text-gray-400 text-sm'>
                    Failed to load image
                  </span>
                </div>
              ) : (
                <>
                  <Image
                    src={image}
                    alt={`${alt} ${index + 1}`}
                    fill
                    className='object-cover rounded-lg'
                    draggable={false}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    priority={index === 0}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    style={{
                      objectFit: 'cover',
                      objectPosition: 'center',
                    }}
                    onLoad={() => {
                      setImageLoading(prev => {
                        const newSet = new Set(prev);
                        newSet.delete(index);
                        return newSet;
                      });
                    }}
                    onError={() => {
                      setImageErrors(prev => new Set(prev).add(index));
                      setImageLoading(prev => {
                        const newSet = new Set(prev);
                        newSet.delete(index);
                        return newSet;
                      });
                    }}
                    onLoadStart={() => {
                      setImageLoading(prev => new Set(prev).add(index));
                    }}
                  />
                  {imageLoading.has(index) && (
                    <div className='absolute inset-0 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center'>
                      <div className='animate-spin rounded-full h-8 w-8 border-b-2 border-primary'></div>
                    </div>
                  )}
                </>
              )}
              {children && <div className='absolute inset-0 z-10 flex flex-col items-center justify-center'>{children}</div>}
            </div>
          ))}
        </div>

        {/* Navigation arrows - Desktop only */}
        {/* <div className='hidden lg:block'>
          {currentIndex > 0 && (
            <button
              onClick={prevSlide}
              className='absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-colors duration-200 z-10'
              aria-label='Previous image'
            >
              <svg
                width='20'
                height='20'
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
                strokeLinecap='round'
                strokeLinejoin='round'
              >
                <polyline points='15,18 9,12 15,6'></polyline>
              </svg>
            </button>
          )}

          {currentIndex < images.length - 1 && (
            <button
              onClick={nextSlide}
              className='absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-colors duration-200 z-10'
              aria-label='Next image'
            >
              <svg
                width='20'
                height='20'
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
                strokeLinecap='round'
                strokeLinejoin='round'
              >
                <polyline points='9,18 15,12 9,6'></polyline>
              </svg>
            </button>
          )}
        </div> */}
      </div>

      {showPagination && images.length > 1 && (
        <div className={`absolute bottom-10 flex items-center gap-2 z-10 ${isRTL ? 'right-10' : 'left-10'}`}>
          <SwiperPagination
            totalSlides={images.length}
            slidesPerView={1}
            currentIndex={currentIndex}
            onChangePage={(page) => goToSlide(page)}
            noViewAll={true}
            disableColor={{
              bg: 'bg-white/50',
            }}
            activeColor={{
              border: 'border-white',
              bg: 'bg-white',
              text: 'text-white',
            }}
          />
        </div>
      )}
    </div>
  );
};
