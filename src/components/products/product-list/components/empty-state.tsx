interface EmptyStateProps {
  hasFilters: boolean;
}

export const EmptyState = ({ hasFilters }: EmptyStateProps) => {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="text-center">
        <svg
          className="mx-auto h-16 w-16 text-gray-400 mb-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
          />
        </svg>
        <p className="text-gray-600 text-lg font-medium mb-2">
          No products found
        </p>
        <p className="text-gray-500 text-sm">
          {hasFilters
            ? 'Please adjust your search filters'
            : 'No products have been added yet'}
        </p>
      </div>
    </div>
  );
};

