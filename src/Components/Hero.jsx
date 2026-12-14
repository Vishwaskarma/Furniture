import { ShieldCheck, Clock, BadgeCheck } from 'lucide-react';
import HeroSlider from './HeroSlider';
import HeroButtons from './HeroButtons';
import { SITE } from '@/lib/site';

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-brass/20 blur-3xl" />
        <div className="absolute -left-40 top-1/2 h-[28rem] w-[28rem] rounded-full bg-forest/10 blur-3xl" />
      </div>

      <div className="wrap relative grid items-center gap-14 pb-20 lg:grid-cols-[1.05fr_0.95fr] lg:pb-28">
        <div>
          <p className="eyebrow rise">Custom Furniture & Carpentry · 32+ Years</p>

          {/* The ONE h1 of the page — keyword-first for "carpenter" searches */}
          <h1 className="rise rise-2 mt-5 text-[2.6rem] font-semibold leading-[1.05] sm:text-6xl lg:text-[4.25rem]">
            Best <span className="text-forest">Carpenter</span> in Mumbai, Vasai Virar &amp; Nallasopara
          </h1>

          <p className="rise rise-3 mt-6 max-w-xl text-lg leading-relaxed text-bark/70">
            {SITE.name} serves every area from <strong className="text-bark">Virar to Churchgate</strong> — made-to-measure wardrobes, modular kitchens, beds, TV units and mandirs — with
            <strong className="text-bark"> {SITE.yearsExperience} years of craftsmanship</strong> and a lifetime guarantee on every piece.
          </p>

          <div className="rise rise-4 mt-9">
            <HeroButtons />
          </div>

          <ul className="rise rise-4 mt-10 grid max-w-xl gap-4 border-t border-line pt-8 sm:grid-cols-3">
            {[
              { icon: BadgeCheck, big: SITE.homesDone, small: 'Homes transformed' },
              { icon: Clock, big: '21 days', small: 'Typical delivery' },
              { icon: ShieldCheck, big: 'Lifetime', small: 'Guarantee' },
            ].map(({ icon: Icon, big, small }) => (
              <li key={small} className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-forest/10 text-forest"><Icon className="h-5 w-5" /></span>
                <span><span className="block font-display text-xl font-semibold">{big}</span><span className="text-xs text-bark/60">{small}</span></span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rise rise-3"><HeroSlider /></div>
      </div>
    </section>
  );
}
