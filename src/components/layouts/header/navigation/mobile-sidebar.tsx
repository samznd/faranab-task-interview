'use client';
import { useTranslations } from 'next-intl';
import clsx from 'clsx';
import { navigationMenuItems } from '@/shared/constants/navigation-menu';
import { MobileMenuItem } from './mobile-menu-item';
import { MobileSidebarHeader } from './mobile-sidebar-header';
import { MobileSidebarFooter } from './mobile-sidebar-footer';

interface IMobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileSidebar = ({ isOpen, onClose }: IMobileSidebarProps) => {
  const t = useTranslations('Header.Navigation');

  return (
    <>
      {/* Backdrop */}
      <div
        className={clsx(
          'fixed inset-0 bg-primary/20 bg-opacity-50 z-40 transition-opacity duration-300 ease-in-out',
          {
            'opacity-100': isOpen,
            'opacity-0 pointer-events-none': !isOpen,
          }
        )}
        onClick={onClose}
      />
      
      {/* Sidebar */}
      <div
        className={clsx(
          'fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-white dark:bg-primary z-50 transform transition-transform duration-300 ease-in-out shadow-2xl',
          {
            'translate-x-0': isOpen,
            'translate-x-full': !isOpen,
          }
        )}
      >
        {/* Header */}
        <MobileSidebarHeader onClose={onClose} />
        
        {/* Navigation Items */}
        <nav className='flex flex-col'>
          {navigationMenuItems.map((item) => (
            <MobileMenuItem
              key={item.id}
              item={item}
              t={t}
              onClose={onClose}
            />
          ))}
        </nav>
        
        {/* Footer */}
        <MobileSidebarFooter />
      </div>
    </>
  );
};
