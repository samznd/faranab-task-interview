'use client';

import Link from 'next/link';
import { useProduct } from '@/hooks/use-product';
import ProductForm from '@/components/products/product-form';
import { PageLayout } from '@/components/shared/page-layout';

interface EditProductPageContentProps {
  productId: string;
}

export default function EditProductPageContent({
  productId,
}: EditProductPageContentProps) {
  const product = useProduct(productId);

  if (!product) {
    return (
      <PageLayout className="flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 text-lg mb-4">Product not found</p>
          <Link
            href="/"
            className="text-secondary hover:underline"
          >
            Back to Products
          </Link>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout
      header={{
        title: 'Edit Product',
        backLink: {
          href: '/',
          label: 'Back to Products',
        },
      }}
      maxWidth="4xl"
      cardWrapper
    >
      <ProductForm productId={productId} />
    </PageLayout>
  );
}

