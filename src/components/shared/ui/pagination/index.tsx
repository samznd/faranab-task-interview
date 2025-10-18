'use client';
import { cn } from '@/shared/lib/utils';
interface IPagination {
  totalSlides: number;
  slidesPerView?: number;
  currentIndex: number;
  onChangePage: (page: number) => void;
}
export const Pagination = ({
  totalSlides,
  slidesPerView = 1,
  currentIndex,
  onChangePage,
}: IPagination) => {
  return (
    <div className='flex justify-center items-center gap-3'>
      <div className='flex items-center gap-4'>
        {Array.from({ length: Math.ceil(totalSlides / slidesPerView) }).map(
          (_, idx) => (
            <div
              key={idx}
              className={cn(
                'w-2 h-2 rounded-xs cursor-pointer p-2 aspect-square',
                idx === currentIndex ? 'bg-white' : 'bg-light-gray'
              )}
              onClick={() => onChangePage(idx)}
            />
          )
        )}
      </div>
    </div>
  );
};
