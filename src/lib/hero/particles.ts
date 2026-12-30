import { sampleLogoPoint } from './logo';

const TAU = Math.PI * 2;

function sphere(
  radius: number,
  polar: number,
  azimuth: number,
): [number, number, number] {
  const radial = radius * Math.sin(polar);
  return [
    radial * Math.cos(azimuth),
    radius * Math.cos(polar),
    radial * Math.sin(azimuth),
  ];
}

/** A spherical reactor: turbulent shell, plasma filaments, orbit lines and hot core. */
function sampleReactor(
  index: number,
  random: () => number,
): [number, number, number] {
  // Interleave the layers, so all quality levels retain the same composition.
  const layer = index % 100;
  const polar = Math.acos(2 * random() - 1);
  const azimuth = random() * TAU;

  if (layer < 36) {
    const radius =
      0.92 + random() * 0.07 + 0.026 * Math.sin(azimuth * 6 + polar * 7);
    return sphere(radius, polar, azimuth);
  }

  if (layer < 76) {
    // Four spatially twisted plasma ribbons follow the surface of the sphere.
    const phase = Math.floor(random() * 4) * (TAU / 4);
    const angle = phase + polar * 3.2 + (random() - 0.5) * 0.14;
    const radius =
      1.035 + 0.022 * Math.sin(polar * 6 + phase) + (random() - 0.5) * 0.032;
    return sphere(radius, polar, angle);
  }

  if (layer < 82) {
    // Thin tilted magnetic-field rings add structure without distorting the silhouette.
    const angle = random() * TAU;
    const radius = 1.09 + (random() - 0.5) * 0.035;
    const tilt = layer % 2 === 0 ? 0.82 : -0.82;
    const x = radius * Math.cos(angle);
    const z = radius * Math.sin(angle);
    return [
      x,
      -z * Math.sin(tilt) + (random() - 0.5) * 0.028,
      z * Math.cos(tilt),
    ];
  }

  if (layer < 92) {
    // A genuinely volumetric, compact energy source at the exact center.
    return sphere(0.05 + 0.25 * Math.pow(random(), 0.65), polar, azimuth);
  }

  // Curved internal streams connect the hot nucleus to the cold outer field.
  const t = random();
  const phase = Math.floor(random() * 7) * (TAU / 7);
  return sphere(
    0.31 + t * 0.58,
    0.55 + t * 2.05 + (random() - 0.5) * 0.17,
    phase + t * 3.1 + (random() - 0.5) * 0.2,
  );
}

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

  // Keep the brand silhouette independent from changes to the reactor.
  let logoState = 0x4e45584f;
  const randomLogo = (): number => {
    logoState = (Math.imul(logoState, 1664525) + 1013904223) >>> 0;
    return logoState / 4294967296;
  };

  for (let index = 0; index < count; index++) {
    const [x, y, z] = sampleReactor(index, random);
    const offset = index * 8;
    const gridIndex = (index * 7919) % count;

    data[offset] = x;
    data[offset + 1] = y;
    data[offset + 2] = z;
    data[offset + 3] = random();
    // Spread the grid evenly even when lower quality draws only a prefix.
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
