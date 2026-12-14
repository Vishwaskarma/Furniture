import Link from 'next/link';
import { Hammer, Phone, Mail, MapPin, Facebook, Instagram } from 'lucide-react';
import { SITE, SERVICES, LOCATIONS } from '@/lib/site';

export default function Footer() {
  const topAreas = ['mumbai', 'nalla-sopara', 'virar', 'vasai-virar', 'borivali', 'andheri', 'bandra', 'dadar', 'churchgate'];
  return (
    <footer className="bg-bark pb-24 text-cream/80 lg:pb-0">
      <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brass text-bark"><Hammer className="h-5 w-5" /></span>
            <span className="font-display text-xl font-semibold text-cream">{SITE.name}</span>
          </Link>
          <p className="mt-5 text-sm leading-relaxed">
            {SITE.yearsExperience} years of custom furniture and carpentry across Nallasopara, Vasai-Virar and Mumbai — with a lifetime guarantee on workmanship.
          </p>
          {/* <div className="mt-6 flex gap-3">
            <a href={SITE.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 transition hover:border-brass hover:text-brass-light"><Facebook className="h-4 w-4" /></a>
            <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 transition hover:border-brass hover:text-brass-light"><Instagram className="h-4 w-4" /></a>
          </div> */}
        </div>

        <nav aria-label="Services">
          <h3 className="font-sans text-sm font-semibold uppercase tracking-widest text-cream">Services</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {SERVICES.map((s) => (
              <li key={s.slug}><Link href={`/services/${s.slug}`} className="transition hover:text-brass-light">{s.title}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Areas">
          <h3 className="font-sans text-sm font-semibold uppercase tracking-widest text-cream">Areas</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {topAreas.map((slug) => (
              <li key={slug}><Link href={`/carpenter-in-${slug}`} className="transition hover:text-brass-light">Carpenter in {LOCATIONS[slug].name}</Link></li>
            ))}
            <li><Link href="/#areas" className="text-brass-light hover:underline">All areas →</Link></li>
          </ul>
        </nav>

        <div>
          <h3 className="font-sans text-sm font-semibold uppercase tracking-widest text-cream">Contact</h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-brass" /><span><a href={`tel:${SITE.phone}`} className="block hover:text-brass-light">{SITE.phoneDisplay}</a><a href={`tel:${SITE.phone2}`} className="block hover:text-brass-light">{SITE.phone2Display}</a></span></li>
            <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-brass" /><a href={`mailto:${SITE.email}`} className="break-all hover:text-brass-light">{SITE.email}</a></li>
            <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass" /><span>{SITE.address.street}, {SITE.address.locality} – {SITE.address.postalCode}</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="wrap flex flex-col items-center justify-between gap-2 py-6 text-xs text-cream/50 sm:flex-row">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p>Custom carpentry · Nallasopara · Vasai-Virar · Mumbai</p>
        </div>
      </div>
    </footer>
  );
}
