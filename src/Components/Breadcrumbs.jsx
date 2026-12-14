import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import JsonLd from './JsonLd';
import { SITE } from '@/lib/site';

export default function Breadcrumbs({ trail }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({
      '@type': 'ListItem', position: i + 1, name: t.name, ...(t.href ? { item: `${SITE.url}${t.href}` } : {}),
    })),
  };
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-bark/60">
      <JsonLd data={schema} />
      <ol className="flex flex-wrap items-center gap-1.5">
        {trail.map((t, i) => (
          <li key={t.name} className="flex items-center gap-1.5">
            {t.href ? <Link href={t.href} className="hover:text-forest">{t.name}</Link> : <span className="font-medium text-bark">{t.name}</span>}
            {i < trail.length - 1 && <ChevronRight className="h-3.5 w-3.5" />}
          </li>
        ))}
      </ol>
    </nav>
  );
}
