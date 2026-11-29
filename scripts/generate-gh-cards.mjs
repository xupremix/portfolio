#!/usr/bin/env node
/**
 * Generates GitHub profile SVG cards matching the LF portfolio visual system
 * (matte obsidian / warm stone + carbon ink + surgical #EB4D1E signal orange)
 * in both dark and light variants.
 *
 * Output: public/gh/*.svg (served at https://filippo.lollato.dev/gh/*.svg)
 * Zero commit spam on xupremix/xupremix: commit README.md once pointing to
 * https://filippo.lollato.dev/gh/... and every portfolio deploy keeps it in sync.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const outDir = path.join(root, 'public', 'gh');
fs.mkdirSync(outDir, { recursive: true });

const origHeaderPath = path.join(__dirname, 'tensor-layers.svg');
const origHeader = fs.existsSync(origHeaderPath) ? fs.readFileSync(origHeaderPath, 'utf8') : '';
const layerAMatch = origHeader.match(/<g class="layer-a">[\s\S]*?<\/g>/);
const layerBMatch = origHeader.match(/<g class="layer-b">[\s\S]*?<\/g>/);

const palette = {
  dark: {
    bg: '#131312',
    bgAlt: '#0e0e0d',
    surface: '#191917',
    codeBg: '#0f0f0e',
    border: '#292926',
    rule: '#232320',
    ink: '#f0f0ec',
    ink2: '#a6a69e',
    ink3: '#72726a',
    signal: '#eb4d1e',
    signalSoft: 'rgba(235, 77, 30, 0.14)',
    ok: '#4ade80',
    okSoft: 'rgba(74, 222, 128, 0.12)',
    line: '#6e6e66',
    nodeNeutral: '#c8c8c0',
    kw: '#f06035',
    type: '#7dd3fc',
    macro: '#fbbf24',
    fn: '#5eead4',
    num: '#c4b5fd',
    str: '#86efac',
    inlayBg: 'rgba(255,255,255,0.06)',
    inlayFg: '#7e7e76',
    pillBg: '#1f1f1c',
  },
  light: {
    bg: '#f8f8f5',
    bgAlt: '#f2f2ee',
    surface: '#ffffff',
    codeBg: '#f4f4f0',
    border: '#dfdfd8',
    rule: '#e6e6df',
    ink: '#141413',
    ink2: '#52524d',
    ink3: '#7a7a72',
    signal: '#e04618',
    signalSoft: 'rgba(224, 70, 24, 0.10)',
    ok: '#15803d',
    okSoft: 'rgba(21, 128, 61, 0.10)',
    line: '#8e8e85',
    nodeNeutral: '#3a3a36',
    kw: '#d94418',
    type: '#1d4ed8',
    macro: '#b45309',
    fn: '#0f766e',
    num: '#6d28d9',
    str: '#15803d',
    inlayBg: 'rgba(20,20,19,0.06)',
    inlayFg: '#707068',
    pillBg: '#f0f0eb',
  },
};

const SANS = "-apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', sans-serif";
const MONO = "ui-monospace, SFMono-Regular, 'JetBrains Mono', Menlo, Consolas, monospace";

function recolorLayer(svgGroup, t) {
  let idx = 0;
  return svgGroup.replace(/<circle ([^>]*?)fill="[^"]*"([^>]*?)\/>/g, (_, pre, post) => {
    idx++;
    if (idx % 9 === 2 || idx % 17 === 5) {
      return `<circle ${pre}fill="${t.signal}" class="sig-node"${post}/>`;
    }
    return `<circle ${pre}fill="${t.nodeNeutral}"${post}/>`;
  });
}

/* ── 1. Animated 3D Tensor Hero Banner ──────────────────────────────────── */
function buildHero(mode) {
  const t = palette[mode];
  const layerA = layerAMatch ? recolorLayer(layerAMatch[0], t) : '';
  const layerB = layerBMatch ? recolorLayer(layerBMatch[0], t) : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 248" width="100%" role="img" aria-label="Filippo Lollato - AI Systems MSc and Teaching Assistant at University of Trento">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.bg}" />
      <stop offset="100%" stop-color="${t.bgAlt}" />
    </linearGradient>
    <clipPath id="cardClip"><rect width="840" height="248" rx="14" /></clipPath>
  </defs>
  <style>
    .bg-rect { fill: url(#bgGrad); stroke: ${t.border}; stroke-width: 1.25; }
    .g-line { stroke: ${t.line}; }
    @keyframes floatA {
      0% { transform: translate(0px, 0px); }
      50% { transform: translate(14px, -10px); }
      100% { transform: translate(0px, 0px); }
    }
    @keyframes floatB {
      0% { transform: translate(20px, 0px); }
      50% { transform: translate(6px, 10px); }
      100% { transform: translate(20px, 0px); }
    }
    @keyframes pulseNode {
      0%, 100% { opacity: 0.42; }
      50% { opacity: 0.95; }
    }
    .layer-a { animation: floatA 15s ease-in-out infinite; }
    .layer-b { animation: floatB 18s ease-in-out infinite; }
    .sig-node { animation: pulseNode 4.5s ease-in-out infinite; }
    @media (prefers-reduced-motion: reduce) {
      .layer-a, .layer-b, .sig-node { animation: none; }
    }
  </style>

  <rect class="bg-rect" x="0.6" y="0.6" width="838.8" height="246.8" rx="14" />

  <g clip-path="url(#cardClip)">
    ${layerA}
    ${layerB}
  </g>

  <text x="420" y="64" text-anchor="middle" font-family="${MONO}" font-size="11" font-weight="600" fill="${t.signal}" letter-spacing="2.4">AI SYSTEMS MSc  ·  TEACHING ASSISTANT  ·  UNITRENTO</text>
  <text x="420" y="118" text-anchor="middle" font-family="${SANS}" font-size="46" font-weight="700" fill="${t.ink}" letter-spacing="-1.2">Filippo Lollato</text>
  <text x="420" y="156" text-anchor="middle" font-family="${SANS}" font-size="14" fill="${t.ink2}">Interested in production AI services, AI integration, and multi-agent systems.</text>

  <line x1="110" y1="192" x2="730" y2="192" stroke="${t.rule}" stroke-width="1" />
  <text x="215" y="218" text-anchor="middle" font-family="${MONO}" font-size="11" fill="${t.ink3}">STUDYING  <tspan fill="${t.ink}" font-weight="500">MSc AI Systems · UniTN</tspan></text>
  <text x="465" y="218" text-anchor="middle" font-family="${MONO}" font-size="11" fill="${t.ink3}">ROLE  <tspan fill="${t.ink}" font-weight="500">Teaching Assistant</tspan></text>
  <text x="660" y="218" text-anchor="middle" font-family="${MONO}" font-size="11" fill="${t.ink3}">BASE  <tspan fill="${t.ink}" font-weight="500">Trento, IT</tspan></text>
</svg>
`;
}

/* ── 2. incin Split Workbench Card (CUDA Target API + incin-lsp) ────────── */
function buildIncin(mode) {
  const t = palette[mode];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 310" width="100%" role="img" aria-label="incin - Rust deep learning framework with compile-time tensor shape checking on CUDA">
  <rect x="0.6" y="0.6" width="838.8" height="308.8" rx="14" fill="${t.surface}" stroke="${t.border}" stroke-width="1.25" />

  <!-- Top header -->
  <text x="26" y="34" font-family="${MONO}" font-size="10.5" fill="${t.signal}" letter-spacing="1.4">01 · SOLO PROJECT · BSc THESIS · CRATES.IO</text>
  <text x="814" y="34" text-anchor="end" font-family="${MONO}" font-size="11" fill="${t.ink3}">github.com/xupremix/incin ↗</text>
  <text x="26" y="64" font-family="${SANS}" font-size="24" font-weight="700" fill="${t.ink}" letter-spacing="-0.6">incin</text>
  <text x="96" y="62" font-family="${SANS}" font-size="13" fill="${t.ink2}">Compile-time tensor shape, dtype &amp; device verification in Rust + incin-lsp diagnostics</text>

  <!-- Workbench outer frame -->
  <rect x="24" y="82" width="792" height="184" rx="10" fill="${t.codeBg}" stroke="${t.border}" stroke-width="1" />
  <!-- Workbench bar -->
  <line x1="24" y1="112" x2="816" y2="112" stroke="${t.rule}" stroke-width="1" />
  <line x1="432" y1="82" x2="432" y2="266" stroke="${t.rule}" stroke-width="1" />

  <text x="40" y="101" font-family="${MONO}" font-size="11" fill="${t.ink2}">src/main.rs</text>
  <text x="416" y="101" text-anchor="end" font-family="${MONO}" font-size="10.5" fill="${t.ink3}">Cuda::new(0) · 8 ≠ 3</text>

  <text x="448" y="101" font-family="${MONO}" font-size="11" fill="${t.ink2}">incin-lsp · E0277</text>
  <rect x="708" y="89" width="96" height="17" rx="8.5" fill="${t.signalSoft}" />
  <text x="756" y="100.5" text-anchor="middle" font-family="${MONO}" font-size="9.5" font-weight="600" fill="${t.signal}">diagnostic + fix</text>

  <!-- Left pane: Rust Target-First CUDA code -->
  <g font-family="${MONO}" font-size="11.2" xml:space="preserve">
    <text x="40" y="136"><tspan fill="${t.kw}" font-weight="600">use</tspan><tspan fill="${t.ink}"> </tspan><tspan fill="${t.type}" font-weight="500">incin</tspan><tspan fill="${t.ink}">::prelude::*;</tspan></text>

    <text x="40" y="160"><tspan fill="${t.kw}" font-weight="600">let</tspan><tspan fill="${t.ink}"> gpu = </tspan><tspan fill="${t.type}" font-weight="500">Cuda</tspan><tspan fill="${t.ink}">::</tspan><tspan fill="${t.fn}">new</tspan><tspan fill="${t.ink}">(</tspan><tspan fill="${t.num}">0</tspan><tspan fill="${t.ink}">);</tspan></text>

    <text x="40" y="180"><tspan fill="${t.kw}" font-weight="600">let</tspan><tspan fill="${t.ink}"> x </tspan><tspan fill="${t.inlayFg}" font-size="10">: [4, 8]</tspan><tspan fill="${t.ink}"> = gpu.</tspan><tspan fill="${t.fn}">zeros</tspan><tspan fill="${t.ink}">(</tspan><tspan fill="${t.macro}" font-weight="500">shape!</tspan><tspan fill="${t.ink}">[</tspan><tspan fill="${t.num}">4</tspan><tspan fill="${t.ink}">, </tspan><tspan fill="${t.num}">8</tspan><tspan fill="${t.ink}">])?;</tspan></text>

    <text x="40" y="198"><tspan fill="${t.kw}" font-weight="600">let</tspan><tspan fill="${t.ink}"> w </tspan><tspan fill="${t.inlayFg}" font-size="10">: [8, 2]</tspan><tspan fill="${t.ink}"> = gpu.</tspan><tspan fill="${t.fn}">zeros</tspan><tspan fill="${t.ink}">(</tspan><tspan fill="${t.macro}" font-weight="500">shape!</tspan><tspan fill="${t.ink}">[</tspan><tspan fill="${t.num}">8</tspan><tspan fill="${t.ink}">, </tspan><tspan fill="${t.num}">2</tspan><tspan fill="${t.ink}">])?;</tspan></text>

    <text x="40" y="216"><tspan fill="${t.kw}" font-weight="600">let</tspan><tspan fill="${t.ink}"> y </tspan><tspan fill="${t.inlayFg}" font-size="10">: [4, 2]</tspan><tspan fill="${t.ink}"> = x.</tspan><tspan fill="${t.fn}">matmul</tspan><tspan fill="${t.ink}">(&amp;w)?;</tspan></text>

    <text x="40" y="236"><tspan fill="${t.kw}" font-weight="600">let</tspan><tspan fill="${t.ink}"> bad </tspan><tspan fill="${t.inlayFg}" font-size="10">: [3, 8]</tspan><tspan fill="${t.ink}"> = gpu.</tspan><tspan fill="${t.fn}">zeros</tspan><tspan fill="${t.ink}">(</tspan><tspan fill="${t.macro}" font-weight="500">shape!</tspan><tspan fill="${t.ink}">[</tspan><tspan fill="${t.num}">3</tspan><tspan fill="${t.ink}">, </tspan><tspan fill="${t.num}">8</tspan><tspan fill="${t.ink}">])?;</tspan></text>

    <text x="40" y="254"><tspan fill="${t.kw}" font-weight="600">let</tspan><tspan fill="${t.ink}"> _ = x.</tspan><tspan fill="${t.fn}">matmul</tspan><tspan fill="${t.ink}">(&amp;bad)?;</tspan></text>
    <!-- Wavy underline under matmul(&bad) -->
    <path d="M 108 257 q 3 2.5 6 0 t 6 0 t 6 0 t 6 0 t 6 0 t 6 0 t 6 0 t 6 0 t 6 0 t 6 0 t 6 0 t 6 0 t 6 0" fill="none" stroke="${t.signal}" stroke-width="1.3" />
  </g>

  <!-- Right pane: incin-lsp diagnostic with exact aligned carets -->
  <g font-family="${MONO}" font-size="11">
    <text x="448" y="136"><tspan fill="${t.signal}" font-weight="600">error[E0277]</tspan><tspan fill="${t.ink2}">: Cannot matrix-multiply</tspan></text>
    <text x="462" y="152" fill="${t.ink2}">shape \`(4, 8)\` with \`(3, 8)\`</text>

    <text x="462" y="178" fill="${t.ink2}">lhs shape = (4, 8)</text>
    <text x="568" y="193" fill="${t.signal}" font-weight="600">^ inner dim = 8</text>
    <text x="462" y="209" fill="${t.ink2}">rhs shape = (3, 8)</text>
    <text x="548" y="224" fill="${t.signal}" font-weight="600">^ inner dim = 3</text>

    <text x="448" y="249" fill="${t.ink}" font-weight="500">8 ≠ 3 → change inner dim 8↔3 (or transpose).</text>
  </g>

  <!-- Bottom tech strip -->
  <text x="26" y="291" font-family="${MONO}" font-size="11" fill="${t.ink3}">Rust  ·  Target-First API  ·  Autograd  ·  ONNX  ·  CUDA / WGPU / CPU  ·  incin-lsp  ·  cargo-incin</text>
</svg>
`;
}

/* ── 3. ASA Autobots Summary + Real Tool Schema Card ────────────────────── */
function buildAsa(mode) {
  const t = palette[mode];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 198" width="100%" role="img" aria-label="ASA Autobots - Cooperative BDI + Llama 3.3 70B + PDDL multi-agent system">
  <rect x="0.6" y="0.6" width="838.8" height="196.8" rx="14" fill="${t.surface}" stroke="${t.border}" stroke-width="1.25" />

  <text x="26" y="32" font-family="${MONO}" font-size="10.5" fill="${t.signal}" letter-spacing="1.4">02 · CO-LEAD · TEAM OF 2 · 91.5% TEST COVERAGE</text>
  <text x="814" y="32" text-anchor="end" font-family="${MONO}" font-size="11" fill="${t.ink3}">ale-bena/asa-autobots ↗</text>

  <text x="26" y="60" font-family="${SANS}" font-size="20" font-weight="700" fill="${t.ink}" letter-spacing="-0.4">ASA Autobots</text>

  <text x="26" y="84" font-family="${SANS}" font-size="13" fill="${t.ink2}">Cooperative two-agent Deliveroo system pairing a BDI Physical Executor (Agent 1)</text>
  <text x="26" y="102" font-family="${SANS}" font-size="13" fill="${t.ink2}">with an LLM Cognitive Coordinator (Agent 2, llama-3.3-70b) over P2P contracts,</text>
  <text x="26" y="120" font-family="${SANS}" font-size="13" fill="${t.ink2}">plus a STRIPS PDDL fallback (deliveroo-crates) for pushable crate clearance.</text>

  <text x="26" y="144" font-family="${MONO}" font-size="10.8" fill="${t.ink3}">Tools: <tspan fill="${t.ink2}">cooperate_with_agent · move_agent_to_coordinate</tspan></text>
  <text x="72" y="159" font-family="${MONO}" font-size="10.8" fill="${t.ink2}">evaluate_math_expression · get_local_context</text>
  <text x="26" y="180" font-family="${MONO}" font-size="11" fill="${t.ink3}">Node.js  ·  BDI  ·  Llama 3.3 70B  ·  STRIPS PDDL  ·  P2P</text>

  <!-- Right mini real tool schema snippet -->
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
  <rect x="0.6" y="0.6" width="838.8" height="216.8" rx="14" fill="${t.surface}" stroke="${t.border}" stroke-width="1.25" />

  <text x="26" y="32" font-family="${MONO}" font-size="10.5" fill="${t.signal}" letter-spacing="1.4">03 · SOLO PROJECT · TRACKEVAL HOTA · MOT15 / 17 / 20</text>
  <text x="814" y="32" text-anchor="end" font-family="${MONO}" font-size="11" fill="${t.ink3}">xupremix/mot-benchmark ↗</text>

  <text x="26" y="60" font-family="${SANS}" font-size="20" font-weight="700" fill="${t.ink}" letter-spacing="-0.4">MOT Benchmark</text>

  <text x="26" y="84" font-family="${SANS}" font-size="13" fill="${t.ink2}">Association-only benchmark on identical public detections comparing</text>
  <text x="26" y="102" font-family="${SANS}" font-size="13" fill="${t.ink2}">greedy IoU, SORT, OC-SORT, ByteTrack, and time-aware SORT against</text>
  <text x="26" y="120" font-family="${SANS}" font-size="13" fill="${t.ink2}">MARLMOT (multi-agent PPO policy with DANN domain adaptation).</text>

  <text x="26" y="150" font-family="${SANS}" font-size="12.5" font-weight="600" fill="${t.ink}">Best HOTA on MOT15 (28.73) &amp; dense MOT20 crowds (42.98 vs 10.79)</text>
  <text x="26" y="174" font-family="${SANS}" font-size="12" fill="${t.ink3}">Also isolated a -619% MOTA phantom-track emission bug + PPO critic fix.</text>
  <text x="26" y="198" font-family="${MONO}" font-size="11" fill="${t.ink3}">Python  ·  PyTorch  ·  TrackEval  ·  PPO  ·  DANN  ·  PyQt6</text>

  <!-- Right TrackEval HOTA Table -->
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

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 206" width="100%" role="img" aria-label="Technical stack and tools">
  <rect x="0.6" y="0.6" width="838.8" height="204.8" rx="14" fill="${t.surface}" stroke="${t.border}" stroke-width="1.25" />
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

console.log(`Generated 10 GitHub profile SVG cards in ${outDir}`);
