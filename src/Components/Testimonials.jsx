import { Star, Quote } from 'lucide-react';

const REVIEWS = [
  { name: 'Priya Sharma', area: 'Bandra West', text: 'Bedroom film jaisa ban gaya! Exactly like Pinterest.' },
  { name: 'Rohan Mehta', area: 'Juhu', text: 'Kitchen German fittings – wife khush! 21 days mein ready.' },
  { name: 'Neha Kapoor', area: 'Worli', text: 'Full home ek call mein! Lifetime guarantee, no tension.' },
];

export default function Testimonials() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center">Client stories</p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">What our customers say</h2>
        </div>
        <div className="mt-14 grid gap-7 md:grid-cols-3">
          {REVIEWS.map((r) => (
            <figure key={r.name} className="card relative p-8">
              <Quote className="absolute right-7 top-7 h-9 w-9 text-brass/30" aria-hidden />
              <div className="flex gap-1" aria-label="5 out of 5 stars">
                {[...Array(5)].map((_, j) => <Star key={j} className="h-5 w-5 fill-brass text-brass" />)}
              </div>
              <blockquote className="mt-5 text-lg leading-relaxed text-bark/80">“{r.text}”</blockquote>
              <figcaption className="mt-7 flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-forest font-display text-lg font-semibold text-brass-light">{r.name[0]}</span>
                <span><span className="block font-semibold">{r.name}</span><span className="text-sm text-bark/60">{r.area}, Mumbai</span></span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
