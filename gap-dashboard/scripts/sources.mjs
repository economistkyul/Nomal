// 원자료 목록. 인증키는 코드에 넣지 않고 환경변수(ECOS_KEY, KOSIS_KEY)로만 받는다.
export const ECOS_SERIES = {
  gdp:  { stat: '200Y102', cycle: 'Q', item: '10111',      name: '실질GDP 전기비(계절조정)', unit: '%', n: 11 },
  cons: { stat: '200Y102', cycle: 'Q', item: '10122',      name: '민간소비 전기비(계절조정)', unit: '%', n: 11 },
  base: { stat: '722Y001', cycle: 'M', item: '0101000',    name: '한국은행 기준금리', unit: '%', n: 12 },
  mort: { stat: '121Y006', cycle: 'M', item: 'BECBLA0302', name: '주택담보대출 금리(신규취급)', unit: '%', n: 12 },
  ccsi: { stat: '511Y002', cycle: 'M', item: 'FME', item2: '99988', name: '소비자심리지수', unit: '', n: 12 },
  cpi:  { stat: '901Y009', cycle: 'M', item: '0',          name: '소비자물가지수(2020=100)', unit: '', n: 25 },
};

// KOSIS는 통계표 이름으로 검색해 표 ID를 찾고, 행 이름으로 값을 고른다(코드가 바뀌어도 견디도록).
export const KOSIS_TABLES = {
  household: { search: '소득5분위별 가구당 가계수지 (전국,1인이상)', prdSe: 'Q', n: 5 },
  employment: { search: '성/연령별 경제활동인구 총괄', prdSe: 'M', n: 13 },
};
