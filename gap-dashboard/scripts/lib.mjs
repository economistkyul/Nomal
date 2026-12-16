// 기간 계산과 응답 해석 (네트워크 없이 시험 가능)
export function periodBack(cycle, now, n) {
  // now: Date. 가장 최근 기간부터 n개 전까지의 시작·끝 기간 문자열
  const y = now.getUTCFullYear(), m = now.getUTCMonth() + 1;
  if (cycle === 'M') {
    const end = y * 12 + (m - 1);
    const start = end - (n - 1) - 2; // 공표 지연 여유 2개월
    const f = (k) => `${Math.floor(k / 12)}${String((k % 12) + 1).padStart(2, '0')}`;
    return { start: f(start), end: f(end) };
  }
  if (cycle === 'Q') {
    const end = y * 4 + Math.floor((m - 1) / 3);
    const start = end - (n - 1) - 1;
    const f = (k) => `${Math.floor(k / 4)}Q${(k % 4) + 1}`;
    return { start: f(start), end: f(end) };
  }
  throw new Error('cycle ' + cycle);
}

export function parseEcos(json) {
  if (json && json.RESULT) {
    const c = json.RESULT.CODE || '';
    if (c === 'INFO-200') return []; // 해당 자료 없음
    throw new Error(`ECOS ${c}`);
  }
  const rows = json?.StatisticSearch?.row;
  if (!Array.isArray(rows)) throw new Error('ECOS 응답 형식 이상');
  return rows
    .map((r) => ({ t: String(r.TIME), v: Number(r.DATA_VALUE) }))
    .filter((r) => Number.isFinite(r.v))
    .sort((a, b) => (a.t < b.t ? -1 : 1));
}

export function yoy(series) {
  // 월별 지수 → 전년동월비(%)
  const map = new Map(series.map((r) => [r.t, r.v]));
  const out = [];
  for (const r of series) {
    const py = String(Number(r.t.slice(0, 4)) - 1) + r.t.slice(4);
    if (map.has(py)) out.push({ t: r.t, v: Math.round((r.v / map.get(py) - 1) * 1000) / 10 });
  }
  return out;
}

export function mask(s) {
  // 로그에 주소를 찍을 때 인증키 자리를 가린다
  return String(s).replace(/(apiKey=)[^&]+/gi, '$1***').replace(/(\/api\/\w+\/)[^/]+/, '$1***');
}
