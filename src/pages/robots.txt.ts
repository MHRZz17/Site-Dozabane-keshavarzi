import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const origin = (site?.toString() ?? 'https://zarsa-agri.com').replace(/\/+$/, '');
  const base = (import.meta.env.BASE_URL ?? '/').replace(/\/+$/, '');

  const body = [
    'User-agent: *',
    'Allow: /',
    '',
    '# Never index the PHP form handler',
    `Disallow: ${base}/contact.php`,
    '',
    `Sitemap: ${origin}${base}/sitemap-index.xml`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
