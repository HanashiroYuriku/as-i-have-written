'use client';

import { motion, Variants } from 'framer-motion';
import { User, Compass, FolderKanban, FileText, Mail, Monitor } from 'lucide-react';

// satu-satunya sumber nama app: dipake ikon desktop + breadcrumb di MonitorFrame
export const apps = [
  { id: 'profile', name: 'Dionisius.exe', icon: User },
  { id: 'experience', name: 'Chronicles.exe', icon: Compass },
  { id: 'projects', name: 'Projects.wav', icon: FolderKanban },
  { id: 'resume', name: 'CV-Resume.exe', icon: FileText },
  { id: 'contact', name: 'Transmission.exe', icon: Mail },
  { id: 'wallpaper', name: 'Display.exe', icon: Monitor },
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
  onOpenApp: (appId: string) => void;
}

export default function DesktopMenu({ onOpenApp }: DesktopMenuProps) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="grid grid-cols-2 md:grid-cols-3 gap-x-10 gap-y-6 md:gap-x-24 md:gap-y-10 md:short:gap-y-5"
    >
      {apps.map((app) => (
        <motion.button
          key={app.id}
          variants={itemVariants}
          whileTap={{ scale: 0.95 }}
          onClick={() => onOpenApp(app.id)}
          className="flex flex-col items-center gap-2 md:gap-3 group focus:outline-none"
        >
          {/* kotak ikon flat gelap kayak di game */}
          <div className="w-20 h-20 md:w-26 md:h-26 md:short:w-20 md:short:h-20 rounded-md bg-[#151530]/75 border border-white/10 backdrop-blur-sm flex items-center justify-center shadow-[0_4px_18px_rgba(0,0,0,0.35)] transition-all duration-300 group-hover:bg-[#25255a]/80 group-hover:border-indigo-200/50 group-hover:shadow-[0_0_22px_rgba(165,180,252,0.45)] group-focus-visible:border-indigo-200">
            <app.icon className="w-10 h-10 md:w-12 md:h-12 md:short:w-10 md:short:h-10 text-[#dbe4ff] transition-transform duration-300 group-hover:scale-110" strokeWidth={1.5} />
          </div>

          <span className="text-sm md:text-base font-medium text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)] text-center leading-tight">
            {app.name}
          </span>
        </motion.button>
      ))}
    </motion.div>
  );
}
