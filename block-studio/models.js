// 곰곰 블록 공방 — 작품 설계도
// 작품은 칸(복셀)으로 그린 뒤, 층마다 큰 블록부터 채워서 실제 브릭 목록으로 바꾼다.

export const PAL = {
  R: ['#c91a09', '빨강'], O: ['#fe8a18', '주황'], Y: ['#f2cd37', '노랑'], G: ['#237841', '초록'],
  LG: ['#a5ca18', '연두'], B: ['#0055bf', '파랑'], S: ['#5a93db', '하늘'], PU: ['#8e4cc2', '보라'],
  P: ['#fc97ac', '분홍'], W: ['#f4f4f4', '흰색'], K: ['#1b2a34', '검정'], L: ['#a0a5a9', '회색'],
  D: ['#6c6e68', '진회색'], N: ['#7c4a24', '갈색'], T: ['#e4cd9e', '베이지'], DG: ['#184632', '진초록'],
  DR: ['#8a1a1a', '진빨강'], DB: ['#0a3463', '남색']
};

// 정교한 테크닉 부품: 축·핀·기어·바퀴·톱니 막대·완충기
// k: 종류, 칸 크기 w×d(그 층에서 차지하는 자리). 바퀴와 세운 기어는 위로 몇 층 높이까지 보인다.
export const KINDS = {
  ax: { name: '축', label: (a, b) => `축 ${b}칸` },
  pn: { name: '핀', label: () => '핀' },
  gf: { name: '눕힌 기어', label: (a, b) => `눕힌 기어 ${b * 8}` },
  gu: { name: '세운 기어', label: (a, b) => `세운 기어 ${b * 8}` },
  ty: { name: '바퀴', label: (a, b) => `바퀴 ${b}` },
  rk: { name: '톱니 막대', label: (a, b) => `톱니 막대 ${b}` },
  sh: { name: '완충기', label: (a, b) => `완충기 ${b}` },
};
export const SPIN = { gf: 1, gu: 1, ty: 1 };

class Vox {
  constructor() { this.m = new Map(); this.parts = []; }
  part(k, x, y, z, w, d, c) { this.parts.push({ k, x, y, z, w, d, c }); }
  set(x, y, z, c) { const k = x + ',' + y + ',' + z; if (c) this.m.set(k, c); else this.m.delete(k); }
  get(x, y, z) { return this.m.get(x + ',' + y + ',' + z); }
  box(a, b, c, d, e, f, col) {
    for (let x = Math.min(a, d); x <= Math.max(a, d); x++)
      for (let y = Math.min(b, e); y <= Math.max(b, e); y++)
        for (let z = Math.min(c, f); z <= Math.max(c, f); z++) this.set(x, y, z, col);
  }
  walls(a, b, c, d, e, f, col) {
    const x0 = Math.min(a, d), x1 = Math.max(a, d), z0 = Math.min(c, f), z1 = Math.max(c, f);
    for (let x = x0; x <= x1; x++) for (let y = Math.min(b, e); y <= Math.max(b, e); y++)
      for (let z = z0; z <= z1; z++) if (x === x0 || x === x1 || z === z0 || z === z1) this.set(x, y, z, col);
  }
  disc(cx, cz, r, y0, y1, col, t = 0) {
    const R = Math.ceil(r) + 1;
    for (let y = y0; y <= y1; y++)
      for (let x = Math.floor(cx - R); x <= Math.ceil(cx + R); x++)
        for (let z = Math.floor(cz - R); z <= Math.ceil(cz + R); z++) {
          const dd = Math.hypot(x + .5 - cx, z + .5 - cz);
          if (dd <= r && (!t || dd > r - t)) this.set(x, y, z, col);
        }
  }
  ball(cx, cy, cz, r, col, t = 0, ymin = -1e9) {
    const R = Math.ceil(r) + 1;
    for (let x = Math.floor(cx - R); x <= Math.ceil(cx + R); x++)
      for (let y = Math.max(ymin, Math.floor(cy - R)); y <= Math.ceil(cy + R); y++)
        for (let z = Math.floor(cz - R); z <= Math.ceil(cz + R); z++) {
          const dd = Math.hypot(x + .5 - cx, (y + .5 - cy) * 1.2, z + .5 - cz);
          if (dd <= r && (!t || dd > r - t)) this.set(x, y, z, col);
        }
  }
  tubeX(x0, x1, cy, cz, r, col, t = 0) {
    const R = Math.ceil(r) + 1;
    for (let x = x0; x <= x1; x++)
      for (let y = Math.floor(cy - R); y <= Math.ceil(cy + R); y++)
        for (let z = Math.floor(cz - R); z <= Math.ceil(cz + R); z++) {
          const dd = Math.hypot((y + .5 - cy) * 1.2, z + .5 - cz);
          if (dd <= r && (!t || dd > r - t)) this.set(x, y, z, col);
        }
  }
  ringZ(cx, cy, z0, z1, r, col, t = 0) {
    const R = Math.ceil(r) + 1;
    for (let z = z0; z <= z1; z++)
      for (let x = Math.floor(cx - R); x <= Math.ceil(cx + R); x++)
        for (let y = Math.floor(cy - R); y <= Math.ceil(cy + R); y++) {
          const dd = Math.hypot(x + .5 - cx, (y + .5 - cy) * 1.2);
          if (dd <= r && (!t || dd > r - t)) this.set(x, y, z, col);
        }
  }
  line(x0, y0, z0, x1, y1, z1, col, th = [0, 0, 0]) {
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), Math.abs(z1 - z0), 1);
    for (let i = 0; i <= n; i++) {
      const x = Math.round(x0 + (x1 - x0) * i / n), y = Math.round(y0 + (y1 - y0) * i / n), z = Math.round(z0 + (z1 - z0) * i / n);
      this.box(x, y, z, x + th[0], y + th[1], z + th[2], col);
    }
  }
  // 상자의 모서리 12개만 (테크닉 뼈대)
  frame(a, b, c, d, e, f, col) {
    const x0 = Math.min(a, d), x1 = Math.max(a, d), y0 = Math.min(b, e), y1 = Math.max(b, e), z0 = Math.min(c, f), z1 = Math.max(c, f);
    for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) {
      const n = (x === x0 || x === x1) + (y === y0 || y === y1) + (z === z0 || z === z1);
      if (n >= 2) this.set(x, y, z, col);
    }
  }
  paint(fn) { for (const [k, c] of this.m) { const [x, y, z] = k.split(',').map(Number); const n = fn(x, y, z, c); if (n !== c) this.set(x, y, z, n); } }
}

// [짧은 변, 긴 변] — 넓은 블록부터
const SHAPES = [[2, 6], [2, 4], [1, 8], [2, 3], [1, 6], [2, 2], [1, 4], [1, 3], [1, 2], [1, 1]];
// 테크닉 빔: 구멍 뚫린 1줄 빔, 홀수 길이 위주
const BEAMS = [[1, 15], [1, 13], [1, 11], [1, 9], [1, 7], [1, 5], [1, 3], [1, 2], [1, 1]];

function brickify(v, technic) {
  const SH = technic ? BEAMS : SHAPES;
  // 특수 부품 자리에는 블록을 채우지 않는다
  for (const p of v.parts) for (let i = 0; i < p.w; i++) for (let j = 0; j < p.d; j++) v.set(p.x + i, p.y, p.z + j, null);
  let mx = 1e9, my = 1e9, mz = 1e9;
  for (const k of v.m.keys()) { const [x, y, z] = k.split(',').map(Number); mx = Math.min(mx, x); my = Math.min(my, y); mz = Math.min(mz, z); }
  for (const p of v.parts) { mx = Math.min(mx, p.x); my = Math.min(my, p.y); mz = Math.min(mz, p.z); }
  const layers = new Map();
  let W = 0, D = 0, top = 0;
  for (const [k, c] of v.m) {
    let [x, y, z] = k.split(',').map(Number); x -= mx; y -= my; z -= mz;
    W = Math.max(W, x + 1); D = Math.max(D, z + 1); top = Math.max(top, y + 1);
    if (!layers.has(y)) layers.set(y, []);
    layers.get(y).push([x, z, c]);
  }
  const bricks = [];
  for (const y of [...layers.keys()].sort((a, b) => a - b)) {
    const flip = y % 2 === 1;
    const cells = new Map();
    for (const [x, z, c] of layers.get(y)) cells.set((flip ? -x : x) + ',' + (flip ? -z : z), c);
    const keys = [...cells.keys()].map(k => k.split(',').map(Number)).sort((a, b) => a[1] - b[1] || a[0] - b[0]);
    const used = new Set();
    for (const [tx, tz] of keys) {
      const k0 = tx + ',' + tz; if (used.has(k0)) continue;
      const c = cells.get(k0);
      let pick = null;
      for (const [s, l] of SH) {
        const ors = flip ? [[s, l], [l, s]] : [[l, s], [s, l]];
        for (const [w, d] of ors) {
          let ok = true;
          for (let i = 0; i < w && ok; i++) for (let j = 0; j < d && ok; j++) {
            const kk = (tx + i) + ',' + (tz + j);
            if (used.has(kk) || cells.get(kk) !== c) ok = false;
          }
          if (ok) { pick = [w, d]; break; }
        }
        if (pick) break;
      }
      const [w, d] = pick;
      for (let i = 0; i < w; i++) for (let j = 0; j < d; j++) used.add((tx + i) + ',' + (tz + j));
      const x0 = flip ? -(tx + w - 1) : tx, z0 = flip ? -(tz + d - 1) : tz;
      bricks.push({ x: x0, y, z: z0, w, d, c, t: technic ? 1 : 0 });
    }
  }
  for (const p of v.parts) {
    const b = { x: p.x - mx, y: p.y - my, z: p.z - mz, w: p.w, d: p.d, c: p.c, t: 1, k: p.k };
    W = Math.max(W, b.x + b.w); D = Math.max(D, b.z + b.d); top = Math.max(top, b.y + (p.k === 'ty' ? Math.ceil(Math.max(p.w, p.d) / 1.2) : 1));
    bricks.push(b);
  }
  return { bricks, W, D, top };
}

