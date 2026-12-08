'use client';

import { useState, useEffect } from 'react';

// jam di bar bawah layar monitor: tanggal cuma muncul di layar lebar, jam selalu keliatan
export default function RealTimeClock() {
  const [time, setTime] = useState('--:--');
  const [date, setDate] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }));
      setDate(now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }));
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-3 shrink-0">
      <span className="hidden lg:inline font-mono text-xs tracking-wider text-slate-400 uppercase">{date}</span>
      <span className="font-mono text-base md:text-lg text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">{time}</span>
    </div>
  );
}
