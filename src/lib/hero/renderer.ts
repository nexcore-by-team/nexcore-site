import { createCoreParticles } from './particles';
import { fragmentShader, vertexShader } from './shaders';

interface Frame {
  time: number;
  pointerX: number;
  pointerY: number;
  morph: number;
  particles: number;
  brand: number;
  hover: number;
  focus: number;
}

export interface CoreRenderer {
  resize: (size: number, dpr: number) => void;
  draw: (frame: Frame) => void;
  dispose: () => void;
}

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader {
  const shader = gl.createShader(type);
  if (!shader) throw new Error('Could not create shader');
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    throw new Error('Could not compile core shader');
  }
  return shader;
}

export function createCoreRenderer(
  canvas: HTMLCanvasElement,
  count: number,
): CoreRenderer | null {
  const gl = canvas.getContext('webgl', {
    alpha: true,
    antialias: false,
    depth: false,
    // Avoid expensive software rendering or unavailable hardware acceleration.
    failIfMajorPerformanceCaveat: true,
    powerPreference: 'low-power',
    premultipliedAlpha: true,
  });
  if (!gl) return null;

  // Some browsers allow software WebGL despite the caveat flag. Avoid
  // compiling shaders on the CPU-only renderer; keep the static core instead.
  const rendererInfo = gl.getExtension('WEBGL_debug_renderer_info');
  const rendererName: unknown = gl.getParameter(
    rendererInfo?.UNMASKED_RENDERER_WEBGL ?? gl.RENDERER,
  );
  if (
    typeof rendererName === 'string' &&
    /swiftshader|llvmpipe|softpipe|software rasterizer|microsoft basic render driver/i.test(rendererName)
  ) {
    return null;
  }

  let vertex: WebGLShader | null = null;
  let fragment: WebGLShader | null = null;
  let program: WebGLProgram | null = null;
  let buffer: WebGLBuffer | null = null;

  const dispose = (): void => {
    if (buffer) gl.deleteBuffer(buffer);
    if (program) gl.deleteProgram(program);
    if (vertex) gl.deleteShader(vertex);
    if (fragment) gl.deleteShader(fragment);
  };

  try {
    vertex = compileShader(gl, gl.VERTEX_SHADER, vertexShader);
    fragment = compileShader(gl, gl.FRAGMENT_SHADER, fragmentShader);
    program = gl.createProgram();
    buffer = gl.createBuffer();
    if (!program || !buffer) throw new Error('Could not initialize core');

    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      throw new Error('Could not link core shader');
    }

    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, createCoreParticles(count), gl.STATIC_DRAW);

    const particle = gl.getAttribLocation(program, 'aParticle');
    const grid = gl.getAttribLocation(program, 'aGrid');
    const logo = gl.getAttribLocation(program, 'aLogo');
    if (particle < 0 || grid < 0 || logo < 0)
      throw new Error('Missing vertex attribute');
    gl.enableVertexAttribArray(particle);
    gl.vertexAttribPointer(particle, 4, gl.FLOAT, false, 32, 0);
    gl.enableVertexAttribArray(grid);
    gl.vertexAttribPointer(grid, 2, gl.FLOAT, false, 32, 16);
    gl.enableVertexAttribArray(logo);
    gl.vertexAttribPointer(logo, 2, gl.FLOAT, false, 32, 24);

    const time = gl.getUniformLocation(program, 'uTime');
    const dprLocation = gl.getUniformLocation(program, 'uDpr');
    const pointer = gl.getUniformLocation(program, 'uPointer');
    const morph = gl.getUniformLocation(program, 'uMorph');
    const brand = gl.getUniformLocation(program, 'uBrand');
    const hover = gl.getUniformLocation(program, 'uHover');
    const focus = gl.getUniformLocation(program, 'uFocus');

    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0);

    return {
      resize(size, dpr) {
        const resolution = Math.max(1, Math.round(size * dpr));
        if (canvas.width !== resolution || canvas.height !== resolution) {
          canvas.width = resolution;
          canvas.height = resolution;
        }
        gl.viewport(0, 0, resolution, resolution);
        gl.uniform1f(dprLocation, dpr);
      },
      draw(frame) {
        gl.uniform1f(time, frame.time);
        gl.uniform2f(pointer, frame.pointerX, frame.pointerY);
        gl.uniform1f(morph, frame.morph);
        gl.uniform1f(brand, frame.brand);
        gl.uniform1f(hover, frame.hover);
        gl.uniform1f(focus, frame.focus);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.POINTS, 0, Math.min(count, frame.particles));
      },
      dispose,
    };
  } catch {
    dispose();
    return null;
  }
}
