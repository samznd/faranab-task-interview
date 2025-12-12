import { ProductFormData } from '@/types/product';
import { FormErrors } from './types';

/**
 * Validates product form data
 * @param formData - The form data to validate
 * @returns Object containing validation errors (empty if valid)
 */
export const validateProductForm = (
  formData: ProductFormData
): FormErrors => {
  const errors: FormErrors = {};

  if (!formData.title.trim()) {
    errors.title = 'Product name is required';
  } else if (formData.title.trim().length < 3) {
    errors.title = 'Product name must be at least 3 characters';
  }

  if (formData.price <= 0) {
    errors.price = 'Price must be greater than zero';
  }

  if (!formData.category.trim()) {
    errors.category = 'Category is required';
  }

  if (!formData.description.trim()) {
    errors.description = 'Description is required';
  } else if (formData.description.trim().length < 10) {
    errors.description = 'Description must be at least 10 characters';
  }

  if (!formData.image.trim()) {
    errors.image = 'Image URL is required';
  } else {
    try {
      new URL(formData.image);
    } catch {
      errors.image = 'Invalid image URL';
    }
  }

  return errors;
};

/**
 * Checks if form data is valid
 * @param formData - The form data to check
 * @returns true if form is valid, false otherwise
 */
export const isFormValid = (formData: ProductFormData): boolean => {
  const errors = validateProductForm(formData);
  return Object.keys(errors).length === 0;
};

