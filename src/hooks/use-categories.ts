import { useMemo } from 'react';
import { useProductStore } from '@/store/product-store';
import { useProductsQuery } from './use-products';

export const useCategories = (): string[] => {
  const { localProducts, deletedProductIds } = useProductStore();
  const { data: apiProducts = [] } = useProductsQuery();

  const categories = useMemo(() => {
    // Combine API products with local products
    const localProductIds = new Set(
      localProducts.map((p) => String(p.id))
    );
    
    const uniqueApiProducts = apiProducts.filter(
      (ap) => {
        const apId = String(ap.id);
        return !localProductIds.has(apId) && !deletedProductIds.includes(apId);
      }
    );
    
    const activeLocalProducts = localProducts.filter(
      (lp) => !deletedProductIds.includes(String(lp.id))
    );
    
    const allProducts = [...activeLocalProducts, ...uniqueApiProducts];
    
    // Extract unique categories
    const cats = Array.from(new Set(allProducts.map((p) => p.category)));
    return cats.sort();
  }, [apiProducts, localProducts, deletedProductIds]);

  return categories;
};

