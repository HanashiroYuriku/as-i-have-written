'use client';

import { motion, Variants } from 'framer-motion';
import { ChroniclesIcon, ConstellationIcon, ContactIcon, DisplayIcon, ProfileIcon, ProjectsIcon, ResumeIcon } from './DesktopIcons';
import type { AppId } from '@/lib/routes';

// satu-satunya sumber nama app: dipake ikon desktop + breadcrumb di MonitorFrame.
// hint = keterangan fungsi app di bawah nama (biar pengunjung tau Transmission.exe itu kontak, dst)
export const apps: { id: AppId; name: string; hint: string; icon: typeof ProfileIcon }[] = [
  { id: 'profile', name: 'Dionisius.exe', hint: 'about me', icon: ProfileIcon },
  { id: 'experience', name: 'Chronicles.exe', hint: 'experience', icon: ChroniclesIcon },
  { id: 'projects', name: 'Projects.wav', hint: 'projects', icon: ProjectsIcon },
  { id: 'constellation', name: 'Constellation.exe', hint: 'skills', icon: ConstellationIcon },
  { id: 'resume', name: 'CV-Resume.exe', hint: 'resume', icon: ResumeIcon },
  { id: 'contact', name: 'Transmission.exe', hint: 'contact', icon: ContactIcon },
  { id: 'wallpaper', name: 'Display.exe', hint: 'wallpaper', icon: DisplayIcon },
];

// ikon muncul satu-satu
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 220, damping: 20 } },
};

interface DesktopMenuProps {
  onOpenApp: (appId: AppId) => void;
}

export default function DesktopMenu({ onOpenApp }: DesktopMenuProps) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      // layar lebar: 4 ikon di atas + 3 di bawah. gridnya 8 kolom, tiap ikon makan 2 kolom,
      // ikon ke-5 mulai di kolom 2 biar baris bawah ketengah. HP landscape ikut pola ini juga (dulu 6+1).
      // HP portrait tetep 2 kolom, ikon terakhir yang sendirian ditaruh di tengah
      className="grid grid-cols-2 phone-land:grid-cols-8 phone-land:gap-x-6 md:grid-cols-8 gap-x-10 gap-y-6 md:gap-x-6 lg:gap-x-12 md:gap-y-10 md:short:gap-y-5"
    >
      {apps.map((app, i) => (
        <motion.button
          key={app.id}
          variants={itemVariants}
          whileTap={{ scale: 0.95 }}
          onClick={() => onOpenApp(app.id)}
          className={`flex flex-col items-center gap-2 md:gap-3 phone-land:col-span-2 md:col-span-2 ${i === 4 ? 'phone-land:col-start-2 md:col-start-2' : ''} ${i === apps.length - 1 && apps.length % 2 === 1 ? 'col-span-2' : ''} group focus:outline-none`}
        >
          {/* kotak ikon: gelap transparan, sedikit lebih terang di atas, tanpa garis tepi */}
          <div className="w-20 h-20 md:w-32 md:h-32 md:short:w-20 md:short:h-20 rounded-lg bg-linear-to-b from-[#3b4072]/80 to-[#20234a]/80 backdrop-blur-sm flex items-center justify-center shadow-[0_6px_18px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-300 group-hover:from-[#4a5090]/85 group-hover:to-[#2a2e5e]/85 group-hover:shadow-[0_0_22px_rgba(143,166,255,0.5)] group-focus-visible:ring-2 group-focus-visible:ring-[#8fa6ff]">
            <app.icon className="w-12 h-12 md:w-20 md:h-20 md:short:w-12 md:short:h-12 drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:scale-110" />
          </div>

          <span className="font-mono text-xs md:text-base md:short:text-sm font-medium text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)] text-center leading-tight">
            {app.name}
          </span>

          {/* keterangan fungsi: cuma disembunyiin di layar lebar yang pake mouse (muncul pas hover/fokus).
              di HP + tablet layar sentuh selalu keliatan, soalnya gak ada hover.
              tempatnya selalu disediain (cuma opacity yang berubah) biar ikon gak lompat */}
          <span className="-mt-1 md:-mt-2 font-mono text-[10px] md:text-xs tracking-wide text-[#8fa6ff]/80 transition-opacity duration-300 md:pointer-fine:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100">
            <span aria-hidden>{'// '}</span>
            {app.hint}
          </span>
        </motion.button>
      ))}
    </motion.div>
  );
}
