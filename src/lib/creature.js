// The jellyfish from the poster, drawn live on a canvas: a chrome-ribbed bell,
// the crowned J, and thorned chains simulated as ropes (verlet integration).
//
// It swims to whichever section is on screen. A section places it with
// data-creature="x y size opacity" (x and y are fractions of the viewport, size
// is the bell's width as a fraction of it), plus data-creature-sm for phones.
import { CENTER_X as CX, chromeStops, emblem } from "@/lib/emblem";

const TAU = Math.PI * 2;
const BELL_WIDTH = 860;
const PIVOT_Y = 520;
const STEP = 1 / 60;
const LINK_PITCH = 23;
const DEFAULT_SPOT = [0.5, 0.3, 0.4, 0.3];
const INTRO_SPOT = { wide: [0.5, 0.35, 0.32, 1], small: [0.5, 0.33, 0.74, 1] };

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

function makeCanvas(width, height) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.ceil(width));
  canvas.height = Math.max(1, Math.ceil(height));
  return canvas;
}

function chromeGradient(ctx, x1, y1, x2, y2) {
  const gradient = ctx.createLinearGradient(x1, y1, x2, y2);
  chromeStops.forEach(([offset, color]) => gradient.addColorStop(offset, color));
  return gradient;
}

// Fill a shape with metal, then cut a bevel into it: shadow on the lower right
// inner edge, light on the upper left.
function strikeMetal(ctx, path, fill) {
  ctx.fillStyle = fill;
  ctx.fill(path);
  ctx.save();
  ctx.clip(path);
  ctx.lineWidth = 9;
  ctx.strokeStyle = "rgba(0,0,0,.55)";
  ctx.translate(-3, -3);
  ctx.stroke(path);
  ctx.translate(5.5, 5.5);
  ctx.lineWidth = 4;
  ctx.strokeStyle = "rgba(255,255,255,.6)";
  ctx.stroke(path);
  ctx.restore();
}

function bloodGradient(ctx, x, y, r) {
  const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r * 1.1);
  g.addColorStop(0, "#ff8a7d");
  g.addColorStop(0.25, "#d01c22");
  g.addColorStop(1, "#4a0408");
  return g;
}

function paintMark(scale) {
  const canvas = makeCanvas(470 * scale, 1010 * scale);
  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);
  ctx.translate(-228, -220);
  const metal = chromeGradient(ctx, 300, 360, 650, 1200);

  ctx.shadowColor = "rgba(0,0,0,.9)";
  ctx.shadowBlur = 26 * scale;
  ctx.fillStyle = "#000";
  ["spadeLeft", "spadeRight", "letter", "crown"].forEach((k) => ctx.fill(new Path2D(emblem[k])));
  ctx.shadowBlur = 0;

  ctx.strokeStyle = "#8f8d89";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.stroke(new Path2D(emblem.curls));
  ["spadeLeft", "spadeRight", "spear", "letter", "crown"].forEach((key) =>
    strikeMetal(ctx, new Path2D(emblem[key]), metal),
  );
  emblem.crownBalls.forEach(([x, y, r]) => {
    ctx.fillStyle = "#e6e2da";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
  });
  ctx.fillStyle = "#08080a";
  ctx.fill(new Path2D(emblem.gem));
  emblem.gems.forEach(([x, y, r]) => {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
  });
  ctx.fillStyle = "#a01118";
  ctx.fill(new Path2D(emblem.spike));
  ctx.strokeStyle = "rgba(255,140,130,.5)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(462, 262);
  ctx.lineTo(462, 380);
  ctx.stroke();
  return canvas;
}

function paintHalo(scale) {
  const canvas = makeCanvas(270 * scale, 170 * scale);
  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);
  ctx.translate(-328, -16);
  strikeMetal(ctx, new Path2D(emblem.arc), chromeGradient(ctx, 340, 30, 590, 170));
  ctx.fillStyle = "#c2181f";
  ctx.fill(new Path2D(emblem.arcTips));
  return canvas;
}

