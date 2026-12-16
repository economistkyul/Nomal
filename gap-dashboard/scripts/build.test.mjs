import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { render, apply } from './build.mjs';
import { periodBack, parseEcos, yoy, mask } from './lib.mjs';

const d = JSON.parse(fs.readFileSync(new URL('../data/latest.json', import.meta.url)));

test('기간 계산', () => {
  assert.deepEqual(periodBack('M', new Date('2026-12-16'), 12), { start: '202511', end: '202612' });
  assert.deepEqual(periodBack('Q', new Date('2026-12-16'), 11), { start: '2024Q1', end: '2026Q4' });
});
test('ECOS 응답 해석', () => {
  assert.deepEqual(parseEcos({ StatisticSearch: { row: [{ TIME: '202602', DATA_VALUE: '2.5' }, { TIME: '202601', DATA_VALUE: '2.5' }] } }).map((r) => r.t), ['202601', '202602']);
  assert.deepEqual(parseEcos({ RESULT: { CODE: 'INFO-200' } }), []);
  assert.throws(() => parseEcos({ RESULT: { CODE: 'INFO-100' } }));
});
test('전년동월비', () => {
  assert.deepEqual(yoy([{ t: '202501', v: 100 }, { t: '202601', v: 102.5 }]), [{ t: '202601', v: 2.5 }]);
});
test('키 가리기', () => {
  assert.equal(mask('https://ecos.bok.or.kr/api/StatisticSearch/ABC123/json'), 'https://ecos.bok.or.kr/api/StatisticSearch/***/json');
  assert.equal(mask('x?apiKey=ABC&y=1'), 'x?apiKey=***&y=1');
});
test('그리기와 끼워 넣기', () => {
  const b = render(d);
  for (const k of ['ecos-gdp', 'ecos-rate', 'kpi-rate', 'ccsi', 'stamp']) assert.ok(b[k], k);
  assert.match(b['ecos-gdp'], /\+3\.4%/);
  assert.match(b['kpi-rate'], /3\.25%/);
  const html = apply('a<!--AUTO:stamp-->old<!--/AUTO:stamp-->b', b);
  assert.match(html, /원자료 자동 갱신/);
  assert.doesNotMatch(html, /old/);
});
