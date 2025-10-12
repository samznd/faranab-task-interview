'use client';
import { ViewAllLink } from '@/components/shared/view-all-link';
import clsx from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';
interface IPagination {
  totalSlides: number;
  slidesPerView?: number;
  currentIndex: number;
  onChangePage: (page: number) => void;
  noViewAll?: boolean;
  disableColor?: {
    bg?: string;
  };
  activeColor?: {
    border: string;
    bg: string;
    text: string;
  };
  vertical?: boolean;
}
export const SwiperPagination = ({
  totalSlides,
  slidesPerView = 1,
  currentIndex,
  noViewAll = false,
  onChangePage,
  disableColor = {
    bg: 'bg-primary/20 dark:bg-dark-primary',
  },
  activeColor = {
    border: 'border-primary dark:border-white',
    bg: 'bg-primary dark:bg-white',
    text: 'text-primary dark:!text-white',
  },
  vertical = false,
}: IPagination) => {
  return (
    <div className='flex justify-center items-center gap-3'>
      <div className={clsx('flex items-center gap-4', vertical && 'flex-col justify-center')}>
        {Array.from({ length: Math.ceil(totalSlides / slidesPerView) }).map(
          (_, idx) => (
            <div key={idx}>
              {idx === currentIndex ? (
                <div className={clsx('flex items-center gap-3', vertical && 'flex-col justify-center gap-4')}>
                  {currentIndex > 0  && (
                    <div className={clsx(
                      'flex-1 bg-light-gray',
                      vertical ? 'w-2 h-px border-b border-primary/20' : 'w-px h-2 mr-3'
                    )} />
                  )}
                  <div className={clsx('relative w-5 h-5 rounded-full border flex items-center justify-center', activeColor.border)}>
                    <motion.div
                      key={currentIndex}
                      className={clsx('w-2 h-2 rounded-full', activeColor.bg)}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                  {!vertical && <AnimatePresence mode='wait'>
                    <motion.span
                      key={currentIndex}
                      className={clsx('w-6 text-sm font-medium', activeColor.text)}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.3 }}
                    >
                      {String(currentIndex + 1).padStart(2, '0')}
                    </motion.span>
                  </AnimatePresence>}
                  {totalSlides - 1 !== currentIndex && (
                    <div className={clsx(
                      'flex-1 bg-light-gray',
                      vertical ? 'w-2 h-px border-b border-primary/20' : 'w-px h-2 mr-3'
                    )} />
                  )}
                </div>
              ) : (
                <div key={idx} className={clsx('w-2 h-2 rounded-full cursor-pointer', disableColor.bg)} onClick={() => onChangePage(idx)} />
              )}
            </div>
          )
        )}
      </div>

      {!noViewAll && <ViewAllLink href='/' />}
    </div>
  );
};
