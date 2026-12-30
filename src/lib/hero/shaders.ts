export const vertexShader = `
precision highp float;
attribute vec4 aParticle;
attribute vec2 aGrid;
attribute vec2 aLogo;
uniform float uTime;
uniform float uDpr;
uniform float uMorph;
uniform float uBrand;
uniform float uHover;
uniform vec2 uPointer;
varying vec3 vColor;
varying float vOpacity;

vec3 rotateY(vec3 p, float angle) {
  float s = sin(angle), c = cos(angle);
  return vec3(c*p.x + s*p.z, p.y, -s*p.x + c*p.z);
}
vec3 rotateX(vec3 p, float angle) {
  float s = sin(angle), c = cos(angle);
  return vec3(p.x, c*p.y - s*p.z, s*p.y + c*p.z);
}
void main() {
  float seed = aParticle.w;
  vec3 p = aParticle.xyz;
  float radius = length(p);
  float heat = 1.0 - smoothstep(0.26, 0.66, radius);
  float whiteHeat = 1.0 - smoothstep(0.08, 0.28, radius);
  float filament = smoothstep(0.975, 1.025, radius);
  float orbit = smoothstep(1.065, 1.09, radius);
  float breathe = 1.0 + 0.022 * sin(uTime * 1.25 + seed * 6.28);
  p *= breathe;
  p = rotateY(p, 0.40 + uTime * 0.13 + uPointer.x * 0.25);
  p = rotateX(p, -0.56 + uPointer.y * 0.20);
  float depth = clamp((p.z + 1.5) / 3.0, 0.0, 1.0);
  float perspective = 3.7 / (3.7 - p.z);
  vec2 core = p.xy * 0.78 * perspective;
  // A local field gently clears a path in the particles around the cursor.
  vec2 cursor = vec2(uPointer.x, -uPointer.y);
  vec2 offset = core - cursor;
  float repulsion = exp(-dot(offset, offset) * 8.0) * uHover;
  core += normalize(offset + vec2(0.0001)) * 0.17 * repulsion;

  // Scatter outward first, then assemble the same particles into the brand mark.
  float brand = smoothstep(0.13, 0.98, uBrand);
  float burst = sin(uBrand * 3.14159265);
  float angle = seed * 6.2831853 + aParticle.x * 2.0;
  vec2 drift = vec2(cos(angle), sin(angle)) * burst * (0.10 + seed * 0.24);
  vec2 logo = aLogo + vec2(sin(uTime * 1.2 + seed * 50.0), cos(uTime + seed * 23.0)) * 0.004;
  vec2 nearLogo = logo - cursor;
  logo += normalize(nearLogo + vec2(0.0001)) * 0.036 * exp(-dot(nearLogo, nearLogo) * 12.0) * uHover;
  vec2 assembled = mix(core, logo, brand) + drift;
  vec2 grid = aGrid * 0.66;
  vec2 position = mix(assembled, grid, uMorph);
  gl_Position = vec4(position, 0.0, 1.0);
  float sparkle = pow(seed, 3.5);
  float outerSize = 1.04 + depth * 0.82 + sparkle * 1.12 + filament * 0.66 + orbit * 0.12;
  float energySize = mix(outerSize, 2.05 + sparkle * 1.45, heat);
  float size = mix(energySize, 1.70 + sparkle * 1.15, brand) + burst * 0.35;
  gl_PointSize = uDpr * mix(size, 1.15, uMorph);
  vec3 violet = vec3(0.53, 0.16, 0.96);
  vec3 blue = vec3(0.07, 0.32, 0.80);
  vec3 cyan = vec3(0.05, 0.96, 1.0);
  vec3 ice = vec3(0.85, 0.98, 1.0);
  vec3 shadow = mix(violet, blue, smoothstep(0.20, 0.60, depth));
  vec3 color = mix(shadow, cyan, smoothstep(0.28, 0.88, depth));
  float hue = 0.5 + 0.5 * sin(aParticle.y * 4.0 + aParticle.x * 3.0);
  vec3 ribbon = mix(violet, cyan, smoothstep(0.12, 0.88, hue));
  color = mix(color, ribbon, filament * 0.65);
  color = mix(color, ice, min(1.0, sparkle * (0.35 + 0.65 * depth) + filament * 0.22));
  color = mix(color, mix(cyan, ice, 0.3), orbit * 0.70);
  vec3 amber = vec3(1.0, 0.39, 0.045);
  vec3 gold = vec3(1.0, 0.79, 0.23);
  vec3 warmWhite = vec3(1.0, 0.98, 0.84);
  vec3 energy = mix(amber, gold, smoothstep(0.45, 0.95, heat));
  energy = mix(energy, warmWhite, min(1.0, heat * 0.48 + whiteHeat * 0.62 + sparkle * 0.18));
  color = mix(color, energy, heat);
  vec3 burstColor = mix(cyan, vec3(0.66, 0.25, 1.0), smoothstep(0.22, 0.88, seed));
  color = mix(color, burstColor, burst * 0.52);
  // Preserve the silver/cyan diagonal of the actual NEXCORE symbol.
  float stripe = 1.0 - smoothstep(0.025, 0.12, abs(aLogo.y + aLogo.x * 1.18));
  vec3 silver = mix(vec3(0.53, 0.75, 0.88), ice, 0.45 + sparkle * 0.55);
  vec3 logoColor = mix(silver, cyan, stripe * 0.95);
  vColor = mix(color, logoColor, brand);
  float plasmaOpacity = (0.24 + 0.52 * depth + filament * 0.32) * (0.86 + 0.14 * sin(seed * 50.0 + uTime * 1.8));
  float coreOpacity = mix(min(1.0, plasmaOpacity), 0.88 + sparkle * 0.12, heat);
  vOpacity = mix(mix(coreOpacity, 0.76 + sparkle * 0.24, brand), 0.26, uMorph);
}
`;

export const fragmentShader = `
precision mediump float;
varying vec3 vColor;
varying float vOpacity;
void main() {
  float distanceToCenter = length(gl_PointCoord - vec2(0.5));
  float alpha = (1.0 - smoothstep(0.18, 0.5, distanceToCenter)) * vOpacity;
  if (alpha <= 0.005) discard;
  gl_FragColor = vec4(vColor, alpha);
}
`;
