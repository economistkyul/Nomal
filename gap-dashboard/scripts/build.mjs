// data/latest.json을 읽어 index.html의 자동 갱신 구역(<!--AUTO:이름--> ... <!--/AUTO:이름-->)을 다시 그린다.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { yoy } from './lib.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(dir, '..');

const f1 = (x) => (Math.round(x * 10) / 10).toFixed(1);
const sgn = (x) => (x > 0 ? '+' : x < 0 ? '−' : '') + f1(Math.abs(x));
const sgn2 = (x) => (x > 0 ? '+' : x < 0 ? '−' : '') + (Math.round(Math.abs(x) * 100) / 100).toFixed(2);
const lab = (t) => {
  if (/^\d{4}Q\d$/.test(t)) return `${t.slice(2, 4)}.${t.slice(5)}Q`;
  if (/^\d{6}$/.test(t)) return `${t.slice(2, 4)}.${Number(t.slice(4))}`;
  return t;
};
const ym = (t) => (/^\d{6}$/.test(t) ? `${t.slice(0, 4)}.${Number(t.slice(4))}` : /^\d{4}Q\d$/.test(t) ? `${t.slice(0, 4)}년 ${t.slice(5)}분기` : t);

export function lineChart({ series, w = 600, h = 320, lo, hi, ticks, fmt = (v) => v, aria, fillBetween = false }) {
  // 휴대폰에서도 읽히도록 글자·선을 크게, 마지막 값은 선 끝에 큰 숫자로
  const l = 52, r = 150, t = 24, b = 40;
  const labels = [...new Set(series.flatMap((se) => se.data.map((d) => d.t)))].sort();
  const N = labels.length;
  const X = (i) => l + (N > 1 ? (i * (w - l - r)) / (N - 1) : 0);
  const Y = (v) => t + ((hi - v) * (h - t - b)) / (hi - lo);
  const s = [`<svg class="lc" viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${aria}">`];
  for (const v of ticks) s.push(`<line class="ax" x1="${l}" x2="${w - r + 10}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}"/><text x="${l - 8}" y="${(Y(v) + 6).toFixed(1)}" text-anchor="end">${fmt(v)}</text>`);
  const every = Math.max(1, Math.ceil((N - 1) / 3));
  labels.forEach((tt, i) => {
    if ((i % every === 0 && N - 1 - i >= every / 2) || i === N - 1) s.push(`<text x="${X(i).toFixed(1)}" y="${h - 10}" text-anchor="middle">${lab(tt)}</text>`);
  });
  if (fillBetween && series.length >= 2) {
    const A = series[0].data, B = series[1].data;
    const pa = A.map((d) => `${X(labels.indexOf(d.t)).toFixed(1)},${Y(d.v).toFixed(1)}`);
    const pb = B.slice().reverse().map((d) => `${X(labels.indexOf(d.t)).toFixed(1)},${Y(d.v).toFixed(1)}`);
    s.push(`<polygon points="${pa.concat(pb).join(' ')}" fill="var(--a)" opacity=".13"/>`);
  }
  const ends = [];
  for (const se of series) {
    const idx = (tt) => labels.indexOf(tt);
    if (se.ref != null) s.push(`<line x1="${l}" x2="${w - r + 10}" y1="${Y(se.ref).toFixed(1)}" y2="${Y(se.ref).toFixed(1)}" stroke="var(--fg)" stroke-width="1.5" stroke-dasharray="6 5" opacity=".5"/><text x="${l + 4}" y="${(Y(se.ref) - 8).toFixed(1)}">${se.refLabel || se.ref}</text>`);
    const pts = [];
    se.data.forEach((d, k) => {
      const i = idx(d.t);
      if (se.step && k > 0) pts.push(`${X(i).toFixed(1)},${Y(se.data[k - 1].v).toFixed(1)}`);
      pts.push(`${X(i).toFixed(1)},${Y(d.v).toFixed(1)}`);
    });
    s.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${se.color}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`);
    se.data.forEach((d, k) => {
      const i = idx(d.t), last = k === se.data.length - 1;
      s.push(`<circle cx="${X(i).toFixed(1)}" cy="${Y(d.v).toFixed(1)}" r="${last ? 8 : 9}" fill="${last ? se.color : 'transparent'}"${last ? ' stroke="var(--card)" stroke-width="3"' : ''}><title>${ym(d.t)} ${se.label} ${se.tip ? se.tip(d.v) : d.v}</title></circle>`);
    });
    const last = se.data.at(-1);
    ends.push({ x: X(idx(last.t)) + 16, y: Y(last.v), v: se.tip ? se.tip(last.v) : String(last.v), name: se.label, color: se.color });
  }
  ends.sort((a, b2) => a.y - b2.y);
  for (let k = 1; k < ends.length; k++) if (ends[k].y - ends[k - 1].y < 48) ends[k].y = ends[k - 1].y + 48;
  for (const e of ends) {
    s.push(`<text class="ev" x="${e.x.toFixed(1)}" y="${(e.y + 4).toFixed(1)}">${e.v}</text>`);
    s.push(`<text class="en" x="${e.x.toFixed(1)}" y="${(e.y + 24).toFixed(1)}"><tspan fill="${e.color}">●</tspan> ${e.name}</text>`);
  }
  s.push('</svg>');
  return s.join('\n');
}

function cum(data) {
  // 전기비(%)를 이어 붙인 지수. 첫 기간 직전=100
  let x = 100; const out = [{ t: 'base', v: 100 }];
  for (const d of data) { x *= 1 + d.v / 100; out.push({ t: d.t, v: Math.round(x * 10) / 10 }); }
  return out;
}
function prevQ(t) { const y = +t.slice(0, 4), q = +t.slice(5); return q === 1 ? `${y - 1}Q4` : `${y}Q${q - 1}`; }
const rangeOf = (arrs, pad, stepv) => {
  const vs = arrs.flat().map((d) => d.v);
  const lo = Math.floor((Math.min(...vs) - pad) / stepv) * stepv;
  const hi = Math.ceil((Math.max(...vs) + pad) / stepv) * stepv;
  const ticks = []; for (let v = lo; v <= hi + 1e-9; v += stepv) ticks.push(Math.round(v * 100) / 100);
  return { lo, hi, ticks };
};

export function render(d) {
  const E = d.ecos || {};
  const blocks = {};
  const date = d.fetchedAt.slice(0, 10).replace(/-/g, '.');

  if (E.gdp && E.cons) {
    const n = Math.min(E.gdp.data.length, E.cons.data.length);
    const g = E.gdp.data.slice(-n), c = E.cons.data.slice(-n);
    const base = prevQ(g[0].t);
    const gi = cum(g).map((x, i) => (i ? x : { t: base, v: 100 }));
    const ci = cum(c).map((x, i) => (i ? x : { t: base, v: 100 }));
    const R = rangeOf([gi, ci], 0.3, 1);
    const k4 = (arr) => (arr.slice(-4).reduce((p, x) => p * (1 + x.v / 100), 1) - 1) * 100;
    blocks['ecos-gdp'] = `<h3>실질GDP와 민간소비, 누적 흐름 (${ym(base)}=100)</h3>
<p class="cap">계절조정 전기 대비 증가율을 이어 붙인 지수</p>
${lineChart({ series: [{ data: gi, color: 'var(--a)', label: '실질GDP' }, { data: ci, color: 'var(--b)', label: '민간소비' }], ...R, fillBetween: true, aria: '실질GDP와 민간소비 누적 지수' })}
<div class="big"><div><b>${sgn(k4(g))}%</b>실질GDP, 최근 4개 분기 누적</div><div><b>${sgn(k4(c))}%</b>민간소비, 같은 기간</div></div>
<p class="note">${ym(g.at(-1).t)} 전기 대비: 실질GDP ${sgn(g.at(-1).v)}%, 민간소비 ${sgn(c.at(-1).v)}%</p>`;
  }
  if (E.base && E.mort) {
    const R = rangeOf([E.base.data, E.mort.data], 0.3, 1);
    const b0 = E.base.data[0], b1 = E.base.data.at(-1), m0 = E.mort.data[0], m1 = E.mort.data.at(-1);
    const pct = (v) => `${v}%`;
    blocks['ecos-rate'] = `<h3>기준금리와 신규 주택담보대출 금리</h3>
<p class="cap">월별, 예금은행 신규취급액 가중평균. 주담대는 공표 시차로 한두 달 늦습니다</p>
${lineChart({ series: [{ data: E.base.data, color: 'var(--a)', label: '기준금리', step: true, tip: pct }, { data: E.mort.data, color: 'var(--b)', label: '주담대', tip: pct }], ...R, fmt: (v) => v + '%', aria: '기준금리와 신규 주담대 금리' })}
<div class="big"><div><b>${sgn2(b1.v - b0.v)}%p</b>기준금리, ${ym(b0.t)}~${ym(b1.t)}</div><div><b>${sgn2(m1.v - m0.v)}%p</b>신규 주담대, ${ym(m0.t)}~${ym(m1.t)}</div></div>`;
    blocks['kpi-rate'] = `<div style="font-size:13px;color:var(--muted)">한국은행 기준금리</div>
<div style="font-size:36px;font-weight:800;line-height:1.15">${b1.v.toFixed(2)}%</div>
<div style="font-size:13px;color:var(--muted)">${ym(b1.t)} 기준 · ${ym(b0.t)}보다 ${sgn2(b1.v - b0.v)}%p</div>`;
  }
  if (E.ccsi) {
    const R = rangeOf([E.ccsi.data, [{ v: 100 }]], 2, 5);
    blocks['ccsi'] = `<h3>소비자심리지수 (CCSI)</h3>
<p class="cap">월별. 점선 100보다 크면 과거 평균보다 낙관적</p>
${lineChart({ series: [{ data: E.ccsi.data, color: 'var(--b)', label: '심리지수', ref: 100, refLabel: '100 = 과거 평균' }], ...R, aria: '소비자심리지수 월별' })}`;
  }
  if (E.cpi) {
    const y = yoy(E.cpi.data).slice(-12);
    if (y.length >= 6) {
      const R = rangeOf([y], 0.3, 0.5);
      blocks['cpi'] = `<h3>소비자물가 상승률 추이 (%)</h3>
<p class="cap">전년동월비, 소비자물가지수(2020=100)로 계산</p>
${lineChart({ series: [{ data: y, color: 'var(--b)', label: '물가', tip: (v) => v.toFixed(1) + '%' }], ...R, fmt: (v) => v.toFixed(1), aria: '소비자물가 상승률 월별' })}`;
    }
  }
  const H = d.kosis?.household?.rows;
  if (H && H.length) {
    const ts = [...new Set(H.map((r) => r.t))].sort();
    const t1 = ts.at(-1), t0 = String(Number(t1.slice(0, 4)) - 1) + t1.slice(4);
    const get = (c1, c2, t) => H.find((r) => r.c1 === c1 && r.c2 === c2 && r.t === t)?.v;
    const ch = (c1, c2) => { const a = get(c1, c2, t0), b = get(c1, c2, t1); return a && b ? (b / a - 1) * 100 : null; };
    const qn = `${t1.slice(0, 4)}년 ${Number(t1.slice(4))}분기`;
    if (ts.includes(t0)) {
      const hero = [
        ['처분가능소득', ch('전체평균', '처분가능소득'), '가구 평균'],
        ['하위 20% 소득', ch('1분위', '소득'), '1분위 가구'],
        ['이자비용', ch('전체평균', '이자비용'), '가구 평균'],
        ['흑자액', ch('전체평균', '흑자액'), '소득 − 지출, 가구 평균'],
      ].filter((x) => x[1] != null);
      blocks['hero-hh'] = hero.map(([n, v, sub]) => `<div class="hn"><span class="hl">${n}</span><b>${sgn(v)}%</b><span class="hs">${sub}</span></div>`).join('\n')
        + `\n<p class="hsrc">국가데이터처 KOSIS 「가계동향조사」 ${qn}, 전년동기비</p>`;
      const Q = ['1분위', '2분위', '3분위', '4분위', '5분위'];
      const rowsFor = (c2) => Q.map((q) => [q, ch(q, c2)]).filter((x) => x[1] != null);
      const scale = (c2s) => Math.max(5, Math.ceil(Math.max(...c2s.flatMap((c) => rowsFor(c).map((x) => Math.abs(x[1])))) / 5) * 5);
      const bar = (q, v, M) => {
        const w = (Math.abs(v) / M) * 100;
        return `<span class="lb">${q === '1분위' ? '1분위 (하위)' : q === '5분위' ? '5분위 (상위)' : q}</span>`
          + (v < 0 ? `<div class="ng"><span class="val">${sgn(v)}%</span><div class="bar fb" style="width:${w.toFixed(1)}%" title="${q} ${sgn(v)}%"></div></div><div class="ps"></div>`
                   : `<div class="ng"></div><div class="ps"><div class="bar fb" style="width:${w.toFixed(1)}%" title="${q} ${sgn(v)}%"></div><span class="val">${sgn(v)}%</span></div>`);
      };
      const M1 = scale(['소득', '처분가능소득']), M2 = scale(['이자비용']);
      const panel = (title, c2, M) => `<div class="qp"><h3>${title}</h3><p class="cap">축 ±${M}%</p><div class="dvs">${rowsFor(c2).map(([q, v]) => bar(q, v, M)).join('\n')}</div></div>`;
      blocks['kosis-quint'] = `<p class="sub">${qn}, 가구당 월평균 금액의 전년동기 대비 증감률(%)</p>
<div class="three">${panel('소득', '소득', M1)}${panel('처분가능소득', '처분가능소득', M1)}${panel('이자비용', '이자비용', M2)}</div>`;
    }
  }

  // 누적 물가와 가계 소득: 2019년 같은 분기(재난지원금 이전) → 최신 분기, 소득원별 기여도
  if (E.cpi && H && H.length) {
    const ts = [...new Set(H.map((r) => r.t))].sort();
    const t1 = ts.at(-1);
    const q = Number(t1.slice(4));
    const BASE_Y = 2019;
    const t0 = `${BASE_Y}${String(q).padStart(2, '0')}`;
    const qAvg = (y, qq) => {
      const ms = [1, 2, 3].map((k) => `${y}${String((qq - 1) * 3 + k).padStart(2, '0')}`);
      const vs = ms.map((m) => E.cpi.data.find((d2) => d2.t === m)?.v).filter((v) => v != null);
      return vs.length === 3 ? vs.reduce((x, y2) => x + y2, 0) / 3 : null;
    };
    const p0 = qAvg(BASE_Y, q), p1 = qAvg(Number(t1.slice(0, 4)), q);
    const get = (c1, c2, t) => H.find((r) => r.c1 === c1 && r.c2 === c2 && r.t === t)?.v;
    const decomp = (c1) => {
      const g = (k, t) => get(c1, k, t);
      const need = ['소득', '근로소득', '사업소득', '재산소득', '공적이전소득'];
      if (need.some((k) => g(k, t0) == null || g(k, t1) == null)) return null;
      const T0 = g('소득', t0), T1 = g('소득', t1);
      const mk = (t) => g('근로소득', t) + g('사업소득', t) + g('재산소득', t);
      const M0 = mk(t0), M1 = mk(t1);
      const pub = g('공적이전소득', t1) - g('공적이전소득', t0);
      const mkt = M1 - M0;
      const oth = (T1 - T0) - mkt - pub;
      return {
        total: (T1 / T0 - 1) * 100, market: (M1 / M0 - 1) * 100,
        cMkt: (mkt / T0) * 100, cPub: (pub / T0) * 100, cOth: (oth / T0) * 100,
        pubShare: T1 > T0 ? (pub / (T1 - T0)) * 100 : null,
      };
    };
    const groups = [['하위 20%', '1분위'], ['가구 평균', '전체평균'], ['상위 20%', '5분위']]
      .map(([n, c]) => [n, decomp(c)]).filter((x) => x[1]);
    if (p0 && p1 && groups.length) {
      const P = (p1 / p0 - 1) * 100;
      const real = (v) => ((1 + v / 100) / (1 + P / 100) - 1) * 100;
      const yrs = Number(t1.slice(0, 4)) - BASE_Y;
      const qn = (t) => `${t.slice(0, 4)}년 ${Number(t.slice(4))}분기`;
      const low = groups.find((x) => x[0] === '하위 20%')?.[1];
      const M = Math.ceil(Math.max(P, ...groups.flatMap(([, g]) => [g.total, g.market])) / 10) * 10 + 5;
      const pct = (v) => `${Math.max(0, (v / M) * 100).toFixed(1)}%`;
      const seg = (v, c, t) => (v > 0 ? `<div class="sg" style="width:${pct(v)};background:${c}" title="${t} ${sgn(v)}%p"></div>` : '');
      const cards = low ? `<div class="cumk">
<div class="ck x"><span>소비자물가 누적</span><b>${sgn(P)}%</b><em>${yrs}년간</em></div>
<div class="ck"><span>하위 20% 근로·사업·재산소득</span><b>${sgn(low.market)}%</b><em>물가 감안 ${sgn(real(low.market))}%</em></div>
<div class="ck p"><span>하위 20% 전체 소득 (공적이전 포함)</span><b>${sgn(low.total)}%</b><em>물가 감안 ${sgn(real(low.total))}%</em></div>
</div>` : '';
      const bars = `<div class="sleg"><span><i style="background:var(--b)"></i>근로·사업·재산소득</span><span><i style="background:var(--a)"></i>공적이전소득</span><span><i style="background:var(--prev)"></i>사적이전·비경상소득</span><span><i class="dl"></i>물가 누적 ${sgn(P)}%</span></div>
<div class="sbars">
${groups.map(([n, g]) => `<span class="cl">${n}</span><div class="ct">${seg(g.cMkt, 'var(--b)', '근로·사업·재산')}${seg(g.cPub, 'var(--a)', '공적이전')}${seg(g.cOth, 'var(--prev)', '사적이전·비경상')}<div class="cm" style="left:${pct(P)}"></div></div><span class="cv">${sgn(g.total)}%</span>
<span></span><span class="sd">근로·사업·재산 ${sgn(g.cMkt)}%p · 공적이전 ${sgn(g.cPub)}%p · 기타 ${sgn(g.cOth)}%p</span><span></span>`).join('\n')}
</div>`;
      const sum = low ? `<p class="sum">${qn(t0)} 이후 하위 20% 가구의 근로·사업·재산소득은 ${sgn(low.market)}%로 같은 기간 물가 누적 상승률(${sgn(P)}%)${low.market < P ? '보다 낮았고' : '보다 높았고'}, 전체 소득 증가분 중 ${low.pubShare != null ? Math.round(low.pubShare) : '-'}%는 공적이전소득 증가분입니다.</p>` : '';
      blocks['cum'] = `${cards}
${bars}
${sum}
<p class="note">${qn(t0)} → ${qn(t1)}, 같은 분기끼리 비교. 기준을 ${BASE_Y}년으로 둔 것은 2020년에 긴급재난지원금 등 일시 지원이 있었기 때문. 막대 길이는 전체 소득 증가율이고, 색은 소득원별 기여분(증가액 ÷ 기준 시점 전체 소득). 공적이전소득에는 공적연금·기초연금·각종 수당이 포함되며, 분위는 시점마다 새로 나눈 가구 집단. 물가 감안 = (1+소득 증가율) ÷ (1+물가 상승률) − 1</p>`;
    }
  }
  const kn = Object.keys(d.kosis || {}).length;
  blocks['stamp'] = `원자료 자동 갱신: ${date} (한국은행 ECOS${d.ecosKeyType === 'sample' ? ' 공개 예시 키, 최근 10건' : ''}${kn ? ', 국가데이터처 KOSIS' : ''})`;
  return blocks;
}

export function apply(html, blocks) {
  for (const [k, v] of Object.entries(blocks)) {
    const re = new RegExp(`(<!--AUTO:${k}-->)[\\s\\S]*?(<!--/AUTO:${k}-->)`);
    if (re.test(html)) html = html.replace(re, `$1\n${v}\n$2`);
  }
  return html;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const d = JSON.parse(fs.readFileSync(path.join(root, 'data', 'latest.json'), 'utf8'));
  const p = path.join(root, 'index.html');
  const html = apply(fs.readFileSync(p, 'utf8'), render(d));
  fs.writeFileSync(p, html);
  console.log('index.html 갱신');
}
