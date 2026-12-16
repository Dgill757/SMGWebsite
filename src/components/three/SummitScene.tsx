import React, { useEffect, useRef } from 'react';

/**
 * Summit terrain, drawn with raw WebGL so no 3D library ships to visitors.
 * A wireframe mountain is the system. Particles are calls, leads and revenue.
 *   progress 0.0 to 0.33  leak: particles fall past the mountain and are lost
 *   progress 0.33 to 0.66 build: particles settle onto the lattice and light it up
 *   progress 0.66 to 1.0  recover: particles spiral up to the summit
 * Pauses off screen and when the tab is hidden. `still` draws one frame only.
 */

interface Props {
  /** Live progress 0..1. When omitted the scene sits in the recovered state. */
  progressRef?: React.MutableRefObject<number>;
  /** Fixed progress when no ref is given. */
  progress?: number;
  still?: boolean;
  /** Shifts the mountain horizontally in view space (negative moves it right). */
  offsetX?: number;
  dolly?: boolean;
  onReady?: () => void;
  onFail?: () => void;
  className?: string;
}

const N = 44; // grid cells per side
const EXTENT = 1.25;
const PARTICLES = 700;

function height(x: number, z: number) {
  const g = (cx: number, cz: number, a: number, s: number) => a * Math.exp(-((x - cx) ** 2 + (z - cz) ** 2) / s);
  return (
    g(0, 0, 1.0, 0.2) +
    g(0.72, -0.3, 0.52, 0.12) +
    g(-0.78, 0.18, 0.46, 0.14) +
    g(0.12, -0.82, 0.38, 0.1) +
    g(-0.35, 0.75, 0.28, 0.1) +
    0.025 * Math.sin(x * 9) * Math.cos(z * 9)
  );
}

const VS_LINES = `
attribute vec3 a_pos;
uniform mat4 u_mvp;
uniform float u_time;
uniform float u_build;
varying float v_a;
varying float v_h;
void main(){
  v_h = a_pos.y;
  float r = length(a_pos.xz);
  float ring = fract(u_time * 0.12);
  float pulse = smoothstep(0.22, 0.0, abs(r / 1.5 - ring)) * u_build;
  vec3 p = a_pos;
  p.y += pulse * 0.04;
  float fade = smoothstep(1.75, 0.5, r);
  v_a = (0.07 + 0.5 * u_build) * fade + pulse * 0.5;
  gl_Position = u_mvp * vec4(p, 1.0);
}`;
const FS_LINES = `
precision mediump float;
varying float v_a;
varying float v_h;
void main(){
  vec3 base = vec3(0.0, 0.40, 1.0);
  vec3 hi = vec3(0.0, 0.85, 0.96);
  vec3 c = mix(base, hi, smoothstep(0.1, 1.0, v_h));
  gl_FragColor = vec4(c, v_a);
}`;

const VS_PTS = `
attribute vec4 a_seed;
attribute vec3 a_node;
uniform mat4 u_mvp;
uniform float u_time;
uniform float u_p;
uniform float u_scale;
varying vec3 v_col;
varying float v_a;
void main(){
  float wLeak = 1.0 - smoothstep(0.25, 0.42, u_p);
  float wFlow = smoothstep(0.58, 0.75, u_p);
  float wBuild = clamp(1.0 - wLeak - wFlow, 0.0, 1.0);

  float t1 = fract(a_seed.z + u_time * (0.04 + a_seed.w * 0.05));
  vec3 pl = vec3((a_seed.x * 2.0 - 1.0) * 1.5, 1.7 - t1 * 2.4, (a_seed.y * 2.0 - 1.0) * 1.5);
  pl.xz *= 1.0 + t1 * 0.25;

  vec3 pb = a_node + vec3(0.0, 0.015 * sin(u_time * 1.4 + a_seed.z * 20.0), 0.0);

  float t2 = fract(a_seed.z + u_time * (0.07 + a_seed.w * 0.05));
  float e = t2 * t2 * (3.0 - 2.0 * t2);
  vec3 summit = vec3(0.0, 1.12, 0.0);
  vec3 pf = mix(a_node, summit, e);
  float ang = e * 5.0 + a_seed.x * 6.28;
  float rad = (1.0 - e) * 0.12;
  pf += vec3(cos(ang) * rad, 0.0, sin(ang) * rad);

  vec3 p = pl * wLeak + pb * wBuild + pf * wFlow;
  vec3 col = vec3(0.75, 0.80, 0.90) * wLeak + vec3(0.0, 0.40, 1.0) * wBuild + vec3(0.0, 0.85, 0.96) * wFlow;
  float alpha = 0.35 * wLeak + 0.85 * wBuild + (0.9 - 0.7 * e) * wFlow;
  alpha *= smoothstep(0.0, 0.08, t1) * wLeak + (1.0 - wLeak);

  vec4 clip = u_mvp * vec4(p, 1.0);
  gl_Position = clip;
  gl_PointSize = (1.6 + a_seed.w * 2.2) * (u_scale / 900.0) * (3.7 / clip.w);
  v_col = col;
  v_a = alpha;
}`;
const FS_PTS = `
precision mediump float;
varying vec3 v_col;
varying float v_a;
void main(){
  vec2 d = gl_PointCoord - 0.5;
  float r = dot(d, d);
  if (r > 0.25) discard;
  float soft = smoothstep(0.25, 0.0, r);
  gl_FragColor = vec4(v_col, v_a * soft);
}`;

