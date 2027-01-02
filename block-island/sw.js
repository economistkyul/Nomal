// 블록 섬 모험 — 오프라인 실행용 서비스 워커
const CACHE = 'block-island-v27';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png',
  './map/ARG.json', './map/AUS.json', './map/BRA.json', './map/CAN.json', './map/CHN.json', './map/DEU.json', './map/ESP.json', './map/FRA.json', './map/GBR.json', './map/IDN.json', './map/IND.json', './map/ITA.json', './map/JPN.json', './map/KOR-11.json', './map/KOR-21.json', './map/KOR-22.json', './map/KOR-23.json', './map/KOR-24.json', './map/KOR-25.json', './map/KOR-26.json', './map/KOR-31.json', './map/KOR-32.json', './map/KOR-33.json', './map/KOR-34.json', './map/KOR-35.json', './map/KOR-36.json', './map/KOR-37.json', './map/KOR-38.json', './map/KOR-39.json', './map/KOR.json', './map/MEX.json', './map/USA.json', './map/ZAF.json'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const isPage = req.mode === 'navigate';
  const isFont = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (url.origin !== location.origin && !isFont) return;

  // 게임 페이지: 인터넷이 되면 새 버전, 안 되면 저장된 버전
  if (isPage) {
    // 4초 안에 답이 없으면 저장된 버전을 먼저 열어요(느린 와이파이에서 흰 화면으로 멈추지 않게)
    const net = fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); }
      return res;
    });
    const saved = () => caches.match('./index.html');
    e.waitUntil(net.catch(() => {}));
    e.respondWith(
      Promise.race([net, new Promise(r => setTimeout(r, 4000))])
        .then(async res => (res && res.ok && res) || (await saved()) || net)
        .catch(async () => (await saved()) || Response.error())
    );
    return;
  }
  // 아이콘·글꼴 등: 저장된 것을 먼저 쓰고, 없으면 받아서 저장
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }))
  );
});
