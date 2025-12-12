'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import ProductList from '@/components/products/product-list';
import { PageLayout } from '@/components/shared/page-layout';
import { LoadingState } from '@/components/products/product-list/components/loading-state';

export default function HomePageContent() {
  return (
    <PageLayout
      header={{
        title: 'Product Management Panel',
        actions: (
          <Link
            href="/product/add"
            className="w-full sm:w-auto px-6 py-3 bg-secondary text-white rounded-lg font-medium hover:bg-blue-700 transition-colors text-center"
          >
            + Add New Product
          </Link>
        ),
      }}
      maxWidth="7xl"
    >
      <Suspense fallback={<LoadingState />}>
        <ProductList />
      </Suspense>
    </PageLayout>
  );
}

