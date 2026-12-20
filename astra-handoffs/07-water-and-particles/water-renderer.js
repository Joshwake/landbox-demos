/**
 * Landbox v2.0 — Stylized Fantasy RPG Pure WebGL2 Water, Terrain, Salmon & Particle Renderer
 * Astra Handoff Packet #7 (07-water-and-particles)
 *
 * Zero external dependencies (pure WebGL2). Implements:
 *  - Sky dome with weather-reactive palette (Clear / Rain / Snow)
 *  - Dynamic 96x96 stylized fantasy terrain + diorama plinth + underwater caustics + wet shoreline + dam stonework
 *  - 3 selectable water rendering modes + real-time draggable Split-Screen Wipe:
 *      0 = Mode A: Stylized RPG (Recommended) — Beer-Lambert + caustics + Fresnel + foam + crisp underwater visibility
 *      1 = Mode B: Fast Mobile — lightweight depth alpha + simple specular + basic shoreline rim
 *      2 = Mode C: Optical Refractive — dual-wave normal refraction + strong Fresnel + deep absorption + sun glints
 *  - Instanced low-poly pines, mossy boulders, and active spring rings
 *  - Instanced underwater salmon shadows + animated 3D low-poly swimming/leaping salmon
 *  - Instanced surface ripple rings + unified particle billboards (spray, mist, splash, bubbles, rain, snow)
 *  - Terrain-conforming 3D brush cursor + accurate ray-heightfield picking
 */

export const RENDER_MODE = {
  STYLIZED_RPG: 0,
  FAST_MOBILE: 1,
  OPTICAL_REFRACTIVE: 2,
};

// --- Compact Mat4 & Vec3 helpers ---
function mat4Perspective(fovRad, aspect, near, far) {
  const f = 1.0 / Math.tan(fovRad * 0.5);
  const nf = 1.0 / (near - far);
  return new Float32Array([
    f / aspect, 0, 0, 0,
    0, f, 0, 0,
    0, 0, (far + near) * nf, -1,
    0, 0, 2 * far * near * nf, 0,
  ]);
}

function mat4LookAt(eye, target, up) {
  let zx = eye[0] - target[0], zy = eye[1] - target[1], zz = eye[2] - target[2];
  let len = Math.hypot(zx, zy, zz) || 1;
  zx /= len; zy /= len; zz /= len;

  let xx = up[1] * zz - up[2] * zy;
  let xy = up[2] * zx - up[0] * zz;
  let xz = up[0] * zy - up[1] * zx;
  len = Math.hypot(xx, xy, xz) || 1;
  xx /= len; xy /= len; xz /= len;

  const yx = zy * xz - zz * xy;
  const yy = zz * xx - zx * xz;
  const yz = zx * xy - zy * xx;

  return new Float32Array([
    xx, yx, zx, 0,
    xy, yy, zy, 0,
    xz, yz, zz, 0,
    -(xx * eye[0] + xy * eye[1] + xz * eye[2]),
    -(yx * eye[0] + yy * eye[1] + yz * eye[2]),
    -(zx * eye[0] + zy * eye[1] + zz * eye[2]),
    1,
  ]);
}

function mat4Multiply(a, b) {
  const out = new Float32Array(16);
  for (let c = 0; c < 4; c++) {
    for (let r = 0; r < 4; r++) {
      out[c * 4 + r] =
        a[0 * 4 + r] * b[c * 4 + 0] +
        a[1 * 4 + r] * b[c * 4 + 1] +
        a[2 * 4 + r] * b[c * 4 + 2] +
        a[3 * 4 + r] * b[c * 4 + 3];
    }
  }
  return out;
}

function mat4Invert(m) {
  const out = new Float32Array(16);
  const a00 = m[0], a01 = m[1], a02 = m[2], a03 = m[3];
  const a10 = m[4], a11 = m[5], a12 = m[6], a13 = m[7];
  const a20 = m[8], a21 = m[9], a22 = m[10], a23 = m[11];
  const a30 = m[12], a31 = m[13], a32 = m[14], a33 = m[15];
  const b00 = a00 * a11 - a01 * a10, b01 = a00 * a12 - a02 * a10, b02 = a00 * a13 - a03 * a10;
  const b03 = a01 * a12 - a02 * a11, b04 = a01 * a13 - a03 * a11, b05 = a02 * a13 - a03 * a12;
  const b06 = a20 * a31 - a21 * a30, b07 = a20 * a32 - a22 * a30, b08 = a20 * a33 - a23 * a30;
  const b09 = a21 * a32 - a22 * a31, b10 = a21 * a33 - a23 * a31, b11 = a22 * a33 - a23 * a32;
  let det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
  if (!det) return null;
  det = 1.0 / det;
  out[0] = (a11 * b11 - a12 * b10 + a13 * b09) * det;
  out[1] = (a02 * b10 - a01 * b11 - a03 * b09) * det;
  out[2] = (a31 * b05 - a32 * b04 + a33 * b03) * det;
  out[3] = (a22 * b04 - a21 * b05 - a23 * b03) * det;
  out[4] = (a12 * b08 - a10 * b11 - a13 * b07) * det;
  out[5] = (a00 * b11 - a02 * b08 + a03 * b07) * det;
  out[6] = (a32 * b02 - a30 * b05 - a33 * b01) * det;
  out[7] = (a20 * b05 - a22 * b02 + a23 * b01) * det;
  out[8] = (a10 * b10 - a11 * b08 + a13 * b06) * det;
  out[9] = (a01 * b08 - a00 * b10 - a03 * b06) * det;
  out[10] = (a30 * b04 - a31 * b02 + a33 * b00) * det;
  out[11] = (a21 * b02 - a20 * b04 - a23 * b00) * det;
  out[12] = (a11 * b07 - a10 * b09 - a12 * b06) * det;
  out[13] = (a00 * b09 - a01 * b07 + a02 * b06) * det;
  out[14] = (a31 * b01 - a30 * b03 - a32 * b00) * det;
  out[15] = (a20 * b03 - a21 * b01 + a22 * b00) * det;
  return out;
}

function compileShader(gl, type, src) {
  const sh = gl.createShader(type);
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(sh);
    gl.deleteShader(sh);
    throw new Error("Shader compile error: " + log);
  }
  return sh;
}

function createProgram(gl, vsSrc, fsSrc) {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc);
  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    const log = gl.getProgramInfoLog(prog);
    gl.deleteProgram(prog);
    throw new Error("Program link error: " + log);
  }
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  return prog;
}

// --- Stylized Low-Poly Geometry Builders ---
function buildSalmonGeometry() {
  // Fusiform low-poly salmon oriented along +X (nose at +0.62, forked tail at -0.66)
  // Returns flat-shaded positions, normals, and per-vertex colors (part mask in alpha/color)
  const verts = [];
  const norms = [];
  const parts = []; // 0=body, 1=belly, 2=head/fins, 3=tail

  const pushTri = (a, b, c, part) => {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
    const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const len = Math.hypot(nx, ny, nz) || 1;
    nx /= len; ny /= len; nz /= len;
    verts.push(...a, ...b, ...c);
    norms.push(nx, ny, nz, nx, ny, nz, nx, ny, nz);
    parts.push(part, part, part);
  };

  // Profile rings: [x, halfHeight, halfWidth]
  const rings = [
    [0.62, 0.0, 0.0],    // nose tip
    [0.34, 0.14, 0.11],  // head
    [0.05, 0.19, 0.135], // mid body
    [-0.26, 0.13, 0.09], // rear body
    [-0.46, 0.055, 0.035], // peduncle
  ];

  const ringPts = (r) => [
    [r[0], r[1], 0],
    [r[0], 0, r[2]],
    [r[0], -r[1] * 0.85, 0],
    [r[0], 0, -r[2]],
  ];

  // Nose cap
  const nose = [rings[0][0], 0, 0];
  const r1 = ringPts(rings[1]);
  for (let k = 0; k < 4; k++) {
    const next = (k + 1) % 4;
    pushTri(nose, r1[next], r1[k], 2);
  }

  // Body segments
  for (let s = 1; s < rings.length - 1; s++) {
    const a = ringPts(rings[s]);
    const b = ringPts(rings[s + 1]);
    for (let k = 0; k < 4; k++) {
      const next = (k + 1) % 4;
      const part = (k === 1 || k === 2) ? 1 : 0; // lower faces = lighter belly
      pushTri(a[k], a[next], b[next], part);
      pushTri(a[k], b[next], b[k], part);
    }
  }

  // Forked tail fin (part 3)
  const pedTop = [-0.46, 0.055, 0];
  const pedBot = [-0.46, -0.05, 0];
  const tailUp = [-0.72, 0.19, 0];
  const tailMid = [-0.59, 0.0, 0];
  const tailDn = [-0.72, -0.17, 0];
  pushTri(pedTop, tailUp, tailMid, 3);
  pushTri(pedTop, tailMid, pedBot, 3);
  pushTri(pedBot, tailMid, tailDn, 3);
  // Reverse side so tail is visible from both sides
  pushTri(pedTop, tailMid, tailUp, 3);
  pushTri(pedTop, pedBot, tailMid, 3);
  pushTri(pedBot, tailDn, tailMid, 3);

  // Dorsal fin
  const dA = [0.14, 0.18, 0];
  const dB = [-0.14, 0.29, 0];
  const dC = [-0.16, 0.14, 0];
  pushTri(dA, dB, dC, 2);
  pushTri(dA, dC, dB, 2);

  return {
    positions: new Float32Array(verts),
    normals: new Float32Array(norms),
    parts: new Float32Array(parts),
    vertexCount: verts.length / 3,
  };
}

