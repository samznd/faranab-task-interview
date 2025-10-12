'use client';
import { useState, useEffect, ReactNode } from 'react';
import ReactDOM from 'react-dom';
import clsx from 'clsx';
// import { Cross } from '@/components/icons';
import { Button } from '@/components/shared/ui/button';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  showCloseButton?: boolean;
  className?: string;
}

const maxWidthClasses = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  '2xl': 'max-w-2xl',
};

export const Modal = ({
  isOpen,
  onClose,
  title,
  description,
  children,
  footer,
  maxWidth = 'lg',
  showCloseButton = true,
  className,
}: ModalProps) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Disable scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    // Cleanup function to restore scroll when component unmounts
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !mounted) return null;

  return ReactDOM.createPortal(
    <div
      className={clsx(
        'fixed inset-0 bg-black/60 flex justify-center items-center z-[9999] transition-all duration-300 ease-in-out',
        {
          'opacity-100': isOpen,
          'opacity-0': !isOpen,
        }
      )}
      onClick={onClose}
    >
      <div
        className={clsx(
          'relative bg-white dark:bg-dark-primary rounded-2xl w-11/12 max-h-[90vh] overflow-hidden shadow-2xl transform transition-all duration-300 ease-in-out',
          maxWidthClasses[maxWidth],
          {
            'scale-100 translate-y-0 animate-fadeIn': isOpen,
            'scale-95 translate-y-4': !isOpen,
          },
          className
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className='flex ltr:flex-row-reverse items-center justify-between p-4 border-b border-light-gray dark:border-dark-gray'>
          <h2 className='text-base font-medium  flex-1 text-center dark:!text-white'>
            {title}
          </h2>
          {showCloseButton && (
            <Button
              variant='transparent'
              onClick={onClose}
              className='!p-0 rounded-full ml-4'
              noIcon
            >
              {/* <Cross className='w-5 h-5 dark:[&>path]:fill-white' /> */}
            </Button>
          )}
        </div>

        {/* Content */}
        <div className='p-6 overflow-y-auto max-h-[60vh]'>
          {description && (
            <p className='text-gray-title text-sm leading-relaxed mb-6 dark:!text-white'>
              {description}
            </p>
          )}
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div className='flex items-center justify-between gap-4 p-6 border-t border-light-gray dark:border-dark-gray'>
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
};
