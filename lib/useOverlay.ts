import { useEffect, useId } from 'react';
import { closeOverlay, isOverlayOpen, openOverlay } from './navigation';

// lapisan di atas halaman (gambar layar penuh, Colophon): Back nutup lapisannya aja, URL-nya gak berubah.
// dipasang di komponen yang megang state buka/tutupnya. nutup lewat ✕ / Esc / klik luar cukup ganti state-nya,
// entri riwayatnya dibersihin sendiri di sini
export function useOverlay(isOpen: boolean, setOpen: (open: boolean) => void) {
  const id = useId();

  useEffect(() => {
    if (!isOpen) return;
    openOverlay(id);
    const onPop = () => {
      if (!isOverlayOpen(id)) setOpen(false);
    };
    window.addEventListener('popstate', onPop);
    return () => {
      window.removeEventListener('popstate', onPop);
      closeOverlay(id);
    };
  }, [isOpen, id, setOpen]);
}