// One chain link seen face-on, edge-on, or edge-on with thorns.
function paintLink(kind, scale, bloody) {
  const width = 44;
  const height = 40;
  const canvas = makeCanvas(width * scale, height * scale);
  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);
  ctx.translate(width / 2, height / 2);
  const light = bloody ? "#e0706c" : "#f2efe8";
  const mid = bloody ? "#7c1217" : "#8b8a8c";
  const dark = bloody ? "#2c0406" : "#34343a";
  const metal = ctx.createLinearGradient(-7, -10, 8, 10);
  metal.addColorStop(0, light);
  metal.addColorStop(0.45, mid);
  metal.addColorStop(1, dark);
  ctx.lineCap = "round";

  if (kind === "face") {
    ctx.strokeStyle = "#050506";
    ctx.lineWidth = 6.5;
    ctx.beginPath();
    ctx.ellipse(0, 0, 7, 14, 0, 0, TAU);
    ctx.stroke();
    ctx.strokeStyle = metal;
    ctx.lineWidth = 4;
    ctx.stroke();
    return canvas;
  }
  if (kind === "thorn") {
    ctx.fillStyle = metal;
    [[-1, -5, -19, -13], [1, -2, 20, -9], [-1, 4, -15, 12], [1, 6, 14, 15]].forEach(
      ([side, y, tx, ty]) => {
        ctx.beginPath();
        ctx.moveTo(side * 1, y - 3.5);
        ctx.lineTo(tx, ty);
        ctx.lineTo(side * 1, y + 3.5);
        ctx.fill();
      },
    );
  }
  ctx.strokeStyle = "#050506";
  ctx.lineWidth = 7.5;
  ctx.beginPath();
  ctx.moveTo(0, -12);
  ctx.lineTo(0, 12);
  ctx.stroke();
  ctx.strokeStyle = metal;
  ctx.lineWidth = 5;
  ctx.stroke();
  return canvas;
}

function makeRope(kind, u, options) {
  const n = options.nodes;
  return {
    kind,
    u,
    n,
    back: false,
    bloody: false,
    phase: Math.random() * TAU,
    speed: 0.45 + Math.random() * 0.4,
    amp: 150 + Math.random() * 120,
    size: 1,
    ...options,
    x: new Float32Array(n),
    y: new Float32Array(n),
    px: new Float32Array(n),
    py: new Float32Array(n),
  };
}

function makeRopes(small) {
  const ropes = [];
  const chainNodes = small ? 24 : 34;
  const chains = small
    ? [-0.86, -0.5, -0.2, 0.3, 0.6, 0.9]
    : [-0.92, -0.74, -0.52, -0.28, 0.14, 0.34, 0.56, 0.78, 0.94];
  chains.forEach((u, i) =>
    ropes.push(
      makeRope("chain", u, {
        nodes: chainNodes - (i % 3) * 4,
        back: i % 3 === 1,
        bloody: i % 3 === 0,
        size: 0.8 + ((i * 7) % 4) * 0.11,
        seg: 44,
      }),
    ),
  );
  const wires = small ? 6 : 14;
  for (let i = 0; i < wires; i += 1) {
    ropes.push(
      makeRope("wire", -0.96 + (1.92 * i) / (wires - 1), {
        nodes: 16 + (i % 4) * 3,
        back: i % 2 === 0,
        bloody: i % 3 === 1,
        seg: 46,
      }),
    );
  }
  (small ? [-0.14, 0.16] : [-0.24, 0.02, 0.24]).forEach((u, i) =>
    ropes.push(makeRope("ribbon", u, { nodes: 20 - i * 3, seg: 42, amp: 90, size: 1 - i * 0.12 })),
  );
  return ropes;
}

