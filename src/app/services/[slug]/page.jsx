// app/services/[slug]/page.jsx — one SEO landing page per carpentry service
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { CheckCircle, Phone } from 'lucide-react';
import Navigation from '@/Components/Navigation';
import Footer from '@/Components/Footer';
import Breadcrumbs from '@/Components/Breadcrumbs';
import FAQ from '@/Components/FAQ';
import Areas from '@/Components/Areas';
import CTABand from '@/Components/CTABand';
import JsonLd from '@/Components/JsonLd';
import { SERVICES, SITE, waLink } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

const find = (slug) => SERVICES.find((s) => s.slug === slug);

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = find(slug);
  if (!s) return { title: 'Page not found', robots: { index: false } };
  const title = `${s.title} in Mumbai & Vasai Virar – Custom Made`;
  const description = `${s.short} ${SITE.name}: ${SITE.yearsExperience} years' experience, free site visit & quote. Call ${SITE.phoneDisplay}.`;
  const url = `/services/${slug}`;
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'website', images: [{ url: s.image, alt: s.title }] },
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const s = find(slug);
  if (!s) notFound();

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.title,
    description: s.intro,
    serviceType: s.title,
    provider: { '@id': `${SITE.url}/#business` },
    areaServed: ['Nallasopara', 'Vasai Virar', 'Mira Road', 'Borivali', 'Andheri', 'Bandra', 'Dadar', 'Churchgate', 'Mumbai'].map((name) => ({ '@type': 'City', name })),
    image: `${SITE.url}${s.image}`,
    url: `${SITE.url}/services/${slug}`,
  };

  return (
    <>
      <JsonLd data={schema} />
      <Navigation />
      <main className="pt-24">
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute -left-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-brass/20 blur-3xl" aria-hidden />
          <div className="wrap relative py-14 lg:py-20">
            <Breadcrumbs trail={[{ name: 'Home', href: '/' }, { name: 'Services', href: '/#services' }, { name: s.title }]} />
            <div className="mt-8 grid items-center gap-12 lg:grid-cols-2">
              <div>
                <p className="eyebrow">Carpentry service</p>
                <h1 className="mt-4 text-5xl font-semibold leading-[1.05] sm:text-6xl">{s.h1} <span className="text-forest">in Mumbai &amp; Vasai Virar</span></h1>
                <p className="mt-6 text-lg leading-relaxed text-bark/70">{s.intro}</p>
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-3"><CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-forest" /><span className="font-medium">{p}</span></li>
                  ))}
                </ul>
                <div className="mt-9 flex flex-wrap gap-3">
                  <a href={waLink(`Hi, I need a ${s.title}. Please share a free quote.`)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">Get Free Quote</a>
                  <a href={`tel:${SITE.phone}`} className="btn btn-primary"><Phone className="h-4 w-4" /> {SITE.phoneDisplay}</a>
                </div>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-lift">
                <Image src={s.image} alt={`${s.title} by ${SITE.name}`} fill priority sizes="(max-width:1024px) 100vw, 560px" className="object-cover" />
              </div>
            </div>
          </div>
        </section>

        <section className="section bg-sand/60">
          <div className="wrap">
            <h2 className="text-3xl font-semibold sm:text-4xl">More carpentry services</h2>
            <div className="mt-8 flex flex-wrap gap-3">
              {SERVICES.filter((x) => x.slug !== slug).map((x) => (
                <Link key={x.slug} href={`/services/${x.slug}`} className="rounded-full border border-line bg-white px-5 py-3 text-sm font-semibold shadow-soft transition hover:border-forest hover:bg-forest hover:text-cream">{x.title}</Link>
              ))}
            </div>
          </div>
        </section>

        <FAQ items={s.faqs} title={`${s.title} — FAQs`} />
        <Areas />
        <CTABand title={`Need a ${s.title.toLowerCase()}?`} text="Free site visit, measurement and quote — call or WhatsApp now." />
      </main>
      <Footer />
    </>
  );
}
