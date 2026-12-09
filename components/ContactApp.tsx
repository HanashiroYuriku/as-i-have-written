'use client';

import { Fragment } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import { socials, type SocialGroup } from '@/data/contacts';
import { GlassBlock, GlassPanel } from './GlassPanel';

// urutan + judul blok >>>
const GROUPS: { id: SocialGroup; heading: string }[] = [
  { id: 'Professional', heading: 'For work and collaboration' },
  { id: 'Chat', heading: 'For a quick chat' },
  { id: 'Social', heading: 'For everyday moments' },
];

// gabungan: kerangka blok >>> ala "Catatan Admin", isinya grid kartu 2 kolom ala versi lama. font mono ikut versi lama
export default function ContactApp() {
  return (
    <GlassPanel className="font-mono" title="Signal Transmission" subtitle="The communication path is active. Please select the network protocol you wish to use.">
      <div className="w-full max-w-4xl mx-auto pt-3">
        {GROUPS.map((group, gi) => (
          <motion.div key={group.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: gi * 0.08 }}>
            <GlassBlock heading={group.heading} last={gi === GROUPS.length - 1}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {socials
                  .filter((s) => s.group === group.id)
                  .map((social) => (
                    <a
                      key={social.link}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 md:gap-4 p-3 md:p-3.5 border border-white/20 bg-white/5 hover:border-white/70 hover:bg-white/12 transition-colors"
                    >
                      {/* ikon custom di data nggak nerima className, jadi ukurannya diatur dari wadah */}
                      <span
                        className="w-9 h-9 md:w-11 md:h-11 shrink-0 rounded-full border border-white/40 bg-white/10 flex items-center justify-center text-white/90 transition-shadow group-hover:shadow-[0_0_16px_rgba(255,255,255,0.35)] [&>svg]:w-4 [&>svg]:h-4 md:[&>svg]:w-5 md:[&>svg]:h-5"
                        aria-hidden
                      >
                        <social.icon />
                      </span>

                      <span className="flex flex-col min-w-0 flex-1">
                        <span className="text-[10px] uppercase tracking-[0.2em] text-white/55 mb-1">{social.label}</span>
                        {/* di HP boleh turun baris biar kebaca utuh, tapi cuma di spasi atau sebelum "@" (lewat <wbr>),
                            jadi gak ada lagi kata yang patah di tengah. di desktop cukup dipotong */}
                        <span className="text-xs md:text-sm font-bold md:tracking-wider text-white wrap-break-word md:truncate">
                          {social.value.split(/(?=@)/).map((part, i) => (
                            <Fragment key={i}>
                              {i > 0 && <wbr />}
                              {part}
                            </Fragment>
                          ))}
                        </span>
                      </span>

                      {/* panah kirim cuma hiasan, di HP disembunyiin biar teksnya dapet ruang lebih */}
                      <Send className="hidden md:block w-4 h-4 shrink-0 text-white/35 group-hover:text-white transition-colors" />
                    </a>
                  ))}
              </div>
            </GlassBlock>
          </motion.div>
        ))}
      </div>
    </GlassPanel>
  );
}
