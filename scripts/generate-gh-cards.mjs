#!/usr/bin/env node
/**
 * Generates GitHub profile SVG cards designed to harmonize natively with
 * GitHub Dark Default (#0d1117), GitHub Dark Dimmed (#22272e), and GitHub Light (#ffffff),
 * featuring true 3D perspective-projected rotating tensor lattices in pure SVG (SMIL).
 *
 * Output: public/gh/*.svg (served at https://filippo.lollato.dev/gh/*.svg)
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const outDir = path.join(root, 'public', 'gh');
fs.mkdirSync(outDir, { recursive: true });

/* Translucent GitHub-native surfaces adapt smoothly to both #0d1117 & #22272e */
const palette = {
  dark: {
    cardFill: 'rgba(13, 17, 23, 0.42)',
    cardFillGrad0: 'rgba(22, 27, 34, 0.55)',
    cardFillGrad1: 'rgba(13, 17, 23, 0.32)',
    codeBg: 'rgba(13, 17, 23, 0.46)',
    border: 'rgba(205, 217, 229, 0.16)',
    rule: 'rgba(205, 217, 229, 0.10)',
    ink: '#f0f6fc',
    ink2: '#adbac7',
    ink3: '#768390',
    signal: '#ff5722',
    signalSoft: 'rgba(255, 87, 34, 0.16)',
    ok: '#57ab5a',
    lineFront: 'rgba(205, 217, 229, 0.34)',
    lineBack: 'rgba(145, 152, 161, 0.16)',
    nodeNeutral: '#cdd9e5',
    kw: '#f47067',
    type: '#6cb6ff',
    macro: '#f69d50',
    fn: '#56d4dd',
    num: '#dcbdfb',
    str: '#8ddb8c',
    inlayFg: '#768390',
  },
  light: {
    cardFill: 'rgba(246, 248, 250, 0.72)',
    cardFillGrad0: 'rgba(255, 255, 255, 0.85)',
    cardFillGrad1: 'rgba(246, 248, 250, 0.75)',
    codeBg: 'rgba(255, 255, 255, 0.85)',
    border: 'rgba(31, 35, 40, 0.14)',
    rule: 'rgba(31, 35, 40, 0.09)',
    ink: '#1f2328',
    ink2: '#59636e',
    ink3: '#6e7781',
    signal: '#e04618',
    signalSoft: 'rgba(224, 70, 24, 0.11)',
    ok: '#1a7f37',
    lineFront: 'rgba(31, 35, 40, 0.26)',
    lineBack: 'rgba(31, 35, 40, 0.11)',
    nodeNeutral: '#24292f',
    kw: '#cf222e',
    type: '#0550ae',
    macro: '#953800',
    fn: '#0f766e',
    num: '#6639ba',
    str: '#116329',
    inlayFg: '#6e7781',
  },
};

const SANS = "-apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', sans-serif";
const MONO = "ui-monospace, SFMono-Regular, 'JetBrains Mono', Menlo, Consolas, monospace";

