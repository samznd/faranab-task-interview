import { useProductStore } from '@/store/product-store';
import { useProductsQuery } from './use-products';

export const useProduct = (id: number | string | undefined) => {
  const { getProductById } = useProductStore();
  const { data: apiProducts = [] } = useProductsQuery();
  
  if (!id) return undefined;
  
  return getProductById(id, apiProducts);
};

