'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/shared/button';
import { Input } from '@/components/shared/input';
import { Textarea } from '@/components/shared/textarea';
import { Select } from '@/components/shared/select';
import { useProductForm } from './hooks/use-product-form';
import { useCategories } from '@/hooks/use-categories';
import { ImagePreview } from './components/image-preview';
import { ProductFormProps } from './types';

export default function ProductForm(props: ProductFormProps) {
  const router = useRouter();
  const { productId } = props;
  const { formData, errors, isSubmitting, handleChange, handleSubmit } =
    useProductForm(props);
  const categories = useCategories();

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Input
        type="text"
        name="title"
        label="Product Name"
        value={formData.title}
        onChange={handleChange}
        placeholder="Enter product name"
        required
        error={errors.title}
      />

      <Input
        type="number"
        name="price"
        label="Price (USD)"
        value={formData.price}
        onChange={handleChange}
        min="0"
        step="0.01"
        placeholder="0.00"
        required
        error={errors.price}
      />

      <Select
        name="category"
        label="Category"
        value={formData.category}
        onChange={handleChange}
        placeholder={categories.length > 0 ? "Select a category" : "No categories available"}
        required
        error={errors.category}
        disabled={categories.length === 0}
        options={categories.map((cat) => ({
          value: cat,
          label: cat.charAt(0).toUpperCase() + cat.slice(1),
        }))}
      />

      <Textarea
        name="description"
        label="Description"
        value={formData.description}
        onChange={handleChange}
        rows={5}
        placeholder="Enter full product description"
        required
        error={errors.description}
      />

      <div>
        <Input
          type="url"
          name="image"
          label="Image URL"
          value={formData.image}
          onChange={handleChange}
          placeholder="https://example.com/image.jpg"
          required
          error={errors.image}
        />
        {formData.image && !errors.image && (
          <ImagePreview imageUrl={formData.image} />
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-4 pt-4">
        <Button
          type="submit"
          variant="primary"
          fullWidth
          loading={isSubmitting}
          disabled={isSubmitting}
        >
          {productId ? 'Update Product' : 'Add Product'}
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={() => router.push('/')}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}

