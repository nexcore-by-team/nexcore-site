// Silhouette traced from the existing NEXCORE icon in public/logo.png.
// Coordinates are in clip space, so the logo stays crisp at every viewport.
const outline: ReadonlyArray<readonly [number, number]> = [
  [-0.65, 0.65],
  [-0.32, 0.65],
  [0.32, -0.13],
  [0.32, 0.65],
  [0.65, 0.65],
  [0.65, -0.65],
  [0.32, -0.65],
  [-0.32, 0.13],
  [-0.32, -0.65],
  [-0.65, -0.65],
];

function contains(x: number, y: number): boolean {
  let inside = false;
  for (let i = 0, j = outline.length - 1; i < outline.length; j = i++) {
    const [xi, yi] = outline[i];
    const [xj, yj] = outline[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) {
      inside = !inside;
    }
  }
  return inside;
}

export function sampleLogoPoint(random: () => number): [number, number] {
  // A bounded rejection sample gives every part of the actual mark equal density.
  for (let attempt = 0; attempt < 64; attempt++) {
    const x = (random() - 0.5) * 1.3;
    const y = (random() - 0.5) * 1.3;
    if (contains(x, y)) return [x, y];
  }
  return [-0.48, (random() - 0.5) * 1.3];
}
