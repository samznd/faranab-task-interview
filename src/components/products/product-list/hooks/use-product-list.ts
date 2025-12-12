import { useMemo, useEffect, useCallback } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { useProductStore } from '@/store/product-store';
import { useProductsQuery } from '@/hooks/use-products';
import { Product as ProductType } from '@/types/product';
import { UseProductListReturn, SortOption } from '../types';

const DEFAULT_SORT: SortOption = 'newest';
const DEFAULT_CATEGORIES: string[] = [];
const DEFAULT_SEARCH = '';

const VALID_SORT_OPTIONS: SortOption[] = [
  'price-asc',
  'price-desc',
  'name-asc',
  'name-desc',
  'newest',
  'oldest',
];

// Validate and sanitize URL params
const validateSortOption = (sort: string | null): SortOption => {
  if (sort && VALID_SORT_OPTIONS.includes(sort as SortOption)) {
    return sort as SortOption;
  }
  return DEFAULT_SORT;
};

export const useProductList = (): UseProductListReturn => {
  const { localProducts, deletedProductIds } = useProductStore();
  const { data: apiProducts = [] } = useProductsQuery();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Read from URL params with validation
  const searchQuery = searchParams.get('search') || DEFAULT_SEARCH;
  const categoryParam = searchParams.get('categories');
  const selectedCategories = categoryParam
    ? categoryParam.split(',').filter(Boolean)
    : DEFAULT_CATEGORIES;
  const sortBy = validateSortOption(searchParams.get('sort'));

  // Update URL params
  const updateSearchParams = useCallback(
    (updates: {
      search?: string;
      categories?: string[];
      sort?: SortOption;
    }) => {
      const params = new URLSearchParams(searchParams.toString());

      // Update search
      if (updates.search !== undefined) {
        if (updates.search.trim()) {
          params.set('search', updates.search.trim());
        } else {
          params.delete('search');
        }
      }

      // Update categories
      if (updates.categories !== undefined) {
        if (updates.categories.length > 0) {
          params.set('categories', updates.categories.join(','));
        } else {
          params.delete('categories');
        }
      }

      // Update sort
      if (updates.sort !== undefined) {
        if (updates.sort !== DEFAULT_SORT) {
          params.set('sort', updates.sort);
        } else {
          params.delete('sort');
        }
      }

      // Update URL without page reload
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [searchParams, router, pathname]
  );

  // Setters that update URL
  const setSearchQuery = useCallback(
    (query: string) => {
      updateSearchParams({ search: query });
    },
    [updateSearchParams]
  );

  const setSelectedCategories = useCallback(
    (categories: string[]) => {
      updateSearchParams({ categories });
    },
    [updateSearchParams]
  );

  const toggleCategory = useCallback(
    (category: string) => {
      const newCategories = selectedCategories.includes(category)
        ? selectedCategories.filter((c) => c !== category)
        : [...selectedCategories, category];
      setSelectedCategories(newCategories);
    },
    [selectedCategories, setSelectedCategories]
  );

  const setSortBy = useCallback(
    (sort: SortOption) => {
      updateSearchParams({ sort });
    },
    [updateSearchParams]
  );

  const clearFilters = useCallback(() => {
    updateSearchParams({
      search: DEFAULT_SEARCH,
      categories: DEFAULT_CATEGORIES,
      sort: DEFAULT_SORT,
    });
  }, [updateSearchParams]);

  // Combine API products with local products (local products take precedence)
  const allProducts = useMemo(() => {
    const localProductIds = new Set(
      localProducts.map((p) => String(p.id))
    );
    
    // Filter out:
    // 1. API products that have been edited locally (same ID)
    // 2. Products that have been deleted
    const uniqueApiProducts = apiProducts.filter(
      (ap) => {
        const apId = String(ap.id);
        return !localProductIds.has(apId) && !deletedProductIds.includes(apId);
      }
    );
    
    // Filter out deleted local products
    const activeLocalProducts = localProducts.filter(
      (lp) => !deletedProductIds.includes(String(lp.id))
    );
    
    // Local products first (they take precedence), then unique API products
    return [...activeLocalProducts, ...uniqueApiProducts];
  }, [apiProducts, localProducts, deletedProductIds]);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(allProducts.map((p) => p.category)));
    return cats.sort();
  }, [allProducts]);

  const filteredProducts = useMemo(() => {
    let filtered: ProductType[] = allProducts;

    // Filter by categories (multiple selection)
    if (selectedCategories.length > 0) {
      filtered = filtered.filter((p) => selectedCategories.includes(p.category));
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      );
    }

    // Sort products
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'name-asc':
          return a.title.localeCompare(b.title);
        case 'name-desc':
          return b.title.localeCompare(a.title);
        case 'newest':
          // For local products, ID is Date.now(), for API products use numeric ID
          const aId = typeof a.id === 'number' ? a.id : Number(a.id) || 0;
          const bId = typeof b.id === 'number' ? b.id : Number(b.id) || 0;
          return bId - aId; // Higher ID = newer
        case 'oldest':
          const aIdOld = typeof a.id === 'number' ? a.id : Number(a.id) || 0;
          const bIdOld = typeof b.id === 'number' ? b.id : Number(b.id) || 0;
          return aIdOld - bIdOld; // Lower ID = older
        default:
          return 0;
      }
    });

    return sorted;
  }, [allProducts, searchQuery, selectedCategories, sortBy]);

  return {
    allProducts,
    categories,
    filteredProducts,
    filters: {
      searchQuery,
      selectedCategories,
      sortBy,
    },
    setSearchQuery,
    setSelectedCategories,
    toggleCategory,
    setSortBy,
    clearFilters,
  };
};

