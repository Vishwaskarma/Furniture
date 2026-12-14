// app/gallery/[id]/page.jsx — server-rendered project page (unique title/description/canonical per project)
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Phone } from 'lucide-react';
import Navigation from '@/Components/Navigation';
import Footer from '@/Components/Footer';
import Breadcrumbs from '@/Components/Breadcrumbs';
import CTABand from '@/Components/CTABand';
import JsonLd from '@/Components/JsonLd';
import { PROJECTS, SITE, waLink } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(PROJECTS).map((id) => ({ id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const p = PROJECTS[id];
  if (!p) return { title: 'Project not found', robots: { index: false } };
  const title = `${p.title} – Custom Carpentry Work in Mumbai`;
  const description = `${p.description} Call ${SITE.phoneDisplay} for a free quote.`;
  return {
    title, description,
    alternates: { canonical: `/gallery/${id}` },
    openGraph: { title, description, url: `/gallery/${id}`, images: [{ url: p.img, alt: p.title }] },
  };
}

export default async function GalleryPage({ params }) {
  const { id } = await params;
  const p = PROJECTS[id];
  if (!p) notFound();

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ImageObject',
    name: p.title,
    description: p.description,
    contentUrl: `${SITE.url}${p.img}`,
    creator: { '@id': `${SITE.url}/#business` },
  };

  return (
    <>
      <JsonLd data={schema} />
      <Navigation />
      <main className="pt-24">
        <section className="wrap py-12 lg:py-16">
          <Breadcrumbs trail={[{ name: 'Home', href: '/' }, { name: 'Gallery', href: '/#gallery' }, { name: p.title }]} />
          <div className="mt-8 grid items-start gap-12 lg:grid-cols-[1.3fr_0.7fr]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-lift">
              <Image src={p.img} alt={`${p.title} — custom carpentry by ${SITE.name}`} fill priority sizes="(max-width:1024px) 100vw, 780px" className="object-cover" />
            </div>
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow">Our work</p>
              <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">{p.title}</h1>
              <p className="mt-5 text-lg leading-relaxed text-bark/70">{p.description}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={waLink(`Hi, I like your ${p.title}. Can you make something similar for me?`)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">Get similar design</a>
                <a href={`tel:${SITE.phone}`} className="btn btn-primary"><Phone className="h-4 w-4" /> Call</a>
              </div>
            </div>
          </div>
        </section>

        <section className="section bg-sand/60">
          <div className="wrap">
            <h2 className="text-3xl font-semibold sm:text-4xl">More of our work</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Object.entries(PROJECTS).filter(([k]) => k !== id).slice(0, 3).map(([k, q]) => (
                <Link key={k} href={`/gallery/${k}`} className="card group overflow-hidden">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={q.img} alt={q.title} fill sizes="(max-width:640px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  <h3 className="p-5 text-lg font-semibold">{q.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <CTABand title="Want something like this?" text="Free site visit, design ideas and a clear quote." />
      </main>
      <Footer />
    </>
  );
}