function buildPineGeometry() {
  const verts = [];
  const norms = [];
  const colors = [];
  const pushTri = (a, b, c, col) => {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
    const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const len = Math.hypot(nx, ny, nz) || 1;
    nx /= len; ny /= len; nz /= len;
    verts.push(...a, ...b, ...c);
    norms.push(nx, ny, nz, nx, ny, nz, nx, ny, nz);
    colors.push(...col, ...col, ...col);
  };

  const sides = 6;
  const trunkCol = [0.38, 0.24, 0.14];
  // Trunk
  for (let i = 0; i < sides; i++) {
    const a0 = (i / sides) * Math.PI * 2;
    const a1 = ((i + 1) / sides) * Math.PI * 2;
    const r0 = 0.14, r1 = 0.09, y1 = 0.55;
    const p00 = [Math.cos(a0) * r0, 0, Math.sin(a0) * r0];
    const p10 = [Math.cos(a1) * r0, 0, Math.sin(a1) * r0];
    const p01 = [Math.cos(a0) * r1, y1, Math.sin(a0) * r1];
    const p11 = [Math.cos(a1) * r1, y1, Math.sin(a1) * r1];
    pushTri(p00, p10, p11, trunkCol);
    pushTri(p00, p11, p01, trunkCol);
  }
  // 2 stylized pine foliage tiers
  const tiers = [
    { y0: 0.42, y1: 1.48, r: 0.72, col: [0.15, 0.44, 0.24] },
    { y0: 1.05, y1: 2.15, r: 0.52, col: [0.20, 0.54, 0.28] },
  ];
  for (const t of tiers) {
    const tip = [0, t.y1, 0];
    for (let i = 0; i < sides; i++) {
      const a0 = (i / sides) * Math.PI * 2;
      const a1 = ((i + 1) / sides) * Math.PI * 2;
      const p0 = [Math.cos(a0) * t.r, t.y0, Math.sin(a0) * t.r];
      const p1 = [Math.cos(a1) * t.r, t.y0, Math.sin(a1) * t.r];
      pushTri(p0, p1, tip, t.col);
    }
  }
  return {
    positions: new Float32Array(verts),
    normals: new Float32Array(norms),
    colors: new Float32Array(colors),
    vertexCount: verts.length / 3,
  };
}

function buildRockGeometry() {
  // Low-poly sculpted mossy boulder (octahedron-like faceted rock)
  const verts = [];
  const norms = [];
  const colors = [];
  const pushTri = (a, b, c, col) => {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
    const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const len = Math.hypot(nx, ny, nz) || 1;
    nx /= len; ny /= len; nz /= len;
    verts.push(...a, ...b, ...c);
    norms.push(nx, ny, nz, nx, ny, nz, nx, ny, nz);
    colors.push(...col, ...col, ...col);
  };
  const top = [0.05, 0.68, -0.04];
  const bot = [0, -0.15, 0];
  const ring = [
    [0.65, 0.22, 0.12],
    [0.18, 0.28, 0.62],
    [-0.58, 0.18, 0.35],
    [-0.52, 0.24, -0.42],
    [0.24, 0.20, -0.58],
  ];
  for (let i = 0; i < ring.length; i++) {
    const next = (i + 1) % ring.length;
    const colTop = i % 2 === 0 ? [0.46, 0.50, 0.44] : [0.50, 0.52, 0.50];
    const colBot = [0.36, 0.38, 0.39];
    pushTri(ring[i], ring[next], top, colTop);
    pushTri(ring[next], ring[i], bot, colBot);
  }
  return {
    positions: new Float32Array(verts),
    normals: new Float32Array(norms),
    colors: new Float32Array(colors),
    vertexCount: verts.length / 3,
  };
}

export class WaterRenderer {
  constructor(canvas, sim) {
    this.canvas = canvas;
    this.sim = sim;
    const gl = canvas.getContext("webgl2", {
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
      preserveDrawingBuffer: false,
    });
    if (!gl) {
      throw new Error("WebGL2 is required for Landbox Water & Particle Sandbox.");
    }
    this.gl = gl;

    // Camera orbit parameters (cinematic 3/4 view of mountain -> waterfall -> lake -> ocean bay)
    this.camYaw = 0.64;
    this.camPitch = 0.66;
    this.camDist = 46.0;
    this.camTarget = [0.0, 2.2, 2.0];
    this.eye = [26, 26, 30];
    this.viewProj = new Float32Array(16);
    this.invViewProj = new Float32Array(16);

    // Water rendering & comparison parameters
    this.renderModeLeft = RENDER_MODE.STYLIZED_RPG;
    this.renderModeRight = RENDER_MODE.FAST_MOBILE;
    this.splitEnabled = false;
    this.splitX = 0.5; // 0..1 normalized screen x
    this.waterClarity = 1.0; // 0.3..1.6
    this.causticStrength = 1.0; // 0..1.8
    this.foamStrength = 1.0; // 0..1.8
    this.waveStrength = 1.0; // 0..2.0
    this.weather = "clear"; // "clear" | "rain" | "snow"

    // Brush cursor hover state
    this.cursorActive = false;
    this.cursorX = 0;
    this.cursorZ = 0;
    this.cursorRadius = 2.6;
    this.cursorColor = [0.25, 0.85, 1.0];

    this.lastRenderMs = 0;
    this.viewportW = 1;
    this.viewportH = 1;

    this._initPrograms();
    this._initBuffers();
    this.resize();
  }

