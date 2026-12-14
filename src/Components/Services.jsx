import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '@/lib/site';
import ServicesCTA from './ServicesCTA';

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="wrap">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center">Our Carpentry Services</p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">One carpenter for your whole home</h2>
          <p className="mt-5 text-lg text-bark/70">Professional carpentry services — from a single wardrobe to complete home interiors, all built to your measurements.</p>
        </div>

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="card group overflow-hidden">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={s.image} alt={`${s.title} in Mumbai and Vasai Virar`} fill sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-cream text-forest opacity-0 shadow-soft transition group-hover:opacity-100"><ArrowUpRight className="h-4 w-4" /></span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold transition group-hover:text-forest">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-bark/65">{s.short}</p>
              </div>
            </Link>
          ))}
        </div>

        <ServicesCTA />
      </div>
    </section>
  );
}
