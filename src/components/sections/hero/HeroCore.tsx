'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';
import { useHeroCore } from './useHeroCore';

export function HeroCore() {
  const { hostRef, canvasRef, ready, level } = useHeroCore();
  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      data-hero-core={ready ? 'webgl' : 'static'}
      data-quality={ready ? level : 'static'}
      className={cn(
        'relative mx-auto aspect-square w-full max-w-[19rem] select-none sm:max-w-[34rem]',
        ready && 'cursor-crosshair [touch-action:pan-y_pinch-zoom]',
      )}
    >
      <div className="bg-primary/5 pointer-events-none absolute inset-[18%] rounded-full blur-[90px]" />
      <Image
        src="/hero-core.webp"
        alt=""
        width={640}
        height={640}
        sizes="(min-width: 1200px) 544px, (min-width: 1024px) 48vw, (min-width: 640px) 544px, 304px"
        loading="eager"
        fetchPriority="high"
        className={cn(
          'pointer-events-none absolute inset-0 h-full w-full object-contain transition-opacity duration-500 motion-reduce:opacity-100! motion-reduce:transition-none',
          ready ? 'opacity-0' : 'opacity-100',
        )}
      />
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full motion-reduce:opacity-0!"
        style={{ opacity: ready ? 1 : 0 }}
      />
    </div>
  );
}
