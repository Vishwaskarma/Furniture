'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Phone, Hammer } from 'lucide-react';
import { SITE } from '@/lib/site';
import { useEnquiry } from './EnquiryProvider';

const NAV = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#about' },
  { label: 'Services', href: '/#services' },
  { label: 'Gallery', href: '/#gallery' },
  { label: 'Areas', href: '/#areas' },
  { label: 'Contact', href: '/#contact' },
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { openEnquiry } = useEnquiry();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? 'border-b border-line bg-cream/90 shadow-soft backdrop-blur-xl' : 'bg-transparent'}`}>
      <div className="wrap flex h-[4.5rem] items-center justify-between">
        {/* Logo — a <p>, not an <h1>: the page's single H1 lives in the hero */}
        <Link href="/" className="group flex items-center gap-3" aria-label={`${SITE.name} home`}>
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-forest text-brass-light shadow-soft transition group-hover:rotate-[-6deg]">
            <Hammer className="h-5 w-5" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-semibold tracking-tight">Vishwakarma</span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.28em] text-brass-dark">Carpenter</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <Link key={n.label} href={n.href} className="rounded-full px-4 py-2 text-sm font-medium text-bark/70 transition hover:bg-sand hover:text-forest">
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={`tel:${SITE.phone}`} className="flex items-center gap-2 text-sm font-semibold text-forest">
            <Phone className="h-4 w-4 text-brass-dark" /> {SITE.phoneDisplay}
          </a>
          <button onClick={openEnquiry} className="btn btn-primary !py-2.5">Free Quote</button>
        </div>

        <button className="rounded-full p-2 lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-cream lg:hidden">
          <nav aria-label="Mobile" className="wrap space-y-1 py-4">
            {NAV.map((n) => (
              <Link key={n.label} href={n.href} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 font-medium hover:bg-sand">
                {n.label}
              </Link>
            ))}
            <button onClick={() => { setOpen(false); openEnquiry(); }} className="btn btn-primary mt-3 w-full">Get Free Quote</button>
          </nav>
        </div>
      )}
    </header>
  );
}
