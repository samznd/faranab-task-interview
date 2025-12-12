'use client';

import { SortOption } from '../types';

interface SortDropdownProps {
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
}

const sortOptions: { value: SortOption; label: string; icon?: string }[] = [
  { value: 'price-asc', label: 'Price: Low to High', icon: '↑' },
  { value: 'price-desc', label: 'Price: High to Low', icon: '↓' },
  { value: 'name-asc', label: 'Name: A to Z', icon: 'A→Z' },
  { value: 'name-desc', label: 'Name: Z to A', icon: 'Z→A' },
  { value: 'newest', label: 'Newest First', icon: '🆕' },
  { value: 'oldest', label: 'Oldest First', icon: '📅' },
];

export const SortDropdown = ({
  sortBy,
  onSortChange,
}: SortDropdownProps) => {
  const selectedOption = sortOptions.find((opt) => opt.value === sortBy);

  return (
    <div className="w-full">
      <label htmlFor="sort-select" className="sr-only">
        Sort by
      </label>
      <div className="relative">
      <select
        id="sort-select"
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value as SortOption)}
          className="w-full px-4 py-3 pr-10 border-2 border-gray-200 rounded-lg 
                     focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary 
                     bg-white text-gray-900 font-medium
                     hover:border-gray-300 transition-colors duration-200
                     appearance-none cursor-pointer"
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
          <svg
            className="w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>
      {selectedOption && (
        <p className="mt-2 text-xs text-gray-500">
          Currently sorted by: <span className="font-medium text-gray-700">{selectedOption.label}</span>
        </p>
      )}
    </div>
  );
};

