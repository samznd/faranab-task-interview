import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useProductStore } from '@/store/product-store';
import { useProduct } from '@/hooks/use-product';
import { ProductFormData } from '@/types/product';
import { FormErrors, ProductFormProps } from '../types';
import { validateProductForm } from '../validation';
import toast from 'react-hot-toast';

export const useProductForm = ({
  productId,
  initialData,
}: ProductFormProps) => {
  const router = useRouter();
  const { addProduct, updateProduct } = useProductStore();
  const product = useProduct(productId);

  const [formData, setFormData] = useState<ProductFormData>({
    title: '',
    price: 0,
    category: '',
    description: '',
    image: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Initialize form data
  useEffect(() => {
    if (productId && product && !initialData) {
      setFormData({
        title: product.title,
        price: product.price,
        category: product.category,
        description: product.description,
        image: product.image,
      });
    } else if (initialData) {
      setFormData((prev) => ({ ...prev, ...initialData }));
    }
  }, [productId, product, initialData]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'price' ? parseFloat(value) || 0 : value,
    }));

    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validateProductForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      toast.error('Please fix form errors');
      return;
    }

    setIsSubmitting(true);

    try {
      if (productId) {
        updateProduct(productId, formData);
        toast.success('Product updated successfully');
      } else {
        addProduct(formData);
        toast.success('Product added successfully');
      }

      // No need to invalidate - localProducts will update automatically
      // Query won't fetch from API anymore since localProducts.length > 0

      setTimeout(() => {
        router.push('/');
      }, 1000);
    } catch {
      toast.error('Error saving product');
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    formData,
    errors,
    isSubmitting,
    handleChange,
    handleSubmit,
  };
};

