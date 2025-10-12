'use client'
import { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import clsx from 'clsx';

interface PopoverProps {
  trigger: React.ReactNode;
  children: React.ReactNode;
  onClose?: () => void;
  className?: string;
  childrenClassName?: string;
  variant?: 'select' | 'default';
}

export const Popover = ({ trigger, children, onClose, className, childrenClassName, variant = 'default' }: PopoverProps) => {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<{ top: number; left: number } | null>(
    null
  );
  const triggerRef = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  // Variant-specific styles
  const getChildrenStyles = () => {
    if (variant === 'select') {
      return 'rounded-md border border-light-gray dark:border-dark-gray bg-white dark:bg-primary shadow-md min-w-[100px]';
    }
    return 'rounded-lg p-2 min-w-[100px] shadow-auth-form-box';
  };

  // Open/close handling
  const togglePopover = useCallback(() => {
    if (!open && triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      setCoords({
        top: rect.bottom + window.scrollY,
        left: rect.left + window.scrollX,
      });
    }
    setOpen(!open);
  }, [open]);

  // Close when clicking outside
  useEffect(() => {
    if (!open) return;
    const handleClick = (e: MouseEvent) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(e.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
        if (onClose) onClose();
      }
    };
    const handleEsc = (e: KeyboardEvent) =>
      e.key === 'Escape' && setOpen(false);

    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open, onClose]);

  return (
    <>
      <div
        ref={triggerRef}
        onClick={togglePopover}
        className={clsx('inline-block cursor-pointer', className)}
      >
        {trigger}
      </div>

      {open &&
        coords &&
        createPortal(
          <div
            ref={popoverRef}
            className={clsx(
              'absolute z-[9999]',
              getChildrenStyles(),
              childrenClassName
            )}
            style={{ top: coords.top, left: coords.left }}
            role='dialog'
            aria-modal='true'
          >
            {children}
          </div>,
          document.body
        )}
    </>
  );
};
