'use client';
import { ReactNode, useMemo } from 'react';
import clsx from 'clsx';
import { getBreadcrumbName } from '@/shared/lib/breadcrumb-config';

import { usePathname } from 'next/navigation';
import Link from 'next/link';

interface IBreadcrumb {
  otherContent?: ReactNode;
}

export const Breadcrumb = ({ otherContent }: IBreadcrumb) => {
  const pathname = usePathname();

  const pathnames = useMemo(() => {
    const pathParts = pathname.split('/').filter(Boolean);
    
    // Handle locale prefix - assume first part is locale if it's not empty
    const hasLocale = pathParts.length > 0 && pathParts[0].length === 2; // Assuming 2-letter locale codes
    const locale = hasLocale ? pathParts[0] : null;
    const routeParts = hasLocale ? pathParts.slice(1) : pathParts;
    
    // Build pathnames with proper structure
    const newPathnames = [];
    
    // Add root path
    if (locale) {
      newPathnames.push(locale); // /en
    } else {
      newPathnames.push('/');
    }
    
    // Add route parts
    routeParts.forEach(part => {
      newPathnames.push(part);
    });
    
    return newPathnames;
  }, [pathname]);

  return (
    <div className='flex items-center justify-between px-4 py-3 bg-white md:mx-5 md:!mr-0 md:!mt-3 rounded-lg'>
      <ol className='flex items-center gap-2 list-none'>
        {pathnames.map((_, index) => {
          const to = '/' + pathnames.slice(0, index + 1).join('/');

          const label = getBreadcrumbName(to);
          const isLast = index === pathnames.length - 1;

          return (
            <li
              key={to}
              className={clsx(
                'font-bold flex items-center gap-2',
                {
                  'text-base text-dark-gray': index === 0 && !isLast,
                  'text-lg': index > 0,
                }
              )}
            >
              <div className='flex items-center gap-2'>
                {!isLast ? (
                  <Link href={to}>{label}</Link>
                ) : (
                  <span>{label}</span>
                )}
              </div>
              {!isLast && '/'}
            </li>
          );
        })}
      </ol>
      {otherContent}
    </div>
  );
};
