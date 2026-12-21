'use client';

import { useSyncExternalStore } from 'react';

const never = () => () => {};

// pembungkus teks HTML dari server (15c-1). sebelum JS siap teksnya ada di belakang layar gelap HomeShell,
// abis itu disembunyiin (isinya udah ditampilin app-nya). kalo JS mati, teks ini yang jadi halamannya
export default function BeforeShell({ children }: { children: React.ReactNode }) {
  const isReady = useSyncExternalStore(never, () => true, () => false);

  return (
    <div hidden={isReady} className="fixed inset-0 -z-10 overflow-hidden noscript:static noscript:overflow-visible">
      {children}
    </div>
  );
}
