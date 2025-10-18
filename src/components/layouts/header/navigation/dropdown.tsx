'use client';
import { useRef, useEffect } from 'react';
import { INavigationMenuItem } from '@/shared/constants/navigation-menu';
import { cn } from '@/shared/lib/utils';
import { Link, usePathname } from '@/i18n/navigation';

interface IDropdownProps {
  id: string;
  item: INavigationMenuItem;
  t: (key: string) => string;
  isActive: boolean;
  onToggle: (itemId: number) => void;
  onEnter: (itemId: number) => void;
  onLeave: () => void;
}

export const Dropdown = ({
  id,
  item,
  t,
  isActive,
  onToggle,
  onEnter,
  onLeave,
}: IDropdownProps) => {
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        onLeave();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onLeave]);

  if (!item.sub || item.sub.length === 0) {
    return (
      <Link
        href={item.link}
        id={id}
        className={cn(
          'relative text-sm font-medium hover:bg-secondary transition-colors duration-300 hover:text-white px-4 py-2 rounded-[10px] cursor-pointer',
          pathname === item.link ? 'bg-secondary text-white' : 'bg-anti-flash'
        )}
      >
        {t(item.title)}
      </Link>
    );
  }

  return (
    <div className='relative' ref={dropdownRef}>
      <button
        id={id}
        className='relative flex items-center gap-2 text-base font-medium bg-anti-flash hover:bg-secondary px-4 py-3'
        onClick={() => onToggle(item.id)}
        onMouseEnter={() => onEnter(item.id)}
      >
        {t(item.title)}
        <div
          className={`w-0 h-0 border-l-[5px] border-r-[5px] border-t-[5px] border-l-transparent border-r-transparent border-t-primary ${
            isActive ? 'rotate-180' : ''
          }`}
        />
      </button>

      <div
        className={`absolute top-full left-0 mt-2 w-48 bg-white dark:bg-primary border border-light-gray dark:border-dark-gray rounded-lg shadow-lg z-50 transition-all duration-200 ease-in-out ${
          isActive
            ? 'opacity-100 visible translate-y-0'
            : 'opacity-0 invisible -translate-y-2'
        }`}
        onMouseEnter={() => onEnter(item.id)}
        onMouseLeave={onLeave}
      >
        <div className='py-2'>
          {item.sub.map((subItem: INavigationMenuItem) => (
            <Link
              key={subItem.id}
              href={subItem.link}
              className='block px-4 py-2 text-sm dark:text-white hover:bg-light-gray dark:hover:bg-dark-primary dark:hover:text-white transition-colors duration-150'
              onClick={onLeave}
            >
              {t(subItem.title)}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
