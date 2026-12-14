// app/sitemap.js — generated from src/lib/site.js so it can never drift out of sync with real routes
import { SITE, SERVICES, LOCATIONS, PROJECTS } from '@/lib/site';

// Bump this date when you materially change content (a constant, not new Date(),
// so Google doesn't see every URL as "modified today" on each build).
const LAST_UPDATED = new Date('2026-12-14');

export default function sitemap() {
  const entry = (path, priority, changeFrequency = 'monthly') => ({
    url: `${SITE.url}${path}`,
    lastModified: LAST_UPDATED,
    changeFrequency,
    priority,
  });

  return [
    entry('', 1, 'weekly'),
    ...Object.entries(LOCATIONS).map(([slug, l]) => entry(`/carpenter-in-${slug}`, l.home || l.hub ? 0.9 : 0.8)),
    ...SERVICES.map((s) => entry(`/services/${s.slug}`, 0.8)),
    ...Object.keys(PROJECTS).map((id) => entry(`/gallery/${id}`, 0.6)),
  ];
}
