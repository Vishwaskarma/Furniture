// app/layout.js — global shell, fonts and site-wide SEO
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import { Toaster } from 'react-hot-toast';
import JsonLd from '@/Components/JsonLd';
import EnquiryProvider from '@/Components/EnquiryProvider';
import FloatingActions from '@/Components/FloatingActions';
import { SITE, SERVICES, LOCATIONS } from '@/lib/site';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const display = Playfair_Display({ subsets: ['latin'], variable: '--font-display', display: 'swap' });

const TITLE = 'Best Carpenter in Mumbai, Vasai Virar & Nallasopara | Vishwakarma Carpenter';
const DESC =
  'Trusted carpenter across Mumbai — Virar, Nallasopara, Vasai to Churchgate. Custom wardrobes, modular kitchens, beds, TV units & doors. 32+ years experience. Free site visit — call +91 81695 41472.';

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: TITLE, template: '%s | Vishwakarma Carpenter' },
  description: DESC,
  applicationName: SITE.name,
  authors: [{ name: SITE.owner }],
  creator: SITE.owner,
  alternates: { canonical: '/' }, // each inner page sets its own canonical
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE.url,
    siteName: SITE.name,
    title: TITLE,
    description: DESC,
    images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: 'Custom wooden furniture by Vishwakarma Carpenter' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC, images: [SITE.ogImage] },
  verification: { google: 'googlecc389cdb92b2893f' },
  formatDetection: { telephone: true },
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#1F3D2F' };

const AREAS = [...new Set(Object.values(LOCATIONS).map((l) => l.name)), 'Vasai Virar'];

const business = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'HomeAndConstructionBusiness'],
  '@id': `${SITE.url}/#business`,
  name: SITE.name,
  description:
    'Professional carpenter and custom furniture maker serving Nallasopara, Vasai Virar and all of Mumbai from Virar to Churchgate — wardrobes, modular kitchens, beds, TV units, tables, mandirs and doors.',
  url: SITE.url,
  image: `${SITE.url}${SITE.ogImage}`,
  telephone: SITE.phone,
  email: SITE.email,
  priceRange: '₹₹',
  founder: { '@type': 'Person', name: SITE.owner },
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.locality,
    addressRegion: SITE.address.region,
    postalCode: SITE.address.postalCode,
    addressCountry: SITE.address.country,
  },
  geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: SITE.hours.days, opens: SITE.hours.opens, closes: SITE.hours.closes },
  ],
  areaServed: AREAS.map((name) => ({ '@type': 'City', name })),
  knowsLanguage: ['Hindi', 'English', 'Marathi'],
  makesOffer: SERVICES.map((s) => ({
    '@type': 'Offer',
    itemOffered: { '@type': 'Service', name: s.title, url: `${SITE.url}/services/${s.slug}` },
  })),
  sameAs: [SITE.social.facebook, SITE.social.instagram, SITE.social.googleBusiness].filter(Boolean),
  // NOTE: aggregateRating was removed on purpose. Google only accepts ratings that come from
  // real, verifiable reviews — invented numbers can trigger a manual action that hides rich results.
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable}`}>
      <body className="font-sans" suppressHydrationWarning>
        <JsonLd data={business} />
        <EnquiryProvider>
          {children}
          <FloatingActions />
        </EnquiryProvider>
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
