'use client';

import Image from 'next/image';
import { ExternalLink } from 'lucide-react';
import { useWallpaper } from '@/context/WallpaperContext';
import { wallpapers } from '@/data/wallpaper';
import { GlassBlock, GlassPanel, glassRow } from './GlassPanel';

// Display: pilih wallpaper + nyalain/matiin. latar panelnya wallpaper aktif yang di-blur, jadi kerasa langsung
export default function WallpaperApp() {
  const { isWallpaperEnabled, setIsWallpaperEnabled, activeWallpaper, setActiveWallpaper } = useWallpaper();

  const backdrop = isWallpaperEnabled ? (
    <>
      <Image src={activeWallpaper} alt="" fill sizes="100vw" className="object-cover scale-110 blur-md opacity-70" />
      <div className="absolute inset-0 bg-[#141432]/45" />
    </>
  ) : undefined;

  return (
    <GlassPanel className="font-mono" title="Display" subtitle="Choose what lies behind the pages." backdrop={backdrop}>
      <div className="max-w-3xl mx-auto pt-2">
        <GlassBlock heading="System wallpaper">
          {/* tombol on/off pakai role switch biar kebaca screen reader */}
          <button type="button" role="switch" aria-checked={isWallpaperEnabled} onClick={() => setIsWallpaperEnabled(!isWallpaperEnabled)} className={glassRow(isWallpaperEnabled)}>
            <span className="font-mono text-white/40 text-xs" aria-hidden>&gt;&gt;&gt;</span>
            <span className="flex-1 text-sm md:text-base">{isWallpaperEnabled ? 'Wallpaper is on' : 'Wallpaper is off'}</span>
            <span className={`relative w-11 h-6 rounded-full border border-white/50 transition-colors ${isWallpaperEnabled ? 'bg-white/35' : 'bg-white/5'}`} aria-hidden>
              <span className={`absolute top-0.5 left-0.5 w-4.5 h-4.5 rounded-full bg-white shadow transition-transform ${isWallpaperEnabled ? 'translate-x-5' : ''}`} />
            </span>
          </button>
        </GlassBlock>

        <GlassBlock heading="Choose a wallpaper" last>
          <div className={`grid grid-cols-2 sm:grid-cols-3 gap-3 transition-opacity ${isWallpaperEnabled ? '' : 'opacity-35 pointer-events-none grayscale'}`}>
            {wallpapers.map((wp) => {
              const isActive = activeWallpaper === wp.src;
              return (
                <div key={wp.id} className={`group relative border p-1 transition-colors ${isActive ? 'border-white/80 bg-white/12' : 'border-white/15 hover:border-white/50'}`}>
                  <button type="button" onClick={() => setActiveWallpaper(wp.src)} className="relative block w-full aspect-video overflow-hidden" aria-pressed={isActive} aria-label={`Use wallpaper ${wp.name}`}>
                    <Image src={wp.src} alt="" fill sizes="(min-width: 768px) 30vw, 45vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  </button>
                  <div className="flex items-center gap-1.5 px-1 pt-1.5 pb-0.5">
                    <span className="font-mono text-[10px] text-white/40" aria-hidden>{isActive ? '▶' : '>'}</span>
                    <span className="flex-1 min-w-0 truncate text-xs text-white/85">{wp.name}</span>
                    {wp.sourceUrl && (
                      <a href={wp.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white transition-colors" aria-label={`Original source of ${wp.name}`}>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </GlassBlock>
      </div>
    </GlassPanel>
  );
}
