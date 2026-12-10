'use client';

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'framer-motion';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { Gift } from 'lucide-react';
import Preloader from '@/components/Preloader';
import DesktopMenu, { apps } from '@/components/DesktopMenu';
import MonitorFrame from '@/components/MonitorFrame';
import ScreenParticles from '@/components/ScreenParticles';
import RealTimeClock from '@/components/RealTimeClock';
import SystemWindow from '@/components/SystemWindow';
import EpilogueText from '@/components/EpilogueText';
import MusicPlayer from '@/components/MusicPlayer';
import HubCover, { Backdrop, type HubMode } from '@/components/HubCover';
import BookMode, { FIRST_SECTION, type BookSection } from '@/components/BookMode';
import { WallpaperProvider, useWallpaper } from '@/context/WallpaperContext';
// cuma tipe, jadi gak ikut nge-bundle ConstellationApp ke halaman utama (app-nya tetep di-load dinamis)
import type { MapView } from '@/components/ConstellationApp';

// keadaan peta Constellation yang dibawa pas pindah ke Projects, buat dipulihin pas balik
type MapReturn = { tech: string; view: MapView };

const ProfileApp = dynamic(() => import('@/components/ProfileApp'));
const ExperienceApp = dynamic(() => import('@/components/ExperienceApp'));
const ProjectsApp = dynamic(() => import('@/components/ProjectsApp'));
const ConstellationApp = dynamic(() => import('@/components/ConstellationApp'));
const ResumeApp = dynamic(() => import('@/components/ResumeApp'));
const ContactApp = dynamic(() => import('@/components/ContactApp'));
const WallpaperApp = dynamic(() => import('@/components/WallpaperApp'));
const ColophonPanel = dynamic(() => import('@/components/ColophonPanel'));

// lapisan layar penuh (hub + mode buku) pas pindah mode (11c). custom = layar tujuan.
// hub -> buku: hub nunggu 0.25 detik (mode buku di bawahnya keburu muncul) baru memudar.
// buku -> hub: buku nunggu sampe hub (di atasnya) nutup penuh, baru ilang. ke meja: langsung pudar
const overlayVariants: Variants = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { duration: 0.35 } },
  // reduce = reduced motion: fade singkat tanpa jeda
  leave: ({ to, reduce }: { to: string; reduce: boolean | null }) => ({
    opacity: 0,
    transition: reduce ? { duration: 0.2 } : { duration: 0.4, delay: to === 'book' ? 0.25 : to === 'hub' ? 0.4 : 0 },
  }),
};

// app yang tampilannya buku, animasi bukanya kayak sampul kebuka. sisanya app OS, animasinya glitch
const BOOK_APPS = ['profile', 'experience', 'resume'];

