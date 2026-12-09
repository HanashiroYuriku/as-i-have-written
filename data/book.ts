import { Download, FolderGit2, Mail, Orbit, type LucideIcon } from 'lucide-react';

// isi halaman pembuka + penutup mode buku (Dedication, Afterword). update konten di sini, bukan di komponen

export const dedication = {
  lead: 'This book is dedicated to',
  line: '…to everyone who reads until the last page.',
};

// app di meja yang bisa dibuka dari Afterword (id-nya sama kayak di DesktopMenu)
export type DeskAppId = 'contact' | 'projects' | 'constellation';

// tiap link: buka app di meja (app) atau file/halaman langsung (href)
export type AfterwordLink = { label: string; hint: string; icon: LucideIcon } & (
  | { app: DeskAppId }
  | { href: string; download?: boolean }
);

const links: AfterwordLink[] = [
  { label: 'Write to me', hint: 'Email, LinkedIn, and more', icon: Mail, app: 'contact' },
  { label: 'Projects', hint: "Things I've built", icon: FolderGit2, app: 'projects' },
  { label: 'Skill Constellation', hint: 'How my skills connect', icon: Orbit, app: 'constellation' },
  // path-nya sama kayak CV EN di ResumeApp
  { label: 'Download CV', hint: 'PDF, English', icon: Download, href: '/cv/CV - EN.pdf', download: true },
];

export const afterword = {
  status: 'This story is still being written…',
  paragraphs: [
    "Thank you for reading this far. Every chapter here was written one commit at a time, and the next one is still a blank page. If you'd like to be part of it, the door is open.",
  ],
  signature: 'Dionisius',
  links,
};