export function createCreature(canvas, { still = false } = {}) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return { destroy() {}, refresh() {} };

  let width = 0;
  let height = 0;
  let dpr = 1;
  let small = false;
  let quality = 1;
  let ropes = [];
  let sprites = null;
  let spriteScale = 0;
  let raf = 0;
  let last = 0;
  let carry = 0;
  let time = 0;
  let beat = 0;
  let squeeze = 0;
  let slowFrames = 0;
  let frame = 0;
  let target = DEFAULT_SPOT;
  let scrollY = window.scrollY;
  let scrollKick = 0;
  const pos = { x: 0, y: 0, vx: 0, vy: 0, size: 0.4, alpha: 0, tilt: 0 };
  const pointer = { x: -9999, y: -9999 };
  const drips = [];
  const drops = [];
  const motes = [];

  // --- placement -----------------------------------------------------------
  function readTarget() {
    const root = document.documentElement;
    const intro = root.dataset.intro === "open" || root.classList.contains("intro-pending");
    if (intro) {
      target = small ? INTRO_SPOT.small : INTRO_SPOT.wide;
      return;
    }
    const middle = height * 0.62;
    let best = null;
    let bestDistance = Infinity;
    document.querySelectorAll("[data-creature]").forEach((el) => {
      const box = el.getBoundingClientRect();
      const distance = Math.max(box.top - middle, middle - box.bottom, 0);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = el;
      }
    });
    const spot = best && ((small && best.dataset.creatureSm) || best.dataset.creature);
    target = spot ? spot.split(" ").map(Number) : DEFAULT_SPOT;
  }

  // Short phones get a smaller creature so it stays clear of the menu and titles.
  const bellPixels = (size) => size * Math.min(width, height * (small ? 0.47 : 1.7));
  const scaleNow = () => bellPixels(pos.size) / BELL_WIDTH;

  function snap() {
    readTarget();
    pos.x = target[0] * width;
    pos.y = target[1] * height;
    pos.vx = 0;
    pos.vy = 0;
    pos.size = target[2];
    pos.alpha = target[3];
  }

  // Emblem space -> screen, with the bell's squeeze, tilt and position applied.
  const point = { x: 0, y: 0 };
  function place(x, y, flex = 1) {
    const rim = clamp((y - 293) / 400, 0, 1) * flex;
    const dx = (x - CX) * (1 + 0.035 - squeeze * 0.17 * rim);
    const dy = y - PIVOT_Y + flex * squeeze * (30 * rim - 18 * (1 - rim));
    const s = scaleNow();
    const c = Math.cos(pos.tilt);
    const n = Math.sin(pos.tilt);
    point.x = pos.x + (dx * c - dy * n) * s;
    point.y = pos.y + (dx * n + dy * c) * s;
    return point;
  }
  // Just under the scalloped edge, so strands grow out from beneath the bell.
  const rimPoint = (u) => place(CX + u * 412, 684 - (1 - Math.abs(u) ** 2.2) * 166);

  function hangRopes() {
    const s = scaleNow();
    ropes.forEach((rope) => {
      const root = rimPoint(rope.u);
      const rx = root.x;
      const ry = root.y;
      for (let i = 0; i < rope.n; i += 1) {
        rope.x[i] = rx + Math.sin(i * 0.35 + rope.phase) * 26 * s + rope.u * i * 9 * s;
        rope.y[i] = ry + i * rope.seg * 0.86 * s;
        rope.px[i] = rope.x[i];
        rope.py[i] = rope.y[i];
      }
    });
  }

  // --- simulation ----------------------------------------------------------
  function step() {
    time += STEP;
    const playing = document.documentElement.dataset.playing === "true";
    beat += STEP * (playing ? 0.62 : 0.32);
    const wave = beat % 1;
    const push = wave < 0.28 ? Math.sin((wave / 0.28) * Math.PI * 0.5) : Math.cos(((wave - 0.28) / 0.72) * Math.PI * 0.5);
    squeeze += (push - squeeze) * 0.14;

    const goalX = target[0] * width + Math.sin(time * 0.31) * width * 0.012;
    const goalY = target[1] * height + Math.sin(time * 0.47) * height * 0.014 - squeeze * height * 0.018;
    pos.vx += (goalX - pos.x) * 5.5 * STEP - pos.vx * 3.6 * STEP;
    pos.vy += (goalY - pos.y) * 5.5 * STEP - pos.vy * 3.6 * STEP;
    pos.x += pos.vx * STEP;
    pos.y += pos.vy * STEP;
    pos.size += (target[2] - pos.size) * 0.035;
    pos.alpha += (target[3] - pos.alpha) * 0.045;
    const lean = clamp(pos.vx * 0.0011, -0.4, 0.4) + Math.sin(time * 0.38) * 0.035;
    pos.tilt += (lean - pos.tilt) * 0.06;

    const s = scaleNow();
    const reach = small ? 90 : 150;
    ropes.forEach((rope) => {
      const { x, y, px, py, n } = rope;
      const root = rimPoint(rope.u);
      x[0] = root.x;
      y[0] = root.y;
      const seg = rope.seg * s;
      for (let i = 1; i < n; i += 1) {
        const f = i / n;
        // A slow travelling wave curls each strand; the splay opens the skirt.
        const flow =
          Math.sin(time * rope.speed * 1.7 + rope.phase - i * 0.33) * rope.amp * (0.35 + f) +
          Math.sin(time * 0.23 + rope.phase * 2) * 70 * f +
          rope.u * 190 * (1 - f * 0.6);
        let ax = flow * s * 2.1;
        let ay = (215 - squeeze * 130 * f) * s;
        const dx = x[i] - pointer.x;
        const dy = y[i] - pointer.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < reach * reach && d2 > 1) {
          const d = Math.sqrt(d2);
          const force = (1 - d / reach) * 1500;
          ax += (dx / d) * force;
          ay += (dy / d) * force;
        }
        const vx = clamp((x[i] - px[i]) * 0.965, -40, 40);
        const vy = clamp((y[i] - py[i]) * 0.965, -40, 40);
        px[i] = x[i];
        py[i] = y[i];
        x[i] += vx + ax * STEP * STEP;
        y[i] += vy + ay * STEP * STEP - scrollKick * f * 0.05;
      }
      for (let pass = 0; pass < 4; pass += 1) {
        for (let i = 1; i < n; i += 1) {
          const dx = x[i] - x[i - 1];
          const dy = y[i] - y[i - 1];
          const d = Math.hypot(dx, dy) || 1;
          const fix = (d - seg) / d;
          if (i === 1) {
            x[i] -= dx * fix;
            y[i] -= dy * fix;
          } else {
            x[i] -= dx * fix * 0.5;
            y[i] -= dy * fix * 0.5;
            x[i - 1] += dx * fix * 0.5;
            y[i - 1] += dy * fix * 0.5;
          }
        }
      }
    });
    scrollKick *= 0.86;

    drips.forEach((drip) => {
      drip.length += drip.speed * STEP * (0.4 + drip.length / drip.max);
      if (drip.length > drip.max) {
        const root = rimPoint(drip.u);
        drops.push({ x: root.x, y: root.y + drip.length * s, v: 10, r: 4.6 * s });
        drip.length = 12;
        drip.max = 60 + Math.random() * 130;
      }
    });
    for (let i = drops.length - 1; i >= 0; i -= 1) {
      drops[i].v += 520 * STEP;
      drops[i].y += drops[i].v * STEP;
      if (drops[i].y > height + 20) drops.splice(i, 1);
    }
    motes.forEach((mote) => {
      mote.y -= mote.v * STEP + scrollKick * mote.r * 0.02;
      mote.x += Math.sin(time * 0.5 + mote.p) * 0.12;
      if (mote.y < -10) mote.y = height + 10;
      if (mote.y > height + 12) mote.y = -8;
    });
  }

  // --- drawing -------------------------------------------------------------
  function strandPath(rope) {
    const { x, y, n } = rope;
    ctx.beginPath();
    ctx.moveTo(x[0], y[0]);
    for (let i = 1; i < n - 1; i += 1) {
      ctx.quadraticCurveTo(x[i], y[i], (x[i] + x[i + 1]) / 2, (y[i] + y[i + 1]) / 2);
    }
    ctx.lineTo(x[n - 1], y[n - 1]);
  }

  function drawWire(rope, s) {
    strandPath(rope);
    ctx.lineWidth = Math.max(0.7, 3 * s);
    ctx.strokeStyle = rope.bloody ? "rgba(150,18,24,.75)" : "rgba(176,175,178,.42)";
    ctx.stroke();
    const { x, y, n } = rope;
    ctx.beginPath();
    for (let i = 2; i < n - 1; i += 2) {
      const dx = x[i + 1] - x[i - 1];
      const dy = y[i + 1] - y[i - 1];
      const d = Math.hypot(dx, dy) || 1;
      const side = i % 4 ? 1 : -1;
      ctx.moveTo(x[i], y[i]);
      ctx.lineTo(x[i] + ((-dy / d) * 15 * side + (dx / d) * 6) * s, y[i] + ((dx / d) * 15 * side + (dy / d) * 6) * s);
    }
    ctx.stroke();
  }

  function drawChain(rope, s) {
    const { x, y, n } = rope;
    const set = rope.bloody ? sprites.bloody : sprites.steel;
    const perSegment = rope.seg / (LINK_PITCH * rope.size);
    const links = Math.floor((n - 1) * perSegment);
    for (let k = links; k >= 0; k -= 1) {
      const at = k / perSegment;
      const i = Math.min(n - 2, Math.floor(at));
      const t = at - i;
      const f = at / n;
      // Blend neighbouring directions so links turn smoothly around bends.
      const j = Math.min(n - 1, i + 2);
      const h = Math.max(0, i - 1);
      const dx = (x[i + 1] - x[h]) * (1 - t) + (x[j] - x[i]) * t;
      const dy = (y[i + 1] - y[h]) * (1 - t) + (y[j] - y[i]) * t;
      const d = Math.hypot(dx, dy) || 1;
      const scale = (s / spriteScale) * rope.size * (1.05 - f * 0.45);
      const cos = (dy / d) * scale * dpr;
      const sin = (-dx / d) * scale * dpr;
      const cx = (x[i] + (x[i + 1] - x[i]) * t) * dpr;
      const cy = (y[i] + (y[i + 1] - y[i]) * t) * dpr;
      const pick = k % 8 === 5 ? "thorn" : k % 2 ? "edge" : "face";
      // The blood runs heavier toward the tips.
      const sprite = (rope.bloody && (k * 7) % 10 > 9 - f * 9 ? set : sprites.steel)[pick];
      ctx.setTransform(cos, sin, -sin, cos, cx, cy);
      ctx.drawImage(sprite, -sprite.width / 2, -sprite.height / 2);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // The frilled arms in the middle: a soft strip whose edges ripple much faster
  // than its spine bends, with folds running from the spine out to the frill.
  function drawRibbon(rope, s) {
    const { x, y, n } = rope;
    const cuts = small ? 4 : 6;
    const total = (n - 1) * cuts;
    const left = [];
    const right = [];
    const spine = [];
    for (let k = 0; k <= total; k += 1) {
      const at = k / cuts;
      const i = Math.min(n - 2, Math.floor(at));
      const t = at - i;
      const a = Math.max(0, i - 1);
      const b = Math.min(n - 1, i + 2);
      const t2 = t * t;
      const t3 = t2 * t;
      const curve = (p) =>
        0.5 *
        (2 * p[i] +
          (p[i + 1] - p[a]) * t +
          (2 * p[a] - 5 * p[i] + 4 * p[i + 1] - p[b]) * t2 +
          (3 * p[i] - p[a] - 3 * p[i + 1] + p[b]) * t3);
      const cx = curve(x);
      const cy = curve(y);
      const dx = (x[i + 1] - x[a]) * (1 - t) + (x[b] - x[i]) * t;
      const dy = (y[i + 1] - y[a]) * (1 - t) + (y[b] - y[i]) * t;
      const d = Math.hypot(dx, dy) || 1;
      const f = k / total;
      const body = (0.35 + 0.65 * Math.sin(Math.PI * Math.min(1, f * 1.15 + 0.08))) * (1 - f ** 5) * 62 * rope.size * s;
      const ruffle = (seed) =>
        0.66 +
        0.22 * Math.sin(k * 0.62 + seed + time * 0.9) +
        0.2 * Math.sin(k * 1.55 + seed * 3 - time * 0.6) +
        0.12 * Math.sin(k * 2.7 + seed * 5);
      const l = body * ruffle(rope.phase);
      const r = body * ruffle(rope.phase + 2.4);
      left.push([cx - (dy / d) * l, cy + (dx / d) * l]);
      right.push([cx + (dy / d) * r, cy - (dx / d) * r]);
      spine.push([cx, cy]);
    }
    const trace = (points) => points.forEach(([a, b], k) => (k ? ctx.lineTo(a, b) : ctx.moveTo(a, b)));
    const shade = ctx.createLinearGradient(x[0], y[0], x[n - 1], y[n - 1]);
    shade.addColorStop(0, "#050506");
    shade.addColorStop(0.45, "#1c1c21");
    shade.addColorStop(1, "#09090b");
    ctx.beginPath();
    trace([...left, ...[...right].reverse()]);
    ctx.closePath();
    ctx.fillStyle = shade;
    ctx.fill();
    ctx.lineWidth = Math.max(0.5, 1.8 * s);
    ctx.beginPath();
    for (let k = 2; k < total - 2; k += 2) {
      ctx.moveTo(left[k][0], left[k][1]);
      ctx.quadraticCurveTo(spine[k][0], spine[k][1], spine[k + 2][0], spine[k + 2][1]);
      ctx.moveTo(right[k][0], right[k][1]);
      ctx.quadraticCurveTo(spine[k][0], spine[k][1], spine[k + 2][0], spine[k + 2][1]);
    }
    ctx.strokeStyle = "rgba(190,188,188,.13)";
    ctx.stroke();
    ctx.beginPath();
    trace(left);
    trace(right);
    ctx.lineWidth = Math.max(0.7, 2.6 * s);
    ctx.strokeStyle = "rgba(196,194,192,.5)";
    ctx.stroke();
    ctx.beginPath();
    trace(spine);
    ctx.strokeStyle = "rgba(140,16,22,.55)";
    ctx.stroke();
  }

  const SCALLOPS = 10;
  const edge = (u) => place(CX + u * 421, 690 - (1 - Math.abs(u) ** 2.2) * 166);

  function domeTop() {
    const curve = (a, b, c, d, e, f) => {
      const p1 = { ...place(a, b) };
      const p2 = { ...place(c, d) };
      const p3 = place(e, f);
      ctx.bezierCurveTo(p1.x, p1.y, p2.x, p2.y, p3.x, p3.y);
    };
    const start = place(42, 690);
    ctx.moveTo(start.x, start.y);
    curve(14, 640, 24, 590, 62, 530);
    curve(135, 405, 285, 293, 463, 293);
    curve(641, 293, 791, 405, 864, 530);
    curve(902, 590, 912, 640, 884, 690);
  }

  function scallops() {
    for (let k = 0; k < SCALLOPS; k += 1) {
      const u1 = 1 - ((k + 0.5) / SCALLOPS) * 2;
      const u2 = 1 - ((k + 1) / SCALLOPS) * 2;
      const c = { ...edge(u1) };
      const e = edge(u2);
      ctx.quadraticCurveTo(c.x, c.y + 40 * scaleNow(), e.x, e.y);
    }
  }

  function drawUnderside(s) {
    ctx.beginPath();
    const a = place(42, 690);
    ctx.moveTo(a.x, a.y);
    const top = { ...place(CX, 330) };
    const right = place(884, 690);
    ctx.quadraticCurveTo(top.x, top.y, right.x, right.y);
    const low = { ...place(CX, 800) };
    const back = place(42, 690);
    ctx.quadraticCurveTo(low.x, low.y, back.x, back.y);
    ctx.fillStyle = "#040405";
    ctx.fill();
    ctx.lineWidth = Math.max(0.6, 2.5 * s);
    ctx.strokeStyle = "rgba(160,158,158,.35)";
    ctx.stroke();
  }

  function drawBell(s) {
    ctx.beginPath();
    domeTop();
    scallops();
    ctx.closePath();
    const crest = { ...place(CX, 293) };
    const base = place(CX, 690);
    const body = ctx.createLinearGradient(crest.x, crest.y, base.x, base.y);
    body.addColorStop(0, "#2b2b30");
    body.addColorStop(0.3, "#131316");
    body.addColorStop(1, "#08080a");
    ctx.fillStyle = body;
    ctx.fill();

    ctx.save();
    ctx.clip();
    // Wet highlights, broken up by the ribs.
    [[322, 372, 0.62], [604, 372, 0.62], [120, 560, 0.3], [806, 560, 0.3]].forEach(([hx, hy, power]) => {
      const c = place(hx, hy);
      const radius = 150 * s;
      const shine = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, radius);
      shine.addColorStop(0, `rgba(238,238,240,${power * (0.75 + squeeze * 0.4)})`);
      shine.addColorStop(0.35, `rgba(150,150,156,${power * 0.42})`);
      shine.addColorStop(1, "rgba(60,60,66,0)");
      ctx.fillStyle = shine;
      ctx.fillRect(c.x - radius, c.y - radius, radius * 2, radius * 2);
    });
    for (let k = 1; k < SCALLOPS; k += 1) {
      const u = 1 - (k / SCALLOPS) * 2;
      const from = { ...place(CX + u * 30, 294) };
      const bend = { ...place(CX + u * 421 * 0.96, 300 + Math.abs(u) * 80) };
      const to = edge(u);
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.quadraticCurveTo(bend.x, bend.y, to.x, to.y);
      ctx.lineWidth = 16 * s;
      ctx.strokeStyle = "rgba(0,0,0,.42)";
      ctx.stroke();
      ctx.lineWidth = Math.max(0.6, 2.6 * s);
      ctx.strokeStyle = "rgba(222,220,216,.5)";
      ctx.stroke();
    }
    ctx.restore();

    ctx.beginPath();
    domeTop();
    const l = { ...place(30, 500) };
    const r = place(896, 500);
    const rim = ctx.createLinearGradient(l.x, l.y, r.x, r.y);
    rim.addColorStop(0, "rgba(225,223,219,.95)");
    rim.addColorStop(0.3, "rgba(120,120,124,.7)");
    rim.addColorStop(0.5, "rgba(245,243,238,.9)");
    rim.addColorStop(0.72, "rgba(120,120,124,.7)");
    rim.addColorStop(1, "rgba(235,233,229,.95)");
    ctx.strokeStyle = rim;
    ctx.lineWidth = Math.max(1, 6 * s);
    ctx.stroke();

    ctx.beginPath();
    const e = edge(1);
    ctx.moveTo(e.x, e.y);
    scallops();
    ctx.strokeStyle = "rgba(120,12,18,.85)";
    ctx.lineWidth = Math.max(1, 5 * s);
    ctx.stroke();
    ctx.strokeStyle = "rgba(226,222,216,.42)";
    ctx.lineWidth = Math.max(0.6, 2.2 * s);
    ctx.stroke();
  }

  function drawDrips(s) {
    ctx.lineCap = "round";
    ctx.lineWidth = Math.max(0.8, 3.4 * s);
    ctx.strokeStyle = "rgba(160,18,24,.85)";
    ctx.fillStyle = "#c9252b";
    drips.forEach((drip) => {
      const root = rimPoint(drip.u);
      const end = root.y + drip.length * s;
      ctx.beginPath();
      ctx.moveTo(root.x, root.y);
      ctx.lineTo(root.x, end);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(root.x, end, 3.6 * s, 6 * s, 0, 0, TAU);
      ctx.fill();
    });
    drops.forEach((drop) => {
      ctx.beginPath();
      ctx.ellipse(drop.x, drop.y, drop.r, drop.r * 2.2, 0, 0, TAU);
      ctx.fill();
    });
  }

  function drawSprite(sprite, x, y, s) {
    const c = Math.cos(pos.tilt);
    const n = Math.sin(pos.tilt);
    const k = (s / spriteScale) * dpr;
    const p = place(x, y, 0);
    ctx.setTransform(c * k, n * k, -n * k, c * k, p.x * dpr, p.y * dpr);
    ctx.drawImage(sprite, 0, 0);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw() {
    const s = scaleNow();
    const opacity = pos.alpha.toFixed(2);
    if (canvas.style.opacity !== opacity) canvas.style.opacity = opacity;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    if (pos.alpha < 0.02) return;

    ctx.fillStyle = "rgba(200,198,194,.5)";
    motes.forEach((mote) => {
      ctx.globalAlpha = mote.a;
      ctx.fillRect(mote.x, mote.y, mote.r, mote.r);
    });

    const pass = (rope) => {
      if (rope.kind === "chain") drawChain(rope, s);
      else if (rope.kind === "wire") drawWire(rope, s);
      else drawRibbon(rope, s);
    };
    ctx.globalAlpha = 0.45;
    ropes.forEach((rope) => rope.back && pass(rope));
    ctx.globalAlpha = 1;
    drawUnderside(s);
    ropes.forEach((rope) => rope.kind === "ribbon" && pass(rope));
    ropes.forEach((rope) => !rope.back && rope.kind !== "ribbon" && pass(rope));
    drawDrips(s);
    drawBell(s);
    const float = Math.sin(time * 1.1) * 9 - squeeze * 12;
    drawSprite(sprites.mark, 228, 220, s);
    drawSprite(sprites.halo, 328, 16 + float, s);
    const ball = place(emblem.ball.cx, emblem.ball.cy + float * 0.4, 0);
    const radius = emblem.ball.r * s * (1 + squeeze * 0.14);
    ctx.fillStyle = bloodGradient(ctx, ball.x, ball.y, radius);
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, radius, 0, TAU);
    ctx.fill();
  }

  // --- lifecycle -----------------------------------------------------------
  function resize() {
    const nextWidth = canvas.clientWidth;
    const nextHeight = canvas.clientHeight;
    // Phone address bars change the height constantly; ignore small changes.
    const barOnly = nextWidth === width && Math.abs(nextHeight - height) < 120 && height > 0;
    if (barOnly && nextHeight <= height) return;
    const wasSmall = small;
    const first = !ropes.length;
    const widthChanged = nextWidth !== width;
    width = nextWidth;
    height = nextHeight;
    small = width < 768;
    dpr = Math.min(window.devicePixelRatio || 1, small ? 1.75 : 1.6) * quality;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    if (first || wasSmall !== small) {
      ropes = makeRopes(small);
      drips.length = 0;
      for (let i = 0; i < (small ? 7 : 13); i += 1) {
        drips.push({
          u: -0.97 + Math.random() * 1.94,
          length: Math.random() * 70,
          max: 60 + Math.random() * 130,
          speed: 9 + Math.random() * 16,
        });
      }
    }
    const biggest = bellPixels(small ? 0.72 : 0.42) / BELL_WIDTH;
    spriteScale = clamp(biggest * dpr, 0.2, 1.4);
    sprites = {
      mark: paintMark(spriteScale),
      halo: paintHalo(spriteScale),
      steel: {},
      bloody: {},
    };
    ["face", "edge", "thorn"].forEach((kind) => {
      sprites.steel[kind] = paintLink(kind, spriteScale, false);
      sprites.bloody[kind] = paintLink(kind, spriteScale, true);
    });
    motes.length = 0;
    for (let i = 0; i < (small ? 16 : 46); i += 1) {
      motes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.8 + Math.random() * 1.8,
        a: 0.15 + Math.random() * 0.5,
        v: 5 + Math.random() * 13,
        p: Math.random() * TAU,
      });
    }
    if (first || widthChanged || still) {
      snap();
      hangRopes();
      for (let i = 0; i < (still ? 260 : 110); i += 1) step();
    }
    draw();
  }

  function loop(now) {
    raf = requestAnimationFrame(loop);
    const elapsed = Math.min(0.05, (now - last) / 1000 || 0);
    // If this device can't keep up, soften the picture rather than stutter.
    // Very long gaps mean the browser paused a background tab, not a slow device.
    if (last && quality === 1 && now - last < 250) {
      slowFrames = now - last > 30 ? slowFrames + 1 : Math.max(0, slowFrames - 0.5);
      if (slowFrames > 45) {
        quality = 0.8;
        ropes = ropes.filter((rope, i) => rope.kind !== "wire" || i % 2);
        dpr = Math.max(0.9, dpr * quality);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
      }
    }
    last = now;
    frame += 1;
    if (frame % 8 === 0) readTarget();
    carry += elapsed;
    let steps = 0;
    while (carry >= STEP && steps < 3) {
      step();
      carry -= STEP;
      steps += 1;
    }
    if (steps === 3) carry = 0;
    if (steps) draw();
  }

  function onScroll() {
    const next = window.scrollY;
    scrollKick = clamp(scrollKick + (next - scrollY) * 0.5, -160, 160);
    scrollY = next;
  }
  function onPointer(event) {
    if (event.pointerType === "touch") return;
    pointer.x = event.clientX;
    pointer.y = event.clientY;
  }
  function onLeave() {
    pointer.x = -9999;
    pointer.y = -9999;
  }

  resize();
  window.addEventListener("resize", resize);
  if (!still) {
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(loop);
  }

  return {
    // For the still version: redraw in place after the page or intro changes.
    refresh() {
      if (!still) return;
      snap();
      hangRopes();
      for (let i = 0; i < 260; i += 1) step();
      draw();
    },
    destroy() {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    },
  };
}
