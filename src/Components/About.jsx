import Image from 'next/image';
import { Award, Hammer, Leaf, Users } from 'lucide-react';
import { SITE } from '@/lib/site';

const STATS = [
  { icon: Award, n: SITE.yearsExperience, l: 'Years of experience' },
  { icon: Users, n: SITE.homesDone, l: 'Happy families' },
  { icon: Hammer, n: '100%', l: 'Made in our workshop' },
  { icon: Leaf, n: 'Lifetime', l: 'Workmanship guarantee' },
];

export default function About() {
  return (
    <section id="about" className="section bg-sand/60">
      <div className="wrap grid items-center gap-14 lg:grid-cols-2">
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-lift">
            <Image src="/wardrobe/wardrobe2.png" alt="Custom wardrobe crafted in our Nallasopara workshop" fill sizes="(max-width:1024px) 100vw, 560px" className="object-cover" />
          </div>
          <div className="absolute -bottom-6 -right-2 max-w-[15rem] rounded-3xl bg-forest p-6 text-cream shadow-lift sm:-right-6">
            <p className="font-display text-4xl font-semibold text-brass-light">{SITE.yearsExperience}</p>
            <p className="mt-1 text-sm text-cream/80">years turning wood into homes across Mumbai &amp; Vasai-Virar</p>
          </div>
        </div>

        <div>
          <p className="eyebrow">About {SITE.name}</p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">Craftsmanship you can feel in every joint</h2>
          <p className="mt-6 text-lg leading-relaxed text-bark/70">
            I’m {SITE.owner}, and my team and I have been building furniture by hand in Nallasopara for over three decades. Every wardrobe, kitchen and bed is
            measured at your home, made in our own workshop and installed by the same people who built it.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-bark/70">
            We combine traditional joinery with modern materials — BWP plywood, solid teak &amp; sheesham, premium laminates and soft-close hardware — so your furniture looks
            beautiful and lasts.
          </p>

          <ul className="mt-10 grid grid-cols-2 gap-4">
            {STATS.map(({ icon: Icon, n, l }) => (
              <li key={l} className="card p-5 !shadow-none hover:!shadow-soft">
                <Icon className="h-6 w-6 text-brass-dark" />
                <p className="mt-3 font-display text-2xl font-semibold text-forest">{n}</p>
                <p className="text-sm text-bark/60">{l}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