  _initPrograms() {
    const gl = this.gl;

    // 1. Sky Dome fullscreen triangle
    this.skyProg = createProgram(
      gl,
      `#version 300 es
      out vec2 vUv;
      void main() {
        vec2 p = vec2((gl_VertexID == 1) ? 3.0 : -1.0, (gl_VertexID == 2) ? 3.0 : -1.0);
        vUv = p * 0.5 + 0.5;
        gl_Position = vec4(p, 0.9999, 1.0);
      }`,
      `#version 300 es
      precision highp float;
      in vec2 vUv;
      uniform float uWeather; // 0=clear, 1=rain, 2=snow
      out vec4 fragColor;
      void main() {
        float y = clamp(vUv.y, 0.0, 1.0);
        vec3 horizonClear = vec3(0.86, 0.91, 0.96);
        vec3 zenithClear  = vec3(0.24, 0.52, 0.82);
        vec3 horizonRain  = vec3(0.46, 0.53, 0.60);
        vec3 zenithRain   = vec3(0.20, 0.27, 0.36);
        vec3 horizonSnow  = vec3(0.76, 0.84, 0.92);
        vec3 zenithSnow   = vec3(0.36, 0.52, 0.70);

        vec3 hCol = uWeather < 0.5 ? horizonClear : (uWeather < 1.5 ? horizonRain : horizonSnow);
        vec3 zCol = uWeather < 0.5 ? zenithClear  : (uWeather < 1.5 ? zenithRain  : zenithSnow);
        vec3 col = mix(hCol, zCol, pow(y, 0.72));

        // Warm fantasy sun glow near upper-left horizon
        float sunD = length(vUv - vec2(0.22, 0.82));
        float sunGlow = exp(-sunD * 5.2) * (uWeather > 0.5 && uWeather < 1.5 ? 0.15 : 0.42);
        col += vec3(1.0, 0.93, 0.76) * sunGlow;
        fragColor = vec4(col, 1.0);
      }`
    );

    // 2. Terrain + Underwater Caustics + Dam Stonework + Wet Shoreline + Plinth
    this.terrainProg = createProgram(
      gl,
      `#version 300 es
      layout(location = 0) in vec3 aPos;
      layout(location = 1) in vec3 aNorm;
      layout(location = 2) in vec4 aData; // x=waterDepth, y=wetness, z=damHeight, w=isSkirt
      uniform mat4 uViewProj;
      out vec3 vPos;
      out vec3 vNorm;
      out vec4 vData;
      void main() {
        vPos = aPos;
        vNorm = aNorm;
        vData = aData;
        gl_Position = uViewProj * vec4(aPos, 1.0);
      }`,
      `#version 300 es
      precision highp float;
      in vec3 vPos;
      in vec3 vNorm;
      in vec4 vData;
      uniform float uTime;
      uniform float uCausticStrength;
      uniform float uWeather;
      uniform float uOceanLevel;
      uniform vec3 uSunDir;
      out vec4 fragColor;

      // Organic 3-angle rotated wave-interference caustics (zero axis-aligned grid!)
      float causticPattern(vec2 p, float t) {
        mat2 r1 = mat2(0.82, -0.57, 0.57, 0.82);
        mat2 r2 = mat2(-0.44, -0.90, 0.90, -0.44);
        mat2 r3 = mat2(0.95, 0.31, -0.31, 0.95);
        vec2 q1 = r1 * (p * 0.78) + vec2(t * 0.38, -t * 0.27);
        vec2 q2 = r2 * (p * 1.05) + vec2(-t * 0.29, t * 0.41);
        vec2 q3 = r3 * (p * 1.38) + vec2(t * 0.22, t * 0.33);
        float s1 = sin(q1.x + sin(q1.y * 1.2 + t * 0.8));
        float s2 = sin(q2.x + cos(q2.y * 1.1 - t * 0.7));
        float s3 = sin(q3.x - sin(q3.y * 1.3 + t * 0.9));
        float ridge = 1.0 - abs(s1 + s2 + s3 * 0.65) / 2.65;
        return pow(clamp(ridge, 0.0, 1.0), 4.2);
      }

      void main() {
        vec3 N = normalize(vNorm);
        float h = vPos.y;
        float waterD = vData.x;
        float wetness = vData.y;
        float damH = vData.z;
        float isSkirt = vData.w;

        vec3 baseCol;
        if (isSkirt > 0.5) {
          // Layered tabletop diorama earth & granite plinth cross-section
          float strata = sin(h * 2.4 + vPos.x * 0.25) * 0.06;
          vec3 topSoil = vec3(0.30, 0.24, 0.18);
          vec3 bedrock = vec3(0.22, 0.23, 0.27);
          baseCol = mix(bedrock, topSoil, smoothstep(-3.0, 3.5, h)) + strata;
        } else {
          float slope = 1.0 - clamp(N.y, 0.0, 1.0);
          float micro = sin(vPos.x * 1.7) * cos(vPos.z * 1.7) * 0.035;

          // Stylized fantasy RPG biome palette
          vec3 sand     = vec3(0.82, 0.74, 0.56);
          vec3 riverBed = vec3(0.56, 0.52, 0.43);
          vec3 grass    = vec3(0.30, 0.60, 0.27) + vec3(0.04, 0.06, 0.01) * micro * 8.0;
          vec3 alpine   = vec3(0.40, 0.52, 0.30);
          vec3 rock     = vec3(0.45, 0.46, 0.50);
          vec3 snow     = vec3(0.93, 0.96, 1.00);

          // Elevation layering
          baseCol = mix(sand, grass, smoothstep(uOceanLevel + 0.15, uOceanLevel + 1.05, h));
          baseCol = mix(baseCol, alpine, smoothstep(4.2, 6.8, h));
          // Steep granite cliffs
          baseCol = mix(baseCol, rock, smoothstep(0.22, 0.52, slope));
          // Snow-capped alpine peaks (plus lighter dusting in Snow weather)
          float snowLine = uWeather > 1.5 ? 5.2 : 7.4;
          float snowMask = smoothstep(snowLine, snowLine + 1.8, h) * smoothstep(0.55, 0.18, slope);
          baseCol = mix(baseCol, snow, snowMask);

          // Submerged pebble riverbed & teal-slate coastal floor (makes crystal water pop!)
          if (waterD > 0.01) {
            float subT = smoothstep(0.01, 0.18, waterD);
            vec3 shallowBed = vec3(0.44, 0.49, 0.42);
            vec3 deepBed    = vec3(0.10, 0.24, 0.34);
            vec3 bedCol = mix(shallowBed, deepBed, smoothstep(0.15, 2.2, waterD));
            baseCol = mix(baseCol, bedCol, subT * 0.85);
          }

          // Built stone/earth Dam material (cobble masonry texture)
          if (damH > 0.06) {
            float cobble = sin(vPos.x * 5.2) * cos(vPos.z * 5.2) * 0.07;
            vec3 damStone = vec3(0.54, 0.50, 0.44) + cobble;
            baseCol = mix(baseCol, damStone, smoothstep(0.06, 0.45, damH));
          }

          // Wet shoreline darkening (rich damp earth/sand around water)
          baseCol *= mix(1.0, 0.66, clamp(wetness, 0.0, 1.0) * (1.0 - smoothstep(0.05, 0.22, waterD) * 0.35));
        }

        // Stylized RPG wrap-diffuse + warm sun + cool sky fill (no black shadow caves!)
        vec3 sunDir = normalize(uSunDir);
        float ndl = clamp(dot(N, sunDir) * 0.68 + 0.32, 0.0, 1.0);
        float sunDim = (uWeather > 0.5 && uWeather < 1.5) ? 0.62 : 1.0;
        vec3 sunCol = vec3(1.04, 0.96, 0.84) * sunDim;
        vec3 skyAmb = uWeather > 0.5 && uWeather < 1.5 ? vec3(0.42, 0.48, 0.55) : vec3(0.46, 0.58, 0.74);
        vec3 gndAmb = vec3(0.34, 0.32, 0.28);
        vec3 amb = mix(gndAmb, skyAmb, N.y * 0.5 + 0.5);

        vec3 lit = baseCol * (amb * 0.72 + sunCol * (ndl * 0.82));

        // Animated underwater caustics projected onto submerged terrain!
        if (isSkirt < 0.5 && waterD > 0.02 && uCausticStrength > 0.01) {
          float c = causticPattern(vPos.xz, uTime);
          float depthAtten = exp(-waterD * 0.55) * smoothstep(0.02, 0.15, waterD);
          lit += vec3(0.45, 0.88, 0.96) * c * depthAtten * 0.52 * uCausticStrength * sunDim;
        }

        fragColor = vec4(lit, 1.0);
      }`
    );

    // 3. Water Surface (3 Rendering Modes + Real-Time Split-Screen Wipe!)
    this.waterProg = createProgram(
      gl,
      `#version 300 es
      layout(location = 0) in vec3 aPos;
      layout(location = 1) in vec3 aNorm;
      layout(location = 2) in vec4 aData; // x=waterDepth, y=velX, z=velZ, w=foam
      uniform mat4 uViewProj;
      uniform float uTime;
      uniform float uWaveStrength;
      out vec3 vPos;
      out vec3 vNorm;
      out vec4 vData;
      void main() {
        float wD = aData.x;
        // Subtle animated surface wave displacement on open water
        float wave = 0.0;
        if (wD > 0.04) {
          wave = (sin(aPos.x * 1.45 + uTime * 2.6) * cos(aPos.z * 1.35 - uTime * 2.1))
               * 0.032 * min(wD, 1.0) * uWaveStrength;
        }
        vec3 p = aPos + vec3(0.0, wave, 0.0);
        vPos = p;
        vNorm = aNorm;
        vData = aData;
        gl_Position = uViewProj * vec4(p, 1.0);
      }`,
      `#version 300 es
      precision highp float;
      in vec3 vPos;
      in vec3 vNorm;
      in vec4 vData;

      uniform float uTime;
      uniform vec3 uEye;
      uniform vec3 uSunDir;
      uniform float uViewportW;
      uniform int uSplitEnabled;
      uniform float uSplitX;
      uniform int uModeLeft;
      uniform int uModeRight;
      uniform float uClarity;
      uniform float uFoamStrength;
      uniform float uWaveStrength;
      uniform float uWeather;
      out vec4 fragColor;

      // Organic rotated multi-angle wave normal perturbation (zero X/Z grid artifacts!)
      vec3 waveNormal(vec2 p, vec2 vel, float t, float strength) {
        mat2 r1 = mat2(0.84, -0.54, 0.54, 0.84);
        mat2 r2 = mat2(-0.48, -0.88, 0.88, -0.48);
        vec2 uv1 = r1 * (p * 1.35) - vel * t * 0.08 + vec2(t * 0.65, t * 0.35);
        vec2 uv2 = r2 * (p * 2.45) - vel * t * 0.12 + vec2(-t * 0.52, t * 0.78);
        float dx = cos(uv1.x + sin(uv1.y * 0.9)) * 0.06 + cos(uv2.x - cos(uv2.y * 0.8)) * 0.04;
        float dz = sin(uv1.y + cos(uv1.x * 0.9)) * 0.06 - sin(uv2.y + sin(uv2.x * 0.8)) * 0.04;
        return normalize(vec3(-dx * strength, 1.0, -dz * strength));
      }

      void main() {
        float depth = vData.x;
        if (depth < 0.012) discard;

        vec2 vel = vData.yz;
        float speed = length(vel);
        float dynFoam = vData.w;

        // Determine active rendering mode (supports live draggable Split-Screen Wipe!)
        float sx = gl_FragCoord.x / max(uViewportW, 1.0);
        int mode = (uSplitEnabled == 1 && sx >= uSplitX) ? uModeRight : uModeLeft;

        vec3 V = normalize(uEye - vPos);
        vec3 L = normalize(uSunDir);
        vec3 baseN = normalize(vNorm);
        float sunDim = (uWeather > 0.5 && uWeather < 1.5) ? 0.6 : 1.0;

        vec3 skyHorizon = (uWeather > 0.5 && uWeather < 1.5) ? vec3(0.48, 0.55, 0.62) : vec3(0.76, 0.88, 0.96);
        vec3 skyZenith  = (uWeather > 0.5 && uWeather < 1.5) ? vec3(0.22, 0.30, 0.40) : vec3(0.24, 0.55, 0.86);

        vec3 finalCol;
        float alpha;

        if (mode == 1) {
          // === MODE B: FAST MOBILE (Lowest GPU ALU cost) ===
          vec3 N = normalize(baseN + vec3(sin(vPos.x * 2.0 + uTime * 2.5) * 0.05, 0.0, cos(vPos.z * 2.0 - uTime * 2.2) * 0.05) * uWaveStrength);
          vec3 shallowCol = vec3(0.20, 0.78, 0.76);
          vec3 deepCol    = vec3(0.06, 0.28, 0.54);
          float dT = clamp(depth / (2.6 * uClarity), 0.0, 1.0);
          vec3 waterCol = mix(shallowCol, deepCol, dT);

          vec3 H = normalize(L + V);
          float spec = pow(max(dot(N, H), 0.0), 42.0) * 0.55 * sunDim;
          float shoreRim = (1.0 - smoothstep(0.012, 0.075, depth)) * 0.42 * uFoamStrength;
          float wfFoam = clamp(dynFoam * 0.65 * uFoamStrength, 0.0, 0.78);
          float fMask = clamp(shoreRim + wfFoam, 0.0, 0.86);

          finalCol = mix(waterCol + vec3(1.0, 0.96, 0.86) * spec, vec3(0.94, 0.98, 1.0), fMask);
          alpha = clamp(smoothstep(0.012, 0.08, depth) * mix(0.36, 0.84, dT) + fMask * 0.35, 0.0, 0.94);
        } else if (mode == 2) {
          // === MODE C: OPTICAL REFRACTIVE (High Fresnel + Dual-Wave Refraction + Deep Absorption) ===
          vec3 wN = waveNormal(vPos.xz, vel, uTime, 1.55 * uWaveStrength);
          vec3 N = normalize(mix(baseN, wN, 0.78));

          // Beer-Lambert optical absorption (deeper sapphire-indigo curve)
          vec3 absorb = exp(-depth * vec3(0.62, 0.22, 0.10) / max(uClarity, 0.35));
          vec3 refractTint = vec3(0.04, 0.20, 0.42) + vec3(0.22, 0.68, 0.76) * absorb;

          // Refracted underwater caustic shimmer offset by normal
          vec2 refrP = vPos.xz + N.xz * min(depth, 1.5) * 0.55;
          float refrShimmer = pow(0.5 + 0.5 * sin(refrP.x * 2.3 + uTime * 2.1) * cos(refrP.y * 2.3 - uTime * 1.7), 4.0);
          refractTint += vec3(0.32, 0.82, 0.92) * refrShimmer * absorb.g * 0.28;

          // Strong Schlick Fresnel reflection
          float ndv = max(dot(N, V), 0.0);
          float fresnel = 0.06 + 0.94 * pow(1.0 - ndv, 4.2);
          vec3 R = reflect(-V, N);
          vec3 skyRefl = mix(skyHorizon, skyZenith, clamp(R.y * 1.3, 0.0, 1.0));

          // Crisp optical sun glints
          vec3 H = normalize(L + V);
          float specBroad = pow(max(dot(N, H), 0.0), 64.0) * 0.45 * sunDim;
          float specSharp = pow(max(dot(N, H), 0.0), 260.0) * 1.65 * sunDim;

          // Crisp shoreline lace & waterfall foam
          float foamNoise = 0.5 + 0.5 * sin(vPos.x * 3.8 + vPos.z * 2.4 + uTime * 2.8);
          float shoreFoam = (1.0 - smoothstep(0.012, 0.085, depth)) * (0.45 + 0.45 * foamNoise) * uFoamStrength;
          float turbFoam = clamp(dynFoam * 0.82 + max(0.0, speed - 1.55) * 0.32, 0.0, 0.92) * uFoamStrength;
          float fMask = clamp(shoreFoam + turbFoam, 0.0, 0.92);

          vec3 col = mix(refractTint, skyRefl, clamp(fresnel * 0.88, 0.0, 0.88));
          col += vec3(1.0, 0.97, 0.88) * (specBroad + specSharp);
          finalCol = mix(col, vec3(0.96, 0.99, 1.0), fMask);
          alpha = clamp(smoothstep(0.012, 0.075, depth) * mix(0.28, 0.86, 1.0 - absorb.r * 0.72) + fresnel * 0.25 + fMask * 0.45, 0.0, 0.97);
        } else {
          // === MODE A: STYLIZED RPG (Recommended — Crystal Turquoise Shallows, Crisp Visibility, Vibrant Foam) ===
          vec3 wN = waveNormal(vPos.xz, vel, uTime, 1.05 * uWaveStrength);
          vec3 N = normalize(mix(baseN, wN, 0.65));

          // Beer-Lambert stylized absorption: luminous crystal turquoise shallows -> deep fantasy sapphire
          vec3 absorb = exp(-depth * vec3(0.55, 0.18, 0.08) / max(uClarity, 0.35));
          vec3 shallowCol = vec3(0.12, 0.76, 0.80);
          vec3 deepCol    = vec3(0.03, 0.22, 0.52);
          vec3 waterCol   = mix(deepCol, shallowCol, clamp(absorb.r * 0.55 + absorb.g * 0.45, 0.0, 1.0));

          // Fresnel sky reflection (balanced so riverbed & salmon stay crystal clear from above!)
          float ndv = max(dot(N, V), 0.0);
          float fresnel = 0.04 + 0.62 * pow(1.0 - ndv, 3.6);
          vec3 R = reflect(-V, N);
          vec3 skyRefl = mix(skyHorizon, skyZenith, clamp(R.y * 1.15, 0.0, 1.0));

          // Stylized RPG sun specular + animated sparkle
          vec3 H = normalize(L + V);
          float spec = pow(max(dot(N, H), 0.0), 110.0) * 1.05 * sunDim;
          float flowStreak = 0.5 + 0.5 * sin((vPos.x * 2.8 + vPos.z * 2.8) - uTime * (2.6 + speed * 1.8));

          // Delicate animated shoreline foam + waterfall/rapids whitewater
          float shoreFoam = (1.0 - smoothstep(0.012, 0.085, depth)) * (0.48 + 0.40 * flowStreak) * uFoamStrength;
          float wfFoam = clamp(dynFoam * 0.88 + max(0.0, speed - 1.55) * 0.36 * flowStreak, 0.0, 0.92) * uFoamStrength;
          float fMask = clamp(shoreFoam + wfFoam, 0.0, 0.92);

          vec3 col = mix(waterCol, skyRefl, fresnel * 0.72);
          col += vec3(1.0, 0.97, 0.86) * spec;
          finalCol = mix(col, vec3(0.95, 0.99, 1.0), fMask);

          // Crystal turquoise shallows with crisp underwater riverbed, caustics & salmon visibility!
          float baseAlpha = mix(0.42, 0.82, 1.0 - absorb.r * 0.76);
          alpha = clamp(smoothstep(0.012, 0.07, depth) * baseAlpha + fresnel * 0.16 + fMask * 0.38, 0.0, 0.95);
        }

        fragColor = vec4(finalCol, alpha);
      }`
    );

    // 4. Instanced Environment Props (Pines & Mossy Boulders)
    this.propProg = createProgram(
      gl,
      `#version 300 es
      layout(location = 0) in vec3 aPos;
      layout(location = 1) in vec3 aNorm;
      layout(location = 2) in vec3 aCol;
      layout(location = 3) in vec4 aInstPosScale; // x, y, z, scale
      layout(location = 4) in vec2 aInstRotTint;  // rot, tint
      uniform mat4 uViewProj;
      out vec3 vNorm;
      out vec3 vCol;
      void main() {
        float c = cos(aInstRotTint.x);
        float s = sin(aInstRotTint.x);
        vec3 p = aPos * aInstPosScale.w;
        vec3 rp = vec3(p.x * c - p.z * s, p.y, p.x * s + p.z * c);
        vec3 rn = vec3(aNorm.x * c - aNorm.z * s, aNorm.y, aNorm.x * s + aNorm.z * c);
        vNorm = rn;
        vCol = aCol * (0.88 + aInstRotTint.y * 0.24);
        gl_Position = uViewProj * vec4(rp + aInstPosScale.xyz, 1.0);
      }`,
      `#version 300 es
      precision highp float;
      in vec3 vNorm;
      in vec3 vCol;
      uniform vec3 uSunDir;
      uniform float uWeather;
      out vec4 fragColor;
      void main() {
        vec3 N = normalize(vNorm);
        float ndl = max(dot(N, normalize(uSunDir)), 0.0);
        float sunDim = (uWeather > 0.5 && uWeather < 1.5) ? 0.6 : 1.0;
        vec3 lit = vCol * (0.42 + 0.72 * ndl * sunDim);
        if (uWeather > 1.5 && N.y > 0.45) {
          lit = mix(lit, vec3(0.92, 0.96, 1.0), (N.y - 0.45) * 0.85);
        }
        fragColor = vec4(lit, 1.0);
      }`
    );

    // 5. Instanced 3D Low-Poly Salmon (with animated tail wiggle!)
    this.salmonProg = createProgram(
      gl,
      `#version 300 es
      layout(location = 0) in vec3 aPos;
      layout(location = 1) in vec3 aNorm;
      layout(location = 2) in float aPart;
      layout(location = 3) in vec4 aInstPosScale; // x, y, z, scale
      layout(location = 4) in vec4 aInstMeta;     // heading, pitch, phase, variantAndDepth
      uniform mat4 uViewProj;
      out vec3 vNorm;
      out float vPart;
      out float vVariant;
      void main() {
        // Swimming tail wiggle along Z proportional to distance behind nose
        float wiggleAmt = clamp((0.3 - aPos.x) * 0.16, 0.0, 0.16);
        float wiggle = sin(aInstMeta.z - aPos.x * 4.5) * wiggleAmt;
        vec3 p = (aPos + vec3(0.0, 0.0, wiggle)) * aInstPosScale.w;

        // Pitch around Z (nose along +X)
        float cp = cos(aInstMeta.y), sp = sin(aInstMeta.y);
        vec3 pp = vec3(p.x * cp - p.y * sp, p.x * sp + p.y * cp, p.z);
        vec3 pn = vec3(aNorm.x * cp - aNorm.y * sp, aNorm.x * sp + aNorm.y * cp, aNorm.z);

        // Yaw around Y so +X aligns with heading (atan2(vz, vx))
        float ch = cos(-aInstMeta.x), sh = sin(-aInstMeta.x);
        vec3 wp = vec3(pp.x * ch + pp.z * sh, pp.y, -pp.x * sh + pp.z * ch);
        vec3 wn = vec3(pn.x * ch + pn.z * sh, pn.y, -pn.x * sh + pn.z * ch);

        vNorm = wn;
        vPart = aPart;
        vVariant = aInstMeta.w;
        gl_Position = uViewProj * vec4(wp + aInstPosScale.xyz, 1.0);
      }`,
      `#version 300 es
      precision highp float;
      in vec3 vNorm;
      in float vPart;
      in float vVariant;
      uniform vec3 uSunDir;
      out vec4 fragColor;
      void main() {
        vec3 N = normalize(vNorm);
        float ndl = max(dot(N, normalize(uSunDir)), 0.0);
        // Variant 0 = Sockeye Salmon (crimson body, dark olive head, silver belly)
        // Variant 1 = Silver-Teal River Salmon
        vec3 bodyCol = vVariant < 0.5 ? vec3(0.88, 0.24, 0.18) : vec3(0.32, 0.58, 0.72);
        vec3 bellyCol = vec3(0.86, 0.88, 0.90);
        vec3 headCol = vVariant < 0.5 ? vec3(0.18, 0.36, 0.22) : vec3(0.22, 0.38, 0.48);
        vec3 tailCol = vVariant < 0.5 ? vec3(0.55, 0.16, 0.14) : vec3(0.24, 0.42, 0.52);

        vec3 col = bodyCol;
        if (vPart > 0.5 && vPart < 1.5) col = bellyCol;
        else if (vPart > 1.5 && vPart < 2.5) col = headCol;
        else if (vPart > 2.5) col = tailCol;

        vec3 lit = col * (0.48 + 0.72 * ndl);
        fragColor = vec4(lit, 1.0);
      }`
    );

    // 6. Instanced Flat Quads (Underwater Salmon Shadows + Surface Ripple Rings + Spring Rings)
    this.quadProg = createProgram(
      gl,
      `#version 300 es
      layout(location = 0) in vec2 aCorner; // -1..+1
      layout(location = 1) in vec4 aInstPosScale; // x, y, z, radius
      layout(location = 2) in vec4 aInstMeta;     // heading, alpha, kind(0=shadow,1=ripple,2=spring), extra
      uniform mat4 uViewProj;
      out vec2 vUv;
      out vec4 vMeta;
      void main() {
        float ch = cos(-aInstMeta.x), sh = sin(-aInstMeta.x);
        // Shadows are elongated along fish heading
        vec2 sc = aInstMeta.z < 0.5 ? vec2(aCorner.x * 1.35, aCorner.y * 0.48) : aCorner;
        vec2 r = vec2(sc.x * ch + sc.y * sh, -sc.x * sh + sc.y * ch) * aInstPosScale.w;
        vec3 wp = aInstPosScale.xyz + vec3(r.x, 0.0, r.y);
        vUv = aCorner;
        vMeta = aInstMeta;
        gl_Position = uViewProj * vec4(wp, 1.0);
      }`,
      `#version 300 es
      precision highp float;
      in vec2 vUv;
      in vec4 vMeta;
      out vec4 fragColor;
      void main() {
        float d = length(vUv);
        if (d > 1.0) discard;
        float kind = vMeta.z;
        float alpha = vMeta.y;
        if (kind < 0.5) {
          // Soft dark underwater fish shadow on riverbed
          float a = smoothstep(1.0, 0.15, d) * alpha;
          fragColor = vec4(0.02, 0.06, 0.12, a);
        } else if (kind < 1.5) {
          // Expanding concentric surface ripple ring
          float ring = smoothstep(0.14, 0.0, abs(d - 0.82)) + smoothstep(0.12, 0.0, abs(d - 0.52)) * 0.45;
          fragColor = vec4(0.88, 0.97, 1.0, clamp(ring * alpha, 0.0, 0.9));
        } else {
          // Bubbling alpine spring emitter ring
          float ring = smoothstep(0.18, 0.0, abs(d - 0.72));
          fragColor = vec4(0.30, 0.90, 1.0, ring * alpha);
        }
      }`
    );

    // 7. Unified Particle Point-Sprite / Billboard Shader (Spray, Mist, Splash, Bubbles, Rain, Snow)
    this.particleProg = createProgram(
      gl,
      `#version 300 es
      layout(location = 0) in vec4 aPosSize; // x, y, z, size
      layout(location = 1) in vec2 aTypeLife; // type, normAge (0..1)
      uniform mat4 uViewProj;
      uniform float uViewportH;
      out float vType;
      out float vAge;
      void main() {
        vType = aTypeLife.x;
        vAge = aTypeLife.y;
        vec4 clip = uViewProj * vec4(aPosSize.xyz, 1.0);
        gl_Position = clip;
        float dist = max(clip.w, 1.0);
        gl_PointSize = clamp((aPosSize.w * uViewportH * 0.95) / dist, 2.0, 64.0);
      }`,
      `#version 300 es
      precision highp float;
      in float vType;
      in float vAge;
      out vec4 fragColor;
      void main() {
        vec2 uv = gl_PointCoord * 2.0 - 1.0;
        float fade = (1.0 - vAge) * smoothstep(0.0, 0.12, vAge);

        if (vType > 3.5 && vType < 4.5) {
          // RAIN streak (slanted crisp line)
          float streak = smoothstep(0.28, 0.0, abs(uv.x + uv.y * 0.18)) * (1.0 - abs(uv.y));
          if (streak < 0.05) discard;
          fragColor = vec4(0.76, 0.88, 0.98, streak * 0.58);
          return;
        }

        float d = length(uv);
        if (d > 1.0) discard;

        if (vType < 0.5) {
          // SPRAY / FOAM
          float a = smoothstep(1.0, 0.2, d) * fade * 0.82;
          fragColor = vec4(0.93, 0.98, 1.0, a);
        } else if (vType < 1.5) {
          // MIST (soft billowing cloud)
          float a = pow(1.0 - d, 2.2) * fade * 0.34;
          fragColor = vec4(0.90, 0.96, 1.0, a);
        } else if (vType < 2.5) {
          // SPLASH droplet
          float a = smoothstep(1.0, 0.25, d) * fade * 0.9;
          fragColor = vec4(0.86, 0.96, 1.0, a);
        } else if (vType < 3.5) {
          // BUBBLE (shimmering hollow cyan-white ring)
          float rim = smoothstep(0.28, 0.0, abs(d - 0.72));
          float glint = smoothstep(0.32, 0.0, length(uv - vec2(-0.3, -0.3))) * 0.9;
          float a = clamp(rim * 0.7 + glint, 0.0, 1.0) * fade * 0.85;
          fragColor = vec4(0.72, 0.96, 1.0, a);
        } else {
          // SNOW flake
          float a = smoothstep(1.0, 0.15, d) * fade * 0.88;
          fragColor = vec4(0.96, 0.98, 1.0, a);
        }
      }`
    );

    // 8. Interactive 3D Brush Cursor Ring
    this.cursorProg = createProgram(
      gl,
      `#version 300 es
      layout(location = 0) in vec3 aPos;
      uniform mat4 uViewProj;
      void main() {
        gl_Position = uViewProj * vec4(aPos, 1.0);
      }`,
      `#version 300 es
      precision highp float;
      uniform vec3 uColor;
      out vec4 fragColor;
      void main() {
        fragColor = vec4(uColor, 0.92);
      }`
    );
  }

