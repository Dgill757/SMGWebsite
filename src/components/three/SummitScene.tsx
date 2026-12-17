import React, { useEffect, useRef } from 'react';

/**
 * The Summit terrain: a live model of a roofing business, drawn with raw WebGL so no 3D library ships to visitors.
 *
 *   The mountain is the business. The trail up it is the customer journey:
 *   calls answered, leads followed up, estimates won, reviews collected, cash collected, then the summit.
 *   A missed call is a pit in the ridge (amber). The voice AI fills the pits, the trail lights up and the ridge climbs.
 *
 * Inputs (read every frame from paramsRef, so React never re-renders):
 *   progress  scroll progress of the story, 0..1 (drives the camera fly-through in `story` mode)
 *   leak      how deep the missed call pits are, 0..1
 *   fill      how much of the leak has been recovered, 0..1 (pits fill, trail lights up)
 *   peak      summit height multiplier, about 0.8 to 1.5 (the calculator drives this with recovered revenue)
 *
 * Rendering: depth tested lit terrain fill, wireframe, trail ribbon, summit beam, glow sprites, then a half resolution
 * gaussian bloom. Pauses off screen and in hidden tabs. `still` draws one finished frame.
 */

export interface SceneParams {
  progress: number;
  leak: number;
  fill: number;
  peak: number;
}
export type SceneMode = 'hero' | 'story' | 'tile';
export interface SceneLabel {
  text: string;
  t: number;
}

interface Props {
  mode: SceneMode;
  paramsRef?: React.MutableRefObject<Partial<SceneParams>>;
  still?: boolean;
  /** Shifts the model sideways in clip space so copy has room (negative moves it right). */
  offsetX?: number;
  labels?: SceneLabel[];
  onReady?: () => void;
  onFail?: () => void;
}

const N = 56;
const EXTENT = 1.35;
const VCOUNT = (N + 1) * (N + 1);
const TRAIL_PTS = 96;
const PIT_T = [0.25, 0.43, 0.61, 0.78];
export const CHECKPOINTS = [0.16, 0.34, 0.52, 0.7, 0.86];

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
// Keyframes at equal steps along the story (0, .2, .4, .6, .8, 1), eased between.
const kf = (arr: number[], p: number) => {
  const f = clamp01(p) * (arr.length - 1);
  const i = Math.min(arr.length - 2, Math.floor(f));
  const u = f - i;
  const e = u * u * (3 - 2 * u);
  return arr[i] * (1 - e) + arr[i + 1] * e;
};
const K_OUT = [0.95, 0.36, 0.62, 0.32, 0.8, 0.5];
const K_UP = [0.9, 0.2, 0.46, 0.15, 0.72, 0.42];
const K_SWING = [0.38, -0.2, 0.26, -0.34, 0.16, 0];
const K_FOV = [0.94, 0.68, 0.8, 0.64, 0.78, 0.86];
const K_ROLL = [0, 0.05, -0.04, 0.06, -0.03, 0];

function baseHeight(x: number, z: number) {
  const g = (cx: number, cz: number, a: number, s: number) => a * Math.exp(-((x - cx) ** 2 + (z - cz) ** 2) / s);
  const hills =
    g(0, 0, 1.0, 0.2) +
    g(0.72, -0.3, 0.52, 0.12) +
    g(-0.78, 0.18, 0.46, 0.14) +
    g(0.12, -0.82, 0.38, 0.1) +
    g(-0.35, 0.75, 0.28, 0.1);
  // Ridges and gullies radiating from the summit (a curved arete pattern), faded out at the summit itself so the peak stays put.
  const r = Math.hypot(x, z);
  const c = Math.abs(Math.sin(Math.atan2(z, x) * 3 + r * 3.2));
  const arete = ((1 - c) * (1 - c) - 0.35) * smooth(0.08, 0.5, r);
  return (
    hills * (1 + 0.3 * arete) +
    0.022 * Math.sin(x * 9.3 + z * 2.1) * Math.cos(z * 8.7) +
    0.012 * Math.sin(x * 21 + z * 17)
  );
}

/** Trail ground position (x, z) for t in 0..1. Winds around the peak and ends on it. */
function trailXZ(t: number): [number, number] {
  const a = 2.45 - t * 4.7;
  const r = 1.22 * Math.pow(1 - t, 1.05) + 0.015 + 0.028 * Math.sin(t * 24) * (1 - t);
  return [Math.cos(a) * r, Math.sin(a) * r];
}
function pitXZ(i: number): [number, number] {
  const [x, z] = trailXZ(PIT_T[i]);
  return [x * 1.09, z * 1.09];
}

