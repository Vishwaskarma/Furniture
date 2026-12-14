import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { PROJECTS, SITE } from '@/lib/site';

export default function Gallery() {
  const items = Object.entries(PROJECTS);
  return (
    <section id="gallery" className="section bg-sand/60">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow">Our Work</p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">Built in real Mumbai &amp; Vasai-Virar homes</h2>
          </div>
          <p className="text-sm font-medium text-bark/60">{SITE.homesDone} families · 21-day delivery · Lifetime guarantee</p>
        </div>

        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(([id, p]) => (
            <Link key={id} href={`/gallery/${id}`} className="card group overflow-hidden">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={p.img} alt={`${p.title} — custom carpentry by Vishwakarma Carpenter`} fill sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
              </div>
              <div className="flex items-center justify-between p-6">
                <h3 className="text-xl font-semibold">{p.title}</h3>
                <span className="grid h-10 w-10 place-items-center rounded-full bg-forest/10 text-forest transition group-hover:bg-forest group-hover:text-cream"><ArrowRight className="h-4 w-4" /></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
