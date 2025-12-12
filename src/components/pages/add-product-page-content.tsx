'use client';

import ProductForm from '@/components/products/product-form';
import { PageLayout } from '@/components/shared/page-layout';

export default function AddProductPageContent() {
  return (
    <PageLayout
      header={{
        title: 'Add New Product',
        backLink: {
          href: '/',
          label: 'Back to Products',
        },
      }}
      maxWidth="4xl"
      cardWrapper
    >
      <ProductForm />
    </PageLayout>
  );
}