export function stepSize(n) { return n <= 20 ? 1 : n <= 60 ? 2 : n <= 160 ? 3 : n <= 450 ? 4 : n <= 1200 ? 6 : n <= 4000 ? 8 : 12; }
function makeSteps(bricks, W, D, K) {
  const byY = new Map();
  bricks.forEach((b, i) => { if (!byY.has(b.y)) byY.set(b.y, []); byY.get(b.y).push(i); });
  const steps = [];
  for (const y of [...byY.keys()].sort((a, b) => a - b)) {
    const ids = byY.get(y).sort((a, b) => {
      const A = bricks[a], B = bricks[b];
      const ta = Math.atan2(A.z + A.d / 2 - D / 2, A.x + A.w / 2 - W / 2), tb = Math.atan2(B.z + B.d / 2 - D / 2, B.x + B.w / 2 - W / 2);
      return ta - tb;
    });
    for (let i = 0; i < ids.length; i += K) steps.push({ y, ids: ids.slice(i, i + K) });
  }
  const stepOf = new Int32Array(bricks.length);
  steps.forEach((s, si) => s.ids.forEach(i => stepOf[i] = si));
  return { steps, stepOf };
}

// ───────────────────────── 작품들 ─────────────────────────
const DEFS = [
  // 1단계: 첫 블록
  { id: 'tower', name: '무지개 탑', tier: 1, plate: 'LG', build(v) { ['R', 'O', 'Y', 'G', 'B', 'PU'].forEach((c, i) => v.box(0, i, 0, 1, i, 1, c)); } },
  { id: 'flower', name: '화분 꽃', tier: 1, plate: 'LG', build(v) {
    v.box(0, 0, 0, 2, 1, 2, 'N');
    v.box(1, 2, 1, 1, 4, 1, 'G'); v.set(0, 3, 1, 'G'); v.set(2, 3, 1, 'G');
    v.box(0, 5, 0, 2, 5, 2, 'P'); v.set(1, 5, 1, 'Y'); v.set(1, 6, 1, 'P');
    v.set(1, 6, 0, 'P'); v.set(1, 6, 2, 'P'); v.set(0, 6, 1, 'P'); v.set(2, 6, 1, 'P');
  } },
  { id: 'duck', name: '꽥꽥 오리', tier: 1, plate: 'S', build(v) {
    v.box(0, 0, 0, 5, 1, 3, 'Y');
    v.box(0, 2, 1, 0, 2, 2, 'Y');
    v.box(1, 2, 0, 2, 2, 0, 'W'); v.box(1, 2, 3, 2, 2, 3, 'W');
    v.box(3, 2, 0, 5, 4, 3, 'Y');
    v.box(6, 3, 1, 6, 3, 2, 'O');
    v.set(5, 4, 0, 'K'); v.set(5, 4, 3, 'K');
  } },
  { id: 'bear', name: '곰곰이', tier: 1, plate: 'LG', build(v) {
    v.box(0, 0, 0, 1, 0, 2, 'N'); v.box(3, 0, 0, 4, 0, 2, 'N');
    v.box(0, 1, 0, 4, 2, 2, 'N'); v.box(1, 1, 2, 3, 2, 2, 'T');
    v.box(-1, 1, 1, -1, 2, 1, 'N'); v.box(5, 1, 1, 5, 2, 1, 'N');
    v.box(0, 3, 0, 4, 5, 2, 'N');
    v.set(1, 3, 2, 'T'); v.set(3, 3, 2, 'T'); v.set(2, 3, 2, 'K');
    v.set(1, 4, 2, 'K'); v.set(3, 4, 2, 'K');
    v.box(0, 6, 0, 1, 6, 1, 'N'); v.box(3, 6, 0, 4, 6, 1, 'N');
  } },
  { id: 'car', name: '빨간 자동차', tier: 1, plate: 'D', build(v) {
    v.box(0, 0, 1, 7, 0, 2, 'D');
    for (const x of [1, 5]) for (const z of [0, 3]) v.box(x, 0, z, x + 1, 0, z, 'K');
    v.box(0, 1, 0, 8, 1, 3, 'R'); v.set(8, 1, 0, 'Y'); v.set(8, 1, 3, 'Y'); v.box(-1, 1, 1, -1, 1, 2, 'D');
    v.walls(2, 2, 0, 5, 2, 3, 'R');
    v.box(3, 2, 0, 4, 2, 0, 'S'); v.box(3, 2, 3, 4, 2, 3, 'S'); v.box(5, 2, 1, 5, 2, 2, 'S'); v.box(2, 2, 1, 2, 2, 2, 'S');
    v.box(2, 3, 0, 5, 3, 3, 'R');
  } },

  // 2단계: 꼬마 건축가
  { id: 'tree', name: '사과나무', tier: 2, plate: 'G', build(v) {
    v.box(4, 0, 4, 5, 4, 5, 'N');
    v.ball(5, 7.5, 5, 3.8, 'LG');
    v.paint((x, y, z, c) => (c === 'LG' && (x * 7 + y * 3 + z * 5) % 11 === 0) ? 'R' : c);
    v.box(4, 0, 4, 5, 4, 5, 'N');
  } },
  { id: 'firetruck', name: '소방차', tier: 2, plate: 'D', build(v) {
    v.box(0, 0, 1, 13, 0, 4, 'D');
    for (const x of [2, 10]) for (const z of [0, 5]) v.box(x, 0, z, x + 1, 0, z, 'K');
    v.box(0, 1, 0, 13, 2, 5, 'R');
    v.box(0, 2, 0, 9, 2, 0, 'W'); v.box(0, 2, 5, 9, 2, 5, 'W');
    v.set(13, 1, 0, 'Y'); v.set(13, 1, 5, 'Y');
    v.walls(10, 3, 0, 13, 5, 5, 'R');
    v.box(13, 4, 1, 13, 4, 4, 'S'); v.box(11, 4, 0, 12, 4, 0, 'S'); v.box(11, 4, 5, 12, 4, 5, 'S');
    v.box(10, 6, 0, 13, 6, 5, 'R');
    v.box(11, 7, 2, 12, 7, 3, 'B');
    v.box(0, 3, 1, 9, 3, 1, 'L'); v.box(0, 3, 4, 9, 3, 4, 'L');
    for (let x = 0; x <= 9; x += 3) v.box(x, 3, 2, x, 3, 3, 'L');
  } },
  { id: 'house', name: '빨간 지붕 집', tier: 2, plate: 'G', build(v) {
    v.walls(0, 0, 0, 9, 4, 7, 'W');
    v.box(4, 0, 7, 5, 2, 7, 'N');
    for (const z of [0, 7]) { v.box(1, 2, z, 2, 3, z, 'S'); v.box(7, 2, z, 8, 3, z, 'S'); }
    for (const x of [0, 9]) v.box(x, 2, 3, x, 3, 4, 'S');
    for (let i = 0; i < 4; i++) {
      const y = 5 + i;
      v.box(0, y, i, 9, y, i, 'R'); v.box(0, y, 7 - i, 9, y, 7 - i, 'R');
      v.box(0, y, i + 1, 0, y, 6 - i, 'W'); v.box(9, y, i + 1, 9, y, 6 - i, 'W');
    }
    v.box(7, 5, 2, 7, 9, 2, 'D');
    v.box(0, 0, 8, 2, 0, 8, 'G'); v.box(7, 0, 8, 9, 0, 8, 'G');
    v.set(0, 1, 8, 'Y'); v.set(2, 1, 8, 'P'); v.set(8, 1, 8, 'Y');
  } },
  { id: 'rocket', name: '우주 로켓', tier: 2, plate: 'D', build(v) {
    v.disc(4, 4, 3.2, 0, 13, 'W', 1.3);
    v.paint((x, y, z, c) => (y === 4 || y === 9) ? 'R' : c);
    v.paint((x, y, z, c) => (y >= 10 && y <= 11 && z >= 6 && Math.abs(x + .5 - 4) < 1.2) ? 'S' : c);
    v.disc(4, 4, 2.7, 14, 14, 'R'); v.disc(4, 4, 2.1, 15, 15, 'R'); v.disc(4, 4, 1.5, 16, 16, 'R'); v.box(3, 17, 3, 4, 17, 4, 'Y');
    v.box(0, 0, 3, 0, 4, 4, 'R'); v.box(-1, 0, 3, -1, 2, 4, 'R');
    v.box(7, 0, 3, 7, 4, 4, 'R'); v.box(8, 0, 3, 8, 2, 4, 'R');
    v.box(3, 0, 0, 4, 4, 0, 'R'); v.box(3, 0, -1, 4, 2, -1, 'R');
    v.box(3, 0, 7, 4, 4, 7, 'R'); v.box(3, 0, 8, 4, 2, 8, 'R');
  } },
  { id: 'dino', name: '목긴 공룡', tier: 2, plate: 'LG', build(v) {
    for (const [x, z] of [[2, 2], [2, 6], [9, 2], [9, 6]]) v.box(x, 0, z, x + 1, 3, z + 1, 'G');
    v.box(1, 4, 1, 12, 7, 8, 'G'); v.box(2, 4, 2, 11, 6, 7, null);
    v.box(1, 4, 1, 12, 4, 8, 'LG'); v.box(2, 4, 2, 11, 4, 7, null);
    for (let y = 7; y <= 13; y++) { const xx = 12 + Math.floor((y - 7) / 2); v.box(xx, y, 4, xx + 1, y, 5, 'G'); }
    v.box(15, 13, 3, 18, 15, 6, 'G'); v.set(17, 15, 3, 'K'); v.set(17, 15, 6, 'K');
    for (let i = 0; i < 8; i++) { const x = -i, y = 6 - Math.floor(i / 2); v.box(x, y, i < 5 ? 4 : 4, x, y, i < 5 ? 5 : 4, 'G'); }
    for (const [x, z] of [[3, 3], [6, 5], [9, 3], [5, 7], [10, 6]]) v.set(x, 7, z, 'Y');
  } },

  // 3단계: 블록 장인
  { id: 'lighthouse', name: '바닷가 등대', tier: 3, plate: 'S', build(v) {
    v.disc(6, 6, 6.6, 0, 0, 'D'); v.disc(6, 6, 5.4, 1, 1, 'L');
    for (let y = 2; y <= 19; y++) { const r = 4.3 - (y - 2) * 0.07; v.disc(6, 6, r, y, y, (Math.floor((y - 2) / 3) % 2) ? 'W' : 'R', 1.3); }
    v.box(5, 2, 9, 6, 4, 9, 'N'); v.box(5, 2, 10, 6, 4, 10, null);
    v.disc(6, 6, 4.6, 20, 20, 'D');
    v.disc(6, 6, 4.6, 21, 21, 'K', 1);
    v.disc(6, 6, 2.6, 21, 23, 'S', 1.2); v.box(5, 21, 5, 6, 23, 6, 'Y');
    v.disc(6, 6, 2.9, 24, 24, 'R'); v.disc(6, 6, 1.9, 25, 25, 'R'); v.box(5, 26, 5, 6, 26, 6, 'K');
  } },
  { id: 'airplane', name: '하늘 비행기', tier: 3, plate: 'L', build(v) {
    v.box(10, 0, 2, 11, 1, 2, 'K'); v.box(10, 0, 5, 11, 1, 5, 'K'); v.box(21, 0, 3, 21, 1, 4, 'K');
    v.tubeX(0, 25, 4.5, 4, 3.2, 'W', 1.3);
    v.tubeX(22, 23, 4.5, 4, 2.6, 'W'); v.tubeX(24, 25, 4.5, 4, 1.8, 'W'); v.box(26, 4, 3, 26, 4, 4, 'W');
    v.paint((x, y, z, c) => (c === 'W' && y === 3) ? 'B' : c);
    v.paint((x, y, z, c) => (c === 'W' && y === 5 && (z <= 1 || z >= 6) && x % 2 === 0 && x > 3 && x < 21) ? 'S' : c);
    v.box(9, 3, -9, 14, 3, 16, 'L'); v.box(9, 3, 2, 14, 3, 5, null);
    v.box(10, 2, -5, 13, 2, -4, 'D'); v.box(10, 2, 11, 13, 2, 12, 'D');
    v.box(9, 3, -9, 9, 3, -9, 'R'); v.box(9, 3, 16, 9, 3, 16, 'R');
    v.box(0, 8, 3, 4, 8, 4, 'R'); v.box(0, 9, 3, 3, 10, 4, 'R'); v.box(0, 11, 3, 2, 12, 4, 'R');
    v.box(0, 5, -3, 3, 5, 10, 'B'); v.box(0, 5, 2, 3, 5, 5, null);
  } },
  { id: 'ship', name: '해적선', tier: 3, plate: 'DB', build(v) {
    const half = [[1, 2], [2, 3], [3, 4], [3, 4], [3, 4]];
    for (let y = 0; y <= 4; y++) {
      for (let x = 0; x <= 25; x++) {
        const end = Math.min(x, 25 - x);
        let hw = Math.min(half[y][1], Math.floor((end + y) / 2));
        if (hw < 1) continue;
        const z0 = 4 - hw, z1 = 3 + hw;
        if (y === 0) v.box(x, y, z0, x, y, z1, 'N');
        else { v.set(x, y, z0, 'N'); v.set(x, y, z1, 'N'); }
      }
    }
    v.paint((x, y, z, c) => y === 3 ? 'Y' : c);
    for (let x = 1; x <= 24; x++) for (let z = 1; z <= 6; z++) if (!v.get(x, 4, z) && v.get(x, 4, z - 1) !== undefined || false) {}
    for (let x = 0; x <= 25; x++) { let zs = []; for (let z = 0; z <= 7; z++) if (v.get(x, 4, z)) zs.push(z); if (zs.length >= 2) for (let z = zs[0] + 1; z < zs[zs.length - 1]; z++) v.set(x, 4, z, 'T'); }
    for (const x of [6, 11, 16]) { v.set(x, 2, 0, 'K'); v.set(x, 2, 7, 'K'); }
    for (const mx of [8, 15]) {
      v.box(mx, 5, 3, mx, 17, 4, 'N');
      v.box(mx + 1, 8, 0, mx + 1, 15, 7, 'W');
      v.paint((x, y, z, c) => (x === mx + 1 && y === 11 && c === 'W' && z >= 2 && z <= 5) ? 'R' : c);
    }
    v.box(8, 18, 3, 8, 18, 6, 'K'); v.box(8, 19, 3, 8, 19, 6, 'K');
    v.walls(19, 5, 1, 23, 7, 6, 'DR'); v.box(19, 8, 1, 23, 8, 6, 'N');
    v.set(23, 6, 2, 'Y'); v.set(23, 6, 5, 'Y');
    v.box(26, 4, 3, 28, 4, 4, 'N'); v.box(29, 5, 3, 30, 5, 4, 'N');
  } },
  { id: 'robot', name: '파란 로봇', tier: 3, plate: 'D', build(v) {
    v.box(1, 0, 1, 5, 1, 7, 'D'); v.box(7, 0, 1, 11, 1, 7, 'D');
    v.box(2, 2, 2, 4, 6, 5, 'L'); v.box(8, 2, 2, 10, 6, 5, 'L');
    v.box(1, 7, 1, 11, 8, 6, 'D'); v.box(2, 7, 2, 10, 7, 5, null);
    v.walls(0, 9, 0, 12, 16, 7, 'B'); v.box(0, 17, 0, 12, 17, 7, 'B');
    v.box(3, 11, 7, 9, 14, 7, 'L'); v.set(4, 13, 7, 'R'); v.set(6, 13, 7, 'Y'); v.set(8, 13, 7, 'LG'); v.box(4, 12, 7, 8, 12, 7, 'K');
    for (const x0 of [-3, 13]) { v.box(x0, 15, 2, x0 + 2, 17, 5, 'L'); v.walls(x0, 8, 2, x0 + 2, 14, 5, 'B'); v.box(x0, 6, 2, x0 + 2, 7, 5, 'D'); }
    v.box(5, 18, 3, 7, 18, 4, 'D');
    v.walls(2, 19, 1, 10, 24, 6, 'L'); v.box(2, 25, 1, 10, 25, 6, 'L');
    v.box(4, 22, 6, 4, 23, 6, 'Y'); v.box(8, 22, 6, 8, 23, 6, 'Y'); v.box(4, 20, 6, 8, 20, 6, 'K');
    v.box(6, 26, 3, 6, 28, 3, 'R'); v.box(5, 29, 2, 7, 29, 4, 'R');
  } },

  // 4단계: 마스터 빌더
  { id: 'train', name: '증기 기관차', tier: 4, plate: 'G', build(v) {
    v.box(0, 0, 1, 55, 0, 1, 'D'); v.box(0, 0, 6, 55, 0, 6, 'D');
    for (let x = 0; x <= 55; x += 4) v.box(x, 0, 2, x + 1, 0, 5, 'N');
    // 기관차
    for (const x of [2, 6, 10, 14]) { v.box(x, 1, 1, x + 1, 2, 1, 'R'); v.box(x, 1, 6, x + 1, 2, 6, 'R'); }
    v.box(0, 1, 2, 17, 1, 5, 'D'); v.box(0, 3, 0, 17, 3, 7, 'K');
    v.tubeX(0, 10, 6.5, 4, 3.2, 'DG', 1.3); v.box(0, 4, 1, 0, 9, 6, 'D'); v.box(0, 6, 3, 0, 7, 4, 'Y');
    v.box(2, 10, 3, 3, 12, 4, 'K'); v.box(1, 13, 2, 4, 13, 5, 'K');
    v.box(6, 10, 3, 7, 10, 4, 'Y');
    v.walls(11, 4, 0, 17, 10, 7, 'DR'); v.box(12, 7, 0, 16, 8, 0, 'S'); v.box(12, 7, 7, 16, 8, 7, 'S');
    v.box(10, 11, -1, 18, 11, 8, 'K');
    // 석탄차
    for (const cx of [20, 36]) for (const x of [cx + 2, cx + 11]) { v.box(x, 1, 1, x + 1, 2, 1, 'K'); v.box(x, 1, 6, x + 1, 2, 6, 'K'); }
    v.box(20, 1, 2, 34, 1, 5, 'D'); v.box(20, 3, 0, 34, 3, 7, 'K');
    v.walls(20, 4, 0, 34, 6, 7, 'B'); v.box(21, 6, 1, 33, 6, 6, 'K');
    v.box(22, 7, 2, 25, 7, 5, 'O'); v.box(28, 7, 1, 32, 8, 4, 'Y');
    // 객차
    v.box(36, 1, 2, 53, 1, 5, 'D'); v.box(36, 3, 0, 53, 3, 7, 'K');
    v.walls(36, 4, 0, 53, 9, 7, 'G');
    v.paint((x, y, z, c) => (c === 'G' && y >= 6 && y <= 7 && (z === 0 || z === 7) && x > 36 && x < 53 && (x - 37) % 4 < 2) ? 'S' : c);
    v.box(36, 10, 0, 53, 10, 7, 'R');
    // 기차역
    v.box(8, 0, 9, 47, 0, 12, 'T'); v.box(8, 1, 9, 47, 1, 9, 'Y');
    v.walls(18, 1, 13, 37, 7, 17, 'W'); v.box(26, 1, 13, 29, 4, 13, 'N');
    v.paint((x, y, z, c) => (c === 'W' && z === 13 && y >= 3 && y <= 5 && ((x >= 20 && x <= 23) || (x >= 32 && x <= 35))) ? 'S' : c);
    for (let i = 0; i < 3; i++) { v.box(17 + i, 8 + i, 12 + i, 38 - i, 8 + i, 12 + i, 'DR'); v.box(17 + i, 8 + i, 18 - i, 38 - i, 8 + i, 18 - i, 'DR'); }
    v.box(20, 11, 15, 35, 11, 15, 'DR');
    v.box(27, 8, 13, 28, 9, 13, 'W'); v.set(27, 9, 12, 'K'); v.set(28, 9, 12, 'K');
    for (const x of [10, 45]) { v.box(x, 1, 10, x, 6, 10, 'K'); v.box(x, 7, 9, x, 7, 11, 'Y'); }
  } },
  { id: 'spacebase', name: '달 우주 기지', tier: 4, plate: 'L', build(v) {
    v.ball(0, 0, 0, 8.5, 'W', 1.25, 0);
    v.paint((x, y, z, c) => (y === 3 && c === 'W') ? 'S' : c);
    v.box(-1, 0, 7, 0, 2, 8, null); v.box(-1, 0, 8, 0, 2, 8, 'Y');
    v.ball(16, 0, 0, 4.8, 'S', 1.25, 0);
    v.ball(-14, 0, 8, 4.8, 'S', 1.25, 0);
    for (let x = 5; x <= 13; x++) { v.box(x, 0, -2, x, 2, -2, 'L'); v.box(x, 0, 1, x, 2, 1, 'L'); v.box(x, 3, -2, x, 3, 1, 'L'); }
    for (let i = 0; i <= 6; i++) { v.box(-11 + i, 0, 2 + Math.floor(i / 2), -11 + i, 3, 2 + Math.floor(i / 2), 'L'); }
    // 발사대와 로켓
    v.box(-4, 0, -20, 4, 0, -12, 'D');
    v.disc(0.5, -15.5, 2.3, 1, 14, 'W', 1.2);
    v.paint((x, y, z, c) => (z < -11 && y >= 1 && y <= 14 && (y === 5 || y === 10) && c === 'W') ? 'R' : c);
    v.disc(0.5, -15.5, 1.6, 15, 16, 'R'); v.box(0, 17, -16, 1, 17, -15, 'R');
    v.box(3, 1, -18, 3, 14, -18, 'O');
    // 안테나
    v.box(14, 5, 0, 15, 9, 0, 'D'); v.disc(15, 0.5, 3.0, 10, 10, 'W', 1.2); v.box(14, 11, 0, 15, 11, 0, 'R');
    // 탐사차
    v.box(-16, 0, -10, -10, 0, -10, 'K'); v.box(-16, 0, -6, -10, 0, -6, 'K');
    v.box(-16, 1, -10, -10, 2, -6, 'Y'); v.box(-14, 3, -9, -12, 3, -7, 'S'); v.box(-11, 3, -8, -11, 5, -8, 'D');
    // 태양 전지판
    for (const z of [12, 15]) v.box(5, 4, z, 13, 4, z + 1, 'DB');
    v.box(9, 0, 13, 9, 3, 14, 'D');
  } },
  { id: 'castle', name: '왕의 성', tier: 4, plate: 'G', build(v) {
    const S = 30;
    v.walls(0, 0, 0, S, 7, S, 'L');
    for (let i = 0; i <= S; i++) if (i % 4 < 2) { v.set(i, 8, 0, 'L'); v.set(i, 8, S, 'L'); v.set(0, 8, i, 'L'); v.set(S, 8, i, 'L'); }
    v.box(13, 0, S, 17, 4, S, null); v.box(12, 5, S, 18, 6, S, 'D');
    v.box(13, 0, S + 1, 17, 0, S + 4, 'N');
    for (const [cx, cz] of [[0.5, 0.5], [S + .5, 0.5], [0.5, S + .5], [S + .5, S + .5]]) {
      v.disc(cx, cz, 3.7, 0, 11, 'D', 1.3);
      v.disc(cx, cz, 4.2, 12, 12, 'D', 1.3);
      v.disc(cx, cz, 3.4, 13, 13, 'B'); v.disc(cx, cz, 2.5, 14, 14, 'B'); v.disc(cx, cz, 1.6, 15, 15, 'B');
      v.box(Math.floor(cx), 16, Math.floor(cz), Math.floor(cx), 17, Math.floor(cz), 'Y');
    }
    v.walls(10, 0, 9, 20, 13, 19, 'T');
    v.box(14, 0, 19, 16, 3, 19, 'N');
    v.paint((x, y, z, c) => (c === 'T' && (y === 7 || y === 8) && ((z === 19 || z === 9) ? (x % 3 === 0 && x > 10 && x < 20) : ((x === 10 || x === 20) && z % 3 === 0 && z > 9 && z < 19))) ? 'S' : c);
    for (let i = 0; i < 4; i++) v.walls(10 + i, 14 + i, 9 + i, 20 - i, 14 + i, 19 - i, 'R');
    v.box(14, 18, 13, 16, 18, 15, 'R');
    v.box(15, 19, 14, 15, 22, 14, 'K'); v.box(16, 21, 14, 18, 22, 14, 'R');
    v.box(3, 0, 26, 4, 3, 27, 'N'); v.ball(4, 4, 27, 2.3, 'G');
    v.box(25, 0, 4, 26, 3, 5, 'N'); v.ball(26, 4, 5, 2.3, 'G');
  } },

  // 5단계: 테크닉 공학자 (구멍 뚫린 빔으로 만드는 기계)
  { id: 'racecar', name: '테크닉 레이싱카', tier: 5, technic: true, plate: 'D', build(v) {
    for (const wx of [6, 26]) for (const [z0, z1] of [[0, 2], [15, 17]]) { v.ringZ(wx + .5, 3, z0, z1, 2.3, 'L'); v.ringZ(wx + .5, 3, z0, z1, 3.7, 'K', 1.5); }
    for (const wx of [6, 26]) v.box(wx, 3, 3, wx, 3, 14, 'R');
    v.walls(2, 2, 4, 31, 3, 13, 'D'); v.box(11, 2, 4, 11, 3, 13, 'D'); v.box(21, 2, 4, 21, 3, 13, 'D');
    v.box(9, 1, 5, 24, 1, 12, 'D');
    v.walls(2, 4, 3, 30, 6, 14, 'O'); v.box(2, 7, 3, 12, 7, 14, 'O');
    v.box(31, 3, 5, 34, 3, 12, 'O'); v.box(31, 4, 6, 33, 4, 11, 'O'); v.box(34, 2, 1, 35, 2, 16, 'R');
    v.box(22, 7, 3, 30, 7, 3, 'O'); v.box(22, 7, 14, 30, 7, 14, 'O'); v.box(24, 8, 4, 30, 8, 13, 'O'); v.box(25, 8, 6, 30, 8, 11, null);
    v.box(16, 4, 6, 19, 5, 11, 'K'); v.box(15, 6, 6, 15, 9, 11, 'K'); v.box(21, 7, 8, 21, 8, 9, 'K'); v.ringZ(21.5, 9.2, 7, 7, 1.4, 'L', 1);
    v.walls(4, 8, 5, 11, 10, 12, 'L'); v.box(4, 11, 5, 11, 11, 12, 'D');
    for (const x of [5, 7, 9]) for (const z of [7, 10]) v.box(x, 12, z, x, 13, z, 'R');
    v.box(13, 7, 5, 13, 12, 5, 'R'); v.box(13, 7, 12, 13, 12, 12, 'R'); v.box(13, 12, 5, 13, 12, 12, 'R');
    v.box(1, 8, 6, 1, 14, 6, 'D'); v.box(1, 8, 11, 1, 14, 11, 'D');
    v.box(-2, 15, 2, 3, 15, 15, 'R'); v.box(-2, 13, 2, 3, 14, 2, 'O'); v.box(-2, 13, 15, 3, 14, 15, 'O');
  } },
  { id: 'excavator', name: '테크닉 굴착기', tier: 5, technic: true, plate: 'T', build(v) {
    for (const [z0, z1] of [[0, 3], [14, 17]]) {
      v.box(1, 0, z0, 23, 0, z1, 'K'); v.box(1, 5, z0, 23, 5, z1, 'K'); v.box(0, 1, z0, 0, 4, z1, 'K'); v.box(24, 1, z0, 24, 4, z1, 'K');
      for (const x of [3, 8, 13, 18, 21]) v.ringZ(x + .5, 2.6, z0 + 1, z1 - 1, 1.9, 'D');
    }
    v.walls(4, 1, 4, 20, 4, 13, 'D'); v.box(4, 4, 4, 20, 4, 13, 'D'); v.box(5, 4, 5, 19, 4, 12, null);
    v.disc(12.5, 9, 5.2, 5, 5, 'K', 1.5);
    v.walls(1, 6, 2, 13, 10, 15, 'Y'); v.box(1, 11, 2, 13, 11, 15, 'Y'); v.box(2, 11, 3, 12, 11, 14, null);
    v.box(-2, 6, 3, 0, 10, 14, 'D');
    v.walls(14, 6, 2, 20, 13, 7, 'Y'); v.box(14, 14, 2, 20, 14, 7, 'Y');
    v.paint((x, y, z, c) => (c === 'Y' && y >= 9 && y <= 12 && x >= 14 && (x === 20 || z === 2 || z === 7) && !(x === 14)) ? 'S' : c);
    for (let i = 0; i <= 14; i++) { const x = 18 + i, y = 9 + Math.round(i * .8); v.box(x, y, 9, x, y + 1, 9, 'Y'); v.box(x, y, 12, x, y + 1, 12, 'Y'); if (i % 3 === 0) v.box(x, y, 10, x, y, 11, 'Y'); }
    for (let i = 0; i <= 10; i++) { const x = 17 + i, y = 7 + Math.round(i * .8); v.box(x, y, 10, x, y, 11, 'L'); }
    for (let i = 0; i <= 13; i++) { const x = 33 + Math.round(i * .45), y = 21 - i; v.box(x, y, 9, x, y, 12, 'Y'); }
    for (let i = 0; i <= 8; i++) { const x = 30 + Math.round(i * .4), y = 24 - i; v.box(x, y, 10, x, y, 11, 'L'); }
    v.walls(36, 2, 7, 42, 6, 14, 'D'); v.box(36, 2, 7, 42, 2, 14, 'D');
    for (const z of [8, 10, 12]) v.box(43, 2, z, 43, 2, z, 'K');
  } },
  { id: 'crane', name: '테크닉 타워 크레인', tier: 5, technic: true, plate: 'L', build(v) {
    v.box(-4, 0, -4, 9, 1, 9, 'D'); v.box(-3, 2, -3, 8, 3, 8, 'K');
    const top = 56;
    for (let y = 4; y <= top; y++) {
      for (const [x, z] of [[0, 0], [5, 0], [0, 5], [5, 5]]) v.set(x, y, z, 'Y');
      if ((y - 4) % 5 === 0) v.walls(0, y, 0, 5, y, 5, 'Y');
      const k = (y - 4) % 5; if (k > 0) { v.set(k, y, 0, 'Y'); v.set(5 - k, y, 5, 'Y'); v.set(0, y, 5 - k, 'Y'); v.set(5, y, k, 'Y'); }
    }
    v.disc(3, 3, 4.2, top + 1, top + 1, 'D');
    v.walls(5, top + 2, 0, 9, top + 5, 4, 'Y'); v.box(5, top + 6, 0, 9, top + 6, 4, 'Y');
    v.paint((x, y, z, c) => (c === 'Y' && y >= top + 3 && y <= top + 4 && x >= 6 && (x === 9 || z === 0 || z === 4)) ? 'S' : c);
    for (let x = 6; x <= 54; x++) {
      v.set(x, top + 2, 1, 'Y'); v.set(x, top + 2, 4, 'Y');
      if (x % 4 === 0) v.box(x, top + 2, 2, x, top + 2, 3, 'Y');
      const k = x % 4; v.box(x, top + 2 + Math.min(k, 4 - k) + 1, 2, x, top + 2 + Math.min(k, 4 - k) + 1, 3, k === 2 ? 'Y' : null);
      v.box(x, top + 5, 2, x, top + 5, 3, 'Y');
    }
    for (let x = -16; x <= -1; x++) { v.set(x, top + 2, 1, 'Y'); v.set(x, top + 2, 4, 'Y'); if (x % 3 === 0) v.box(x, top + 2, 2, x, top + 2, 3, 'Y'); }
    v.box(-16, top + 3, 0, -10, top + 7, 5, 'D');
    v.box(1, top + 6, 2, 3, top + 12, 3, 'Y'); v.line(3, top + 12, 2, 40, top + 6, 2, 'K'); v.line(1, top + 12, 3, -14, top + 8, 3, 'K');
    v.box(40, top + 1, 2, 43, top + 1, 3, 'D'); v.box(41, top - 24, 2, 41, top, 2, 'K'); v.box(40, top - 27, 1, 42, top - 25, 3, 'R'); v.box(39, 0, 0, 45, 1, 5, 'N'); v.box(40, 2, 1, 44, 3, 4, 'N');
    v.box(30, 0, 10, 37, 3, 15, 'B'); v.box(31, 4, 11, 36, 5, 14, 'O');
  } },

  // 6단계: 전설의 대작 (1500~3000개)
  { id: 'shuttle', name: '우주왕복선 발사대', tier: 6, plate: 'D', build(v) {
    v.box(-16, 0, -16, 16, 1, 16, 'L'); v.box(-4, 1, -4, 4, 1, 4, null); v.box(-4, 0, -4, 4, 0, 4, 'K');
    v.disc(0.5, 0.5, 4.2, 2, 44, 'O', 1.3); v.disc(0.5, 0.5, 3.6, 45, 46, 'O'); v.disc(0.5, 0.5, 2.6, 47, 48, 'O'); v.disc(0.5, 0.5, 1.4, 49, 50, 'O');
    for (const bx of [-6.5, 7.5]) { v.disc(bx, 0.5, 2.2, 2, 40, 'W', 1.2); v.disc(bx, .5, 1.6, 41, 42, 'W'); v.box(Math.floor(bx), 43, 0, Math.floor(bx), 44, 0, 'W'); }
    v.walls(-3, 4, 6, 4, 34, 9, 'W'); v.box(-2, 35, 6, 3, 37, 9, 'W'); v.box(-1, 38, 6, 2, 39, 8, 'W');
    v.paint((x, y, z, c) => (c === 'W' && z === 9 && y >= 4 && y <= 12) ? 'K' : c);
    v.box(-1, 33, 10, 2, 34, 10, 'K');
    for (let i = 0; i < 12; i++) { v.box(-4 - i, 4 + i, 7, -4 - i, 4 + i + 1, 8, 'W'); v.box(5 + i, 4 + i, 7, 5 + i, 4 + i + 1, 8, 'W'); if (i > 0) { v.box(-4 - i, 4 + i, 7, -4, 4 + i, 8, 'W'); v.box(5, 4 + i, 7, 5 + i, 4 + i, 8, 'W'); } }
    v.box(0, 22, 10, 1, 32, 11, 'W');
    v.box(-1, 1, 5, 2, 3, 10, 'D');
    const tx = -13;
    for (let y = 2; y <= 56; y++) {
      for (const [x, z] of [[tx, -4], [tx + 5, -4], [tx, 1], [tx + 5, 1]]) v.set(x, y, z, 'R');
      if (y % 6 === 2) v.walls(tx, y, -4, tx + 5, y, 1, 'R');
      const k = (y - 2) % 6; if (k > 0) { v.set(tx + k, y, -4, 'R'); v.set(tx + 5 - k, y, 1, 'R'); v.set(tx, y, 1 - k, 'R'); v.set(tx + 5, y, -4 + k, 'R'); }
    }
    for (const y of [20, 32, 44]) v.box(tx + 6, y, -2, -5, y, -1, 'D');
    v.box(tx - 1, 57, -5, tx + 6, 57, 2, 'D'); v.box(tx + 2, 58, -2, tx + 3, 64, -1, 'L');
    for (const [x, z] of [[12, 12], [-12, 12], [12, -12]]) { v.disc(x + .5, z + .5, 2, 2, 7, 'W', 1.2); v.disc(x + .5, z + .5, 2, 8, 8, 'L'); }
  } },
  { id: 'eiffel', name: '에펠탑', tier: 6, plate: 'G', build(v) {
    const lerp = (a, b, t) => a + (b - a) * t;
    const levels = [[0, 24, 6], [20, 14, 5], [42, 7, 3], [78, 2, 2]];
    for (let y = 0; y <= 78; y++) {
      let i = 0; while (i < levels.length - 2 && y > levels[i + 1][0]) i++;
      const [y0, h0, w0] = levels[i], [y1, h1, w1] = levels[i + 1];
      const t = Math.min(1, (y - y0) / (y1 - y0)), half = Math.round(lerp(h0, h1, Math.pow(t, .8))), w = Math.round(lerp(w0, w1, t));
      if (y >= 42) { v.walls(-half, y, -half, half - 1, y, half - 1, 'N'); if (y % 3 === 0) { v.box(-half, y, -half, half - 1, y, -half, 'N'); } continue; }
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        const x0 = sx < 0 ? -half : half - w, z0 = sz < 0 ? -half : half - w;
        v.walls(x0, y, z0, x0 + w - 1, y, z0 + w - 1, 'N');
      }
      if (y % 4 === 0 && y < 20) for (let k = -half; k < half; k++) if (Math.abs(k) > Math.round(half * (1 - y / 16)) * 0 + 3 && Math.abs(Math.abs(k) - half) < 6) {}
    }
    for (let x = -18; x < 18; x++) { const hgt = Math.round(11 - 11 * Math.pow(Math.abs(x + .5) / 18, 2)); for (const z of [-24, 23]) { v.set(x, hgt, z, 'N'); v.set(z, hgt, x, 'N'); } }
    v.walls(-16, 20, -16, 15, 22, 15, 'N'); v.walls(-15, 20, -15, 14, 20, 14, 'D'); v.box(-16, 23, -16, 15, 23, 15, null);
    for (let k = -16; k <= 15; k += 2) { v.set(k, 23, -16, 'N'); v.set(k, 23, 15, 'N'); v.set(-16, 23, k, 'N'); v.set(15, 23, k, 'N'); }
    v.walls(-9, 42, -9, 8, 44, 8, 'N'); v.walls(-8, 42, -8, 7, 42, 7, 'D');
    v.box(-2, 78, -2, 1, 81, 1, 'N'); v.walls(-2, 79, -2, 1, 80, 1, 'Y'); v.box(-1, 82, -1, 0, 87, 0, 'L');
    for (const [x, z] of [[-30, -30], [29, 29], [-30, 29], [29, -30]]) { v.box(x, 0, z, x, 2, z, 'N'); v.ball(x + .5, 4, z + .5, 2.6, 'G'); }
    v.box(-29, 0, -1, 28, 0, 0, 'T'); v.box(-1, 0, -29, 0, 0, 28, 'T');
  } },
  { id: 'cruise', name: '대형 크루즈선', tier: 6, plate: 'DB', build(v) {
    const L = 104, Wd = 22;
    for (let y = 0; y <= 7; y++) {
      for (let x = 0; x < L; x++) {
        const bow = L - 1 - x, stern = x;
        let hw = Wd / 2; if (bow < 14) hw = Math.max(1, Math.round(hw * Math.sqrt(bow / 14) * (0.5 + y / 14) + 0.5)); if (stern < 3) hw -= (3 - stern) > 1 && y < 2 ? 1 : 0;
        hw = Math.min(Wd / 2, hw); if (hw < 1) continue;
        const z0 = Wd / 2 - hw, z1 = Wd / 2 + hw - 1;
        const col = y <= 2 ? 'DB' : y === 3 ? 'R' : 'W';
        if (y === 0 || y === 7) v.box(x, y, z0, x, y, z1, y === 7 ? 'T' : col); else { v.set(x, y, z0, col); v.set(x, y, z1, col); if (x === 0) v.box(x, y, z0, x, y, z1, col); }
      }
    }
    v.paint((x, y, z, c) => (c === 'W' && (y === 5) && x % 3 === 1 && x > 2 && x < 92) ? 'S' : c);
    const decks = [[4, 84, 1, 20, 8, 11], [7, 80, 2, 19, 12, 15], [10, 74, 3, 18, 16, 19], [14, 66, 4, 17, 20, 22], [22, 56, 6, 15, 23, 24]];
    for (const [x0, x1, z0, z1, ya, yb] of decks) {
      v.walls(x0, ya, z0, x1, yb, z1, 'W');
      v.paint((x, y, z, c) => (c === 'W' && y >= ya && y <= yb && y % 2 === 1 && x >= x0 && x <= x1 && (z === z0 || z === z1) && x % 2 === 0) ? 'S' : c);
      v.box(x0, yb + 1, z0, x1, yb + 1, z1, 'T'); v.walls(x0, yb + 2, z0, x1, yb + 2, z1, 'W'); v.paint((x, y, z, c) => (y === yb + 2 && c === 'W' && x % 2 === 1) ? 'K' : c);
    }
    v.box(76, 20, 3, 82, 22, 18, 'W'); v.box(77, 21, 3, 82, 21, 18, 'S');
    for (const fx of [32, 46]) { v.disc(fx + .5, 11, 3, 25, 31, 'R', 1.3); v.disc(fx + .5, 11, 3, 32, 32, 'K', 1.3); }
    v.walls(86, 8, 6, 96, 9, 15, 'W'); v.box(87, 8, 7, 95, 8, 14, 'T');
    v.box(30, 25, 6, 31, 25, 15, null);
    v.walls(58, 25, 7, 64, 26, 14, 'S'); v.box(59, 25, 8, 63, 25, 13, 'B');
    for (const x of [8, 18, 28, 38, 48, 58, 68, 78]) for (const z of [0, 21]) v.box(x, 6, z, x + 4, 6, z, 'O');
    for (const x of [12, 30, 48, 66]) for (const z of [1, 20]) v.box(x, 12, z, x + 5, 12, z, 'O');
    v.box(100, 8, 10, 102, 8, 11, 'T'); v.box(0, 8, 2, 2, 12, 2, 'R'); v.box(0, 13, 2, 0, 16, 2, 'K');
  } },

  // 7단계: 테크닉 마스터 (기어·축·핀·바퀴·톱니 막대·완충기)
  { id: 'gearbox', name: '테크닉 기어 상자', tier: 7, technic: true, plate: 'L', build(v) {
    v.walls(0, 0, 0, 23, 1, 12, 'D'); v.box(0, 0, 6, 23, 0, 6, 'D');
    v.box(0, 2, 9, 23, 7, 9, 'K');
    for (const x of [0, 23]) v.box(x, 2, 0, x, 7, 12, 'D');
    v.box(0, 8, 0, 23, 8, 0, 'D'); v.box(0, 8, 12, 23, 8, 12, 'D'); v.box(0, 8, 1, 0, 8, 11, 'D'); v.box(23, 8, 1, 23, 8, 11, 'D');
    // 앞줄 기어: 크기가 다른 기어가 서로 맞물리며 이어진다
    let x = 1;
    for (const n of [3, 1, 5, 1, 3, 1, 5, 1, 3]) {
      if (x + n > 23) break;
      const cx = x + (n - 1) / 2;
      v.part('gu', x, 4, 2, n, 1, n === 5 ? 'R' : n === 3 ? 'Y' : 'B');
      v.part('ax', cx, 4, 3, 1, 7, 'L');
      x += n;
    }
    // 뒷줄: 벽 뒤로 나온 축에 작은 기어
    for (const cx of [2, 7, 12, 17]) v.part('gu', cx - 1, 4, 10, 3, 1, 'O');
    // 손잡이(크랭크)
    v.part('ax', -6, 4, 4, 6, 1, 'R'); v.part('pn', -6, 4, 5, 1, 1, 'B'); v.part('pn', -6, 4, 3, 1, 1, 'B'); v.box(-6, 5, 4, -6, 7, 4, 'R');
    // 위층: 눕힌 큰 기어(돌림판)와 작은 기어, 톱니 막대
    v.box(4, 9, 4, 19, 9, 4, 'D'); v.box(4, 9, 9, 19, 9, 9, 'D');
    v.part('gf', 7, 10, 4, 5, 5, 'Y'); v.part('gf', 12, 10, 6, 1, 1, 'B'); v.part('gf', 13, 10, 5, 3, 3, 'R');
    v.part('rk', 3, 10, 2, 18, 1, 'K');
    for (let k = 1; k < 23; k += 2) { v.part('pn', k, 1, -1, 1, 1, 'K'); v.part('pn', k, 1, 13, 1, 1, 'K'); }
    v.part('sh', 1, 9, 11, 5, 1, 'O'); v.part('sh', 18, 9, 11, 5, 1, 'O');
  } },
  { id: 'monster', name: '테크닉 몬스터 트럭', tier: 7, technic: true, plate: 'T', build(v) {
    for (const tx of [2, 25]) for (const tz of [0, 18]) v.part('ty', tx, 0, tz, 7, 3, 'Y');
    for (const ax of [5, 28]) { v.part('ax', ax, 2, 3, 1, 7, 'L'); v.part('ax', ax, 2, 11, 1, 7, 'L'); v.part('gu', ax - 1, 2, 10, 3, 1, 'R'); }
    v.part('ax', 7, 3, 10, 8, 1, 'K'); v.part('ax', 15, 3, 10, 8, 1, 'K'); v.part('gu', 23, 3, 10, 3, 1, 'B');
    v.box(0, 4, 6, 33, 5, 6, 'K'); v.box(0, 4, 14, 33, 5, 14, 'K');
    for (const x of [3, 10, 17, 24, 31]) v.box(x, 4, 7, x, 4, 13, 'K');
    for (let x = 1; x <= 32; x += 3) { v.part('pn', x, 4, 5, 1, 1, 'B'); v.part('pn', x, 4, 15, 1, 1, 'B'); }
    v.part('rk', 31, 3, 6, 1, 9, 'D');
    for (const [x, z] of [[3, 1], [3, 19], [26, 1], [26, 19]]) v.part('sh', x, 6, z, 4, 1, 'R');
    for (const [x0, x1] of [[0, 10], [23, 33]]) { v.box(x0, 7, 0, x1, 7, 3, 'O'); v.box(x0, 7, 17, x1, 7, 20, 'O'); v.box(x0, 7, 4, x0, 7, 16, 'O'); }
    v.frame(9, 6, 5, 22, 11, 15, 'O'); v.box(9, 6, 5, 22, 6, 15, 'D');
    v.box(10, 7, 8, 12, 9, 12, 'K'); v.box(16, 8, 9, 16, 9, 11, 'K');
    v.frame(11, 12, 6, 20, 15, 14, 'R');
    v.frame(23, 6, 6, 32, 9, 14, 'D'); v.box(24, 6, 7, 31, 6, 13, 'L');
    for (let x = 25; x <= 30; x += 2) for (const z of [8, 12]) { v.part('pn', x, 7, z, 1, 1, 'R'); v.box(x, 8, z, x, 8, z, 'L'); }
    v.box(33, 8, 7, 33, 8, 8, 'Y'); v.box(33, 8, 12, 33, 8, 13, 'Y');
    v.box(0, 12, 5, 0, 12, 15, 'R'); v.box(1, 8, 7, 1, 11, 7, 'D'); v.box(1, 8, 13, 1, 11, 13, 'D');
  } },
  { id: 'crawler', name: '테크닉 크롤러 크레인', tier: 7, technic: true, plate: 'T', build(v) {
    for (const z0 of [0, 15]) {
      v.box(1, 0, z0, 33, 0, z0 + 4, 'K'); v.box(1, 6, z0, 33, 6, z0 + 4, 'K'); v.box(0, 1, z0, 0, 5, z0 + 4, 'K'); v.box(34, 1, z0, 34, 5, z0 + 4, 'K');
      for (const x of [2, 8, 14, 20, 26, 31]) { v.part('gu', x, 2, z0 + 1, 3, 1, 'D'); v.part('gu', x, 2, z0 + 3, 3, 1, 'D'); v.part('ax', x + 1, 2, z0 + 2, 1, 1, 'L'); }
    }
    v.walls(4, 1, 5, 30, 5, 14, 'D'); v.box(4, 5, 5, 30, 5, 14, 'D'); v.box(5, 5, 6, 29, 5, 13, null);
    for (let x = 6; x <= 28; x += 4) v.part('ax', x, 3, 5, 1, 10, 'L');
    v.part('gf', 14, 6, 7, 5, 5, 'K'); v.part('gf', 19, 6, 8, 3, 3, 'Y'); v.part('gf', 22, 6, 9, 1, 1, 'R');
    v.frame(2, 7, 2, 24, 13, 17, 'Y'); v.box(2, 7, 2, 24, 7, 17, 'Y'); v.box(3, 7, 3, 23, 7, 16, null); v.box(2, 14, 2, 24, 14, 17, 'Y'); v.box(3, 14, 3, 23, 14, 16, null);
    v.walls(17, 8, 2, 24, 15, 7, 'Y'); v.box(17, 16, 2, 24, 16, 7, 'K');
    v.paint((x, y, z, c) => (c === 'Y' && y >= 11 && y <= 14 && x >= 18 && x <= 23 && (z === 2 || x === 24)) ? 'S' : c);
    v.box(-4, 8, 4, 1, 13, 15, 'D'); for (let y = 8; y <= 13; y += 2) v.box(-4, y, 4, 1, y, 15, 'K');
    for (const z of [6, 13]) { v.part('gu', 5, 10, z, 5, 1, 'R'); v.part('gu', 10, 10, z, 1, 1, 'B'); v.part('gu', 11, 10, z, 3, 1, 'Y'); }
    v.part('ax', 7, 10, 7, 1, 6, 'K'); v.part('ax', 12, 10, 7, 1, 6, 'L');
    v.part('rk', 4, 15, 9, 14, 1, 'K'); v.part('sh', 6, 15, 5, 8, 1, 'O'); v.part('sh', 6, 15, 14, 8, 1, 'O');
    // 격자 붐: 네 모서리 줄과 지그재그 버팀대
    const L = 46, bx = 24, by = 9;
    for (let i = 0; i <= L; i++) {
      const x = bx + Math.round(i * .62), y = by + Math.round(i * .78);
      for (const z of [7, 12]) { v.set(x, y, z, 'Y'); v.set(x, y + 3, z, 'Y'); }
      if (i % 4 === 0) { v.box(x, y, 7, x, y + 3, 7, 'Y'); v.box(x, y, 12, x, y + 3, 12, 'Y'); v.box(x, y, 8, x, y, 11, 'Y'); v.box(x, y + 3, 8, x, y + 3, 11, 'Y'); }
      if (i % 4 === 2) { v.set(x, y + 1, 7, 'Y'); v.set(x, y + 2, 12, 'Y'); v.set(x, y + 1, 9, 'Y'); v.set(x, y + 2, 10, 'Y'); }
    }
    const tx = bx + Math.round(L * .62), ty = by + Math.round(L * .78);
    v.part('gu', tx - 1, ty + 4, 9, 3, 1, 'R'); v.part('gu', tx - 1, ty + 4, 10, 3, 1, 'R'); v.part('ax', tx, ty + 4, 8, 1, 1, 'L'); v.part('ax', tx, ty + 4, 11, 1, 1, 'L');
    v.line(tx + 1, ty + 3, 9, tx + 1, 4, 9, 'K', [0, 0, 1]);
    v.box(tx, 1, 8, tx + 2, 3, 11, 'R'); v.box(tx + 1, 0, 9, tx + 1, 0, 10, 'K');
    v.line(-3, 14, 9, tx - 2, ty + 3, 9, 'K', [0, 0, 1]);
    v.frame(-2, 14, 8, 1, 20, 11, 'Y');
  } },

  // 8단계: 세계 랜드마크 (3,000~10,000개)
  { id: 'pyramid', name: '기자 피라미드', tier: 8, plate: 'T', build(v) {
    const hs = 36;
    for (let y = 0; y < hs; y++) {
      const h = hs - y, c = y % 6 === 5 ? 'Y' : 'T';
      for (let t = 0; t < 3 && h - t > 0; t++) v.walls(-h + t, y, -h + t, h - 1 - t, y, h - 1 - t, t ? 'T' : c);
    }
    v.box(-1, hs, -1, 0, hs, 0, 'Y');
    v.box(-2, 0, hs, 1, 2, hs, 'D');
    for (const [cx, cz, hh] of [[44, 18, 12], [44, -6, 9], [44, -24, 7]]) for (let y = 0; y < hh; y++) { const h = hh - y; v.walls(cx - h, y, cz - h, cx + h - 1, y, cz + h - 1, 'T'); }
    // 스핑크스
    v.box(-12, 0, 44, -4, 3, 52, 'T'); v.box(-12, 0, 41, -10, 1, 43, 'T'); v.box(-6, 0, 41, -4, 1, 43, 'T');
    v.box(-11, 4, 46, -5, 8, 51, 'T'); v.box(-10, 9, 47, -6, 9, 50, 'O'); v.box(-12, 4, 46, -12, 9, 51, 'Y');
    v.set(-9, 7, 52, 'K'); v.set(-7, 7, 52, 'K');
    v.box(-30, 0, 20, -29, 0, 60, 'S'); v.box(-28, 0, 20, -27, 0, 60, 'G');
  } },
  { id: 'tajmahal', name: '타지마할', tier: 8, plate: 'G', build(v) {
    v.box(-26, 0, -26, 25, 0, 25, 'W'); v.walls(-26, 1, -26, 25, 3, 25, 'W'); v.box(-25, 3, -25, 24, 3, 24, 'W');
    v.paint((x, y, z, c) => (y >= 1 && y <= 2 && (x + z) % 4 === 0) ? 'T' : c);
    const B = 13;
    v.walls(-B, 4, -B, B - 1, 25, B - 1, 'W');
    for (const k of [[-B, -B], [B - 3, -B], [-B, B - 3], [B - 3, B - 3]]) v.box(k[0], 4, k[1], k[0] + 2, 25, k[1] + 2, null);
    v.walls(-B, 4, -B + 3, -B, 25, B - 4, 'W'); v.walls(B - 1, 4, -B + 3, B - 1, 25, B - 4, 'W');
    for (let i = 0; i < 4; i++) {
      for (let y = 4; y <= 18; y++) { const half = y < 15 ? 3 : 3 - (y - 14); for (let t = -half; t < half; t++) { const p = [[t, -B], [t, B - 1], [-B, t], [B - 1, t]][i]; v.set(p[0], y, p[1], 'DB'); } }
      for (let y = 6; y <= 20; y += 7) for (const off of [-9, 7]) for (let t = off; t < off + 2; t++) for (let yy = y; yy < y + 4; yy++) { const p = [[t, -B], [t, B - 1], [-B, t], [B - 1, t]][i]; v.set(p[0], yy, p[1], 'DB'); }
    }
    v.box(-B, 26, -B, B - 1, 26, B - 1, 'W'); v.walls(-B, 27, -B, B - 1, 27, B - 1, 'W');
    v.paint((x, y, z, c) => (y === 27 && c === 'W' && (x + z) % 2 === 0) ? null : c);
    v.disc(0, 0, 6.5, 27, 30, 'W', 1.3);
    v.ball(0, 37, 0, 10.5, 'W', 1.4, 31);
    v.box(-1, 45, -1, 0, 48, 0, 'Y'); v.box(0, 49, 0, 0, 50, 0, 'Y');
    for (const [cx, cz] of [[-9, -9], [9, -9], [-9, 9], [9, 9]]) { v.disc(cx, cz, 2.6, 27, 30, 'W', 1.2); v.ball(cx, 32, cz, 3.4, 'W', 1.2, 31); v.box(Math.floor(cx), 34, Math.floor(cz), Math.floor(cx), 35, Math.floor(cz), 'Y'); }
    for (const [cx, cz] of [[-23, -23], [23, -23], [-23, 23], [23, 23]]) {
      v.disc(cx, cz, 2.1, 4, 40, 'W', 1.2);
      for (const y of [14, 26, 38]) v.disc(cx, cz, 3.0, y, y, 'T', 1.3);
      v.disc(cx, cz, 2.4, 41, 42, 'W'); v.ball(cx, 43, cz, 2.5, 'W', 0, 43); v.set(Math.floor(cx), 46, Math.floor(cz), 'Y');
    }
    v.box(-2, 0, 26, 1, 0, 60, 'S'); v.box(-4, 0, 26, -3, 0, 60, 'L'); v.box(2, 0, 26, 3, 0, 60, 'L');
    for (let z = 28; z <= 58; z += 5) for (const x of [-7, 6]) { v.box(x, 0, z, x, 1, z, 'N'); v.ball(x + .5, 3, z + .5, 1.8, 'DG'); }
  } },
  { id: 'lotte', name: '롯데월드타워', tier: 8, plate: 'L', build(v) {
    const TOP = 190;
    for (let y = 0; y <= TOP; y++) {
      const t = y / TOP, h = 15.5 - 10.5 * Math.pow(t, 1.35), rc = 2.4 + 2 * (1 - t);
      for (let x = -17; x <= 16; x++) for (let z = -17; z <= 16; z++) {
        const inside = (px, pz) => { const ax = Math.abs(px), az = Math.abs(pz); if (ax > h || az > h) return false; const dx = ax - (h - rc), dz = az - (h - rc); return !(dx > 0 && dz > 0 && Math.hypot(dx, dz) > rc); };
        const px = x + .5, pz = z + .5;
        if (!inside(px, pz)) continue;
        if (inside(px + 1, pz) && inside(px - 1, pz) && inside(px, pz + 1) && inside(px, pz - 1) && y % 12 !== 0) continue;
        const seam = (Math.abs(px) < .6 || Math.abs(pz) < .6);
        v.set(x, y, z, y % 12 === 0 ? 'L' : seam ? 'W' : 'S');
      }
    }
    for (let y = TOP + 1; y <= TOP + 26; y++) {
      const h = Math.max(1, 5 - (y - TOP) * .17);
      for (const s of [-1, 1]) { const e = Math.round(s * h) - (s > 0 ? 1 : 0); v.box(e, y, -Math.round(h), e, y, Math.round(h) - 1, (y % 3) ? 'L' : 'W'); v.box(-Math.round(h), y, e, Math.round(h) - 1, y, e, (y % 3) ? 'L' : 'W'); }
    }
    v.walls(-24, 0, -24, 23, 5, 23, 'W'); v.box(-24, 6, -24, 23, 6, 23, 'L'); v.box(-16, 6, -16, 15, 6, 15, null);
    v.paint((x, y, z, c) => (y >= 2 && y <= 4 && c === 'W' && (x + z) % 3 === 0) ? 'S' : c);
  } },
  { id: 'burj', name: '부르즈 할리파', tier: 8, plate: 'T', build(v) {
    const TOP = 245, wings = [Math.PI / 2, Math.PI / 2 + 2.094, Math.PI / 2 + 4.189];
    for (let y = 0; y <= TOP; y++) {
      const tier = Math.floor(y / 14);
      const L = wings.map((_, i) => Math.max(0, 24 - 2.2 * Math.floor((tier + 3 - i) / 3)));
      const hw = 3.6 - 1.4 * (y / TOP), rc = 5.5 - 2.6 * (y / TOP);
      const inside = (px, pz) => {
        if (Math.hypot(px, pz) <= rc) return true;
        for (let i = 0; i < 3; i++) {
          const ux = Math.cos(wings[i]), uz = Math.sin(wings[i]), t = px * ux + pz * uz, n = Math.abs(-px * uz + pz * ux);
          if (t >= 0 && t <= L[i] && n <= hw) return true;
          if (Math.hypot(px - ux * L[i], pz - uz * L[i]) <= hw) return true;
        }
        return false;
      };
      const R = 27;
      for (let x = -R; x <= R; x++) for (let z = -R; z <= R; z++) {
        const px = x + .5, pz = z + .5;
        if (!inside(px, pz)) continue;
        const slab = y % 20 === 0;
        if (!slab && inside(px + 1, pz) && inside(px - 1, pz) && inside(px, pz + 1) && inside(px, pz - 1)) continue;
        v.set(x, y, z, slab ? 'L' : (y % 4 === 0 ? 'L' : 'S'));
      }
    }
    for (let y = TOP + 1; y <= TOP + 46; y++) { const r = Math.max(.7, 2.6 - (y - TOP) * .045); v.disc(0, 0, r, y, y, y % 5 ? 'L' : 'W', r > 1.6 ? 1.2 : 0); }
    v.box(-1, TOP + 47, -1, 0, TOP + 52, 0, 'L');
    v.walls(-34, 0, -34, 33, 2, 33, 'W'); v.box(-34, 3, -34, 33, 3, 33, 'S'); v.box(-30, 3, -30, 29, 3, 29, null);
    v.disc(22, 22, 8, 0, 0, 'S'); v.disc(-22, 22, 8, 0, 0, 'S');
  } },
];

