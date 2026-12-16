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
      // 분위별 비교: 최근 4분기 평균 vs 그 1년 전 4분기 평균 (한 분기 표본 변동 완화)
      const i1 = ts.indexOf(t1);
      const last4 = ts.slice(Math.max(0, i1 - 3), i1 + 1);
      const prev4 = last4.map((t) => String(Number(t.slice(0, 4)) - 1) + t.slice(4));
      const avg = (c1, c2, list) => { const v = list.map((t) => get(c1, c2, t)); return v.length === 4 && v.every((x) => x != null) ? v.reduce((a, b) => a + b, 0) / 4 : null; };
      const ch4 = (c1, c2) => { const a = avg(c1, c2, prev4), b = avg(c1, c2, last4); return a && b ? (b / a - 1) * 100 : null; };
      const use4 = last4.length === 4 && Q.every((q) => ch4(q, '소득') != null);
      const main = use4 ? ch4 : ch;
      const rowsFor = (c2) => Q.map((q) => [q, main(q, c2), ch(q, c2)]).filter((x) => x[1] != null);
      const qs = (t) => `${t.slice(2, 4)}.${Number(t.slice(4))}Q`;
      const scale = (c2s) => Math.max(5, Math.ceil(Math.max(...c2s.flatMap((c) => rowsFor(c).map((x) => Math.abs(x[1])))) / 5) * 5);
      const bar = (q, v, M, vq) => {
        const w = (Math.abs(v) / M) * 100;
        return `<span class="lb">${q === '1분위' ? '1분위 (하위)' : q === '5분위' ? '5분위 (상위)' : q}${use4 && vq != null ? `<span class="qv">최신 분기 ${sgn(vq)}%</span>` : ''}</span>`
          + (v < 0 ? `<div class="ng"><span class="val">${sgn(v)}%</span><div class="bar fb" style="width:${w.toFixed(1)}%" title="${q} ${sgn(v)}%"></div></div><div class="ps"></div>`
                   : `<div class="ng"></div><div class="ps"><div class="bar fb" style="width:${w.toFixed(1)}%" title="${q} ${sgn(v)}%"></div><span class="val">${sgn(v)}%</span></div>`);
      };
      const M1 = scale(['소득', '처분가능소득']), M2 = scale(['이자비용']);
      const panel = (title, c2, M) => `<div class="qp"><h3>${title}</h3><p class="cap">축 ±${M}%</p><div class="dvs">${rowsFor(c2).map(([q, v, vq]) => bar(q, v, M, vq)).join('\n')}</div></div>`;
      blocks['kosis-quint'] = `<p class="sub">${use4 ? `최근 4분기(${qs(last4[0])}~${qs(last4[3])}) 평균을 그 1년 전 4분기 평균과 비교한 증감률(%), 가구당 월평균. 작은 글씨는 ${qn} 한 분기의 전년동기비` : `${qn}, 가구당 월평균 금액의 전년동기 대비 증감률(%)`}</p>
<div class="three">${panel('소득', '소득', M1)}${panel('처분가능소득', '처분가능소득', M1)}${panel('이자비용', '이자비용', M2)}</div>`;
    }
  }

  // 누적 물가와 근로·사업·재산소득: 최근 3년(같은 분기), 공적이전은 옅게 덧댐
  if (E.cpi && H && H.length) {
    const ts = [...new Set(H.map((r) => r.t))].sort();
    const t1 = ts.at(-1);
    const shift = (t, k) => { const n = Number(t.slice(0, 4)) * 4 + Number(t.slice(4)) - 1 + k; return `${Math.floor(n / 4)}${String((n % 4) + 1).padStart(2, '0')}`; };
    const last4 = [-3, -2, -1, 0].map((k) => shift(t1, k));
    const base4 = last4.map((t) => shift(t, -12));
    const t0 = base4[0];
    const qAvg = (t) => {
      const y = t.slice(0, 4), qq = Number(t.slice(4));
      const ms = [1, 2, 3].map((k) => `${y}${String((qq - 1) * 3 + k).padStart(2, '0')}`);
      const vs = ms.map((m) => E.cpi.data.find((d2) => d2.t === m)?.v).filter((v) => v != null);
      return vs.length === 3 ? vs.reduce((x, y2) => x + y2, 0) / 3 : null;
    };
    const mean = (arr) => (arr.every((v) => v != null) ? arr.reduce((x, y2) => x + y2, 0) / arr.length : null);
    const p0 = mean(base4.map(qAvg)), p1 = mean(last4.map(qAvg));
    const get = (c1, c2, t) => H.find((r) => r.c1 === c1 && r.c2 === c2 && r.t === t)?.v;
    const P = p0 && p1 ? (p1 / p0 - 1) * 100 : null;
    const calc = (c1) => {
      const g4 = (k, list) => mean(list.map((t) => get(c1, k, t)));
      if (['근로소득', '사업소득', '재산소득', '공적이전소득'].some((k) => g4(k, base4) == null || g4(k, last4) == null)) return null;
      const mk = (list) => g4('근로소득', list) + g4('사업소득', list) + g4('재산소득', list);
      const M0 = mk(base4), M1 = mk(last4);
      const m = (M1 / M0 - 1) * 100;
      const pubW = g4('공적이전소득', last4) - g4('공적이전소득', base4);
      const pc = (k) => { const a = g4(k, base4), b2 = g4(k, last4); return a && b2 ? (b2 / a - 1) * 100 : null; };
      return { m, gap: m - P, shortW: M0 * P / 100 - (M1 - M0), pubW, pubPct: (pubW / M0) * 100,
        work: pc('근로소득'), biz: pc('사업소득'), sz0: g4('가구원수', base4), sz1: g4('가구원수', last4) };
    };
    const groups = [['하위 20%', '1분위'], ['2분위', '2분위'], ['3분위', '3분위'], ['4분위', '4분위'], ['상위 20%', '5분위']]
      .map(([n, c]) => [n, calc(c)]).filter((x) => x[1]);
    const low = groups.find((x) => x[0] === '하위 20%')?.[1];
    if (P != null && low) {
      const man = (w) => `${(Math.abs(w) / 10000).toFixed(1)}만원`;
      const qn = (t) => `${t.slice(0, 4)}년 ${Number(t.slice(4))}분기`;
      const qs = (t) => `${t.slice(2, 4)}.${Number(t.slice(4))}Q`;
      const per = (l) => `${qs(l[0])}~${qs(l[3])}`;
      const lo = Math.floor(Math.min(0, ...groups.map(([, g]) => g.m)) / 5) * 5 - 5;
      const hi = Math.ceil(Math.max(P, ...groups.map(([, g]) => g.m + Math.max(0, g.pubPct))) / 5) * 5 + 5;
      const X = (v) => ((v - lo) / (hi - lo)) * 100;
      const box = (from, to, cls, t) => `<div class="${cls}" style="left:${X(Math.min(from, to)).toFixed(1)}%;width:${Math.abs(X(to) - X(from)).toFixed(1)}%" title="${t}"></div>`;
      const rows = groups.map(([n, g]) => `<span class="cl">${n}</span><div class="gt">
${box(g.m, g.m + Math.max(0, g.pubPct), 'gp', `공적이전 증가 월 ${man(g.pubW)}`)}
${g.gap < 0 ? box(g.m, P, 'gg', `물가보다 ${sgn(g.gap)}%p`) : ''}
${box(0, g.m, 'gm', `근로·사업·재산 ${sgn(g.m)}%`)}
<div class="g0" style="left:${X(0).toFixed(1)}%"></div><div class="cm" style="left:${X(P).toFixed(1)}%"></div></div>
<span class="gv${g.gap < 0 ? ' n' : ''}">${sgn(g.gap)}%p</span>
<span></span><span class="sd">근로·사업·재산 ${sgn(g.m)}% · ${g.gap < 0 ? `물가만큼 늘었을 때보다 월 ${man(g.shortW)} 적음` : `물가보다 월 ${man(g.shortW)} 더 늘어남`} · 공적이전 월 ${g.pubW >= 0 ? '+' : '−'}${man(g.pubW)}</span><span></span>`).join('\n');
      blocks['cum'] = `<div class="cumk">
<div class="ck x"><span>소비자물가 누적 (3년)</span><b>${sgn(P)}%</b><em>${per(base4)} 평균 → ${per(last4)} 평균</em></div>
<div class="ck"><span>하위 20% 근로·사업·재산소득</span><b>${sgn(low.m)}%</b><em>물가와 차이 ${sgn(low.gap)}%p</em></div>
<div class="ck g"><span>물가만큼 늘었을 때와 차이 (하위 20%)</span><b>${low.shortW > 0 ? '−' : '+'}${man(low.shortW)}</b><em>가구당 한 달</em></div>
<div class="ck f"><span>같은 기간 공적이전소득 증가 (하위 20%)</span><b>${low.pubW >= 0 ? '+' : '−'}${man(low.pubW)}</b><em>가구당 한 달</em></div>
</div>
<div class="sleg"><span><i style="background:var(--b)"></i>근로·사업·재산소득 누적 변화</span><span><i class="gg"></i>물가 누적 상승과의 차이</span><span><i class="gp"></i>공적이전소득 증가분</span><span><i class="dl"></i>물가 누적 ${sgn(P)}%</span></div>
<div class="gbars">
${rows}
</div>
${(() => {
  // 근로·사업·재산소득 증가율이 가장 높은 분위의 특징을 원자료로 한 줄 설명
  const top = groups.reduce((a, b2) => (b2[1].m > a[1].m ? b2 : a));
  const [tn, tg] = top;
  const minPub = groups.reduce((a, b2) => (b2[1].pubW < a[1].pubW ? b2 : a))[0] === tn;
  const dz = groups.map(([, g]) => (g.sz1 != null && g.sz0 != null ? g.sz1 - g.sz0 : 0));
  const maxDrop = tg.sz1 != null && tg.sz0 != null && Math.min(...dz) === tg.sz1 - tg.sz0;
  return `<p class="note"><b>${tn}</b>: 근로소득 ${sgn(tg.work)}%, 사업소득 ${sgn(tg.biz)}%로 근로·사업·재산소득이 분위 중 가장 많이 늘었고${minPub ? `, 공적이전소득 증가액(월 ${man(tg.pubW)})은 가장 작았음` : ''}${tg.sz0 != null ? `. 가구원 수는 ${tg.sz0.toFixed(2)}명 → ${tg.sz1.toFixed(2)}명${maxDrop ? '으로 감소 폭이 가장 큼' : ''}` : ''}. 취업 인원 등 원인은 이 통계표로 확인되지 않으며, 분위는 시점마다 다시 나눈 가구 집단이라 표본·구성 변화의 영향이 있을 수 있음</p>`;
})()}
<p class="sum">최근 4분기(${per(last4)}) 평균을 3년 전 4분기(${per(base4)}) 평균과 비교하면, 하위 20% 가구의 근로·사업·재산소득은 ${sgn(low.m)}%로 물가 누적 상승률(${sgn(P)}%)${low.gap < 0 ? `보다 ${Math.abs(low.gap).toFixed(1)}%p 낮았고, 물가만큼 늘었을 때보다 가구당 월 ${man(low.shortW)} 적습니다` : `보다 ${low.gap.toFixed(1)}%p 높았습니다`}. 같은 기간 공적이전소득은 월 ${man(low.pubW)} ${low.pubW >= 0 ? '늘었습니다' : '줄었습니다'}.</p>
<p class="note">최근 4분기 평균과 3년 전 4분기 평균 비교(한 분기 표본 변동과 계절 영향 완화, 가구당 월평균, 명목). 물가도 같은 12개월씩 평균. 막대 비율은 기준 시점 근로·사업·재산소득 대비. 빗금은 공적이전소득 증가분을 같은 기준으로 환산한 것. 공적이전소득에는 공적연금·기초연금·각종 수당이 함께 들어 있으며, 이 통계표에는 세부 항목이 따로 공표되지 않음. 분위는 시점마다 새로 나눈 가구 집단</p>`;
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
