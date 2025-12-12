'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useProductStore } from '@/store/product-store';
import { useProduct } from '@/hooks/use-product';
import { PageLayout } from '@/components/shared/page-layout';
import toast from 'react-hot-toast';

interface ProductDetailsPageContentProps {
  productId: string;
}

export default function ProductDetailsPageContent({
  productId,
}: ProductDetailsPageContentProps) {
  const router = useRouter();
  const { deleteProduct } = useProductStore();
  const product = useProduct(productId);

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this product?')) {
      deleteProduct(productId);
      
      toast.success('Product deleted successfully');
      setTimeout(() => {
        router.push('/');
      }, 1000);
    }
  };

  if (!product) {
    return (
      <PageLayout className="flex items-center justify-center">
        <div className="text-center">
          <svg
            className="mx-auto h-16 w-16 text-gray-400 mb-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <p className="text-gray-600 text-lg mb-4">Product not found</p>
          <Link
            href="/"
            className="text-secondary hover:underline font-medium"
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
        backLink: {
          href: '/',
          label: 'Back to Products',
        },
      }}
      maxWidth="7xl"
    >
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 p-6 sm:p-8">
          {/* product Image */}
          <div className="relative w-full h-64 sm:h-80 lg:h-96 bg-gray-100 rounded-lg overflow-hidden">
            <Image
              src={product.image || '/images/logo.png'}
              alt={product.title}
              fill
              className="object-contain p-4"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          {/* product Details */}
          <div className="flex flex-col">
            <div className="mb-4">
              <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-sm font-medium rounded-full">
                {product.category}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-primary mb-4">
              {product.title}
            </h1>

            <div className="mb-6">
              <p className="text-3xl sm:text-4xl font-bold text-secondary mb-2">
                ${product.price.toFixed(2)}
              </p>
            </div>

            <div className="mb-6 flex-1">
              <h2 className="text-lg font-semibold text-gray-900 mb-2">
                Product Description
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t">
              <Link
                href={`/product/edit/${product.id}`}
                className="flex-1 px-6 py-3 bg-secondary text-white rounded-lg font-medium hover:bg-blue-700 transition-colors text-center"
              >
                Edit Product
              </Link>
              <button
                onClick={handleDelete}
                className="px-6 py-3 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
              >
                Delete Product
              </button>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}

