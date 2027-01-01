import { useEffect, useRef, useState } from 'react';
import type { CoreRenderer } from '@/lib/hero/renderer';
import {
  initialQuality,
  lowerQuality,
  quality,
  shouldSaveData,
  type QualityLevel,
} from '@/lib/hero/quality';

export function useHeroCore() {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const [level, setLevel] = useState<QualityLevel | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (
      !host ||
      !canvas ||
      shouldSaveData() ||
      !('IntersectionObserver' in window) ||
      !('ResizeObserver' in window)
    )
      return;
    const cta = document.getElementById('hero-project-cta');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let renderer: CoreRenderer | null = null;
    let rendererFactory:
      typeof import('@/lib/hero/renderer').createCoreRenderer | null = null;
    let loadingRenderer = false;
    let disposed = false;
    let idleHandle: number | null = null;
    let startTimeout: number | null = null;
    let activationTimeout: number | null = null;
    let raf = 0,
      lastDraw = 0,
      lastFrame = 0,
      time = 0;
    let size = host.clientWidth;
    let current = initialQuality(size);
    // Touch-first devices show the pre-rendered image during initial loading,
    // then automatically try the lowest quality animation.
    let activated =
      window.innerWidth >= 768 &&
      !window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    if (!activated) current = 0;
    let visible = false,
      rendered = false,
      failed = false;
    let sampled = 0,
      elapsed = 0,
      warmup = 20;
    let pointerX = 0,
      pointerY = 0,
      targetX = 0,
      targetY = 0;
    let morph = 0,
      targetMorph = 0;
    let hovered = false;
    let touchUntil = 0;
    let touchPulseUntil = 0;
    let touchPointerId: number | null = null;
    let brand = 0;
    let hover = 0;
    let focus = 0;
    let ctaHovered = false;
    let ctaFocused = false;

    const stop = (): void => {
      cancelAnimationFrame(raf);
      if (idleHandle !== null) window.cancelIdleCallback(idleHandle);
      if (startTimeout !== null) window.clearTimeout(startTimeout);
      idleHandle = startTimeout = null;
      raf = 0;
      lastDraw = lastFrame = sampled = elapsed = 0;
      warmup = 20;
    };
    const resize = (): void => {
      size = host.clientWidth;
      const desired = initialQuality(size);
      if (desired < current) {
        current = desired;
        setLevel(current);
      }
      if (renderer && size > 0) {
        renderer.resize(
          size,
          Math.min(window.devicePixelRatio || 1, quality[current].dpr),
        );
      }
    };
    const updateScroll = (): void => {
      if (!visible) return;
      const rect = host.getBoundingClientRect();
      // Start a little before the core reaches the header, but never fade on
      // the initial screen. The host itself stays in its normal layout.
      const start = Math.min(
        144,
        window.innerHeight * 0.2,
        rect.top + window.scrollY - 24,
      );
      const progress = Math.max(
        0,
        Math.min(1, (start - rect.top) / Math.max(1, rect.height * 0.85)),
      );
      targetMorph = progress * progress * (3 - 2 * progress);
    };
    const trackPerformance = (now: number): boolean => {
      if (lastFrame && warmup > 0) warmup--;
      else if (lastFrame) {
        elapsed += Math.min(now - lastFrame, 200);
        sampled++;
      }
      lastFrame = now;
      if (sampled < 60) return true;
      const slow = elapsed / sampled > quality[current].maxFrameMs;
      sampled = elapsed = 0;
      if (!slow) return true;
      const next = lowerQuality(current);
      if (next === null) {
        failed = true;
        setReady(false);
        setLevel(null);
        renderer?.dispose();
        renderer = null;
        return false;
      }
      current = next;
      setLevel(current);
      resize();
      warmup = 20;
      return true;
    };

    const tick = (now: number): void => {
      raf = 0;
      if (reduced.matches) {
        setReady(false);
        return;
      }
      if (!visible || document.hidden || failed) return;
      if (!renderer) {
        if (!rendererFactory) return;
        renderer = rendererFactory(canvas, quality[current].particles);
        if (!renderer) {
          failed = true;
          return;
        }
        resize();
        updateScroll();
        setLevel(current);
      }
      if (!trackPerformance(now)) return;
      const interval = 1000 / quality[current].fps;
      if (!lastDraw || now - lastDraw >= interval - 1) {
        const delta = lastDraw ? Math.min((now - lastDraw) / 1000, 0.05) : 0;
        lastDraw = now;
        const ease = 1 - Math.exp(-delta * 6);
        const ctaActive = ctaHovered || ctaFocused;
        focus += ((ctaActive ? 1 : 0) - focus) * ease;
        time += delta * (1 - focus * 0.45);
        pointerX += (targetX - pointerX) * ease;
        pointerY += (targetY - pointerY) * ease;
        morph += (targetMorph - morph) * ease;
        const touching = touchPointerId !== null;
        const active = ctaActive || hovered || touching || now < touchUntil;
        const repelling = hovered || touching || now < touchPulseUntil;
        hover += ((repelling ? 1 : 0) - hover) * ease;
        // Linear travel keeps the scatter/assembly phase visible in both directions.
        const step = delta / (active ? (ctaActive ? 0.7 : 1.05) : 1.2);
        brand = active ? Math.min(1, brand + step) : Math.max(0, brand - step);
        renderer.draw({
          time,
          pointerX,
          pointerY,
          morph,
          brand,
          hover,
          focus,
          particles: quality[current].particles,
        });
        if (!rendered) {
          rendered = true;
          setReady(true);
        }
      }
      raf = requestAnimationFrame(tick);
    };

    const sync = (): void => {
      if (
        !activated ||
        !visible ||
        document.hidden ||
        reduced.matches ||
        failed
      ) {
        stop();
        return;
      }
      if (raf || idleHandle !== null || startTimeout !== null) return;
      if (renderer) {
        raf = requestAnimationFrame(tick);
        return;
      }

      if (!rendererFactory) {
        if (loadingRenderer) return;
        loadingRenderer = true;
        // Avoid downloading/parsing the shader and particle code until needed.
        void import('@/lib/hero/renderer')
          .then(({ createCoreRenderer }) => {
            if (disposed) return;
            rendererFactory = createCoreRenderer;
            loadingRenderer = false;
            sync();
          })
          .catch(() => {
            if (disposed) return;
            loadingRenderer = false;
            failed = true;
          });
        return;
      }

      // The static hero is already visible. Give hydration, image decoding and
      // input a chance to finish before allocating the WebGL resources.
      const start = (): void => {
        idleHandle = startTimeout = null;
        if (
          visible &&
          !document.hidden &&
          !reduced.matches &&
          !failed &&
          !raf
        ) {
          raf = requestAnimationFrame(tick);
        }
      };
      if (typeof window.requestIdleCallback === 'function') {
        idleHandle = window.requestIdleCallback(start, { timeout: 800 });
      } else {
        startTimeout = window.setTimeout(start, 120);
      }
    };
    const activate = (): void => {
      if (activationTimeout !== null) window.clearTimeout(activationTimeout);
      activationTimeout = null;
      activated = true;
      sync();
    };
    const onPageLoad = (): void => {
      if (activated || activationTimeout !== null) return;
      // Keep the initial paint and critical resources ahead of decorative work.
      activationTimeout = window.setTimeout(activate, 500);
    };
    const onCtaEnter = (event: PointerEvent): void => {
      if (event.pointerType === 'touch') return;
      ctaHovered = true;
      if (!activated) activate();
    };
    const onCtaLeave = (): void => {
      ctaHovered = false;
    };
    const onCtaFocus = (): void => {
      ctaFocused = cta?.matches(':focus-visible') ?? false;
      if (ctaFocused && !activated) activate();
    };
    const onCtaBlur = (): void => {
      ctaFocused = false;
    };
    const onMotion = (): void => {
      if (reduced.matches) setReady(false);
      else if (rendered && !failed) setReady(true);
      sync();
    };
    const updatePointer = (event: PointerEvent): void => {
      const rect = host.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const clamp = (value: number): number => Math.max(-1, Math.min(1, value));
      targetX = clamp(((event.clientX - rect.left) / rect.width - 0.5) * 2);
      targetY = clamp(((event.clientY - rect.top) / rect.height - 0.5) * 2);
    };
    const onMove = (event: PointerEvent): void => {
      if (event.pointerType === 'touch') {
        if (event.pointerId === touchPointerId) updatePointer(event);
        return;
      }
      hovered = true;
      updatePointer(event);
      if (!activated) activate();
    };
    const onLeave = (event: PointerEvent): void => {
      // Touch pointerleave follows pointerup; preserve the exact tap position.
      if (event.pointerType === 'touch') return;
      hovered = false;
      targetX = targetY = 0;
    };
    const onTouchStart = (event: PointerEvent): void => {
      if (event.pointerType !== 'touch' || !event.isPrimary) return;
      touchPointerId = event.pointerId;
      updatePointer(event);
      // Do not interpolate from the center or a previous tap on touch start.
      pointerX = targetX;
      pointerY = targetY;
      activate();
    };
    const onTouchEnd = (event: PointerEvent): void => {
      if (event.pointerId !== touchPointerId) return;
      updatePointer(event);
      touchPointerId = null;
      const now = performance.now();
      touchUntil = now + 2800;
      touchPulseUntil = now + 750;
    };
    const onTouchCancel = (event: PointerEvent): void => {
      if (event.pointerId !== touchPointerId) return;
      touchPointerId = null;
      touchPulseUntil = 0;
    };
    const onContextLost = (event: Event): void => {
      event.preventDefault();
      failed = true;
      rendered = false;
      stop();
      setReady(false);
    };
    const onContextRestored = (): void => {
      renderer?.dispose();
      renderer = null;
      failed = false;
      sync();
    };

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateScroll();
      sync();
    });
    const sizeObserver = new ResizeObserver(() => {
      resize();
      updateScroll();
    });
    intersection.observe(host);
    sizeObserver.observe(host);
    reduced.addEventListener('change', onMotion);
    window.addEventListener('scroll', updateScroll, { passive: true });
    document.addEventListener('visibilitychange', sync);
    host.addEventListener('pointerenter', onMove);
    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerdown', onTouchStart);
    host.addEventListener('pointerup', onTouchEnd);
    host.addEventListener('pointercancel', onTouchCancel);
    host.addEventListener('pointerleave', onLeave);
    cta?.addEventListener('pointerenter', onCtaEnter);
    cta?.addEventListener('pointerleave', onCtaLeave);
    cta?.addEventListener('focus', onCtaFocus);
    cta?.addEventListener('blur', onCtaBlur);
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);
    if (!activated) {
      if (document.readyState === 'complete') onPageLoad();
      else window.addEventListener('load', onPageLoad, { once: true });
    }
    return () => {
      disposed = true;
      window.removeEventListener('load', onPageLoad);
      if (activationTimeout !== null) window.clearTimeout(activationTimeout);
      stop();
      intersection.disconnect();
      sizeObserver.disconnect();
      reduced.removeEventListener('change', onMotion);
      window.removeEventListener('scroll', updateScroll);
      document.removeEventListener('visibilitychange', sync);
      host.removeEventListener('pointerenter', onMove);
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerdown', onTouchStart);
      host.removeEventListener('pointerup', onTouchEnd);
      host.removeEventListener('pointercancel', onTouchCancel);
      host.removeEventListener('pointerleave', onLeave);
      cta?.removeEventListener('pointerenter', onCtaEnter);
      cta?.removeEventListener('pointerleave', onCtaLeave);
      cta?.removeEventListener('focus', onCtaFocus);
      cta?.removeEventListener('blur', onCtaBlur);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      renderer?.dispose();
    };
  }, []);

  return { hostRef, canvasRef, ready, level };
}