const GlobalWallpaper = () => {
  const { isWallpaperEnabled, activeWallpaper, isVideoPlaying } = useWallpaper();
  const showWallpaper = isWallpaperEnabled && !isVideoPlaying;

  return (
    <AnimatePresence>
      {showWallpaper && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.25 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 z-2 pointer-events-none mix-blend-screen"
        >
          {/* Image Next.js buat nampilin wallpaper 4K yang udah di-compress */}
          <Image
            src={activeWallpaper}
            alt="System Background"
            fill
            priority
            className="object-cover"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const HologramGlitchOverlay = () => {
  return (
    <div className="absolute inset-0 z-5 pointer-events-none overflow-hidden mix-blend-screen">
      <motion.div
        className="absolute inset-0 bg-indigo-500/5 mix-blend-overlay"
        animate={{
          opacity: [0, 0.05, 0, 0.1, 0, 0, 0.08, 0],
          scale: [1, 1.01, 1, 1, 1.02, 1, 1, 1]
        }}
        transition={{ duration: 3, repeat: Infinity, times: [0, 0.1, 0.2, 0.3, 0.8, 0.85, 0.9, 1], ease: "linear" }}
      />
      <motion.div
        className="absolute left-0 right-0 h-8 bg-indigo-400/10 blur-sm"
        animate={{ y: ["-10vh", "110vh"] }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear", delay: 2 }}
      />
    </div>
  );
};

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  // layar yang lagi tampil: hub sampul buku (selalu pertama abis loader) atau salah satu mode (ADR 0002)
  const [screen, setScreen] = useState<'hub' | HubMode>('hub');
  // halaman terakhir yang dibaca di mode buku (+ arah gesernya), disimpen di sini biar keinget pas bolak-balik ke hub
  const [book, setBook] = useState<{ section: BookSection; dir: 1 | -1 }>({ section: FIRST_SECTION, dir: 1 });
  const [activeApp, setActiveApp] = useState<string | null>(null);
  // panel Colophon dari tombol Author's Reward
  const [isColophonOpen, setIsColophonOpen] = useState(false);
  const [isChecking, setIsChecking] = useState(true);
  // wadah video background di dalam layar monitor, diisi lewat callback ref terus dikirim ke MusicPlayer
  const [videoContainer, setVideoContainer] = useState<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      const hasSeenIntro = sessionStorage.getItem('hasSeenIntro');
      if (hasSeenIntro) {
        setIsLoading(false);
      }
    } catch {
      console.warn("Akses sessionStorage diblokir oleh browser.");
    } finally {
      setIsChecking(false);
    }
  }, []);

  // useCallback biar timer Preloader gak ke-reset tiap Home render ulang
  const handlePreloaderComplete = useCallback(() => {
    try { sessionStorage.setItem('hasSeenIntro', 'true'); } catch {}
    setIsLoading(false);
  }, []);

  // Projects yang dibuka dari Constellation.exe: project tujuannya + keadaan peta (tech kepilih, zoom, geseran).
  // selama ini keisi, ↩/Esc di Projects balik ke peta (bukan ke desktop)
  const [mapLink, setMapLink] = useState<({ projectId: string } & MapReturn) | null>(null);
  // keadaan peta yang dipulihin pas peta kebuka lagi abis balik dari Projects
  const [mapReturn, setMapReturn] = useState<MapReturn | null>(null);

  // buka app dari desktop = mulai bersih, gak bawa sisa sambungan peta <-> Projects
  const openApp = useCallback((id: string) => {
    setMapLink(null);
    setMapReturn(null);
    setActiveApp(id);
  }, []);

  const closeApp = useCallback(() => {
    if (activeApp === 'projects' && mapLink) {
      setMapReturn({ tech: mapLink.tech, view: mapLink.view });
      setMapLink(null);
      setActiveApp('constellation');
      return;
    }
    setActiveApp(null);
  }, [activeApp, mapLink]);

  const openProjectFromMap = useCallback((projectId: string, tech: string, view: MapView) => {
    setMapLink({ projectId, tech, view });
    setActiveApp('projects');
  }, []);

  const closeColophon = useCallback(() => setIsColophonOpen(false), []);

  // balik ke sampul buku. kalo ada app kebuka (logo diklik dari dalem app), app-nya sekalian ditutup
  const backToHub = useCallback(() => {
    setActiveApp(null);
    setMapLink(null);
    setMapReturn(null);
    setScreen('hub');
  }, []);

  const turnPage = useCallback((section: BookSection, dir: 1 | -1) => setBook({ section, dir }), []);

  // link di Afterword: pindah ke meja terus buka app-nya. ditutup = balik ke desktop (bukan ke buku).
  // app-nya nunggu monitor nyala dulu (11c), biar animasi nyala + buka window gak numpuk. reduced motion = langsung
  const reduceMotion = useReducedMotion();
  const openFromBook = useCallback((id: string) => {
    setScreen('os');
    if (reduceMotion) openApp(id);
    else setTimeout(() => openApp(id), 450);
  }, [openApp, reduceMotion]);

  // Esc di desktop / mode buku (gak ada app / Colophon kebuka) = balik ke sampul, sama kayak klik logo kiri atas.
  // pas ada app kebuka, Esc-nya diurus SystemWindow (effect ini gak kepasang)
  useEffect(() => {
    if (screen === 'hub' || activeApp || isColophonOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') backToHub();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [screen, activeApp, isColophonOpen, backToHub]);

  const activeTitle = apps.find((app) => app.id === activeApp)?.name ?? 'System.exe';
  const screenTitle = screen === 'os' ? "The Author's Desk" : 'A Story About Tomorrow, Dedicated to You';

  if (isChecking) {
    return <main className="w-full h-screen bg-slate-900"></main>;
  }

  return (
    <WallpaperProvider>
      <main className="relative w-full h-dvh overflow-hidden bg-[#060918] text-slate-100 font-sans select-none">

        <AnimatePresence>
          {isLoading && <Preloader onComplete={handlePreloaderComplete} />}
        </AnimatePresence>

        {!isLoading && (
          // pas hub / mode buku nutupin layar, monitor di belakangnya di-inert biar gak bisa ke-Tab / kebaca screen reader
          <div inert={screen !== 'os'}>
            <MonitorFrame
              title={activeApp ? activeTitle : screenTitle}
              isAppOpen={activeApp !== null}
              onBack={closeApp}
              onReward={() => setIsColophonOpen(true)}
              onHome={screen === 'hub' ? undefined : backToHub}
              poweredOn={screen === 'os'}
            >
              {/* --- LAYAR: pemandangan malam yang sama kayak hub (langit, gunung, jembatan runtuh, kelopak, lantai air),
                     ref: desktop "Melampaui Mitologi" isinya pemandangan hub di dalem monitor. digelapin dikit biar ikon kebaca.
                     (dulu: gradasi ungu + tekstur stardust dari transparenttextures.com, situs luar) --- */}
              <div className="absolute inset-0 z-0 [--horizon:64%]">
                <Backdrop />
                <div className="absolute inset-0 bg-[#070512]/35" />
              </div>

              <GlobalWallpaper />

              {/* video background dari MusicPlayer masuk ke sini */}
              <div ref={setVideoContainer} className="absolute inset-0 z-1 pointer-events-none mix-blend-screen"></div>

              <ScreenParticles />
              <HologramGlitchOverlay />

              {/* --- ISI DESKTOP --- */}
              <div className="relative z-10 h-full flex flex-col">
                {/* cadangan kalo layar pendek banget: masih bisa di-scroll, tapi scrollbar-nya disembunyiin */}
                <div className="flex-1 min-h-0 overflow-y-auto flex flex-col [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

                  <div className="flex-1 flex items-center justify-center px-4 py-6 short:py-3">
                    <DesktopMenu onOpenApp={openApp} />
                  </div>

                  <motion.div
                    className="px-4 pb-3 pointer-events-none"
                    animate={{ opacity: [1, 0.8, 1, 1, 0.9, 1] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  >
                    <EpilogueText />
                  </motion.div>
                </div>

                {/* --- BAR BAWAH: kiri dikosongin buat tombol Author's Reward, kanan "tray": music player | jam --- */}
                <div className="shrink-0 flex items-center gap-3 px-3 md:pl-14 md:pr-5 py-2 min-h-14 border-t border-white/15 bg-[#070512]/40 backdrop-blur-sm">
                  {/* versi HP dari tombol Author's Reward (tombol bulatnya cuma muncul di layar lebar) */}
                  <button
                    type="button"
                    onClick={() => setIsColophonOpen(true)}
                    // before = area tap tak keliatan, 30px -> 44px tanpa ngubah tampilan (11c-2)
                    className="md:hidden relative shrink-0 p-1.5 rounded-full border border-[#7aa2ff]/70 text-white before:absolute before:-inset-[7px] before:rounded-full"
                    aria-label="Author's Reward"
                  >
                    <Gift className="w-4 h-4" strokeWidth={1.5} />
                  </button>

                  <div className="ml-auto flex-1 min-w-0 flex items-center justify-end gap-3 md:gap-4">
                    <div className="flex-1 min-w-0 max-w-xs">
                      <MusicPlayer videoContainer={videoContainer} />
                    </div>
                    <span className="shrink-0 w-px h-8 bg-white/20" aria-hidden />
                    <RealTimeClock />
                  </div>
                </div>
              </div>

              <AnimatePresence>
                {activeApp && (
                  // key = id app: pindah app langsung (peta <-> Projects) ikut muter animasi tutup + buka window
                  <SystemWindow key={activeApp} title={activeTitle} variant={BOOK_APPS.includes(activeApp) ? 'book' : 'os'} onClose={closeApp}>
                    {activeApp === 'profile' && <ProfileApp />}
                    {activeApp === 'experience' && <ExperienceApp />}
                    {activeApp === 'projects' && <ProjectsApp initialProjectId={mapLink?.projectId} />}
                    {activeApp === 'constellation' && <ConstellationApp initialTech={mapReturn?.tech} initialView={mapReturn?.view} onOpenProject={openProjectFromMap} />}
                    {activeApp === 'resume' && <ResumeApp />}
                    {activeApp === 'contact' && <ContactApp />}
                    {activeApp === 'wallpaper' && <WallpaperApp />}
                  </SystemWindow>
                )}
              </AnimatePresence>

              <AnimatePresence>
                {isColophonOpen && screen === 'os' && <ColophonPanel onClose={closeColophon} />}
              </AnimatePresence>
            </MonitorFrame>
          </div>
        )}

        {/* hub sampul buku: lapisan layar penuh di atas monitor (ADR 0002). monitor tetep ke-mount di belakang,
            jadi musik yang lagi diputer gak putus. animasi keluarnya (buku kebuka / pudar) dimainin HubCover dulu,
            abis itu lapisan ini memudar. balik ke hub = memudar masuk + bukunya "mendarat" (11c) */}
        {/* custom = layar tujuan, dibaca varian exit di bawah. hub z-50 (di atas mode buku): pas ke buku,
            hub nunggu bentar sampe halaman buku di bawahnya udah muncul, baru memudar. kalo dua-duanya
            setengah tembus barengan, monitor di belakang sempet keliatan */}
        <AnimatePresence custom={{ to: screen, reduce: reduceMotion }}>
          {!isLoading && screen === 'hub' && (
            <motion.div
              key="hub"
              className="fixed inset-0 z-50"
              custom={{ to: screen, reduce: reduceMotion }}
              variants={overlayVariants}
              initial="hidden"
              animate="shown"
              exit="leave"
            >
              <HubCover onSelect={setScreen} onReward={() => setIsColophonOpen(true)} />
              <AnimatePresence>
                {isColophonOpen && <ColophonPanel onClose={closeColophon} />}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        {/* mode buku: lapisan layar penuh juga, sama kayak hub (monitor + musik tetep jalan di belakang) */}
        <AnimatePresence custom={{ to: screen, reduce: reduceMotion }}>
          {!isLoading && screen === 'book' && (
            <motion.div
              key="book"
              className="fixed inset-0 z-40"
              custom={{ to: screen, reduce: reduceMotion }}
              variants={overlayVariants}
              initial="hidden"
              animate="shown"
              exit="leave"
            >
              <BookMode
                section={book.section}
                dir={book.dir}
                onSectionChange={turnPage}
                onHome={backToHub}
                onDesk={() => setScreen('os')}
                onOpenApp={openFromBook}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </WallpaperProvider>
  );
}
