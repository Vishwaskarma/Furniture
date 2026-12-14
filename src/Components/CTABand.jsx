'use client';
import { Phone, MessageCircle } from 'lucide-react';
import { SITE, waLink } from '@/lib/site';
import { useEnquiry } from './EnquiryProvider';

export default function CTABand({ title, text }) {
  const { openEnquiry } = useEnquiry();
  return (
    <section className="grain bg-forest-dark py-20 text-center text-cream">
      <div className="wrap max-w-3xl">
        <h2 className="text-4xl font-semibold sm:text-5xl">{title}</h2>
        <p className="mt-4 text-lg text-cream/75">{text}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a href={`tel:${SITE.phone}`} className="btn btn-brass"><Phone className="h-4 w-4" /> {SITE.phoneDisplay}</a>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp"><MessageCircle className="h-4 w-4" /> WhatsApp</a>
          <button onClick={openEnquiry} className="btn btn-ghost-light">Free Quote Form</button>
        </div>
      </div>
    </section>
  );
}
