import { Button } from '@/components/shared/button';

interface ErrorStateProps {
  error: Error | null;
  onRetry: () => void;
}

export const ErrorState = ({ error, onRetry }: ErrorStateProps) => {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="text-center p-6 bg-red-50 rounded-lg border border-red-200 max-w-md">
        <p className="text-red-600 font-semibold mb-2">Error loading products</p>
        <p className="text-red-500 text-sm mb-4">
          {error instanceof Error ? error.message : 'Unknown error'}
        </p>
        <Button variant="danger" onClick={onRetry} size="sm">
          Retry
        </Button>
      </div>
    </div>
  );
};