const VS_FILL = `
attribute vec3 a_pos;
attribute vec3 a_nrm;
attribute float a_leak;
uniform mat4 u_mvp;
uniform vec3 u_eye;
varying vec3 v_n;
varying float v_h;
varying float v_leak;
varying float v_r;
varying float v_d;
varying vec2 v_p;
void main(){
  v_n = a_nrm; v_h = a_pos.y; v_leak = a_leak; v_r = length(a_pos.xz); v_d = length(a_pos - u_eye); v_p = a_pos.xz;
  gl_Position = u_mvp * vec4(a_pos, 1.0);
}`;
const FS_FILL = `
precision mediump float;
varying vec3 v_n;
varying float v_h;
varying float v_leak;
varying float v_r;
varying float v_d;
varying vec2 v_p;
uniform vec3 u_light;
uniform float u_sweep;
uniform float u_sweepK;
void main(){
  vec3 n = normalize(v_n);
  float d = max(dot(n, u_light), 0.0);
  float rim = pow(1.0 - max(n.y, 0.0), 2.0);
  vec3 col = vec3(0.045, 0.072, 0.125);
  col += vec3(0.10, 0.20, 0.36) * d;
  col += vec3(0.30, 0.48, 0.66) * rim * 0.20;
  col += vec3(0.30, 0.42, 0.56) * smoothstep(0.62, 1.1, v_h) * (0.25 + d) * 0.55;
  col = mix(col, vec3(0.62, 0.34, 0.04), clamp(v_leak * 1.5, 0.0, 0.9));
  // light sweep: a soft cyan band that rolls across the ridge once per beat
  float sw = exp(-pow((dot(v_p, vec2(0.8, 0.6)) - u_sweep) * 3.2, 2.0));
  col += vec3(0.08, 0.50, 0.86) * sw * u_sweepK * (0.3 + d) * 0.55;
  // depth: far terrain sinks into blue haze, near terrain stays crisp
  col = mix(col, vec3(0.045, 0.12, 0.25), smoothstep(2.4, 6.5, v_d) * 0.55);
  float fade = smoothstep(2.0, 0.85, v_r) * smoothstep(9.0, 3.0, v_d);
  gl_FragColor = vec4(col * fade, 0.95 * fade);
}`;

const VS_LINES = `
attribute vec3 a_pos;
attribute vec3 a_nrm;
attribute float a_leak;
uniform mat4 u_mvp;
uniform float u_time;
uniform float u_build;
uniform vec3 u_eye;
varying float v_a;
varying float v_h;
varying float v_leak;
void main(){
  v_h = a_pos.y;
  v_leak = a_leak;
  float r = length(a_pos.xz);
  float ring = fract(u_time * 0.1);
  float pulse = smoothstep(0.2, 0.0, abs(r / 1.6 - ring)) * u_build;
  vec3 p = a_pos;
  p.y += pulse * 0.025;
  float fade = smoothstep(1.9, 0.5, r);
  float relief = 0.4 + 1.5 * (1.0 - a_nrm.y) + 0.5 * smoothstep(0.2, 1.0, a_pos.y);
  v_a = ((0.07 + 0.42 * u_build) * relief * fade + pulse * 0.5) * smoothstep(8.5, 2.6, length(a_pos - u_eye));
  gl_Position = u_mvp * vec4(p, 1.0);
}`;
const FS_LINES = `
precision mediump float;
varying float v_a;
varying float v_h;
varying float v_leak;
void main(){
  vec3 base = vec3(0.20, 0.46, 0.88);
  vec3 hi = vec3(0.50, 0.84, 0.95);
  vec3 c = mix(base, hi, smoothstep(0.1, 1.05, v_h));
  c = mix(c, vec3(1.0, 0.62, 0.10), clamp(v_leak * 1.6, 0.0, 1.0));
  gl_FragColor = vec4(c, v_a);
}`;

const VS_TRI = `
attribute vec3 a_pos;
attribute vec4 a_col;
uniform mat4 u_mvp;
varying vec4 v_col;
void main(){ v_col = a_col; gl_Position = u_mvp * vec4(a_pos, 1.0); }`;
const FS_TRI = `
precision mediump float;
varying vec4 v_col;
void main(){ gl_FragColor = v_col; }`;

const VS_SPR = `
attribute vec3 a_pos;
attribute vec4 a_col;
attribute float a_size;
uniform mat4 u_mvp;
uniform float u_scale;
varying vec4 v_col;
void main(){
  vec4 clip = u_mvp * vec4(a_pos, 1.0);
  gl_Position = clip;
  gl_PointSize = clamp(a_size * u_scale / clip.w, 1.0, 140.0);
  v_col = a_col;
}`;
const FS_SPR = `
precision mediump float;
varying vec4 v_col;
void main(){
  float r = length(gl_PointCoord - 0.5) * 2.0;
  if (r > 1.0) discard;
  float soft = pow(1.0 - r, 2.0);
  gl_FragColor = vec4(v_col.rgb, v_col.a * soft);
}`;

