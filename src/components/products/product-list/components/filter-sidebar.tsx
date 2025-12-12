'use client';

import { useEffect } from 'react';
import { CategoryFilter } from './category-filter';
import { SortDropdown } from './sort-dropdown';
import { Button } from '@/components/shared/button';
import { SortOption } from '../types';

interface FilterSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCategories: string[];
  sortBy: SortOption;
  categories: string[];
  hasActiveFilters: boolean;
  onToggleCategory: (category: string) => void;
  onSortChange: (sort: SortOption) => void;
  onClearFilters: () => void;
}

export const FilterSidebar = ({
  isOpen,
  onClose,
  selectedCategories,
  sortBy,
  categories,
  hasActiveFilters,
  onToggleCategory,
  onSortChange,
  onClearFilters,
}: FilterSidebarProps) => {
  // Prevent body scroll when sidebar is open on mobile
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const CloseIcon = () => (
    <svg
      className="w-5 h-5"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M6 18L18 6M6 6l12 12"
      />
    </svg>
  );

  return (
    <>
      {/* Backdrop for mobile - with smooth fade animation */}
      <div
        className={`
          fixed inset-0 bg-black z-40 lg:hidden
          transition-opacity duration-300 ease-in-out
          ${isOpen ? 'opacity-50 pointer-events-auto' : 'opacity-0 pointer-events-none'}
        `}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 right-0 h-full w-full max-w-sm bg-white shadow-2xl z-50
          transform transition-transform duration-300 ease-out
          lg:relative lg:transform-none lg:shadow-lg lg:z-auto
          lg:max-w-xs lg:h-auto lg:rounded-lg lg:border lg:border-gray-200
          ${isOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="flex flex-col h-full lg:h-auto">
          {/* Header with improved styling */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white lg:rounded-t-lg">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-secondary/10 rounded-lg">
                <svg
                  className="w-5 h-5 text-secondary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                  />
                </svg>
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Filters</h2>
                {hasActiveFilters && (
                  <p className="text-xs text-gray-500 mt-0.5">
                    {[
                      selectedCategories.length > 0 && `${selectedCategories.length} categor${selectedCategories.length === 1 ? 'y' : 'ies'}`,
                      sortBy !== 'newest' && 'Sort',
                    ]
                      .filter(Boolean)
                      .join(', ')} active
                  </p>
                )}
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="lg:hidden"
              aria-label="Close filters"
            >
              <CloseIcon />
            </Button>
          </div>

          {/* Content with better spacing and visual hierarchy */}
          <div className="flex-1 overflow-y-auto px-6 py-6 lg:py-6 space-y-6">
            {/* Category Filter Section */}
            <CategoryFilter
              categories={categories}
              selectedCategories={selectedCategories}
              onToggleCategory={onToggleCategory}
              defaultOpen={true}
            />

            {/* Sort Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">
                  Sort By
                </h3>
                {sortBy !== 'newest' && (
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-secondary/10 text-secondary">
                    Active
                  </span>
                )}
              </div>
              <div className="pt-1">
                <SortDropdown sortBy={sortBy} onSortChange={onSortChange} />
              </div>
            </div>

            {/* Clear Filters - Sticky at bottom on mobile */}
            {hasActiveFilters && (
              <div className="pt-4 border-t border-gray-200 lg:border-t-0 lg:pt-0">
                <Button
                  variant="outline"
                  size="md"
                  onClick={onClearFilters}
                  fullWidth
                  leftIcon={
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  }
                  className="font-medium"
                >
                  Clear All Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
};