  _initBuffers() {
    const gl = this.gl;
    const N = this.sim.N;

    // --- Terrain + Plinth Skirt Buffers ---
    // Top grid: N*N vertices. Skirt: 4 edges * N * 2 vertices.
    this.terrainGridVerts = N * N;
    this.skirtVerts = N * 8;
    this.totalTerrainVerts = this.terrainGridVerts + this.skirtVerts;
    this.terrainPos = new Float32Array(this.totalTerrainVerts * 3);
    this.terrainNorm = new Float32Array(this.totalTerrainVerts * 3);
    this.terrainData = new Float32Array(this.totalTerrainVerts * 4);

    // Build indices for top grid + 4 skirt walls
    const idx = [];
    for (let gz = 0; gz < N - 1; gz++) {
      for (let gx = 0; gx < N - 1; gx++) {
        const a = gz * N + gx;
        const b = a + 1;
        const c = a + N;
        const d = c + 1;
        idx.push(a, c, b, b, c, d);
      }
    }
    // Skirt walls indices (4 walls, each N-1 quads)
    let base = this.terrainGridVerts;
    for (let side = 0; side < 4; side++) {
      for (let k = 0; k < N - 1; k++) {
        const v0 = base + k * 2;
        const v1 = v0 + 1;
        const v2 = v0 + 2;
        const v3 = v0 + 3;
        idx.push(v0, v1, v2, v2, v1, v3);
      }
      base += N * 2;
    }
    this.terrainIndexCount = idx.length;

    this.terrainVao = gl.createVertexArray();
    gl.bindVertexArray(this.terrainVao);
    this.terrainPosBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.terrainPosBuf);
    gl.bufferData(gl.ARRAY_BUFFER, this.terrainPos.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);

