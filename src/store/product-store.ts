import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Product } from '@/types/product';

interface LocalProductState {
  localProducts: Product[]; 
  deletedProductIds: string[]; 
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: number | string, product: Partial<Product>) => void;
  deleteProduct: (id: number | string) => void;
  getProductById: (
    id: number | string,
    apiProducts?: Product[]
  ) => Product | undefined;
  isProductDeleted: (id: number | string) => boolean;
}

export const useProductStore = create<LocalProductState>()(
  persist(
    (set, get) => ({
      localProducts: [],
      deletedProductIds: [],

      addProduct: (product) => {
        const newProduct: Product = {
          ...product,
          id: Date.now(), // Simple ID generation for new products
        };
        set((state) => ({
          localProducts: [newProduct, ...state.localProducts],
        }));
      },

      updateProduct: (id, updatedProduct) => {
        set((state) => {
          const normalizeId = (productId: number | string) => String(productId);
          const searchId = normalizeId(id);
          
          // Check if product exists in localProducts
          const existingProductIndex = state.localProducts.findIndex(
            (p) => normalizeId(p.id) === searchId
          );
          
          if (existingProductIndex !== -1) {
            // Update existing local product
            return {
              localProducts: state.localProducts.map((p) =>
                normalizeId(p.id) === searchId ? { ...p, ...updatedProduct } : p
              ),
            };
          } else {
            // Product doesn't exist in localProducts (it's an API product)
            // Add it to localProducts with the updated data
            const newProduct: Product = {
              id,
              ...updatedProduct,
            } as Product;
            return {
              localProducts: [newProduct, ...state.localProducts],
            };
          }
        });
      },

      deleteProduct: (id) => {
        const normalizeId = (productId: number | string) => String(productId);
        const searchId = normalizeId(id);
        
        set((state) => {
          // Remove from localProducts if it exists
          const updatedLocalProducts = state.localProducts.filter(
            (p) => normalizeId(p.id) !== searchId
          );
          
          // Add to deletedProductIds array to filter out from API products too
          const updatedDeletedIds = state.deletedProductIds.includes(searchId)
            ? state.deletedProductIds
            : [...state.deletedProductIds, searchId];
          
          return {
            localProducts: updatedLocalProducts,
            deletedProductIds: updatedDeletedIds,
          };
        });
      },

      getProductById: (id: number | string, apiProducts = []) => {
        // Normalize ID for comparison (handle both number and string)
        const normalizeId = (productId: number | string) => String(productId);
        const searchId = normalizeId(id);
        
        // Check if product is deleted
        if (get().deletedProductIds.includes(searchId)) {
          return undefined;
        }
        
        // First check local products (they take priority)
        const localProduct = get().localProducts.find(
          (p) => normalizeId(p.id) === searchId
        );
        if (localProduct) return localProduct;
        
        // Then check API products
        return apiProducts.find((p) => normalizeId(p.id) === searchId);
      },

      isProductDeleted: (id: number | string) => {
        const normalizeId = (productId: number | string) => String(productId);
        const searchId = normalizeId(id);
        return get().deletedProductIds.includes(searchId);
      },
    }),
    {
      name: 'product-store', // unique name for localStorage key
      storage: createJSONStorage(() => localStorage), // use localStorage
      // Only persist these fields
      partialize: (state) => ({
        localProducts: state.localProducts,
        deletedProductIds: state.deletedProductIds,
      }),
    }
  )
);

