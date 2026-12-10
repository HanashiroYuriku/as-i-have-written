'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent } from 'react';
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { Minus, Plus, X } from 'lucide-react';
import { mainStars, minorStars, type TechStar } from '@/data/constellation';
import { projects } from '@/data/projects';
import styles from './ConstellationApp.module.css';

// Constellation.exe: peta skill gaya konstelasi (ref: Flame-Chaser di hsr-reference bagian 8).
// semua bentuk digambar sendiri pake SVG. koordinat pake viewBox -500..500, titik (0,0) = pusat peta.

const GOLD = '#e4c58d';
const GOLD_DIM = '#c2a878';
const BLUE = '#8fa6ff';

// jari-jari cincin
const R_INNER = 125; // cincin putus-putus di sekitar medali
const R_MID = 245; // cincin tengah, tempat bintang kecil
const R_NODES = 360; // cincin node utama
const R_TICKS = 458; // cincin bergerigi paling luar

// posisi di cincin. sudut 0 = jam 12, muter searah jarum jam
const polar = (r: number, deg: number) => {
  const rad = ((deg - 90) * Math.PI) / 180;
  return { x: r * Math.cos(rad), y: r * Math.sin(rad) };
};

// semua node ukurannya sama (kayak potret di referensi). jumlah project-nya ada di tooltip + panel
const NODE_R = 36;

// bintang 4 sudut, dipake buat bintang kecil
const sparkle = (size: number) =>
  `M0 ${-size} L${size * 0.22} ${-size * 0.22} L${size} 0 L${size * 0.22} ${size * 0.22} L0 ${size} L${-size * 0.22} ${size * 0.22} L${-size} 0 L${-size * 0.22} ${-size * 0.22} Z`;

const CHECKPOINT_T = [0.45, 0.75];

const stars = mainStars.map((star, i) => {
  const angle = (360 / mainStars.length) * i;
  const pos = polar(R_NODES, angle);
  // garis emas dari pusat melengkung ke node: titik kontrolnya digeser 28 derajat biar kayak lengan spiral
  const ctrl = polar(R_NODES * 0.55, angle - 28);
  // checkpoint (manik emas) di sepanjang garis: titik di kurva bezier pas t tertentu.
  // t kecil ketutup medali, jadi mulai dari 0.45 (~jari-jari 170) sama 0.75 (~jari-jari 275)
  const checkpoints = CHECKPOINT_T.map((t) => ({
    x: 2 * (1 - t) * t * ctrl.x + t * t * pos.x,
    y: 2 * (1 - t) * t * ctrl.y + t * t * pos.y,
  }));
  return { ...star, ...pos, r: NODE_R, checkpoints, path: `M0 0 Q${ctrl.x.toFixed(1)} ${ctrl.y.toFixed(1)} ${pos.x.toFixed(1)} ${pos.y.toFixed(1)}` };
});

// angka 8 tegak (lemniskat) di latar, medali buku pas di titik silangnya.
// digambar dari rumus lemniskat Bernoulli versi tegak, ujung atas/bawahnya di jari-jari LEMNI_A.
const LEMNI_A = 430;

