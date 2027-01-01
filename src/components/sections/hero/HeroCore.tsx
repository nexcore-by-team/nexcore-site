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
        'relative mx-auto aspect-square w-full max-w-[16rem] select-none sm:max-w-[22rem] lg:max-w-[34rem]',
        ready && 'cursor-crosshair [touch-action:pan-y_pinch-zoom]',
      )}
    >
      <div className="bg-primary/5 pointer-events-none absolute inset-[18%] rounded-full blur-[90px]" />
      {/* Pre-encoded opaque images blend into the dark hero without a costly
          alpha channel or runtime resizing. WebGL remains independent. */}
      <picture>
        <source
          media="(max-width: 639px)"
          type="image/avif"
          srcSet="/hero-core-mobile.avif"
        />
        <source
          media="(max-width: 639px)"
          type="image/webp"
          srcSet="/hero-core-mobile.webp"
        />
        <source type="image/avif" srcSet="/hero-core-desktop.avif" />
        <Image
          src="/hero-core-desktop.webp"
          alt=""
          width={640}
          height={640}
          unoptimized
          loading="eager"
          fetchPriority="high"
          className={cn(
            'pointer-events-none absolute inset-0 h-full w-full object-contain mix-blend-screen transition-opacity duration-500 motion-reduce:opacity-100! motion-reduce:transition-none',
            ready ? 'opacity-0' : 'opacity-100',
          )}
        />
      </picture>
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full motion-reduce:opacity-0!"
        style={{ opacity: ready ? 1 : 0 }}
      />
    </div>
  );
}
