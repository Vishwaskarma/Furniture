'use client';
import { Phone } from 'lucide-react';
import { SITE } from '@/lib/site';
import { useEnquiry } from './EnquiryProvider';

export default function ServicesCTA() {
  const { openEnquiry } = useEnquiry();
  return (
    <div className="mt-14 flex flex-wrap items-center justify-center gap-3">
      <button onClick={openEnquiry} className="btn btn-primary">Book Free Site Visit</button>
      <a href={`tel:${SITE.phone}`} className="btn btn-ghost"><Phone className="h-4 w-4" /> {SITE.phoneDisplay}</a>
    </div>
  );
}
