import { cn } from '@/shared/lib/utils';

interface FadeEffectsProps {
  fadeOut: boolean;
  fadeOutColor?: string;
}

export const FadeEffects: React.FC<FadeEffectsProps> = ({ fadeOut }) => {
  if (!fadeOut) return null;

  return (
    <>
      <div
        aria-hidden
        className={cn(
          'pointer-events-none absolute inset-y-0 left-0 z-[1]',
          'w-[clamp(24px,8%,120px)]',
          'bg-[linear-gradient(to_right,var(--logoloop-fadeColor,var(--logoloop-fadeColorAuto))_0%,rgba(0,0,0,0)_100%)]'
        )}
      />
      <div
        aria-hidden
        className={cn(
          'pointer-events-none absolute inset-y-0 right-0 z-[1]',
          'w-[clamp(24px,8%,120px)]',
          'bg-[linear-gradient(to_left,var(--logoloop-fadeColor,var(--logoloop-fadeColorAuto))_0%,rgba(0,0,0,0)_100%)]'
        )}
      />
    </>
  );
};