    this.terrainNormBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.terrainNormBuf);
    gl.bufferData(gl.ARRAY_BUFFER, this.terrainNorm.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 0, 0);

    this.terrainDataBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.terrainDataBuf);
    gl.bufferData(gl.ARRAY_BUFFER, this.terrainData.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 0, 0);

    this.terrainIdxBuf = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.terrainIdxBuf);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(idx), gl.STATIC_DRAW);

    // --- Water Surface Buffers (N*N grid) ---
    this.waterPos = new Float32Array(N * N * 3);
    this.waterNorm = new Float32Array(N * N * 3);
    this.waterData = new Float32Array(N * N * 4);
    const wIdx = [];
    for (let gz = 0; gz < N - 1; gz++) {
      for (let gx = 0; gx < N - 1; gx++) {
        const a = gz * N + gx;
        wIdx.push(a, a + N, a + 1, a + 1, a + N, a + N + 1);
      }
    }
    this.waterIndexCount = wIdx.length;

    this.waterVao = gl.createVertexArray();
    gl.bindVertexArray(this.waterVao);
    this.waterPosBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.waterPosBuf);
    gl.bufferData(gl.ARRAY_BUFFER, this.waterPos.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);

    this.waterNormBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.waterNormBuf);
    gl.bufferData(gl.ARRAY_BUFFER, this.waterNorm.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 0, 0);

    this.waterDataBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.waterDataBuf);
    gl.bufferData(gl.ARRAY_BUFFER, this.waterData.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 0, 0);

    this.waterIdxBuf = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.waterIdxBuf);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(wIdx), gl.STATIC_DRAW);

    // --- Instanced Pines & Rocks ---
    this.pineMesh = this._createPropVao(buildPineGeometry(), 256);
    this.rockMesh = this._createPropVao(buildRockGeometry(), 256);

    // --- Instanced Salmon ---
    const salmonGeo = buildSalmonGeometry();
    this.salmonVertCount = salmonGeo.vertexCount;
    this.salmonVao = gl.createVertexArray();
    gl.bindVertexArray(this.salmonVao);

    const sPos = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, sPos);
    gl.bufferData(gl.ARRAY_BUFFER, salmonGeo.positions, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);

    const sNorm = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, sNorm);
    gl.bufferData(gl.ARRAY_BUFFER, salmonGeo.normals, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 0, 0);

    const sPart = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, sPart);
    gl.bufferData(gl.ARRAY_BUFFER, salmonGeo.parts, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 1, gl.FLOAT, false, 0, 0);

    this.salmonInstPos = new Float32Array(256 * 4);
    this.salmonInstMeta = new Float32Array(256 * 4);
    this.salmonInstPosBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.salmonInstPosBuf);
    gl.bufferData(gl.ARRAY_BUFFER, this.salmonInstPos.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(3);
    gl.vertexAttribPointer(3, 4, gl.FLOAT, false, 0, 0);
    gl.vertexAttribDivisor(3, 1);

    this.salmonInstMetaBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.salmonInstMetaBuf);
    gl.bufferData(gl.ARRAY_BUFFER, this.salmonInstMeta.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(4);
    gl.vertexAttribPointer(4, 4, gl.FLOAT, false, 0, 0);
    gl.vertexAttribDivisor(4, 1);

    // --- Instanced Quads (Shadows + Ripples + Spring Rings) ---
    this.maxQuads = 512;
    this.quadInstPos = new Float32Array(this.maxQuads * 4);
    this.quadInstMeta = new Float32Array(this.maxQuads * 4);
    this.quadVao = gl.createVertexArray();
    gl.bindVertexArray(this.quadVao);
    const qCorner = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, qCorner);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1]),
      gl.STATIC_DRAW
    );
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    this.quadPosBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quadPosBuf);
    gl.bufferData(gl.ARRAY_BUFFER, this.quadInstPos.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 0, 0);
    gl.vertexAttribDivisor(1, 1);

    this.quadMetaBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quadMetaBuf);
    gl.bufferData(gl.ARRAY_BUFFER, this.quadInstMeta.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 0, 0);
    gl.vertexAttribDivisor(2, 1);

    // --- Particles Buffer ---
    this.maxParticles = 3000;
    this.partPosSize = new Float32Array(this.maxParticles * 4);
    this.partTypeLife = new Float32Array(this.maxParticles * 2);
    this.particleVao = gl.createVertexArray();
    gl.bindVertexArray(this.particleVao);
    this.partPosBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.partPosBuf);
    gl.bufferData(gl.ARRAY_BUFFER, this.partPosSize.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);

    this.partTypeBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.partTypeBuf);
    gl.bufferData(gl.ARRAY_BUFFER, this.partTypeLife.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 0, 0);

    // --- Brush Cursor Ring ---
    this.cursorSegs = 48;
    this.cursorVerts = new Float32Array(this.cursorSegs * 3);
    this.cursorVao = gl.createVertexArray();
    gl.bindVertexArray(this.cursorVao);
    this.cursorBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.cursorBuf);
    gl.bufferData(gl.ARRAY_BUFFER, this.cursorVerts.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);

    gl.bindVertexArray(null);
  }

  _createPropVao(geo, maxInst) {
    const gl = this.gl;
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);

    const bPos = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, bPos);
    gl.bufferData(gl.ARRAY_BUFFER, geo.positions, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);

    const bNorm = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, bNorm);
    gl.bufferData(gl.ARRAY_BUFFER, geo.normals, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 0, 0);

    const bCol = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, bCol);
    gl.bufferData(gl.ARRAY_BUFFER, geo.colors, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 3, gl.FLOAT, false, 0, 0);

    const instPos = new Float32Array(maxInst * 4);
    const instRot = new Float32Array(maxInst * 2);

    const bIPos = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, bIPos);
    gl.bufferData(gl.ARRAY_BUFFER, instPos.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(3);
    gl.vertexAttribPointer(3, 4, gl.FLOAT, false, 0, 0);
    gl.vertexAttribDivisor(3, 1);

    const bIRot = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, bIRot);
    gl.bufferData(gl.ARRAY_BUFFER, instRot.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(4);
    gl.vertexAttribPointer(4, 2, gl.FLOAT, false, 0, 0);
    gl.vertexAttribDivisor(4, 1);

    return { vao, vertCount: geo.vertexCount, instPos, instRot, bIPos, bIRot, count: 0 };
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = this.canvas.getBoundingClientRect();
    const w = Math.max(1, Math.floor(rect.width * dpr));
    const h = Math.max(1, Math.floor(rect.height * dpr));
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
    this.viewportW = w;
    this.viewportH = h;
    this.gl.viewport(0, 0, w, h);
  }

  _updateCamera() {
    const cp = Math.cos(this.camPitch);
    const sp = Math.sin(this.camPitch);
    const cy = Math.cos(this.camYaw);
    const sy = Math.sin(this.camYaw);
    this.eye[0] = this.camTarget[0] + this.camDist * cp * sy;
    this.eye[1] = this.camTarget[1] + this.camDist * sp;
    this.eye[2] = this.camTarget[2] + this.camDist * cp * cy;

    const aspect = this.viewportW / Math.max(1, this.viewportH);
    const proj = mat4Perspective((42 * Math.PI) / 180, aspect, 0.5, 220.0);
    const view = mat4LookAt(this.eye, this.camTarget, [0, 1, 0]);
    this.viewProj = mat4Multiply(proj, view);
    this.invViewProj = mat4Invert(this.viewProj) || this.invViewProj;
  }

  /** Raycast normalized screen coords (nx in [-1,1], ny in [-1,1]) onto the heightfield */
  pickWorld(nx, ny) {
    const inv = this.invViewProj;
    const unproject = (z) => {
      const x = inv[0] * nx + inv[4] * ny + inv[8] * z + inv[12];
      const y = inv[1] * nx + inv[5] * ny + inv[9] * z + inv[13];
      const zz = inv[2] * nx + inv[6] * ny + inv[10] * z + inv[14];
      const w = inv[3] * nx + inv[7] * ny + inv[11] * z + inv[15];
      return [x / w, y / w, zz / w];
    };
    const p0 = unproject(-1);
    const p1 = unproject(1);
    let dx = p1[0] - p0[0], dy = p1[1] - p0[1], dz = p1[2] - p0[2];
    const len = Math.hypot(dx, dy, dz) || 1;
    dx /= len; dy /= len; dz /= len;

    const half = this.sim.worldSize * 0.5;
    let prevT = 0;
    for (let t = 2.0; t < 130.0; t += 0.55) {
      const rx = p0[0] + dx * t;
      const ry = p0[1] + dy * t;
      const rz = p0[2] + dz * t;
      if (rx >= -half && rx <= half && rz >= -half && rz <= half) {
        const s = this.sim.sampleAtWorld(rx, rz);
        const surf = Math.max(s.groundH, s.surfaceH);
        if (ry <= surf) {
          // Refine hit with binary search
          let lo = prevT, hi = t;
          for (let k = 0; k < 5; k++) {
            const mid = (lo + hi) * 0.5;
            const mx = p0[0] + dx * mid;
            const my = p0[1] + dy * mid;
            const mz = p0[2] + dz * mid;
            const ms = this.sim.sampleAtWorld(mx, mz);
            if (my <= Math.max(ms.groundH, ms.surfaceH)) hi = mid;
            else lo = mid;
          }
          const hx = p0[0] + dx * hi;
          const hz = p0[2] + dz * hi;
          return { x: hx, z: hz };
        }
      }
      prevT = t;
    }
    return null;
  }

  _uploadTerrainAndWater() {
    const gl = this.gl;
    const sim = this.sim;
    const N = sim.N;
    const inv2L = 1 / (2 * sim.cellSize);

    // Update terrain & water vertex arrays
    const tPos = this.terrainPos;
    const tNorm = this.terrainNorm;
    const tData = this.terrainData;
    const wPos = this.waterPos;
    const wNorm = this.waterNorm;
    const wData = this.waterData;

    for (let gz = 0; gz < N; gz++) {
      const wz = sim.gridToWorldZ(gz);
      const row = gz * N;
      const gzM = Math.max(0, gz - 1);
      const gzP = Math.min(N - 1, gz + 1);
      for (let gx = 0; gx < N; gx++) {
        const i = row + gx;
        const wx = sim.gridToWorldX(gx);
        const g = sim.terrain[i] + sim.dam[i];
        const w = sim.water[i];
        const surf = g + w;

        const p3 = i * 3;
        const p4 = i * 4;
        tPos[p3] = wx;
        tPos[p3 + 1] = g;
        tPos[p3 + 2] = wz;

        tData[p4] = w;
        tData[p4 + 1] = sim.wetness[i];
        tData[p4 + 2] = sim.dam[i];
        tData[p4 + 3] = 0.0;

        wPos[p3] = wx;
        wPos[p3 + 1] = w > 0.01 ? surf : g - 0.08;
        wPos[p3 + 2] = wz;

        wData[p4] = w;
        wData[p4 + 1] = sim.velX[i];
        wData[p4 + 2] = sim.velZ[i];
        wData[p4 + 3] = sim.foam[i];

        // Terrain normal
        const gxM = Math.max(0, gx - 1);
        const gxP = Math.min(N - 1, gx + 1);
        const gL = sim.terrain[row + gxM] + sim.dam[row + gxM];
        const gR = sim.terrain[row + gxP] + sim.dam[row + gxP];
        const gT = sim.terrain[gzM * N + gx] + sim.dam[gzM * N + gx];
        const gB = sim.terrain[gzP * N + gx] + sim.dam[gzP * N + gx];
        let nx = -(gR - gL) * inv2L;
        let ny = 1.0;
        let nz = -(gB - gT) * inv2L;
        let nl = Math.hypot(nx, ny, nz) || 1;
        tNorm[p3] = nx / nl;
        tNorm[p3 + 1] = ny / nl;
        tNorm[p3 + 2] = nz / nl;

        // Water surface normal
        const sL = gL + sim.water[row + gxM];
        const sR = gR + sim.water[row + gxP];
        const sT = gT + sim.water[gzM * N + gx];
        const sB = gB + sim.water[gzP * N + gx];
        nx = -(sR - sL) * inv2L;
        ny = 1.0;
        nz = -(sB - sT) * inv2L;
        nl = Math.hypot(nx, ny, nz) || 1;
        wNorm[p3] = nx / nl;
        wNorm[p3 + 1] = ny / nl;
        wNorm[p3 + 2] = nz / nl;
      }
    }

    // Update 4 tabletop diorama plinth skirts
    const plinthBottom = -3.4;
    let vOff = this.terrainGridVerts;
    const writeSkirtSide = (getCell, normal) => {
      for (let k = 0; k < N; k++) {
        const [gx, gz] = getCell(k);
        const i = gz * N + gx;
        const wx = sim.gridToWorldX(gx);
        const wz = sim.gridToWorldZ(gz);
        const g = sim.terrain[i] + sim.dam[i];

        for (let b = 0; b < 2; b++) {
          const vi = vOff++;
          tPos[vi * 3] = wx;
          tPos[vi * 3 + 1] = b === 0 ? g : plinthBottom;
          tPos[vi * 3 + 2] = wz;
          tNorm[vi * 3] = normal[0];
          tNorm[vi * 3 + 1] = normal[1];
          tNorm[vi * 3 + 2] = normal[2];
          tData[vi * 4] = 0;
          tData[vi * 4 + 1] = 0;
          tData[vi * 4 + 2] = 0;
          tData[vi * 4 + 3] = 1.0; // isSkirt = 1
        }
      }
    };
    writeSkirtSide((k) => [k, 0], [0, 0, -1]);
    writeSkirtSide((k) => [N - 1 - k, N - 1], [0, 0, 1]);
    writeSkirtSide((k) => [0, N - 1 - k], [-1, 0, 0]);
    writeSkirtSide((k) => [N - 1, k], [1, 0, 0]);

    // Upload buffers
    gl.bindBuffer(gl.ARRAY_BUFFER, this.terrainPosBuf);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, tPos);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.terrainNormBuf);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, tNorm);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.terrainDataBuf);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, tData);

    gl.bindBuffer(gl.ARRAY_BUFFER, this.waterPosBuf);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, wPos);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.waterNormBuf);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, wNorm);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.waterDataBuf);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, wData);

    // Update pines & rocks when terrain changed
    if (sim.terrainDirty) {
      let pCount = 0;
      let rCount = 0;
      for (let k = 0; k < sim.props.length; k++) {
        const pr = sim.props[k];
        const s = sim.sampleAtWorld(pr.x, pr.z);
        if (s.waterD > 0.55) continue; // hide trees if flooded deep
        if (pr.type === "pine" && pCount < 256) {
          this.pineMesh.instPos[pCount * 4] = pr.x;
          this.pineMesh.instPos[pCount * 4 + 1] = s.groundH - 0.08;
          this.pineMesh.instPos[pCount * 4 + 2] = pr.z;
          this.pineMesh.instPos[pCount * 4 + 3] = pr.scale;
          this.pineMesh.instRot[pCount * 2] = pr.rot;
          this.pineMesh.instRot[pCount * 2 + 1] = pr.tint;
          pCount++;
        } else if (pr.type === "rock" && rCount < 256) {
          this.rockMesh.instPos[rCount * 4] = pr.x;
          this.rockMesh.instPos[rCount * 4 + 1] = s.groundH - 0.05;
          this.rockMesh.instPos[rCount * 4 + 2] = pr.z;
          this.rockMesh.instPos[rCount * 4 + 3] = pr.scale;
          this.rockMesh.instRot[rCount * 2] = pr.rot;
          this.rockMesh.instRot[rCount * 2 + 1] = pr.tint;
          rCount++;
        }
      }
      this.pineMesh.count = pCount;
      this.rockMesh.count = rCount;
      gl.bindBuffer(gl.ARRAY_BUFFER, this.pineMesh.bIPos);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.pineMesh.instPos.subarray(0, pCount * 4));
      gl.bindBuffer(gl.ARRAY_BUFFER, this.pineMesh.bIRot);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.pineMesh.instRot.subarray(0, pCount * 2));
      gl.bindBuffer(gl.ARRAY_BUFFER, this.rockMesh.bIPos);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.rockMesh.instPos.subarray(0, rCount * 4));
      gl.bindBuffer(gl.ARRAY_BUFFER, this.rockMesh.bIRot);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.rockMesh.instRot.subarray(0, rCount * 2));
      sim.terrainDirty = false;
    }
  }

  render(salmonSystem, particleSystem, rippleSystem) {
    const t0 = performance.now();
    const gl = this.gl;
    this.resize();
    this._updateCamera();
    this._uploadTerrainAndWater();

    const weatherVal = this.weather === "rain" ? 1.0 : this.weather === "snow" ? 2.0 : 0.0;
    const sunDir = [-0.52, 0.78, -0.35];

    gl.clearColor(0.18, 0.34, 0.52, 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    // 1. Sky Dome
    gl.disable(gl.DEPTH_TEST);
    gl.depthMask(false);
    gl.useProgram(this.skyProg);
    gl.uniform1f(gl.getUniformLocation(this.skyProg, "uWeather"), weatherVal);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    // 2. Opaque Diorama Terrain + Plinth + Caustics
    gl.enable(gl.DEPTH_TEST);
    gl.depthMask(true);
    gl.disable(gl.BLEND);
    gl.useProgram(this.terrainProg);
    gl.uniformMatrix4fv(gl.getUniformLocation(this.terrainProg, "uViewProj"), false, this.viewProj);
    gl.uniform1f(gl.getUniformLocation(this.terrainProg, "uTime"), this.sim.simTime);
    gl.uniform1f(gl.getUniformLocation(this.terrainProg, "uCausticStrength"), this.causticStrength);
    gl.uniform1f(gl.getUniformLocation(this.terrainProg, "uWeather"), weatherVal);
    gl.uniform1f(gl.getUniformLocation(this.terrainProg, "uOceanLevel"), this.sim.oceanLevel);
    gl.uniform3fv(gl.getUniformLocation(this.terrainProg, "uSunDir"), sunDir);
    gl.bindVertexArray(this.terrainVao);
    gl.drawElements(gl.TRIANGLES, this.terrainIndexCount, gl.UNSIGNED_INT, 0);

    // 3. Instanced Pines & Mossy Boulders
    gl.useProgram(this.propProg);
    gl.uniformMatrix4fv(gl.getUniformLocation(this.propProg, "uViewProj"), false, this.viewProj);
    gl.uniform3fv(gl.getUniformLocation(this.propProg, "uSunDir"), sunDir);
    gl.uniform1f(gl.getUniformLocation(this.propProg, "uWeather"), weatherVal);
    if (this.pineMesh.count > 0) {
      gl.bindVertexArray(this.pineMesh.vao);
      gl.drawArraysInstanced(gl.TRIANGLES, 0, this.pineMesh.vertCount, this.pineMesh.count);
    }
    if (this.rockMesh.count > 0) {
      gl.bindVertexArray(this.rockMesh.vao);
      gl.drawArraysInstanced(gl.TRIANGLES, 0, this.rockMesh.vertCount, this.rockMesh.count);
    }

    // 4. Underwater Salmon Shadows (blended onto riverbed BEFORE salmon & water)
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.depthMask(false);
    let qCount = 0;
    if (salmonSystem && salmonSystem.fish.length > 0) {
      for (let i = 0; i < salmonSystem.fish.length && qCount < this.maxQuads; i++) {
        const f = salmonSystem.fish[i];
        this.quadInstPos[qCount * 4] = f.x;
        this.quadInstPos[qCount * 4 + 1] = f.groundY + 0.04;
        this.quadInstPos[qCount * 4 + 2] = f.z;
        this.quadInstPos[qCount * 4 + 3] = f.size * 0.92;
        this.quadInstMeta[qCount * 4] = f.heading;
        this.quadInstMeta[qCount * 4 + 1] = f.state === "leap" ? 0.25 : 0.44;
        this.quadInstMeta[qCount * 4 + 2] = 0.0; // shadow
        this.quadInstMeta[qCount * 4 + 3] = 0.0;
        qCount++;
      }
    }
    if (qCount > 0) {
      gl.useProgram(this.quadProg);
      gl.uniformMatrix4fv(gl.getUniformLocation(this.quadProg, "uViewProj"), false, this.viewProj);
      gl.bindVertexArray(this.quadVao);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.quadPosBuf);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.quadInstPos.subarray(0, qCount * 4));
      gl.bindBuffer(gl.ARRAY_BUFFER, this.quadMetaBuf);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.quadInstMeta.subarray(0, qCount * 4));
      gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, qCount);
    }

    // 5. Instanced 3D Low-Poly Salmon (opaque, depth-tested — visible underwater AND breaching!)
    if (salmonSystem && salmonSystem.fish.length > 0) {
      gl.disable(gl.BLEND);
      gl.depthMask(true);
      const count = Math.min(salmonSystem.fish.length, 256);
      for (let i = 0; i < count; i++) {
        const f = salmonSystem.fish[i];
        this.salmonInstPos[i * 4] = f.x;
        this.salmonInstPos[i * 4 + 1] = f.y;
        this.salmonInstPos[i * 4 + 2] = f.z;
        this.salmonInstPos[i * 4 + 3] = f.size;
        this.salmonInstMeta[i * 4] = f.heading;
        this.salmonInstMeta[i * 4 + 1] = f.pitch;
        this.salmonInstMeta[i * 4 + 2] = f.phase;
        this.salmonInstMeta[i * 4 + 3] = f.variant;
      }
      gl.useProgram(this.salmonProg);
      gl.uniformMatrix4fv(gl.getUniformLocation(this.salmonProg, "uViewProj"), false, this.viewProj);
      gl.uniform3fv(gl.getUniformLocation(this.salmonProg, "uSunDir"), sunDir);
      gl.bindVertexArray(this.salmonVao);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.salmonInstPosBuf);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.salmonInstPos.subarray(0, count * 4));
      gl.bindBuffer(gl.ARRAY_BUFFER, this.salmonInstMetaBuf);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.salmonInstMeta.subarray(0, count * 4));
      gl.drawArraysInstanced(gl.TRIANGLES, 0, this.salmonVertCount, count);
    }

    // 6. Translucent Water Surface (with 3 live modes + Split-Screen Wipe!)
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.depthMask(false);
    gl.useProgram(this.waterProg);
    gl.uniformMatrix4fv(gl.getUniformLocation(this.waterProg, "uViewProj"), false, this.viewProj);
    gl.uniform1f(gl.getUniformLocation(this.waterProg, "uTime"), this.sim.simTime);
    gl.uniform3fv(gl.getUniformLocation(this.waterProg, "uEye"), this.eye);
    gl.uniform3fv(gl.getUniformLocation(this.waterProg, "uSunDir"), sunDir);
    gl.uniform1f(gl.getUniformLocation(this.waterProg, "uViewportW"), this.viewportW);
    gl.uniform1i(gl.getUniformLocation(this.waterProg, "uSplitEnabled"), this.splitEnabled ? 1 : 0);
    gl.uniform1f(gl.getUniformLocation(this.waterProg, "uSplitX"), this.splitX);
    gl.uniform1i(gl.getUniformLocation(this.waterProg, "uModeLeft"), this.renderModeLeft);
    gl.uniform1i(gl.getUniformLocation(this.waterProg, "uModeRight"), this.renderModeRight);
    gl.uniform1f(gl.getUniformLocation(this.waterProg, "uClarity"), this.waterClarity);
    gl.uniform1f(gl.getUniformLocation(this.waterProg, "uFoamStrength"), this.foamStrength);
    gl.uniform1f(gl.getUniformLocation(this.waterProg, "uWaveStrength"), this.waveStrength);
    gl.uniform1f(gl.getUniformLocation(this.waterProg, "uWeather"), weatherVal);
    gl.bindVertexArray(this.waterVao);
    gl.drawElements(gl.TRIANGLES, this.waterIndexCount, gl.UNSIGNED_INT, 0);

    // 7. Surface Ripple Rings + Spring Emitter Rings
    let rCount = 0;
    if (rippleSystem) {
      for (let i = 0; i < rippleSystem.max && rCount < this.maxQuads; i++) {
        if (!rippleSystem.active[i]) continue;
        const normAge = rippleSystem.age[i] / rippleSystem.life[i];
        this.quadInstPos[rCount * 4] = rippleSystem.x[i];
        this.quadInstPos[rCount * 4 + 1] = rippleSystem.y[i] + 0.03;
        this.quadInstPos[rCount * 4 + 2] = rippleSystem.z[i];
        this.quadInstPos[rCount * 4 + 3] = (0.18 + normAge * rippleSystem.maxRadius[i]);
        this.quadInstMeta[rCount * 4] = 0;
        this.quadInstMeta[rCount * 4 + 1] = (1.0 - normAge) * 0.65;
        this.quadInstMeta[rCount * 4 + 2] = 1.0; // ripple
        this.quadInstMeta[rCount * 4 + 3] = 0;
        rCount++;
      }
    }
    // Spring rings
    for (let s = 0; s < this.sim.springs.length && rCount < this.maxQuads; s++) {
      const sp = this.sim.springs[s];
      const idx = sp.gz * this.sim.N + sp.gx;
      const wx = this.sim.gridToWorldX(sp.gx);
      const wz = this.sim.gridToWorldZ(sp.gz);
      const wy = this.sim.terrain[idx] + this.sim.dam[idx] + this.sim.water[idx] + 0.06;
      const pulse = 0.65 + 0.25 * Math.sin(this.sim.simTime * 4.5 + s);
      this.quadInstPos[rCount * 4] = wx;
      this.quadInstPos[rCount * 4 + 1] = wy;
      this.quadInstPos[rCount * 4 + 2] = wz;
      this.quadInstPos[rCount * 4 + 3] = pulse;
      this.quadInstMeta[rCount * 4] = 0;
      this.quadInstMeta[rCount * 4 + 1] = 0.85;
      this.quadInstMeta[rCount * 4 + 2] = 2.0; // spring
      this.quadInstMeta[rCount * 4 + 3] = 0;
      rCount++;
    }
    if (rCount > 0) {
      gl.useProgram(this.quadProg);
      gl.uniformMatrix4fv(gl.getUniformLocation(this.quadProg, "uViewProj"), false, this.viewProj);
      gl.bindVertexArray(this.quadVao);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.quadPosBuf);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.quadInstPos.subarray(0, rCount * 4));
      gl.bindBuffer(gl.ARRAY_BUFFER, this.quadMetaBuf);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.quadInstMeta.subarray(0, rCount * 4));
      gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, rCount);
    }

    // 8. Unified Particles (Spray, Mist, Splash, Bubbles, Rain, Snow)
    if (particleSystem && particleSystem.activeCount > 0) {
      let pCount = 0;
      for (let i = 0; i < particleSystem.max && pCount < this.maxParticles; i++) {
        if (!particleSystem.active[i]) continue;
        this.partPosSize[pCount * 4] = particleSystem.x[i];
        this.partPosSize[pCount * 4 + 1] = particleSystem.y[i];
        this.partPosSize[pCount * 4 + 2] = particleSystem.z[i];
        this.partPosSize[pCount * 4 + 3] = particleSystem.size[i];
        this.partTypeLife[pCount * 2] = particleSystem.type[i];
        this.partTypeLife[pCount * 2 + 1] = particleSystem.age[i] / particleSystem.life[i];
        pCount++;
      }
      if (pCount > 0) {
        gl.useProgram(this.particleProg);
        gl.uniformMatrix4fv(gl.getUniformLocation(this.particleProg, "uViewProj"), false, this.viewProj);
        gl.uniform1f(gl.getUniformLocation(this.particleProg, "uViewportH"), this.viewportH);
        gl.bindVertexArray(this.particleVao);
        gl.bindBuffer(gl.ARRAY_BUFFER, this.partPosBuf);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.partPosSize.subarray(0, pCount * 4));
        gl.bindBuffer(gl.ARRAY_BUFFER, this.partTypeBuf);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.partTypeLife.subarray(0, pCount * 2));
        gl.drawArrays(gl.POINTS, 0, pCount);
      }
    }

    // 9. Interactive 3D Brush Ring Cursor
    if (this.cursorActive) {
      for (let k = 0; k < this.cursorSegs; k++) {
        const a = (k / this.cursorSegs) * Math.PI * 2;
        const cx = this.cursorX + Math.cos(a) * this.cursorRadius;
        const cz = this.cursorZ + Math.sin(a) * this.cursorRadius;
        const s = this.sim.sampleAtWorld(cx, cz);
        this.cursorVerts[k * 3] = cx;
        this.cursorVerts[k * 3 + 1] = Math.max(s.groundH, s.surfaceH) + 0.16;
        this.cursorVerts[k * 3 + 2] = cz;
      }
      gl.useProgram(this.cursorProg);
      gl.uniformMatrix4fv(gl.getUniformLocation(this.cursorProg, "uViewProj"), false, this.viewProj);
      gl.uniform3fv(gl.getUniformLocation(this.cursorProg, "uColor"), this.cursorColor);
      gl.bindVertexArray(this.cursorVao);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.cursorBuf);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.cursorVerts);
      gl.drawArrays(gl.LINE_LOOP, 0, this.cursorSegs);
    }

    gl.depthMask(true);
    gl.bindVertexArray(null);
    this.lastRenderMs = performance.now() - t0;
  }
}