/* ── True 3D Perspective Rotating Tensor Generator (Pure SMIL SVG) ─────── */
function build3DRotatingTensor({
  nx,
  ny,
  nz,
  spacing,
  cx,
  cy,
  fov,
  camZ,
  frames,
  dur,
  dir,
  tiltX,
  tiltZ,
  signalIndices,
  t,
}) {
  // Build 3D grid points centered around (0,0,0)
  const pts = [];
  const idxOf = (ix, iy, iz) => (ix * ny + iy) * nz + iz;
  for (let ix = 0; ix < nx; ix++) {
    for (let iy = 0; iy < ny; iy++) {
      for (let iz = 0; iz < nz; iz++) {
        pts.push([
          (ix - (nx - 1) / 2) * spacing,
          (iy - (ny - 1) / 2) * spacing,
          (iz - (nz - 1) / 2) * spacing,
        ]);
      }
    }
  }

  // Split edges into outer frame edges (crisper) and inner lattice edges (subtler)
  const outerEdges = [];
  const innerEdges = [];
  const isOuter = (ix, iy, iz) =>
    (ix === 0 || ix === nx - 1 ? 1 : 0) +
      (iy === 0 || iy === ny - 1 ? 1 : 0) +
      (iz === 0 || iz === nz - 1 ? 1 : 0) >=
    2;

  for (let ix = 0; ix < nx; ix++) {
    for (let iy = 0; iy < ny; iy++) {
      for (let iz = 0; iz < nz; iz++) {
        const a = idxOf(ix, iy, iz);
        const neighbors = [
          [ix + 1, iy, iz],
          [ix, iy + 1, iz],
          [ix, iy, iz + 1],
        ];
        for (const [jx, jy, jz] of neighbors) {
          if (jx < nx && jy < ny && jz < nz) {
            const b = idxOf(jx, jy, jz);
            if (isOuter(ix, iy, iz) && isOuter(jx, jy, jz)) outerEdges.push([a, b]);
            else innerEdges.push([a, b]);
          }
        }
      }
    }
  }

  // Project a 3D point at animation progress u in [0, 1]
  // Full 360 deg Y rotation + subtle gentle X/Z breathing wobble for seamless loop
  function projectAll(u) {
    const ay = dir * u * Math.PI * 2;
    const ax = tiltX + Math.sin(u * Math.PI * 2) * 0.16;
    const az = tiltZ + Math.cos(u * Math.PI * 2) * 0.08;

    const cyA = Math.cos(ay), syA = Math.sin(ay);
    const cxA = Math.cos(ax), sxA = Math.sin(ax);
    const czA = Math.cos(az), szA = Math.sin(az);

    return pts.map(([x, y, z]) => {
      // Rotate Y
      const x1 = x * cyA + z * syA;
      const z1 = -x * syA + z * cyA;
      // Rotate X
      const y2 = y * cxA - z1 * sxA;
      const z2 = y * sxA + z1 * cxA;
      // Rotate Z
      const x3 = x1 * czA - y2 * szA;
      const y3 = x1 * szA + y2 * czA;

      const s = fov / (camZ + z2);
      return {
        x: cx + x3 * s,
        y: cy + y3 * s,
        z: z2,
        s,
      };
    });
  }

  const f1 = (v) => v.toFixed(1);
  const outerPaths = [];
  const innerPaths = [];
  const nodeTracks = pts.map(() => ({ cx: [], cy: [], r: [], op: [] }));

  for (let k = 0; k <= frames; k++) {
    const u = k / frames;
    const proj = projectAll(u);

    outerPaths.push(
      outerEdges
        .map(([a, b]) => `M${f1(proj[a].x)} ${f1(proj[a].y)}L${f1(proj[b].x)} ${f1(proj[b].y)}`)
        .join(''),
    );
    innerPaths.push(
      innerEdges
        .map(([a, b]) => `M${f1(proj[a].x)} ${f1(proj[a].y)}L${f1(proj[b].x)} ${f1(proj[b].y)}`)
        .join(''),
    );

    for (let i = 0; i < proj.length; i++) {
      const p = proj[i];
      // Normalize depth (-1 back .. +1 front)
      const depth = Math.max(0, Math.min(1, (1 - p.z / (spacing * 1.8)) * 0.5));
      const isSig = signalIndices.has(i);
      const radius = isSig ? 2.1 + depth * 1.4 : 1.1 + depth * 0.9;
      const op = isSig ? 0.45 + depth * 0.55 : 0.16 + depth * 0.42;
      nodeTracks[i].cx.push(f1(p.x));
      nodeTracks[i].cy.push(f1(p.y));
      nodeTracks[i].r.push(radius.toFixed(2));
      nodeTracks[i].op.push(op.toFixed(2));
    }
  }

  const circlesSvg = nodeTracks
    .map((tr, i) => {
      const fill = signalIndices.has(i) ? t.signal : t.nodeNeutral;
      return `<circle cx="${tr.cx[0]}" cy="${tr.cy[0]}" r="${tr.r[0]}" fill="${fill}" opacity="${tr.op[0]}">` +
        `<animate attributeName="cx" values="${tr.cx.join(';')}" dur="${dur}s" repeatCount="indefinite" />` +
        `<animate attributeName="cy" values="${tr.cy.join(';')}" dur="${dur}s" repeatCount="indefinite" />` +
        `<animate attributeName="r" values="${tr.r.join(';')}" dur="${dur}s" repeatCount="indefinite" />` +
        `<animate attributeName="opacity" values="${tr.op.join(';')}" dur="${dur}s" repeatCount="indefinite" />` +
        `</circle>`;
    })
    .join('\n    ');

  return `<g>
    <path d="${innerPaths[0]}" fill="none" stroke="${t.lineBack}" stroke-width="0.95" stroke-dasharray="2.5 2.5">
      <animate attributeName="d" values="${innerPaths.join(';')}" dur="${dur}s" repeatCount="indefinite" />
    </path>
    <path d="${outerPaths[0]}" fill="none" stroke="${t.lineFront}" stroke-width="1.25">
      <animate attributeName="d" values="${outerPaths.join(';')}" dur="${dur}s" repeatCount="indefinite" />
    </path>
    ${circlesSvg}
  </g>`;
}

