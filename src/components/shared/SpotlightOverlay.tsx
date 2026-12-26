import { cn } from '@/lib/utils';

interface SpotlightOverlayProps {
  className?: string;
  intensity?: number;
}

export function SpotlightOverlay({
  className,
  intensity = 0.1,
}: SpotlightOverlayProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100',
        className
      )}
      style={{
        background: `radial-gradient(600px circle at 0% 0%, rgb(var(--spotlight-rgb, 0 240 255) / ${intensity}), transparent 45%)`,
      }}
    />
  );
}