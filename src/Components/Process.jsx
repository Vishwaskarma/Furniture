import { PhoneCall, Ruler, Hammer, PackageCheck } from 'lucide-react';

const STEPS = [
  { icon: PhoneCall, t: 'Call or WhatsApp', d: 'Tell us what you need — a wardrobe, kitchen or full home.' },
  { icon: Ruler, t: 'Free site visit', d: 'We measure your space and share design ideas and a clear quote.' },
  { icon: Hammer, t: 'Crafted in our workshop', d: 'Your furniture is built with quality materials by our own team.' },
  { icon: PackageCheck, t: 'Installed & guaranteed', d: 'Neat installation, finishing touches and a lifetime guarantee.' },
];

export default function Process() {
  return (
    <section className="section grain bg-forest-dark text-cream">
      <div className="wrap">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow eyebrow-light justify-center">How it works</p>
          <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">From first call to finished furniture</h2>
        </div>
        <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ icon: Icon, t, d }, i) => (
            <li key={t} className="relative rounded-3xl border border-cream/10 bg-cream/5 p-7 backdrop-blur transition hover:bg-cream/10">
              <span className="absolute right-6 top-5 font-display text-5xl font-semibold text-cream/10">{i + 1}</span>
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brass text-bark"><Icon className="h-5 w-5" /></span>
              <h3 className="mt-5 text-xl font-semibold">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cream/70">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
