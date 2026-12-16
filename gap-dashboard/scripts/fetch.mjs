// 한국은행 ECOS·KOSIS 원자료를 받아 data/latest.json에 저장한다.
// 인증키는 환경변수로만 받고, 로그·파일 어디에도 남기지 않는다.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ECOS_SERIES, KOSIS_TABLES } from './sources.mjs';
import { periodBack, parseEcos, mask } from './lib.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(dir, '..', 'data', 'latest.json');
const prev = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, 'utf8')) : { ecos: {}, kosis: {} };

const ECOS_KEY = (process.env.ECOS_KEY || '').trim();
const KOSIS_KEY = (process.env.KOSIS_KEY || '').trim();
const ecosKey = ECOS_KEY || 'sample'; // 키가 없으면 한국은행 공개 예시 키(한 번에 10건)
const now = new Date();
const log = [];

async function getJson(url) {
  const res = await fetch(url, { headers: { 'user-agent': 'nomal-gap-dashboard' } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function ecos() {
  const result = {};
  for (const [id, s] of Object.entries(ECOS_SERIES)) {
    const n = ecosKey === 'sample' ? Math.min(s.n, 10) : s.n;
    const { start, end } = periodBack(s.cycle, now, n);
    const rows = ecosKey === 'sample' ? 10 : 100;
    const url = `https://ecos.bok.or.kr/api/StatisticSearch/${encodeURIComponent(ecosKey)}/json/kr/1/${rows}/${s.stat}/${s.cycle}/${start}/${end}/${s.item}${s.item2 ? '/' + s.item2 : ''}`;
    try {
      let data = parseEcos(await getJson(url));
      data = data.slice(-n);
      if (!data.length) throw new Error('자료 없음');
      result[id] = { name: s.name, unit: s.unit, cycle: s.cycle, data };
      log.push(`ECOS ${id}: ${data.length}건, 최근 ${data.at(-1).t}`);
    } catch (e) {
      log.push(`ECOS ${id}: 실패(${e.message}) ${mask(url)} — 이전 값 유지`);
      if (prev.ecos?.[id]) result[id] = prev.ecos[id];
    }
  }
  return result;
}

async function kosis() {
  if (!KOSIS_KEY) { log.push('KOSIS: 인증키 없음 — 건너뜀'); return prev.kosis || {}; }
  const result = {};
  for (const [id, t] of Object.entries(KOSIS_TABLES)) {
    try {
      const sUrl = `https://kosis.kr/openapi/statisticsSearch.do?method=getList&apiKey=${encodeURIComponent(KOSIS_KEY)}&searchNm=${encodeURIComponent(t.search)}&orgId=101&format=json&jsonVD=Y&resultCount=5`;
      const found = await getJson(sUrl);
      if (!Array.isArray(found) || !found.length) throw new Error('통계표 검색 결과 없음');
      const tbl = found.find((r) => (r.TBL_NM || '').replace(/\s/g, '') === t.search.replace(/\s/g, '')) || found[0];
      let rows = null, lastErr = '';
      for (let depth = 2; depth <= 4 && !Array.isArray(rows); depth++) {
        const objs = Array.from({ length: depth }, (_, i) => `&objL${i + 1}=ALL`).join('');
        const dUrl = `https://kosis.kr/openapi/Param/statisticsParameterData.do?method=getList&apiKey=${encodeURIComponent(KOSIS_KEY)}&orgId=${tbl.ORG_ID}&tblId=${tbl.TBL_ID}&itmId=ALL${objs}&prdSe=${t.prdSe}&newEstPrdCnt=${t.n}&format=json&jsonVD=Y`;
        const got = await getJson(dUrl);
        if (Array.isArray(got)) {
          rows = got;
          // 누적 비교의 기준 시점(예: 2020년 각 분기)을 따로 받아 붙인다
          if (t.baseYear) {
            // 최신 연도 Y 기준 Y-4년~Y-3년 전 분기를 받는다(3년 전 4분기 평균 비교용)
            const Y = Math.max(...got.map((r) => Number(String(r.PRD_DE).slice(0, 4))).filter(Number.isFinite));
            const bUrl = dUrl.replace(`&newEstPrdCnt=${t.n}`, `&startPrdDe=${Y - 4}01&endPrdDe=${Y - 3}04`);
            const base = await getJson(bUrl);
            if (Array.isArray(base)) rows = rows.concat(base);
            else log.push(`KOSIS ${id}: 기준 연도 받기 실패(${base?.errMsg || '응답 형식 이상'})`);
          }
        } else lastErr = got?.errMsg || '응답 형식 이상';
      }
      if (!Array.isArray(rows)) throw new Error(lastErr);
      const clean = (x) => String(x || '').replace(/[\s\u3000_]/g, '');
      result[id] = {
        table: tbl.TBL_NM, tblId: tbl.TBL_ID,
        rows: rows.map((r) => ({ c1: clean(r.C1_NM), c2: clean(r.C2_NM), c3: clean(r.C3_NM), item: clean(r.ITM_NM), unit: r.UNIT_NM, t: r.PRD_DE, v: Number(r.DT) }))
          .filter((r) => Number.isFinite(r.v) && t.keepItem.test(r.item) && (t.keepC2.test(r.c2) || id !== 'household'))
          .slice(0, 3000),
      };
      log.push(`KOSIS ${id}: ${tbl.TBL_NM}(${tbl.TBL_ID}) ${result[id].rows.length}건`);
      log.push(`  항목 목록: ${[...new Set(rows.map((r) => clean(r.C2_NM)))].join(',')}`);
      log.push(`  구조 예: ${[...new Set(rows.slice(0, 400).map((r) => [r.C1_NM, r.C2_NM, r.ITM_NM].map(clean).join('/')))].slice(0, 6).join(', ')}`);
    } catch (e) {
      log.push(`KOSIS ${id}: 실패(${e.message}) — 이전 값 유지`);
      if (prev.kosis?.[id]) result[id] = prev.kosis[id];
    }
  }
  return result;
}

const data = {
  fetchedAt: now.toISOString(),
  ecosKeyType: ECOS_KEY ? 'own' : 'sample',
  kosisKey: Boolean(KOSIS_KEY),
  ecos: await ecos(),
  kosis: await kosis(),
  log,
};
fs.writeFileSync(out, JSON.stringify(data, null, 1) + '\n');
console.log(log.join('\n'));
if (!Object.keys(data.ecos).length) process.exit(1);