type M4 = Float32Array;
function perspective(fovy: number, aspect: number, near: number, far: number): M4 {
  const f = 1 / Math.tan(fovy / 2);
  const o = new Float32Array(16);
  o[0] = f / aspect; o[5] = f; o[10] = (far + near) / (near - far); o[11] = -1; o[14] = (2 * far * near) / (near - far);
  return o;
}
function lookAt(e: number[], c: number[], up: number[]): M4 {
  let zx = e[0] - c[0], zy = e[1] - c[1], zz = e[2] - c[2];
  let l = Math.hypot(zx, zy, zz); zx /= l; zy /= l; zz /= l;
  let xx = up[1] * zz - up[2] * zy, xy = up[2] * zx - up[0] * zz, xz = up[0] * zy - up[1] * zx;
  l = Math.hypot(xx, xy, xz); xx /= l; xy /= l; xz /= l;
  const yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx;
  const o = new Float32Array(16);
  o[0] = xx; o[1] = yx; o[2] = zx; o[4] = xy; o[5] = yy; o[6] = zy; o[8] = xz; o[9] = yz; o[10] = zz;
  o[12] = -(xx * e[0] + xy * e[1] + xz * e[2]);
  o[13] = -(yx * e[0] + yy * e[1] + yz * e[2]);
  o[14] = -(zx * e[0] + zy * e[1] + zz * e[2]);
  o[15] = 1;
  return o;
}
function mul(a: M4, b: M4): M4 {
  const o = new Float32Array(16);
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 4; j++)
      o[j * 4 + i] = a[i] * b[j * 4] + a[4 + i] * b[j * 4 + 1] + a[8 + i] * b[j * 4 + 2] + a[12 + i] * b[j * 4 + 3];
  return o;
}

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader');
  return s;
}
function program(gl: WebGLRenderingContext, vs: string, fs: string) {
  const p = gl.createProgram()!;
  gl.attachShader(p, compile(gl, gl.VERTEX_SHADER, vs));
  gl.attachShader(p, compile(gl, gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('link');
  return p;
}

const SummitScene: React.FC<Props> = ({ progressRef, progress = 0.85, still, offsetX = 0, dolly, onReady, onFail, className }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { alpha: true, antialias: true, powerPreference: 'low-power', premultipliedAlpha: true });
    if (!gl) { onFail?.(); return; }

    let raf = 0;
    let visible = true;
    let tabVisible = !document.hidden;
    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let readyFired = false;
    let lost = false;

    let lineProg: WebGLProgram, ptProg: WebGLProgram;
    try {
      lineProg = program(gl, VS_LINES, FS_LINES);
      ptProg = program(gl, VS_PTS, FS_PTS);
    } catch {
      onFail?.();
      return;
    }

    // Terrain lines
    const verts = new Float32Array((N + 1) * (N + 1) * 3);
    for (let i = 0; i <= N; i++)
      for (let j = 0; j <= N; j++) {
        const x = -EXTENT + (2 * EXTENT * i) / N;
        const z = -EXTENT + (2 * EXTENT * j) / N;
        const k = (i * (N + 1) + j) * 3;
        verts[k] = x; verts[k + 1] = height(x, z); verts[k + 2] = z;
      }
    const idx: number[] = [];
    for (let i = 0; i <= N; i++)
      for (let j = 0; j <= N; j++) {
        const a = i * (N + 1) + j;
        if (j < N) idx.push(a, a + 1);
        if (i < N) idx.push(a, a + N + 1);
      }
    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, verts, gl.STATIC_DRAW);
    const ibo = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);

    // Particles
    const seeds = new Float32Array(PARTICLES * 4);
    const nodes = new Float32Array(PARTICLES * 3);
    let s = 1337;
    const rnd = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
    for (let i = 0; i < PARTICLES; i++) {
      seeds[i * 4] = rnd(); seeds[i * 4 + 1] = rnd(); seeds[i * 4 + 2] = rnd(); seeds[i * 4 + 3] = rnd();
      const gi = Math.floor(rnd() * N), gj = Math.floor(rnd() * N);
      const x = -EXTENT + (2 * EXTENT * gi) / N, z = -EXTENT + (2 * EXTENT * gj) / N;
      nodes[i * 3] = x; nodes[i * 3 + 1] = height(x, z); nodes[i * 3 + 2] = z;
    }
    const seedBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, seedBuf);
    gl.bufferData(gl.ARRAY_BUFFER, seeds, gl.STATIC_DRAW);
    const nodeBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, nodeBuf);
    gl.bufferData(gl.ARRAY_BUFFER, nodes, gl.STATIC_DRAW);

    const L = {
      pos: gl.getAttribLocation(lineProg, 'a_pos'),
      mvp: gl.getUniformLocation(lineProg, 'u_mvp'),
      time: gl.getUniformLocation(lineProg, 'u_time'),
      build: gl.getUniformLocation(lineProg, 'u_build'),
    };
    const P = {
      seed: gl.getAttribLocation(ptProg, 'a_seed'),
      node: gl.getAttribLocation(ptProg, 'a_node'),
      mvp: gl.getUniformLocation(ptProg, 'u_mvp'),
      time: gl.getUniformLocation(ptProg, 'u_time'),
      p: gl.getUniformLocation(ptProg, 'u_p'),
      scale: gl.getUniformLocation(ptProg, 'u_scale'),
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      gl.viewport(0, 0, w, h);
    };

    const t0 = performance.now();
    const draw = (now: number) => {
      if (lost) return;
      resize();
      const time = still ? 6.5 : (now - t0) / 1000;
      const p = progressRef ? progressRef.current : progress;
      smoothX += (pointerX - smoothX) * 0.05;
      smoothY += (pointerY - smoothY) * 0.05;

      const yaw = (still ? 0.5 : time * 0.05) + smoothX * 0.35 + (dolly ? p * 0.9 : 0);
      const pitch = 0.5 - smoothY * 0.08 - (dolly ? p * 0.08 : 0);
      const dist = dolly ? 4.6 - p * 1.5 : 3.7;
      const eye = [Math.sin(yaw) * Math.cos(pitch) * dist, Math.sin(pitch) * dist + 0.35, Math.cos(yaw) * Math.cos(pitch) * dist];
      const aspect = canvas.width / canvas.height;
      const view = lookAt(eye, [0, 0.35, 0], [0, 1, 0]);
      // Slide the model sideways in clip space so copy has room.
      const proj = perspective(0.8, aspect, 0.1, 30);
      proj[8] = offsetX;
      const mvp = mul(proj, view);
      const build = Math.min(1, Math.max(0, (p - 0.2) / 0.3));

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE, gl.ONE, gl.ONE);

      gl.useProgram(lineProg);
      gl.uniformMatrix4fv(L.mvp, false, mvp);
      gl.uniform1f(L.time, time);
      gl.uniform1f(L.build, build);
      gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
      gl.enableVertexAttribArray(L.pos);
      gl.vertexAttribPointer(L.pos, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
      gl.drawElements(gl.LINES, idx.length, gl.UNSIGNED_SHORT, 0);

      gl.useProgram(ptProg);
      gl.uniformMatrix4fv(P.mvp, false, mvp);
      gl.uniform1f(P.time, time);
      gl.uniform1f(P.p, p);
      gl.uniform1f(P.scale, canvas.height * 0.9);
      gl.bindBuffer(gl.ARRAY_BUFFER, seedBuf);
      gl.enableVertexAttribArray(P.seed);
      gl.vertexAttribPointer(P.seed, 4, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, nodeBuf);
      gl.enableVertexAttribArray(P.node);
      gl.vertexAttribPointer(P.node, 3, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.POINTS, 0, PARTICLES);

      if (!readyFired) { readyFired = true; onReady?.(); }
    };

    const loop = (now: number) => {
      if (visible && tabVisible) draw(now);
      raf = requestAnimationFrame(loop);
    };

    if (still) {
      draw(performance.now());
      const onResize = () => draw(performance.now());
      window.addEventListener('resize', onResize);
      return () => window.removeEventListener('resize', onResize);
    }

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 });
    io.observe(canvas);
    const onVis = () => { tabVisible = !document.hidden; };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointerX = ((e.clientX - r.left) / r.width - 0.5) * 2;
      pointerY = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    const onLost = (e: Event) => { e.preventDefault(); lost = true; cancelAnimationFrame(raf); onFail?.(); };
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('pointermove', onMove, { passive: true });
    canvas.addEventListener('webglcontextlost', onLost);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('webglcontextlost', onLost);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [still, offsetX, dolly]);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} style={{ width: '100%', height: '100%', display: 'block' }} />;
};

export default SummitScene;
