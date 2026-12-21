import { profile } from '@/data/profile';
import { projects } from '@/data/projects';

// daftar URL situs (15b): / = sampul, /book/<bagian> = mode buku, /desk/<app> = meja + app-nya,
// /desk/projects/<slug> = Projects langsung di project itu.
// file ini dipake server (generateStaticParams) + client, jadi jangan import komponen di sini

export const BOOK_SECTIONS = ['dedication', 'prologue', 'chapters', 'epilogue', 'afterword'] as const;
export type BookSection = (typeof BOOK_SECTIONS)[number];

export const DESK_APPS = ['profile', 'experience', 'projects', 'constellation', 'resume', 'contact', 'wallpaper'] as const;
export type AppId = (typeof DESK_APPS)[number];

export type AppRoute =
  | { screen: 'hub' }
  | { screen: 'book'; section: BookSection }
  // project = slug, cuma kepake kalo app-nya projects
  | { screen: 'os'; app: AppId | null; project?: string };

export const HUB: AppRoute = { screen: 'hub' };
export const DESK: AppRoute = { screen: 'os', app: null };
export const MAP: AppRoute = { screen: 'os', app: 'constellation' };

export function pathOf(route: AppRoute): string {
  if (route.screen === 'hub') return '/';
  if (route.screen === 'book') return `/book/${route.section}`;
  return ['/desk', route.app, route.project].filter(Boolean).join('/');
}

// URL yang salah udah ditahan jadi 404 sama route-nya, jadi di sini yang gak dikenal cukup jatuh ke tingkat atasnya
export function parsePath(path: string): AppRoute {
  const [root, second, third] = path.split('/').filter(Boolean);
  if (root === 'book') return { screen: 'book', section: BOOK_SECTIONS.find((s) => s === second) ?? BOOK_SECTIONS[0] };
  if (root !== 'desk') return HUB;
  const app = DESK_APPS.find((a) => a === second) ?? null;
  return app === 'projects' && third ? { screen: 'os', app, project: third } : { screen: 'os', app };
}

// nama halaman, dipake di judul tab + teks HTML dari server. app pake nama fungsinya (bukan "Transmission.exe") biar kebaca di tab + hasil pencarian
const SECTION_TITLES: Record<BookSection, string> = {
  dedication: 'Dedication',
  prologue: 'Prologue',
  chapters: 'Chapters',
  epilogue: 'Epilogue',
  afterword: 'Afterword',
};
const APP_TITLES: Record<AppId, string> = {
  profile: 'About Me',
  experience: 'Experience',
  projects: 'Projects',
  constellation: 'Skills',
  resume: 'Resume',
  contact: 'Contact',
  wallpaper: 'Wallpaper',
};

export function nameOf(route: AppRoute): string {
  if (route.screen === 'hub') return "As I've Written";
  if (route.screen === 'book') return SECTION_TITLES[route.section];
  const project = projects.find((p) => p.slug === route.project);
  return project?.title ?? (route.app ? APP_TITLES[route.app] : "The Author's Desk");
}

export const titleOf = (route: AppRoute) => `${nameOf(route)} | ${profile.name}`;

// semua URL yang valid, dibikin statis pas build. /book tanpa bagian = mulai dari halaman pertama
export const allPaths: string[] = [
  '/',
  '/book',
  ...BOOK_SECTIONS.map((section) => pathOf({ screen: 'book', section })),
  '/desk',
  ...DESK_APPS.map((app) => pathOf({ screen: 'os', app })),
  ...projects.map((p) => pathOf({ screen: 'os', app: 'projects', project: p.slug })),
];
