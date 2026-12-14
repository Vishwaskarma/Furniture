import Link from 'next/link';
import { MapPin } from 'lucide-react';
import { LOCATIONS, ZONES, SITE } from '@/lib/site';

// Crawlable internal links to EVERY location page, grouped by zone (Virar → Churchgate and beyond).
export default function Areas({ exclude }) {
  const zones = Object.entries(ZONES).map(([key, label]) => ({
    key, label,
    items: Object.entries(LOCATIONS).filter(([slug, l]) => l.zone === key && slug !== exclude),
  })).filter((z) => z.items.length);

  return (
    <section id="areas" className="section">
      <div className="wrap">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center">Areas we serve · {SITE.coverage}</p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">Carpenter near you in Mumbai &amp; Vasai-Virar</h2>
          <p className="mt-5 text-lg text-bark/70">Free site visits on the whole Western Line — from Virar and Nallasopara to Churchgate — plus Central Mumbai, Thane and Navi Mumbai.</p>
        </div>

        <div className="mt-14 space-y-10">
          {zones.map((z) => (
            <div key={z.key}>
              <h3 className="mb-4 text-center font-sans text-sm font-semibold uppercase tracking-[0.18em] text-brass-dark">{z.label}</h3>
              <ul className="flex flex-wrap justify-center gap-2.5">
                {z.items.map(([slug, l]) => (
                  <li key={slug}>
                    <Link href={`/carpenter-in-${slug}`} className="flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2.5 text-sm font-semibold shadow-soft transition hover:-translate-y-0.5 hover:border-forest hover:bg-forest hover:text-cream">
                      <MapPin className="h-3.5 w-3.5 text-brass-dark" /> Carpenter in {l.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
