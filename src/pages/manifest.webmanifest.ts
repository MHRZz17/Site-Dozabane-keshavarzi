import type { APIRoute } from 'astro';

export const GET: APIRoute = () => {
  const base = (import.meta.env.BASE_URL ?? '/').replace(/\/+$/, '');

  const manifest = {
    name: 'زرسا | ابزار کشاورزی',
    short_name: 'زرسا',
    description: 'ابزار حرفه‌ای کشاورزی و باغبانی زرسا',
    lang: 'fa',
    dir: 'rtl',
    start_url: `${base}/fa/`,
    scope: `${base}/`,
    display: 'standalone',
    background_color: '#F7F2E6',
    theme_color: '#1E4B37',
    icons: [
      { src: `${base}/icon-192.png`, sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: `${base}/icon-512.png`, sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: `${base}/icon-512.png`, sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };

  return new Response(JSON.stringify(manifest, null, 2), {
    headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' },
  });
};
