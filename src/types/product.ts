export interface Product {
  id: number | string;
  title: string;
  price: number;
  description: string;
  image: string;
  category: string;
}

export interface ProductFormData {
  title: string;
  price: number;
  description: string;
  image: string;
  category: string;
}

