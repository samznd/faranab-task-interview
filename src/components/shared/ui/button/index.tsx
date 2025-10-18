'use client';
import { ReactNode } from 'react';
import { cn } from '@/shared/lib/utils';
import { ArrowRight } from '@/components/icons';

type IButton = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: VariantButton;
  isLoading?: boolean;
  icon?: ReactNode;
  noIcon?: boolean;
  classNameIcon?: string;
};
const baseStyles =
  'py-3 pl-4 pr-2.5 h-12 rounded-[10px] text-base font-medium transition focus:outline-none flex items-center gap-6 justify-center cursor-pointer disabled:opacity-50 disabled:cursor-default disabled:bg-gray-title';
const variants = {
  primary: 'bg-primary hover:bg-primary/90 !text-white',
  secondary: 'bg-secondary hover:bg-secondary/90 !text-white',
  light: 'border bg-white border-primary ',
};
export type VariantButton = keyof typeof variants;

export const Button = ({
  children,
  variant = 'primary',
  isLoading = false,
  className,
  classNameIcon,
  icon,
  noIcon,
  disabled,
  ...props
}: IButton) => {
  return (
    <button
      className={cn(baseStyles, variants[variant] as string, className)}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        'Loading...'
      ) : children ? (
        <span className='whitespace-nowrap font-medium '>{children}</span>
      ) : (
        ''
      )}
      {!noIcon && (
        <>
          {icon ? (
            icon
          ) : (
            <ArrowRight
              className={cn(
                'rtl:rotate-180 w-4 h-4',
                (variant === 'primary' || variant === 'secondary') && '[&>path]:stroke-white',
                classNameIcon
              )}
            />
          )}
        </>
      )}
    </button>
  );
};
