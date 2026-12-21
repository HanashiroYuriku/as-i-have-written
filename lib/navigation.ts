import { DESK, HUB, MAP, parsePath, pathOf, type AppRoute } from './routes';

// pindah halaman lewat History API bawaan browser: Next ikut nyinkronin usePathname, halaman gak dimuat ulang
// (musik + animasi tetep jalan). aturannya: Back = naik satu tingkat, sama kayak Esc / tombol ↩.
// trail = URL halaman kita yang ada di bawah entri sekarang di riwayat browser, disimpen di history.state.
// dari situ ketauan apakah tombol ↩ bisa beneran mundur, atau harus ganti URL-nya (dateng dari link langsung)

const readTrail = (): string[] => window.history.state?.trail ?? [];

// pas refresh, Next nulis ulang history.state dan trail-nya ilang. jadi dicatet dulu pas file ini dimuat
let bootTrail: string[] | null = typeof window === 'undefined' ? null : (window.history.state?.trail ?? null);

export function restoreTrail() {
  if (bootTrail && !window.history.state?.trail) {
    window.history.replaceState({ ...window.history.state, trail: bootTrail }, '');
  }
  bootTrail = null; // sekali pake, cuma berlaku buat entri yang di-refresh
}

// history.go() jalannya gak langsung. selama nunggu, perintah lain dicuekin
// biar Esc / ↩ yang kepencet dobel gak mundur kejauhan sampe keluar situs
let isRewinding = false;

export const currentRoute = () => parsePath(window.location.pathname);

// masuk satu tingkat lebih dalem (Back = balik ke sini)
export function pushRoute(route: AppRoute) {
  if (isRewinding || pathOf(route) === window.location.pathname) return;
  window.history.pushState({ trail: [...readTrail(), window.location.pathname] }, '', pathOf(route));
}

// pindah di tingkat yang sama (balik halaman buku, ganti project): riwayatnya gak nambah
export function replaceRoute(route: AppRoute) {
  if (isRewinding || pathOf(route) === window.location.pathname) return;
  window.history.replaceState({ trail: readTrail() }, '', pathOf(route));
}

// naik ke halaman tertentu. kalo ada di trail, mundur beneran ke situ.
// kalo gak ada (dateng dari link langsung), mundur ke entri pertama kita terus URL-nya diganti
function rewindTo(route: AppRoute) {
  if (isRewinding) return;
  const trail = readTrail();
  const at = trail.lastIndexOf(pathOf(route));
  if (trail.length === 0) {
    replaceRoute(route);
    return;
  }
  isRewinding = true;
  const done = () => {
    window.clearTimeout(timer);
    window.removeEventListener('popstate', done);
    isRewinding = false;
    if (at < 0) replaceRoute(route);
  };
  // jaga-jaga kalo popstate-nya gak dateng, biar navigasi gak kekunci
  const timer = window.setTimeout(done, 1000);
  window.addEventListener('popstate', done);
  window.history.go(at < 0 ? -trail.length : at - trail.length);
}

export function goHome() {
  if (currentRoute().screen !== 'hub') rewindTo(HUB);
}

// tutup app: balik ke desktop, atau ke peta kalo Projects-nya dibuka dari Constellation.
// dicek dulu app-nya masih kebuka, soalnya window yang lagi animasi nutup masih denger Esc
export function closeCurrentApp() {
  const route = currentRoute();
  if (route.screen !== 'os' || !route.app) return;
  const fromMap = route.app === 'projects' && readTrail().at(-1) === pathOf(MAP);
  rewindTo(fromMap ? MAP : DESK);
}
