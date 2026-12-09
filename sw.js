// 오프라인 실행용 서비스 워커: 게임 파일은 캐시 우선, 글꼴은 받아 두었다가 오프라인에서 재사용
const CACHE = 'swim-master-77aab6fc3f';
const ASSETS = ['./', './index.html', './app.js', './styles.css', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];
// 🖼 그림은 따로 오래 보관한다(버전이 바뀌어도 지우지 않음 → 업데이트 때 그림을 다시 받지 않는다). 주소에 ?v=해시가 있어 바뀐 그림만 새로 받는다
const ART_CACHE = 'swim-art-v1';
const ART_LIST = ["art/ad_plus1.webp?v=e2ec04","art/ad_plus8.webp?v=5eb00d","art/bed.webp?v=b35eed","art/bg_cafe.webp?v=fd9ee4","art/bg_sauna.webp?v=c02d3e","art/bg_sauna2.webp?v=21fc58","art/bg_sauna3.webp?v=e6f237","art/bg_sauna4.webp?v=cf8cd9","art/bs_beach.webp?v=285456","art/bs_cablecar.webp?v=2da95c","art/bs_gamcheon.webp?v=964340","art/bs_jagalchi.webp?v=26b631","art/bs_marinecity.webp?v=0861b7","art/bs_nurimaru.webp?v=6e92ae","art/bs_port.webp?v=92c275","art/bs_tower.webp?v=692315","art/club.webp?v=b3fe28","art/deck.webp?v=297fd0","art/es_dokdo.webp?v=6fd161","art/es_dolphin.webp?v=fb25c5","art/es_oryukdo.webp?v=81d397","art/es_rock.webp?v=84b424","art/es_shark.webp?v=893a03","art/es_squidboat.webp?v=aaf95f","art/es_ulleung.webp?v=3f38d9","art/fridge.webp?v=00f9fb","art/hg_63.webp?v=8ccf73","art/hg_apts.webp?v=0a3f39","art/hg_apts2.webp?v=8ae74d","art/hg_artscenter.webp?v=a3d896","art/hg_assembly.webp?v=a6a682","art/hg_bluehouse.webp?v=8538c5","art/hg_coex.webp?v=16e60a","art/hg_cruise.webp?v=f2433a","art/hg_ddp.webp?v=59a4b3","art/hg_foodtrucks.webp?v=28cb10","art/hg_gyeongbok.webp?v=36c64b","art/hg_hanok.webp?v=41d1c1","art/hg_itaewon.webp?v=71a5ce","art/hg_lotte.webp?v=1d6839","art/hg_lotteworld.webp?v=47b4c3","art/hg_magicisland.webp?v=8c97b3","art/hg_namdaemun.webp?v=4e7eb7","art/hg_namsan.webp?v=2f9630","art/hg_park.webp?v=9bf782","art/hg_peacegate.webp?v=d5ec46","art/hg_sebit.webp?v=c90c82","art/hg_seoulstation.webp?v=748c3e","art/hg_stadium.webp?v=8753c0","art/hg_sup.webp?v=6b5842","art/hg_swan.webp?v=513376","art/hg_taxi.webp?v=80bfd8","art/hg_towerpalace.webp?v=70641b","art/hg_waterbus.webp?v=e6682d","art/hg_worldcup.webp?v=80191e","art/pet_bunny.webp?v=59102a","art/pet_bunny_eat.webp?v=e393ce","art/pet_bunny_happy.webp?v=d46b90","art/pet_bunny_run.webp?v=9482d2","art/pet_cat.webp?v=37fcde","art/pet_cat_eat.webp?v=248dc7","art/pet_cat_happy.webp?v=55f72d","art/pet_cat_run.webp?v=092c0e","art/pet_dog.webp?v=827e68","art/pet_dog_eat.webp?v=716853","art/pet_dog_happy.webp?v=cb7914","art/pet_dog_run.webp?v=f14ec0","art/pet_hamster.webp?v=a83927","art/pet_hamster_eat.webp?v=d3c779","art/pet_hamster_happy.webp?v=e592a8","art/pet_hamster_run.webp?v=fbc659","art/pet_otter.webp?v=8ba684","art/pet_otter_eat.webp?v=8b8752","art/pet_otter_happy.webp?v=592e82","art/pet_otter_run.webp?v=4de1ce","art/pet_parrot.webp?v=94b541","art/pet_parrot_eat.webp?v=23aef4","art/pet_parrot_happy.webp?v=1969e3","art/pet_parrot_run.webp?v=7ca317","art/pet_penguin.webp?v=e247c8","art/pet_penguin_eat.webp?v=7ebb6a","art/pet_penguin_happy.webp?v=bfbef7","art/pet_penguin_run.webp?v=f166d7","art/pet_turtle.webp?v=b25b9e","art/pet_turtle_eat.webp?v=5b5aca","art/pet_turtle_happy.webp?v=8a78ea","art/pet_turtle_run.webp?v=c6aad5","art/poolatlas.webp?v=b2d629","art/room.webp?v=914ca0","art/scn_boat_row.webp?v=334fe2","art/scn_boat_sail.webp?v=b5f81e","art/scn_boat_speed.webp?v=66c575","art/scn_boat_yacht.webp?v=084931","art/scn_island1.webp?v=ac5e2b","art/scn_island2.webp?v=fc9314","art/scn_island3.webp?v=85cf52","art/scn_mountains.webp?v=54ea4b","art/sp_bench.webp?v=930766","art/sp_block.webp?v=6895bb","art/sp_cafe.webp?v=3bcdd4","art/sp_lifeguard.webp?v=e6caf5","art/sp_mat.webp?v=a9d190","art/sp_palm.webp?v=135118","art/sp_sauna.webp?v=2beced","art/sp_shower.webp?v=76637a","art/sp_towel.webp?v=872e41","art/sp_vend.webp?v=36afa7","art/title.webp?v=baa5e3","art/touchpad.webp?v=f5463e","art/items/bag_basic.webp?v=526708","art/items/bag_galaxy.webp?v=b334e4","art/items/bag_gold.webp?v=81988e","art/items/bag_mint.webp?v=2372cc","art/items/bag_pink.webp?v=1959b8","art/items/bag_pro.webp?v=0c3681","art/items/bag_sakura.webp?v=6da066","art/items/board.webp?v=952ecd","art/items/buoy.webp?v=00d6e8","art/items/cap_baesin.webp?v=a44aed","art/items/cap_banana.webp?v=84d638","art/items/cap_black.webp?v=4c85e6","art/items/cap_candy_rainbow.webp?v=7457d3","art/items/cap_cocoa_stripe.webp?v=1a42f3","art/items/cap_flame_red.webp?v=361144","art/items/cap_forest.webp?v=284cf9","art/items/cap_galaxy_p.webp?v=f7c3a0","art/items/cap_galaxy_sparkle.webp?v=4965ef","art/items/cap_gold_premium.webp?v=cba920","art/items/cap_grape.webp?v=825d0c","art/items/cap_lavender.webp?v=494558","art/items/cap_lime_dots.webp?v=d1f16f","art/items/cap_mint.webp?v=c04db8","art/items/cap_navy_cross.webp?v=b1b1b0","art/items/cap_navy_logo.webp?v=07ca21","art/items/cap_ocean_half.webp?v=f79abf","art/items/cap_operator.webp?v=d98e10","art/items/cap_orange.webp?v=bfdca8","art/items/cap_orange_logo.webp?v=f38590","art/items/cap_peach.webp?v=f20439","art/items/cap_pink.webp?v=c6b721","art/items/cap_pink_mesh.webp?v=9440dc","art/items/cap_rainbow_premium.webp?v=46af55","art/items/cap_rainbow_stripe.webp?v=669df6","art/items/cap_red.webp?v=04481e","art/items/cap_red_half.webp?v=7dc119","art/items/cap_sakura.webp?v=3714a5","art/items/cap_silver_p.webp?v=12e883","art/items/cap_sky.webp?v=d1cf1b","art/items/cap_sky_mesh.webp?v=4270f3","art/items/cap_sparkle_gold.webp?v=8efafa","art/items/cap_teal_cross.webp?v=a16785","art/items/cap_watermelon.webp?v=763525","art/items/cap_white_dots.webp?v=09d320","art/items/cap_white_logo.webp?v=eb782b","art/items/cap_yellow_stripe.webp?v=e00b89","art/items/cer_cheer.webp?v=5b7846","art/items/cer_dance.webp?v=9cd692","art/items/cer_flex.webp?v=3dd11b","art/items/cer_heart.webp?v=b2e75b","art/items/cer_peace.webp?v=58c7cb","art/items/cer_splash.webp?v=36135a","art/items/cer_star_premium.webp?v=e37af9","art/items/cer_wave.webp?v=c0e3c7","art/items/cer_whirl.webp?v=7782fe","art/items/cer_yaho.webp?v=f6a10e","art/items/ent_bubbles.webp?v=c2a64a","art/items/ent_walk.webp?v=d69ed3","art/items/fins.webp?v=49ef58","art/items/gog_black_tint.webp?v=7104b0","art/items/gog_blue_frame.webp?v=7aa64b","art/items/gog_clear.webp?v=cb2999","art/items/gog_gold_chrome.webp?v=648eb4","art/items/gog_gold_frame.webp?v=807d44","art/items/gog_green_mirror.webp?v=a94306","art/items/gog_green_tint.webp?v=5d271d","art/items/gog_holo_a.webp?v=bb6b30","art/items/gog_holo_pink.webp?v=e11bc3","art/items/gog_ice_p.webp?v=d953b2","art/items/gog_mint.webp?v=30336a","art/items/gog_mirror_blue.webp?v=2045eb","art/items/gog_mirror_gold.webp?v=87b09c","art/items/gog_mirror_rainbow.webp?v=b1757b","art/items/gog_mirror_red.webp?v=bffb85","art/items/gog_neon_green.webp?v=4509f7","art/items/gog_neon_pink.webp?v=d5b289","art/items/gog_operator.webp?v=067ecc","art/items/gog_orange_mirror.webp?v=ef9d57","art/items/gog_pink.webp?v=b2a82c","art/items/gog_pink_mirror.webp?v=a2ca99","art/items/gog_purple_mirror.webp?v=5a10cb","art/items/gog_racing_red.webp?v=5ca7c6","art/items/gog_rainbow_p.webp?v=9b9f6c","art/items/gog_red_frame.webp?v=961bf3","art/items/gog_rose_tint.webp?v=a41272","art/items/gog_silver_mirror.webp?v=b47724","art/items/gog_sky_tint.webp?v=d34d49","art/items/gog_tint.webp?v=ce3367","art/items/gog_white.webp?v=e37408","art/items/gog_yellow_frame.webp?v=dda020","art/items/paddle.webp?v=c99d29","art/items/snorkel.webp?v=16499e","art/items/spl_bubble.webp?v=9f99be","art/items/spl_coin.webp?v=aa18e5","art/items/spl_fire.webp?v=03f279","art/items/spl_heart.webp?v=16bc74","art/items/spl_neon.webp?v=0a1552","art/items/spl_none.webp?v=479141","art/items/spl_note.webp?v=035ff3","art/items/spl_petal.webp?v=8bae86","art/items/spl_rainbow.webp?v=be40f2","art/items/spl_snow.webp?v=6d0008","art/items/spl_star.webp?v=aacb39","art/items/suit_aqua_grad.webp?v=e7ec39","art/items/suit_aurora_p.webp?v=c4615c","art/items/suit_baesin.webp?v=6c4b83","art/items/suit_banana.webp?v=05409a","art/items/suit_bikini_black.webp?v=370bc7","art/items/suit_bikini_coral.webp?v=e6eb07","art/items/suit_bikini_dots.webp?v=04c2d1","art/items/suit_bikini_holo.webp?v=d54d3f","art/items/suit_bikini_star.webp?v=eaea20","art/items/suit_bikini_tropic.webp?v=652222","art/items/suit_black_gold.webp?v=349b09","art/items/suit_brief_green.webp?v=941be7","art/items/suit_brief_navy_stripe.webp?v=23633b","art/items/suit_brief_neon.webp?v=1693f7","art/items/suit_cherry_dots.webp?v=032d98","art/items/suit_choco.webp?v=bcfc9d","art/items/suit_cocoa_dots.webp?v=51cd12","art/items/suit_coral.webp?v=392c76","art/items/suit_flame_knee.webp?v=a71aa2","art/items/suit_forest_stripe.webp?v=58b2fa","art/items/suit_fskin_black_pink.webp?v=32c5f8","art/items/suit_galaxy_premium.webp?v=480315","art/items/suit_galaxy_star.webp?v=69c005","art/items/suit_gold_premium.webp?v=9d0fae","art/items/suit_grape.webp?v=9d633d","art/items/suit_graphite.webp?v=319fec","art/items/suit_holo_one.webp?v=aca96e","art/items/suit_jammer_flame.webp?v=c077b8","art/items/suit_jammer_graphite_red.webp?v=3a0628","art/items/suit_jammer_ice.webp?v=938ac4","art/items/suit_jelly_pink.webp?v=caabb2","art/items/suit_knee_black.webp?v=b72a9e","art/items/suit_knee_ocean.webp?v=afc79b","art/items/suit_lava_p.webp?v=ab5787","art/items/suit_lavender.webp?v=48f158","art/items/suit_lemon.webp?v=f5dfb3","art/items/suit_marine.webp?v=e80725","art/items/suit_mint.webp?v=6e6623","art/items/suit_mint_stripe_one.webp?v=516115","art/items/suit_navy.webp?v=98e6b2","art/items/suit_navy_one.webp?v=189125","art/items/suit_navy_white.webp?v=40bfd5","art/items/suit_neon.webp?v=74e21b","art/items/suit_ocean_wave.webp?v=f9761b","art/items/suit_one_racer.webp?v=259217","art/items/suit_one_ruffle.webp?v=5e68b9","art/items/suit_one_sunrise.webp?v=839fc4","art/items/suit_operator.webp?v=d191d5","art/items/suit_orange_one.webp?v=8f1d44","art/items/suit_peach_one.webp?v=fd7da7","art/items/suit_purple_knee.webp?v=7742f4","art/items/suit_red_racing.webp?v=681924","art/items/suit_rose_gold_p.webp?v=2da0d0","art/items/suit_sakura.webp?v=5a212d","art/items/suit_sky_one.webp?v=ef31ed","art/items/suit_sky_stripe.webp?v=2c4e7d","art/items/suit_sunrise_grad.webp?v=369d8a","art/items/suit_sunset.webp?v=245367","art/items/suit_tankini_flower.webp?v=833d47","art/items/suit_tankini_mint.webp?v=70ab03","art/items/suit_tankini_navy.webp?v=a60255","art/items/suit_teal_wave.webp?v=2cb60c","art/items/suit_trunk_camo.webp?v=a299f6","art/items/suit_trunk_hawaii.webp?v=692f0a","art/items/suit_trunk_navy.webp?v=8e7234","art/items/suit_trunk_red.webp?v=61565b","art/items/suit_trunk_star.webp?v=1ea279","art/items/suit_trunk_sunset.webp?v=da7d0a","art/items/suit_watermelon.webp?v=5318f9","art/items/suit_wave_premium.webp?v=075524","art/items/suit_white_clean.webp?v=a9085c","art/chars/f1_t.webp?v=b6d54b","art/chars/m1_t.webp?v=de6d7a"]; // 빌드할 때 기본 그림 주소 목록으로 바뀐다(3D 그림 art3d/는 볼 때 받는다)
const isArt = (url) => /\/art(3d)?\//.test(url.pathname);
async function artPut(req, res) {
  const c = await caches.open(ART_CACHE); await c.put(req, res);
  const u = new URL(req.url); // 같은 그림의 옛 버전(?v= 다름)은 지운다
  for (const k of await c.keys()) { const ku = new URL(k.url); if (ku.pathname === u.pathname && ku.search !== u.search) c.delete(k); }
}
/** 아직 안 받은 기본 그림을 한 장씩 조용히 받아 둔다(오프라인에서도 되게) */
async function warmArt() {
  if (!Array.isArray(ART_LIST)) return;
  const c = await caches.open(ART_CACHE);
  for (const path of ART_LIST) {
    const req = new Request(new URL(path, self.registration.scope).href);
    if (await c.match(req)) continue;
    try { const res = await fetch(req); if (res.ok) await artPut(req, res); } catch (e) { return; } // 오프라인이면 다음에
  }
}
self.addEventListener('message', (e) => { if (e.data && e.data.type === 'warm-art') e.waitUntil(warmArt()); });

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== ART_CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const own = url.origin === self.location.origin;
  // 게임 파일(페이지·스크립트·스타일)은 온라인이면 항상 최신을 먼저 받고(캐시에도 갱신), 오프라인일 때만 캐시를 쓴다
  // → 업데이트 후 새로고침 한 번이면 바로 새 버전이 뜬다 (예전엔 캐시 우선이라 두 번 이상 새로고침해야 했다)
  const app = own && (req.mode === 'navigate' || /\/(app\.js|styles\.css|index\.html|manifest\.webmanifest)?$/.test(url.pathname));
  if (app) {
    e.respondWith(fetch(req, { cache: 'no-cache' }).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html'))));
    return;
  }
  if (own && isArt(url)) { // 그림: 받아 둔 게 있으면 그걸 쓰고, 없으면 받아서 보관
    e.respondWith(caches.open(ART_CACHE).then((c) => c.match(req)).then((hit) => hit || fetch(req).then((res) => { if (res.ok) artPut(req, res.clone()); return res; })));
    return;
  }
  e.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok && (own || req.url.includes('fonts.g'))) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
      }
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});

// 🔔 진짜 푸시(앱을 닫아도 온다): 서버(Edge Function push-daily)가 보낸 { title, body, tag, url }를 폰 알림으로
self.addEventListener('push', (e) => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (err) { d = { title: 'SWIM MASTER', body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'SWIM MASTER', { body: d.body || '', tag: d.tag || 'swim', icon: './icons/icon-192.png', badge: './icons/icon-192.png', data: { url: d.url || './' }, renotify: false }));
});
// 🔔 알림을 누르면 열려 있는 게임 창으로(없으면 새로 연다)
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => { for (const c of list) if ('focus' in c) return c.focus(); return self.clients.openWindow ? self.clients.openWindow('./') : null; }));
});
