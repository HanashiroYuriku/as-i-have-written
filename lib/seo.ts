import type { Metadata } from 'next';
import { socials } from '@/data/contacts';
import { profile } from '@/data/profile';
import { projects } from '@/data/projects';
import { allPaths, nameOf, parsePath, pathOf, titleOf, type AppId, type AppRoute, type BookSection } from './routes';

// domain asli (Vercel + domain dari Cloudflare). kalo domainnya ganti, cukup ubah di sini
export const SITE_URL = 'https://dionisius.seleniasync.com';

export const SITE_DESCRIPTION = `${profile.name}, backend developer working with C#, .NET, Golang, and Next.js. Explore my projects, experience, and skills.`;
const TAGLINE = 'A Story About Tomorrow, Dedicated to You';

// deskripsi yang tampil di hasil pencarian + preview link. idealnya di bawah ~160 huruf.
// project gak ditulis di sini, diambil dari data/projects.ts
const APP_DESCRIPTIONS: Record<AppId, string> = {
  profile: `${profile.name} is an Informatics graduate from Universitas Atma Jaya Yogyakarta with a strong focus on backend development.`,
  experience: `Experience of ${profile.name}, from robotics and teaching data structures to building ERP backends with Golang and Redis.`,
  projects: `Projects by ${profile.name}: backend templates in .NET, Golang, and Laravel, REST APIs, web apps, mobile apps, and data analysis.`,
  constellation: `An interactive map of the languages, frameworks, and tools ${profile.name} works with, and the projects that use them.`,
  resume: `Resume of ${profile.name}: work, education, and certificates on one timeline, with a CV to download.`,
  contact: `Get in touch with ${profile.name} through email, LinkedIn, GitHub, and more.`,
  wallpaper: "Pick the wallpaper of The Author's Desk.",
};

// bagian buku yang isinya sama persis kayak app di meja. mesin pencari diarahin ke versi /desk biar gak dianggep dobel
const TWIN_APP: Partial<Record<BookSection, AppId>> = { prologue: 'profile', chapters: 'experience', epilogue: 'resume' };
const SECTION_DESCRIPTIONS: Partial<Record<BookSection, string>> = {
  dedication: `The opening page of As I've Written, the portfolio of ${profile.name} told as an interactive book.`,
  afterword: `The closing page of As I've Written, with links to the projects, skills, and CV of ${profile.name}.`,
};

function canonicalOf(route: AppRoute): AppRoute {
  const twin = route.screen === 'book' ? TWIN_APP[route.section] : undefined;
  return twin ? { screen: 'os', app: twin } : route;
}

// potong di batas kata biar gak kepenggal di tengah
function shorten(text: string, max = 160) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,.;:]$/, '')}…`;
}

function descriptionOf(route: AppRoute): string {
  const page = canonicalOf(route);
  if (page.screen === 'hub') return SITE_DESCRIPTION;
  if (page.screen === 'book') return SECTION_DESCRIPTIONS[page.section] ?? SITE_DESCRIPTION;
  const project = projects.find((p) => p.slug === page.project);
  if (project) return shorten(project.description);
  return page.app ? APP_DESCRIPTIONS[page.app] : `The interactive desktop of ${profile.name}: open files to explore projects, experience, skills, and contact details.`;
}

export function metadataOf(route: AppRoute): Metadata {
  const isHub = route.screen === 'hub';
  const canonical = pathOf(canonicalOf(route));
  const description = descriptionOf(route);
  return {
    title: titleOf(route),
    description,
    alternates: { canonical },
    // openGraph dari layout ketimpa utuh sama yang di sini, jadi gambarnya ditulis lagi
    openGraph: {
      type: 'website',
      siteName: "As I've Written",
      url: canonical,
      title: nameOf(route),
      description: isHub ? TAGLINE : description,
      images: [{ url: '/og', width: 1200, height: 630, alt: "As I've Written: a story about tomorrow, dedicated to you" }],
    },
  };
}

// halaman yang didaftarin ke mesin pencari: tanpa halaman kembar, tanpa Wallpaper (gak ada isinya)
export const sitemapUrls = [...new Set(allPaths.map((path) => pathOf(canonicalOf(parsePath(path)))))]
  .filter((path) => path !== pathOf({ screen: 'os', app: 'wallpaper' }))
  .map((path) => new URL(path, SITE_URL).href);

// data terstruktur (schema.org) biar mesin pencari tau ini situs siapa
export const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  url: SITE_URL,
  jobTitle: 'Backend Developer',
  description: profile.bio,
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universitas Atma Jaya Yogyakarta' },
  knowsAbout: profile.techStack.map((t) => t.name),
  sameAs: socials.filter((s) => s.label === 'GitHub' || s.label === 'LinkedIn').map((s) => s.link),
};