// satu helai pita: kurva angka 8 yang ketebalannya berubah (tipis di ujung, tebel deket silangan).
// sx = lebar lengkungan, sy = tinggi, tilt = miring (derajat), biar 3 helai gak numpuk persis dan keliatan njalin
const ribbon = (sx: number, sy: number, tilt: number, wMin: number, wMax: number) => {
  const N = 240;
  const rad = (tilt * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const pts = Array.from({ length: N }, (_, i) => {
    const t = (2 * Math.PI * i) / N;
    const d = 1 + Math.sin(t) ** 2;
    const X = (sx * LEMNI_A * Math.sin(t) * Math.cos(t)) / d;
    const Y = (sy * LEMNI_A * Math.cos(t)) / d;
    // makin deket pusat (Y kecil) makin tebel
    const near = 1 - Math.min(1, Math.abs(Y) / (LEMNI_A * sy));
    return { x: X * cos - Y * sin, y: X * sin + Y * cos, w: wMin + (wMax - wMin) * near ** 2 };
  });
  // geser tiap titik ke kiri/kanan arah jalannya kurva -> dua garis tepi pita
  const left: string[] = [];
  const right: string[] = [];
  pts.forEach((p, i) => {
    const prev = pts[(i - 1 + N) % N];
    const next = pts[(i + 1) % N];
    const len = Math.hypot(next.x - prev.x, next.y - prev.y) || 1;
    const nx = -(next.y - prev.y) / len;
    const ny = (next.x - prev.x) / len;
    left.push(`${(p.x + (nx * p.w) / 2).toFixed(1)} ${(p.y + (ny * p.w) / 2).toFixed(1)}`);
    right.push(`${(p.x - (nx * p.w) / 2).toFixed(1)} ${(p.y - (ny * p.w) / 2).toFixed(1)}`);
  });
  return {
    // pita = daerah di antara dua garis tepi (diisi pake fill-rule evenodd)
    fill: `M${left.join(' L')} Z M${right.join(' L')} Z`,
    // garis tengahnya, dipake buat cahaya tipis di sekitar pita
    line: `M${pts.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' L')} Z`,
  };
};

// 4 helai: 2 emas + 1 biru periwinkle (warna aksen peta) + 1 pink. kalo gak cocok, opsi berikutnya pelangi
const infinityRibbons = [
  // bedanya sengaja dikit banget biar 3 helai nempel kayak satu ikatan pita, cuma sesekali saling silang
  { ...ribbon(1.35, 1, 0, 1, 9), color: GOLD, opacity: 0.32 },
  { ...ribbon(1.42, 0.99, 1.2, 0.8, 6), color: '#f3dcae', opacity: 0.22 },
  { ...ribbon(1.28, 1.01, -1.2, 0.8, 7), color: BLUE, opacity: 0.3 },
  // helai pink (permintaan pemilik), nyelip di antara emas sama biru
  { ...ribbon(1.31, 1.005, -0.5, 0.8, 6.5), color: '#f4a7c8', opacity: 0.3 },
];

// bintang kecil disebar di antara node utama, selang-seling dua jarak biar gak kaku
const dust = minorStars.map((star, i) => {
  const angle = (360 / minorStars.length) * i + 9;
  const pos = polar(i % 2 ? R_MID + 30 : R_MID - 20, angle);
  return {
    ...star,
    ...pos,
    delay: `${((i * 0.73) % 4).toFixed(2)}s`,
    // melayang: durasi 9-15 detik, start di titik lintasan yang beda + arah selang-seling biar gak serempak
    driftDuration: `${(9 + ((i * 1.7) % 6)).toFixed(1)}s`,
    driftDelay: `-${((i * 2.3) % 9).toFixed(1)}s`,
    driftDirection: i % 2 ? 'reverse' : 'normal',
  } as const;
});

// semua tech (node utama + bintang kecil) biar panel bisa nyari datanya dari nama
const techByName = new Map<string, TechStar>([...mainStars, ...minorStars].map((t) => [t.name, t]));

// tanda tech di node/panel: monogram kalo gak ada logonya (C# tetep "C#", sisanya 2 huruf depan)
const monogram = (name: string) => (name.length <= 3 ? name : name.slice(0, 2));

// posisi tiap bintang (node + bintang kecil), buat geser peta ke bintang yang dipilih pas lagi di-zoom
const posByName = new Map<string, { x: number; y: number }>([...stars, ...dust].map((s) => [s.name, { x: s.x, y: s.y }]));

// zoom: 1x = seluruh peta keliatan, 2.5x = keliatan ~3-4 node
const ZOOM_MIN = 1;
const ZOOM_MAX = 2.5;
const ZOOM_STEP = 0.25; // per klik tombol - / +

// tampilan peta: z = zoom, (cx, cy) = titik peta yang ada di tengah layar
export type MapView = { z: number; cx: number; cy: number };
const HOME: MapView = { z: 1, cx: 0, cy: 0 };

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
// zoom dijaga di rentangnya, terus geserannya dibatesin biar pinggir peta gak bisa ketarik masuk ke tengah layar
const clampView = (v: MapView): MapView => {
  const z = clamp(v.z, ZOOM_MIN, ZOOM_MAX);
  const limit = 500 - 500 / z;
  return { z, cx: clamp(v.cx, -limit, limit), cy: clamp(v.cy, -limit, limit) };
};

// panel di samping (desktop/tablet = varian md, HP landscape = varian phone-land di globals.css).
// selain itu (HP portrait) panelnya di bawah peta. dipake buat milih animasi panel, layout-nya tetep diatur class Tailwind
const SIDE_PANEL_QUERY = '((width >= 48rem) and (height >= 30rem)), ((width >= 40rem) and (height < 30rem))';
const subscribeSidePanel = (cb: () => void) => {
  const mq = window.matchMedia(SIDE_PANEL_QUERY);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};

interface ConstellationAppProps {
  // tech yang langsung kepilih pas dibuka (abis balik dari Projects)
  initialTech?: string | null;
  // zoom + geseran peta pas dibuka (abis balik dari Projects), biar tampilannya sama persis
  initialView?: MapView | null;
  // buka Projects.wav di project tertentu. tech + tampilan peta ikut dibawa biar pas balik semuanya masih sama
  onOpenProject?: (projectId: string, tech: string, view: MapView) => void;
}

export default function ConstellationApp({ initialTech = null, initialView = null, onOpenProject }: ConstellationAppProps) {
  const [selected, setSelected] = useState<string | null>(() => (initialTech && techByName.has(initialTech) ? initialTech : null));
  const selectedStar = selected ? techByName.get(selected) : undefined;
  const selectedProjects = selectedStar ? projects.filter((p) => selectedStar.projectIds.includes(p.id)) : [];
  const sidePanel = useSyncExternalStore(
    subscribeSidePanel,
    () => window.matchMedia(SIDE_PANEL_QUERY).matches,
    () => true,
  );

  // --- zoom + geser peta ---
  // tampilan peta disimpen di motion value (bukan state) biar geser/scroll gak bikin React render ulang tiap frame.
  // zoom-nya diterapin lewat viewBox SVG, jadi garis, logo, sama teks tetep tajem di zoom berapa pun
  const reduceMotion = useReducedMotion();
  const [startView] = useState(() => clampView(initialView ?? HOME));
  const vz = useMotionValue(startView.z);
  const vx = useMotionValue(startView.cx);
  const vy = useMotionValue(startView.cy);
  const viewBox = useTransform([vz, vx, vy], ([z, x, y]: number[]) => `${x - 500 / z} ${y - 500 / z} ${1000 / z} ${1000 / z}`);
  // salinan zoom di state: cuma buat slider, tombol reset, sama kursor
  const [zoom, setZoom] = useState(startView.z);
  const isZoomed = zoom > ZOOM_MIN + 0.001;
  const svgRef = useRef<SVGSVGElement>(null);

  const currentView = useCallback((): MapView => ({ z: vz.get(), cx: vx.get(), cy: vy.get() }), [vz, vx, vy]);

  // pindah ke tampilan tertentu. smooth = dianimasiin (tombol, reset, pindah ke node); geser/scroll/slider langsung
  const moveTo = useCallback(
    (target: MapView, smooth: boolean) => {
      const v = clampView(target);
      setZoom(v.z);
      [vz, vx, vy].forEach((m) => m.stop());
      if (smooth && !reduceMotion) {
        const t = { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const };
        animate(vz, v.z, t);
        animate(vx, v.cx, t);
        animate(vy, v.cy, t);
      } else {
        vz.set(v.z);
        vx.set(v.cx);
        vy.set(v.cy);
      }
    },
    [reduceMotion, vz, vx, vy],
  );

  // zoom pake tombol - / +: titik tengahnya tetep
  const zoomBy = (delta: number) => moveTo({ ...currentView(), z: vz.get() + delta }, true);

  // zoom pake scroll mouse / trackpad, ke arah kursor: titik peta di bawah kursor tetep di bawah kursor.
  // dipasang manual karena onWheel React itu passive (gabisa preventDefault, nanti window ikut ke-scroll).
  // pinch trackpad di laptop juga nyampe sini sebagai wheel + ctrlKey, jadi sekalian ke-handle
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const ctm = svg.getScreenCTM();
      if (!ctm) return;
      const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse());
      const dy = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaY; // Firefox kadang ngitung per baris, bukan per pixel
      const z = vz.get();
      const nz = clamp(z * Math.exp(-dy * 0.002), ZOOM_MIN, ZOOM_MAX);
      moveTo({ z: nz, cx: p.x - ((p.x - vx.get()) * z) / nz, cy: p.y - ((p.y - vy.get()) * z) / nz }, false);
    };
    svg.addEventListener('wheel', onWheel, { passive: false });
    return () => svg.removeEventListener('wheel', onWheel);
  }, [moveTo, vz, vx, vy]);

  // geser peta pake drag (mouse / satu jari), cuma pas lagi di-zoom.
  // baru dianggep drag kalo udah geser > 5px, biar klik node biasa gak kebaca sebagai drag
  const drag = useRef({ active: false, moved: false, x: 0, y: 0, cx: 0, cy: 0, unitPerPx: 1 });
  const suppressClick = useRef(false);
  const [isDragging, setIsDragging] = useState(false);

  // pinch dua jari (HP/tablet): jarak jari = zoom, titik peta yang ada di tengah dua jari tetep nempel di tengah jari.
  // jalan di zoom berapa pun (termasuk 1x), jadi zoom halaman browser gak ikut kepake (svg-nya touch-action: none)
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{ dist: number; z: number; px: number; py: number } | null>(null);

  // tengah + jarak dua jari yang lagi nempel
  const pinchGeometry = () => {
    const [a, b] = [...pointers.current.values()];
    return { mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2, dist: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)) };
  };
  // ukuran 1 pixel layar dalam satuan peta di zoom z (viewBox kotak + meet: ngikut sisi svg yang paling pendek)
  const svgScale = (svg: SVGSVGElement) => {
    const r = svg.getBoundingClientRect();
    return { r, s: Math.min(r.width, r.height) };
  };

  const onPointerDown = (e: ReactPointerEvent<SVGSVGElement>) => {
    suppressClick.current = false;
    // cuma jari yang dicatet. mouse bisa dilepas di luar svg (pointerup-nya gak nyampe sini), nanti nyangkut kehitung jari
    if (e.pointerType === 'touch') pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 2) {
      // jari kedua nempel: drag satu jari dibatalin, ganti mode pinch
      const svg = e.currentTarget;
      if (drag.current.moved) setIsDragging(false);
      drag.current.active = false;
      pointers.current.forEach((_, id) => {
        try {
          svg.setPointerCapture(id);
        } catch {
          // pointer-nya udah keburu lepas, gapapa
        }
      });
      const { mx, my, dist } = pinchGeometry();
      const { r, s } = svgScale(svg);
      const z = vz.get();
      // titik peta yang ada di tengah dua jari pas mulai
      pinch.current = {
        dist,
        z,
        px: vx.get() + ((mx - (r.left + r.width / 2)) * 1000) / (z * s),
        py: vy.get() + ((my - (r.top + r.height / 2)) * 1000) / (z * s),
      };
      return;
    }
    if (pointers.current.size > 2 || !isZoomed || e.button !== 0) return;
    const r = e.currentTarget.getBoundingClientRect();
    drag.current = {
      active: true,
      moved: false,
      x: e.clientX,
      y: e.clientY,
      cx: vx.get(),
      cy: vy.get(),
      // viewBox-nya kotak + preserveAspectRatio meet: skala ngikut sisi SVG yang paling pendek
      unitPerPx: 1000 / vz.get() / Math.min(r.width, r.height),
    };
  };

  const onPointerMove = (e: ReactPointerEvent<SVGSVGElement>) => {
    if (pointers.current.has(e.pointerId)) pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const p = pinch.current;
    if (p) {
      if (pointers.current.size < 2) return;
      const { mx, my, dist } = pinchGeometry();
      const { r, s } = svgScale(e.currentTarget);
      const nz = clamp((p.z * dist) / p.dist, ZOOM_MIN, ZOOM_MAX);
      // geser biar titik peta awal tetep ada di bawah tengah jari (sekalian bikin geser dua jari = pan)
      moveTo(
        {
          z: nz,
          cx: p.px - ((mx - (r.left + r.width / 2)) * 1000) / (nz * s),
          cy: p.py - ((my - (r.top + r.height / 2)) * 1000) / (nz * s),
        },
        false,
      );
      return;
    }
    const d = drag.current;
    if (!d.active) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.moved) {
      if (Math.hypot(dx, dy) < 5) return;
      d.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      setIsDragging(true);
    }
    moveTo({ z: vz.get(), cx: d.cx - dx * d.unitPerPx, cy: d.cy - dy * d.unitPerPx }, false);
  };

  const onPointerUp = (e: ReactPointerEvent<SVGSVGElement>) => {
    pointers.current.delete(e.pointerId);
    if (pinch.current) {
      // pinch selesai pas salah satu jari lepas. jari yang masih nempel gak lanjut nge-drag,
      // dan tap yang mungkin nyusul ditelen biar gak kebaca milih bintang
      if (pointers.current.size < 2) {
        pinch.current = null;
        suppressClick.current = true;
      }
      return;
    }
    const d = drag.current;
    if (!d.active) return;
    d.active = false;
    if (d.moved) {
      // abis drag, klik yang nyusul jangan sampe milih/batal pilih node
      suppressClick.current = true;
      setIsDragging(false);
    }
  };

  const toggle = (name: string) => {
    const next = selected === name ? null : name;
    setSelected(next);
    // lagi di-zoom: geser halus biar bintang yang dipilih ada di tengah
    const p = next ? posByName.get(next) : undefined;
    if (p && vz.get() > ZOOM_MIN + 0.001) moveTo({ z: vz.get(), cx: p.x, cy: p.y }, true);
  };
  // node bisa dipilih pake keyboard juga (Tab ke node, terus Enter/Spasi)
  const onNodeKey = (e: ReactKeyboardEvent, name: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle(name);
    }
  };

  // Esc pas ada node kepilih = batal pilih dulu, window-nya jangan ikut ketutup.
  // dipasang di fase capture jadi jalan duluan sebelum listener Esc di SystemWindow, terus propagasinya distop
  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.stopPropagation();
      setSelected(null);
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [selected]);

  return (
    // dua kolom: kiri judul + peta, kanan panel project setinggi window (kayak laci samping).
    // di HP portrait jadi atas-bawah: panel di bawah peta (bukan numpuk), petanya ngecil sendiri jadi tetep keliatan utuh
    // latar biru agak teal kayak langit Flame-Chaser (dulu lebih ungu-navy) (12e)
    <div className="relative h-full flex flex-col phone-land:flex-row md:flex-row overflow-hidden font-mono text-white bg-[radial-gradient(ellipse_at_center,#1c3772_0%,#0f2152_62%,#09142f_100%)]">
      <div className="flex-1 min-w-0 min-h-0 flex flex-col">
        {/* HP miring + belum ada yang dipilih: judul ngambang di kiri atas, jadi petanya dapet tinggi penuh
            (kiri-kanan peta emang kosong). pas panel kebuka kolom petanya nyempit, judul balik ke atas biar gak nimpa peta (12e) */}
        <header className={`relative z-1 px-4 pt-4 md:px-6 md:pt-5 ${selected ? '' : 'phone-land:absolute phone-land:top-0 phone-land:left-0 phone-land:max-w-[30%] phone-land:pointer-events-none'}`}>
          <p className="text-xs md:text-sm tracking-[0.3em] uppercase text-white/90">Skill Constellation</p>
          <p className="mt-1 text-[10px] md:text-xs text-[#8fa6ff]/80">
            {`// ${mainStars.length} stars from ${projects.length} projects · tech used in 2+ projects`}
          </p>
          {/* petunjuk kalo bintangnya bisa ditekan (termasuk bintang kecil). warna emas biar beda dari baris info */}
          <p className="mt-0.5 text-[10px] md:text-xs text-[#e4c58d]/85">{'// tap any star, big or small, to see its projects'}</p>
        </header>

        {/* tanpa padding: svg-nya mepet container, jadi pas di-zoom gambar kepotong di pinggir area peta, bukan di garis padding.
            jarak napas di 1x udah ada dari viewBox (cincin terluar r=470 dari 500) */}
        {/* HP: bawahnya disisain setinggi kontrol zoom, soalnya di layar sempit slider-nya numpuk sama label node bawah (React) (12e) */}
        <div className="relative flex-1 min-h-0 flex items-center justify-center mobile:pb-11">
          <motion.svg
            ref={svgRef}
            // viewBox ngikut zoom + geseran (lihat moveTo). awalnya -500..500 = seluruh peta
            viewBox={viewBox}
            // ngisi sisa ruang (lebar + tinggi). gambarnya tetep bulet karena preserveAspectRatio default = meet,
            // jadi di layar pendek (HP landscape) petanya ngecil, gak bikin window di-scroll
            className="w-full h-full"
            role="group"
            aria-label={`Skill constellation: ${mainStars.length} skills. Select a skill to see the projects that use it.`}
            // kursor tangan pas bisa digeser. touch-action none terus (bukan cuma pas zoom): geser/pinch di peta
            // diurus sendiri, jadi gak nyasar jadi scroll atau zoom halaman. petanya emang gak perlu scroll halaman
            style={{ cursor: isDragging ? 'grabbing' : isZoomed ? 'grab' : undefined, touchAction: 'none' }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            // abis drag: klik-nya ditelen di fase capture, jadi gak nyampe ke node / area kosong
            onClickCapture={(e) => {
              if (!suppressClick.current) return;
              suppressClick.current = false;
              e.stopPropagation();
            }}
            // klik area kosong = batal pilih (klik node/bintang distop biar gak nyampe sini)
            onClick={() => setSelected(null)}
          >
            <defs>
              <radialGradient id="cst-glow">
                <stop offset="0" stopColor="#4a63d8" stopOpacity="0.45" />
                <stop offset="0.6" stopColor="#2a3a9a" stopOpacity="0.15" />
                <stop offset="1" stopColor="#2a3a9a" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="cst-node" cx="0.4" cy="0.35">
                <stop offset="0" stopColor="#3b4f9e" />
                <stop offset="1" stopColor="#141c4a" />
              </radialGradient>
              <radialGradient id="cst-core">
                <stop offset="0" stopColor="#fff6e0" stopOpacity="0.55" />
                <stop offset="0.45" stopColor={GOLD} stopOpacity="0.18" />
                <stop offset="1" stopColor={GOLD} stopOpacity="0" />
              </radialGradient>
              {/* cahaya emas di belakang node yang lagi dipilih */}
              <radialGradient id="cst-pick">
                <stop offset="0.5" stopColor={GOLD} stopOpacity="0.4" />
                <stop offset="1" stopColor={GOLD} stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* cahaya biru di belakang + cincin berlapis */}
            <circle r="480" fill="url(#cst-glow)" />
            <g fill="none" stroke={BLUE}>
              <circle r={R_INNER} strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 8" />
              <circle r={R_MID} strokeOpacity="0.25" strokeWidth="1" />
              <circle r={R_NODES} strokeOpacity="0.4" strokeWidth="1.5" />
              <circle r={R_NODES + 12} strokeOpacity="0.15" strokeWidth="1" />
            </g>

            {/* pita cincin tebel tempat node duduk: biru tua + garis emas di dua pinggirnya (ref: cincin Flame-Chaser) (12e) */}
            <g fill="none" aria-hidden>
              <circle r={R_NODES} stroke="#13204f" strokeOpacity="0.85" strokeWidth="64" />
              <circle r={R_NODES - 32} stroke={GOLD_DIM} strokeOpacity="0.55" strokeWidth="2" />
              <circle r={R_NODES + 32} stroke={GOLD_DIM} strokeOpacity="0.55" strokeWidth="2" />
              <circle r={R_NODES + 26} stroke={BLUE} strokeOpacity="0.18" strokeWidth="1" />
            </g>

            {/* "terowongan" belang di sekitar medali: irisan biru muda selang-seling yang agak melintir, kesannya muter ke dalem (12e) */}
            <g fill="#b7ccff" fillOpacity="0.1" aria-hidden>
              {Array.from({ length: 24 }, (_, i) => {
                const a = i * 15;
                const p1 = polar(R_INNER - 15, a);
                const p2 = polar(215, a + 14);
                const p3 = polar(215, a + 21.5);
                const p4 = polar(R_INNER - 15, a + 7.5);
                return <path key={i} d={`M${p1.x.toFixed(1)} ${p1.y.toFixed(1)}L${p2.x.toFixed(1)} ${p2.y.toFixed(1)}L${p3.x.toFixed(1)} ${p3.y.toFixed(1)}L${p4.x.toFixed(1)} ${p4.y.toFixed(1)}Z`} />;
              })}
            </g>

            {/* bintang kompas di luar cincin, di sela node (selang satu) + garis sinar tipis ke luar-dalem (ref) (12e) */}
            <g aria-hidden className="pointer-events-none">
              {Array.from({ length: 6 }, (_, i) => {
                const ang = i * 60 + 15;
                const c = polar(424, ang);
                const a = polar(400, ang);
                const b = polar(452, ang);
                return (
                  <g key={i}>
                    <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={GOLD_DIM} strokeOpacity="0.45" strokeWidth="1" />
                    <path d={sparkle(9)} transform={`translate(${c.x.toFixed(1)} ${c.y.toFixed(1)})`} fill={GOLD_DIM} fillOpacity="0.75" />
                  </g>
                );
              })}
            </g>

            {/* cincin bergerigi paling luar, muter pelan */}
            <g className={styles.orbit} stroke={BLUE} strokeOpacity="0.35">
              <circle r={R_TICKS} fill="none" strokeWidth="1" />
              {Array.from({ length: 72 }, (_, i) => {
                const long = i % 6 === 0;
                const a = polar(R_TICKS, i * 5);
                const b = polar(R_TICKS - (long ? 16 : 7), i * 5);
                return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} strokeWidth={long ? 2 : 1} />;
              })}
            </g>

            {/* cahaya putih-emas di titik silang angka 8, ngintip dari belakang medali */}
            <circle r="190" fill="url(#cst-core)" />

            {/* angka 8 dari 4 helai pita, muter pelan berlawanan arah cincin luar (sesekali rebah jadi ∞) */}
            <g className={styles.infinity} aria-hidden>
              {/* lingkaran gak keliatan: jaga pusat muternya tetep di (0,0) */}
              <circle r="470" fill="none" />
              {infinityRibbons.map((r, i) => (
                <g key={i}>
                  {/* cahaya tipis: garis tengah yang lebar + transparan banget, lebih ringan dari filter blur pas muter */}
                  <path d={r.line} fill="none" stroke={r.color} strokeOpacity={r.opacity * 0.18} strokeWidth="16" strokeLinejoin="round" />
                  <path d={r.fill} fill={r.color} fillOpacity={r.opacity} fillRule="evenodd" />
                </g>
              ))}
            </g>

            {/* garis emas pusat -> node. yang kepilih jadi terang + tebel, sisanya meredup */}
            <g fill="none">
              {stars.map((s) => {
                const isSel = selected === s.name;
                return (
                  <path
                    key={s.name}
                    d={s.path}
                    className={styles.fade}
                    stroke={isSel ? GOLD : GOLD_DIM}
                    strokeOpacity={isSel ? 1 : selected ? 0.25 : 0.6}
                    strokeWidth={isSel ? 3.5 : 2.5}
                  />
                );
              })}
            </g>

            {/* checkpoint di tiap garis: manik navy berbingkai emas + titik emas di tengah (ref: sambungan di lengan Flame-Chaser) */}
            <g>
              {stars.map((s) => (
                <g key={s.name} className={styles.fade} opacity={selected && selected !== s.name ? 0.35 : 1}>
                  {s.checkpoints.map((c, i) => (
                    <g key={i} transform={`translate(${c.x.toFixed(1)} ${c.y.toFixed(1)})`}>
                      <circle r="6" fill="#0c1330" stroke={GOLD} strokeWidth="1.5" />
                      <circle r="2" fill={GOLD} />
                    </g>
                  ))}
                </g>
              ))}
            </g>

            {/* bintang kecil: tech yang cuma dipake satu project. nama lengkapnya muncul pas hover (title).
                bisa diklik juga (panelnya isi 1 project), tapi gak masuk urutan Tab biar gak kebanyakan */}
            <g>
              {dust.map((d) => {
                const isSel = selected === d.name;
                return (
                  <g
                    key={d.name}
                    transform={`translate(${d.x.toFixed(1)} ${d.y.toFixed(1)})`}
                    className={`${styles.pick} ${styles.fade}`}
                    opacity={selected && !isSel ? 0.4 : 1}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggle(d.name);
                    }}
                  >
                    {/* g dalem yang melayang; translate posisi tetep di g luar biar gak ketimpa animasi */}
                    <g
                      className={styles.drift}
                      style={{ animationDuration: d.driftDuration, animationDelay: d.driftDelay, animationDirection: d.driftDirection }}
                    >
                      <title>{`${d.name} · ${d.projectIds.length} project`}</title>
                      {isSel && <circle r="20" fill="url(#cst-pick)" />}
                      <circle r="12" fill="transparent" />
                      <path
                        d={sparkle(isSel ? 10 : 7)}
                        fill={isSel ? GOLD : '#dfe6ff'}
                        className={isSel ? undefined : styles.twinkle}
                        style={{ animationDelay: d.delay }}
                      />
                    </g>
                  </g>
                );
              })}
            </g>

            {/* node utama: lingkaran bingkai emas dobel, logo tech emas di dalem, nama tech di sebelah luar.
                bisa diklik / dipilih pake keyboard */}
            {stars.map((s) => {
              const isSel = selected === s.name;
              return (
                <g
                  key={s.name}
                  transform={`translate(${s.x.toFixed(1)} ${s.y.toFixed(1)})`}
                  className={`${styles.pick} ${styles.fade}`}
                  opacity={selected && !isSel ? 0.45 : 1}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSel}
                  aria-label={`${s.name}, used in ${s.projectIds.length} projects`}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggle(s.name);
                  }}
                  onKeyDown={(e) => onNodeKey(e, s.name)}
                >
                  <title>{`${s.name} · ${s.projectIds.length} projects`}</title>
                  {/* node kepilih: cahaya emas + cincin yang denyut pelan */}
                  {isSel && (
                    <>
                      <circle r={s.r + 30} fill="url(#cst-pick)" />
                      <circle r={s.r + 13} fill="none" stroke={GOLD} strokeWidth="2" className={styles.pulse} />
                    </>
                  )}
                  {/* cincin fokus keyboard (cuma keliatan pas fokus dari Tab) */}
                  <circle r={s.r + 13} fill="none" stroke="#ffffff" strokeWidth="2" strokeDasharray="5 5" className={styles.focusRing} />
                  <circle r={s.r + 7} fill="none" stroke={GOLD} strokeOpacity={isSel ? 0.8 : 0.35} strokeWidth="1" />
                  <circle r={s.r} fill="url(#cst-node)" stroke={GOLD} strokeWidth="2.5" />
                  {s.icon ? (
                    // logo 24x24 diskalain jadi ~1.1x jari-jari node, ditaruh di tengah
                    <path d={s.icon} fill={GOLD} transform={`scale(${((s.r * 1.1) / 24).toFixed(3)}) translate(-12 -12)`} />
                  ) : (
                    <text y={s.r * 0.27} textAnchor="middle" fill={GOLD} fontSize={s.r * 0.75} fontWeight="700">
                      {monogram(s.name)}
                    </text>
                  )}
                  {/* label selalu ke arah luar: node setengah atas labelnya di atas node, setengah bawah di bawah.
                      kalo semuanya di bawah, label node atas jatuh ke dalem dan nabrak bintang kecil */}
                  <text
                    y={s.y < -1 ? -(s.r + 16) : s.r + 30}
                    textAnchor="middle"
                    fill="#f4f6ff"
                    fontSize="22"
                    fontWeight="600"
                    letterSpacing="0.5"
                    style={{ paintOrder: 'stroke', stroke: '#0b1030', strokeWidth: 6, strokeLinejoin: 'round' }}
                  >
                    {s.name}
                  </text>
                </g>
              );
            })}

            {/* medali emas di pusat: logo buku kebuka (sama kayak favicon, digambar sendiri) + sinar */}
            <g>
              {Array.from({ length: 8 }, (_, i) => {
                const a = polar(96, i * 45 + 22.5);
                const b = polar(i % 2 ? 108 : 118, i * 45 + 22.5);
                return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={GOLD} strokeWidth="2" strokeLinecap="round" />;
              })}
              {/* bingkai gerigi emas kayak matahari di sekeliling medali (ref: bingkai potret pusat Flame-Chaser) (12e) */}
              <g fill={GOLD} fillOpacity="0.85" aria-hidden>
                {Array.from({ length: 32 }, (_, i) => {
                  const a = i * 11.25;
                  const l = polar(88, a - 3.2);
                  const t = polar(100, a);
                  const r = polar(88, a + 3.2);
                  return <path key={i} d={`M${l.x.toFixed(1)} ${l.y.toFixed(1)}L${t.x.toFixed(1)} ${t.y.toFixed(1)}L${r.x.toFixed(1)} ${r.y.toFixed(1)}Z`} />;
                })}
              </g>
              <circle r="88" fill="#0c1330" stroke={GOLD} strokeWidth="3" />
              <circle r="77" fill="none" stroke={GOLD} strokeOpacity="0.55" strokeWidth="1" />
              <g transform="scale(2.1) translate(-32 -32)" fill="none" stroke={GOLD} strokeLinecap="round" strokeLinejoin="round">
                <path d="M32 19.5C26.5 15.5 19 14.5 11 15.5v30c8-1 15.5 0 21 4 5.5-4 13-5 21-4v-30c-8-1-15.5 0-21 4z" strokeWidth="2.6" />
                <path d="M32 19.5v29.5" strokeWidth="2.2" />
                <path d="M17 24.5c3.5-.4 7 0 10 1.4M17 31c3.5-.4 7 0 10 1.4M37 25.9c3-1.4 6.5-1.8 10-1.4M37 32.4c3-1.4 6.5-1.8 10-1.4" strokeWidth="1.6" opacity=".75" />
              </g>
            </g>
          </motion.svg>

          {/* bintang emas gede yang nyala di ruang kosong kiri peta (ref). hiasan aja, layar lebar doang (12e) */}
          <svg viewBox="-20 -20 40 40" className="hidden md:block absolute left-[7%] top-[46%] w-12 h-12 pointer-events-none drop-shadow-[0_0_10px_rgba(255,214,140,0.9)]" aria-hidden>
            <path d="M0-19C1.2-5 5-1.2 19 0 5 1.2 1.2 5 0 19-1.2 5-5 1.2-19 0-5-1.2-1.2-5 0-19Z" fill="#ffe1a3" />
          </svg>

          {/* kontrol zoom di bawah tengah peta (ref: slider - o + di Flame-Chaser) */}
          {/* tanpa kapsul/bingkai (permintaan pemilik): cuma - slider + yang ngambang di atas peta, dikasih bayangan tipis biar tetep kebaca */}
          {/* HP: tombol - / + area tap-nya 44px (ikonnya tetep kecil), jaraknya dirapetin biar lebarnya gak nambah (12e) */}
          <div className="absolute bottom-3 mobile:bottom-0 left-1/2 -translate-x-1/2 z-1 flex items-center gap-1.5 mobile:gap-0 md:gap-2 drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]">
            <button
              type="button"
              onClick={() => zoomBy(-ZOOM_STEP)}
              disabled={!isZoomed}
              aria-label="Zoom out"
              className="p-1 mobile:p-3.5 rounded-full text-white/80 hover:text-white hover:bg-white/10 disabled:opacity-35 disabled:hover:bg-transparent focus-visible:outline-2 focus-visible:outline-[#8fa6ff]"
            >
              {/* ikon di dalem lingkaran tipis kayak tombol - / + di ref (12e) */}
              <span className="flex size-6 items-center justify-center rounded-full border border-white/55">
                <Minus className="w-3.5 h-3.5" />
              </span>
            </button>
            <input
              type="range"
              min={ZOOM_MIN}
              max={ZOOM_MAX}
              step={0.05}
              value={zoom}
              onChange={(e) => moveTo({ ...currentView(), z: Number(e.target.value) }, false)}
              aria-label="Zoom"
              aria-valuetext={`${zoom.toFixed(1)}x`}
              className={styles.zoomRange}
            />
            <button
              type="button"
              onClick={() => zoomBy(ZOOM_STEP)}
              disabled={zoom >= ZOOM_MAX - 0.001}
              aria-label="Zoom in"
              className="p-1 mobile:p-3.5 rounded-full text-white/80 hover:text-white hover:bg-white/10 disabled:opacity-35 disabled:hover:bg-transparent focus-visible:outline-2 focus-visible:outline-[#8fa6ff]"
            >
              <span className="flex size-6 items-center justify-center rounded-full border border-white/55">
                <Plus className="w-3.5 h-3.5" />
              </span>
            </button>
            {/* balik ke seluruh peta, cuma muncul pas lagi di-zoom */}
            {isZoomed && (
              <button
                type="button"
                onClick={() => moveTo(HOME, true)}
                aria-label="Reset zoom"
                className="ml-0.5 px-2 py-0.5 mobile:min-h-11 mobile:min-w-11 rounded-full border border-[#e4c58d]/50 text-[11px] text-[#e4c58d] hover:bg-[#e4c58d]/10 focus-visible:outline-2 focus-visible:outline-[#8fa6ff]"
              >
                1×
              </button>
            )}
          </div>
        </div>
      </div>

      {/* panel project buat tech yang lagi dipilih */}
      <AnimatePresence>
        {selectedStar && (
          <motion.aside
            key="panel"
            // samping: geser masuk dari kanan. HP portrait: tingginya tumbuh dari 0, jadi petanya ngecil mulus (gak lompat)
            initial={sidePanel ? { opacity: 0, x: 24 } : { opacity: 0, height: 0 }}
            animate={sidePanel ? { opacity: 1, x: 0 } : { opacity: 1, height: 'auto' }}
            exit={sidePanel ? { opacity: 0, x: 24 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            aria-label={`Projects using ${selectedStar.name}`}
            className="max-h-[45%] phone-land:max-h-none md:max-h-none phone-land:w-64 md:w-80 lg:w-96 shrink-0 flex flex-col overflow-hidden border-t phone-land:border-t-0 md:border-t-0 phone-land:border-l md:border-l border-[#8fa6ff]/25 bg-[#0b1238]/85 backdrop-blur-md"
          >
            <div className="flex items-center gap-3 px-4 pt-4 pb-3 border-b border-white/10">
              {/* tanda tech: logo (atau monogram) emas dalam bingkai bulet, sama kayak node */}
              <span className="shrink-0 w-11 h-11 rounded-full border-2 border-[#e4c58d] bg-[#141c4a] flex items-center justify-center">
                {selectedStar.icon ? (
                  <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden>
                    <path d={selectedStar.icon} fill={GOLD} />
                  </svg>
                ) : (
                  <span className="text-sm font-bold text-[#e4c58d]">{monogram(selectedStar.name)}</span>
                )}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-base md:text-lg font-semibold truncate">{selectedStar.name}</p>
                <p className="text-[11px] md:text-xs text-[#8fa6ff]/80">
                  {`// used in ${selectedProjects.length} project${selectedProjects.length > 1 ? 's' : ''}`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close panel"
                className="shrink-0 p-1.5 rounded text-white/60 hover:text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[#8fa6ff]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* daftar project (urutan ikut projects.ts: terbaru duluan). klik = buka di Projects.wav */}
            <ul className="flex-1 min-h-0 overflow-y-auto p-3 space-y-2">
              {selectedProjects.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => onOpenProject?.(p.id, selectedStar.name, currentView())}
                    className="group w-full text-left px-3 py-2.5 rounded border border-white/10 bg-white/3 hover:border-[#e4c58d]/60 hover:bg-white/8 focus-visible:outline-2 focus-visible:outline-[#8fa6ff] transition-colors"
                  >
                    <span className="block text-sm leading-snug">{p.title}</span>
                    <span className="mt-1 flex items-center justify-between gap-2 text-[11px] text-white/50">
                      <span className="truncate">{`${p.date} · ${p.folderName}`}</span>
                      <span className="shrink-0 text-[#e4c58d] group-hover:translate-x-0.5 transition-transform">Open →</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}