/* ── 1. Animated 3D Rotating Tensor Hero Banner ─────────────────────────── */
function buildHero(mode) {
  const t = palette[mode];

  // Left: 3x3x3 cubic tensor rotating smoothly in true 3D perspective
  const leftTensor = build3DRotatingTensor({
    nx: 3,
    ny: 3,
    nz: 3,
    spacing: 36,
    cx: 96,
    cy: 122,
    fov: 320,
    camZ: 280,
    frames: 28,
    dur: 16,
    dir: 1,
    tiltX: 0.42,
    tiltZ: -0.14,
    signalIndices: new Set([0, 13, 22, 26]),
    t,
  });

  // Right: 3x3x2 counter-rotating tensor slice (representing tensor contraction)
  const rightTensor = build3DRotatingTensor({
    nx: 3,
    ny: 3,
    nz: 2,
    spacing: 38,
    cx: 744,
    cy: 124,
    fov: 320,
    camZ: 275,
    frames: 28,
    dur: 20,
    dir: -1,
    tiltX: -0.36,
    tiltZ: 0.16,
    signalIndices: new Set([1, 8, 14, 17]),
    t,
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 248" width="100%" role="img" aria-label="Filippo Lollato - AI Systems MSc and Teaching Assistant at University of Trento">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.cardFillGrad0}" />
      <stop offset="100%" stop-color="${t.cardFillGrad1}" />
    </linearGradient>
    <clipPath id="cardClip"><rect width="840" height="248" rx="14" /></clipPath>
  </defs>

  <rect x="0.6" y="0.6" width="838.8" height="246.8" rx="14" fill="url(#bgGrad)" stroke="${t.border}" stroke-width="1.2" />

  <g clip-path="url(#cardClip)">
    ${leftTensor}
    ${rightTensor}
  </g>

  <text x="420" y="64" text-anchor="middle" font-family="${MONO}" font-size="11" font-weight="600" fill="${t.signal}" letter-spacing="2.4">AI SYSTEMS MSc  ·  TEACHING ASSISTANT  ·  UNITRENTO</text>
  <text x="420" y="118" text-anchor="middle" font-family="${SANS}" font-size="46" font-weight="700" fill="${t.ink}" letter-spacing="-1.2">Filippo Lollato</text>
  <text x="420" y="156" text-anchor="middle" font-family="${SANS}" font-size="14" fill="${t.ink2}">Interested in production AI services, AI integration, and multi-agent systems.</text>

  <line x1="160" y1="192" x2="680" y2="192" stroke="${t.rule}" stroke-width="1" />
  <text x="242" y="218" text-anchor="middle" font-family="${MONO}" font-size="11" fill="${t.ink3}">STUDYING  <tspan fill="${t.ink}" font-weight="500">MSc AI Systems · UniTN</tspan></text>
  <text x="468" y="218" text-anchor="middle" font-family="${MONO}" font-size="11" fill="${t.ink3}">ROLE  <tspan fill="${t.ink}" font-weight="500">Teaching Assistant</tspan></text>
  <text x="642" y="218" text-anchor="middle" font-family="${MONO}" font-size="11" fill="${t.ink3}">BASE  <tspan fill="${t.ink}" font-weight="500">Trento, IT</tspan></text>
</svg>
`;
}

/* ── 2. incin Split Workbench Card (CUDA Target API + incin-lsp) ────────── */
function buildIncin(mode) {
  const t = palette[mode];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 310" width="100%" role="img" aria-label="incin - Rust deep learning framework with compile-time tensor shape checking on CUDA">
  <rect x="0.6" y="0.6" width="838.8" height="308.8" rx="14" fill="${t.cardFill}" stroke="${t.border}" stroke-width="1.2" />

  <text x="26" y="34" font-family="${MONO}" font-size="10.5" fill="${t.signal}" letter-spacing="1.4">01 · SOLO PROJECT · BSc THESIS · CRATES.IO</text>
  <text x="814" y="34" text-anchor="end" font-family="${MONO}" font-size="11" fill="${t.ink3}">github.com/xupremix/incin ↗</text>
  <text x="26" y="64" font-family="${SANS}" font-size="24" font-weight="700" fill="${t.ink}" letter-spacing="-0.6">incin</text>
  <text x="96" y="62" font-family="${SANS}" font-size="13" fill="${t.ink2}">Compile-time tensor shape, dtype &amp; device verification in Rust + incin-lsp diagnostics</text>

  <rect x="24" y="82" width="792" height="184" rx="10" fill="${t.codeBg}" stroke="${t.border}" stroke-width="1" />
  <line x1="24" y1="112" x2="816" y2="112" stroke="${t.rule}" stroke-width="1" />
  <line x1="432" y1="82" x2="432" y2="266" stroke="${t.rule}" stroke-width="1" />

  <text x="40" y="101" font-family="${MONO}" font-size="11" fill="${t.ink2}">src/main.rs</text>
  <text x="416" y="101" text-anchor="end" font-family="${MONO}" font-size="10.5" fill="${t.ink3}">Cuda::new(0) · 8 ≠ 3</text>

  <text x="448" y="101" font-family="${MONO}" font-size="11" fill="${t.ink2}">incin-lsp · E0277</text>
  <rect x="708" y="89" width="96" height="17" rx="8.5" fill="${t.signalSoft}" />
  <text x="756" y="100.5" text-anchor="middle" font-family="${MONO}" font-size="9.5" font-weight="600" fill="${t.signal}">diagnostic + fix</text>

  <g font-family="${MONO}" font-size="11.2" xml:space="preserve">
    <text x="40" y="136"><tspan fill="${t.kw}" font-weight="600">use</tspan><tspan fill="${t.ink}"> </tspan><tspan fill="${t.type}" font-weight="500">incin</tspan><tspan fill="${t.ink}">::prelude::*;</tspan></text>

    <text x="40" y="160"><tspan fill="${t.kw}" font-weight="600">let</tspan><tspan fill="${t.ink}"> gpu = </tspan><tspan fill="${t.type}" font-weight="500">Cuda</tspan><tspan fill="${t.ink}">::</tspan><tspan fill="${t.fn}">new</tspan><tspan fill="${t.ink}">(</tspan><tspan fill="${t.num}">0</tspan><tspan fill="${t.ink}">);</tspan></text>

    <text x="40" y="180"><tspan fill="${t.kw}" font-weight="600">let</tspan><tspan fill="${t.ink}"> x </tspan><tspan fill="${t.inlayFg}" font-size="10">: [4, 8]</tspan><tspan fill="${t.ink}"> = gpu.</tspan><tspan fill="${t.fn}">zeros</tspan><tspan fill="${t.ink}">(</tspan><tspan fill="${t.macro}" font-weight="500">shape!</tspan><tspan fill="${t.ink}">[</tspan><tspan fill="${t.num}">4</tspan><tspan fill="${t.ink}">, </tspan><tspan fill="${t.num}">8</tspan><tspan fill="${t.ink}">])?;</tspan></text>

    <text x="40" y="198"><tspan fill="${t.kw}" font-weight="600">let</tspan><tspan fill="${t.ink}"> w </tspan><tspan fill="${t.inlayFg}" font-size="10">: [8, 2]</tspan><tspan fill="${t.ink}"> = gpu.</tspan><tspan fill="${t.fn}">zeros</tspan><tspan fill="${t.ink}">(</tspan><tspan fill="${t.macro}" font-weight="500">shape!</tspan><tspan fill="${t.ink}">[</tspan><tspan fill="${t.num}">8</tspan><tspan fill="${t.ink}">, </tspan><tspan fill="${t.num}">2</tspan><tspan fill="${t.ink}">])?;</tspan></text>

    <text x="40" y="216"><tspan fill="${t.kw}" font-weight="600">let</tspan><tspan fill="${t.ink}"> y </tspan><tspan fill="${t.inlayFg}" font-size="10">: [4, 2]</tspan><tspan fill="${t.ink}"> = x.</tspan><tspan fill="${t.fn}">matmul</tspan><tspan fill="${t.ink}">(&amp;w)?;</tspan></text>

    <text x="40" y="236"><tspan fill="${t.kw}" font-weight="600">let</tspan><tspan fill="${t.ink}"> bad </tspan><tspan fill="${t.inlayFg}" font-size="10">: [3, 8]</tspan><tspan fill="${t.ink}"> = gpu.</tspan><tspan fill="${t.fn}">zeros</tspan><tspan fill="${t.ink}">(</tspan><tspan fill="${t.macro}" font-weight="500">shape!</tspan><tspan fill="${t.ink}">[</tspan><tspan fill="${t.num}">3</tspan><tspan fill="${t.ink}">, </tspan><tspan fill="${t.num}">8</tspan><tspan fill="${t.ink}">])?;</tspan></text>

    <text x="40" y="254"><tspan fill="${t.kw}" font-weight="600">let</tspan><tspan fill="${t.ink}"> _ = x.</tspan><tspan fill="${t.fn}">matmul</tspan><tspan fill="${t.ink}">(&amp;bad)?;</tspan></text>
    <path d="M 108 257 q 3 2.5 6 0 t 6 0 t 6 0 t 6 0 t 6 0 t 6 0 t 6 0 t 6 0 t 6 0 t 6 0 t 6 0 t 6 0 t 6 0" fill="none" stroke="${t.signal}" stroke-width="1.3" />
  </g>

  <g font-family="${MONO}" font-size="11">
    <text x="448" y="136"><tspan fill="${t.signal}" font-weight="600">error[E0277]</tspan><tspan fill="${t.ink2}">: Cannot matrix-multiply</tspan></text>
    <text x="462" y="152" fill="${t.ink2}">shape \`(4, 8)\` with \`(3, 8)\`</text>

    <text x="462" y="178" fill="${t.ink2}">lhs shape = (4, 8)</text>
    <text x="568" y="193" fill="${t.signal}" font-weight="600">^ inner dim = 8</text>
    <text x="462" y="209" fill="${t.ink2}">rhs shape = (3, 8)</text>
    <text x="548" y="224" fill="${t.signal}" font-weight="600">^ inner dim = 3</text>

    <text x="448" y="249" fill="${t.ink}" font-weight="500">8 ≠ 3 → change inner dim 8↔3 (or transpose).</text>
  </g>

  <text x="26" y="291" font-family="${MONO}" font-size="11" fill="${t.ink3}">Rust  ·  Target-First API  ·  Autograd  ·  ONNX  ·  CUDA / WGPU / CPU  ·  incin-lsp  ·  cargo-incin</text>
</svg>
`;
}

/* ── 3. ASA Autobots Summary + Real Tool Schema Card ────────────────────── */
function buildAsa(mode) {
  const t = palette[mode];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 198" width="100%" role="img" aria-label="ASA Autobots - Cooperative BDI + Llama 3.3 70B + PDDL multi-agent system">
  <rect x="0.6" y="0.6" width="838.8" height="196.8" rx="14" fill="${t.cardFill}" stroke="${t.border}" stroke-width="1.2" />

  <text x="26" y="32" font-family="${MONO}" font-size="10.5" fill="${t.signal}" letter-spacing="1.4">02 · CO-LEAD · TEAM OF 2 · 91.5% TEST COVERAGE</text>
  <text x="814" y="32" text-anchor="end" font-family="${MONO}" font-size="11" fill="${t.ink3}">ale-bena/asa-autobots ↗</text>

  <text x="26" y="60" font-family="${SANS}" font-size="20" font-weight="700" fill="${t.ink}" letter-spacing="-0.4">ASA Autobots</text>

  <text x="26" y="84" font-family="${SANS}" font-size="13" fill="${t.ink2}">Cooperative two-agent Deliveroo system pairing a BDI Physical Executor (Agent 1)</text>
  <text x="26" y="102" font-family="${SANS}" font-size="13" fill="${t.ink2}">with an LLM Cognitive Coordinator (Agent 2, llama-3.3-70b) over P2P contracts,</text>
  <text x="26" y="120" font-family="${SANS}" font-size="13" fill="${t.ink2}">plus a STRIPS PDDL fallback (deliveroo-crates) for pushable crate clearance.</text>

  <text x="26" y="144" font-family="${MONO}" font-size="10.8" fill="${t.ink3}">Tools: <tspan fill="${t.ink2}">cooperate_with_agent · move_agent_to_coordinate</tspan></text>
  <text x="72" y="159" font-family="${MONO}" font-size="10.8" fill="${t.ink2}">evaluate_math_expression · get_local_context</text>
  <text x="26" y="180" font-family="${MONO}" font-size="11" fill="${t.ink3}">Node.js  ·  BDI  ·  Llama 3.3 70B  ·  STRIPS PDDL  ·  P2P</text>

  <rect x="540" y="48" width="274" height="134" rx="9" fill="${t.codeBg}" stroke="${t.border}" stroke-width="1" />
  <text x="554" y="68" font-family="${MONO}" font-size="10.5" font-weight="600" fill="${t.signal}">cooperate_with_agent</text>
  <text x="802" y="68" text-anchor="end" font-family="${MONO}" font-size="9.5" fill="${t.ok}">toolsRegistry.js</text>
  <line x1="540" y1="77" x2="814" y2="77" stroke="${t.rule}" stroke-width="1" />
  <g font-family="${MONO}" font-size="10.5">
    <text x="554" y="96"><tspan fill="${t.ink3}">{ </tspan><tspan fill="${t.type}">"id"</tspan><tspan fill="${t.ink3}">: </tspan><tspan fill="${t.macro}">BDI_AGENT_ID</tspan><tspan fill="${t.ink3}">,</tspan></text>
    <text x="566" y="112"><tspan fill="${t.type}">"contract"</tspan><tspan fill="${t.ink3}">: {</tspan></text>
    <text x="578" y="128"><tspan fill="${t.type}">"type"</tspan><tspan fill="${t.ink3}">: </tspan><tspan fill="${t.str}">"RELAY"</tspan><tspan fill="${t.ink3}">,</tspan></text>
    <text x="578" y="144"><tspan fill="${t.type}">"courierId"</tspan><tspan fill="${t.ink3}">: </tspan><tspan fill="${t.macro}">BDI_AGENT_ID</tspan></text>
    <text x="566" y="160" fill="${t.ink3}">}</text>
    <text x="554" y="173" fill="${t.ink3}">}</text>
  </g>
</svg>
`;
}

/* ── 4. MOT Benchmark TrackEval HOTA Card ───────────────────────────────── */
function buildMot(mode) {
  const t = palette[mode];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 218" width="100%" role="img" aria-label="MOT Benchmark - TrackEval HOTA comparison across MOT15, MOT17, and MOT20">
  <rect x="0.6" y="0.6" width="838.8" height="216.8" rx="14" fill="${t.cardFill}" stroke="${t.border}" stroke-width="1.2" />

  <text x="26" y="32" font-family="${MONO}" font-size="10.5" fill="${t.signal}" letter-spacing="1.4">03 · SOLO PROJECT · TRACKEVAL HOTA · MOT15 / 17 / 20</text>
  <text x="814" y="32" text-anchor="end" font-family="${MONO}" font-size="11" fill="${t.ink3}">xupremix/mot-benchmark ↗</text>

  <text x="26" y="60" font-family="${SANS}" font-size="20" font-weight="700" fill="${t.ink}" letter-spacing="-0.4">MOT Benchmark</text>

  <text x="26" y="84" font-family="${SANS}" font-size="13" fill="${t.ink2}">Association-only benchmark on identical public detections comparing</text>
  <text x="26" y="102" font-family="${SANS}" font-size="13" fill="${t.ink2}">greedy IoU, SORT, OC-SORT, ByteTrack, and time-aware SORT against</text>
  <text x="26" y="120" font-family="${SANS}" font-size="13" fill="${t.ink2}">MARLMOT (multi-agent PPO policy with DANN domain adaptation).</text>

  <text x="26" y="150" font-family="${SANS}" font-size="12.5" font-weight="600" fill="${t.ink}">Best HOTA on MOT15 (28.73) &amp; dense MOT20 crowds (42.98 vs 10.79)</text>
  <text x="26" y="174" font-family="${SANS}" font-size="12" fill="${t.ink3}">Also isolated a -619% MOTA phantom-track emission bug + PPO critic fix.</text>
  <text x="26" y="198" font-family="${MONO}" font-size="11" fill="${t.ink3}">Python  ·  PyTorch  ·  TrackEval  ·  PPO  ·  DANN  ·  PyQt6</text>

  <rect x="498" y="48" width="316" height="152" rx="9" fill="${t.codeBg}" stroke="${t.border}" stroke-width="1" />
  <g font-family="${MONO}" font-size="10.5">
    <text x="514" y="68" fill="${t.ink3}">TRACKER</text>
    <text x="656" y="68" text-anchor="end" fill="${t.ink3}">MOT15</text>
    <text x="726" y="68" text-anchor="end" fill="${t.ink3}">MOT17</text>
    <text x="798" y="68" text-anchor="end" fill="${t.ink3}">MOT20</text>
    <line x1="498" y1="77" x2="814" y2="77" stroke="${t.rule}" stroke-width="1" />

    <text x="514" y="97" fill="${t.ink}" font-weight="600">marlmot</text>
    <text x="656" y="97" text-anchor="end" fill="${t.signal}" font-weight="700">28.73</text>
    <text x="726" y="97" text-anchor="end" fill="${t.ink}">51.78</text>
    <text x="798" y="97" text-anchor="end" fill="${t.signal}" font-weight="700">42.98</text>

    <line x1="510" y1="106" x2="802" y2="106" stroke="${t.rule}" stroke-width="0.8" />
    <text x="514" y="122" fill="${t.ink2}">marlmot_dann</text>
    <text x="656" y="122" text-anchor="end" fill="${t.ink2}">26.24</text>
    <text x="726" y="122" text-anchor="end" fill="${t.ink2}">51.10</text>
    <text x="798" y="122" text-anchor="end" fill="${t.ink2}">41.60</text>

    <line x1="510" y1="131" x2="802" y2="131" stroke="${t.rule}" stroke-width="0.8" />
    <text x="514" y="147" fill="${t.ink2}">bytetrack</text>
    <text x="656" y="147" text-anchor="end" fill="${t.ink2}">26.34</text>
    <text x="726" y="147" text-anchor="end" fill="${t.signal}" font-weight="700">53.32</text>
    <text x="798" y="147" text-anchor="end" fill="${t.ink3}">10.79</text>

    <line x1="510" y1="156" x2="802" y2="156" stroke="${t.rule}" stroke-width="0.8" />
    <text x="514" y="172" fill="${t.ink2}">oc-sort</text>
    <text x="656" y="172" text-anchor="end" fill="${t.ink2}">26.16</text>
    <text x="726" y="172" text-anchor="end" fill="${t.ink2}">51.84</text>
    <text x="798" y="172" text-anchor="end" fill="${t.ink3}">10.34</text>

    <line x1="510" y1="181" x2="802" y2="181" stroke="${t.rule}" stroke-width="0.8" />
    <text x="514" y="193" fill="${t.ink3}">sort / greedy</text>
    <text x="656" y="193" text-anchor="end" fill="${t.ink3}">25.67</text>
    <text x="726" y="193" text-anchor="end" fill="${t.ink3}">49.38</text>
    <text x="798" y="193" text-anchor="end" fill="${t.ink3}">32.42</text>
  </g>
</svg>
`;
}

/* ── 5. Compact Stack Card ──────────────────────────────────────────────── */
function buildStack(mode) {
  const t = palette[mode];
  const rows = [
    ['LANGUAGES &amp; SYSTEMS', 'Rust · Python · C++20 · TypeScript · SQL · CUDA C/C++ · Linux · CMake · Cargo'],
    ['AI SYSTEMS &amp; AGENTS', 'Multi-Agent Systems (BDI, PDDL) · LLM Tool Use · Streaming APIs (SSE, WS) · RAG'],
    ['ML &amp; PERCEPTION', 'PyTorch · Hugging Face · PPO · MOT15/17/20 (TrackEval) · Domain Adaptation (DANN)'],
    ['BACKEND &amp; SERVING', 'Docker · REST APIs · Axum · Node.js · vLLM · Ollama · ONNX · Quantization (GGUF, FP8)'],
  ];

  const rowsSvg = rows
    .map(([label, items], i) => {
      const y = 66 + i * 38;
      const divider = i < rows.length - 1 ? `<line x1="26" y1="${y + 15}" x2="814" y2="${y + 15}" stroke="${t.rule}" stroke-width="1" />` : '';
      return `
  <text x="26" y="${y}" font-family="${MONO}" font-size="10.5" fill="${t.ink3}" letter-spacing="0.8">${label}</text>
  <text x="218" y="${y}" font-family="${SANS}" font-size="13" fill="${t.ink}">${items}</text>
  ${divider}`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 206" width="100%" role="img" aria-label="Technical stack and toolkit">
  <rect x="0.6" y="0.6" width="838.8" height="204.8" rx="14" fill="${t.cardFill}" stroke="${t.border}" stroke-width="1.2" />
  <text x="26" y="30" font-family="${MONO}" font-size="10.5" fill="${t.signal}" letter-spacing="1.4">STACK &amp; TOOLKIT</text>
  <text x="814" y="30" text-anchor="end" font-family="${MONO}" font-size="10.5" fill="${t.ink3}">Italian (Native) · English C1</text>
  <line x1="26" y1="42" x2="814" y2="42" stroke="${t.rule}" stroke-width="1" />
  ${rowsSvg}
</svg>
`;
}

for (const mode of ['dark', 'light']) {
  fs.writeFileSync(path.join(outDir, `hero-${mode}.svg`), buildHero(mode));
  fs.writeFileSync(path.join(outDir, `incin-${mode}.svg`), buildIncin(mode));
  fs.writeFileSync(path.join(outDir, `asa-${mode}.svg`), buildAsa(mode));
  fs.writeFileSync(path.join(outDir, `mot-${mode}.svg`), buildMot(mode));
  fs.writeFileSync(path.join(outDir, `stack-${mode}.svg`), buildStack(mode));
}

console.log(`Generated 10 adaptive GitHub profile SVG cards in ${outDir}`);
