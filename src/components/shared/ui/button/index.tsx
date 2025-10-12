'use client';
import { ReactNode } from 'react';
import clsx from 'clsx';

import { ArrowRight } from '@/components/icons';

type IButton = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: VariantButton;
  isLoading?: boolean;
  icon?: ReactNode;
  noIcon?: boolean;
  classNameIcon?: string;
};
const baseStyles =
  'py-2 px-6 h-[56px] rounded-2xl text-base font-medium transition focus:outline-none flex items-center gap-2 justify-center cursor-pointer disabled:opacity-50 disabled:cursor-default disabled:bg-gray-title';
const variants = {
  primary: 'bg-primary dark:bg-white dark:text-primary hover:bg-primary/90 dark:hover:bg-white/80 text-white',
  secondary: 'border bg-white border-primary ',
  dark: 'text-white bg-charleston-green',
  outline: 'border border-primary !text-primary dark:border-dark-gray',
  google: 'border border-light-gray dark:border-dark-gray flex-row-reverse',
  transparent: ' bg-transparent',
  success: 'bg-green text-white',
  warning: 'bg-sandstorm  *:stroke-primary',
  blue: 'bg-blue text-white',
  danger: 'bg-danger text-white',
  sandstorm: 'bg-sandstorm text-primary',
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
      className={clsx(baseStyles, variants[variant] as string, className)}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        'Loading...'
      ) : children ? (
        <span className='whitespace-nowrap font-medium'>{children}</span>
      ) : (
        ''
      )}
      {!noIcon && (
        <>
          {icon ? (
            icon
          ) : (
            <ArrowRight
              className={clsx(
                variant === 'outline' && '[&>path]:fill-primary',
                variant === 'sandstorm' && '[&>path]:fill-primary',
                variant === 'success' ? '[&>path]:fill-white': 'dark:[&>path]:fill-primary',
                'rtl:rotate-180',
                classNameIcon
              )}
            />
          )}
        </>
      )}
    </button>
  );
};
