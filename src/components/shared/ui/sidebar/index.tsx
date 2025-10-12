'use client';

import React, { useEffect, ReactNode } from 'react';
// import { Cross } from '@/components/icons';
import clsx from 'clsx';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
  overlayClassName?: string;
  headerClassName?: string;
  contentClassName?: string;
  footer?: ReactNode;
  footerClassName?: string;
  position?: 'left' | 'right';
  disableScroll?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onClose,
  title,
  icon,
  children,
  className = '',
  overlayClassName = '',
  headerClassName = '',
  contentClassName = '',
  footer,
  footerClassName = '',
  position = 'right',
  disableScroll = true,
}) => {
  // Control body scroll when sidebar is open
  useEffect(() => {
    if (disableScroll) {
      if (isOpen) {
        // Disable scroll and fix position
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = 'unset';
      }

      // Cleanup function to restore scroll when component unmounts
      return () => {
        document.body.style.overflow = 'unset';
      };
    }
  }, [isOpen, disableScroll]);

  const positionClasses = {
    left: 'left-0',
    right: 'right-0',
  };

  const transformClasses = {
    left: isOpen ? 'translate-x-0' : '-translate-x-full',
    right: isOpen ? 'translate-x-0' : 'translate-x-full',
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className={clsx(
            'fixed inset-0 bg-primary/20 bg-opacity-50 z-50',
            overlayClassName
          )}
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={clsx(
          'fixed top-0 lg:w-96 w-full h-full bg-white dark:bg-dark-primary shadow-lg transform transition-transform duration-300 ease-in-out z-50 overflow-y-auto',
          positionClasses[position],
          transformClasses[position],
          className
        )}
      >
        {/* Header */}
        {(title || icon) && (
          <div
            className={clsx(
              'flex items-center justify-between p-4 border-b border-light-gray dark:border-dark-gray',
              headerClassName
            )}
          >
            <div className="flex items-center gap-2">
              {icon && <div className="text-primary">{icon}</div>}
              {title && (
                <h2 className="text-lg font-semibold text-primary dark:text-white">
                  {title}
                </h2>
              )}
            </div>
              {/* <Cross className="w-4 h-4" onClick={onClose} /> */}
          </div>
        )}

        {/* Content */}
        <div
          className={clsx(
            'flex-1 overflow-y-auto',
            contentClassName
          )}
        >
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div
            className={clsx(
              'border-t border-light-gray dark:border-dark-gray',
              footerClassName
            )}
          >
            {footer}
          </div>
        )}
      </div>
    </>
  );
};
