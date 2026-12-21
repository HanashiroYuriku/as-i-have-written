import { SITE_URL } from '@/lib/seo';

// route handler biasa, alasannya sama kayak app/sitemap.xml/route.ts
export const dynamic = 'force-static';

export function GET() {
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`, { headers: { 'Content-Type': 'text/plain' } });
}