const VS_Q = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main(){ v_uv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 0.0, 1.0); }`;
const FS_BLUR = `
precision mediump float;
uniform sampler2D u_tex;
uniform vec2 u_dir;
varying vec2 v_uv;
void main(){
  vec4 s = texture2D(u_tex, v_uv) * 0.227027;
  s += texture2D(u_tex, v_uv + u_dir * 1.3846) * 0.316216;
  s += texture2D(u_tex, v_uv - u_dir * 1.3846) * 0.316216;
  s += texture2D(u_tex, v_uv + u_dir * 3.2308) * 0.070270;
  s += texture2D(u_tex, v_uv - u_dir * 3.2308) * 0.070270;
  gl_FragColor = s;
}`;
const FS_COPY = `
precision mediump float;
uniform sampler2D u_tex;
uniform float u_k;
varying vec2 v_uv;
void main(){ gl_FragColor = texture2D(u_tex, v_uv) * u_k; }`;

type M4 = Float32Array;
// Matrices are written into preallocated arrays so a frame allocates nothing.
function perspective(o: M4, fovy: number, aspect: number, near: number, far: number): M4 {
  const f = 1 / Math.tan(fovy / 2);
  o.fill(0);
  o[0] = f / aspect; o[5] = f; o[10] = (far + near) / (near - far); o[11] = -1; o[14] = (2 * far * near) / (near - far);
  return o;
}
function lookAt(o: M4, e: number[], c: number[], up: number[]): M4 {
  let zx = e[0] - c[0], zy = e[1] - c[1], zz = e[2] - c[2];
  let l = Math.hypot(zx, zy, zz); zx /= l; zy /= l; zz /= l;
  let xx = up[1] * zz - up[2] * zy, xy = up[2] * zx - up[0] * zz, xz = up[0] * zy - up[1] * zx;
  l = Math.hypot(xx, xy, xz); xx /= l; xy /= l; xz /= l;
  const yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx;
  o.fill(0);
  o[0] = xx; o[1] = yx; o[2] = zx; o[4] = xy; o[5] = yy; o[6] = zy; o[8] = xz; o[9] = yz; o[10] = zz;
  o[12] = -(xx * e[0] + xy * e[1] + xz * e[2]);
  o[13] = -(yx * e[0] + yy * e[1] + yz * e[2]);
  o[14] = -(zx * e[0] + zy * e[1] + zz * e[2]);
  o[15] = 1;
  return o;
}
function mul(o: M4, a: M4, b: M4): M4 {
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 4; j++)
      o[j * 4 + i] = a[i] * b[j * 4] + a[4 + i] * b[j * 4 + 1] + a[8 + i] * b[j * 4 + 2] + a[12 + i] * b[j * 4 + 3];
  return o;
}
function project(m: M4, x: number, y: number, z: number): [number, number, number] {
  const cx = m[0] * x + m[4] * y + m[8] * z + m[12];
  const cy = m[1] * x + m[5] * y + m[9] * z + m[13];
  const cw = m[3] * x + m[7] * y + m[11] * z + m[15];
  return [cx / cw, cy / cw, cw];
}

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader');
  return s;
}
function program(gl: WebGLRenderingContext, vs: string, fs: string, attribs: string[]) {
  const p = gl.createProgram()!;
  gl.attachShader(p, compile(gl, gl.VERTEX_SHADER, vs));
  gl.attachShader(p, compile(gl, gl.FRAGMENT_SHADER, fs));
  attribs.forEach((a, i) => gl.bindAttribLocation(p, i, a));
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('link');
  return p;
}

interface Target {
  fb: WebGLFramebuffer;
  tex: WebGLTexture;
  rb: WebGLRenderbuffer | null;
  w: number;
  h: number;
}
function makeTarget(gl: WebGLRenderingContext, w: number, h: number, depth: boolean): Target | null {
  const tex = gl.createTexture()!;
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const fb = gl.createFramebuffer()!;
  gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
  let rb: WebGLRenderbuffer | null = null;
  if (depth) {
    rb = gl.createRenderbuffer()!;
    gl.bindRenderbuffer(gl.RENDERBUFFER, rb);
    gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, w, h);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, rb);
  }
  const ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  if (!ok) return null;
  return { fb, tex, rb, w, h };
}
function freeTarget(gl: WebGLRenderingContext, t: Target | null) {
  if (!t) return;
  gl.deleteFramebuffer(t.fb);
  gl.deleteTexture(t.tex);
  if (t.rb) gl.deleteRenderbuffer(t.rb);
}

const SummitScene: React.FC<Props> = ({ mode, paramsRef, still, offsetX = 0, labels, onReady, onFail }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mounted = useRef(false);
  // Read each frame, so changing it (the hero tracks the viewport width) never rebuilds the GL resources.
  const offsetRef = useRef(offsetX);
  offsetRef.current = offsetX;

  // The effect below re-runs when mode or offsetX change, on the same canvas. Losing the context there would blank
  // the scene, so the context is only released when the component is really gone (checked one tick later, which also
  // survives React strict mode's mount, unmount, mount).
  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const releaseContext = () => {
      window.setTimeout(() => {
        if (!mounted.current) canvas.getContext('webgl')?.getExtension('WEBGL_lose_context')?.loseContext();
      }, 0);
    };
    const gl = canvas.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'low-power', premultipliedAlpha: true });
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

    let fillProg: WebGLProgram, lineProg: WebGLProgram, triProg: WebGLProgram, sprProg: WebGLProgram, blurProg: WebGLProgram, copyProg: WebGLProgram;
    try {
      fillProg = program(gl, VS_FILL, FS_FILL, ['a_pos', 'a_nrm', 'a_leak']);
      lineProg = program(gl, VS_LINES, FS_LINES, ['a_pos', 'a_nrm', 'a_leak']);
      triProg = program(gl, VS_TRI, FS_TRI, ['a_pos', 'a_col']);
      sprProg = program(gl, VS_SPR, FS_SPR, ['a_pos', 'a_col', 'a_size']);
      blurProg = program(gl, VS_Q, FS_BLUR, ['a_pos']);
      copyProg = program(gl, VS_Q, FS_COPY, ['a_pos']);
    } catch {
      onFail?.();
      return;
    }

    // ---- static index buffers
    const lineIdx: number[] = [];
    const triIdx: number[] = [];
    for (let i = 0; i <= N; i++)
      for (let j = 0; j <= N; j++) {
        const a = i * (N + 1) + j;
        if (j < N) lineIdx.push(a, a + 1);
        if (i < N) lineIdx.push(a, a + N + 1);
        if (i < N && j < N) triIdx.push(a, a + 1, a + N + 1, a + 1, a + N + 2, a + N + 1);
      }
    const lineIbo = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, lineIbo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(lineIdx), gl.STATIC_DRAW);
    const triIbo = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, triIbo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(triIdx), gl.STATIC_DRAW);

    // ---- dynamic buffers
    const terrain = new Float32Array(VCOUNT * 7);
    const heights = new Float32Array(VCOUNT);
    const terrainVbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, terrainVbo);
    gl.bufferData(gl.ARRAY_BUFFER, terrain.byteLength, gl.DYNAMIC_DRAW);

    const MAX_RIBBON = TRAIL_PTS * 2 + 16;
    const ribbon = new Float32Array(MAX_RIBBON * 7); // pos3 + col4
    const ribbonVbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, ribbonVbo);
    gl.bufferData(gl.ARRAY_BUFFER, ribbon.byteLength, gl.DYNAMIC_DRAW);

    const MAX_SPR = 420;
    const sprites = new Float32Array(MAX_SPR * 8); // pos3 + col4 + size
    const sprVbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, sprVbo);
    gl.bufferData(gl.ARRAY_BUFFER, sprites.byteLength, gl.DYNAMIC_DRAW);

    const quad = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const U = (p: WebGLProgram, n: string) => gl.getUniformLocation(p, n);
    const uFill = { mvp: U(fillProg, 'u_mvp'), eye: U(fillProg, 'u_eye'), light: U(fillProg, 'u_light'), sweep: U(fillProg, 'u_sweep'), sweepK: U(fillProg, 'u_sweepK') };
    const uLine = { mvp: U(lineProg, 'u_mvp'), time: U(lineProg, 'u_time'), build: U(lineProg, 'u_build'), eye: U(lineProg, 'u_eye') };
    const uTri = { mvp: U(triProg, 'u_mvp') };
    const uSpr = { mvp: U(sprProg, 'u_mvp'), scale: U(sprProg, 'u_scale') };
    const uBlur = { tex: U(blurProg, 'u_tex'), dir: U(blurProg, 'u_dir') };
    const uCopy = { tex: U(copyProg, 'u_tex'), k: U(copyProg, 'u_k') };

    const setAttribs = (n: number) => {
      for (let i = 0; i < 4; i++) {
        if (i < n) gl.enableVertexAttribArray(i);
        else gl.disableVertexAttribArray(i);
      }
    };

    // ---- bloom targets
    let scene: Target | null = null;
    let blurA: Target | null = null;
    let blurB: Target | null = null;
    let bloomOK = true;
    const ensureTargets = (w: number, h: number) => {
      if (!bloomOK) return;
      if (scene && scene.w === w && scene.h === h) return;
      freeTarget(gl, scene); freeTarget(gl, blurA); freeTarget(gl, blurB);
      const hw = Math.max(2, Math.floor(w / 2));
      const hh = Math.max(2, Math.floor(h / 2));
      scene = makeTarget(gl, w, h, true);
      blurA = makeTarget(gl, hw, hh, false);
      blurB = makeTarget(gl, hw, hh, false);
      if (!scene || !blurA || !blurB) { bloomOK = false; scene = blurA = blurB = null; }
    };

    // ---- state (smoothed so the camera and terrain move like film, not like a slider)
    const st = { p: 0, leakShown: 0.7, fillShown: 0, peakShown: 1 };
    let lastKey = '';
    const trailPos = new Float32Array(TRAIL_PTS * 3);
    const trailNrm = new Float32Array(TRAIL_PTS * 2);
    const pitFill = [0, 0, 0, 0];
    const hAt = (x: number, z: number, climb: number, leak: number) => {
      let h = baseHeight(x, z) * climb;
      for (let i = 0; i < 4; i++) {
        const [px, pz] = pitXZ(i);
        const d2 = (x - px) ** 2 + (z - pz) ** 2;
        h -= leak * (1 - pitFill[i]) * 0.17 * Math.exp(-d2 / 0.0048);
      }
      return h;
    };

    const rebuild = (climb: number, leak: number) => {
      for (let i = 0; i <= N; i++)
        for (let j = 0; j <= N; j++) {
          const x = -EXTENT + (2 * EXTENT * i) / N;
          const z = -EXTENT + (2 * EXTENT * j) / N;
          heights[i * (N + 1) + j] = hAt(x, z, climb, leak);
        }
      const dx = (2 * EXTENT) / N;
      for (let i = 0; i <= N; i++)
        for (let j = 0; j <= N; j++) {
          const k = i * (N + 1) + j;
          const hl = heights[Math.max(0, i - 1) * (N + 1) + j];
          const hr = heights[Math.min(N, i + 1) * (N + 1) + j];
          const hd = heights[i * (N + 1) + Math.max(0, j - 1)];
          const hu = heights[i * (N + 1) + Math.min(N, j + 1)];
          const nx = hl - hr, nz = hd - hu, ny = 2 * dx;
          const nl = Math.hypot(nx, ny, nz);
          const x = -EXTENT + dx * i;
          const z = -EXTENT + dx * j;
          let leakAmt = 0;
          for (let q = 0; q < 4; q++) {
            const [px, pz] = pitXZ(q);
            leakAmt += (1 - pitFill[q]) * leak * Math.exp(-((x - px) ** 2 + (z - pz) ** 2) / 0.0075);
          }
          const o = k * 7;
          terrain[o] = x; terrain[o + 1] = heights[k]; terrain[o + 2] = z;
          terrain[o + 3] = nx / nl; terrain[o + 4] = ny / nl; terrain[o + 5] = nz / nl;
          terrain[o + 6] = Math.min(1, leakAmt);
        }
      gl.bindBuffer(gl.ARRAY_BUFFER, terrainVbo);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, terrain);

      for (let i = 0; i < TRAIL_PTS; i++) {
        const t = i / (TRAIL_PTS - 1);
        const [x, z] = trailXZ(t);
        trailPos[i * 3] = x; trailPos[i * 3 + 2] = z;
        trailPos[i * 3 + 1] = hAt(x, z, climb, leak) + 0.022;
      }
      for (let i = 0; i < TRAIL_PTS; i++) {
        const a = Math.max(0, i - 1), b = Math.min(TRAIL_PTS - 1, i + 1);
        const tx = trailPos[b * 3] - trailPos[a * 3];
        const tz = trailPos[b * 3 + 2] - trailPos[a * 3 + 2];
        const l = Math.hypot(tx, tz) || 1;
        trailNrm[i * 2] = -tz / l; trailNrm[i * 2 + 1] = tx / l;
      }
    };
    const trailAt = (t: number): [number, number, number] => {
      const f = clamp01(t) * (TRAIL_PTS - 1);
      const i = Math.min(TRAIL_PTS - 2, Math.floor(f));
      const u = f - i;
      return [
        trailPos[i * 3] * (1 - u) + trailPos[(i + 1) * 3] * u,
        trailPos[i * 3 + 1] * (1 - u) + trailPos[(i + 1) * 3 + 1] * u,
        trailPos[i * 3 + 2] * (1 - u) + trailPos[(i + 1) * 3 + 2] * u,
      ];
    };

    // deterministic ambient particles
    let seed = 1337;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    const dust = Array.from({ length: 80 }, () => ({ x: (rnd() * 2 - 1) * 1.5, y: rnd() * 1.6, z: (rnd() * 2 - 1) * 1.5, s: rnd(), ph: rnd() * 6.28 }));
    const flow = Array.from({ length: 64 }, () => ({ o: rnd(), sp: 0.05 + rnd() * 0.06, w: (rnd() - 0.5) * 0.05 }));
    const drops = Array.from({ length: 48 }, (_, i) => ({ pit: i % 4, o: rnd(), sp: 0.16 + rnd() * 0.12, dx: (rnd() - 0.5) * 0.1, dz: (rnd() - 0.5) * 0.1 }));

    // Size is cached by a ResizeObserver, so no layout is read inside the frame loop.
    let cssW = canvas.clientWidth || 2;
    let cssH = canvas.clientHeight || 2;
    const resize = () => {
      // bloom renders three full targets, so cap the pixel ratio lower when it is on
      const dpr = Math.min(window.devicePixelRatio || 1, bloomOK ? 1.25 : 1.5);
      const w = Math.max(2, Math.floor(cssW * dpr));
      const h = Math.max(2, Math.floor(cssH * dpr));
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      return [w, h] as const;
    };
    const proj = new Float32Array(16);
    const view = new Float32Array(16);
    const mvp = new Float32Array(16);
    const upv = [0, 1, 0];
    const eye = [0, 0, 0];
    const look = [0, 0, 0];

    const t0 = performance.now();
    const draw = (now: number) => {
      if (lost) return;
      const [W, H] = resize();
      ensureTargets(W, H);
      const time = still ? 7 : (now - t0) / 1000;

      // ---- resolve inputs for this mode
      const ext = paramsRef?.current ?? {};
      let tgtP = ext.progress ?? 0;
      let tgtLeak = ext.leak ?? 0.7;
      let tgtFill = ext.fill ?? 0;
      let tgtPeak = ext.peak ?? 1;
      if (mode === 'story') {
        tgtLeak = 1;
        tgtFill = smooth(0.3, 0.72, tgtP);
        tgtPeak = (ext.peak ?? 1) * (0.84 + 0.3 * smooth(0.55, 0.95, tgtP));
      } else if (mode === 'hero') {
        tgtP = 0.5;
        tgtLeak = 0.62;
        // With no params the ridge breathes on its own. When the page passes fill/peak (the voice call state), those win
        // and only a gentle swell rides on top.
        tgtFill = still ? (ext.fill ?? 0.9) : ext.fill !== undefined ? clamp01(ext.fill + 0.08 * Math.sin(time * 0.28 - 1.2)) : 0.5 + 0.42 * Math.sin(time * 0.28 - 1.2);
        tgtPeak = ext.peak ?? 1;
      }
      if (still && mode === 'story') { tgtP = 1; tgtFill = 1; tgtPeak = 1.12 * (ext.peak ?? 1); }
      const k = still ? 1 : 0.1;
      st.p += (tgtP - st.p) * k;
      st.leakShown += (tgtLeak - st.leakShown) * k;
      st.fillShown += (tgtFill - st.fillShown) * k;
      st.peakShown += (tgtPeak - st.peakShown) * k;
      const key = [st.leakShown, st.fillShown, st.peakShown].map((v) => v.toFixed(3)).join('|');
      if (key !== lastKey) {
        lastKey = key;
        for (let i = 0; i < 4; i++) pitFill[i] = smooth(i * 0.18, i * 0.18 + 0.46, st.fillShown);
        rebuild(st.peakShown, st.leakShown);
      }
      const lit = st.fillShown * 1.04;
      const beacon = smooth(0.86, 1.0, st.fillShown);

      // The hero follows the cursor closely enough that visitors connect it to their hand.
      const follow = mode === 'hero' ? 0.085 : 0.05;
      smoothX += (pointerX - smoothX) * follow;
      smoothY += (pointerY - smoothY) * follow;

      // ---- camera: five shots, one per beat of the story, each with its own height, side, lens and roll
      const aspect = W / H;
      const intro = still ? 1 : smooth(0, 3.2, time); // slow push-in when the scene first appears
      let fov = 0.8;
      let roll = 0;
      let sweep = -1.7 + 3.4 * ((time * 0.07) % 1);
      let sweepK = 0.5;
      if (mode === 'story') {
        const p = st.p;
        const beatPhase = (p * 5) % 1;
        const tc = Math.min(0.86, p);
        const a = trailAt(Math.max(0, tc - 0.2));
        const b = trailAt(Math.min(1, tc + 0.1));
        const ol = Math.hypot(a[0], a[2]) || 1;
        const out = kf(K_OUT, p);
        const up = kf(K_UP, p);
        const sw = kf(K_SWING, p) + smoothX * 0.25;
        const ox = (a[0] / ol) * out, oz = (a[2] / ol) * out;
        const cs = Math.cos(sw), sn = Math.sin(sw);
        const fx = a[0] + ox * cs - oz * sn + Math.sin(time * 0.6) * 0.008;
        const fy = a[1] + up + Math.sin(time * 0.45) * 0.01;
        const fz = a[2] + ox * sn + oz * cs;
        const pull = smooth(0.72, 1.0, p);
        const wx = Math.sin(0.7 + smoothX * 0.3) * 3.5, wz = Math.cos(0.7 + smoothX * 0.3) * 3.5;
        eye[0] = fx * (1 - pull) + wx * pull; eye[1] = fy * (1 - pull) + 1.5 * pull; eye[2] = fz * (1 - pull) + wz * pull;
        look[0] = b[0] * (1 - pull); look[1] = b[1] * (1 - pull) + 0.78 * st.peakShown * pull; look[2] = b[2] * (1 - pull);
        fov = kf(K_FOV, p) + 0.05 * Math.exp(-beatPhase * 7); // a small lens breath at every cut
        roll = kf(K_ROLL, p);
        // scene-to-scene: a light sweep rolls across the ridge once per beat, then lets go
        sweep = -1.7 + 3.4 * smooth(0, 0.6, beatPhase);
        sweepK = 1 - smooth(0.6, 0.8, beatPhase);
      } else {
        // A held angle with a slow drift, steered by the pointer (hero), instead of an endless spin.
        const hero = mode === 'hero';
        const yaw = hero ? 0.5 + (still ? 0 : Math.sin(time * 0.08) * 0.12) + smoothX * 0.6 : (still ? 0.5 : time * 0.05) + smoothX * 0.35;
        const pitch = hero ? 0.46 - smoothY * 0.16 : 0.5 - smoothY * 0.08;
        const base = mode === 'tile' ? 3.5 : 3.8;
        const dist = base * (1.28 - 0.28 * intro) + (still ? 0 : Math.sin(time * 0.17) * 0.18);
        eye[0] = Math.sin(yaw) * Math.cos(pitch) * dist;
        eye[1] = Math.sin(pitch) * dist + 0.35;
        eye[2] = Math.cos(yaw) * Math.cos(pitch) * dist;
        look[0] = 0; look[1] = 0.35 + (st.peakShown - 1) * 0.3 + (still ? 0 : Math.sin(time * 0.11) * 0.04); look[2] = 0;
        fov = mode === 'hero' ? 0.88 - 0.08 * intro : 0.8;
      }
      upv[0] = Math.sin(roll); upv[1] = Math.cos(roll);
      perspective(proj, fov, aspect, 0.05, 30);
      proj[8] = offsetRef.current;
      lookAt(view, eye, look, upv);
      mul(mvp, proj, view);
      const build = Math.min(1, 0.3 + st.fillShown * 0.7);

      // ---- ribbon + beam
      let rv = 0;
      const put = (x: number, y: number, z: number, r: number, g: number, b: number, a: number) => {
        const o = rv * 7;
        ribbon[o] = x; ribbon[o + 1] = y; ribbon[o + 2] = z; ribbon[o + 3] = r; ribbon[o + 4] = g; ribbon[o + 5] = b; ribbon[o + 6] = a;
        rv++;
      };
      const wTrail = 0.02;
      for (let i = 0; i < TRAIL_PTS; i++) {
        const t = i / (TRAIL_PTS - 1);
        const on = t <= lit ? 1 : 0;
        const edge = 1 - smooth(lit - 0.05, lit + 0.01, t);
        const a = on ? 0.9 * edge + 0.1 : 0.16;
        const r = on ? 0.2 : 0.55, g = on ? 0.95 : 0.7, b = on ? 1 : 0.95;
        const nx = trailNrm[i * 2] * wTrail, nz = trailNrm[i * 2 + 1] * wTrail;
        put(trailPos[i * 3] - nx, trailPos[i * 3 + 1], trailPos[i * 3 + 2] - nz, r, g, b, a);
        put(trailPos[i * 3] + nx, trailPos[i * 3 + 1], trailPos[i * 3 + 2] + nz, r, g, b, a);
      }
      const ribbonCount = rv;
      const sx = 0, sz = 0, sy = trailPos[(TRAIL_PTS - 1) * 3 + 1];
      const beamH = 0.9 * beacon;
      const bw = 0.022;
      const beamStart = rv;
      const quadVerts = (ax: number, az: number) => {
        put(sx - ax * bw, sy, sz - az * bw, 0.2, 0.9, 1, 0.7 * beacon);
        put(sx + ax * bw, sy, sz + az * bw, 0.2, 0.9, 1, 0.7 * beacon);
        put(sx - ax * bw, sy + beamH, sz - az * bw, 0.2, 0.9, 1, 0);
        put(sx + ax * bw, sy + beamH, sz + az * bw, 0.2, 0.9, 1, 0);
      };
      quadVerts(1, 0);
      quadVerts(0, 1);
      gl.bindBuffer(gl.ARRAY_BUFFER, ribbonVbo);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, ribbon.subarray(0, rv * 7));

      // ---- sprites
      let sv = 0;
      const spr = (x: number, y: number, z: number, size: number, r: number, g: number, b: number, a: number) => {
        if (sv >= MAX_SPR) return;
        const o = sv * 8;
        sprites[o] = x; sprites[o + 1] = y; sprites[o + 2] = z; sprites[o + 3] = r; sprites[o + 4] = g; sprites[o + 5] = b; sprites[o + 6] = a; sprites[o + 7] = size;
        sv++;
      };
      for (const d of dust) {
        const tw = 0.5 + 0.5 * Math.sin(time * 0.6 + d.ph);
        spr(d.x, d.y + Math.sin(time * 0.2 + d.ph) * 0.03, d.z, 0.012 + d.s * 0.012, 0.6, 0.8, 1, 0.12 + 0.2 * tw);
      }
      // missed calls: amber drops falling into the pits
      for (const d of drops) {
        const amt = st.leakShown * (1 - pitFill[d.pit]);
        if (amt < 0.03) continue;
        const [px, pz] = pitXZ(d.pit);
        const u = (d.o + time * d.sp) % 1;
        const hp = hAt(px, pz, st.peakShown, st.leakShown);
        spr(px + d.dx * (1 - u), hp + 0.02 + (1 - u) * (1 - u) * 0.9, pz + d.dz * (1 - u), 0.02, 1, 0.65, 0.12, amt * Math.min(1, u * 5) * (1 - u * 0.4));
      }
      // revenue climbing the trail
      for (const f of flow) {
        if (lit < 0.04) break;
        const u = (f.o + time * f.sp) % 1;
        const t = u * Math.min(1, lit);
        const [x, y, z] = trailAt(t);
        const n = Math.min(TRAIL_PTS - 1, Math.round(t * (TRAIL_PTS - 1)));
        spr(x + trailNrm[n * 2] * f.w, y + 0.018 + Math.sin(time * 3 + f.o * 30) * 0.006, z + trailNrm[n * 2 + 1] * f.w, 0.026, 0.1, 0.92, 1, 0.9 * Math.min(1, lit * 3));
      }
      // checkpoints
      const cpScreen: { x: number; y: number; on: boolean }[] = [];
      for (const t of CHECKPOINTS) {
        const [x, y, z] = trailAt(t);
        const on = lit >= t;
        const pulse = 0.5 + 0.5 * Math.sin(time * 2.4 + t * 9);
        if (on) {
          spr(x, y + 0.02, z, 0.12 + pulse * 0.02, 0.0, 0.78, 1, 0.34);
          spr(x, y + 0.02, z, 0.042, 0.8, 1, 1, 1);
        } else {
          spr(x, y + 0.02, z, 0.03, 0.55, 0.68, 0.95, 0.65);
        }
        const [px, py, pw] = project(mvp, x, y + 0.03, z);
        cpScreen.push({ x: px, y: py, on: on && pw > 0 });
      }
      spr(sx, sy + 0.02, sz, 0.22 + beacon * 0.12, 0.0, 0.78, 1, 0.12 + 0.32 * beacon);
      spr(sx, sy + 0.02, sz, 0.05 + beacon * 0.02, 0.9, 1, 1, 0.5 + 0.5 * beacon);
      const summitScreen = project(mvp, sx, sy + 0.05, sz);
      gl.bindBuffer(gl.ARRAY_BUFFER, sprVbo);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, sprites.subarray(0, sv * 8));

      // ---- render
      const target = bloomOK && scene ? scene.fb : null;
      gl.bindFramebuffer(gl.FRAMEBUFFER, target);
      gl.viewport(0, 0, W, H);
      gl.clearColor(0, 0, 0, 0);
      gl.clearDepth(1);
      gl.depthMask(true);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST);
      gl.depthFunc(gl.LEQUAL);

      // 1. lit terrain fill
      gl.enable(gl.BLEND);
      gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.enable(gl.POLYGON_OFFSET_FILL);
      gl.polygonOffset(1.5, 1.5);
      gl.useProgram(fillProg);
      gl.uniformMatrix4fv(uFill.mvp, false, mvp);
      gl.uniform3f(uFill.eye, eye[0], eye[1], eye[2]);
      gl.uniform3f(uFill.light, 0.45 + (mode === 'hero' ? smoothX * 0.35 : 0), 0.72, 0.52 - (mode === 'hero' ? smoothY * 0.25 : 0));
      gl.uniform1f(uFill.sweep, sweep);
      gl.uniform1f(uFill.sweepK, sweepK);
      gl.bindBuffer(gl.ARRAY_BUFFER, terrainVbo);
      setAttribs(3);
      gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 28, 0);
      gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 28, 12);
      gl.vertexAttribPointer(2, 1, gl.FLOAT, false, 28, 24);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, triIbo);
      gl.drawElements(gl.TRIANGLES, triIdx.length, gl.UNSIGNED_SHORT, 0);
      gl.disable(gl.POLYGON_OFFSET_FILL);

      // 2. wireframe
      gl.depthMask(false);
      gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE, gl.ONE, gl.ONE);
      gl.useProgram(lineProg);
      gl.uniformMatrix4fv(uLine.mvp, false, mvp);
      gl.uniform1f(uLine.time, time);
      gl.uniform1f(uLine.build, build);
      gl.uniform3f(uLine.eye, eye[0], eye[1], eye[2]);
      setAttribs(3);
      gl.bindBuffer(gl.ARRAY_BUFFER, terrainVbo);
      gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 28, 0);
      gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 28, 12);
      gl.vertexAttribPointer(2, 1, gl.FLOAT, false, 28, 24);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, lineIbo);
      gl.drawElements(gl.LINES, lineIdx.length, gl.UNSIGNED_SHORT, 0);

      // 3. trail ribbon and beam
      gl.useProgram(triProg);
      gl.uniformMatrix4fv(uTri.mvp, false, mvp);
      gl.bindBuffer(gl.ARRAY_BUFFER, ribbonVbo);
      setAttribs(2);
      gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 28, 0);
      gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 28, 12);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, ribbonCount);
      if (beacon > 0.01) {
        gl.drawArrays(gl.TRIANGLE_STRIP, beamStart, 4);
        gl.drawArrays(gl.TRIANGLE_STRIP, beamStart + 4, 4);
      }

      // 4. glow sprites
      gl.useProgram(sprProg);
      gl.uniformMatrix4fv(uSpr.mvp, false, mvp);
      gl.uniform1f(uSpr.scale, H * 1.0);
      gl.bindBuffer(gl.ARRAY_BUFFER, sprVbo);
      setAttribs(3);
      gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 32, 0);
      gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 32, 12);
      gl.vertexAttribPointer(2, 1, gl.FLOAT, false, 32, 28);
      gl.drawArrays(gl.POINTS, 0, sv);

      // 5. bloom composite
      if (target && scene && blurA && blurB) {
        gl.disable(gl.DEPTH_TEST);
        gl.disable(gl.BLEND);
        gl.bindBuffer(gl.ARRAY_BUFFER, quad);
        setAttribs(1);
        gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
        const blur = (src: Target, dst: Target, dx: number, dy: number) => {
          gl.bindFramebuffer(gl.FRAMEBUFFER, dst.fb);
          gl.viewport(0, 0, dst.w, dst.h);
          gl.useProgram(blurProg);
          gl.activeTexture(gl.TEXTURE0);
          gl.bindTexture(gl.TEXTURE_2D, src.tex);
          gl.uniform1i(uBlur.tex, 0);
          gl.uniform2f(uBlur.dir, dx / dst.w, dy / dst.h);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        };
        blur(scene, blurA, 1, 0);
        blur(blurA, blurB, 0, 1);
        blur(blurB, blurA, 2, 0);
        blur(blurA, blurB, 0, 2);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.viewport(0, 0, W, H);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.enable(gl.BLEND);
        gl.useProgram(copyProg);
        gl.uniform1i(uCopy.tex, 0);
        gl.activeTexture(gl.TEXTURE0);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.bindTexture(gl.TEXTURE_2D, scene.tex);
        gl.uniform1f(uCopy.k, 1);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        gl.blendFunc(gl.ONE, gl.ONE);
        gl.bindTexture(gl.TEXTURE_2D, blurB.tex);
        gl.uniform1f(uCopy.k, 1.0);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
      gl.depthMask(true);

      // ---- HTML labels follow their 3D points
      if (labels) {
        const cw = cssW, ch = cssH;
        labels.forEach((l, i) => {
          const el = labelRefs.current[i];
          if (!el) return;
          const pt = l.t >= 1 ? { x: summitScreen[0], y: summitScreen[1], on: beacon > 0.5 } : cpScreen[CHECKPOINTS.indexOf(l.t)];
          if (!pt) return;
          const px = (pt.x * 0.5 + 0.5) * cw;
          const py = (1 - (pt.y * 0.5 + 0.5)) * ch;
          el.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0)`;
          el.dataset.lit = pt.on ? 'true' : 'false';
          // keep labels clear of the copy column on the left, and off-screen points hidden
          el.style.visibility = (mode === 'story' && px < cw * 0.46) || px < 0 || px > cw || py < 0 || py > ch ? 'hidden' : 'visible';
        });
      }

      if (!readyFired) { readyFired = true; onReady?.(); }
    };

    const loop = (now: number) => {
      raf = 0;
      // Fully stopped (no requestAnimationFrame at all) while off screen, in a hidden tab or after context loss.
      if (!visible || !tabVisible || lost) return;
      draw(now);
      raf = requestAnimationFrame(loop);
    };
    const kick = () => {
      if (!raf && visible && tabVisible && !lost) raf = requestAnimationFrame(loop);
    };

    const dispose = () => {
      freeTarget(gl, scene); freeTarget(gl, blurA); freeTarget(gl, blurB);
      [lineIbo, triIbo, terrainVbo, ribbonVbo, sprVbo, quad].forEach((b) => gl.deleteBuffer(b));
      [fillProg, lineProg, triProg, sprProg, blurProg, copyProg].forEach((pr) => gl.deleteProgram(pr));
    };

    const ro = new ResizeObserver(() => {
      cssW = canvas.clientWidth || 2;
      cssH = canvas.clientHeight || 2;
      if (still) draw(performance.now());
    });
    ro.observe(canvas);

    if (still) {
      draw(performance.now());
      return () => {
        ro.disconnect();
        dispose();
        releaseContext();
      };
    }

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; kick(); }, { threshold: 0 });
    io.observe(canvas);
    const onVis = () => { tabVisible = !document.hidden; kick(); };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointerX = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
      pointerY = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
    };
    const onLeave = () => { pointerX = 0; pointerY = 0; };
    const onLost = (e: Event) => { e.preventDefault(); lost = true; cancelAnimationFrame(raf); onFail?.(); };
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    canvas.addEventListener('webglcontextlost', onLost);
    kick();

    return () => {
      cancelAnimationFrame(raf);
      raf = 0;
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      canvas.removeEventListener('webglcontextlost', onLost);
      dispose();
      releaseContext();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, still]);

  return (
    <>
      <canvas ref={canvasRef} aria-hidden="true" style={{ width: '100%', height: '100%', display: 'block' }} />
      {labels && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {labels.map((l, i) => (
            <div
              key={l.text}
              ref={(el) => { labelRefs.current[i] = el; }}
              data-lit="false"
              style={{ visibility: 'hidden', left: 0, top: 0 }}
              className="group absolute will-change-transform"
            >
              <span className="absolute left-3 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-md border border-white/15 bg-summit-midnight/80 px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-[0.1em] text-white/55 transition-[color,border-color,background-color] duration-500 group-data-[lit=true]:border-summit-cyan/60 group-data-[lit=true]:bg-summit-midnight/90 group-data-[lit=true]:text-summit-cyan">
                {l.text}
              </span>
            </div>
          ))}
        </div>
      )}
    </>
  );
};

export default SummitScene;
