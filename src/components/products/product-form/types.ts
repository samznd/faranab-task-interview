import { ProductFormData } from '@/types/product';

export interface ProductFormProps {
  productId?: number | string;
  initialData?: Partial<ProductFormData>;
}

export interface FormErrors {
  title?: string;
  price?: string;
  category?: string;
  description?: string;
  image?: string;
}

