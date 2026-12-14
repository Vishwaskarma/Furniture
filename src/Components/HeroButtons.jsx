'use client';
import Link from 'next/link';
import { Phone, ArrowRight } from 'lucide-react';
import { SITE } from '@/lib/site';
import { useEnquiry } from './EnquiryProvider';

export default function HeroButtons() {
  const { openEnquiry } = useEnquiry();
  return (
    <div className="flex flex-wrap gap-3">
      <button onClick={openEnquiry} className="btn btn-primary">Get Free Quote <ArrowRight className="h-4 w-4" /></button>
      <a href={`tel:${SITE.phone}`} className="btn btn-brass"><Phone className="h-4 w-4" /> Call {SITE.phoneDisplay}</a>
      <Link href="/#gallery" className="btn btn-ghost">View Our Work</Link>
    </div>
  );
}
