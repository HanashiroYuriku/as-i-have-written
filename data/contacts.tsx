// data/contacts.tsx
import { Mail, Phone } from 'lucide-react';

// --- CUSTOM SVG ICONS --- (gaya garis tepi biar seragam sama ikon lucide. TikTok & Line ikut bentuk ikon Tabler, lisensi MIT)
const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);
const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
);
const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
);
const TiktokIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 7.917v4.034a9.948 9.948 0 0 1 -5 -1.951v4.5a6.5 6.5 0 1 1 -8 -6.326v4.326a2.5 2.5 0 1 0 4 2v-11.5h4.083a6.005 6.005 0 0 0 4.917 4.917z" /></svg>
);
const DiscordIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.445.865-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.618-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.058a.082.082 0 0 0 .031.056 19.908 19.908 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" /></svg>
);
const LineIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10.663c0 -4.224 -4.041 -7.663 -9 -7.663s-9 3.439 -9 7.663c0 3.783 3.201 6.958 7.527 7.56c1.053 .239 .932 .644 .696 2.133c-.039 .238 -.184 .932 .777 .512c.96 -.42 5.18 -3.201 7.073 -5.48c1.304 -1.504 1.927 -3.029 1.927 -4.715z" /></svg>
);
const BeRealIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><text x="50%" y="50%" dominantBaseline="central" textAnchor="middle" fontFamily="monospace" fontWeight="900" fontSize="16" letterSpacing="-1">BR</text></svg>
);

// kelompok kontak di Contact (tiap kelompok jadi satu blok >>>)
export type SocialGroup = 'Professional' | 'Chat' | 'Social';

export interface SocialMedia {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  link: string;
  group: SocialGroup;
}

export const socials: SocialMedia[] = [
  { icon: LinkedinIcon, label: 'LinkedIn', value: 'Dionisius Geovanni Caesario', link: 'https://www.linkedin.com/in/dionisius-geovanni-caesario-1a5419225/', group: 'Professional' },
  { icon: GithubIcon, label: 'GitHub', value: 'Hanashiro Yuriku', link: 'https://github.com/HanashiroYuriku', group: 'Professional' },
  { icon: Mail, label: 'Email', value: 'dionisiuscaesario@gmail.com', link: 'mailto:dionisiuscaesario@gmail.com', group: 'Professional' },
  { icon: Phone, label: 'WhatsApp', value: '+62 856 8000 747', link: 'https://wa.me/628568000747', group: 'Chat' },
  { icon: LineIcon, label: 'Line ID', value: 'Dionisius Geovanni', link: 'https://line.me/ti/p/~x_g_c_d_c_g_x', group: 'Chat' },
  { icon: InstagramIcon, label: 'Instagram', value: '@d.geovannicaesario', link: 'https://instagram.com/d.geovannicaesario', group: 'Social' },
  { icon: InstagramIcon, label: 'Instagram', value: '@hanashiroyuriku', link: 'https://instagram.com/hanashiroyuriku', group: 'Social' },
  { icon: TiktokIcon, label: 'TikTok', value: 'Hanashiro Yuriku', link: 'https://tiktok.com/@hanashiroyuriku', group: 'Social' },
  { icon: DiscordIcon, label: 'Discord', value: 'Hanashiro Yuriku', link: 'https://discord.com/users/hanashiroyuriku', group: 'Chat' },
  { icon: BeRealIcon, label: 'BeReal', value: 'Epunara Feodorovna Snezhnaya', link: 'https://bere.al/d.geovannicaesario', group: 'Social' },
];
