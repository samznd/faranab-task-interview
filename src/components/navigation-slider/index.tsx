import { cn } from '@/shared/lib/utils';
import { ArrowRight } from '../icons';

export const NavigationSlider = ({
  handlePrev,
  handleNext,
  disabledPrev,
  disabledNext,
  prevClassName,
  nextClassName,
}: {
  handlePrev?: () => void;
  handleNext?: () => void;
  disabledPrev?: boolean;
  disabledNext?: boolean;
  prevClassName?: string;
  nextClassName?: string;
}) => {
  return (
    <div className='flex items-center gap-3'>
      <button
        className={cn(
          '!w-10 !h-10 rounded-xl border-light-gray border flex items-center justify-center disabled:opacity-50 disabled:cursor-default',
          disabledPrev ? 'opacity-50 cursor-default' : '',
          prevClassName,
        )}
        onClick={handlePrev}
      >
        <ArrowRight className='!w-4 !h-4 rotate-180' />
      </button>
      <button
        className={cn(
          '!w-10 !h-10 rounded-xl border-light-gray border flex items-center justify-center disabled:opacity-50 disabled:cursor-default',
          disabledNext ? 'opacity-50 cursor-default' : '',
          nextClassName,
        )}
        onClick={handleNext}
      >
        <ArrowRight className='!w-4 !h-4' />
      </button>
    </div>
  );
};
