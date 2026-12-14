import { useEffect, useRef } from "react";

// /avatar.bin is a COLS x ROWS grid sampled from the portrait, four bytes per
// cell: red, green, blue, depth. A zero red byte marks background. Depth comes
// from a depth-estimation model (near = high), which is what makes the turn 3D.
const COLS = 164;
const ROWS = 219;
const ASPECT = ROWS / COLS;

type Point = {
  x: number; y: number; z: number; // resting position
  sx: number; sy: number; sz: number; // scattered start position
  color: number; // 0xBBGGRR
  back: boolean;
  fade: number; // fades the bottom rows into the projector base
  delay: number;
};

function buildPoints(bin: Uint8Array): Point[] {
  const on = (r: number, c: number) => bin[(r * COLS + c) * 4] > 0;
  let dmin = 255, dmax = 0, last = 0;
  const lo: number[] = [], hi: number[] = [];
  for (let r = 0; r < ROWS; r++) {
    let a = -1, b = -1;
    for (let c = 0; c < COLS; c++) {
      if (!on(r, c)) continue;
      if (a < 0) a = c;
      b = c;
      const d = bin[(r * COLS + c) * 4 + 3];
      if (d < dmin) dmin = d;
      if (d > dmax) dmax = d;
    }
    lo.push(a);
    hi.push(b);
    if (a >= 0) last = r;
  }

  const pts: Point[] = [];
  const add = (r: number, c: number, z: number, color: number, back: boolean) => {
    const angle = Math.random() * Math.PI * 2, radius = 0.5 + Math.random() * 0.9;
    pts.push({
      x: (c + 0.5) / COLS - 0.5, y: ((r + 0.5) / ROWS - 0.5) * ASPECT, z,
      sx: Math.cos(angle) * radius, sy: Math.sin(angle) * radius * ASPECT, sz: Math.random() * 2 - 1,
      color, back,
      fade: Math.min(1, (last - r) / (ROWS * 0.07) + 0.12),
      delay: Math.random() * 0.7 + (r / ROWS) * 0.9,
    });
  };

  // Pass 0 draws a dim rounded back shell so the figure has thickness when it
  // turns; pass 1 draws the photo on top of it.
  for (let pass = 0; pass < 2; pass++) {
    for (let r = 0; r < ROWS; r++) {
      if (lo[r] < 0) continue;
      let s0 = 0, s1 = 0, n = 0; // smooth the silhouette width over nearby rows
      for (let j = r - 5; j <= r + 5; j++) {
        if (j >= 0 && j < ROWS && lo[j] >= 0) { s0 += lo[j]; s1 += hi[j]; n++; }
      }
      const mid = (s0 + s1) / n / 2, half = Math.max(1, (s1 - s0) / n / 2 + 1), width = Math.min(0.42, (half * 2) / COLS);
      for (let c = 0; c < COLS; c++) {
        if (!on(r, c)) continue;
        const i = (r * COLS + c) * 4;
        if (pass === 0) {
          const u = Math.max(-1, Math.min(1, (c - mid) / half));
          if ((r + c) % 2 === 0) add(r, c, -0.25 - Math.sqrt(1 - u * u) * width * 0.22, 0x30407a, true);
          continue;
        }
        const R = bin[i], G = bin[i + 1], B = bin[i + 2];
        // Lift dark pixels toward ember so the black shirt shows on a black page.
        const dark = 1 - Math.min(1, ((0.299 * R + 0.587 * G + 0.114 * B) / 255) * 3);
        const z = ((bin[i + 3] - dmin) / (dmax - dmin) - 0.55) * 0.4;
        add(r, c, z, (Math.min(255, Math.round(B * 1.03 + dark * 30)) << 16) | (Math.min(255, Math.round(G * 1.03 + dark * 46)) << 8) | Math.min(255, Math.round(R * 1.06 + dark * 92)), false);
      }
    }
  }
  return pts;
}

