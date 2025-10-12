'use client';

import {
  useState,
  useRef,
  useEffect,
  useMemo,
  ReactNode,
  KeyboardEvent,
} from 'react';
import { createPortal } from 'react-dom';
import clsx from 'clsx';
import Image from 'next/image';

interface Option {
  label: string;
  value: number | string | boolean | null;
  disabled?: boolean;
  icon?: string; // For flag icons or other icons
}

interface CustomSelectProps {
  options: Option[];
  value: string | number | boolean | null;
  error?: string;
  disabled?: boolean;
  placeholder?: string;
  className?: string;
  label?: string;
  onChange: (value: string | number | boolean | null) => void;
  renderOption?: (opt: Option, selected: boolean) => ReactNode;
  showIcon?: boolean; // Whether to show icon in the selected value
}

export const CustomSelect = ({
  options,
  value,
  error,
  disabled,
  onChange,
  placeholder,
  className,
  label,
  renderOption,
  showIcon = false,
}: CustomSelectProps) => {
    
  const [open, setOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const buttonRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const selected = options.find((opt) => opt.value === value);
  const position = useMemo(() => {
    if (open && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      return {
        top: rect.bottom + window.scrollY,
        left: rect.left + window.scrollX,
        width: rect.width,
      };
    }
    return { top: 'unset', left: 'unset', width: 'auto' };
  }, [open]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        !buttonRef.current?.contains(e.target as Node) &&
        !listRef.current?.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!open) {
      if (e.key === 'ArrowDown' || e.key === 'Enter') {
        setOpen(true);
        setFocusedIndex(0);
        e.preventDefault();
      }
      return;
    }

    if (e.key === 'Escape') {
      setOpen(false);
    }

    if (e.key === 'ArrowDown') {
      setFocusedIndex((prev) =>
        prev === null ? 0 : Math.min(prev + 1, options.length - 1)
      );
    }

    if (e.key === 'ArrowUp') {
      setFocusedIndex((prev) =>
        prev === null ? options.length - 1 : Math.max(prev - 1, 0)
      );
    }

    if (e.key === 'Enter' && focusedIndex !== null) {
      const opt = options[focusedIndex];
      if (!opt.disabled) {
        onChange(opt.value);
        setOpen(false);
      }
    }
  };

  return (
    <>
      <div className={clsx('flex flex-col', className)}>
        {label && (
          <label className="text-sm text-gray-title mb-1 block">
            {label}
          </label>
        )}
        
        <div
          ref={buttonRef}
          role="button"
          tabIndex={0}
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={() => !disabled && setOpen((prev) => !prev)}
          onKeyDown={handleKeyDown}
          className={clsx(
            'relative cursor-pointer bg-transparent flex items-center justify-between min-w-[200px] h-full',
            {
              'opacity-50 pointer-events-none': disabled,
              'border-red-500': error,
            }
          )}
        >
          <div className=" flex items-center gap-2">
            {showIcon && selected?.icon && (
              <div className="w-6 h-6 rounded-full overflow-hidden flex-shrink-0">
                <Image
                  src={selected.icon}
                  alt="icon"
                  width={24}
                  height={24}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            
            <span className=" dark:text-white text-sm whitespace-nowrap">
              {selected
                ? renderOption
                  ? renderOption(selected, true)
                  : selected.label
                : <span className="text-white/50">{placeholder || ''}</span>}
            </span>
          </div>

          <div className="pointer-events-none flex-shrink-0 ml-2">
          <div className='w-0 h-0 border-l-[5px] border-r-[5px] border-t-[5px] border-l-transparent border-r-transparent border-t-gray-title' />
          </div>
        </div>
      </div>

      {open &&
        createPortal(
          <ul
            ref={listRef}
            role="listbox"
            className="absolute z-50 mt-1 max-h-60 overflow-auto bg-white border border-ghost-white rounded-lg shadow-lg"
            style={{
              top: position.top,
              left: position.left,
              width: position.width,
            }}
          >
            {options.map((opt, index) => {
              const isSelected = value === opt.value;

              return (
                <li
                  key={opt.label}
                  role="option"
                  aria-selected={isSelected}
                  className={clsx(
                    'cursor-pointer px-4 py-3 transition hover:bg-ghost-white',
                    isSelected && 'bg-ghost-white',
                    opt.disabled && 'opacity-50 pointer-events-none'
                  )}
                  onClick={() => {
                    if (!opt.disabled) {
                      onChange(opt.value);
                      setOpen(false);
                    }
                  }}
                  onMouseEnter={() => setFocusedIndex(index)}
                >
                  <div className="flex items-center gap-2">
                    {showIcon && opt.icon && (
                      <div className="w-5 h-5 rounded-full overflow-hidden flex-shrink-0">
                        <Image
                          src={opt.icon}
                          alt="icon"
                          width={20}
                          height={20}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <span className="text-sm dark:text-white !text-primary">
                      {renderOption ? renderOption(opt, isSelected) : opt.label}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>,
          document.body
        )}
    </>
  );
};
