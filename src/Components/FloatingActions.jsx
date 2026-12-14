import { Phone, MessageCircle } from 'lucide-react';
import { SITE, waLink } from '@/lib/site';

// Mobile sticky call/WhatsApp bar — "carpenter near me" searches are mostly on phones,
// so a one-tap call button directly increases enquiries.
export default function FloatingActions() {
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-px border-t border-line bg-line shadow-[0_-8px_30px_-12px_rgba(42,29,20,0.3)] lg:hidden">
        <a href={`tel:${SITE.phone}`} className="flex items-center justify-center gap-2 bg-forest py-4 text-sm font-semibold text-cream">
          <Phone className="h-4 w-4" /> Call Now
        </a>
        <a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-[#1FA855] py-4 text-sm font-semibold text-white">
          <MessageCircle className="h-4 w-4" /> WhatsApp
        </a>
      </div>
      <a
        href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
        className="pulse-ring fixed bottom-6 right-6 z-40 hidden h-14 w-14 place-items-center rounded-full bg-[#1FA855] text-white shadow-lift transition hover:scale-110 lg:grid"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </>
  );
}
