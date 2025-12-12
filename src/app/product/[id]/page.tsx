import ProductDetailsPageContent from '@/components/pages/product-details-page-content';

export default function ProductDetailsPage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = params;
  return <ProductDetailsPageContent productId={id} />;
}

