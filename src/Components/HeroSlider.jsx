'use client';
import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, ZoomIn, X } from 'lucide-react';

const SLIDES = [
  { title: 'Modern Bedroom Setup', tag: 'Bedroom', image: '/sliderImages/Bed.jpg' },
  { title: 'Custom Modular Kitchen', tag: 'Kitchen', image: '/sliderImages/Kitchen.jpg' },
  { title: 'Living Room Furniture', tag: 'Living Room', image: '/sliderImages/furniture.png' },
  { title: 'Wardrobe Design', tag: 'Storage', image: '/sliderImages/wardrobe.jpg' },
  { title: 'TV Unit & Storage', tag: 'Entertainment', image: '/sliderImages/tvunit.png' },
  { title: 'Study Table Design', tag: 'Study', image: '/sliderImages/studytable.png' },
  { title: 'Dining Area Setup', tag: 'Dining', image: '/sliderImages/dining.png' },
  { title: 'Kids Room Furniture', tag: 'Kids Room', image: '/sliderImages/kidsroom.png' },
];

export default function HeroSlider() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const [box, setBox] = useState(false);
  const [zoom, setZoom] = useState(false);

  const go = useCallback((n) => { setI((c) => (c + n + SLIDES.length) % SLIDES.length); setAuto(false); setZoom(false); }, []);

  useEffect(() => {
    if (!auto) return;
    const id = setInterval(() => setI((c) => (c + 1) % SLIDES.length), 5000);
    return () => clearInterval(id);
  }, [auto]);

  useEffect(() => {
    if (!box) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setBox(false);
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'ArrowRight') go(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [box, go]);

  const s = SLIDES[i];

  return (
    <>
      <div className="relative">
        <div className="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-br from-brass/30 to-forest/20 blur-2xl" aria-hidden />
        <div className="relative overflow-hidden rounded-[2rem] border border-line bg-white p-3 shadow-lift">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-sand">
            {SLIDES.map((sl, idx) => (
              <Image
                key={sl.image}
                src={sl.image}
                alt={`${sl.title} by Vishwakarma Carpenter`}
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                priority={idx === 0}
                className={`object-cover transition-all duration-700 ${idx === i ? 'scale-100 opacity-100' : 'scale-105 opacity-0'}`}
              />
            ))}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-bark/85 via-bark/40 to-transparent p-5 pt-16">
              <span className="rounded-full bg-brass px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-bark">{s.tag}</span>
              <p className="mt-2 font-display text-xl font-semibold text-cream">{s.title}</p>
            </div>
            <button onClick={() => setBox(true)} aria-label="View full image" className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-cream/90 text-bark shadow-soft transition hover:scale-110">
              <ZoomIn className="h-4 w-4" />
            </button>
            <button onClick={() => go(-1)} aria-label="Previous slide" className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-cream/90 text-bark shadow-soft transition hover:scale-110">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button onClick={() => go(1)} aria-label="Next slide" className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-cream/90 text-bark shadow-soft transition hover:scale-110">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
          <div className="flex items-center justify-between px-2 pb-1 pt-4">
            <div className="flex gap-1.5">
              {SLIDES.map((_, n) => (
                <button key={n} aria-label={`Go to slide ${n + 1}`} onClick={() => { setI(n); setAuto(false); }}
                  className={`h-1.5 rounded-full transition-all ${n === i ? 'w-6 bg-forest' : 'w-1.5 bg-bark/20 hover:bg-bark/40'}`} />
              ))}
            </div>
            <span className="text-xs font-semibold text-bark/50">{String(i + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}</span>
          </div>
        </div>
        <div className="absolute -right-2 -top-3 rounded-full bg-forest px-4 py-2 text-xs font-bold text-brass-light shadow-lift">32+ Years</div>
      </div>

      {box && (
        <div role="dialog" aria-modal="true" aria-label={s.title} className="fixed inset-0 z-[110] flex items-center justify-center bg-bark/95 p-4" onClick={() => setBox(false)}>
          <button onClick={() => setBox(false)} aria-label="Close" className="absolute right-5 top-5 z-10 grid h-11 w-11 place-items-center rounded-full bg-cream/15 text-cream transition hover:bg-cream/30"><X className="h-5 w-5" /></button>
          <button onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Previous" className="absolute left-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-cream/15 text-cream transition hover:bg-cream/30"><ChevronLeft className="h-6 w-6" /></button>
          <button onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Next" className="absolute right-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-cream/15 text-cream transition hover:bg-cream/30"><ChevronRight className="h-6 w-6" /></button>
          <div className="relative h-[85vh] w-full max-w-6xl overflow-hidden" onClick={(e) => { e.stopPropagation(); setZoom((z) => !z); }}>
            <Image src={s.image} alt={s.title} fill sizes="100vw" className={`select-none object-contain transition-transform duration-300 ${zoom ? 'scale-[2] cursor-zoom-out' : 'cursor-zoom-in'}`} />
          </div>
          <p className="absolute bottom-6 text-center text-sm text-cream/80">{s.title} · click image to zoom · ← → to browse · Esc to close</p>
        </div>
      )}
    </>
  );
}
