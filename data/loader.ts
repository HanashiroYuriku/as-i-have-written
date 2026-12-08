// gaya "layar" tiap slide, implementasinya ada di components/Preloader.module.css
export type LoaderVariant =
  | 'grid'
  | 'noise'
  | 'slice'
  | 'paper'
  | 'terminal'
  | 'gradient'
  | 'rgb'
  | 'crt'
  | 'end';

export interface LoaderSlide {
  text: string;     // pake \n buat pindah baris
  lang: string;     // biar browser milih glyph yang bener (penting buat CJK)
  dir?: 'rtl';      // buat bahasa kanan-ke-kiri kayak Arab
  variant: LoaderVariant;
  hold?: number;    // pengali durasi, default 1
}

// durasi dasar tiap slide (ms), ganti di sini kalo kerasa kecepetan/kelamaan
export const LOADER_SLIDE_MS = 250;

export const loaderSlides: LoaderSlide[] = [
  { text: 'Hello, World!', lang: 'en', variant: 'grid' },
  { text: '你好，世界!', lang: 'zh-CN', variant: 'noise' },
  { text: 'Привет, мир!', lang: 'ru', variant: 'slice' },
  { text: 'Bonjour\nle monde!', lang: 'fr', variant: 'paper' },
  { text: 'Hallo, Welt!', lang: 'de', variant: 'terminal' },
  { text: 'こんにちは、\n世界!', lang: 'ja', variant: 'gradient' },
  { text: 'Halo, Dunia!', lang: 'id', variant: 'rgb' },
  { text: 'Γειά σας,\nκόσμε!', lang: 'el', variant: 'crt' },
  // urutan gaya diacak biar gak ada dua slide sama gaya yang nempel
  { text: '¡Hola, Mundo!', lang: 'es', variant: 'terminal' },
  { text: '안녕, 세상!', lang: 'ko', variant: 'noise' },
  { text: 'مرحبا بالعالم!', lang: 'ar', dir: 'rtl', variant: 'rgb' },
  { text: 'नमस्ते,\nदुनिया!', lang: 'hi', variant: 'gradient' },
  { text: 'Xin chào,\nThế giới!', lang: 'vi', variant: 'paper' },
  { text: 'สวัสดีชาวโลก!', lang: 'th', variant: 'slice' },
  { text: 'Olá,\nMundo!', lang: 'pt', variant: 'crt' },
  { text: 'Ciao, Mondo!', lang: 'it', variant: 'grid' },
  // slide terakhir ditahan lebih lama biar sempet kebaca sebelum masuk desktop
  { text: 'Hello, World!', lang: 'en', variant: 'end', hold: 2.5 },
];