// 큰 작품(1만 개)도 있어서, 블록 목록은 처음 쓸 때 만든다. 개수만 필요한 첫 화면은 n·ns로 미리 셈해 둔다.
function realize(m, d) {
  const v = new Vox(); d.build(v);
  const { bricks, W, D, top } = brickify(v, d.technic);
  const K = stepSize(bricks.length);
  const A = makeSteps(bricks, W, D, K), B = makeSteps(bricks, W, D, Math.min(K > 8 ? 24 : 16, K * 2 + 2));
  Object.assign(m, { _r: { bricks, steps: A.steps, stepOf: A.stepOf, stepsM: B.steps, stepOfM: B.stepOf, W, D, top } });
}
export const MODELS = DEFS.map(d => {
  const m = { id: d.id, name: d.name, tier: d.tier, plate: d.plate || 'G', technic: !!d.technic, _r: null };
  for (const k of ['bricks', 'steps', 'stepOf', 'stepsM', 'stepOfM', 'W', 'D', 'top'])
    Object.defineProperty(m, k, { get() { if (!m._r) realize(m, d); return m._r[k]; } });
  Object.defineProperty(m, 'ready', { get() { return !!m._r; } });
  return m;
});
export const MODELS_VER = 3;

export const TIERS = { 1: '첫 블록', 2: '꼬마 건축가', 3: '블록 장인', 4: '마스터 빌더', 5: '테크닉 공학자', 6: '전설의 대작', 7: '테크닉 마스터', 8: '세계 랜드마크' };

export function partKey(b) { return (b.k || (b.t ? 'T' : '')) + Math.min(b.w, b.d) + 'x' + Math.max(b.w, b.d) + '_' + b.c; }
export function parsePart(key) {
  const [sz, c] = key.split('_'); const mm = sz.match(/^([A-Za-z]*)(\d+)x(\d+)$/);
  const pre = mm[1], a = +mm[2], b = +mm[3];
  const k = pre && pre !== 'T' ? pre : null, t = !!pre;
  return { t, k, a, b, c, label: k ? KINDS[k].label(a, b) : t ? `빔 ${b}칸` : `${a}×${b}` };
}
