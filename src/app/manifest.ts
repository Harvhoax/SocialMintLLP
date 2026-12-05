import type { MetadataRoute } from 'next';
import { site } from '@/data/site';
import { siteTheme } from '@/data/theme';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name, short_name: site.name, description: site.description,
    start_url: '/', display: 'browser',
    background_color: siteTheme.background, theme_color: siteTheme.background,
    icons: [{ src: '/favicon-192.png', sizes: '192x192', type: 'image/png' }],
  };
}
