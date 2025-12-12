import { useApiQuery } from './use-api-query';
import { useProductStore } from '@/store/product-store';
import { Product } from '@/types/product';

/**
 * Hook for fetching products using the reusable API query hook
 * Only fetches from API when localProducts is empty
 */
export const useProductsQuery = (filters?: {
  category?: string;
  limit?: number;
  sort?: 'asc' | 'desc';
}) => {
  const { localProducts } = useProductStore();
  
  return useApiQuery<Product[]>({
    url: 'https://fakestoreapi.com/products',
    queryKey: 'products',
    filters: filters
      ? {
          ...(filters.category && { category: filters.category }),
          ...(filters.limit && { limit: filters.limit }),
          ...(filters.sort && { sort: filters.sort }),
        }
      : undefined,
    transform: (data: unknown) => {
      const products = data as Product[];
      // Store 10-20 products as required
      return products.slice(0, Math.min(20, products.length));
    },
    queryOptions: {
      staleTime: 60 * 1000, // 1 minute
      refetchOnWindowFocus: false,
      enabled: localProducts.length === 0, // Only fetch if no local products exist
    },
  });
};

