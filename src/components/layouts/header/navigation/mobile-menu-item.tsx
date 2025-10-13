'use client';
import { useState } from 'react';
import Link from 'next/link';
import clsx from 'clsx';
import { INavigationMenuItem } from '@/shared/constants/navigation-menu';

interface IMobileMenuItemProps {
  item: INavigationMenuItem;
  t: (key: string) => string;
  onClose: () => void;
}

export const MobileMenuItem = ({ item, t, onClose }: IMobileMenuItemProps) => {
  const [isSubOpen, setIsSubOpen] = useState(false);

  if (!item.sub || item.sub.length === 0) {
    return (
      <Link
        href={item.link}
        className='block px-4 py-3 text-base font-medium hover:bg-light-gray dark:hover:bg-dark-gray hover:text-primary dark:hover:text-white transition-colors duration-150'
        onClick={onClose}
      >
        {t(item.title)}
      </Link>
    );
  }

  return (
    <div className='border-b border-light-gray dark:border-dark-gray'>
      <button
        className={clsx(
          'w-full flex items-center justify-between px-4 py-3 text-base font-medium',
          'text-gray-700 dark:text-gray-300',
          'hover:bg-light-gray dark:hover:bg-dark-gray',
          'hover:text-primary dark:hover:text-white',
          'transition-colors duration-150'
        )}
        onClick={() => setIsSubOpen(!isSubOpen)}
      >
        <span>{t(item.title)}</span>
        <div
          className={clsx(
            'w-0 h-0 border-l-[5px] border-r-[5px] border-t-[5px] border-l-transparent border-r-transparent border-t-primary dark:border-t-white',
            { 'rotate-180': isSubOpen }
          )}
        />
      </button>

      <div
        className={clsx(
          'overflow-hidden transition-all duration-300 ease-in-out',
          {
            'max-h-96 opacity-100': isSubOpen,
            'max-h-0 opacity-0': !isSubOpen,
          }
        )}
      >
        <div className='bg-gray-50 dark:bg-gray-800'>
          {item.sub.map((subItem: INavigationMenuItem) => (
            <Link
              key={subItem.id}
              href={subItem.link}
              className={clsx(
                'block px-8 py-2 text-sm text-gray-600 dark:text-gray-400',
                'hover:bg-light-gray dark:hover:bg-dark-gray',
                'hover:text-primary dark:hover:text-white',
                'transition-colors duration-150'
              )}
              onClick={onClose}
            >
              {t(subItem.title)}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
