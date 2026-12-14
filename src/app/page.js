// app/page.js — homepage
import Navigation from '@/Components/Navigation';
import Hero from '@/Components/Hero';
import About from '@/Components/About';
import Services from '@/Components/Services';
import Process from '@/Components/Process';
import Gallery from './Gallery';
import Testimonials from '@/Components/Testimonials';
import FAQ from '@/Components/FAQ';
import Areas from '@/Components/Areas';
import Contact from '@/Components/Contact';
import Footer from '@/Components/Footer';
import JsonLd from '@/Components/JsonLd';
import { HOME_FAQS, SITE } from '@/lib/site';

export const metadata = {
  title: { absolute: 'Best Carpenter in Mumbai, Vasai Virar & Nallasopara | Vishwakarma Carpenter' },
  description:
    'Carpenter near you from Virar to Churchgate — Nallasopara, Vasai, Borivali, Andheri, Bandra, Dadar & all Mumbai. Custom wardrobes, modular kitchens, beds & TV units. 32+ years. Free site visit: +91 81695 41472.',
  alternates: { canonical: '/' },
};

export default function Home() {
  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    url: SITE.url,
    name: SITE.name,
    inLanguage: 'en-IN',
    publisher: { '@id': `${SITE.url}/#business` },
  };
  return (
    <>
      <JsonLd data={website} />
      <Navigation />
      <main>
        <Hero />
        <About />
        <Services />
        <Process />
        <Gallery />
        <Testimonials />
        <FAQ items={HOME_FAQS} title="Carpenter FAQs — answered" />
        <Areas />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
