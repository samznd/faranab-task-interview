import Image from 'next/image';

interface ImagePreviewProps {
  imageUrl: string;
}

export const ImagePreview = ({ imageUrl }: ImagePreviewProps) => {
  return (
    <div className="mt-4">
      <p className="text-sm text-gray-600 mb-2">Image Preview:</p>
      <div className="relative w-full h-48 bg-gray-100 rounded-lg overflow-hidden">
        <Image
          src={imageUrl}
          alt="Preview"
          fill
          className="object-contain"
          sizes="100vw"
          onError={() => {
            // Fallback handled by Next.js Image component
          }}
        />
      </div>
    </div>
  );
};

