import EditProductPageContent from '@/components/pages/edit-product-page-content';

export default function EditProductPage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = params;
  return <EditProductPageContent productId={id} />;
}

