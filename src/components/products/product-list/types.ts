import { Product as ProductType } from '@/types/product';

export type SortOption =
  | 'price-asc'
  | 'price-desc'
  | 'name-asc'
  | 'name-desc'
  | 'newest'
  | 'oldest';

export interface ProductListFilters {
  searchQuery: string;
  selectedCategories: string[];
  sortBy: SortOption;
}

export interface UseProductListReturn {
  allProducts: ProductType[];
  categories: string[];
  filteredProducts: ProductType[];
  filters: ProductListFilters;
  setSearchQuery: (query: string) => void;
  setSelectedCategories: (categories: string[]) => void;
  toggleCategory: (category: string) => void;
  setSortBy: (sort: SortOption) => void;
  clearFilters: () => void;
}

