'use client';

import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import { CalendarDays, ChevronLeft, ChevronRight, CirclePlus, ExternalLink, Folder, Search } from 'lucide-react';
import { projects, type Project } from '@/data/projects';
import ImageViewer from './ImageViewer';
import { useOverlay } from '@/lib/useOverlay';
import styles from './ProjectsApp.module.css';

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

// posisi garis kursor dari kiri (rasio lebar rak). project aktif selalu digeser ke sini
const ANCHOR_MD = 0.22;
const ANCHOR_SM = 0.5;
const FILLERS = 3; // panel redup di antara project

// harus sama persis sama varian "md:" di globals.css (lebar >= 48rem DAN tinggi >= 30rem),
// biar posisi snap di JS cocok sama garis kursor yang diatur class md:left-[22%]
const MD_QUERY = '(min-width: 48rem) and (min-height: 30rem)';

// jarak garis kursor dari kiri rak (px)
const anchorOf = (shelf: HTMLDivElement) => shelf.clientWidth * (window.matchMedia(MD_QUERY).matches ? ANCHOR_MD : ANCHOR_SM);

type SectionId = 'overview' | 'specs' | 'tech' | 'gallery' | 'repo';

const SECTION_LABEL: Record<SectionId, string> = {
  overview: 'Overview',
  specs: 'Core Specifications',
  tech: 'Tech Stack',
  gallery: 'Gallery',
  repo: 'Repository',
};

const STATUS_STYLE: Record<NonNullable<Project['status']>, string> = {
  Ongoing: 'border-amber-300 bg-amber-400/15 text-amber-100',
  Finished: 'border-emerald-300 bg-emerald-400/15 text-emerald-100',
  Maintained: 'border-purple-300 bg-purple-400/15 text-purple-100',
  'On hold': 'border-slate-300 bg-slate-400/15 text-slate-200',
};

// project dikelompokkan per folderName sesuai urutan di data (jadi "kategori" di rak)
const categories = projects.reduce<{ name: string; items: { project: Project; index: number }[] }[]>(
  (acc, project, index) => {
    const last = acc[acc.length - 1];
    if (last && last.name === project.folderName) last.items.push({ project, index });
    else acc.push({ name: project.folderName, items: [{ project, index }] });
    return acc;
  },
  [],
);

// dekorasi: kolom biner + kotak glitch (posisi pake rumus biar stabil)
const BINARY_COLUMNS = Array.from({ length: 7 }, (_, i) => ({
  right: `${2 + i * 4.5}%`,
  duration: 7 + ((i * 3) % 6),
  text: Array.from({ length: 40 }, (_, j) => ((i * 7 + j * 13) % 3 === 0 ? '1' : '0')).join('\n'),
}));

const GLITCHES = [
  { top: '14%', left: '4%', w: 40, h: 10, delay: 0 },
  { top: '30%', left: '58%', w: 26, h: 8, delay: 1.4 },
  { top: '8%', left: '76%', w: 54, h: 12, delay: 2.6 },
  { top: '62%', left: '86%', w: 30, h: 9, delay: 3.3 },
  { top: '74%', left: '12%', w: 44, h: 7, delay: 0.8 },
];

const SPARKS = [
  { left: '15%', delay: 0 },
  { left: '40%', delay: 0.5 },
  { left: '62%', delay: 1.1 },
  { left: '85%', delay: 0.3 },
  { left: '50%', delay: 1.4 },
];

const shortTitle = (title: string) => title.split(' [')[0];

// mulai persen segini sekelilingnya ikut jadi merah "error"
const ERROR_FROM = 85;

// warna isi progress bar: abu di awal, biru sekitar 25% (ditahan sampe 65%), terus geser ke merah
// dan udah merah penuh pas masuk mode error (85%), jadi gak keliatan ungu lagi waktu error.
// dicampur pake oklch biar biru ke merahnya lewat ungu-magenta, bukan warna lumpur
const BAR_GREY = '#8f97ad';
const BAR_BLUE = '#6db8ff';
const BAR_RED = '#ff4d5e';
const barColor = (percent: number) => {
  if (percent <= 25) return `color-mix(in oklch, ${BAR_BLUE} ${(percent / 25) * 100}%, ${BAR_GREY})`;
  if (percent <= 65) return BAR_BLUE;
  if (percent < ERROR_FROM) return `color-mix(in oklch, ${BAR_RED} ${((percent - 65) / (ERROR_FROM - 65)) * 100}%, ${BAR_BLUE})`;
  return BAR_RED;
};