export default function Avatar() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pts: Point[] = [];
    let img: ImageData | null = null, buf: Uint32Array | null = null;
    let W = 0, H = 0, dpr = 1, t0 = 0, raf = 0, visible = true, stopped = false;
    let mx = 0, my = 0, tx = 0, ty = 0, px = -999, py = -999;

    const size = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = cv.clientWidth;
      H = cv.clientHeight;
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
    };
    const move = (e: PointerEvent) => {
      const b = cv.getBoundingClientRect();
      if (!b.width) return;
      px = e.clientX - b.left;
      py = e.clientY - b.top;
      tx = Math.max(-1, Math.min(1, (px - b.width / 2) / b.width));
      ty = Math.max(-1, Math.min(1, (py - b.height / 2) / b.height));
    };

    const frame = (now: number) => {
      if (stopped || !visible) return;
      raf = requestAnimationFrame(frame);
      if (cv.clientWidth !== W) size();
      const cw = cv.width, ch = cv.height;
      if (!cw || !ch) return;
      if (!img || img.width !== cw || img.height !== ch) {
        img = ctx.createImageData(cw, ch);
        buf = new Uint32Array(img.data.buffer);
      }
      buf!.fill(0);

      const t = (now - t0) / 1000;
      const scanY = (((t * 0.2) % 1.6) - 0.8) * ASPECT;
      mx += (tx - mx) * 0.05;
      my += (ty - my) * 0.05;
      const yaw = mx * 0.5 + (reduce ? 0.2 : Math.sin(t * 0.55) * 0.32), pitch = my * 0.2;
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      const S = W * 0.86, unit = W / 560, cell = S / COLS, repel = 70 * unit;

      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        let k = reduce ? 1 : Math.max(0, Math.min(1, (t - p.delay) / 1.9));
        k = 1 - Math.pow(1 - k, 4);
        const x = p.sx + (p.x - p.sx) * k, y = p.sy + (p.y - p.sy) * k, z = p.sz + (p.z - p.sz) * k;
        const X = x * cy + z * sy, Z = z * cy - x * sy, Y = y * cp - Z * sp, Z2 = Z * cp + y * sp;
        // Strong perspective while flying in, nearly flat once formed, so the
        // face keeps its real proportions.
        const f = 1 / (1 - Z2 * (0.7 - 0.42 * k));
        let u = W / 2 + X * S * f, v = H / 2 + Y * S * f;
        const dx = u - px, dy = v - py, d2 = dx * dx + dy * dy;
        if (d2 < repel * repel && d2 > 0.01) {
          const d = Math.sqrt(d2), push = (1 - d / repel) * 26 * unit;
          u += (dx / d) * push;
          v += (dy / d) * push;
        }
        const glow = reduce ? 0 : Math.max(0, 1 - Math.abs(p.y - scanY) / 0.04) * 90;
        const shade = p.back ? 0.9 : Math.max(0.5, Math.min(1.15, 1 + (Z - p.z) * 3));
        const color =
          (Math.min(255, ((p.color >> 16) & 255) * shade + glow) << 16) |
          (Math.min(255, ((p.color >> 8) & 255) * shade + glow) << 8) |
          Math.min(255, (p.color & 255) * shade + glow);
        const abgr = (color | (Math.round(255 * (0.15 + 0.85 * k) * p.fade) << 24)) >>> 0;
        const b = Math.max(1, Math.round(cell * 0.66 * f * dpr));
        const x0 = Math.round(u * dpr - b / 2), y0 = Math.round(v * dpr - b / 2);
        if (x0 < 0 || y0 < 0 || x0 + b > cw || y0 + b > ch) continue;
        for (let yy = y0; yy < y0 + b; yy++) {
          const o = yy * cw;
          for (let xx = x0; xx < x0 + b; xx++) buf![o + xx] = abgr;
        }
      }
      ctx.putImageData(img, 0, 0);
    };

    // Don't burn frames while the hero is scrolled out of view.
    const io = new IntersectionObserver(([entry]) => {
      const was = visible;
      visible = entry.isIntersecting;
      if (visible && !was && pts.length) raf = requestAnimationFrame(frame);
    });
    io.observe(cv);
    window.addEventListener("pointermove", move);

    fetch("/avatar.bin")
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(String(r.status)))))
      .then((data) => {
        if (stopped || data.byteLength !== COLS * ROWS * 4) return;
        pts = buildPoints(new Uint8Array(data));
        size();
        t0 = performance.now();
        raf = requestAnimationFrame(frame);
      })
      .catch(() => {}); // decorative: the hero works without it

    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <div>
      <canvas
        ref={ref}
        role="img"
        aria-label="A portrait of Prakash assembling from thousands of pixels of light"
        className="block w-full"
        style={{ aspectRatio: `${COLS} / ${ROWS}` }}
      />
      <div
        aria-hidden="true"
        className="mx-auto -mt-[30px] h-11 w-[72%] rounded-[50%]"
        style={{ background: "radial-gradient(ellipse at center, rgba(255,184,107,0.6) 0%, rgba(255,90,54,0.3) 42%, rgba(10,10,11,0) 72%)" }}
      />
    </div>
  );
}
