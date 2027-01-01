import { useRef } from 'react';

/** Capture the fully rendered content before replacing it with confirmation. */
export function useLeadLayout() {
  const layoutRef = useRef<HTMLDivElement>(null);
  const measureHeight = (): number | undefined => {
    const height = layoutRef.current?.getBoundingClientRect().height;
    return height ? Math.ceil(height) : undefined;
  };
  return { layoutRef, measureHeight };
}
