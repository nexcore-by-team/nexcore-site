export type QualityLevel = 0 | 1 | 2;

export const quality = [
  { particles: 4500, dpr: 1, fps: 30, maxFrameMs: 48 },
  { particles: 10000, dpr: 1.25, fps: 45, maxFrameMs: 33 },
  { particles: 18000, dpr: 1.65, fps: 60, maxFrameMs: 25 },
] as const;

type DeviceNavigator = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
};

export function shouldSaveData(): boolean {
  return Boolean((navigator as DeviceNavigator).connection?.saveData);
}

export function initialQuality(width: number): QualityLevel {
  const { hardwareConcurrency: cores, deviceMemory: memory } =
    navigator as DeviceNavigator;
  if ((cores > 0 && cores <= 4) || (memory !== undefined && memory <= 4)) {
    return 0;
  }
  if (width < 480) return 1;
  return cores >= 8 && (memory === undefined || memory >= 8) ? 2 : 1;
}

/** Returns a lower quality when measured animation cadence stays poor. */
export function lowerQuality(level: QualityLevel): QualityLevel | null {
  return level === 2 ? 1 : level === 1 ? 0 : null;
}
