// app/locations/[location]/page.jsx (served publicly as /carpenter-in-<area> via next.config.mjs rewrites) — SERVER component (needed for generateStaticParams/generateMetadata)
// NOTE (Next.js 15/16): `params` is a Promise and MUST be awaited. The old code read params.location
// synchronously, which returns undefined on Next 16 → every location page rendered "not found".
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Phone, MapPin, ShieldCheck, Ruler, Clock, ArrowRight } from 'lucide-react';
import Navigation from '@/Components/Navigation';
import Footer from '@/Components/Footer';
import Breadcrumbs from '@/Components/Breadcrumbs';
import FAQ from '@/Components/FAQ';
import Areas from '@/Components/Areas';
import CTABand from '@/Components/CTABand';
import JsonLd from '@/Components/JsonLd';
import { LOCATIONS, SERVICES, SITE, WESTERN_LINE, ZONES, waLink } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(LOCATIONS).map((location) => ({ location }));
}

export async function generateMetadata({ params }) {
  const { location: slug } = await params;
  const loc = LOCATIONS[slug];
  if (!loc) return { title: 'Page not found', robots: { index: false } };

  const where = loc.hub ? '' : loc.zone === 'vasai-virar' || loc.zone === 'mira-bhayandar' || loc.zone === 'beyond' ? '' : ', Mumbai';
  const title = `Carpenter in ${loc.name}${where} – Furniture, Wardrobes & Kitchens`;
  const description = `Looking for a carpenter near you in ${loc.name}? ${SITE.yearsExperience} years' experience — custom wardrobes, modular kitchens, beds, TV units & doors. Free site visit. Call ${SITE.phoneDisplay}.`;
  const url = `/carpenter-in-${slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'website', images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: `Carpenter in ${loc.name}` }] },
  };
}

export default async function LocationPage({ params }) {
  const { location: slug } = await params;
  const loc = LOCATIONS[slug];
  if (!loc) notFound();

  const idx = WESTERN_LINE.indexOf(slug);
  const nearby = (idx >= 0
    ? [WESTERN_LINE[idx - 2], WESTERN_LINE[idx - 1], WESTERN_LINE[idx + 1], WESTERN_LINE[idx + 2]]
    : Object.keys(LOCATIONS).filter((k) => LOCATIONS[k].zone === loc.zone && k !== slug).slice(0, 4)
  ).filter((k) => k && LOCATIONS[k] && k !== slug);

  const faqs = [
    [`Who is the best carpenter in ${loc.name}?`, `${SITE.name} is a trusted carpenter serving ${loc.name} with ${SITE.yearsExperience} years of experience in custom wardrobes, modular kitchens, beds, TV units and doors. Call ${SITE.phoneDisplay} for a free site visit.`],
    [`Do you offer a free site visit in ${loc.name}?`, `Yes. We visit your home in ${loc.name}, take measurements, suggest designs and share a clear quote — free of charge.`],
    [`How long does furniture take to make for ${loc.name} customers?`, 'Most projects are completed and installed in about 21 days after design approval, depending on size and finish.'],
    [`Is there a good wardrobe or modular kitchen carpenter near me in ${loc.name}?`, `Yes — our team builds custom wardrobes and modular kitchens for ${loc.name} homes, made to your measurements with quality plywood, soft-close fittings and a lifetime guarantee.`],
    [`What can your carpenters make in ${loc.name}?`, 'Wardrobes, modular kitchens, beds, dining and centre tables, TV units, sofas, pooja mandirs, doors, windows and complete home interiors.'],
  ];

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Carpenter in ${loc.name}`,
    serviceType: 'Carpentry and custom furniture',
    provider: { '@id': `${SITE.url}/#business` },
    areaServed: { '@type': 'City', name: loc.name },
    url: `${SITE.url}/carpenter-in-${slug}`,
  };

  return (
    <>
      <JsonLd data={schema} />
      <Navigation />
      <main className="pt-24">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-brass/20 blur-3xl" aria-hidden />
          <div className="wrap relative py-14 lg:py-20">
            <Breadcrumbs trail={[{ name: 'Home', href: '/' }, { name: 'Carpenter Services', href: '/#services' }, { name: loc.name }]} />
            <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <p className="eyebrow"><MapPin className="h-4 w-4" /> {ZONES[loc.zone]}</p>
                <h1 className="mt-4 text-5xl font-semibold leading-[1.05] sm:text-6xl">
                  Best <span className="text-forest">Carpenter in {loc.name}</span>
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-bark/70">
                  {loc.blurb} Searching for a carpenter near me in {loc.name}? {SITE.name} offers professional carpentry services — custom wardrobes, modular kitchens, beds, TV units, tables and full-home woodwork, with a free site visit and quote. {loc.homes}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href={waLink(`Hi, I'm looking for a carpenter in ${loc.name}. Please share a free quote.`)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">Get Free Quote</a>
                  <a href={`tel:${SITE.phone}`} className="btn btn-primary"><Phone className="h-4 w-4" /> Call Now</a>
                </div>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-lift">
                <Image src="/sliderImages/furniture.png" alt={`Custom furniture by a carpenter serving ${loc.name}`} fill priority sizes="(max-width:1024px) 100vw, 520px" className="object-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="section bg-sand/60">
          <div className="wrap">
            <p className="eyebrow">Services in {loc.name}</p>
            <h2 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight sm:text-5xl">Carpentry services in {loc.name}</h2>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICES.map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}`} className="card group p-7">
                  <h3 className="text-xl font-semibold group-hover:text-forest">{s.title} in {loc.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-bark/65">{s.short}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest">Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Why us */}
        <section className="section">
          <div className="wrap">
            <h2 className="max-w-2xl text-4xl font-semibold leading-tight sm:text-5xl">Why {loc.name} homes choose us</h2>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {[
                { icon: ShieldCheck, t: `${SITE.yearsExperience} years of craft`, d: 'Experienced carpenters, quality materials and a lifetime workmanship guarantee.' },
                { icon: Ruler, t: 'Free site visit & quote', d: `We come to your home in ${loc.name}, measure, and give a clear quote.` },
                { icon: Clock, t: 'On-time delivery', d: 'Most projects are finished and installed in about 21 days.' },
              ].map(({ icon: Icon, t, d }) => (
                <div key={t} className="flex gap-5">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-forest text-brass-light"><Icon className="h-6 w-6" /></span>
                  <div><h3 className="text-xl font-semibold">{t}</h3><p className="mt-2 text-bark/65">{d}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {nearby.length > 0 && (
          <section className="section">
            <div className="wrap">
              <h2 className="text-3xl font-semibold sm:text-4xl">Carpenter in nearby areas</h2>
              <p className="mt-3 text-bark/65">We also serve these areas close to {loc.name} ({ZONES[loc.zone]}).</p>
              <ul className="mt-8 flex flex-wrap gap-3">
                {nearby.map((k) => (
                  <li key={k}><Link href={`/carpenter-in-${k}`} className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-3 text-sm font-semibold shadow-soft transition hover:border-forest hover:bg-forest hover:text-cream">Carpenter in {LOCATIONS[k].name} <ArrowRight className="h-4 w-4" /></Link></li>
                ))}
                {slug !== 'mumbai' && <li><Link href="/carpenter-in-mumbai" className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-cream shadow-soft">Carpenter in Mumbai <ArrowRight className="h-4 w-4" /></Link></li>}
              </ul>
            </div>
          </section>
        )}

        <FAQ items={faqs} title={`Carpenter in ${loc.name} — FAQs`} />
        <Areas exclude={slug} />
        <CTABand title={`Hire a carpenter in ${loc.name} today`} text="Call or WhatsApp for a free site visit and quote." />
      </main>
      <Footer />
    </>
  );
}
