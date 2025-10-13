import { cn } from '@/shared/lib/utils';
export const Badge = ({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) => {
  return (
    <span
      className={cn('text-xs rounded-lg px-2.5 py-2 w-fit flex flex-col items-center justify-center', className)}
    >
      {children}
    </span>
  );
};
