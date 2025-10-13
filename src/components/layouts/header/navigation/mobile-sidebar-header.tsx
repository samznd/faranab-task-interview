import clsx from 'clsx';
// import { Cross } from '@/components/icons';

interface IMobileSidebarHeaderProps {
  onClose: () => void;
}

export const MobileSidebarHeader = ({ onClose }: IMobileSidebarHeaderProps) => {
  return (
    <div
      className={clsx(
        'flex items-center justify-between p-4',
        'border-b border-light-gray dark:border-dark-gray'
      )}
    >
      <button
        onClick={onClose}
        className={clsx(
          'p-2 rounded-lg',
          'hover:bg-light-gray dark:hover:bg-dark-gray',
          'transition-colors duration-150'
        )}
      >
        {/* <Cross className='w-5 h-5 dark:[&>path]:fill-white' /> */}
      </button>
    </div>
  );
};
