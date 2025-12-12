'use client';

import Link from 'next/link';
import React from 'react';

interface PageLayoutProps {
  children: React.ReactNode;
  header?: {
    title?: string;
    backLink?: {
      href: string;
      label?: string;
    };
    actions?: React.ReactNode;
  };
  maxWidth?: '4xl' | '7xl';
  cardWrapper?: boolean;
  className?: string;
}

const maxWidthClasses = {
  '4xl': 'max-w-4xl',
  '7xl': 'max-w-7xl',
};

export const PageLayout: React.FC<PageLayoutProps> = ({
  children,
  header,
  maxWidth = '7xl',
  cardWrapper = false,
  className = '',
}) => {
  const maxWidthClass = maxWidthClasses[maxWidth];

  return (
    <div className={`min-h-screen bg-gray-50 ${className}`}>
      {/* Header */}
      {header && (
        <header className="bg-white shadow-sm sticky top-0 z-10">
          <div className={`${maxWidthClass} mx-auto px-4 sm:px-6 lg:px-8 py-4`}>
            {header.backLink && (
              <Link
                href={header.backLink.href}
                className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-4"
              >
                <svg
                  className="w-5 h-5 ml-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                {header.backLink.label || 'Back'}
              </Link>
            )}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              {header.title && (
                <h1 className="text-2xl sm:text-3xl font-bold text-primary">
                  {header.title}
                </h1>
              )}
              {header.actions && <div>{header.actions}</div>}
            </div>
          </div>
        </header>
      )}

      {/* Main Content */}
      <main className={`${maxWidthClass} mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8`}>
        {cardWrapper ? (
          <div className="bg-white rounded-lg shadow-md p-6 sm:p-8">
            {children}
          </div>
        ) : (
          children
        )}
      </main>
    </div>
  );
};

