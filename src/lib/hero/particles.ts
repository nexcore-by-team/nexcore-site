import { sampleLogoPoint } from './logo';

/** Deterministic geometry keeps the digital core consistent between visits. */
export function createCoreParticles(count: number): Float32Array {
  const data = new Float32Array(count * 8);
  const columns = Math.ceil(Math.sqrt(count));
  const rows = Math.ceil(count / columns);
  let state = 0x4e455843;

  const random = (): number => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };

  // Independent seed preserves the original core and its static fallback.
  let logoState = 0x4e45584f;
  const randomLogo = (): number => {
    logoState = (Math.imul(logoState, 1664525) + 1013904223) >>> 0;
    return logoState / 4294967296;
  };

  for (let index = 0; index < count; index++) {
    const t = random() * Math.PI * 2;
    const theta = random() * Math.PI * 2;
    const seed = random();
    const radius = 0.21 + 0.046 * Math.sin(t * 7 + theta * 2);
    const spread = radius * (0.68 + 0.32 * random());
    const radial = 0.78 + 0.34 * Math.cos(t * 3);
    const band = radial + spread * Math.cos(theta);
    const offset = index * 8;
    // Spread the grid evenly even when lower quality draws only a prefix.
    const gridIndex = (index * 7919) % count;

    data[offset] = band * Math.cos(t * 2);
    data[offset + 1] = 0.65 * Math.sin(t * 3) + spread * Math.sin(theta);
    data[offset + 2] = band * Math.sin(t * 2);
    data[offset + 3] = seed;
    // A compact, luminous nucleus inside the folded shell.
    if (index % 17 === 0) {
      const polar = Math.acos(2 * random() - 1);
      const azimuth = random() * Math.PI * 2;
      const innerRadius = 0.14 + random() * 0.1;
      data[offset] = innerRadius * Math.sin(polar) * Math.cos(azimuth);
      data[offset + 1] = innerRadius * Math.cos(polar);
      data[offset + 2] = innerRadius * Math.sin(polar) * Math.sin(azimuth);
      data[offset + 3] = 0.7 + seed * 0.3;
    }
    data[offset + 4] =
      ((gridIndex % columns) / Math.max(1, columns - 1) - 0.5) * 2.6;
    data[offset + 5] =
      (Math.floor(gridIndex / columns) / Math.max(1, rows - 1) - 0.5) * 2.6;
    const [logoX, logoY] = sampleLogoPoint(randomLogo);
    data[offset + 6] = logoX;
    data[offset + 7] = logoY;
  }

  return data;
}
