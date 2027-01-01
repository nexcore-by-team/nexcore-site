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

/** A compact sphere, crossed magnetic orbits and a sparse turbulent halo. */
function sampleReactor(
  index: number,
  random: () => number,
): [number, number, number] {
  const layer = index % 100;
  const polar = Math.acos(2 * random() - 1);
  const azimuth = random() * TAU;

  if (layer < 43) {
    const radius = 0.91 + random() * 0.085;
    return sphere(radius, polar, azimuth);
  }

  if (layer < 69) {
    // Three independently tilted orbit planes. Their projected ellipses
    // cross around the nucleus rather than wrapping it in horizontal bands.
    const plane = index % 3;
    const bearing = 0.12 + plane * (Math.PI / 3);
    const tilt = 0.93 + plane * 0.045;
    const angle = random() * TAU;
    const radius = 1.075 + (random() - 0.5) * 0.055;
    const u = radius * Math.cos(angle);
    const v = radius * Math.sin(angle);
    const y = v * Math.cos(tilt);
    return [
      u * Math.cos(bearing) - y * Math.sin(bearing),
      u * Math.sin(bearing) + y * Math.cos(bearing),
      v * Math.sin(tilt) + (random() - 0.5) * 0.045,
    ];
  }

  if (layer < 84) {
    return sphere(0.025 + 0.25 * Math.pow(random(), 0.62), polar, azimuth);
  }

  if (layer < 94) {
    // Short curved energy streams between the nucleus and the outer shell.
    const t = random();
    const phase = Math.floor(random() * 9) * (TAU / 9);
    return sphere(
      0.28 + t * 0.64,
      0.35 + t * 2.45 + (random() - 0.5) * 0.32,
      phase + t * 2.5 + (random() - 0.5) * 0.4,
    );
  }

  // Sparse, irregular sparks beyond the otherwise symmetrical boundary.
  return sphere(1.11 + random() * 0.13, polar, azimuth);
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
