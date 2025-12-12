'use client';

import { useState, useRef, useEffect, ReactNode } from 'react';

export interface AccordionProps {
  /**
   * Title of the accordion
   */
  title: string;
  /**
   * Content to display when expanded
   */
  children: ReactNode;
  /**
   * Whether the accordion is open by default
   * @default false
   */
  defaultOpen?: boolean;
  /**
   * Whether the accordion is controlled (external state)
   */
  isOpen?: boolean;
  /**
   * Callback when accordion state changes
   */
  onToggle?: (isOpen: boolean) => void;
  /**
   * Optional badge to show next to title
   */
  badge?: ReactNode;
  /**
   * Additional className for the accordion container
   */
  className?: string;
}

/**
 * Pure Tailwind CSS Accordion component for collapsible content sections
 * Built from scratch without any external UI libraries
 * 
 * @example
 * ```tsx
 * <Accordion title="Categories" defaultOpen>
 *   <CategoryFilter />
 * </Accordion>
 * ```
 */
export const Accordion = ({
  title,
  children,
  defaultOpen = false,
  isOpen: controlledIsOpen,
  onToggle,
  badge,
  className = '',
}: AccordionProps) => {
  const [internalIsOpen, setInternalIsOpen] = useState(defaultOpen);
  const contentRef = useRef<HTMLDivElement>(null);
  const [contentHeight, setContentHeight] = useState<number | string>(
    defaultOpen ? 'auto' : 0
  );
  
  // Use controlled state if provided, otherwise use internal state
  const isControlled = controlledIsOpen !== undefined;
  const isOpen = isControlled ? controlledIsOpen : internalIsOpen;

  // Update height when content changes or accordion toggles
  useEffect(() => {
    if (contentRef.current) {
      if (isOpen) {
        const height = contentRef.current.scrollHeight;
        setContentHeight(height);
      } else {
        setContentHeight(0);
      }
    }
  }, [isOpen, children]);

  const handleToggle = () => {
    const newState = !isOpen;
    if (!isControlled) {
      setInternalIsOpen(newState);
    }
    onToggle?.(newState);
  };

  // Generate unique ID for accessibility
  const accordionId = `accordion-${title.toLowerCase().replace(/\s+/g, '-')}-${Math.random().toString(36).substr(2, 9)}`;
  const contentId = `${accordionId}-content`;
  const headerId = `${accordionId}-header`;

  return (
    <div className={`border border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm ${className}`}>
      {/* Header */}
      <button
        type="button"
        onClick={handleToggle}
        className="w-full flex items-center justify-between gap-3 p-4 h-auto hover:bg-gray-50/50 transition-colors focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-inset rounded-none"
        aria-expanded={isOpen}
        aria-controls={contentId}
        id={headerId}
      >
        <div className="flex items-center gap-2.5 flex-1 min-w-0">
          <span className="font-semibold text-gray-900 text-sm leading-5 truncate">{title}</span>
          {badge && <span className="flex-shrink-0">{badge}</span>}
        </div>
        <svg
          className={`w-5 h-5 text-gray-500 transition-transform duration-300 ease-in-out flex-shrink-0 ${
            isOpen ? 'rotate-180' : 'rotate-0'
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {/* Content with smooth height transition */}
      <div
        id={contentId}
        ref={contentRef}
        className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{
          height: typeof contentHeight === 'number' ? `${contentHeight}px` : contentHeight,
          opacity: isOpen ? 1 : 0,
        }}
        aria-hidden={!isOpen}
        role="region"
        aria-labelledby={headerId}
      >
        <div className="p-4 pt-2 border-t border-gray-100">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Accordion;

