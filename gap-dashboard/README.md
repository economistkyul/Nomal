# 국가 경제지표와 가계 지표 현황

반도체 수출 증가기에 국가 단위 지표와 가계 단위 지표가 어떻게 움직였는지 나란히 보여 주는 현황 대시보드입니다.

- 화면: `index.html`
- 원자료: `data/latest.json` (한국은행 ECOS, 국가데이터처 KOSIS)
- 자동 갱신: `.github/workflows/gap-dashboard-update.yml`이 매주 월요일 08:13(한국시간)에 원자료를 받아 화면의 자동 갱신 구역(`<!--AUTO:...-->`)을 다시 그립니다.

## 인증키

인증키는 코드나 화면에 넣지 않고 저장소 Settings > Secrets and variables > Actions에 `ECOS_KEY`, `KOSIS_KEY`로 넣습니다. 키가 없으면 ECOS는 한국은행 공개 예시 키(최근 10건)로 받고, KOSIS는 건너뜁니다.

## 직접 돌려 보기

```
node --test scripts/build.test.mjs
ECOS_KEY=... KOSIS_KEY=... node scripts/fetch.mjs
node scripts/build.mjs
```
