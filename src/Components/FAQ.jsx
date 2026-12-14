import { Plus } from 'lucide-react';
import JsonLd from './JsonLd';

// Visible FAQ + matching FAQPage schema (Google requires the schema content to be visible on the page).
export default function FAQ({ items, title = 'Frequently asked questions', eyebrow = 'FAQ' }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };
  return (
    <section className="section bg-sand/60">
      <JsonLd data={schema} />
      <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">{title}</h2>
          <p className="mt-5 text-bark/70">Still have a question? Call or WhatsApp us — we reply fast.</p>
        </div>
        <div className="space-y-3">
          {items.map(([q, a]) => (
            <details key={q} className="group rounded-2xl border border-line bg-white px-6 py-5 shadow-soft open:shadow-lift">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {q}
                <Plus className="h-5 w-5 shrink-0 text-brass-dark transition group-open:rotate-45" />
              </summary>
              <p className="mt-3 leading-relaxed text-bark/70">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