function sectionsFor(project: Project): SectionId[] {
  const list: SectionId[] = ['overview'];
  if (project.features?.length) list.push('specs');
  if (project.tech.length) list.push('tech');
  if (project.images.length) list.push('gallery');
  list.push('repo');
  return list;
}

function Chip({ children, tone }: { children: React.ReactNode; tone: 'indigo' | 'cyan' }) {
  const color = tone === 'indigo'
    ? 'border-indigo-200/40 bg-indigo-300/10 text-indigo-50'
    : 'border-cyan-200/40 bg-cyan-300/10 text-cyan-50';
  return <span className={`px-2.5 py-1 text-xs border rounded-sm ${color}`}>{children}</span>;
}

interface SectionContentProps {
  project: Project;
  section: SectionId;
  imageIndex: number;
  onImageChange: (index: number) => void;
  onOpenViewer: () => void;
}

function SectionContent({ project, section, imageIndex, onImageChange, onOpenViewer }: SectionContentProps) {
  switch (section) {
    case 'overview':
      return (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2 text-[11px] font-bold uppercase tracking-widest">
            <span className="px-3 py-1 border-l-2 border-cyan-300 bg-cyan-400/15 text-cyan-50">{project.folderName}</span>
            {project.status && (
              <span className={`px-3 py-1 border-l-2 ${STATUS_STYLE[project.status]}`}>{project.status}</span>
            )}
            {project.license && (
              <span className="px-3 py-1 border-l-2 border-slate-300 bg-slate-400/15 text-slate-100">{project.license}</span>
            )}
          </div>
          <p className="flex items-center gap-2 text-xs text-white/60">
            <CalendarDays className="w-3.5 h-3.5" /> {project.date}
          </p>
          <p className="text-sm md:text-base leading-relaxed text-white/90">{project.description}</p>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-wider border border-cyan-300/60 bg-cyan-400/10 hover:bg-cyan-400/25 transition"
            >
              Open Live Demo <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      );

    case 'specs':
      return (
        <div className="flex flex-wrap gap-2">
          {project.features?.map((feat) => <Chip key={feat} tone="indigo">{feat}</Chip>)}
        </div>
      );

    case 'tech':
      return (
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => <Chip key={t} tone="cyan">{t}</Chip>)}
        </div>
      );

    case 'gallery': {
      const total = project.images.length;
      return (
        <div className="relative w-full h-full min-h-56 md:min-h-0">
          {/* klik gambar = buka viewer layar penuh */}
          <button onClick={onOpenViewer} aria-label="View full size" className="absolute inset-0 cursor-zoom-in">
            <Image
              key={project.images[imageIndex]}
              src={project.images[imageIndex]}
              alt={`${project.title} visual ${imageIndex + 1}`}
              fill
              sizes="(min-width: 768px) 60vw, 100vw"
              className="object-contain"
            />
          </button>
          {/* tombol kaca pembesar kayak di kartu tarot game */}
          <button
            onClick={onOpenViewer}
            aria-label="View full size"
            className="absolute top-2 right-2 p-2 rounded-full bg-[#070b1d]/75 border border-white/40 hover:bg-white/20 transition"
          >
            <Search className="w-4 h-4" />
          </button>
          {total > 1 && (
            <>
              <button
                onClick={() => onImageChange((imageIndex - 1 + total) % total)}
                aria-label="Previous image"
                className="absolute left-0 top-1/2 -translate-y-1/2 p-2 bg-[#070b1d]/70 border border-white/30 hover:bg-white/15 transition"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => onImageChange((imageIndex + 1) % total)}
                aria-label="Next image"
                className="absolute right-0 top-1/2 -translate-y-1/2 p-2 bg-[#070b1d]/70 border border-white/30 hover:bg-white/15 transition"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <span className="absolute bottom-0 right-0 px-2 py-0.5 text-[10px] tracking-widest bg-[#070b1d]/70">
                IMG {imageIndex + 1}/{total}
              </span>
            </>
          )}
        </div>
      );
    }

    case 'repo':
      return project.github ? (
        <div className="space-y-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs uppercase tracking-wider border border-white/60 bg-white/10 hover:bg-white/20 transition"
          >
            <GithubIcon /> Open Repository <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <p className="text-xs text-white/50 break-all">{project.github}</p>
        </div>
      ) : (
        <div className="inline-flex items-center gap-2 px-5 py-2.5 text-xs uppercase tracking-wider border border-red-400/70 bg-red-950/40 text-red-200">
          <GithubIcon /> Repository Unavailable [!]
        </div>
      );
  }
}

