'use client';

import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Play, Pause, SkipForward, Disc, Clapperboard } from 'lucide-react';
import { playlist } from '@/data/song';
import { useWallpaper } from '@/context/WallpaperContext';

// videoContainer = elemen di dalam layar monitor tempat video background ditaruh (dikirim dari page)
export default function MusicPlayer({ videoContainer }: { videoContainer: HTMLElement | null }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const portalNode = videoContainer;

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const { setIsVideoPlaying } = useWallpaper();

  // judul kepanjangan = geser pelan bolak-balik (marquee). shift = berapa px judul yang kepotong
  const titleBoxRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLSpanElement | null>(null);
  const [titleShift, setTitleShift] = useState(0);

  // diukur ulang tiap ukuran kotak/judul berubah (ganti lagu = lebar judul berubah, jadi ikut keukur)
  useEffect(() => {
    const box = titleBoxRef.current;
    const text = titleRef.current;
    if (!box || !text) return;
    const observer = new ResizeObserver(() => setTitleShift(Math.max(0, text.scrollWidth - box.clientWidth)));
    observer.observe(box);
    observer.observe(text);
    return () => observer.disconnect();
  }, []);

  /**
   * Syncs video playing state with the global wallpaper context.
   * Disables wallpaper if a song with an associated video is currently playing.
   */
  useEffect(() => {
    const currentSongHasVideo = !!playlist[currentSongIndex].video;
    setIsVideoPlaying(isPlaying && currentSongHasVideo);
  }, [isPlaying, currentSongIndex, setIsVideoPlaying]);
  // -------------------------------------

  const togglePlay = () => {
    if (audioRef.current) {
      if (audioRef.current.paused) {
        audioRef.current.play().catch(e => console.log("Gagal memutar audio:", e));
      } else {
        audioRef.current.pause();
      }
    }
  };

  const nextSong = () => {
    const nextIndex = (currentSongIndex + 1) % playlist.length;
    setCurrentSongIndex(nextIndex);
    setIsPlaying(true); 
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.src = playlist[currentSongIndex].src;
      audioRef.current.load();
      
      if (isPlaying) {
        audioRef.current.play().catch(() => {});
      }

      if ('mediaSession' in navigator) {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: playlist[currentSongIndex].title,
          artist: 'HOYO-MIX • Yuriku\'s Playlist',
          artwork: [
            { src: playlist[currentSongIndex].artwork || '/phonograph-cover.png', type: 'image/png' }
          ]
        });

        navigator.mediaSession.setActionHandler('play', () => audioRef.current?.play());
        navigator.mediaSession.setActionHandler('pause', () => audioRef.current?.pause());
        navigator.mediaSession.setActionHandler('nexttrack', nextSong);
      }
    }
  }, [currentSongIndex]);

  useEffect(() => {
    if (videoRef.current && playlist[currentSongIndex].video) {
      videoRef.current.src = playlist[currentSongIndex].video;
      videoRef.current.load();
      if (isPlaying) {
        videoRef.current.play().catch(() => {}); 
      }
    }
  }, [currentSongIndex, portalNode]); 

  return (
    <>
      {/* TELEPORTASI VIDEO KOSMIK */}
      {portalNode && playlist[currentSongIndex].video ? createPortal(
        <video
          ref={videoRef}
          loop
          muted
          playsInline
          className={`absolute inset-0 w-full h-full object-cover scale-[1.35] transition-opacity duration-1000 ${
            isPlaying ? 'opacity-15' : 'opacity-0'
          }`}
        />,
        portalNode
      ) : null}

      {/* MUSIC PLAYER: versi "tray" tanpa kotak, warnanya ikut ikon desktop (putih + periwinkle) */}
      <div className="relative z-10 w-full flex items-center gap-2.5 font-mono">
        <Disc
          className={`w-5 h-5 shrink-0 text-[#8fa6ff] ${isPlaying ? 'motion-safe:animate-[spin_3s_linear_infinite]' : ''}`}
          strokeWidth={1.5}
          aria-hidden
        />

        {/* lagu yang ada video PV-nya ditandain ikon film (gantiin awalan "[VID]" yang dulu ada di judul) */}
        {playlist[currentSongIndex].video && (
          <Clapperboard className="w-3.5 h-3.5 shrink-0 -mr-1 text-[#8fa6ff]/80" strokeWidth={1.75} aria-label="Music video" role="img" />
        )}

        {/* judul lagu: kalo kepanjangan geser pelan bolak-balik, pinggirnya dipudarin. reduced motion = dipotong "..." aja */}
        <div
          ref={titleBoxRef}
          className={`flex-1 min-w-0 overflow-hidden ${titleShift > 0 ? 'motion-safe:mask-[linear-gradient(90deg,transparent,black_6px,black_calc(100%-14px),transparent)]' : ''}`}
          title={`${playlist[currentSongIndex].video ? 'Music video: ' : ''}${playlist[currentSongIndex].title}`}
        >
          <span
            ref={titleRef}
            className={`inline-block whitespace-nowrap text-xs md:text-sm text-white/90 ${titleShift > 0 ? 'motion-safe:animate-[marquee_ease-in-out_infinite_alternate] motion-reduce:block motion-reduce:truncate' : ''}`}
            style={titleShift > 0 ? ({ '--marquee-shift': `-${titleShift}px`, animationDuration: `${Math.max(6, titleShift / 20)}s` } as React.CSSProperties) : undefined}
          >
            {playlist[currentSongIndex].title}
          </span>
        </div>

        <button
          onClick={togglePlay}
          // HP: area tap diperluas lewat before (32 -> 44px), tampilannya tetep
          className="relative mobile:before:absolute mobile:before:-inset-1.5 mobile:before:rounded-full shrink-0 w-8 h-8 rounded-full border border-white/35 flex items-center justify-center text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#8fa6ff]"
          aria-label={isPlaying ? 'Pause' : 'Play'}
          title={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
        </button>
        <button
          onClick={nextSong}
          // HP: padding gede + margin minus = kotak tap 44px tanpa geser layout; margin kiri cuma -4px biar gak tabrakan sama area tap Play
          className="shrink-0 p-1 mobile:p-3.5 mobile:-m-2.5 mobile:ml-[-4px] text-white/55 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#8fa6ff] rounded-sm"
          aria-label="Next track"
          title="Next track"
        >
          <SkipForward className="w-4 h-4" />
        </button>

        {/* AUDIO ENGINE */}
        <audio 
          ref={audioRef} 
          preload="none" 
          onPlay={() => {
            setIsPlaying(true);
            if (videoRef.current) {
              videoRef.current.currentTime = audioRef.current?.currentTime || 0;
              
              const playPromise = videoRef.current.play();
              if (playPromise !== undefined) playPromise.catch(() => {});
            }
          }}
          onPause={() => {
            setIsPlaying(false);
            if (videoRef.current) {
              videoRef.current.pause();
            }
          }}
          onEnded={nextSong}
        />
      </div>
    </>
  );
}