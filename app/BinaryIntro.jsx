'use client';
import { useEffect, useState } from 'react';

const name = 'Aftab Raza';
export default function BinaryIntro() {
  const [frame, setFrame] = useState(null);
  useEffect(() => {
    if (location.hash || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    try {
      if (sessionStorage.getItem('ar-intro')) return;
    } catch { return; }
    let timer;
    let step = 0;
    function advance() {
      if (step === 0) sessionStorage.setItem('ar-intro', 'seen');
      setFrame(step);
      step += 1;
      timer = step <= name.length ? setTimeout(advance, 280) : setTimeout(() => setFrame(null), 700);
    }
    timer = setTimeout(advance, 0);
    return () => clearTimeout(timer);
  }, []);
  if (frame === null) return null;
  const tail = [...name.slice(frame)].map((c,i) => c === ' ' ? ' ' : (frame+i)%2).join('');
  return <div className="binary-intro" aria-hidden="true"><img src="/ar-monogram.svg" alt="" width="82" height="50"/><div>{name.slice(0,frame)}<i/>{tail}</div></div>;
}