interface ProjectsAppProps {
  // langsung ke project ini, dari URL (kalo slug-nya kosong / gak ketemu, mulai dari yang pertama)
  initialSlug?: string;
  // project yang aktif ganti: URL-nya ikut diganti
  onProjectChange?: (slug: string) => void;
}

export default function ProjectsApp({ initialSlug, onProjectChange }: ProjectsAppProps) {
  const [activeIndex, setActiveIndex] = useState(() => Math.max(0, projects.findIndex((p) => p.slug === initialSlug)));
  const [section, setSection] = useState<SectionId>('overview');
  const [imageIndex, setImageIndex] = useState(0);
  const [isViewerOpen, setIsViewerOpen] = useState(false);
  useOverlay(isViewerOpen, setIsViewerOpen); // Back = tutup gambarnya aja

  const shelfRef = useRef<HTMLDivElement>(null);
  const groupRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const isFirstAlign = useRef(true);
  const activeRef = useRef(activeIndex); // salinan activeIndex buat dibaca di event listener
  // status drag pake mouse: posisi awal + udah geser beneran atau cuma klik
  const drag = useRef({ isDown: false, startX: 0, startLeft: 0, moved: false });

  const project = projects[activeIndex];
  const sections = sectionsFor(project);
  const percent = projects.length > 1 ? Math.round((activeIndex / (projects.length - 1)) * 100) : 100;
  const isError = percent >= ERROR_FROM;

  // ganti project = balik ke Overview + gambar pertama (direset di sini, bukan di effect)
  const goTo = useCallback((index: number) => {
    const target = Math.min(Math.max(index, 0), projects.length - 1);
    setActiveIndex(target);
    setSection('overview');
    setImageIndex(0);
    setIsViewerOpen(false);
    onProjectChange?.(projects[target].slug);
  }, [onProjectChange]);

  const closeViewer = useCallback(() => setIsViewerOpen(false), []);

  // geser rak biar project ke-index pas di garis kursor
  const alignTo = useCallback((index: number, behavior: ScrollBehavior) => {
    const shelf = shelfRef.current;
    const group = groupRefs.current[index];
    if (!shelf || !group) return;
    const left = group.offsetLeft + group.offsetWidth / 2 - anchorOf(shelf);
    if (Math.abs(shelf.scrollLeft - left) < 1) return; // udah pas, gak usah scroll (biar gak muter-muter)
    shelf.scrollTo({ left, behavior });
  }, []);

  // abis rak digeser manual: project yang paling deket garis kursor jadi aktif, terus rak nge-snap
  const snapToNearest = useCallback(() => {
    const shelf = shelfRef.current;
    if (!shelf) return;
    const cursorX = shelf.scrollLeft + anchorOf(shelf);
    let nearest = activeRef.current;
    let nearestDistance = Infinity;
    groupRefs.current.forEach((group, i) => {
      if (!group) return;
      const distance = Math.abs(group.offsetLeft + group.offsetWidth / 2 - cursorX);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearest = i;
      }
    });
    if (nearest === activeRef.current) alignTo(nearest, 'smooth');
    else goTo(nearest);
  }, [alignTo, goTo]);

  useEffect(() => {
    activeRef.current = activeIndex;
    alignTo(activeIndex, isFirstAlign.current ? 'auto' : 'smooth');
    isFirstAlign.current = false;
  }, [activeIndex, alignTo]);

  // listener rak: scroll (swipe/trackpad), wheel, drag mouse, resize
  useEffect(() => {
    const shelf = shelfRef.current;
    if (!shelf) return;
    let settleTimer: ReturnType<typeof setTimeout>;

    // nunggu scroll berhenti dulu baru snap
    const onScroll = () => {
      if (drag.current.isDown) return;
      clearTimeout(settleTimer);
      settleTimer = setTimeout(snapToNearest, 140);
    };

    // scroll wheel atas/bawah diubah jadi geser rak ke samping
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      e.preventDefault();
      shelf.scrollLeft += e.deltaY;
    };

    const onPointerMove = (e: PointerEvent) => {
      const d = drag.current;
      if (!d.isDown) return;
      const dx = e.clientX - d.startX;
      if (Math.abs(dx) > 4) d.moved = true;
      shelf.scrollLeft = d.startLeft - dx;
    };

    const onPointerUp = () => {
      const d = drag.current;
      if (!d.isDown) return;
      d.isDown = false;
      if (!d.moved) return;
      snapToNearest();
      // event click (kalo ada) jalan duluan & dibuang, abis itu flag-nya dibalikin
      setTimeout(() => { d.moved = false; }, 0);
    };

    const observer = new ResizeObserver(() => alignTo(activeRef.current, 'auto'));

    shelf.addEventListener('scroll', onScroll, { passive: true });
    shelf.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    observer.observe(shelf);
    return () => {
      clearTimeout(settleTimer);
      shelf.removeEventListener('scroll', onScroll);
      shelf.removeEventListener('wheel', onWheel);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      observer.disconnect();
    };
  }, [alignTo, snapToNearest]);

  // drag cuma buat mouse, layar sentuh pake swipe bawaan browser
  const onShelfPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !shelfRef.current) return;
    drag.current = { isDown: true, startX: e.clientX, startLeft: shelfRef.current.scrollLeft, moved: false };
  };

  // klik kelompok panel = pilih project, kecuali abis nge-drag
  const onGroupClick = (index: number) => {
    if (drag.current.moved) {
      drag.current.moved = false;
      return;
    }
    goTo(index);
  };

  // panah kiri/kanan di keyboard buat pindah project
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') goTo(activeIndex + 1);
      if (e.key === 'ArrowLeft') goTo(activeIndex - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, goTo]);

  return (
    // data-stable-gutter: di HP scroll-nya lewat wadah SystemWindow, minta tempat scrollbar disediain terus (lihat SystemWindow)
    <div data-stable-gutter className={`${styles.root} ${isError ? styles.error : ''} relative min-h-full md:h-full flex flex-col overflow-hidden text-white font-mono`}>

      {/* --- DEKORASI LATAR --- */}
      <div className="hidden md:block absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
        {BINARY_COLUMNS.map((col, i) => (
          <span key={i} className={styles.binary} style={{ right: col.right, animationDuration: `${col.duration}s` }}>
            {col.text}
          </span>
        ))}
        {GLITCHES.map(({ w, h, delay, ...pos }, i) => (
          <span key={i} className={styles.glitch} style={{ ...pos, width: w, height: h, animationDelay: `${delay}s` }} />
        ))}
      </div>

      {/* lapisan merah "error" di belakang konten, nyala pelan pas udah deket ujung */}
      <div
        className={`absolute inset-0 pointer-events-none transition-opacity duration-700 bg-[radial-gradient(ellipse_at_top,rgba(255,60,80,0.3),transparent_70%)] ${isError ? 'opacity-100' : 'opacity-0'}`}
        aria-hidden
      />
      {/* kedip glitch merah pelan selama mode error (di-mount ulang tiap masuk mode error, jadi kedip pertamanya langsung jalan) */}
      {isError && <div className={styles.errorFlash} aria-hidden />}

      {/* --- RAK FOLDER + PROGRESS BAR --- */}
      <div className="relative shrink-0 pt-4 md:pt-6">
        {/* bisa digeser: drag mouse, scroll wheel, swipe. scrollbar-nya disembunyiin */}
        <div
          ref={shelfRef}
          onPointerDown={onShelfPointerDown}
          className="overflow-x-auto overflow-y-hidden overscroll-x-contain cursor-grab active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {/* padding kiri/kanan biar project pertama & terakhir juga bisa pas di garis kursor */}
          <div className="relative w-max flex items-stretch pl-[50%] pr-[50%] md:pl-[22%] md:pr-[78%]">
            {categories.map((category, ci) => (
              <div key={category.name} className={`flex flex-col ${ci > 0 ? 'ml-6 pl-6 border-l border-white/20' : ''}`}>
                {/* header kategori + garis panjang */}
                <div className="flex items-center gap-4 h-8 pr-6">
                  <span className="text-base md:text-xl text-white/90 whitespace-nowrap">{category.name}</span>
                  <span className="flex-1 min-w-10 h-px bg-white/40" />
                </div>

                <div className="flex items-end gap-1.5 pt-9 pb-3 pr-6">
                  {category.items.map(({ project: item, index }) => {
                    const isActive = index === activeIndex;
                    return (
                      <Fragment key={item.id}>
                        {Array.from({ length: FILLERS }, (_, k) => (
                          <span key={k} className={`${styles.panel} ${styles.filler}`} aria-hidden />
                        ))}

                        <button
                          ref={(el) => { groupRefs.current[index] = el; }}
                          onClick={() => onGroupClick(index)}
                          aria-label={item.title}
                          aria-pressed={isActive}
                          className={`${styles.group} ${isActive ? styles.active : ''} relative isolate flex items-end gap-1.5 px-1 focus:outline-none focus-visible:ring-1 focus-visible:ring-white/70`}
                        >
                          {/* label nama project di atas kelompok panel */}
                          <span
                            className={`absolute bottom-full mb-2 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 text-[11px] md:text-xs transition ${
                              isActive ? `${isError ? 'bg-[#9a2c3f]/90' : 'bg-[#46588f]/90'} text-white` : 'text-white/80'
                            }`}
                          >
                            {shortTitle(item.title)}
                            {isActive && (
                              <span className="absolute left-1/2 top-full -translate-x-1/2 border-x-4 border-x-transparent border-t-[5px] border-t-white" />
                            )}
                          </span>

                          {[0, 1, 2, 3].map((k) => (
                            <span key={k} className={`${styles.panel} ${styles.groupPanel} ${k === 1 ? styles.tab : ''}`} />
                          ))}

                          {isActive && (
                            <>
                              <span className={`absolute -inset-6 -z-10 ${isError ? 'bg-[radial-gradient(circle,rgba(255,80,100,0.4),transparent_65%)]' : 'bg-[radial-gradient(circle,rgba(125,211,252,0.35),transparent_65%)]'} pointer-events-none`} />
                              <Folder className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 fill-white text-white ${isError ? 'drop-shadow-[0_0_10px_rgba(255,80,100,0.95)]' : 'drop-shadow-[0_0_10px_rgba(125,211,252,0.9)]'} pointer-events-none`} />
                              {SPARKS.map((spark, s) => (
                                <span key={s} className={styles.spark} style={{ left: spark.left, bottom: '20%', animationDelay: `${spark.delay}s` }} />
                              ))}
                            </>
                          )}
                        </button>
                      </Fragment>
                    );
                  })}
                  {Array.from({ length: FILLERS }, (_, k) => (
                    <span key={k} className={`${styles.panel} ${styles.filler}`} aria-hidden />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* progress bar: persen di kiri, sisanya garis diagonal. warna isinya abu -> biru -> merah error.
            pas mode error bar-nya gemeter sebentar-sebentar, di 100% lebih sering + kenceng.
            gaya hologramnya di .holoBar/.holoPercent/.holoFill, warnanya dikirim lewat --bar */}
        <div
          className={`${styles.holoBar} relative flex h-7 md:h-8 bg-[#070b1d]/50 ${isError ? (percent === 100 ? styles.shakeHard : styles.shake) : ''}`}
          style={{ '--bar': barColor(percent) } as React.CSSProperties}
        >
          <div className={`${styles.holoPercent} relative w-16 md:w-20 shrink-0 flex items-center justify-center text-lg md:text-2xl font-semibold`}>
            {percent}%
            {/* label [ERROR] kedip pelan di bawah kotak persen pas udah mentok 100% */}
            {percent === 100 && (
              <span className={`${styles.errorTag} absolute left-0 top-full mt-1.5 px-1 text-[10px] md:text-[11px] font-bold tracking-widest text-[#ff6b7a]`}>[ERROR]</span>
            )}
          </div>
          <div className={`relative flex-1 ${styles.hatch}`}>
            <div className={`${styles.holoFill} absolute inset-y-0 left-0 transition-[width] duration-500`} style={{ width: `${percent}%` }} />
          </div>
        </div>

        {/* garis kursor dari bawah project aktif nembus progress bar, + segitiga di bawahnya */}
        <div className={`absolute left-1/2 md:left-[22%] top-42 md:top-48 bottom-0 w-px transition-colors duration-500 ${isError ? 'bg-[#ff6b7a]' : 'bg-white/80'} pointer-events-none`} />
        <div className={`absolute left-1/2 md:left-[22%] top-full mt-0.5 -translate-x-1/2 border-x-[7px] border-x-transparent border-b-[9px] ${isError ? 'border-b-[#ff6b7a]' : 'border-b-white'} pointer-events-none`} />
      </div>

      {/* --- PANEL BAWAH: tree kiri + detail kanan --- */}
      <div className="relative flex-1 min-h-0 grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-3 md:gap-4 p-3 md:p-5 pt-6 md:pt-7">
        <nav className="flex flex-col min-h-0 overflow-y-auto p-3 md:p-4 border border-white/25 bg-[#141c45]/35 backdrop-blur-sm" aria-label="Project sections">
          {/* judul ditengahin vertikal: tinggi tetap + teks dipangkas ke tinggi huruf (text-box), py-1 biar ekor huruf y/p nggak kepotong truncate */}
          {/* kotak judul gaya hologram (biru, merah pas error), efeknya di .holo.
              shrink-0: di layar pendek isi nav kepenuhan, dulu kotak ini yang kegencet (jadi tipis cuma di project yang section-nya 4).
              sekarang gak ada yang kegencet, kalo tetep gak muat nav-nya yang di-scroll */}
          <div className={`${styles.holo} shrink-0 flex items-center h-10 md:h-11 px-4 text-sm md:text-base font-semibold`}>
            <span className="relative z-1 block min-w-0 truncate py-1 [text-box:trim-both_cap_alphabetic]">{project.title}</span>
          </div>
          <div className="ml-4 mt-2 pl-3 border-l-2 border-white/35 flex flex-col gap-0.5">
            {sections.map((id) => (
              <button
                key={id}
                onClick={() => setSection(id)}
                className={`text-left px-2 py-1.5 md:short:py-1 text-sm transition ${
                  id === section ? 'bg-white/10 text-white font-semibold' : 'text-white/70 hover:text-white'
                }`}
              >
                {SECTION_LABEL[id]}
              </button>
            ))}
          </div>

          {/* layar pendek (md:short): jarak tombol section + navigasi dirapetin biar 4 section muat tanpa scroll */}
          <div className="shrink-0 mt-auto pt-4 md:short:pt-2 flex justify-between text-xs uppercase tracking-wider">
            <button
              onClick={() => goTo(activeIndex - 1)}
              disabled={activeIndex === 0}
              className="flex items-center gap-1 px-2 py-1 text-white/80 hover:text-white disabled:opacity-30 transition"
            >
              <ChevronLeft className="w-4 h-4" /> Previous
            </button>
            <button
              onClick={() => goTo(activeIndex + 1)}
              disabled={activeIndex === projects.length - 1}
              className="flex items-center gap-1 px-2 py-1 text-white/80 hover:text-white disabled:opacity-30 transition"
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </nav>

        <section className="flex flex-col min-h-70 md:min-h-0 p-3 md:p-4 border border-white/25 bg-[#141c45]/35 backdrop-blur-sm">
          <div className="flex items-center gap-2 text-base md:text-lg">
            <CirclePlus className="w-4 h-4 text-white/70" />
            <span>{SECTION_LABEL[section]}</span>
            <span className="flex-1 h-px ml-2 bg-white/40" />
          </div>
          {/* gallery dapet seluruh kotak (tanpa padding & scroll), bagian lain pake padding biasa */}
          <div
            className={`relative mt-3 flex-1 min-h-0 border border-white/20 bg-[#0b1233]/45 ${styles.scan} ${
              section === 'gallery' ? 'overflow-hidden p-1' : 'overflow-y-auto p-4'
            }`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`${project.id}-${section}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="h-full"
              >
                <SectionContent
                  project={project}
                  section={section}
                  imageIndex={imageIndex}
                  onImageChange={setImageIndex}
                  onOpenViewer={() => setIsViewerOpen(true)}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </section>
      </div>

      <AnimatePresence>
        {isViewerOpen && project.images.length > 0 && (
          <ImageViewer
            title={shortTitle(project.title)}
            images={project.images}
            index={imageIndex}
            onChange={setImageIndex}
            onClose={closeViewer}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
