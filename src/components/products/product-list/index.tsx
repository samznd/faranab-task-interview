'use client';

import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useProductsQuery } from '@/hooks/use-products';
import { useProductList } from './hooks/use-product-list';
import ProductCard from '../product-card';
import { LoadingState } from './components/loading-state';
import { ErrorState } from './components/error-state';
import { EmptyState } from './components/empty-state';
import { SearchBar } from './components/search-bar';
import { FilterSidebar } from './components/filter-sidebar';
import { Button } from '@/components/shared/button';

export default function ProductList() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { isLoading, error, refetch } = useProductsQuery();
  const queryClient = useQueryClient();
  const {
    filteredProducts,
    categories,
    filters,
    setSearchQuery,
    toggleCategory,
    setSortBy,
    clearFilters,
  } = useProductList();

  const handleRetry = () => {
    queryClient.invalidateQueries({ queryKey: ['products'] });
    refetch();
  };

  // Only show loading if query is enabled and loading
  if (isLoading) {
    return <LoadingState />;
  }

  // Only show error if query is enabled and has error
  if (error) {
    return <ErrorState error={error} onRetry={handleRetry} />;
  }

  const hasActiveFilters =
    !!filters.searchQuery ||
    filters.selectedCategories.length > 0 ||
    filters.sortBy !== 'newest';

  return (
    <div className="w-full">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Main Content Area */}
        <div className="flex-1 min-w-0">
          {/* Mobile: Search and Filter Button */}
          <div className="mb-6 space-y-4 lg:hidden">
            <SearchBar
              value={filters.searchQuery}
              onChange={setSearchQuery}
            />
            <Button
              variant="outline"
              size="md"
              onClick={() => setIsSidebarOpen(true)}
              fullWidth
              leftIcon={
                <svg
                  className="w-5 h-5"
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
              }
              className="font-medium"
            >
              Filters
              {hasActiveFilters && (
                <span className="ml-2 px-2.5 py-1 text-xs font-semibold bg-secondary text-white rounded-full min-w-[1.5rem] inline-flex items-center justify-center">
                  {[
                    filters.searchQuery && '1',
                    filters.selectedCategories.length > 0 && '1',
                    filters.sortBy !== 'newest' && '1',
                  ]
                    .filter(Boolean)
                    .length}
                </span>
              )}
            </Button>
          </div>

          {/* Desktop: Search Bar */}
          <div className="mb-6 hidden lg:block">
            <SearchBar
              value={filters.searchQuery}
              onChange={setSearchQuery}
            />
          </div>

          {/* Products Grid */}
          {filteredProducts.length === 0 ? (
            <EmptyState
              hasFilters={
                !!filters.searchQuery || filters.selectedCategories.length > 0
              }
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>

        {/* Filter Sidebar */}
        <FilterSidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          selectedCategories={filters.selectedCategories}
          sortBy={filters.sortBy}
          categories={categories}
          hasActiveFilters={hasActiveFilters}
          onToggleCategory={toggleCategory}
          onSortChange={setSortBy}
          onClearFilters={clearFilters}
        />
      </div>
    </div>
  );
}

